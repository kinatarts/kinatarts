// POST /api/order  (Cloudflare Pages Function, publik)
// Menerima brief dari Yet To Come Station dan menyimpannya ke database D1 (binding "DB").
// Juga menerima action=paid dari tombol PayPal Smart Buttons untuk mengisi kolom payment.
import { clean, json } from '../../lib/util.js';
import { notifyOrder } from '../../lib/notify.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID_RE = /^KNT-\d{6}-[A-Z0-9]{4}$/;

export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.DB) return json({ ok: false, error: 'not configured' }, 503);
  let f;
  try { f = await request.formData(); } catch (e) { return json({ ok: false, error: 'bad request' }, 400); }
  const get = (k, max) => clean(f.get(k), max);

  // Jebakan bot: kolom "website" tersembunyi di form, manusia tidak mengisinya.
  if (get('website', 200)) return json({ ok: true, order_id: 'KNT-000000-0000' });

  if (get('action', 20) === 'paid') {
    const id = get('order_id', 30), ref = get('paypal_id', 60), amount = get('amount', 20);
    if (!ID_RE.test(id)) return json({ ok: false, error: 'id' }, 400);
    await env.DB.prepare("UPDATE orders SET payment = ?1, updated_at = ?2 WHERE id = ?3 AND payment = ''")
      .bind(`PayPal $${amount} (${ref}) - check PayPal`, new Date().toISOString(), id).run();
    return json({ ok: true });
  }

  const o = {
    name: get('name', 100), email: get('email', 200), contact: get('contact', 100),
    service: get('service', 120), ticket: get('ticket', 500), character: get('character', 5000),
    reference_link: get('reference_link', 1000)
  };
  const agree = get('agree_terms', 10);
  if (!o.name || !o.email || !o.contact || !o.character || !EMAIL_RE.test(o.email)) {
    return json({ ok: false, error: 'missing' }, 400);
  }
  if (agree !== 'on' && agree !== 'true') return json({ ok: false, error: 'terms' }, 400);
  const est = Number(get('estimate_usd', 12));
  const estimate = Number.isFinite(est) && est > 0 && est < 100000 ? est : null;

  const now = new Date();
  // Order ID memakai tanggal Jakarta (UTC+7)
  const jkt = new Date(now.getTime() + 7 * 3600 * 1000).toISOString();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rnd = crypto.getRandomValues(new Uint8Array(4));
  const id = 'KNT-' + jkt.slice(2, 4) + jkt.slice(5, 7) + jkt.slice(8, 10) + '-' +
    Array.from(rnd, b => chars[b % chars.length]).join('');

  await env.DB.prepare(
    `INSERT INTO orders (id, created_at, status, name, email, contact, service, ticket, estimate_usd, character, reference_link)
     VALUES (?1, ?2, 'New', ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
  ).bind(id, now.toISOString(), o.name, o.email, o.contact, o.service, o.ticket, estimate, o.character, o.reference_link).run();

  // Dikirim di belakang layar: klien tidak menunggu, dan gagal kirim tidak membatalkan order.
  waitUntil(notifyOrder(env, { id, name: o.name, service: o.service, ticket: o.ticket, estimate }, new URL(request.url).origin));

  return json({ ok: true, order_id: id });
}

export function onRequest() {
  return json({ ok: false, error: 'method' }, 405);
}
