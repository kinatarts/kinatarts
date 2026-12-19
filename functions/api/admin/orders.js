// /api/admin/orders  (Cloudflare Pages Function, hanya untuk pemilik)
// GET   -> daftar order terbaru
// PATCH -> ubah status dan/atau catatan satu order: { "id": "KNT-...", "status": "Paid", "note": "..." }
import { verifyAccess } from '../../../lib/access.js';
import { clean, json } from '../../../lib/util.js';

const STATUSES = ['New', 'Accepted', 'Paid', 'In progress', 'Done', 'Declined'];
const ID_RE = /^KNT-\d{6}-[A-Z0-9]{4}$/;

export async function onRequest({ request, env }) {
  const who = await verifyAccess(request, env);
  if (!who) return json({ ok: false, error: 'login' }, 401);
  if (!env.DB) return json({ ok: false, error: 'not configured' }, 503);

  if (request.method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM orders ORDER BY created_at DESC LIMIT 1000'
    ).all();
    return json({ ok: true, who, orders: results || [] });
  }

  if (request.method === 'PATCH') {
    let body;
    try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad request' }, 400); }
    const id = clean(body.id, 30);
    if (!ID_RE.test(id)) return json({ ok: false, error: 'id' }, 400);
    const sets = [], vals = [];
    if (body.status !== undefined) {
      const st = clean(body.status, 20);
      if (!STATUSES.includes(st)) return json({ ok: false, error: 'status' }, 400);
      sets.push('status = ?'); vals.push(st);
    }
    if (body.note !== undefined) { sets.push('note = ?'); vals.push(clean(body.note, 2000)); }
    if (!sets.length) return json({ ok: false, error: 'nothing' }, 400);
    sets.push('updated_at = ?'); vals.push(new Date().toISOString());
    vals.push(id);
    const r = await env.DB.prepare(`UPDATE orders SET ${sets.join(', ')} WHERE id = ?`).bind(...vals).run();
    if (!r.meta || !r.meta.changes) return json({ ok: false, error: 'not found' }, 404);
    return json({ ok: true });
  }

  return json({ ok: false, error: 'method' }, 405);
}
