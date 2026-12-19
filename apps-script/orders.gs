/**
 * Kinatarts Orders: menerima brief dari Yet To Come Station dan menulisnya ke tab "Orders".
 *
 * Cara pasang (sekali saja, panduan lengkap di README.md bagian "Form brief otomatis"):
 * 1. Buka Google Sheet "Kinatarts Orders" > Extensions > Apps Script.
 * 2. Hapus isi Code.gs, tempel seluruh isi file ini, klik Save.
 * 3. Deploy > New deployment > Select type: Web app.
 *    Execute as: Me. Who has access: Anyone. Klik Deploy, lalu Authorize access.
 * 4. Salin "Web app URL" (berakhiran /exec) dan berikan ke Claude Code, untuk ORDER_ENDPOINT di site/soraoto.js.
 *
 * Kalau skrip ini diubah: Deploy > Manage deployments > ikon pensil > Version: New version > Deploy.
 * URL-nya tetap sama.
 */

var SHEET_NAME = 'Orders';
var NOTIFY_EMAIL = true; // kirim email ke pemilik Sheet setiap ada brief baru

// Urutan kolom di tab Orders
var COLS = ['Received at', 'Order ID', 'Status', 'Name', 'Email', 'X / Discord', 'Service',
  'Ticket', 'Estimate (USD)', 'Character', 'References', 'Payment', 'Note'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  try {
    // Jebakan bot: kolom "website" tersembunyi di form, manusia tidak mengisinya.
    if (p.website) return reply({ ok: true, order_id: 'KNT-0' });

    if (p.action === 'paid') return markPaid(p);

    var name = clean(p.name, 100), email = clean(p.email, 200), contact = clean(p.contact, 100);
    var character = clean(p.character, 5000);
    if (!name || !email || !contact || !character || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply({ ok: false, error: 'missing' });
    }
    if (p.agree_terms !== 'on' && p.agree_terms !== 'true') return reply({ ok: false, error: 'terms' });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sh = sheet();
      var id = 'KNT-' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyMMdd') + '-' +
        Math.random().toString(36).slice(2, 6).toUpperCase();
      var estimate = Number(p.estimate_usd);
      sh.appendRow([
        new Date(), id, 'New', safe(name), safe(email), safe(contact), safe(clean(p.service, 100)),
        safe(clean(p.ticket, 500)), isFinite(estimate) && estimate > 0 ? estimate : '',
        safe(character), safe(clean(p.reference_link, 1000)), '', ''
      ]);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: Session.getEffectiveUser().getEmail(),
          subject: 'New Kinatarts brief ' + id + ' from ' + name,
          body: 'Order ID: ' + id + '\nName: ' + name + '\nEmail: ' + email + '\nX / Discord: ' + contact +
            '\nTicket: ' + clean(p.ticket, 500) + '\nEstimate: $' + (p.estimate_usd || '-') +
            '\n\nCharacter:\n' + character + '\n\nReferences: ' + (clean(p.reference_link, 1000) || '-') +
            '\n\nOpen the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
        });
      } catch (err) { /* email gagal tidak menggagalkan brief */ }
    }
    return reply({ ok: true, order_id: id });
  } catch (err) {
    return reply({ ok: false, error: 'server' });
  }
}

// Dipanggil web setelah PayPal Smart Buttons menyelesaikan pembayaran.
// Ini hanya catatan dari browser klien: selalu cocokkan dengan notifikasi PayPal sebelum mulai kerja.
function markPaid(p) {
  var id = clean(p.order_id, 30), ref = clean(p.paypal_id, 60), amount = clean(p.amount, 20);
  if (!/^KNT-\d{6}-[A-Z0-9]{4}$/.test(id)) return reply({ ok: false, error: 'id' });
  var sh = sheet(), ids = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (ids[i][0] === id) {
      sh.getRange(i + 2, 12).setValue(safe('PayPal $' + amount + ' (' + ref + ') - check PayPal'));
      return reply({ ok: true });
    }
  }
  return reply({ ok: false, error: 'not found' });
}

function doGet() {
  return reply({ ok: true, service: 'Kinatarts orders' });
}

function sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(COLS);
  }
  return sh;
}

function clean(v, max) {
  return String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, max);
}

// Teks yang diawali = + - @ diberi tanda kutip supaya tidak dibaca Sheet sebagai rumus.
function safe(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
