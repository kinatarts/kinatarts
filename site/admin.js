/* Dashboard order Kinatarts (/admin).
   Data diambil dari /api/admin/orders (Cloudflare Pages Function + D1), dikunci Cloudflare Access.
   Di laptop (localhost) atau dengan ?demo, halaman memakai data contoh supaya tampilannya bisa dicek. */
(function () {
  var STATUSES = ['New', 'Accepted', 'Paid', 'In progress', 'Done', 'Declined'];
  var API = '/api/admin/orders';
  var demo = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]demo\b/.test(location.search);
  var state = { orders: [], filter: 'Open', q: '', open: {} };
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function say(t, bad) { var m = $('adm-msg'); m.textContent = t || ''; m.classList.toggle('bad', !!bad); }
  function when(iso) {
    try {
      return new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB';
    } catch (e) { return iso; }
  }
  function slug(s) { return s.toLowerCase().replace(/\s+/g, '-'); }

  function demoData() {
    var d = function (h) { return new Date(Date.now() - h * 3600 * 1000).toISOString(); };
    return [
      { id: 'KNT-261219-DEMO', created_at: d(2), status: 'New', name: 'Demo Client', email: 'client@example.com', contact: '@democlient', service: 'Live2D model art - Half body', ticket: 'Live2D model art · Half body $250 + 2× Extra expression $60 = $310', estimate_usd: 310, character: 'A sleepy cloud girl with a matcha cup hair clip. Soft blue palette, cozy hoodie, keep the star-shaped freckles.', reference_link: 'https://example.com/ref', payment: '', note: '' },
      { id: 'KNT-261218-AB12', created_at: d(26), status: 'Paid', name: 'Sample Streamer', email: 'streamer@example.com', contact: 'sample_streamer (Discord)', service: 'Mascot Design - Front and back', ticket: 'Mascot Design · Front and back $85 = $85', estimate_usd: 85, character: 'Round fox mascot for my stream, orange and cream, tiny scarf.', reference_link: '', payment: 'PayPal $85.00 (DEMO123) - check PayPal', note: 'Sketch due Monday' },
      { id: 'KNT-261215-QX7P', created_at: d(100), status: 'Done', name: 'Example OC Owner', email: 'oc@example.com', contact: '@exampleoc', service: 'Anime illustration - Full body', ticket: 'Anime illustration · Full body $110 = $110', estimate_usd: 110, character: 'My knight OC in a spring garden.', reference_link: '', payment: 'Ko-fi', note: '' }
    ];
  }

  function load() {
    say('Loading…');
    if (demo) {
      $('adm-demo').hidden = false;
      $('adm-who').textContent = 'Demo mode';
      state.orders = demoData();
      say('');
      return render();
    }
    fetch(API, { credentials: 'same-origin', headers: { 'Accept': 'application/json' } })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }, function () { return { status: r.status, j: null }; }); })
      .then(function (res) {
        if (res.status === 401) return say('Please log in again: reload this page and enter the code Cloudflare sends to your email.', true);
        if (!res.j || !res.j.ok) return say('The order desk is not set up yet (database or login settings). See README: "Dashboard order".', true);
        state.orders = res.j.orders || [];
        $('adm-who').textContent = 'Logged in as ' + res.j.who;
        say('');
        render();
      })
      .catch(function () { say('Could not reach the order desk. Check your connection and press Refresh.', true); });
  }

  function save(o, patch, done) {
    if (demo) { Object.assign(o, patch); render(); return done && done(true); }
    fetch(API, { method: 'PATCH', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ id: o.id }, patch)) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) throw new Error(j.error);
        Object.assign(o, patch); render(); say('Saved ' + o.id + ' ♪'); done && done(true);
      })
      .catch(function () { say('Could not save ' + o.id + '. Please try again.', true); done && done(false); });
  }

  function matches(o) {
    if (state.filter === 'Open' && (o.status === 'Done' || o.status === 'Declined')) return false;
    if (state.filter !== 'Open' && state.filter !== 'All' && o.status !== state.filter) return false;
    if (!state.q) return true;
    var hay = [o.id, o.name, o.email, o.contact, o.service, o.ticket, o.character, o.note].join(' ').toLowerCase();
    return hay.indexOf(state.q) !== -1;
  }

  function renderFilters() {
    var box = $('adm-filters');
    box.innerHTML = '';
    var count = function (f) { return state.orders.filter(function (o) { return f === 'All' || (f === 'Open' ? o.status !== 'Done' && o.status !== 'Declined' : o.status === f); }).length; };
    ['Open', 'All'].concat(STATUSES).forEach(function (f) {
      var b = el('button', 'adm-filter st-' + slug(f), f + ' · ' + count(f));
      b.type = 'button';
      b.setAttribute('aria-pressed', state.filter === f ? 'true' : 'false');
      b.addEventListener('click', function () { state.filter = f; render(); });
      box.appendChild(b);
    });
  }

  function row(label, value, link) {
    var p = el('p', 'adm-row');
    p.appendChild(el('b', null, label));
    if (link && value) {
      var a = el('a', null, value);
      a.href = link; a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a);
    } else {
      p.appendChild(el('span', null, value || '-'));
    }
    return p;
  }

  function card(o) {
    var c = el('article', 'adm-card st-' + slug(o.status));
    var top = el('div', 'adm-card-top');
    var left = el('div');
    left.appendChild(el('p', 'adm-id', o.id));
    left.appendChild(el('h2', null, o.name));
    left.appendChild(el('p', 'adm-sub', when(o.created_at) + ' · ' + (o.service || 'Service not set')));
    top.appendChild(left);

    var right = el('div', 'adm-card-right');
    right.appendChild(el('p', 'adm-price', o.estimate_usd ? '$' + o.estimate_usd : '-'));
    var lab = el('label', 'adm-status');
    lab.appendChild(el('span', 'sr-only', 'Status for ' + o.id));
    var sel = el('select');
    STATUSES.forEach(function (s) { var op = el('option', null, s); op.value = s; if (s === o.status) op.selected = true; sel.appendChild(op); });
    sel.addEventListener('change', function () { save(o, { status: sel.value }); });
    lab.appendChild(sel);
    right.appendChild(lab);
    top.appendChild(right);
    c.appendChild(top);

    var quick = el('div', 'adm-quick');
    quick.appendChild(row('X / Discord', o.contact));
    quick.appendChild(row('Email', o.email, 'mailto:' + o.email + '?subject=' + encodeURIComponent('Your Kinatarts order ' + o.id)));
    quick.appendChild(row('Payment', o.payment || 'Not recorded yet'));
    c.appendChild(quick);

    var det = el('details', 'adm-details');
    det.open = !!state.open[o.id];
    det.addEventListener('toggle', function () { state.open[o.id] = det.open; });
    det.appendChild(el('summary', null, 'Brief and notes'));
    det.appendChild(row('Ticket', o.ticket));
    var ch = el('div', 'adm-brief');
    ch.appendChild(el('b', null, 'Character'));
    ch.appendChild(el('p', null, o.character));
    det.appendChild(ch);
    var ref = o.reference_link && /^https?:\/\//i.test(o.reference_link) ? o.reference_link : '';
    det.appendChild(row('References', o.reference_link, ref));
    var nl = el('label', 'field adm-note');
    nl.appendChild(document.createTextNode('My note (only you see this)'));
    var ta = el('textarea');
    ta.value = o.note || '';
    ta.maxLength = 2000;
    nl.appendChild(ta);
    det.appendChild(nl);
    var sb = el('button', 'pill', 'Save note');
    sb.type = 'button';
    sb.addEventListener('click', function () { sb.disabled = true; save(o, { note: ta.value }, function () { sb.disabled = false; }); });
    det.appendChild(sb);
    c.appendChild(det);
    return c;
  }

  function render() {
    renderFilters();
    var list = $('adm-list');
    list.innerHTML = '';
    var shown = state.orders.filter(matches);
    if (!shown.length) {
      list.appendChild(el('p', 'adm-empty', state.orders.length ? 'No orders match this filter.' : 'No briefs yet. They will appear here as soon as a client presses "Send my brief" ♪'));
      return;
    }
    shown.forEach(function (o) { list.appendChild(card(o)); });
  }

  $('adm-refresh').addEventListener('click', load);
  $('adm-search').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); render(); });
  load();
})();
