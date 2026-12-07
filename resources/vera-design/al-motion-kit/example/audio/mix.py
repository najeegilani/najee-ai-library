# Mix: generated music bed (ducked) + 3 ink strokes placed on the line draws from timeline.json, then
# normalise to -14 LUFS integrated with a true-peak ceiling. Output: mix.wav, exactly 20.000 s at 48 kHz stereo.
import json, subprocess, numpy as np, re
SR = 48000; T = json.load(open('../timeline.json')); N = int(T['duration'] * SR)
def load(f, ch=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()
music = load('music.mp3')[:N]
tail = int(0.35 * SR); music[-tail:] *= np.linspace(1, 0, tail)[:, None] ** 2          # soft 0.35 s tail into the last frame
cues = [('ink-long.mp3', T['sfx']['ink_long'], 0.059, 1.45), ('ink-short.mp3', T['sfx']['ink_short_1'], 0.037, 0.4),
        ('ink-short.mp3', T['sfx']['ink_short_2'], 0.037, 0.5)]
rms = lambda x: float(np.sqrt(np.mean(x ** 2)) + 1e-12)
duck = np.ones(N); DUCK = 10 ** (-7 / 20)
for _, t0, _, d in cues:                                                                  # -7 dB duck, 120 ms in, 350 ms out
    a, b = int((t0 - 0.12) * SR), int((t0 + d) * SR); r = int(0.35 * SR)
    env = np.ones(N); env[a:b] = DUCK
    env[max(0, a - int(0.12 * SR)):a] = np.linspace(1, DUCK, a - max(0, a - int(0.12 * SR)))
    env[b:b + r] = np.linspace(DUCK, 1, len(env[b:b + r])); duck = np.minimum(duck, env)
mix = music * duck[:, None]
for f, t0, lead, d in cues:
    s = load(f); i = int((t0 - lead) * SR)
    bed = mix[i:i + len(s)]; g = 2.2 * rms(bed) / rms(s[: int(d * SR)])                    # stroke sits about 7 dB over the ducked bed
    mix[i:i + len(s)] += s[: len(bed)] * g; print(f, 'at', t0, 'gain dB', round(20 * np.log10(g), 1))
def write(x, f): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', f], input=x.astype(np.float32).tobytes())
def lufs(f):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = o[o.rfind('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+)', s).group(1))
write(mix, 'pre.wav'); I, P = lufs('pre.wav'); print('pre', I, P)
mix *= 10 ** ((-14.0 - I) / 20); write(mix, 'gained.wav')
# true-peak safe limiter: 4x oversampled, ceiling -2.0 dBFS, then back to 48 kHz
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'gained.wav', '-af',
    f'aresample=192000,alimiter=limit={10**(-2.0/20):.4f}:attack=1:release=60:level=false,aresample=48000,atrim=end_sample={N}',
    '-c:a', 'pcm_s24le', 'mix.wav'])
print('mix', lufs('mix.wav'))
