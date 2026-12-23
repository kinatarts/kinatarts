/* Soraoto Town · gerak kecil dan tab. Semua gerak berhenti kalau pengunjung memilih kurangi gerak. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Status komisi dari slots.js
  if (typeof commissionStatus === 'string') {
    document.querySelectorAll('[data-slots]').forEach(function (el) { el.textContent = commissionStatus; });
  }

  // Video rigging: berputar sendiri (tanpa suara) kecuali pengunjung memilih kurangi gerak
  if (!calm) {
    document.querySelectorAll('video[data-autoplay]').forEach(function (v) {
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  // Awan dan kelopak di langit (hiasan saja)
  document.querySelectorAll('.sky-bits').forEach(function (sky) {
    var clouds = [[70, 200, 56, 52, 0], [230, 280, 74, 76, -30], [420, 170, 48, 60, -14]];
    clouds.forEach(function (c) {
      var d = document.createElement('div');
      d.className = 'cloud';
      d.style.cssText = 'top:' + c[0] + 'px;width:' + c[1] + 'px;height:' + c[2] + 'px;animation-duration:' + c[3] + 's;animation-delay:' + c[4] + 's;opacity:.9';
      sky.appendChild(d);
    });
    if (calm) return;
    for (var k = 0; k < 12; k++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.cssText = 'left:' + ((k * 8.3) % 100) + '%;animation-duration:' + (10 + (k % 5) * 2) + 's;animation-delay:' + (-k * 1.4) + 's';
      sky.appendChild(p);
    }
  });

  // Peta kota: klik label -> kamera mendekat -> buka halaman room
  var map = document.querySelector('.map');
  if (map) {
    map.querySelectorAll('.spot').forEach(function (spot) {
      spot.addEventListener('click', function (e) {
        if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        map.style.transformOrigin = spot.offsetLeft + 'px ' + spot.offsetTop + 'px';
        map.classList.add('zooming');
        setTimeout(function () { window.location.href = spot.getAttribute('href'); }, 650);
      });
    });
    // kalau kembali lewat tombol Back, kamera kembali normal
    window.addEventListener('pageshow', function () { map.classList.remove('zooming'); });
  }

  // Tab (Serendipity Gallery dan Paradise Corner)
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var show = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        show(t);
        history.replaceState(null, '', '#' + t.getAttribute('aria-controls'));
      });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { e.preventDefault(); show(tabs[(i + n + tabs.length) % tabs.length], true); }
      });
    });
    var fromHash = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; })[0];
    show(fromHash || tabs[0]);
  });

  // Review: tampil 9 dulu, lalu "Show more memories"
  var more = document.getElementById('rv-more');
  if (more) {
    var step = 9;
    var later = function () { return document.querySelectorAll('.rv.is-later'); };
    var label = function () {
      var left = later().length;
      more.hidden = left === 0;
      more.textContent = 'Show more memories (' + left + ' more)';
    };
    more.addEventListener('click', function () {
      var l = later();
      for (var i = 0; i < Math.min(step, l.length); i++) l[i].classList.remove('is-later');
      label();
    });
    label();
  }

  // ---------- Music player ----------
  // Tidak pernah menyala sendiri pada kunjungan pertama. Status (nyala, volume, bisu, posisi lagu)
  // diingat di browser supaya bisa lanjut saat pindah halaman.
  var player = document.querySelector('[data-player]');
  if (player) {
    var KEY = 'soraoto-music';
    var st = { on: false, vol: 0.6, muted: false, pos: 0 };
    try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) for (var k in saved) st[k] = saved[k]; } catch (e) {}
    var q = function (n) { return player.querySelector('[data-mp="' + n + '"]'); };
    var startBtn = q('start'), onBox = player.querySelector('.mp-on'), playBtn = q('toggle'), muteBtn = q('mute'), vol = q('vol'), titleEl = q('title');
    var ac = null, gain = null, buf = null, src = null, startedAt = 0, offset = 0;
    var save = function () {
      if (src && ac && buf) st.pos = (offset + ac.currentTime - startedAt) % buf.duration;
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    };
    var setGain = function () { if (gain) gain.gain.setTargetAtTime(st.muted ? 0 : st.vol * 0.9, ac.currentTime, 0.05); };
    var paint = function (playing, label) {
      startBtn.hidden = true; onBox.hidden = false;
      player.classList.toggle('playing', playing);
      player.classList.toggle('muted', st.muted);
      playBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
      muteBtn.setAttribute('aria-label', st.muted ? 'Unmute music' : 'Mute music');
      muteBtn.setAttribute('aria-pressed', st.muted ? 'true' : 'false');
      titleEl.textContent = label;
    };
    var load = function () {
      var tryFile = function (url) {
        return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
          .then(function (ab) { return new Promise(function (ok, no) { ac.decodeAudioData(ab, ok, no); }); });
      };
      return tryFile('music/soraoto-mikrokosmos.ogg').catch(function () { return tryFile('music/soraoto-mikrokosmos.mp3'); });
    };
    var play = function () {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { titleEl.textContent = 'Not supported here'; return; }
      if (!ac) { ac = new AC(); gain = ac.createGain(); gain.connect(ac.destination); setGain(); }
      st.on = true; save();
      if (src) { ac.resume(); paint(true, 'Town Theme'); return; }
      paint(false, 'Loading…');
      (buf ? Promise.resolve(buf) : load()).then(function (b) {
        buf = b;
        if (!st.on) return;
        src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(gain);
        offset = (st.pos || 0) % buf.duration; startedAt = ac.currentTime;
        src.start(0, offset);
        ac.resume();
        // Browser bisa menahan suara sampai pengunjung menekan sesuatu: tampilkan ajakan menekan ▶
        setTimeout(function () {
          if (ac.state === 'running') paint(true, 'Town Theme');
          else paint(false, 'Tap ▶ to keep listening');
        }, 250);
      }).catch(function () { paint(false, 'Could not load'); st.on = false; save(); });
    };
    var pause = function () { st.on = false; save(); if (ac) ac.suspend(); paint(false, 'Paused'); };
    vol.value = Math.round(st.vol * 100);
    startBtn.addEventListener('click', play);
    playBtn.addEventListener('click', function () { player.classList.contains('playing') ? pause() : play(); });
    muteBtn.addEventListener('click', function () { st.muted = !st.muted; setGain(); save(); player.classList.toggle('muted', st.muted); muteBtn.setAttribute('aria-pressed', st.muted ? 'true' : 'false'); muteBtn.setAttribute('aria-label', st.muted ? 'Unmute music' : 'Mute music'); });
    vol.addEventListener('input', function () { st.vol = Number(vol.value) / 100; if (st.vol > 0) st.muted = false; player.classList.toggle('muted', st.muted); setGain(); save(); });
    window.addEventListener('pagehide', save);
    // Lanjut dari halaman sebelumnya hanya kalau pengunjung sendiri yang menyalakannya tadi
    if (st.on) play();
  }

  // ---------- Estimator harga (Yet To Come Station) ----------
  var est = document.getElementById('estimator');
  if (est && typeof priceList !== 'undefined') {
    var sel = { svc: 0, size: 0, add: {} };
    var money = function (n) { return '$' + n; };
    var ticket = document.getElementById('ticket');
    var out = function (id) { return document.getElementById(id); };
    var fromUrl = (location.search.match(/[?&]service=(\d+)/) || [])[1];
    if (fromUrl && priceList[fromUrl]) sel.svc = Number(fromUrl);

    var radios = function (name, items, current, label) {
      return items.map(function (it, i) {
        return '<label class="chip"><input type="radio" name="' + name + '" value="' + i + '"' + (i === current ? ' checked' : '') + '><span>' + label(it) + '</span></label>';
      }).join('');
    };
    var draw = function () {
      var s = priceList[sel.svc];
      est.querySelector('[data-est="services"]').innerHTML = radios('est-service', priceList, sel.svc, function (p) { return p.name; });
      est.querySelector('[data-est="sizes"]').innerHTML = s.sizes.map(function (z, i) {
        return '<label class="tier"><input type="radio" name="est-size" value="' + i + '"' + (i === sel.size ? ' checked' : '') + '>' +
          '<span><span class="tier-name">' + z[0] + '</span><span class="tier-price">' + money(z[1]) + '</span><span class="tier-time">' + s.time + '</span></span></label>';
      }).join('');
      est.querySelector('[data-est="includes"]').innerHTML = s.includes.map(function (t) { return '<li>' + t + '</li>'; }).join('');
      est.querySelector('[data-est="addons"]').innerHTML = s.addons.map(function (a, i) {
        var n = sel.add[i] || 0;
        return '<div class="addon"><span>' + a[0] + ' <b>' + (a[2] ? 'from ' : '') + money(a[1]) + '</b></span>' +
          '<span class="qty"><button type="button" data-i="' + i + '" data-d="-1" aria-label="Less ' + a[0] + '"' + (n === 0 ? ' disabled' : '') + '>−</button>' +
          '<b aria-live="polite">' + n + '</b>' +
          '<button type="button" data-i="' + i + '" data-d="1" aria-label="More ' + a[0] + '"' + (n >= a[3] ? ' disabled' : '') + '>+</button></span></div>';
      }).join('');
      total();
    };
    var total = function () {
      var s = priceList[sel.svc], z = s.sizes[sel.size], sum = z[1], from = false, lines = [];
      s.addons.forEach(function (a, i) {
        var n = sel.add[i] || 0;
        if (n) { sum += a[1] * n; lines.push((n > 1 ? n + '× ' : '') + a[0] + ' ' + money(a[1] * n)); if (a[2]) from = true; }
      });
      var head = s.name + (s.sizes.length > 1 ? ' · ' + z[0] : '') + ' ' + money(z[1]);
      out('t-summary').textContent = head;
      out('t-lines').innerHTML = lines.map(function (l) { return '<li>+ ' + l + '</li>'; }).join('');
      out('t-total').textContent = money(sum);
      out('t-from').textContent = from ? ' · starting estimate' : '';
      out('f-ticket').value = head + (lines.length ? ' + ' + lines.join(', ') : '') + ' = ' + money(sum) + (from ? ' (starting estimate)' : '');
      out('f-total').value = sum;
      out('f-service').value = s.name + (s.sizes.length > 1 ? ' - ' + z[0] : '');
      out('f-ticket').dataset.item = 'Kinatarts - ' + s.name + (s.sizes.length > 1 ? ' - ' + z[0] : '') + s.addons.map(function (a, i) { var n = sel.add[i] || 0; return n ? ' + ' + (n > 1 ? n + 'x ' : '') + a[0] : ''; }).join('');
      syncPay();
      ticket.hidden = false;
    };
    est.addEventListener('change', function (e) {
      if (e.target.name === 'est-service') { sel = { svc: Number(e.target.value), size: 0, add: {} }; draw(); est.querySelector('input[name="est-service"]:checked').focus(); }
      if (e.target.name === 'est-size') { sel.size = Number(e.target.value); total(); }
    });
    est.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      var i = Number(b.dataset.i), a = priceList[sel.svc].addons[i];
      sel.add[i] = Math.max(0, Math.min(a[3], (sel.add[i] || 0) + Number(b.dataset.d)));
      draw();
      var again = est.querySelector('button[data-i="' + i + '"][data-d="' + b.dataset.d + '"]');
      (again && !again.disabled ? again : est.querySelector('button[data-i="' + i + '"]:not([disabled])') || est).focus();
    });
    est.hidden = false;
    var fallback = document.getElementById('service-fallback');
    if (fallback) fallback.remove();
    draw();
  }

  // ---------- Brief dan pembayaran (Yet To Come Station) ----------
  // ORDER_ENDPOINT: alamat penerima brief.
  //   '/api/order' -> dashboard order di web sendiri (/admin), aktif sejak 2026-12-23. Butuh
  //                   database D1 + Cloudflare Access dipasang (README: "Dashboard order").
  //   (cadangan) Web app URL Google Apps Script dari apps-script/orders.gs, berakhiran /exec -> Google Sheet.
  //   Terisi  -> "Send my brief" mengirim brief, klien dapat Order ID, lalu tombol bayar menyala.
  //              Kalau pengiriman gagal, otomatis kembali ke cara lama.
  //   Kosong  -> cara lama: tombol bayar menyala saat brief lengkap, klien menyalin brief dan mengirim lewat DM.
  // PAYPAL_CLIENT_ID: Client ID dari PayPal Developer (akun Business). Publik, aman ditaruh di sini.
  //   Terisi  -> tombol PayPal resmi (Smart Buttons) dengan pilihan kartu.
  //   Kosong  -> tombol PayPal klasik ke PAYPAL_EMAIL.
  var ORDER_ENDPOINT = '/api/order';
  var PAYPAL_CLIENT_ID = 'BAARCi4jvRqI__uoAizNUY75wLSk9OU-4g648DatJc9r69INuAAhaCu9BNN8rLfjGYHP3X4rZ-PSIEnxFI';
  var PAYPAL_EMAIL = 'rusticsunsetstudio@gmail.com';
  var KOFI_URL = 'https://ko-fi.com/kinatarts/commissions'; // halaman komisi, bukan halaman donasi
  var brief = document.getElementById('brief');
  var pay = document.getElementById('pay');
  var order = { id: '', sent: false, failed: false, paid: false };
  var smart = { actions: null, failed: false, approved: false };
  var byId = function (id) { return document.getElementById(id); };
  var amount = function () { return Number(byId('f-total').value) || 0; };
  var itemName = function () {
    var t = byId('f-ticket');
    return ((order.id ? order.id + ' ' : '') + (t.dataset.item || 'Kinatarts commission')).slice(0, 127);
  };
  var briefText = function () {
    var f = brief.elements, t = byId('f-ticket');
    return [
      'KINATARTS ORDER BRIEF',
      order.id ? 'Order ID: ' + order.id : null,
      'Ticket: ' + (t ? t.value : ''),
      'Name: ' + f.name.value.trim(),
      'Email: ' + f.email.value.trim(),
      'X / Discord: ' + f.contact.value.trim(),
      'Character: ' + f.character.value.trim(),
      'References: ' + (f.reference_link.value.trim() || '-')
    ].filter(function (l) { return l !== null; }).join('\n');
  };
  // Tombol bayar menyala kalau: brief lengkap + TOS dicentang, dan (kalau ORDER_ENDPOINT terisi) brief sudah terkirim.
  var payReady = function () {
    if (order.paid) return false;
    if (order.sent) return true;
    if (ORDER_ENDPOINT && !order.failed) return false;
    return amount() > 0 && brief.checkValidity();
  };
  function syncPay() {
    if (!pay || !brief) return;
    var sum = amount(), ready = payReady();
    pay.querySelectorAll('[data-pay-amt]').forEach(function (el) { el.textContent = '$' + sum; });
    var pp = byId('pay-paypal'), kf = byId('pay-kofi'), useSmart = PAYPAL_CLIENT_ID && !smart.failed;
    if (ready) {
      var q = new URLSearchParams({
        cmd: '_xclick', business: PAYPAL_EMAIL, currency_code: 'USD', charset: 'utf-8',
        amount: sum.toFixed(2), item_name: itemName(), no_shipping: '1',
        on0: 'Contact', os0: brief.elements.contact.value.trim().slice(0, 64)
      });
      if (order.id) q.set('custom', order.id);
      pp.href = 'https://www.paypal.com/cgi-bin/webscr?' + q.toString();
      kf.href = KOFI_URL;
    } else {
      pp.removeAttribute('href'); kf.removeAttribute('href');
    }
    pp.hidden = !!useSmart;
    byId('pp-smart').hidden = !useSmart;
    if (smart.actions) smart.actions[ready ? 'enable' : 'disable']();
    byId('pp-smart').classList.toggle('is-off', !ready);
    [pp, kf].forEach(function (a) { a.setAttribute('aria-disabled', ready ? 'false' : 'true'); });
    byId('copy-brief').disabled = !(ready || order.paid);
    byId('pay-wait').hidden = ready || order.paid;
    byId('pay-wait').textContent = ORDER_ENDPOINT && !order.failed
      ? 'Send your brief first, then these buttons wake up ♪'
      : 'Fill in your brief and tick the TOS box first, then these buttons wake up ♪';
    byId('pay-order').hidden = !order.id;
    byId('pay-order-id').textContent = order.id;
    byId('kofi-what').textContent = order.id ? 'your Order ID (' + order.id + ')' : 'your ticket';
    byId('pay-dm').hidden = order.sent;
  }

  // PayPal Smart Buttons (hanya kalau PAYPAL_CLIENT_ID terisi)
  function loadSmartButtons() {
    var box = byId('pp-smart');
    var giveUp = function () { smart.failed = true; box.innerHTML = ''; syncPay(); };
    var s = document.createElement('script');
    s.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(PAYPAL_CLIENT_ID) + '&currency=USD&intent=capture&components=buttons';
    s.onerror = giveUp;
    s.onload = function () {
      if (!window.paypal || !paypal.Buttons) return giveUp();
      paypal.Buttons({
        style: { layout: 'vertical', shape: 'pill', color: 'gold', label: 'pay' },
        onInit: function (data, actions) { smart.actions = actions; syncPay(); },
        onClick: function () { syncPay(); },
        createOrder: function (data, actions) {
          var unit = {
            description: itemName(),
            amount: { currency_code: 'USD', value: amount().toFixed(2) }
          };
          if (order.id) unit.custom_id = order.id;
          return actions.order.create({ purchase_units: [unit], application_context: { shipping_preference: 'NO_SHIPPING' } });
        },
        onApprove: function (data, actions) {
          smart.approved = true;
          return actions.order.capture().then(function (d) {
            order.paid = true;
            var done = byId('pay-done');
            done.hidden = false;
            done.textContent = 'Payment received, thank you so much! 💜 ' + (order.id
              ? 'I have your brief (' + order.id + ') and will message you soon.'
              : 'Please send your copied brief to me on X or Discord so I can match it with your payment.');
            if (ORDER_ENDPOINT && order.id) {
              fetch(ORDER_ENDPOINT, { method: 'POST', body: new URLSearchParams({
                action: 'paid', order_id: order.id, paypal_id: d && d.id ? d.id : data.orderID, amount: amount().toFixed(2)
              }) }).catch(function () {});
            }
            syncPay();
          }, function (e) {
            // Kartu ditolak: klien boleh memilih cara bayar lain di jendela yang sama.
            if (/INSTRUMENT_DECLINED/.test(String(e && e.message || e))) { smart.approved = false; return actions.restart(); }
            throw e;
          });
        },
        onError: function () {
          var done = byId('pay-done');
          done.hidden = false;
          // Gagal setelah klien menyetujui: uang mungkin sudah terkirim, jadi jangan tawarkan bayar lagi.
          if (smart.approved) {
            if (order.paid) return;
            order.paid = true;
            done.textContent = 'I couldn’t confirm your payment T_T Please don’t pay again yet! Check your PayPal activity, then DM me on X or Discord' + (order.id ? ' with your order ID (' + order.id + ')' : '') + ' and I’ll check it for you.';
            return syncPay();
          }
          done.textContent = 'PayPal had a little hiccup T_T You can try the classic PayPal link or Ko-fi below.';
          giveUp();
        }
      }).render(box).catch(giveUp);
    };
    document.head.appendChild(s);
  }

  if (brief && pay && est && typeof priceList !== 'undefined') {
    pay.hidden = false;
    byId('pay-nojs').remove();
    brief.addEventListener('input', syncPay);
    brief.addEventListener('change', syncPay);
    byId('copy-brief').addEventListener('click', function () {
      var text = briefText(), msg = byId('copy-msg');
      var done = function () { msg.textContent = order.sent ? 'Copied! Keep it for your notes ♪' : 'Copied! Paste it in a DM to me on X or Discord ♪'; };
      var old = function () {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { msg.textContent = 'Copy didn’t work here, please copy your brief by hand T_T'; }
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, old); else old();
    });
    if (PAYPAL_CLIENT_ID) loadSmartButtons();
    syncPay();
  }

  if (brief) {
    var msg = byId('form-msg');
    brief.addEventListener('submit', function (e) {
      e.preventDefault();
      var hasPay = pay && !pay.hidden;
      if (!ORDER_ENDPOINT) {
        msg.textContent = hasPay
          ? 'Thank you! Tap “Copy my brief” in the ticket, pay with PayPal or Ko-fi, then send the brief to me on X @kinatarts or Discord 💜'
          : 'Thank you! Please send your brief to me on X @kinatarts or Discord 💜';
        return;
      }
      if (order.sent) return;
      var btn = brief.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending…';
      msg.textContent = '';
      var data = new URLSearchParams(new FormData(brief));
      fetch(ORDER_ENDPOINT, { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok || !res.order_id) throw new Error('not ok');
          order.sent = true; order.id = res.order_id;
          // Brief terkirim: kunci form supaya isi dan nominal tidak berubah lagi.
          Array.prototype.forEach.call(brief.elements, function (el) { if (el.type !== 'hidden') el.disabled = true; });
          if (est) est.querySelectorAll('input,button').forEach(function (el) { el.disabled = true; });
          brief.classList.add('is-sent');
          btn.textContent = 'Brief sent ♪';
          msg.innerHTML = '';
          msg.append('Brief received! Your order ID is ', Object.assign(document.createElement('b'), { textContent: order.id }),
            hasPay ? '. Now pay in the ticket (PayPal or Ko-fi) and I’ll get back to you soon 💜'
                   : '. I’ll get back to you soon 💜');
          syncPay();
        })
        .catch(function () {
          order.failed = true;
          btn.disabled = false;
          btn.textContent = 'Send my brief';
          msg.textContent = hasPay
            ? 'Hmm, the order desk couldn’t send your brief T_T Please tap “Copy my brief”, pay in the ticket, then send the brief to me on X @kinatarts or Discord.'
            : 'Hmm, the order desk couldn’t send your brief T_T Please send it to me on X @kinatarts or Discord.';
          syncPay();
        });
    });
  }
})();

/* ---------- Pilihan mata uang (menu atas) ----------
   Harga resmi dan pembayaran selalu USD. Mata uang lain hanya perkiraan yang ditulis di sebelah harga.
   Kurs dari open.er-api.com (gratis, diperbarui sehari sekali; tautan "Rates By Exchange Rate API" wajib tampil).
   Kurs hanya diambil kalau pengunjung memilih mata uang selain USD, lalu disimpan sehari di browsernya. */
