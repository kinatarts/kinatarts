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
        map.style.transformOrigin = spot.style.left + ' ' + spot.style.top;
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

  // ---------- Pembayaran (Yet To Come Station) ----------
  // Tombol PayPal klasik (cmd=_xclick) dan Ko-fi, aktif hanya kalau brief lengkap dan TOS dicentang.
  // Form belum punya layanan pengirim, jadi klien menyalin brief lalu mengirimnya lewat X atau Discord.
  var PAYPAL_EMAIL = 'rusticsunsetstudio@gmail.com';
  var KOFI_URL = 'https://ko-fi.com/kinatarts';
  var brief = document.getElementById('brief');
  var pay = document.getElementById('pay');
  var briefText = function () {
    var f = brief.elements, t = document.getElementById('f-ticket');
    return [
      'KINATARTS ORDER BRIEF',
      'Ticket: ' + (t ? t.value : ''),
      'Name: ' + f.name.value.trim(),
      'Email: ' + f.email.value.trim(),
      'X / Discord: ' + f.contact.value.trim(),
      'Character: ' + f.character.value.trim(),
      'References: ' + (f.reference_link.value.trim() || '-')
    ].join('\n');
  };
  function syncPay() {
    if (!pay || !brief) return;
    var t = document.getElementById('f-ticket'), sum = Number(document.getElementById('f-total').value) || 0;
    var ready = sum > 0 && brief.checkValidity();
    pay.querySelectorAll('[data-pay-amt]').forEach(function (el) { el.textContent = '$' + sum; });
    var pp = document.getElementById('pay-paypal'), kf = document.getElementById('pay-kofi');
    if (ready) {
      var q = new URLSearchParams({
        cmd: '_xclick', business: PAYPAL_EMAIL, currency_code: 'USD', charset: 'utf-8',
        amount: sum.toFixed(2), item_name: (t.dataset.item || 'Kinatarts commission').slice(0, 127),
        on0: 'Contact', os0: brief.elements.contact.value.trim().slice(0, 64), no_shipping: '1'
      });
      pp.href = 'https://www.paypal.com/cgi-bin/webscr?' + q.toString();
      kf.href = KOFI_URL;
    } else {
      pp.removeAttribute('href'); kf.removeAttribute('href');
    }
    [pp, kf].forEach(function (a) { a.setAttribute('aria-disabled', ready ? 'false' : 'true'); });
    document.getElementById('copy-brief').disabled = !ready;
    document.getElementById('pay-wait').hidden = ready;
  }
  if (brief && pay && est && typeof priceList !== 'undefined') {
    pay.hidden = false;
    document.getElementById('pay-nojs').remove();
    brief.addEventListener('input', syncPay);
    brief.addEventListener('change', syncPay);
    document.getElementById('copy-brief').addEventListener('click', function () {
      var text = briefText(), msg = document.getElementById('copy-msg');
      var done = function () { msg.textContent = 'Copied! Paste it in a DM to me on X or Discord ♪'; };
      var old = function () {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { msg.textContent = 'Copy didn’t work here, please copy your brief by hand T_T'; }
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, old); else old();
    });
    syncPay();
  }
  if (brief) {
    brief.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-msg').textContent = pay && !pay.hidden
        ? 'Thank you! The order desk can’t send briefs on its own yet. Tap “Copy my brief” in the ticket, pay with PayPal or Ko-fi, then send the brief to me on X @kinatarts or Discord 💜'
        : 'Thank you! The order desk can’t send briefs on its own yet. Please send your brief to me on X @kinatarts or Discord 💜';
    });
  }
})();
