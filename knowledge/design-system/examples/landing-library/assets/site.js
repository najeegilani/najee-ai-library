(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* 00 type pairing */
  var pairing = $('#pairing');
  function setPairing(p) {
    root.setAttribute('data-pairing', p);
    pairing.value = p;
    $$('.pair').forEach(function (el) { el.classList.toggle('on', el.dataset.p === p); });
    try { localStorage.setItem('ds-pairing', p); } catch (e) {}
  }
  pairing.addEventListener('change', function () { setPairing(pairing.value); });
  $$('[data-use]').forEach(function (b) { b.addEventListener('click', function () { setPairing(b.dataset.use); }); });
  var urlP = new URLSearchParams(location.search).get('pairing');
  var saved = null; try { saved = localStorage.getItem('ds-pairing'); } catch (e) {}
  setPairing(urlP || saved || 'grotesk');

  /* 00 global mode swap: tone a is Paper and tone b is Ink by default; swapping flips them. Signal stays. */
  var invert = $('#invert');
  function setInvert(on) {
    invert.setAttribute('aria-checked', on ? 'true' : 'false');
    $$('[data-tone]').forEach(function (el) {
      var t = el.dataset.tone;
      if (t === 's') return;
      var paper = (t === 'a') !== on;
      el.setAttribute('data-mode', paper ? 'paper' : 'ink');
    });
    renderSwatches();
  }
  invert.addEventListener('click', function () { setInvert(invert.getAttribute('aria-checked') !== 'true'); });

  /* 00 jump list */
  var jump = $('#jump');
  var opt = document.createElement('option'); opt.value = ''; opt.textContent = 'Choose a section'; jump.appendChild(opt);
  $$('[data-sec]').forEach(function (s) {
    var o = document.createElement('option');
    o.value = s.id; o.textContent = s.dataset.sec + ' ' + s.dataset.name;
    jump.appendChild(o);
  });
  jump.addEventListener('change', function () {
    var t = document.getElementById(jump.value);
    if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* 01 mobile menu and 06 overlay menu */
  function menu(btn, panel) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
      $('span:last-child', btn).textContent = open ? 'Close' : 'Menu';
    });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) { btn.click(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.click(); btn.focus(); } });
  }
  menu($('.menu-btn'), $('#mnav'));
  menu($('#overlay-btn'), $('#overlay-b'));

  /* 05 motion loop pause */
  var stage = $('#stage'), sbtn = $('#stage-btn');
  if (reduce) { sbtn.hidden = true; }
  sbtn.addEventListener('click', function () {
    var p = !stage.classList.contains('paused');
    stage.classList.toggle('paused', p);
    sbtn.setAttribute('aria-pressed', p ? 'true' : 'false');
    sbtn.textContent = p ? 'Play' : 'Pause';
  });

  /* 15 pricing toggle */
  $$('[data-bill]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.bill;
      $$('[data-bill]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('.tier [data-m]').forEach(function (el) { el.textContent = el.dataset[k]; });
    });
  });

  /* 17 accordion */
  $$('.acc-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open', open);
    });
  });

  /* 22 tabs, with arrow keys */
  function tabs(list, onSelect) {
    var items = $$('[role="tab"]', list);
    function select(i, focus) {
      items.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var pid = t.getAttribute('aria-controls');
        if (pid) document.getElementById(pid).hidden = !on;
      });
      if (focus) items[i].focus();
    }
    items.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        var n = items.length, k = e.key, j = null;
        if (k === 'ArrowRight') j = (i + 1) % n; else if (k === 'ArrowLeft') j = (i - 1 + n) % n; else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); select(j, true); }
      });
    });
  }
  $$('[role="tablist"]').forEach(function (l) { tabs(l); });

  /* 23 toasts */
  var region = $('#toasts');
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status');
    var s = document.createElement('span'); s.textContent = msg;
    var x = document.createElement('button'); x.className = 'x'; x.type = 'button'; x.setAttribute('aria-label', 'Dismiss'); x.innerHTML = '&times;';
    x.addEventListener('click', function () { t.remove(); });
    t.appendChild(s); t.appendChild(x); region.appendChild(t);
    setTimeout(function () { t.remove(); }, 5000);
  }
  window.__toast = toast;
  $$('[data-toast]').forEach(function (b) { b.addEventListener('click', function () { toast(b.dataset.toast); }); });
  $$('.alert .x').forEach(function (b) { b.addEventListener('click', function () { b.closest('.alert').remove(); }); });
  $$('.toast.static .x').forEach(function (b) { b.addEventListener('click', function () { b.closest('.toast').remove(); }); });

  /* 20 live loading button */
  var live = $('#live-load');
  live.addEventListener('click', function () {
    if (live.classList.contains('is-loading')) return;
    var label = live.textContent;
    live.classList.add('is-loading'); live.setAttribute('aria-busy', 'true');
    live.innerHTML = '<span class="spin" aria-hidden="true"></span>Sending';
    setTimeout(function () {
      live.classList.remove('is-loading'); live.removeAttribute('aria-busy'); live.textContent = label;
      toast('Test lead sent. Check your phone.');
    }, 1600);
  });

  /* 19 form validation */
  var form = $('#book'), done = $('#book-done');
  function check(el) {
    var ok = el.type === 'checkbox' ? el.checked : (el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value) : el.value.trim() !== '');
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    var e = document.getElementById(el.id + '-e');
    if (e) e.classList.toggle('show', !ok);
    return ok;
  }
  var req = $$('[required]', form);
  req.forEach(function (el) {
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur', function () { if (el.getAttribute('aria-invalid')) check(el); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = req.filter(function (el) { return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    var b = $('#f-submit'); b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="spin" aria-hidden="true"></span>Sending';
    setTimeout(function () { form.hidden = true; done.classList.add('show'); done.focus(); b.classList.remove('is-loading'); b.removeAttribute('aria-busy'); b.textContent = 'Send request'; }, 900);
  });
  $('#book-reset').addEventListener('click', function () {
    form.reset(); form.hidden = false; done.classList.remove('show');
    req.forEach(function (el) { el.removeAttribute('aria-invalid'); var e = document.getElementById(el.id + '-e'); if (e) e.classList.remove('show'); });
    $('#f-name').focus();
  });

  /* 31 swatches, read live from tokens.css */
  var tokens = ['bg', 'surface', 'surface-2', 'line', 'text', 'text-2', 'muted', 'accent', 'on-accent', 'highlight', 'danger', 'success', 'warning'];
  var modes = [['paper', 'Paper', 'Light editorial'], ['ink', 'Ink', 'Dark product'], ['signal', 'Signal', 'Loud, once per page']];
  function renderSwatches() {
    var host = $('#modes'); if (!host) return;
    var cs = getComputedStyle(root);
    host.innerHTML = '';
    modes.forEach(function (m) {
      var card = document.createElement('div');
      card.className = 'mode-card'; card.setAttribute('data-mode', m[0]);
      var h = '<h3>' + m[1] + ' <span class="t-small muted" style="font-family:var(--font-text);font-weight:400">' + m[2] + '</span></h3>';
      h += '<div class="sample"><span class="btn btn-sm" aria-hidden="true">Primary</span><span class="btn btn-secondary btn-sm" aria-hidden="true">Secondary</span><a class="sw-link" href="#s31">A link</a></div><div class="sw-list">';
      tokens.forEach(function (t) {
        var v = cs.getPropertyValue('--' + m[0] + '-' + t).trim();
        h += '<div class="sw"><i style="background:var(--' + m[0] + '-' + t + ')"></i><span>' + t + '</span><code>' + v + '</code></div>';
      });
      card.innerHTML = h + '</div>';
      host.appendChild(card);
    });
  }
  renderSwatches();

  /* 32 spacing, radius and motion specimens */
  var cs = getComputedStyle(root);
  var sp = $('#spaces');
  for (var i = 1; i <= 11; i++) {
    var v = cs.getPropertyValue('--space-' + i).trim();
    var r = document.createElement('div'); r.className = 'space-row';
    r.innerHTML = '<span>space-' + i + ' <span class="muted">' + v + '</span></span><i style="width:var(--space-' + i + ')"></i>';
    sp.appendChild(r);
  }
  var rd = $('#radii');
  ['xs', 'sm', 'md', 'lg', 'xl'].forEach(function (k) {
    var d = document.createElement('div');
    d.innerHTML = '<i style="border-radius:var(--radius-' + k + ')"></i><span>' + k + ', ' + cs.getPropertyValue('--radius-' + k).trim() + '</span>';
    rd.appendChild(d);
  });
  var md = $('#motion-demo');
  ['instant', 'fast', 'base', 'slow', 'scene'].forEach(function (k) {
    var row = document.createElement('div'); row.className = 'motion-row';
    row.innerHTML = '<span>' + k + ', ' + cs.getPropertyValue('--dur-' + k).trim() + '</span><span class="lane"><i style="transition-duration:var(--dur-' + k + ');transition-timing-function:var(--ease-out)"></i></span>';
    md.appendChild(row);
  });
  $('#motion-go').addEventListener('click', function () { md.classList.toggle('go'); });
})();
