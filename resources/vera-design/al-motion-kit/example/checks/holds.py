# DOM-level checks over every frame of the seek(t) film:
#  - reading hold per text unit: longest run where it is fully visible, unclipped and still (<0.5 px per frame)
#  - text safe band: every visible text box inside x 90..990 (100 px design margin minus the 1.5% camera push), y 285..1635
import json, sys, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R)); T = json.load(open(R / 'timeline.json'))
JS = """t => { window.seek(t);
 const vis = el => { let o = 1; for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e);
   if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return o; };
 return [...document.querySelectorAll('[data-unit]')].map(u => {
   const parts = u.querySelectorAll('.ln').length ? [...u.querySelectorAll('.ln')] : [u];
   const rs = parts.map(p => { const r = p.getBoundingClientRect(); const m = p.closest('.mask');
     const mr = m ? m.getBoundingClientRect() : r;
     const clipped = m ? (r.top < mr.top - 1 || r.bottom > mr.bottom + 1) : false;
     return { x: r.left, y: r.top, r: r.right, b: r.bottom, clipped, o: vis(p) }; });
   return { unit: u.dataset.unit, min: +u.dataset.min, words: +u.dataset.words, rs }; }); }"""
fps = T['fps']; N = round(fps * T['duration'])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--font-render-hinting=none"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto((R / 'film' / 'index.html').as_uri()); pg.wait_for_function('window.__ready === true')
    frames = [pg.evaluate(JS, i / fps) for i in range(N + 1)]
    b.close()
units = {}
for i, fr in enumerate(frames):
    for u in fr:
        units.setdefault(u['unit'], {'min': u['min'], 'words': u['words'], 'f': []})['f'].append(u['rs'])
out = []; safe_fail = []
for name, d in units.items():
    best = (0, 0, 0); run_start = None; prev = None
    for i, rs in enumerate(d['f']):
        ok = all(r['o'] >= 0.99 and not r['clipped'] and r['r'] - r['x'] > 1 for r in rs)
        still = prev is not None and all(abs(a['x'] - c['x']) < 0.5 and abs(a['y'] - c['y']) < 0.5 for a, c in zip(rs, prev))
        if ok:
            for r in rs:
                if r['x'] < 90 or r['r'] > 990 or r['y'] < 285 or r['b'] > 1635:
                    safe_fail.append((name, round(i / fps, 2), round(r['x']), round(r['y']), round(r['r']), round(r['b'])))
        if ok and (still or run_start is None and False):
            if run_start is None: run_start = i - 1
            if i - run_start > best[0]: best = (i - run_start, run_start, i)
        elif ok:
            run_start = None
        else:
            run_start = None
        prev = rs if ok else None
    hold = best[0] / fps
    mid = (best[1] + best[2]) // 2; rs_mid = d['f'][mid] if best[0] else []
    out.append({'rects': [[round(r['x']), round(r['y']), round(r['r']), round(r['b'])] for r in rs_mid], 'mid_t': round(mid / fps, 3), 'unit': name, 'words': d['words'], 'min': d['min'], 'hold': round(hold, 2), 'from': round(best[1] / fps, 2), 'to': round(best[2] / fps, 2),
                'pass': hold + 1e-6 >= d['min']})
for o in out: print(f"{'PASS' if o['pass'] else 'FAIL'}  {o['unit']:<28} words {o['words']:>2}  hold {o['hold']:.2f}s (needs {o['min']:.2f})  still {o['from']:.2f} to {o['to']:.2f}")
print('safe band violations:', len(safe_fail)); [print('  ', s) for s in safe_fail[:20]]
json.dump({'holds': out, 'safe_fail': safe_fail}, open(R / 'checks' / 'holds.json', 'w'), indent=1)
