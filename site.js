/* Swajan Sitho Paul, personal site.
   1. page controls   2. sensor bench   3. optics background
   4. hero fiber (3D) 5. paper models (3D) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ================= 1. page controls ================= */
  $('#theme').addEventListener('click', function () {
    var t = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
    dispatchEvent(new Event('themechange'));
  });

  var nav = $('#nav'), menu = $('#menu');
  function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$('a', nav).forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('.sec').forEach(function (s) { spy.observe(s); });
  }

  $('#filters').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $$('.paper').forEach(function (p) {
      p.hidden = b.dataset.f !== 'all' && p.dataset.k.split(' ').indexOf(b.dataset.f) < 0;
    });
  });

  var bib = {
    jsen: '@article{paul2025dlc,\n  author  = {Paul, Swajan Sitho and Islam, Md Jahirul and Dhar, Niloy Sutra and Kaysir, Md Rejvi},\n  title   = {{DLC--TiO$_2$--Au-Coated D-Shaped SPR Biosensor for Cancer Cell Detection}},\n  journal = {IEEE Sensors Journal},\n  volume  = {25},\n  number  = {21},\n  pages   = {39802--39810},\n  year    = {2025},\n  doi     = {10.1109/JSEN.2025.3609695}\n}',
    scf: '@article{dhar2026taguchi,\n  author  = {Dhar, Niloy Sutra and Kaysir, Md Rejvi and Paul, Swajan Sitho and Islam, Md Jahirul},\n  title   = {{Taguchi-optimized suspended-core fiber SPR sensor with dual-interrogation performance analysis for broad-range RI detection}},\n  journal = {Discover Sensors},\n  volume  = {2},\n  number  = {1},\n  pages   = {14},\n  year    = {2026},\n  doi     = {10.1007/s44397-026-00045-1}\n}',
    diamond: '@inproceedings{prapya2026diamond,\n  author    = {Prapya, Tridib Chakrabortty and Paul, Swajan Sitho and Rahman, Mohammad Shaifur},\n  title     = {{Highly Sensitive Diamond Shaped Dual Core PCF SPR Biosensor for Multi-Cancer Cells Detection}},\n  booktitle = {2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence \\& Networking (QPAIN)},\n  pages     = {1--6},\n  year      = {2026},\n  doi       = {10.1109/QPAIN69676.2026.11546462}\n}',
    ictp: '@inproceedings{paul2025taguchi,\n  author    = {Paul, Swajan Sitho and Dhar, Niloy Sutra and Islam, Md Jahirul and Kaysir, Md Rejvi},\n  title     = {{Taguchi Optimization and MLR-based Performance Prediction of a DLC-TiO$_2$-Au coated D-shaped PCF-SPR RI Sensor}},\n  booktitle = {2025 IEEE International Conference on Telecommunications and Photonics (ICTP)},\n  pages     = {26--30},\n  year      = {2025},\n  doi       = {10.1109/ICTP68765.2025.11414939}\n}',
    biref: '@inproceedings{dhar2025dual,\n  author    = {Dhar, Niloy Sutra and Paul, Swajan Sitho and Kaysir, Md Rejvi and Islam, Md Jahirul},\n  title     = {{Dual Interrogation Birefringent SPR-Based PCF Biosensor for Cancer Cell Detection}},\n  booktitle = {2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)},\n  pages     = {1--6},\n  year      = {2025},\n  doi       = {10.1109/QPAIN66474.2025.11171886}\n}'
  };
  var toast = $('#toast'), toastT;
  function say(m) { toast.textContent = m; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('on'); }, 3200); }
  // Email links open a Gmail message. The address is copied too, for people who use other mail.
  $$('[data-email]').forEach(function (m) {
    m.addEventListener('click', function () {
      var addr = m.dataset.email;
      function ok() { say('Email copied: ' + addr); }
      function no() {
        var b = document.createElement('textarea'), done = false; b.value = addr; document.body.appendChild(b); b.select();
        try { done = document.execCommand('copy'); } catch (e) {}
        b.remove(); say((done ? 'Email copied: ' : 'Email: ') + addr);
      }
      if (navigator.clipboard) navigator.clipboard.writeText(addr).then(ok, no); else no();
    });
  });
  /* Last-updated date: GitHub Pages sends the time of the latest upload with the page,
     so the footer follows each upload by itself. The month written in index.html is the fallback. */
  (function () {
    var out = $('#updated'); if (!out || !window.fetch) return;
    fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var d = new Date(r.headers.get('Last-Modified') || '');
      if (isNaN(d)) return;
      out.dateTime = d.toISOString().slice(0, 10);
      out.textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    }).catch(function () {});
  })();

  $$('[data-bib]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = bib[b.dataset.bib];
      function fallback() {
        var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        t.remove(); say(ok ? 'BibTeX copied' : 'Could not copy. Open the paper page for its citation.');
      }
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { say('BibTeX copied'); }, fallback);
      else fallback();
    });
  });


  if (!calm && matchMedia('(hover: hover)').matches) {
    $$('.paper').forEach(function (p) {
      p.addEventListener('pointermove', function (e) {
        var r = p.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        p.style.transform = 'rotateY(' + (x * 3.2).toFixed(2) + 'deg) rotateX(' + (-y * 3.6).toFixed(2) + 'deg)';
      });
      p.addEventListener('pointerleave', function () { p.style.transform = ''; });
    });
  }

  /* ================= 1b. reveal on scroll ================= */
  // Content is visible by default. Only when motion is welcome and the browser can
  // watch scrolling do items start hidden, each section with its own entrance.
  if (!calm && 'IntersectionObserver' in window) {
    root.classList.add('reveal-on');
    var groups = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); playGroup(e.target, true); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    var playGroup = function (t, animate) {
      (groups.get(t) || []).forEach(function (it) {
        var el = it.el, tidy = function () { el.classList.remove('rv', 'in', it.kind); el.style.removeProperty('--d'); };
        if (!animate) { tidy(); return; }
        el.classList.add('in'); if (it.done) it.done(el);
        setTimeout(tidy, 1800 + it.d);
      });
      groups.delete(t);
    };
    // trigger: the element whose arrival starts the effect (needed when the item itself starts fully clipped)
    var mark = function (el, kind, d, trigger, done) {
      if (!el || el.dataset.rv) return; el.dataset.rv = 1;
      el.classList.add('rv', kind); el.style.setProperty('--d', d + 'ms');
      trigger = trigger || el;
      if (!groups.has(trigger)) { groups.set(trigger, []); io.observe(trigger); }
      groups.get(trigger).push({ el: el, kind: kind, d: d, done: done });
    };
    var countUp = function (box) {
      var n = box.firstChild; if (!n || n.nodeType !== 3) return;
      var full = n.nodeValue, m = full.match(/^(.*?)([\d,]+(?:\.\d+)?)\s*$/); if (!m) return;
      var goal = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 1700), e = 1 - Math.pow(1 - k, 3);
        n.nodeValue = k < 1 ? m[1] + (goal * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : full;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    };

    // Top of the page: a staggered rise, the fiber fades in
    $$('.hero-text > *').forEach(function (el, i) { mark(el, 'rv-up', 120 + i * 110); });
    mark($('.stage'), 'rv-fade', 350); mark($('.bench'), 'rv-up', 200);
    // Section headings come into focus
    $$('.sec h2, .seek h3, .news h3, .cols h3, .projects h3, .skills h3, .skills h4').forEach(function (el) {
      if (!el.closest('.contact')) mark(el, 'rv-focus', 0);
    });
    // About: the photo opens out, text slides from the left, news from the right
    mark($('.portrait'), 'rv-unveil', 80);
    $$('.prose p').forEach(function (el, i) { mark(el, 'rv-left', 120 + i * 100); });
    $$('.news li').forEach(function (el, i) { mark(el, 'rv-right', 80 + (i % 5) * 80); });
    $$('.seek p').forEach(function (el, i) { mark(el, 'rv-up', 120 + i * 100); });
    // Research: highlights zoom in and their numbers count up
    $$('.themes > article').forEach(function (el, i) { mark(el, 'rv-zoom', 100 + i * 150, null, function (a) { countUp($('.big', a)); }); });
    // Publications: cards swing in from alternate sides
    mark($('.filters'), 'rv-right', 120);
    $$('.stats > div').forEach(function (el, i) { mark(el, 'rv-up', 80 + i * 110, null, function (c) { countUp($('dd', c)); }); });
    $$('.paper').forEach(function (el, i) { mark(el, i % 2 ? 'rv-tilt-r' : 'rv-tilt-l', 60); });
    // Teaching: courses are wiped in like a scan line
    $$('.split-head p').forEach(function (el) { mark(el, 'rv-left', 120); });
    var courses = $('.courses');
    $$('.courses li').forEach(function (el, i) { mark(el, 'rv-wipe', i * 80, courses); });
    // Academic profile: columns slide in from their own side, projects pop, skills flip down
    $$('#background .cols > div:first-child .rows li').forEach(function (el, i) { mark(el, 'rv-left', 60 + (i % 4) * 80); });
    $$('#background .cols > div:last-child .rows li').forEach(function (el, i) { mark(el, 'rv-right', 60 + (i % 4) * 80); });
    $$('.projects li').forEach(function (el, i) { mark(el, 'rv-zoom', 60 + (i % 4) * 90); });
    $$('.skill-cols > div').forEach(function (col, c) {
      $$('li', col).forEach(function (el, i) { mark(el, 'rv-drop', c * 120 + i * 60, col); });
    });
    // Training: each entry is wiped in
    var train = $('#training .rows');
    $$('#training .rows li').forEach(function (el, i) { mark(el, 'rv-wipe', 100 + i * 200, train); });
    // Contact: the heading rises word by word
    var ch = $('.contact h2');
    if (ch && ch.children.length === 0) {
      var words = ch.textContent.trim().split(/\s+/); ch.textContent = '';
      words.forEach(function (w, i) {
        var s = document.createElement('span'); s.className = 'w'; s.textContent = w; ch.appendChild(s);
        if (i < words.length - 1) ch.appendChild(document.createTextNode(' '));
        mark(s, 'rv-word', i * 90, ch);
      });
    }
    $$('.contact p, .contact .links').forEach(function (el, i) { mark(el, 'rv-up', 300 + i * 100); });

    // Anything the reader has already scrolled past (for example after a jump to #papers) shows at once.
    var sweep = function () {
      groups.forEach(function (list, t) { if (t.getBoundingClientRect().bottom < 0) { io.unobserve(t); playGroup(t, false); } });
    }, sweepT;
    addEventListener('scroll', function () { clearTimeout(sweepT); sweepT = setTimeout(sweep, 150); }, { passive: true });
    addEventListener('load', function () { sweep(); setTimeout(sweep, 700); setTimeout(sweep, 1600); });
    addEventListener('beforeprint', function () { root.classList.remove('reveal-on'); });
  }

  /* ================= 2. sensor bench ================= */
  // n, peak wavelength (um), sensitivity, resolution: Table II, IEEE Sensors J. 25(21), 2025.
  // h: relative curve height, used only for drawing.
  var CELLS = [
    { id: 'MCF-7', tissue: 'Breast', n: [1.387, 1.401], l: [1.51, 1.96], ws: '32,142.86', res: '3.11 × 10<sup>&minus;6</sup>', h: [56.76, 82.65] },
    { id: 'MDA-MB-231', tissue: 'Breast', n: [1.385, 1.399], l: [1.48, 1.83], ws: '25,000', res: '4 × 10<sup>&minus;6</sup>', h: [55.07, 75.46] },
    { id: 'PC-12', tissue: 'Adrenal', n: [1.381, 1.395], l: [1.43, 1.68], ws: '17,857.14', res: '5.6 × 10<sup>&minus;6</sup>', h: [51.73, 67.10] },
    { id: 'Jurkat', tissue: 'Blood', n: [1.376, 1.390], l: [1.37, 1.57], ws: '14,285.71', res: '7 × 10<sup>&minus;6</sup>', h: [48.36, 60.83] },
    { id: 'HeLa', tissue: 'Cervical', n: [1.368, 1.392], l: [1.30, 1.61], ws: '12,916.67', res: '7.74 × 10<sup>&minus;6</sup>', h: [42.59, 63.22] },
    { id: 'Basal', tissue: 'Skin', n: [1.360, 1.380], l: [1.24, 1.42], ws: '9,000', res: '1.11 × 10<sup>&minus;5</sup>', h: [38.53, 50.31] }
  ];
  // Simulated confinement loss (dB/cm) against wavelength (µm) for every cell line: [healthy, cancerous],
  // x-polarized, t_DLC = 9 nm, from the COMSOL results behind the IEEE Sensors Journal paper.
  var CL = {
    'MCF-7': [[[1.3,5.67],[1.31,5.88],[1.32,6.11],[1.33,6.36],[1.34,6.64],[1.35,6.93],[1.36,7.23],[1.37,7.58],[1.38,7.98],[1.39,8.42],[1.4,8.82],[1.41,9.24],[1.42,12.06],[1.43,15.51],[1.44,18.78],[1.45,21.4],[1.46,23.93],[1.47,27.62],[1.48,33.37],[1.49,41.46],[1.5,50.63],[1.51,56.76],[1.52,56.12],[1.53,50.82],[1.54,44.69],[1.55,39.35],[1.56,35.05],[1.57,31.68],[1.58,29.07],[1.59,27.06],[1.6,25.49],[1.61,24.25],[1.62,23.25],[1.63,22.42],[1.64,21.69],[1.65,21.03],[1.66,20.38],[1.67,19.67],[1.68,18.81],[1.69,17.67],[1.7,15.96],[1.71,14.55],[1.72,16.75],[1.73,18.14],[1.74,19.12],[1.75,19.87],[1.76,20.48],[1.77,20.99],[1.78,21.45],[1.79,21.87],[1.8,22.26],[1.81,22.64],[1.82,23.01],[1.83,23.37],[1.84,23.74],[1.85,24.09],[1.86,24.45],[1.87,24.8],[1.88,25.17],[1.89,25.59],[1.9,26.08],[1.91,26.66],[1.92,27.3],[1.93,27.97],[1.94,28.67],[1.95,29.4],[1.96,30.16],[1.97,30.96],[1.98,31.81],[1.99,32.72],[2,33.69],[2.01,34.74],[2.02,35.87],[2.03,37.1],[2.04,38.43]], [[1.4,6.71],[1.41,6.56],[1.42,6.07],[1.43,4.65],[1.44,5.89],[1.45,7.15],[1.46,7.92],[1.47,8.43],[1.48,8.73],[1.49,8.97],[1.5,9.21],[1.51,9.48],[1.52,9.77],[1.53,10.09],[1.54,10.44],[1.55,10.82],[1.56,11.24],[1.57,11.67],[1.58,12.05],[1.59,12.32],[1.6,12.45],[1.61,12.36],[1.62,11.88],[1.63,10.11],[1.64,13.85],[1.65,17.72],[1.66,20.77],[1.67,22.95],[1.68,24],[1.69,24.13],[1.7,23.87],[1.71,23.6],[1.72,23.5],[1.73,23.63],[1.74,23.98],[1.75,24.55],[1.76,25.35],[1.77,26.36],[1.78,27.62],[1.79,29.14],[1.8,30.99],[1.81,33.17],[1.82,35.69],[1.83,38.55],[1.84,41.77],[1.85,45.35],[1.86,49.28],[1.87,53.55],[1.88,58.09],[1.89,62.81],[1.9,67.55],[1.91,72.07],[1.92,76.08],[1.93,79.27],[1.94,81.42],[1.95,82.49],[1.96,82.65],[1.97,82.17],[1.98,81.35],[1.99,80.39],[2,79.44],[2.01,78.62],[2.02,77.98],[2.03,77.57],[2.04,77.4]]],
    'MDA-MB-231': [[[1.3,5.81],[1.31,6.06],[1.32,6.36],[1.33,6.69],[1.34,7.04],[1.35,7.45],[1.36,7.98],[1.37,8.65],[1.38,9.54],[1.39,10.7],[1.4,12.53],[1.41,15.8],[1.42,19.29],[1.43,22.37],[1.44,26.12],[1.45,31.84],[1.46,40.04],[1.47,49.34],[1.48,55.07],[1.49,53.41],[1.5,47.32],[1.51,40.87],[1.52,35.6],[1.53,31.65],[1.54,28.77],[1.55,26.61],[1.56,24.93],[1.57,23.57],[1.58,22.49],[1.59,21.63],[1.6,20.94],[1.61,20.39],[1.62,19.92],[1.63,19.51],[1.64,19.13],[1.65,18.73],[1.66,18.29],[1.67,17.73],[1.68,16.96],[1.69,15.8],[1.7,13.73],[1.71,13.28],[1.72,15.77],[1.73,17.2],[1.74,18.22],[1.75,19],[1.76,19.64],[1.77,20.18],[1.78,20.67],[1.79,21.12],[1.8,21.54],[1.81,21.95],[1.82,22.35],[1.83,22.73],[1.84,23.12],[1.85,23.5],[1.86,23.88],[1.87,24.25],[1.88,24.64],[1.89,25.05],[1.9,25.55],[1.91,26.13],[1.92,26.78],[1.93,27.47],[1.94,28.18],[1.95,28.93],[1.96,29.7],[1.97,30.52],[1.98,31.38],[1.99,32.3],[2,33.29],[2.01,34.35],[2.02,35.5],[2.03,36.74],[2.04,38.09]], [[1.45,7.23],[1.46,7.92],[1.47,8.36],[1.48,8.73],[1.49,9.07],[1.5,9.43],[1.51,9.82],[1.52,10.24],[1.53,10.73],[1.54,11.3],[1.55,11.97],[1.56,12.73],[1.57,13.54],[1.58,14.35],[1.59,15.18],[1.6,16.1],[1.61,17.14],[1.62,18.27],[1.63,19.23],[1.64,19.67],[1.65,19.98],[1.66,20.52],[1.67,21.26],[1.68,22.17],[1.69,23.32],[1.7,24.75],[1.71,26.54],[1.72,28.74],[1.73,31.44],[1.74,34.71],[1.75,38.64],[1.76,43.3],[1.77,48.69],[1.78,54.73],[1.79,61.13],[1.8,67.31],[1.81,72.31],[1.82,75.15],[1.83,75.46],[1.84,73.78],[1.85,71.03],[1.86,67.93],[1.87,64.9],[1.88,62.14],[1.89,59.71],[1.9,57.63],[1.91,55.89],[1.92,54.45],[1.93,53.28],[1.94,52.37],[1.95,51.67],[1.96,51.17],[1.97,50.86],[1.98,50.72],[1.99,50.74],[2,50.91],[2.01,51.24],[2.02,51.72],[2.03,52.36],[2.04,53.16]]],
    'PC-12': [[[1.3,6.45],[1.31,6.94],[1.32,7.54],[1.33,8.36],[1.34,9.53],[1.35,11.24],[1.36,13.72],[1.37,17],[1.38,20.65],[1.39,24.87],[1.4,31.17],[1.41,40.13],[1.42,49.09],[1.43,51.73],[1.44,46.86],[1.45,39.8],[1.46,33.67],[1.47,29],[1.48,25.52],[1.49,22.92],[1.5,20.99],[1.51,19.72],[1.52,19.05],[1.53,18.71],[1.54,18.49],[1.55,18.24],[1.56,17.96],[1.57,17.68],[1.58,17.44],[1.59,17.25],[1.6,17.11],[1.61,16.99],[1.62,16.88],[1.63,16.77],[1.64,16.63],[1.65,16.43],[1.66,16.14],[1.67,15.69],[1.68,14.97],[1.69,13.75],[1.7,11.22],[1.71,12.35],[1.72,14.69],[1.73,16.11],[1.74,17.14],[1.75,17.94],[1.76,18.61],[1.77,19.18],[1.78,19.7],[1.79,20.18],[1.8,20.63],[1.81,21.07],[1.82,21.49],[1.83,21.91],[1.84,22.32],[1.85,22.73],[1.86,23.14],[1.87,23.54],[1.88,23.94],[1.89,24.36],[1.9,24.84],[1.91,25.41],[1.92,26.06],[1.93,26.77],[1.94,27.51],[1.95,28.28]], [[1.45,7.64],[1.46,8.44],[1.47,9.13],[1.48,9.83],[1.49,10.62],[1.5,11.59],[1.51,12.84],[1.52,14.5],[1.53,16.6],[1.54,18.9],[1.55,20.76],[1.56,21.61],[1.57,21.75],[1.58,21.78],[1.59,22.11],[1.6,22.98],[1.61,24.86],[1.62,28.49],[1.63,33.76],[1.64,40.34],[1.65,48.08],[1.66,56.35],[1.67,63.5],[1.68,67.1],[1.69,66.11],[1.7,62.07],[1.71,57.03],[1.72,52.13],[1.73,47.83],[1.74,44.26],[1.75,41.42],[1.76,39.24],[1.77,37.57],[1.78,36.3],[1.79,35.32],[1.8,34.54],[1.81,33.93],[1.82,33.45],[1.83,33.07],[1.84,32.79],[1.85,32.59],[1.86,32.46],[1.87,32.39],[1.88,32.41],[1.89,32.5],[1.9,32.7],[1.91,32.97],[1.92,33.32],[1.93,33.73],[1.94,34.19],[1.95,34.7]]],
    'Jurkat': [[[1.2,4.3],[1.21,4.48],[1.22,4.68],[1.23,4.91],[1.24,5.19],[1.25,5.53],[1.26,5.96],[1.27,6.53],[1.28,7.27],[1.29,8.34],[1.3,9.95],[1.31,12.4],[1.32,15.96],[1.33,20.41],[1.34,25.8],[1.35,33.56],[1.36,43.18],[1.37,48.36],[1.38,44.56],[1.39,37.2],[1.4,30.77],[1.41,26.05],[1.42,22.72],[1.43,20.35],[1.44,18.61],[1.45,17.29],[1.46,16.23],[1.47,15.3],[1.48,14.41],[1.49,13.62],[1.5,13.5],[1.51,13.95],[1.52,14.42],[1.53,14.81],[1.54,15.08],[1.55,15.2],[1.56,15.23],[1.57,15.22],[1.58,15.21],[1.59,15.23],[1.6,15.25],[1.61,15.28],[1.62,15.31],[1.63,15.3],[1.64,15.26],[1.65,15.14],[1.66,14.92],[1.67,14.51],[1.68,13.82],[1.69,12.58],[1.7,10.04],[1.71,11.71],[1.72,13.94],[1.73,15.35],[1.74,16.39],[1.75,17.2],[1.76,17.88],[1.77,18.48],[1.78,19.01],[1.79,19.51],[1.8,19.98]], [[1.45,12.3],[1.46,14.76],[1.47,17.6],[1.48,20.18],[1.49,21.93],[1.5,23.42],[1.51,25.66],[1.52,29.38],[1.53,35.02],[1.54,42.78],[1.55,51.79],[1.56,59.08],[1.57,60.83],[1.58,57.08],[1.59,51.13],[1.6,45.35],[1.61,40.49],[1.62,36.6],[1.63,33.52],[1.64,31.06],[1.65,29.06],[1.66,27.37],[1.67,25.89],[1.68,24.5],[1.69,23.1],[1.7,21.6],[1.71,20.18],[1.72,20.1],[1.73,20.91],[1.74,21.65],[1.75,22.23],[1.76,22.7],[1.77,23.1],[1.78,23.44],[1.79,23.76],[1.8,24.06],[1.81,24.35],[1.82,24.64],[1.83,24.93],[1.84,25.22],[1.85,25.51],[1.86,25.81],[1.87,26.12],[1.88,26.45],[1.89,26.84],[1.9,27.31]]],
    'HeLa': [[[1.2,5.11],[1.21,5.68],[1.22,6.5],[1.23,7.7],[1.24,9.62],[1.25,12.76],[1.26,17.59],[1.27,24.09],[1.28,32.82],[1.29,41.85],[1.3,42.59],[1.31,35.58],[1.32,28.34],[1.33,23.12],[1.34,19.62],[1.35,17.28],[1.36,14.66],[1.37,13.85],[1.38,13.26],[1.39,12.83],[1.4,12.51],[1.41,12.25],[1.42,12.04],[1.43,11.85],[1.44,11.63],[1.45,11.33],[1.46,10.86],[1.47,10.08],[1.48,9.59],[1.49,10.84],[1.5,11.77],[1.51,12.48],[1.52,13.02],[1.53,13.41],[1.54,13.63],[1.55,13.54],[1.56,13.66],[1.57,13.75],[1.58,13.84],[1.59,13.94],[1.6,14.05],[1.61,14.15],[1.62,14.23],[1.63,14.29],[1.64,14.3],[1.65,14.23],[1.66,14.05],[1.67,13.7],[1.68,13.05],[1.69,11.87],[1.7,9.57],[1.71,10.97],[1.72,13.21],[1.73,14.65],[1.74,15.71],[1.75,16.54],[1.76,17.24],[1.77,17.85],[1.78,18.4],[1.79,18.91],[1.8,19.39]], [[1.45,9.26],[1.46,10.55],[1.47,12.05],[1.48,13.97],[1.49,16.4],[1.5,19.06],[1.51,21.13],[1.52,22.23],[1.53,23.07],[1.54,24.5],[1.55,27.04],[1.56,31.09],[1.57,37.03],[1.58,44.94],[1.59,53.84],[1.6,61.05],[1.61,63.22],[1.62,60.17],[1.63,54.72],[1.64,49.09],[1.65,44.14],[1.66,40.02],[1.67,36.62],[1.68,33.78],[1.69,31.35],[1.7,29.2],[1.71,27.33],[1.72,25.98],[1.73,25.45],[1.74,25.44],[1.75,25.57],[1.76,25.72],[1.77,25.87],[1.78,26],[1.79,26.14],[1.8,26.28],[1.81,26.43],[1.82,26.59],[1.83,26.77],[1.84,26.96],[1.85,27.17],[1.86,27.38],[1.87,27.63],[1.88,27.9],[1.89,28.24],[1.9,28.66]]],
    'Basal': [[[1.19,9.52],[1.2,13.45],[1.21,19.8],[1.22,28.66],[1.23,38.01],[1.24,38.53],[1.25,30.96],[1.26,23.87],[1.27,19.13],[1.28,16.12],[1.29,14.18],[1.3,12.89],[1.31,12],[1.32,11.39],[1.33,10.96],[1.34,10.66],[1.35,10.45],[1.36,10.32],[1.37,10.24],[1.38,10.2],[1.39,10.18],[1.4,10.19],[1.41,10.21],[1.42,10.23],[1.43,10.23],[1.44,10.2],[1.45,10.11],[1.46,9.9],[1.47,9.45],[1.48,8.49],[1.49,8.25],[1.5,9.9],[1.51,10.9],[1.52,11.65],[1.53,12.22],[1.54,12.61],[1.55,12.84],[1.56,12.98],[1.57,13.1],[1.58,13.23],[1.59,13.36],[1.6,13.5],[1.61,13.63],[1.62,13.74],[1.63,13.82],[1.64,13.85],[1.65,13.81]], [[1.3,6.76],[1.31,7.37],[1.32,8.19],[1.33,9.38],[1.34,11.11],[1.35,13.66],[1.36,17.06],[1.37,20.88],[1.38,25.4],[1.39,32.17],[1.4,41.51],[1.41,49.7],[1.42,50.31],[1.43,44.33],[1.44,37.29],[1.45,31.54],[1.46,27.25],[1.47,24.09],[1.48,21.7],[1.49,19.86],[1.5,18.52],[1.51,17.79],[1.52,17.54],[1.53,17.48],[1.54,17.44],[1.55,17.34],[1.56,17.16],[1.57,16.97],[1.58,16.81],[1.59,16.68],[1.6,16.59],[1.61,16.52],[1.62,16.45],[1.63,16.37],[1.64,16.26],[1.65,16.09]]]
  };
  // Wavelength span of each curve as plotted in Fig. 5 of the paper: [healthy, cancerous] in µm.
  var SPAN = {
    'MCF-7': [[1.30, 1.71], [1.63, 2.04]], 'MDA-MB-231': [[1.30, 1.70], [1.45, 2.00]], 'PC-12': [[1.30, 1.68], [1.45, 1.89]],
    'Jurkat': [[1.20, 1.53], [1.45, 1.77]], 'HeLa': [[1.20, 1.47], [1.45, 1.79]], 'Basal': [[1.19, 1.47], [1.30, 1.65]]
  };
  CELLS.forEach(function (c) {
    c.cl = CL[c.id].map(function (pts, k) {
      var span = SPAN[c.id][k];
      pts = pts.filter(function (p) { return p[0] >= span[0] - 1e-6 && p[0] <= span[1] + 1e-6; });
      pts.sort(function (a, b) { return a[0] - b[0]; });
      var lo = Infinity; pts.forEach(function (p) { lo = Math.min(lo, p[1]); });
      return { pts: pts, lo: lo, m: slopes(pts) };
    });
  });
  // Smooth curve through the simulated points: monotone cubic (Fritsch-Carlson) slopes.
  // It passes exactly through every point and never rises above or dips below its neighbours,
  // so each peak keeps its simulated value and wavelength.
  function slopes(p) {
    var n = p.length, d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
      var a = m[i] / d[i], b = m[i + 1] / d[i], q = a * a + b * b;
      if (q > 9) { var t = 3 / Math.sqrt(q); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    return m;
  }
  // loss at any wavelength on that smooth curve; null outside the plotted range
  function clAt(k, l, cell) {
    var C = (cell || CELLS[S.cell]).cl[k], p = C.pts, m = C.m;
    if (l < p[0][0] || l > p[p.length - 1][0]) return null;
    for (var i = 1; i < p.length; i++) if (l <= p[i][0]) {
      var a = p[i - 1], b = p[i], h = b[0] - a[0], t = (l - a[0]) / (h || 1), t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * h * m[i - 1] + (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * h * m[i];
    }
    return p[p.length - 1][1];
  }
  var LMIN = 1.15, LMAX = 2.1, W = [.042, .066];
  var S = { cell: 0, sample: 1, lam: 1.96, playing: !calm, phase: 0 };
  function lor(x, x0, w) { var d = (x - x0) / w; return 1 / (1 + d * d); }
  function coupling() {
    var c = CELLS[S.cell], v = clAt(S.sample, S.lam);
    if (v === null) return 0;
    return Math.max(0, Math.min(1, (v - c.cl[S.sample].lo) / (c.h[S.sample] - c.cl[S.sample].lo)));
  }

  var cellBox = $('#cells');
  CELLS.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.innerHTML = c.id + '<small>' + c.tissue + '</small>';
    b.setAttribute('aria-pressed', i === 0);
    b.addEventListener('click', function () { S.cell = i; toPeak(); sync(); });
    cellBox.appendChild(b);
  });
  $$('#sample button').forEach(function (b) {
    b.addEventListener('click', function () { S.sample = +b.dataset.s; toPeak(); sync(); });
  });
  // When the sweep is stopped, a new choice jumps to its resonance so the change is visible.
  function toPeak() { if (!S.playing) S.lam = CELLS[S.cell].l[S.sample]; }
  // the cursor only travels over the plotted range of the chosen curve
  function span() { return SPAN[CELLS[S.cell].id][S.sample]; }
  function inSpan(l) { var s = span(); return Math.max(s[0], Math.min(s[1], l)); }

  var lamIn = $('#lam'), lamOut = $('#lam-out'), play = $('#play');
  function setPlay(p) {
    S.playing = p;
    if (p) { var sp = span(); S.phase = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * (S.lam - sp[0]) / (sp[1] - sp[0])))); }
    play.classList.toggle('paused', !p);
    play.setAttribute('aria-label', p ? 'Pause sweep' : 'Play sweep');
  }
  play.addEventListener('click', function () { setPlay(!S.playing); });
  lamIn.addEventListener('input', function () { setPlay(false); S.lam = inSpan(+lamIn.value); tick2d(); });

  function sync() {
    var c = CELLS[S.cell], sp = span(), both = SPAN[c.id];
    // the wavelength axis fits this cell line's two curves, with a small margin
    LMIN = Math.min(both[0][0], both[1][0]) - .03; LMAX = Math.max(both[0][1], both[1][1]) + .03;
    lamIn.min = sp[0]; lamIn.max = sp[1]; S.lam = inSpan(S.lam);
    $$('button', cellBox).forEach(function (b, i) { b.setAttribute('aria-pressed', i === S.cell); });
    $$('#sample button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.s === S.sample); });
    $('#r-n').textContent = c.n[0].toFixed(3) + ' to ' + c.n[1].toFixed(3);
    $('#r-d').textContent = Math.round((c.l[1] - c.l[0]) * 1000) + ' nm';
    $('#r-s').textContent = c.ws + ' nm/RIU';
    $('#r-r').innerHTML = c.res + ' RIU';
    tick2d();
  }

  var sp = $('#spectrum'), sx = sp.getContext('2d');
  var M = { l: 54, r: 14, t: 34, b: 44 };
  function tick2d() {
    lamIn.value = S.lam; lamOut.textContent = S.lam.toFixed(3) + ' µm';
    var v = clAt(S.sample, S.lam);
    $('#r-clt').textContent = 'Confinement loss, ' + (S.sample ? 'cancerous' : 'healthy');
    $('#r-cl').textContent = v === null ? '–' : v.toFixed(2) + ' dB/cm';
    $('#r-clw').textContent = 'at ' + S.lam.toFixed(3) + ' µm · peak ' + CELLS[S.cell].h[S.sample].toFixed(2);
    drawSpectrum();
  }
  function drawSpectrum() {
    var w = sp.clientWidth, h = sp.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (!w || !h) return;
    if (sp.width !== Math.round(w * d) || sp.height !== Math.round(h * d)) { sp.width = Math.round(w * d); sp.height = Math.round(h * d); }
    sx.setTransform(d, 0, 0, d, 0, 0); sx.clearRect(0, 0, w, h);
    var pw = w - M.l - M.r, ph = h - M.t - M.b, c = CELLS[S.cell];
    function X(l) { return M.l + (l - LMIN) / (LMAX - LMIN) * pw; }
    function Y(v) { return M.t + ph - v / 92 * ph; }
    // colours for the chart, dark or light theme
    var lt = root.dataset.theme === 'light';
    var K = lt ? { grid: 'rgba(20,30,110,.12)', text: '#465083', axis: 'rgba(20,30,110,.4)', ink: '#0b1038', dash: 'rgba(11,16,56,.35)', chip: '#ffffff', cur: '#b26b00', ring: '#ffffff', cols: ['#06688a', '#c8321f'], fills: ['rgba(6,104,138,.14)', 'rgba(200,50,31,.14)'] }
           : { grid: 'rgba(150,165,255,.16)', text: '#aab3e2', axis: 'rgba(150,165,255,.45)', ink: '#eef1ff', dash: 'rgba(238,241,255,.4)', chip: '#090e36', cur: '#ffc145', ring: '#090e36', cols: ['#58d9f2', '#ff7a63'], fills: ['rgba(88,217,242,.16)', 'rgba(255,122,99,.2)'] };
    sx.font = '500 12.5px Archivo, sans-serif'; sx.lineWidth = 1;
    sx.strokeStyle = K.grid; sx.fillStyle = K.text; sx.textAlign = 'center'; sx.textBaseline = 'top';
    var step = pw < 420 ? .2 : .1;
    for (var t = Math.ceil(LMIN / step - 1e-6) * step; t <= LMAX + .001; t += step) {
      sx.beginPath(); sx.moveTo(X(t), M.t); sx.lineTo(X(t), M.t + ph); sx.stroke();
      sx.fillText(t.toFixed(1), X(t), M.t + ph + 7);
    }
    sx.fillText('Wavelength (µm)', M.l + pw / 2, M.t + ph + 25);
    sx.strokeStyle = K.axis; sx.beginPath(); sx.moveTo(M.l, M.t + ph); sx.lineTo(M.l + pw, M.t + ph); sx.stroke();
    sx.save(); sx.translate(12, M.t + ph / 2); sx.rotate(-Math.PI / 2); sx.textBaseline = 'middle'; sx.fillText('Confinement loss (dB/cm)', 0, 0); sx.restore();
    // loss axis ticks in dB/cm
    sx.textAlign = 'right'; sx.textBaseline = 'middle';
    for (var v = 0; v <= 80; v += 20) {
      sx.strokeStyle = K.grid; sx.beginPath(); sx.moveTo(M.l, Y(v)); sx.lineTo(M.l + pw, Y(v)); sx.stroke();
      sx.fillText(v, M.l - 7, Y(v));
    }
    sx.textAlign = 'center';

    var cols = K.cols, fills = K.fills;
    [0, 1].forEach(function (k) {
      // the simulated curve itself, point by point
      var pts = c.cl[k].pts, m = c.cl[k].m;
      sx.beginPath(); sx.moveTo(X(pts[0][0]), Y(pts[0][1]));
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], h3 = (b[0] - a[0]) / 3;
        sx.bezierCurveTo(X(a[0] + h3), Y(a[1] + m[i - 1] * h3), X(b[0] - h3), Y(b[1] - m[i] * h3), X(b[0]), Y(b[1]));
      }
      sx.strokeStyle = cols[k]; sx.lineWidth = k === S.sample ? 3 : 1.6; sx.lineJoin = 'round'; sx.stroke();
      if (k === S.sample) { sx.lineTo(X(pts[pts.length - 1][0]), Y(0)); sx.lineTo(X(pts[0][0]), Y(0)); sx.closePath(); sx.fillStyle = fills[k]; sx.fill(); }
    });
    // peak shift bracket
    var a = X(c.l[0]), b = X(c.l[1]), by = 16;
    sx.strokeStyle = K.ink; sx.lineWidth = 1.4; sx.beginPath();
    sx.moveTo(a, by + 8); sx.lineTo(a, by); sx.lineTo(b, by); sx.lineTo(b, by + 8); sx.stroke();
    sx.setLineDash([2, 4]); sx.strokeStyle = K.dash;
    [0, 1].forEach(function (k) { sx.beginPath(); sx.moveTo(X(c.l[k]), by + 10); sx.lineTo(X(c.l[k]), Y(c.h[k]) - 3); sx.stroke(); });
    sx.setLineDash([]);
    var lab = 'Δλ = ' + Math.round((c.l[1] - c.l[0]) * 1000) + ' nm';
    sx.font = '650 13px Archivo, sans-serif'; sx.textBaseline = 'middle';
    var tw = sx.measureText(lab).width + 14;
    sx.fillStyle = K.chip; sx.fillRect((a + b) / 2 - tw / 2, by - 9, tw, 18);
    sx.fillStyle = K.ink; sx.fillText(lab, (a + b) / 2, by);
    // wavelength cursor
    var x = X(S.lam), cv = clAt(S.sample, S.lam), yv = cv === null ? null : Y(cv);
    sx.strokeStyle = K.cur; sx.lineWidth = 1.6; sx.beginPath(); sx.moveTo(x, M.t); sx.lineTo(x, M.t + ph); sx.stroke();
    if (yv !== null) {
      sx.fillStyle = K.cur; sx.beginPath(); sx.arc(x, yv, 6, 0, 7); sx.fill();
      sx.lineWidth = 2; sx.strokeStyle = K.ring; sx.stroke();
      // the value at the cursor, written beside the dot
      var txt = cv.toFixed(2) + ' dB/cm';
      sx.font = '650 12.5px Archivo, sans-serif'; var tw2 = sx.measureText(txt).width + 12;
      var tx = x + 12 + tw2 > M.l + pw ? x - 12 - tw2 : x + 12, ty = Math.max(M.t + 10, yv - 16);
      sx.fillStyle = K.chip; sx.fillRect(tx, ty - 9, tw2, 18);
      sx.fillStyle = K.ink; sx.textAlign = 'left'; sx.textBaseline = 'middle'; sx.fillText(txt, tx + 6, ty);
    }
  }
  function pick(e) {
    var r = sp.getBoundingClientRect();
    var l = LMIN + (e.clientX - r.left - M.l) / (r.width - M.l - M.r) * (LMAX - LMIN);
    setPlay(false); S.lam = inSpan(l); tick2d();
  }
  sp.addEventListener('pointerdown', function (e) { sp.setPointerCapture(e.pointerId); pick(e); });
  sp.addEventListener('pointermove', function (e) { if (sp.hasPointerCapture(e.pointerId)) pick(e); });
  addEventListener('resize', drawSpectrum); addEventListener('themechange', drawSpectrum);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawSpectrum);

  /* ================= 3. optics background ================= */
  // Every ray is traced with Snell's law. Glass dispersion is exaggerated so the spectrum is visible.
  var oc = $('#optics'), ox = oc.getContext('2d'), P = { x: .5, sx: .5 }, OW = 0, OH = 0, dark = true;
  var mobile = false;
  function sizeOptics() {
    var d = Math.min(devicePixelRatio || 1, 1.5);
    OW = document.documentElement.clientWidth; OH = innerHeight; mobile = OW < 861;
    oc.width = Math.round(OW * d); oc.height = Math.round(OH * d); ox.setTransform(d, 0, 0, d, 0, 0);
  }
  function edges(pts) { return pts.map(function (p, i) { return { a: p, b: pts[(i + 1) % pts.length], c: p.c }; }); }
  function trace(es, o, d, n, far) {
    var pts = [o], inside = false;
    for (var k = 0; k < 9; k++) {
      var best = 1e9, hit = null;
      for (var i = 0; i < es.length; i++) {
        var e = es[i], ex = e.b.x - e.a.x, ey = e.b.y - e.a.y, den = d.x * ey - d.y * ex;
        if (Math.abs(den) < 1e-9) continue;
        var rx = e.a.x - o.x, ry = e.a.y - o.y, s = (rx * ey - ry * ex) / den, u = (rx * d.y - ry * d.x) / den;
        if (s > .01 && s < best && u >= 0 && u <= 1) { best = s; hit = e; }
      }
      if (!hit) { pts.push({ x: o.x + d.x * far, y: o.y + d.y * far }); return pts; }
      o = { x: o.x + d.x * best, y: o.y + d.y * best }; pts.push(o);
      var N = hit.c ? { x: o.x - hit.c.x, y: o.y - hit.c.y } : { x: -(hit.b.y - hit.a.y), y: hit.b.x - hit.a.x };
      var l = Math.hypot(N.x, N.y); N.x /= l; N.y /= l;
      var c = -(N.x * d.x + N.y * d.y); if (c < 0) { N.x = -N.x; N.y = -N.y; c = -c; }
      var r = inside ? n : 1 / n, q = 1 - r * r * (1 - c * c);
      if (q < 0) { d = { x: d.x + 2 * c * N.x, y: d.y + 2 * c * N.y }; }
      else { var m = r * c - Math.sqrt(q); d = { x: r * d.x + m * N.x, y: r * d.y + m * N.y }; inside = !inside; }
    }
    return pts;
  }
  function hue(q, a) { return 'hsla(' + Math.round(q * 276) + ',95%,' + (dark ? 58 : 50) + '%,' + a.toFixed(3) + ')'; }
  function beamColor(a) { return dark ? 'rgba(255,255,255,' + a + ')' : 'rgba(206,140,20,' + a + ')'; }
  function path(pts, close) { ox.beginPath(); pts.forEach(function (p, i) { if (i) ox.lineTo(p.x, p.y); else ox.moveTo(p.x, p.y); }); if (close) ox.closePath(); }
  function beam(pts, t, col, speed) {
    [[14, .05], [6, .12], [2, .75]].forEach(function (s) { path(pts); ox.lineWidth = s[0]; ox.strokeStyle = col(s[1]); ox.stroke(); });
    ox.setLineDash([34, 150]); ox.lineDashOffset = -t * (speed || 190); path(pts); ox.lineWidth = 4; ox.strokeStyle = col(.9); ox.stroke(); ox.setLineDash([]);
  }
  function glass(pts) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    pts.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); });
    var g = ox.createLinearGradient(x0, y0, x1, y1);
    if (dark) { g.addColorStop(0, 'rgba(160,190,255,.30)'); g.addColorStop(.5, 'rgba(120,150,255,.07)'); g.addColorStop(1, 'rgba(190,160,255,.22)'); }
    else { g.addColorStop(0, 'rgba(70,100,210,.26)'); g.addColorStop(.5, 'rgba(90,120,220,.08)'); g.addColorStop(1, 'rgba(110,80,200,.2)'); }
    path(pts, true); ox.fillStyle = g; ox.fill(); ox.lineWidth = 1.5; ox.lineJoin = 'round';
    ox.strokeStyle = dark ? 'rgba(205,220,255,.75)' : 'rgba(50,75,180,.6)'; ox.stroke();
  }
  // a: direction of the ray inside the prism. side: +1 bends light down the screen, -1 bends it up.
  function prism(cx, cy, R, a, side, len, out, alpha, t) {
    var NW = 30, turn = calm ? 0 : Math.sin(t * .45 + cx) * .05 + (P.sx - .5) * .22;
    function tri(b) {
      var u = { x: Math.cos(b), y: Math.sin(b) }, v = { x: -u.y * side, y: u.x * side }, h = R * .866;
      return [{ x: cx - v.x * R, y: cy - v.y * R }, { x: cx + v.x * R / 2 + u.x * h, y: cy + v.y * R / 2 + u.y * h }, { x: cx + v.x * R / 2 - u.x * h, y: cy + v.y * R / 2 - u.y * h }];
    }
    var t0 = tri(a), T3 = tri(a + turn), es = edges(T3), ai = a - side * .35;
    var d = { x: Math.cos(ai), y: Math.sin(ai) }, mid = { x: t0[0].x * .46 + t0[2].x * .54, y: t0[0].y * .46 + t0[2].y * .54 };
    var o = { x: mid.x - d.x * len, y: mid.y - d.y * len }, rays = [];
    for (var i = 0; i <= NW; i++) rays.push(trace(es, o, d, 1.46 + .15 * i / NW, out));
    var gl = ox.createRadialGradient(cx, cy, 0, cx, cy, R * 3.4);
    gl.addColorStop(0, dark ? 'rgba(110,130,255,.20)' : 'rgba(120,140,255,.14)'); gl.addColorStop(1, 'rgba(110,130,255,0)');
    ox.fillStyle = gl; ox.fillRect(cx - R * 3.4, cy - R * 3.4, R * 6.8, R * 6.8);
    for (i = 0; i < NW; i++) {
      var A = rays[i], B = rays[i + 1], k = A.length; if (k !== B.length || k < 4) continue;
      var q = (i + .5) / NW;
      path([A[1], A[k - 2], B[k - 2]], true); ox.fillStyle = hue(q, alpha * 1.1); ox.fill();
      var g = ox.createLinearGradient(A[k - 2].x, A[k - 2].y, A[k - 1].x, A[k - 1].y), sh = .85 + .15 * Math.sin(t * 2 - q * 9);
      g.addColorStop(0, hue(q, Math.min(1, alpha * 2.4 * sh))); g.addColorStop(.25, hue(q, alpha * 1.25 * sh)); g.addColorStop(1, hue(q, 0));
      path([A[k - 2], A[k - 1], B[k - 1], B[k - 2]], true); ox.fillStyle = g; ox.fill();
    }
    beam([o, rays[15][1]], t, beamColor);
    glass(T3);
  }
  // biconvex lens bringing parallel light to a focus
  function lens(x, y, h, t) {
    var Rc = h * 1.25, half = h / 2, dx = Math.sqrt(Rc * Rc - half * half), n = 40, pts = [], i, f;
    var c1 = { x: x + dx, y: y }, c2 = { x: x - dx, y: y }, am = Math.asin(half / Rc);
    for (i = 0; i < n; i++) { f = -am + 2 * am * i / n; pts.push({ x: c2.x + Rc * Math.cos(f), y: y + Rc * Math.sin(f), c: c2 }); }
    for (i = 0; i < n; i++) { f = Math.PI - am + 2 * am * i / n; pts.push({ x: c1.x + Rc * Math.cos(f), y: y + Rc * Math.sin(f), c: c1 }); }
    var es = edges(pts);
    for (i = -4; i <= 4; i++) {
      var r = trace(es, { x: OW + 20, y: y + i * h * .098 }, { x: -1, y: 0 }, 1.52, OW * .62), k = r.length; if (k < 4) continue;
      var col = function (a) { return dark ? 'rgba(110,195,255,' + a + ')' : 'rgba(0,95,190,' + a + ')'; };
      path(r.slice(0, k - 1)); ox.lineWidth = 1.6; ox.strokeStyle = col(.5); ox.stroke();
      var g = ox.createLinearGradient(r[k - 2].x, r[k - 2].y, r[k - 1].x, r[k - 1].y);
      g.addColorStop(0, col(.5)); g.addColorStop(.45, col(.3)); g.addColorStop(1, col(0));
      path([r[k - 2], r[k - 1]]); ox.strokeStyle = g; ox.stroke();
      ox.setLineDash([16, 130]); ox.lineDashOffset = -t * 150; path(r); ox.lineWidth = 2.6; ox.strokeStyle = g; ox.stroke(); ox.setLineDash([]);
    }
    glass(pts);
  }
  // one quiet beam of guided light with a slow pulse
  function guided(y, t) {
    var c = dark ? '150,225,235' : '0,110,130', W = OW, px = ((t * 120) % (W + 500)) - 250;
    var g = ox.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(' + c + ',0)'); g.addColorStop(.5, 'rgba(' + c + ',.4)'); g.addColorStop(1, 'rgba(' + c + ',0)');
    ox.fillStyle = g; ox.fillRect(0, y - .75, W, 1.5);
    var p = ox.createLinearGradient(px - 130, 0, px + 130, 0); p.addColorStop(0, 'rgba(' + c + ',0)'); p.addColorStop(.5, 'rgba(' + c + ',.95)'); p.addColorStop(1, 'rgba(' + c + ',0)');
    ox.fillStyle = p; ox.fillRect(px - 130, y - 1.25, 260, 2.5);
  }
  // double slit: fringes follow cos^2
  function slits(x, y, t) {
    var sep = 11, L = mobile ? 420 : OW * .62, i, col = function (a) { return dark ? 'rgba(255,186,64,' + a.toFixed(3) + ')' : 'rgba(176,100,0,' + a.toFixed(3) + ')'; };
    for (i = 0; i < 9; i++) {
      var wx = ((i * 22 + t * 44) % 198); if (wx > x) continue;
      ox.strokeStyle = col(.4 * wx / 198); ox.lineWidth = 2; path([{ x: x - 198 + wx, y: y - (mobile ? 28 : 54) }, { x: x - 198 + wx, y: y + (mobile ? 28 : 54) }]); ox.stroke();
    }
    for (i = -60; i < 60; i++) {
      var th = i * .011, I = Math.pow(Math.cos(Math.sin(th + .0055) * 26), 2) * Math.exp(-Math.pow(th / .34, 2));
      var g = ox.createLinearGradient(x, y, x + L, y); g.addColorStop(0, col(.05 * I)); g.addColorStop(.12, col(.34 * I)); g.addColorStop(1, col(0));
      path([{ x: x, y: y }, { x: x + L * Math.cos(th), y: y + L * Math.sin(th) }, { x: x + L * Math.cos(th + .012), y: y + L * Math.sin(th + .012) }], true); ox.fillStyle = g; ox.fill();
    }
    ox.strokeStyle = dark ? 'rgba(220,228,255,.85)' : 'rgba(30,45,120,.75)'; ox.lineWidth = 4;
    [[mobile ? -34 : -64, -sep - 4], [-sep + 4, sep - 4], [sep + 4, mobile ? 34 : 64]].forEach(function (s) { path([{ x: x, y: y + s[0] }, { x: x, y: y + s[1] }]); ox.stroke(); });
  }
  // Michelson interferometer with a red laser. The output arm runs down to a fringe detector.
  function michelson(y, bx, mx, dy, t) {
    var col = function (a) { return dark ? 'rgba(255,74,84,' + a + ')' : 'rgba(200,25,45,' + a + ')'; };
    var up = y - (mobile ? 24 : 44), s = mobile ? 11 : 19, i;
    beam([{ x: 0, y: y }, { x: bx, y: y }], t, col, 190);
    beam([{ x: bx, y: y }, { x: mx, y: y }], t, col, 150);
    beam([{ x: bx, y: y }, { x: bx, y: up }], t, col, 150);
    beam([{ x: bx, y: y }, { x: bx, y: dy }], t, col, 120);
    var edge = dark ? 'rgba(225,232,255,.85)' : 'rgba(40,45,110,.7)';
    ox.fillStyle = dark ? 'rgba(150,180,255,.22)' : 'rgba(80,110,220,.2)'; ox.strokeStyle = edge; ox.lineWidth = 1.4;
    ox.beginPath(); ox.rect(bx - s, y - s, s * 2, s * 2); ox.fill(); ox.stroke();
    path([{ x: bx - s, y: y + s }, { x: bx + s, y: y - s }]); ox.stroke();
    ox.lineWidth = 5; path([{ x: mx, y: y - s * 1.3 }, { x: mx, y: y + s * 1.3 }]); ox.stroke();
    path([{ x: bx - s * 1.3, y: up }, { x: bx + s * 1.3, y: up }]); ox.stroke();
    var w = mobile ? 13 : 26;
    for (i = -w; i < w; i += 2) {
      var I = Math.pow(Math.cos(i * (mobile ? .42 : .24) + t * 1.4), 2);
      ox.fillStyle = col((.1 + .85 * I).toFixed(2)); ox.fillRect(bx + i, dy, 2, mobile ? 9 : 16);
    }
    ox.lineWidth = 1.2; ox.strokeStyle = edge; ox.strokeRect(bx - w, dy, w * 2, mobile ? 9 : 16);
  }
  // a light wave: the E field (solid) and the B field (dashed) travelling together
  function wave(y, t) {
    var amp = mobile ? 13 : 24, k = mobile ? .055 : .032;
    function draw(scale, rgb, dash) {
      var g = ox.createLinearGradient(0, 0, OW, 0);
      [[0, 0], [.2, .75], [.8, .75], [1, 0]].forEach(function (s) { g.addColorStop(s[0], 'rgba(' + rgb + ',' + s[1] + ')'); });
      ox.beginPath();
      for (var x = 0; x <= OW; x += 4) { var v = y - Math.sin(x * k - t * 2.2) * amp * scale; if (x) ox.lineTo(x, v); else ox.moveTo(x, v); }
      ox.setLineDash(dash); ox.lineWidth = 1.8; ox.strokeStyle = g; ox.stroke(); ox.setLineDash([]);
    }
    draw(1, dark ? '255,130,210' : '190,20,120', []);
    draw(-.5, dark ? '130,200,255' : '30,90,190', [7, 6]);
  }
  var heroEl = $('.hero'), stageEl = $('#stage'), secs = {}, colsEl = $('#background .cols');
  $$('.sec').forEach(function (s) { secs[s.id] = s; });
  function drawOptics(t) {
    var light = root.dataset.theme === 'light', W = OW, L = Math.min(W, 1240), x0 = (W - L) / 2;
    ox.clearRect(0, 0, W, OH); P.sx += (P.x - P.sx) * .06;
    function scene(el, reach, fn) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -reach || r.top > OH + reach) return;
      dark = !light; ox.globalCompositeOperation = dark ? 'lighter' : 'source-over'; fn(r);
    }
    scene(heroEl, 0, function (r) {
      var s = stageEl.getBoundingClientRect();
      ox.save(); ox.beginPath(); ox.rect(0, r.top, W, r.height); ox.clip();
      if (mobile) prism(W * .2, s.top + 44, 34, .1, 1, W, W * 1.5, .16, t);
      else prism(s.left + s.width * .13, s.top + s.height * .14, 52, .3, -1, 900, W * .85, .27, t);
      ox.restore();
    });
    scene(secs.about, 300, function (r) { if (mobile) prism(W * .8, r.top + 40, 26, .34, 1, W, W, .13, t); else prism(x0 + L * .6, r.top + 62, 42, .33, 1, W, W * .85, .13, t); });
    scene(secs.research, 200, function (r) { if (mobile) lens(W * .78, r.top + 46, 78, t); else lens(x0 + L * .78, r.top + 104, 176, t); });
    scene(secs.papers, 200, function (r) { guided(r.top + (mobile ? 44 : 68), t); });
    scene(secs.teaching, 400, function (r) { slits(mobile ? 46 : x0 + 96, r.top + (mobile ? 46 : 345), t); });
    scene(secs.background, 300, function (r) { if (mobile) michelson(r.top + 36, W * .74, W * .93, r.top + 62, t); else { var c = colsEl.getBoundingClientRect(); michelson(r.top + 58, c.left + c.width * .8, c.right - 10, r.top + 100, t); } });
    scene(secs.training, 200, function (r) { wave(r.top + (mobile ? 42 : 66), t); });
    scene(secs.contact, 300, function (r) { if (mobile) prism(W * .3, r.bottom - 60, 40, 0, -1, W, W * 1.4, .16, t); else prism(x0 + L * .62, r.bottom - 84, 70, -.34, -1, W, W, .26, t); });
    ox.globalCompositeOperation = 'source-over';
  }
  addEventListener('resize', sizeOptics);
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') P.x = e.clientX / innerWidth; });

  /* ================= 3D shared ================= */
  var T = window.THREE, gl3 = false;
  try { var tc = document.createElement('canvas'); gl3 = !!(T && (tc.getContext('webgl2') || tc.getContext('webgl'))); } catch (e) {}

  var VERT = 'varying vec3 vN,vV,vP;void main(){vP=position;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}';
  var JET = 'vec3 jet(float t){return clamp(vec3(1.5)-abs(4.*t-vec3(3.,2.,1.)),0.,1.);}';
  function glassMat(tint) {
    return new T.ShaderMaterial({
      uniforms: { tint: { value: new T.Color(tint) } }, vertexShader: VERT, transparent: true, depthWrite: false, side: T.DoubleSide,
      fragmentShader: 'uniform vec3 tint;varying vec3 vN,vV,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),1.6);vec3 c=mix(tint*.55,vec3(.75,.9,1.),f*.75);gl_FragColor=vec4(c,.07+.42*f);}'
    });
  }
  function circle(path, x, y, r) { path.absarc(x, y, r, 0, Math.PI * 2, true); return path; }
  function oblong(x0, y0, x1, y1, r) {
    var a = Math.atan2(y1 - y0, x1 - x0), p = new T.Path();
    p.absarc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2, true);
    p.absarc(x0, y0, r, a - Math.PI / 2, a - Math.PI * 1.5, true);
    p.closePath(); return p;
  }
  function extrude(shape, depth, mats, seg) {
    var g = new T.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false, curveSegments: seg || 28 });
    g.translate(0, 0, -depth); return new T.Mesh(g, mats);
  }
  function gold() { return new T.MeshPhongMaterial({ color: 0xd99a1e, specular: 0xfff0b0, shininess: 60, emissive: 0x6b4300 }); }
  function lights(s) {
    s.add(new T.AmbientLight(0xffffff, .6));
    var k = new T.DirectionalLight(0xffffff, .9); k.position.set(-3, 6, 8); s.add(k);
  }
  // D-shaped fiber. Units: 1 = 10 um. R = 26, flat at D = 11, pitch 9, hole r = 2, slots 5 x 14 at 60 deg.
  var HEX = .7794;
  function dShape() {
    var s = new T.Shape(), a = Math.asin(11 / 26);
    s.absarc(0, 0, 2.6, Math.PI - a, Math.PI * 2 + a, false); s.closePath();
    var pts = [[-1.8, HEX], [1.8, HEX], [-2.25, 0], [-1.35, 0], [1.35, 0], [2.25, 0],
      [-1.8, -HEX], [-.9, -HEX], [0, -HEX], [.9, -HEX], [1.8, -HEX],
      [-1.35, -2 * HEX], [-.45, -2 * HEX], [.45, -2 * HEX], [1.35, -2 * HEX], [0, -3 * HEX]];
    pts.forEach(function (p) { s.holes.push(circle(new T.Path(), p[0], p[1], .2)); });
    s.holes.push(oblong(-.45, 0, -.9, HEX, .25)); s.holes.push(oblong(.45, 0, .9, HEX, .25));
    return s;
  }
  function film(len, g) {
    var parts = [[.085, 0xd99a1e, 0x6b4300], [.05, 0x7a3b16, 0x2a1003], [.04, 0xd2691e, 0x4a1c00]], y = 1.1, out = [];
    parts.forEach(function (p) {
      var m = new T.Mesh(new T.BoxGeometry(1.8, p[0], len), new T.MeshPhongMaterial({ color: p[1], emissive: p[2], specular: 0xffe9b0, shininess: 70 }));
      m.position.set(0, y + p[0] / 2, -len / 2); y += p[0]; g.add(m); out.push(m);
    });
    return out;
  }

  /* ================= 4. hero fiber ================= */
  var hero = null;
  function buildHero() {
    var cv = $('#fiber'), stage = $('#stage'), r;
    r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .1, 60), g = new T.Group();
    scene.add(g); lights(scene);
    var LEN = 13, U = { c: { value: 0 }, t: { value: 0 }, col: { value: new T.Color(0x58d9f2) } };

    var cap = new T.ShaderMaterial({
      uniforms: U, vertexShader: VERT, side: T.DoubleSide,
      fragmentShader: 'uniform float c,t;varying vec3 vN,vV,vP;' + JET +
        'void main(){vec2 p=vP.xy*10.;' +
        'float core=exp(-p.x*p.x/(2.*2.5*2.5))*exp(-pow((p.y-4.6)/3.6,2.));' +
        'float spp=exp(-abs(p.y-11.)/1.7)*exp(-p.x*p.x/(2.*36.));' +
        'float i=core*(1.-.58*c)+spp*c*1.5;i*=.94+.06*sin(t*5.);i=clamp(i,0.,1.);' +
        'vec3 base=mix(vec3(.07,.11,.40),vec3(.12,.19,.56),smoothstep(-26.,11.,p.y));' +
        'vec3 f=jet(.13+.82*i);gl_FragColor=vec4(mix(base,f,smoothstep(.03,.3,i)),1.);}'
    });
    var body = extrude(dShape(), LEN, [cap, glassMat(0x4a68ff)], 36);
    body.renderOrder = 2; g.add(body);
    var layers = film(LEN, g);

    // guided light in the core, fading along the fiber as it couples out
    var beam = new T.Mesh(new T.CylinderGeometry(.3, .3, LEN, 28, 60, true), new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'varying vec3 vN,vV;varying float z;void main(){z=position.y;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: 'uniform float c,t;uniform vec3 col;varying vec3 vN,vV;varying float z;void main(){float s=abs(dot(normalize(vN),normalize(vV)));float d=6.5-z;float pulse=pow(.5+.5*cos(d*2.1-t*5.),4.);float a=pow(s,1.5)*(.28+.95*pulse)*exp(-d*(.04+.5*c));gl_FragColor=vec4(col,a);}'
    }));
    beam.rotation.x = Math.PI / 2; beam.position.set(0, .48, -LEN / 2); beam.renderOrder = 1; g.add(beam);

    // surface plasmon wave on the film
    var spp = new T.Mesh(new T.PlaneGeometry(1.8, LEN, 26, 300), new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      vertexShader: 'uniform float c,t;varying float h,e,d;void main(){d=6.5-position.y;e=exp(-position.x*position.x*2.2);h=sin(d*5.2-t*6.);vec3 p=position;p.z+=.04+(.5+.5*h)*.34*c*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform float c;varying float h,e,d;void main(){vec3 col=mix(vec3(1.,.42,.1),vec3(1.,.9,.5),.5+.5*h);gl_FragColor=vec4(col,c*e*(.22+.6*(.5+.5*h))*exp(-d*.05));}'
    }));
    spp.rotation.x = -Math.PI / 2; spp.position.set(0, 1.28, -LEN / 2); spp.renderOrder = 4; g.add(spp);

    // sample drifting over the film
    var N = 30, cellMat = new T.MeshPhongMaterial({ color: 0xff7a63, transparent: true, opacity: .85, shininess: 40, emissive: 0x401008 });
    var inst = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), cellMat, N), seeds = [], dummy = new T.Object3D();
    for (var i = 0; i < N; i++) seeds.push({ x: (Math.random() - .5) * 2, y: 1.75 + Math.random() * .75, z: Math.random() * LEN, s: .05 + Math.random() * .075, p: Math.random() * 6 });
    inst.frustumCulled = false; g.add(inst);

    var view = { yaw: -.62, pitch: .24, ty: -.62, tp: .24, drag: null };
    cv.addEventListener('pointerdown', function (e) { view.drag = { x: e.clientX, y: e.clientY, yaw: view.ty, pitch: view.tp }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) {
      if (!view.drag) return;
      view.ty = Math.max(-1.25, Math.min(1.1, view.drag.yaw + (e.clientX - view.drag.x) * .006));
      view.tp = Math.max(-.12, Math.min(.85, view.drag.pitch + (e.clientY - view.drag.y) * .005));
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { view.drag = null; }); });

    function resize() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w) return;
      r.setSize(w, h, false); cam.aspect = w / h;
      cam.position.set(0, 0, w < 620 ? 14.2 : 12.2); cam.updateProjectionMatrix();
    }
    addEventListener('resize', resize); resize();

    var anchors = { film: new T.Vector3(.9, 1.3, -3.2), core: new T.Vector3(0, .48, 0), hole: new T.Vector3(-1.35, -2 * HEX, 0) };
    var offs = { film: [70, 6], core: [-176, -4], hole: [-190, 30] };
    var tags = $$('.tag', stage), v = new T.Vector3();
    var A = new T.Color(0x58d9f2), B = new T.Color(0xffc145), C = new T.Color(0xff5a41);
    var hotC = new T.Color(0xff7a63), coolC = new T.Color(0x58d9f2);

    hero = { on: true, draw: function (t) {
      var c = coupling(), q = (S.lam - LMIN) / (LMAX - LMIN);
      U.c.value += (c - U.c.value) * .25; U.t.value = t;
      if (q < .5) U.col.value.copy(A).lerp(B, q * 2); else U.col.value.copy(B).lerp(C, q * 2 - 1);
      layers[0].material.emissive.setRGB(.42 + .58 * c, .26 + .36 * c, .03 + .05 * c);
      layers[2].material.emissive.setRGB(.3 + .6 * c, .11 + .22 * c, .02);
      cellMat.color.lerp(S.sample ? hotC : coolC, .12);
      cellMat.emissive.copy(cellMat.color).multiplyScalar(.28);
      for (var i = 0; i < N; i++) {
        var s = seeds[i], z = -((s.z + t * .35) % LEN);
        dummy.position.set(s.x * .8 + Math.sin(t * .7 + s.p) * .07, s.y + Math.sin(t * .9 + s.p * 2) * .07, z);
        dummy.scale.setScalar(s.s); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
      view.yaw += (view.ty + (calm || view.drag ? 0 : Math.sin(t * .35) * .07) - view.yaw) * .08;
      view.pitch += (view.tp - view.pitch) * .08;
      g.rotation.set(view.pitch, view.yaw, 0);
      g.position.set(cam.aspect < 1.15 ? -1.0 : -1.75, -.15, 1.0);
      cam.lookAt(0, 0, 0); r.render(scene, cam);
      var w = stage.clientWidth, h = stage.clientHeight;
      tags.forEach(function (el) {
        var k = el.dataset.anchor, m = w < 620 ? .55 : 1, o = k === 'film' && m < 1 ? [0, 150] : offs[k];
        v.copy(anchors[k]).applyMatrix4(g.matrixWorld).project(cam);
        var x = (v.x * .5 + .5) * w + o[0] * m, y = (-v.y * .5 + .5) * h + o[1] * m;
        x = Math.max(10, Math.min(w - el.offsetWidth - 14, x));
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; el.style.opacity = 1;
      });
    } };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { hero.on = es[0].isIntersecting; }).observe(stage);
  }

  /* ================= 5. paper models ================= */
  var minis = [], mini = null;
  function buildMinis() {
    var r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setSize(720, 560, false); r.setPixelRatio(1);
    var cam = new T.PerspectiveCamera(30, 720 / 560, .1, 60); cam.position.set(0, 0, 15.6); cam.lookAt(0, 0, 0);
    var LEN = 4.4;
    function capMat(col, glows) {
      // glows: list of [x, y, sx, sy] field spots
      var n = glows.length, list = glows.map(function (s) { return new T.Vector4(s[0], s[1], s[2], s[3]); });
      return new T.ShaderMaterial({
        uniforms: { base: { value: new T.Color(col) }, g: { value: list }, t: { value: 0 } }, vertexShader: VERT, side: T.DoubleSide,
        fragmentShader: 'uniform vec3 base;uniform vec4 g[' + n + '];uniform float t;varying vec3 vN,vV,vP;' + JET +
          'void main(){float i=0.;for(int k=0;k<' + n + ';k++){vec2 d=(vP.xy-g[k].xy)/g[k].zw;i+=exp(-dot(d,d));}i=clamp(i*(.82+.18*sin(t*2.2)),0.,1.);gl_FragColor=vec4(mix(base,jet(.13+.82*i),smoothstep(.04,.34,i)),1.);}'
      });
    }
    function tube(ro, ri, len, mat) {
      var s = new T.Shape(); s.absarc(0, 0, ro, 0, Math.PI * 2, false); s.holes.push(circle(new T.Path(), 0, 0, ri));
      return extrude(s, len, mat, 64);
    }
    function sector(pts) { var p = new T.Path(); pts(p); p.closePath(); return p; }

    var build = {
      dshape: function (g) {
        var m = capMat(0x1d2f86, [[0, .46, .3, .36], [0, 1.05, .6, .1]]);
        g.add(extrude(dShape(), LEN, [m, glassMat(0x4a68ff)])); film(LEN, g); return m;
      },
      dshape2: function (g) {
        var m = capMat(0x2a3a5f, [[0, .42, .3, .4]]);
        g.add(extrude(dShape(), LEN, [m, glassMat(0x6fa8c8)])); film(LEN, g);
        g.add(tube(2.95, 2.88, LEN, glassMat(0x2fbf8a))); return m;
      },
      scf: function (g) {
        // 125 um cladding, Ge-doped elliptical core 19.8 x 9 um, channels 2 x 100 deg and 2 x 60 deg. 1 unit = 24 um
        var k = 1 / 24, R = 62.5 * k, q = 56 * k, s = new T.Shape(); s.absarc(0, 0, R, 0, Math.PI * 2, false);
        function rad(d) { return d * Math.PI / 180; }
        [1, -1].forEach(function (f) {
          s.holes.push(sector(function (p) { p.moveTo(-7.5 * k, f * 6 * k); p.lineTo(7.5 * k, f * 6 * k); if (f > 0) p.absarc(0, 0, q, rad(40), rad(140), false); else p.absarc(0, 0, q, rad(-40), rad(-140), true); }));
          s.holes.push(sector(function (p) { p.moveTo(f * 12.4 * k, -4 * k); p.lineTo(f * 12.4 * k, 4 * k); if (f > 0) p.absarc(0, 0, q, rad(30), rad(-30), true); else p.absarc(0, 0, q, rad(150), rad(210), false); }));
        });
        var m = capMat(0x1f5f96, [[0, 0, .34, .16]]);
        g.add(extrude(s, LEN, [m, glassMat(0x3f9ae0)], 40));
        [[0, 6.6, 9, 1.4], [0, -6.6, 9, 1.4], [13, 0, 1.4, 7], [-13, 0, 1.4, 7]].forEach(function (b) {
          var x = new T.Mesh(new T.BoxGeometry(b[2] * k, b[3] * k, LEN + .02), gold()); x.position.set(b[0] * k, b[1] * k, -LEN / 2); g.add(x);
        });
        return m;
      },
      diamond: function (g) {
        // 27 holes: 24 large, 3 small, gold-coated. Coordinates traced from Fig. 1 of the paper.
        var k = 1 / 34, s = new T.Shape(); s.absarc(0, 0, 75 * k, 0, Math.PI * 2, false);
        var big = [[0, 64], [0, -64], [64, 0], [-64, 0]];
        [48, -48, 16, -16].forEach(function (y) { [-48, -16, 16, 48].forEach(function (x) { big.push([x, y]); }); });
        [32, -32].forEach(function (y) { big.push([-32, y]); big.push([32, y]); });
        big.forEach(function (p) { s.holes.push(circle(new T.Path(), p[0] * k, p[1] * k, 6.6 * k)); });
        [0, 32, -32].forEach(function (y) { s.holes.push(circle(new T.Path(), 0, y * k, 4.9 * k)); });
        var m = capMat(0x2c5a3c, [[-32 * k, 0, .34, .3], [32 * k, 0, .34, .3]]);
        g.add(extrude(s, LEN, [m, glassMat(0x7fc46a)]));
        g.add(tube(77.5 * k, 75 * k, LEN, gold()));
        g.add(tube(96 * k, 94.5 * k, LEN, glassMat(0xffd85a))); return m;
      },
      biref: function (g) {
        // Dual-side polished, 32 large and 8 small holes, 0.52 x 0.8 um core hole, four gold nanowires.
        var k = 1 / 44, R = 98, cut = 62, a = Math.asin(cut / R), s = new T.Shape();
        s.absarc(0, 0, R * k, -a, a, false); s.absarc(0, 0, R * k, Math.PI - a, Math.PI + a, false); s.closePath();
        [1, -1].forEach(function (u) { [1, -1].forEach(function (w) {
          [[69, 53], [53, 53], [36, 53], [69, 37], [53, 37], [36, 37], [69, 20.5], [53, 20.5]].forEach(function (p) {
            s.holes.push(circle(new T.Path(), u * p[0] * k, w * p[1] * k, 6.8 * k));
          });
        }); });
        [[69, 0], [53, 0], [-69, 0], [-53, 0], [0, 53], [0, 37], [0, -53], [0, -37]].forEach(function (p) { s.holes.push(circle(new T.Path(), p[0] * k, p[1] * k, 2.6 * k)); });
        s.holes.push(sector(function (p) { p.moveTo(-4 * k, -6 * k); p.lineTo(-4 * k, 6 * k); p.lineTo(4 * k, 6 * k); p.lineTo(4 * k, -6 * k); }));
        var m = capMat(0x3a2f96, [[0, 0, .5, .34]]);
        g.add(extrude(s, LEN, [m, glassMat(0x8a78ff)]));
        [[0, 70], [0, -70], [106, 0], [-106, 0]].forEach(function (p) {
          var w = new T.Mesh(new T.CylinderGeometry(7.6 * k, 7.6 * k, LEN, 20), gold()); w.rotation.x = Math.PI / 2; w.position.set(p[0] * k, p[1] * k, -LEN / 2); g.add(w);
        });
        return m;
      }
    };

    $$('.model').forEach(function (el, i) {
      var sc = new T.Scene(), g = new T.Group(), inner = new T.Group(); lights(sc); sc.add(g); g.add(inner); inner.position.z = LEN / 2;
      var mat = build[el.dataset.model](inner);
      var c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); el.appendChild(c); el.classList.add('live');
      var it = { el: el, cv: c, cx: c.getContext('2d'), sc: sc, g: g, mat: mat, on: i < 2, ph: i * 1.3 };
      minis.push(it);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { it.on = es[0].isIntersecting; }, { rootMargin: '80px' }).observe(el);
      else it.on = true;
    });

    mini = function (t) {
      minis.forEach(function (it) {
        if (!it.on) return;
        var w = it.el.clientWidth, h = it.el.clientHeight; if (!w || !h) return;
        var d = Math.min(devicePixelRatio || 1, 2), cw = Math.round(w * d), ch = Math.round(h * d);
        if (it.cv.width !== cw || it.cv.height !== ch) { it.cv.width = cw; it.cv.height = ch; }
        it.mat.uniforms.t.value = t + it.ph;
        it.g.rotation.set(.24 + .08 * Math.sin(t * .5 + it.ph), .6 * Math.sin(t * .42 + it.ph) + .12, 0);
        it.g.position.set(0, 0, 0);
        r.render(it.sc, cam);
        var k = Math.max(cw / 720, ch / 560) * (cw / ch > 1.9 ? .72 : .94), dw = 720 * k, dh = 560 * k;
        it.cx.clearRect(0, 0, cw, ch);
        it.cx.drawImage(r.domElement, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      });
    };
  }

  /* ================= run ================= */
  if (gl3) {
    try { buildHero(); } catch (e) { hero = null; }
    try { buildMinis(); } catch (e) { mini = null; minis.forEach(function (m) { m.el.classList.remove('live'); m.cv.remove(); }); }
  }
  if (!hero) { $('#fiber').hidden = true; $('.stage-fallback').hidden = false; $('.hint').hidden = true; }
  sizeOptics(); setPlay(S.playing); sync();

  var last = 0, frame = 0, time = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now; frame++;
    if (!calm) time += dt;
    if (S.playing) {
      var sp = span(); S.phase += dt * .62; S.lam = sp[0] + (sp[1] - sp[0]) * (1 - Math.cos(S.phase)) / 2;
      if (!hero || hero.on || frame % 2) tick2d();
    }
    if (hero && hero.on) hero.draw(time);
    if (mini && frame % 2) mini(time);
    drawOptics(time);
  }
  requestAnimationFrame(loop);
})();
