// Memeriksa bahwa permintaan ke /api/admin/* datang dari pemilik yang sudah login lewat Cloudflare Access.
// Cloudflare Access menambahkan token (JWT) bertanda tangan; token itu diperiksa di sini dengan kunci publik
// dari tim Access, jadi tidak ada password atau kunci rahasia di kode.
//
// Pengaturan (Cloudflare Pages > Settings > Variables, bukan rahasia):
//   ACCESS_TEAM   nama tim Zero Trust, misalnya "kinatarts" (dari kinatarts.cloudflareaccess.com)
//   ACCESS_AUD    "Application Audience (AUD) Tag" dari aplikasi Access untuk /admin
//   ADMIN_EMAILS  email yang boleh masuk, dipisah koma
// Kalau salah satu kosong, semua akses admin ditolak.

let certCache = { at: 0, team: '', keys: [] };

function b64urlToBytes(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

function getToken(request) {
  const h = request.headers.get('Cf-Access-Jwt-Assertion');
  if (h) return h;
  const m = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)CF_Authorization=([^;]+)/);
  return m ? m[1] : '';
}

async function getKeys(team) {
  if (certCache.team === team && Date.now() - certCache.at < 3600 * 1000) return certCache.keys;
  const r = await fetch(`https://${team}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error('certs');
  const data = await r.json();
  certCache = { at: Date.now(), team, keys: data.keys || [] };
  return certCache.keys;
}

// Mengembalikan email pemilik kalau token sah, atau null.
export async function verifyAccess(request, env) {
  const team = (env.ACCESS_TEAM || '').trim(), aud = (env.ACCESS_AUD || '').trim();
  const allowed = (env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (!team || !aud || !allowed.length) return null;

  const token = getToken(request);
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  let header, payload;
  try {
    header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
    payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  } catch (e) { return null; }
  if (header.alg !== 'RS256') return null;

  const now = Math.floor(Date.now() / 1000);
  const auds = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!auds.includes(aud)) return null;
  if (payload.iss !== `https://${team}.cloudflareaccess.com`) return null;
  if (typeof payload.exp !== 'number' || payload.exp < now) return null;
  if (typeof payload.nbf === 'number' && payload.nbf > now + 60) return null;

  let keys;
  try { keys = await getKeys(team); } catch (e) { return null; }
  const jwk = keys.find(k => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) return null;

  const email = String(payload.email || '').toLowerCase();
  return allowed.includes(email) ? email : null;
}
