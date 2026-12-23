// Notifikasi order baru ke Discord milik pemilik.
//
// Pengaturan (Cloudflare Pages > Settings > Variables and Secrets):
//   DISCORD_WEBHOOK   tipe SECRET, alamat webhook dari channel Discord pribadi. Jangan ditulis di file mana pun:
//                     siapa pun yang punya alamat ini bisa mengirim pesan ke channel itu.
// Kosong = tidak ada notifikasi, order tetap tersimpan.
// Email, kontak, dan isi brief klien sengaja tidak dikirim; itu hanya ada di dashboard.

// Teks dari klien tidak boleh menjadi format, tautan, atau mention di Discord.
function plain(s, max) {
  return String(s || '').replace(/\s+/g, ' ').trim().slice(0, max).replace(/([\\`*_~|>#\[\]()<@:\/-])/g, '\\$1');
}

export async function notifyOrder(env, order, origin) {
  const hook = String(env.DISCORD_WEBHOOK || '').trim();
  if (!/^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(hook)) return false;
  try {
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        username: 'Kinatarts Order Desk',
        content: `♪ New order: **${order.id}**`,
        allowed_mentions: { parse: [] },
        embeds: [{
          title: 'Open the dashboard',
          url: origin + '/admin',
          color: 0xFF8A73,
          fields: [
            { name: 'Name', value: plain(order.name, 100) || '-', inline: true },
            { name: 'Estimate', value: order.estimate ? '$' + order.estimate : '-', inline: true },
            { name: 'Ticket', value: plain(order.ticket || order.service, 400) || '-' }
          ],
          footer: { text: 'Check the payment in PayPal or Ko-fi before you start drawing.' }
        }]
      })
    });
    if (!r.ok) console.log('discord notify failed', r.status);
    return r.ok;
  } catch (e) {
    console.log('discord notify failed', e && e.name);
    return false;
  }
}
