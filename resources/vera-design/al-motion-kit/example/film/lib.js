// Actual Leverage motion kit: deterministic components for seek(t) films.
// Every value is a pure function of t. No clocks, no CSS transitions, no Math.random.
(function (G) {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  function bez(x1, y1, x2, y2) {
    const cx = u => 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
    const cy = u => 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
    return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, u = x;
      for (let i = 0; i < 32; i++) { u = (lo + hi) / 2; if (cx(u) < x) lo = u; else hi = u; } return cy(u); };
  }
  const E = { expo: bez(.16, 1, .3, 1), inout: bez(.65, 0, .35, 1), ein: bez(.6, 0, .9, .35),
              sine: bez(.37, 0, .63, 1), lin: x => clamp(x) };
  const prog = (t, s, d, e = E.expo) => e(clamp((t - s) / d));
  // closed-form spring 0 -> 1. Default: pop, k 200, c 15.8, m 0.7 (damping ratio 0.67, about 6% overshoot)
  function spring(t, k = 200, c = 15.8, m = 0.7) {
    if (t <= 0) return 0; if (t >= 2) return 1;
    const w = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m)), wd = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t));
  }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const tick = (t, fps = 30, every = 4) => Math.floor(Math.floor(t * fps + 1e-6) / every);
  // hand-inked path: fixed wobble (seed) plus a small boil re-seeded every 4 frames
  function inkD(pts, seed, amp, boilSeed, boilAmp) {
    const r = mulberry32(seed), b = mulberry32(boilSeed);
    const p = pts.map(([x, y], i) => { const end = i == 0 || i == pts.length - 1;
      const wx = (r() - .5) * amp, wy = (r() - .5) * amp, bx = (b() - .5) * boilAmp, by = (b() - .5) * boilAmp;
      return end ? [x, y] : [x + wx + bx, y + wy + by]; });
    let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2;
      d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
    const l = p[p.length - 1]; return d + ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
  }
  const linePts = (x1, y1, x2, y2, n) => Array.from({ length: n + 1 }, (_, i) => [x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n]);
  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(parent, tag, attrs) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }

  // Ink: a stroke that draws on, retracts, and boils. show(t, a, b) shows the slice a..b of its length (0..1).
  function Ink(svg, { pts, seed = 1, amp = 4, boil = 1.2, width = 9, color = '#D97757' }) {
    const path = svgEl(svg, 'path', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const self = { path, L: 0,
      show(t, a, b) { const P = typeof pts === 'function' ? pts(t) : pts;
        path.setAttribute('d', inkD(P, seed, amp, seed * 7919 + tick(t), boil));
        const L = self.L = path.getTotalLength(), len = (b - a) * L;
        if (len < 0.5) { path.style.visibility = 'hidden'; return; }
        path.style.visibility = 'visible';
        path.setAttribute('stroke-dasharray', `${len.toFixed(2)} ${(L * 3).toFixed(1)}`);
        path.setAttribute('stroke-dashoffset', (-a * L).toFixed(2)); },
      at(f) { const q = path.getPointAtLength(clamp(f) * self.L); return [q.x, q.y]; } };
    return self;
  }

  // Headline: lines rise inside masks (expo.out 0.6 s, 0.09 s apart), exit up (ease-in 0.3 s, 0.06 s apart).
  function Headline(parent, { lines, top, size, lh = 1.04, left = 100, unit, min, words, cls = 'h' }) {
    const el = document.createElement('div'); el.className = cls;
    Object.assign(el.style, { top: top + 'px', left: left + 'px', fontSize: size + 'px', lineHeight: lh });
    if (unit) { el.dataset.unit = unit; el.dataset.min = min; el.dataset.words = words; }
    const spans = lines.map(html => { const m = document.createElement('div'); m.className = 'mask';
      const s = document.createElement('span'); s.className = 'ln'; s.innerHTML = html; m.appendChild(s); el.appendChild(m); return s; });
    parent.appendChild(el);
    return { el, spans,
      show(t, tin, tout, { each = 0.09, dur = 0.6, outEach = 0.06, outDur = 0.3 } = {}) {
        const gone = t >= tout + outEach * (spans.length - 1) + outDur || t < tin - 0.01;
        el.style.display = gone ? 'none' : ''; if (gone) return;
        spans.forEach((s, i) => { const p = prog(t, tin + each * i, dur, E.expo), q = prog(t, tout + outEach * i, outDur, E.ein);
          s.style.transform = `translateY(${((1 - p) * 120 - q * 120).toFixed(3)}%)`; }); } };
  }
  // colour blend for accent words
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, f) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',')})`; };

  // Rise: a box enters from below (expo.out) and leaves (ease-in), with a small scale settle.
  function rise(el, t, tin, tout, { dy = 90, dur = 0.8, outDy = 80, outDur = 0.3, fade = 0.3, scale = 0.015 } = {}) {
    const p = prog(t, tin, dur, E.expo), q = tout == null ? 0 : prog(t, tout, outDur, E.ein);
    const op = clamp((t - tin) / fade) * (1 - q);
    el.style.display = op <= 0.001 ? 'none' : '';
    el.style.opacity = op.toFixed(3);
    el.style.transform = `translateY(${((1 - p) * dy + q * outDy).toFixed(2)}px) scale(${(1 - scale + scale * p).toFixed(4)})`;
  }
  // Type: reveal word spans one by one between t0 and t1
  function typeWords(spans, t, t0, t1) { const n = spans.length;
    spans.forEach((s, i) => { s.style.visibility = t >= t0 + (t1 - t0) * i / n ? 'visible' : 'hidden'; }); }
  function wrapWords(el) { const out = [];
    const walk = node => { [...node.childNodes].forEach(c => { if (c.nodeType === 3) { const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
        else { const s = document.createElement('span'); s.textContent = w; out.push(s); frag.appendChild(s); } }); c.replaceWith(frag); }
      else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); }); };
    walk(el); return out; }

  G.AL = { clamp, bez, E, prog, spring, mulberry32, inkD, linePts, svgEl, Ink, Headline, mix, rise, typeWords, wrapWords, tick };
})(window);
