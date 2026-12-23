/* Opening Soraoto Town: hanya sekali per pengunjung (diingat di browser), selalu bisa di-Skip.
   Kalau pengunjung memilih kurangi gerak: tanpa geser, tanpa animasi, teks langsung utuh. */
(function () {
  var root = document.documentElement;
  var box = document.getElementById('opening');
  if (!box || root.className.indexOf('show-opening') === -1) return;

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'soraoto-opening-seen';
  // Satu kalimat saja (masukan mentor 2026-12-23: intro terlalu lama). Boleh ditambah baris, tombolnya menyesuaikan.
  var lines = [
    "Hi, I'm Kinata! I draw Live2D models, mascots and illustrations. Pick a sign and come wander around 💜"
  ];
  var last = lines.length - 1;
  var scene = box.querySelector('.op-scene');
  var layers = Array.prototype.slice.call(box.querySelectorAll('.op-layer'));
  var title = box.querySelector('.op-title');
  var walkBtn = box.querySelector('.op-walk');
  var skipBtn = box.querySelector('.op-skip');
  var arrive = box.querySelector('.op-arrive');
  var lineEl = box.querySelector('.op-line');
  var countEl = box.querySelector('.op-count');
  var nextBtn = box.querySelector('.op-next');
  var timers = [], typer = null, line = 0, chars = 0, walking = false;

  // Bagian halaman di belakang opening tidak bisa disentuh selama opening terbuka
  var behind = document.querySelectorAll('body > header, body > main, body > footer, body > .skip');
  behind.forEach(function (el) { el.setAttribute('inert', ''); });
  walkBtn.focus();

  // 2.5D: lapisan bergeser mengikuti kursor (jauh pelan, dekat cepat)
  var mx = 0, my = 0, frame = null;
  var place = function () {
    frame = null;
    layers.forEach(function (l) {
      var s = walking ? Number(l.dataset.walk) : 1;
      var x = walking ? 0 : -mx * Number(l.dataset.x), y = walking ? 0 : -my * Number(l.dataset.y);
      l.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
    });
  };
  if (!calm) {
    box.addEventListener('mousemove', function (e) {
      if (walking) return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(place);
    });
  }

  var later = function (fn, ms) { timers.push(setTimeout(fn, calm ? 0 : ms)); };

  var showLine = function (i) {
    line = i; chars = 0;
    countEl.textContent = lines.length > 1 ? (i + 1) + ' / ' + lines.length : '';
    clearInterval(typer);
    if (calm) { chars = lines[i].length; lineEl.textContent = lines[i]; nextBtn.textContent = i < last ? 'Next' : "Let's go!"; return; }
    nextBtn.textContent = 'Skip text';
    typer = setInterval(function () {
      chars++;
      lineEl.textContent = lines[i].slice(0, chars);
      if (chars >= lines[i].length) { clearInterval(typer); nextBtn.textContent = i < last ? 'Next' : "Let's go!"; }
    }, 16);
  };

  var close = function () {
    timers.forEach(clearTimeout); clearInterval(typer);
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    behind.forEach(function (el) { el.removeAttribute('inert'); });
    var done = function () {
      root.className = root.className.replace(' show-opening', '').replace('show-opening', '');
      var h = document.querySelector('.town-head h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    };
    if (calm) { done(); return; }
    box.classList.add('op-leaving');
    setTimeout(done, 500);
  };

  walkBtn.addEventListener('click', function () {
    walking = true;
    box.classList.add('walking');
    title.hidden = true;
    place();
    later(function () { scene.style.opacity = 0; }, 1300);
    later(function () {
      box.classList.add('doors-shut');
      arrive.hidden = false;
      later(function () {
        box.classList.add('doors-open');
        later(function () { box.classList.add('doors-gone'); showLine(0); nextBtn.focus(); }, 1350);
      }, 150);
    }, 1900);
  });

  nextBtn.addEventListener('click', function () {
    if (chars < lines[line].length) {
      clearInterval(typer); chars = lines[line].length; lineEl.textContent = lines[line];
      nextBtn.textContent = line < last ? 'Next' : "Let's go!";
    } else if (line < last) {
      showLine(line + 1);
    } else {
      close();
    }
  });

  skipBtn.addEventListener('click', close);
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
