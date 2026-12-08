/* Soraoto Town · gerak kecil dan tab. Semua gerak berhenti kalau pengunjung memilih kurangi gerak. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Status komisi dari slots.js
  if (typeof commissionStatus === 'string') {
    document.querySelectorAll('[data-slots]').forEach(function (el) { el.textContent = commissionStatus; });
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

  // Form brief: belum tersambung ke layanan form (Tahap 4)
  var brief = document.getElementById('brief');
  if (brief) {
    brief.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-msg').textContent =
        'Thank you! The order desk is still being set up, so this form can’t send yet. Please message me on X [@handle] or Discord [server link] with your brief for now 💜';
    });
  }
})();
