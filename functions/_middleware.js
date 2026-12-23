// Penjaga halaman admin (Cloudflare Pages Function).
// Tanpa login Cloudflare Access yang sah, /admin dan file-filenya dijawab halaman 404 biasa.
// Selama Access belum dipasang (ACCESS_TEAM dkk. kosong), semua orang ditolak, termasuk pemilik.
// Alamat yang melewati penjaga ini diatur di site/_routes.json: "/a*" (juga mencakup /api/*) dan "/%*",
// supaya tulisan bersandi seperti /%61dmin ikut terjaga.
import { verifyAccess } from '../lib/access.js';

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch (e) { /* biarkan apa adanya */ }
  // /admin, /admin/, /admin.html, /admin.js. Data di /api/admin/* diperiksa sendiri di orders.js.
  if (!/^\/+admin(\/|\.|$)/i.test(path)) return next();

  let who = null;
  try { who = await verifyAccess(request, env); } catch (e) { who = null; }
  if (!who) {
    const lost = await env.ASSETS.fetch(new URL('/halaman-tidak-ada', url.origin));
    return new Response(lost.body, {
      status: 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
    });
  }
  const page = await next();
  const res = new Response(page.body, page);
  res.headers.set('Cache-Control', 'private, no-store');
  return res;
}
