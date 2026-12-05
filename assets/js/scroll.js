(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq && mq.matches) return;

  root.classList.add('js');

  var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
  var dirty = false, ticking = false, live = true;
  var vh = window.innerHeight || root.clientHeight;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad(v) { return (v < 10 ? '0' : '') + v; }
  function mark() { dirty = true; if (ticking || !live) return; ticking = true; raf(frame); }
  function frame() { ticking = false; if (!live || !dirty) return; dirty = false; drawChapters(); drawStatement(); }

  var section = doc.querySelector('[data-chapters]');
  var stage = section ? section.querySelector('.chapters__stage') : null;
  var chapters = section ? section.querySelectorAll('[data-chapter]') : [];
  var meter = section ? section.querySelector('.chapters__meter > span') : null;
  var counter = section ? section.querySelector('.chapters__count') : null;
  var countText = counter ? counter.textContent : '';
  var total = chapters.length, pinned = false, i;
  var caps = [], opCache = [], visCache = [], ariaCache = [], yCache = [], capCache = [];

  for (i = 0; i < total; i++) {
    caps.push(chapters[i].querySelector('.chapter__caption'));
    opCache.push(-1); visCache.push(-1); ariaCache.push(-1); yCache.push(null); capCache.push(-1);
  }

  function paint(k, op, vis, cur) {
    var el = chapters[k];
    if (Math.abs(opCache[k] - op) > 0.004) {
      opCache[k] = op;
      el.style.opacity = op === 1 ? '1' : String(Math.round(op * 1000) / 1000);
    }
    if (visCache[k] !== (vis ? 1 : 0)) {
      visCache[k] = vis ? 1 : 0;
      el.style.visibility = vis ? 'visible' : 'hidden';
    }
    if (ariaCache[k] !== (cur ? 1 : 0)) {
      ariaCache[k] = cur ? 1 : 0;
      if (cur) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
    }
  }

  function resetChapter(m) {
    chapters[m].style.opacity = '';
    chapters[m].style.visibility = '';
    chapters[m].removeAttribute('aria-hidden');
    if (caps[m]) caps[m].style.transform = '';
    if (caps[m]) caps[m].style.opacity = '';
    opCache[m] = -1; visCache[m] = -1; ariaCache[m] = -1; yCache[m] = null; capCache[m] = -1;
  }

  function drawChapters() {
    if (!section || !total) return;
    var r = section.getBoundingClientRect();
    var span = r.height - vh;
    if (!pinned || span <= 1) {
      for (var m = 0; m < total; m++) resetChapter(m);
      if (meter) meter.style.transform = '';
      if (counter && counter.textContent !== countText) counter.textContent = countText;
      return;
    }
    var p = clamp(-r.top / span, 0, 1);
    var pos = p * (total - 1);
    var cur = clamp(Math.round(pos) + 1, 1, total);
    for (var k = 0; k < total; k++) {
      var d = pos - k, ad = d < 0 ? -d : d;
      paint(k, ad >= 1 ? 0 : Math.pow(1 - ad, 1.6), ad < 0.999, k === cur - 1);
      if (caps[k]) {
        var capOn = ad < 0.5 ? 1 : 0;
        if (capCache[k] !== capOn) {
          capCache[k] = capOn;
          caps[k].style.opacity = capOn ? '1' : '0';
        }
        var y = Math.round(clamp(-d, -1, 1) * 10 * 100) / 100;
        if (yCache[k] !== y) {
          yCache[k] = y;
          caps[k].style.transform = 'translate3d(0,' + y + 'px,0)';
        }
      }
    }
    if (meter) meter.style.transform = 'scaleX(' + (Math.round(p * 1000) / 1000) + ')';
    if (counter) {
      var text = pad(cur) + ' / ' + pad(total);
      if (counter.textContent !== text) counter.textContent = text;
    }
  }

  var stmt = doc.querySelector('[data-statement]');
  var words = [], litCache = [], lastLit = -1, stmtText = '', q;

  if (stmt) {
    stmtText = stmt.textContent;
    var parts = stmtText.split(/(\s+)/);
    var frag = doc.createDocumentFragment();
    for (q = 0; q < parts.length; q++) {
      if (!parts[q]) continue;
      if (/^\s+$/.test(parts[q])) { frag.appendChild(doc.createTextNode(parts[q])); continue; }
      var s = doc.createElement('span');
      s.className = 'word';
      s.appendChild(doc.createTextNode(parts[q]));
      frag.appendChild(s);
      words.push(s);
    }
    while (stmt.firstChild) stmt.removeChild(stmt.firstChild);
    stmt.appendChild(frag);
    stmt.classList.add('is-armed');
    for (q = 0; q < words.length; q++) litCache.push(0);
  }

  function drawStatement() {
    if (!words.length) return;
    var r = stmt.getBoundingClientRect();
    var prog = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.5), 0, 1);
    var lit = Math.ceil(prog * words.length);
    if (lit === lastLit) return;
    lastLit = lit;
    for (var w = 0; w < words.length; w++) {
      var on = w < lit ? 1 : 0;
      if (litCache[w] === on) continue;
      litCache[w] = on;
      if (on) words[w].classList.add('is-lit');
      else words[w].classList.remove('is-lit');
    }
  }

  function measure() {
    vh = window.innerHeight || root.clientHeight;
    pinned = !!stage && /sticky|fixed/.test(window.getComputedStyle(stage).position);
  }

  function onResize() { measure(); mark(); }
  function onOrient() { setTimeout(onResize, 160); }
  function onMq() { if (mq && mq.matches) teardown(); }

  function teardown() {
    live = false;
    root.classList.remove('js');
    window.removeEventListener('scroll', mark);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onOrient);
    for (var a = 0; a < total; a++) resetChapter(a);
    if (meter) meter.style.transform = '';
    if (counter) counter.textContent = countText;
    if (stmt) {
      while (stmt.firstChild) stmt.removeChild(stmt.firstChild);
      stmt.appendChild(doc.createTextNode(stmtText));
      stmt.classList.remove('is-armed');
      words = [];
    }
    dirty = false;
  }

  window.addEventListener('scroll', mark, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onOrient);
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }
  if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
    doc.fonts.ready.then(function () { measure(); mark(); });
  }

  measure();
  mark();
})();
