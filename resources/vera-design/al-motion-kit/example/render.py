# Deterministic renderer: calls window.seek(t) per frame, pipes PNGs into ffmpeg.
# python3 render.py stills OUTDIR t1 t2 ...   |   python3 render.py video OUT.mp4 [fps]
import sys, subprocess, pathlib, json
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).parent
FILM = (R / 'film' / 'index.html').as_uri()
T = json.load(open(R / 'timeline.json'))
ARGS = ["--no-sandbox", "--font-render-hinting=none", "--force-color-profile=srgb", "--hide-scrollbars",
        "--disable-threaded-animation", "--run-all-compositor-stages-before-draw"]
def open_page(p):
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    pg = b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.goto(FILM); pg.wait_for_function('window.__ready === true', timeout=30000)
    return b, pg, errs
def shot(pg, t):
    pg.evaluate("t => new Promise(r => { window.seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); })", t)
    return pg.screenshot(type='png')
mode = sys.argv[1]
with sync_playwright() as p:
    b, pg, errs = open_page(p)
    if mode == 'stills':
        out = R / sys.argv[2]; out.mkdir(parents=True, exist_ok=True)
        for s in sys.argv[3:]:
            (out / f't_{float(s):05.2f}.png').write_bytes(shot(pg, float(s)))
    else:
        out = sys.argv[2]; fps = int(sys.argv[3]) if len(sys.argv) > 3 else T['fps']
        n = round(fps * T['duration'])
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'png', '-i', '-',
            '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-color_range', 'tv',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', str(fps), '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        for i in range(n):
            ff.stdin.write(shot(pg, i / fps))
            if i % fps == 0: print('frame', i, '/', n, flush=True)
        ff.stdin.close(); ff.wait(); print('wrote', out)
    b.close()
    if errs: print('PAGE ERRORS:', errs)
