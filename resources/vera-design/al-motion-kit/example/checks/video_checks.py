# Automated checks on the delivered MP4.
import json, subprocess, sys, re, numpy as np, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; V = sys.argv[1]
T = json.load(open(R / 'timeline.json')); H = json.load(open(R / 'checks' / 'holds.json'))
W, Hh, fps = 1080, 1920, T['fps']; rep = {}
# 1 duration and frame count
p = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,nb_frames,r_frame_rate,width,height',
    '-of', 'json', V], capture_output=True, text=True).stdout)
vs = [s for s in p['streams'] if s['codec_type'] == 'video'][0]
rep['duration'] = {'container_s': float(p['format']['duration']), 'frames': int(vs['nb_frames']), 'fps': vs['r_frame_rate'], 'size': f"{vs['width']}x{vs['height']}",
                   'pass': abs(float(p['format']['duration']) - 20.0) < 1e-3 and int(vs['nb_frames']) == 600 and vs['r_frame_rate'] == '30/1'}
# decode every frame once
proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', V, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
cream = np.array([0xFA, 0xF9, 0xF5], np.int16); E = T['safe']['edge']
mids = {round(u['mid_t'] * fps): u for u in H['holds'] if u['rects']}
prev = None; diffs = []; edge_hits = []; contrast = []; i = 0
def lum(c):
    c = np.asarray(c, float) / 255; c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]
while True:
    b = proc.stdout.read(W * Hh * 3)
    if len(b) < W * Hh * 3: break
    f = np.frombuffer(b, np.uint8).reshape(Hh, W, 3).astype(np.int16)
    if prev is not None:
        d = np.abs(f - prev); diffs.append((int(d.max()), float(d.mean())))
    band = np.concatenate([f[:E].reshape(-1, 3), f[-E:].reshape(-1, 3), f[:, :E].reshape(-1, 3), f[:, -E:].reshape(-1, 3)])
    off = int((np.abs(band - cream).max(1) > 16).sum())
    if off: edge_hits.append((round(i / fps, 2), off))
    for k in [i] if i in mids else []:
        u = mids[k]
        for (x0, y0, x1, y1) in u['rects']:
            crop = f[max(0, y0):y1, max(0, x0):x1].reshape(-1, 3)
            bg = np.median(crop, 0); L = lum(crop); Lb = lum(bg)
            dist = np.abs(L - Lb); fgpx = crop[dist >= np.quantile(dist, 0.985)]; fg = np.median(fgpx, 0)
            Lf = lum(fg); cr = (max(Lf, Lb) + 0.05) / (min(Lf, Lb) + 0.05)
            contrast.append({'unit': u['unit'], 't': round(i / fps, 2), 'fg': '#%02X%02X%02X' % tuple(int(v) for v in fg), 'bg': '#%02X%02X%02X' % tuple(int(v) for v in bg), 'ratio': round(float(cr), 2)})
    prev = f; i += 1
proc.wait()
# 2 frozen frames: runs where consecutive frames differ by at most 2 levels anywhere (codec noise)
runs = []; s = None
for j, (mx, mn) in enumerate(diffs + [(999, 9)]):
    if mx <= 2:
        s = j if s is None else s
    elif s is not None:
        runs.append((round((s) / fps, 2), round((j + 1) / fps, 2), round((j + 1 - s) / fps, 2))); s = None
rep['frozen_runs_over_0.5s'] = [r for r in runs if r[2] > 0.5]
rep['longest_identical_run_s'] = max([r[2] for r in runs], default=0)
rep['edge_band_60px_violations'] = edge_hits[:10]; rep['edge_band_pass'] = not edge_hits
rep['contrast'] = contrast; rep['contrast_min'] = min(c['ratio'] for c in contrast) if contrast else None
# freezedetect for a second opinion
fd = subprocess.run(['ffmpeg', '-hide_banner', '-i', V, '-vf', 'freezedetect=n=0.0005:d=0.5', '-map', '0:v', '-f', 'null', '-'], capture_output=True, text=True).stderr
rep['freezedetect_n0.0005_d0.5'] = re.findall(r'freeze_(start|end|duration): ([\d.]+)', fd)
# 3 audio
o = subprocess.run(['ffmpeg', '-hide_banner', '-i', V, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
sm = o[o.rfind('Summary'):]
I = float(re.search(r'I:\s+(-?[\d.]+)', sm).group(1)); TP = float(re.search(r'Peak:\s+(-?[\d.]+)', sm).group(1)); LRA = float(re.search(r'LRA:\s+(-?[\d.]+)', sm).group(1))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-map', '0:a', '-f', 'f32le', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.float32); clip = int((np.abs(a) >= 0.999).sum())
rep['audio'] = {'integrated_lufs': I, 'true_peak_dbtp': TP, 'lra_lu': LRA, 'samples_at_full_scale': clip, 'sample_peak_dbfs': round(float(20 * np.log10(np.abs(a).max())), 2),
                'pass': abs(I + 14) <= 1.0 and TP <= -1.0 and clip == 0}
json.dump(rep, open(R / 'checks' / 'video_checks.json', 'w'), indent=1)
print(json.dumps({k: v for k, v in rep.items() if k != 'contrast'}, indent=1))
for c in contrast: print(f"contrast {c['ratio']:>6}  {c['unit']:<26} fg {c['fg']} bg {c['bg']} at {c['t']}s")