(function () {
  var box = document.querySelector('[data-currency]'), main = document.querySelector('main');
  if (!box || !main || !window.fetch || !window.Intl) return;
  var CODES = 'AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLF CLP CNH CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HRK HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX UYU UZS VES VND VUV WST XAF XCD XCG XOF XPF YER ZAR ZMW ZWG'.split(' ');
  var POPULAR = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'SGD', 'MYR', 'PHP', 'IDR'];
  var KEY = 'soraoto-currency', RATES = 'soraoto-rates', DAY = 864e5;
  var sel = box.querySelector('select'), msg = box.querySelector('[data-currency-msg]');
  var note = document.querySelector('[data-currency-note]'), cur = 'USD', data = null;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var names = null;
  try { names = new Intl.DisplayNames(['en'], { type: 'currency' }); } catch (e) {}
  var label = function (c) {
    var n = c;
    try { n = names ? names.of(c) : c; } catch (e) {}
    return n === c ? c : c + ' · ' + n;
  };
  var group = function (title, list) {
    var g = document.createElement('optgroup');
    g.label = title;
    list.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = label(c); g.appendChild(o); });
    sel.appendChild(g);
  };
  sel.innerHTML = '';
  group('Popular', POPULAR);
  group('All currencies', CODES.filter(function (c) { return POPULAR.indexOf(c) < 0; }));

  var format = function (usd) {
    var v = usd * data.rates[cur], o = { style: 'currency', currency: cur };
    if (v >= 20) { o.maximumFractionDigits = 0; o.minimumFractionDigits = 0; }
    // Perkiraan tidak perlu sampai satuan terkecil: 2,687,431 ditulis 2,687,000
    if (v >= 10000) { var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 3); v = Math.round(v / p) * p; }
    return new Intl.NumberFormat('en', o).format(v);
  };

  var watch = null;
  var paint = function () {
    box.querySelector('[data-currency-code]').textContent = cur;
    if (watch) watch.disconnect();
    main.querySelectorAll('.cur-x').forEach(function (e) { e.remove(); });
    var on = cur !== 'USD' && data;
    if (on) {
      var walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), found = [], n;
      while ((n = walk.nextNode())) if (/\$\d/.test(n.nodeValue)) found.push(n);
      found.forEach(function (t) {
        var p = t.parentElement;
        // Tombol bayar tetap USD, dan rincian tiket cukup totalnya saja.
        if (p.closest('[data-pay-amt],script,style,#t-summary,#t-lines')) return;
        var usd = Number(t.nodeValue.match(/\$(\d[\d,]*(?:\.\d+)?)/)[1].replace(/,/g, ''));
        if (!usd) return;
        var s = document.createElement('small');
        s.className = 'cur-x';
        s.textContent = ' ≈ ' + format(usd);
        // Di dalam kalimat, tulis tepat setelah angkanya; di daftar harga, setelah teksnya.
        var end = t.nodeValue.search(/\$\d/) + t.nodeValue.match(/\$\d[\d,]*(?:\.\d+)?/)[0].length;
        if (p.tagName === 'P' || p.tagName === 'LI') t.splitText(end);
        p.insertBefore(s, t.nextSibling);
      });
    } else main.normalize();
    if (note) {
      note.hidden = !on;
      if (on) note.querySelector('[data-currency-text]').textContent = 'Amounts in ' + cur + ' are estimates using rates from ' +
        new Date(data.time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) +
        '. You pay in USD, and PayPal, Ko-fi or your bank converts it at their own rate.';
    }
    // Estimator menulis ulang harganya setiap kali dipilih, jadi perkiraannya ikut ditulis ulang.
    var est = document.getElementById('estimator'), tot = document.getElementById('t-total');
    if (on && est && tot) {
      watch = watch || new MutationObserver(paint);
      watch.observe(est, { childList: true, subtree: true });
      watch.observe(tot, { childList: true });
    }
  };

  var getRates = function () {
    var old = null;
    try { old = JSON.parse(store.get(RATES)); } catch (e) {}
    if (old && old.rates && Date.now() - old.got < DAY) return Promise.resolve(old);
    return fetch('https://open.er-api.com/v6/latest/USD').then(function (r) { return r.json(); }).then(function (j) {
      if (j.result !== 'success' || !j.rates) throw new Error('rates');
      var d = { rates: j.rates, time: j.time_last_update_unix * 1000, got: Date.now() };
      store.set(RATES, JSON.stringify(d));
      return d;
    }).catch(function (e) {
      if (old && old.rates && Date.now() - old.got < 7 * DAY) return old;
      throw e;
    });
  };

  var choose = function (c, save) {
    if (save) store.set(KEY, c);
    msg.textContent = '';
    sel.value = c;
    if (c === 'USD') { cur = c; return paint(); }
    getRates().then(function (d) {
      if (sel.value !== c) return;
      if (!(d.rates[c] > 0)) throw new Error('no rate');
      data = d; cur = c; paint();
    }).catch(function () {
      if (sel.value !== c) return;
      cur = 'USD'; sel.value = 'USD'; paint();
      msg.textContent = 'Rates are napping, showing USD';
    });
  };
  sel.addEventListener('change', function () { choose(sel.value, true); });
  box.hidden = false;
  var saved = store.get(KEY);
  choose(saved && CODES.concat(POPULAR).indexOf(saved) >= 0 ? saved : 'USD', false);
})();
