(function(){
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // commission status line
  if (typeof commissionStatus === 'string') {
    document.querySelectorAll('[data-slots]').forEach(function(el){ el.textContent = commissionStatus; });
  }

  // Live2D picker on the home page
  var stage = document.getElementById('stage');
  var stageName = document.getElementById('stage-name');
  document.querySelectorAll('.pick').forEach(function(btn){
    btn.addEventListener('click', function(){
      document.querySelectorAll('.pick').forEach(function(x){ x.setAttribute('aria-pressed','false'); });
      btn.setAttribute('aria-pressed','true');
      var swap = function(){
        stage.src = btn.dataset.full;
        stage.alt = btn.dataset.name + ' Live2D model sheet by Kinatarts';
        stageName.textContent = btn.dataset.name;
        stage.style.opacity = 1;
      };
      if (calm) { swap(); return; }
      stage.style.opacity = 0;
      setTimeout(swap, 200);
    });
  });

  // Skyroom Radio: never autoplays, only starts on a click
  var playBtn = document.getElementById('radio-play');
  if (playBtn) {
    var room = document.getElementById('skyroom');
    var track = document.getElementById('radio-track');
    var ac = null, tick = null;
    var tune = [523.25,659.25,783.99,880,783.99,659.25,587.33,659.25,523.25,587.33,659.25,783.99,659.25,587.33,523.25,392];
    var note = function(f, vol, len){
      var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + 0.05);
    };
    var show = function(on){
      room.classList.toggle('on-air', on);
      document.getElementById('ic-play').style.display = on ? 'none' : 'block';
      document.getElementById('ic-pause').style.display = on ? 'block' : 'none';
      playBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
      playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      track.textContent = on ? 'Now playing · desk mix' : 'Press play for a desk song';
    };
    playBtn.addEventListener('click', function(){
      if (tick) { clearInterval(tick); tick = null; show(false); return; }
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ac = ac || new AC(); ac.resume();
      var i = 0;
      tick = setInterval(function(){
        note(tune[i % tune.length], 0.09, 0.9);
        if (i % 4 === 0) note(tune[i % tune.length] / 4, 0.05, 1.4);
        i++;
      }, 330);
      show(true);
    });
  }

  // Gallery filter + large view
  var wall = document.getElementById('wall');
  if (wall) {
    var pieces = Array.prototype.slice.call(wall.querySelectorAll('.piece'));
    var filterBtns = document.querySelectorAll('.filters button');
    var setFilter = function(kind){
      filterBtns.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.kind === kind ? 'true' : 'false'); });
      pieces.forEach(function(p){ p.hidden = !(kind === 'all' || p.dataset.kind === kind); });
    };
    filterBtns.forEach(function(b){
      b.addEventListener('click', function(){
        setFilter(b.dataset.kind);
        history.replaceState(null, '', b.dataset.kind === 'all' ? location.pathname : '#' + b.dataset.kind);
      });
    });
    var fromHash = location.hash.replace('#','');
    if (['live2d','mascot','illustration','ych'].indexOf(fromHash) > -1) setFilter(fromHash);

    var viewer = document.getElementById('viewer');
    var big = document.getElementById('viewer-img');
    var cap = document.getElementById('viewer-cap');
    var current = 0;
    var visible = function(){ return pieces.filter(function(p){ return !p.hidden; }); };
    var open = function(piece){
      var list = visible(); current = list.indexOf(piece);
      paint(list);
      if (viewer.showModal) viewer.showModal(); else viewer.setAttribute('open','');
    };
    var paint = function(list){
      var img = list[current].querySelector('img');
      big.src = img.dataset.full; big.alt = img.alt;
      var fc = list[current].querySelector('figcaption');
      cap.textContent = fc.firstChild.textContent.trim() + ' · ' + fc.querySelector('small').textContent + '  (' + (current + 1) + ' / ' + list.length + ')';
    };
    var step = function(d){ var list = visible(); current = (current + d + list.length) % list.length; paint(list); };
    pieces.forEach(function(p){ p.querySelector('button').addEventListener('click', function(){ open(p); }); });
    document.getElementById('viewer-prev').addEventListener('click', function(){ step(-1); });
    document.getElementById('viewer-next').addEventListener('click', function(){ step(1); });
    document.getElementById('viewer-close').addEventListener('click', function(){ viewer.close(); });
    viewer.addEventListener('click', function(e){ if (e.target === viewer || e.target.classList.contains('viewer-in')) viewer.close(); });
    document.addEventListener('keydown', function(e){
      if (!viewer.open) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    var x0 = null;
    viewer.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    viewer.addEventListener('touchend', function(e){
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  // Order brief: packages and add-ons follow the chosen service, plus a rough estimate
  var brief = document.getElementById('brief');
  if (brief) {
    var service = document.getElementById('f-service');
    var pkg = document.getElementById('f-package');
    var est = document.getElementById('estimate-total');
    var allOpts = Array.prototype.slice.call(pkg.querySelectorAll('option[data-for]'));
    var addons = Array.prototype.slice.call(brief.querySelectorAll('[data-addon-for]'));
    var money = function(n){ return '$' + n; };
    var refresh = function(){
      var s = service.value;
      allOpts.forEach(function(o){ o.hidden = o.dataset.for !== s; o.disabled = o.dataset.for !== s; });
      if (pkg.selectedOptions[0] && pkg.selectedOptions[0].disabled) pkg.value = '';
      addons.forEach(function(a){
        var show = a.dataset.addonFor.split(' ').indexOf(s) > -1;
        a.hidden = !show;
        if (!show) a.querySelector('input').checked = false;
      });
      document.getElementById('addon-box').hidden = !s;
      var total = 0, chosen = pkg.selectedOptions[0];
      if (chosen && chosen.dataset.price) total += +chosen.dataset.price;
      addons.forEach(function(a){ var i = a.querySelector('input'); if (i.checked && i.dataset.price) total += +i.dataset.price; });
      est.textContent = total ? 'from ' + money(total) : '—';
    };
    service.addEventListener('change', refresh);
    pkg.addEventListener('change', refresh);
    addons.forEach(function(a){ a.querySelector('input').addEventListener('change', refresh); });
    refresh();

    brief.addEventListener('submit', function(e){
      var msg = document.getElementById('form-msg');
      if (!brief.getAttribute('action') || brief.getAttribute('action').indexOf('[') === 0) {
        e.preventDefault();
        msg.textContent = 'The order form is not switched on yet. Please send your brief to me on X or Discord for now.';
      }
    });
  }
})();
