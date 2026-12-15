"""EP06 audio: original procedural BGM + smooth cinematic SFX (whoosh / sub drop / shimmer, no ticks)
+ Korean TTS with ducking. Output: public/audio/ep06_mix_raw.wav (then master with scripts/master.sh).
All music/SFX are synthesized here from scratch: no third-party samples."""
import json, os, wave, numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(f'{ROOT}/src/data/ep06.json'))
SR = 44100; BPM = 112; BEAT = 60 / BPM; BAR = 4 * BEAT
N = int(SR * (D['total'] + 0.3)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(6)


def place(sig, t0, g=1.0, pan=0.0):
    a = int(t0 * SR)
    if a >= N or a + len(sig) <= 0: return
    s = sig[max(0, -a):max(0, -a) + N - max(a, 0)]; a = max(a, 0)
    L[a:a + len(s)] += s * g * (1 - pan) / 1.4; R[a:a + len(s)] += s * g * (1 + pan) / 1.4


def lp(x, a):
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y


def lpv(x, a):  # vectorised one-pole via lfilter-free trick (scipy-free): exponential smoothing by cumsum blocks
    try:
        from scipy.signal import lfilter
        return lfilter([a], [1, a - 1], x)
    except ImportError:
        return lp(x, a)


def nf(m): return 440 * 2 ** ((m - 69) / 12)


def env(n, att, dec):
    t = np.arange(n) / SR
    return np.minimum(1, t / att) * np.exp(-t * dec)


def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * 0.9


def hat():
    n = int(0.05 * SR); x = rng.uniform(-1, 1, n)
    return (x - lpv(x, 0.3)) * np.exp(-np.arange(n) / SR * 80) * 0.18


def saw(f, n, det=0.0):
    t = np.arange(n) / SR
    return sum(2 * ((t * f * (1 + d)) % 1) - 1 for d in (-det, 0, det)) / 3


def pad(ms, dur, g=0.13):
    n = int(dur * SR); x = sum(saw(nf(m), n, 0.006) for m in ms) / len(ms)
    x = lpv(x, 0.04); t = np.arange(n) / SR
    return x * np.minimum(1, t / 0.5) * np.clip(np.minimum(1, (dur - t) / 0.4), 0, 1) * g


def bass(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * nf(m) * t) + 0.3 * lpv(saw(nf(m), n), 0.1)) * env(n, 0.005, 5) * 0.45


def pluck(m, dur=0.8, g=0.2):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * nf(m) * t) + 0.4 * np.sin(4 * np.pi * nf(m) * t)) * np.exp(-t * 5) * g


def whoosh(dur=0.5):
    n = int(dur * SR); t = np.arange(n) / SR; x = rng.uniform(-1, 1, n)
    sweep = lpv(x, 0.02) * 6 + (x - lpv(x, 0.15)) * 0.3
    return sweep * np.sin(np.pi * t / dur) ** 2 * 0.35


def subdrop(dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 30 + 70 * np.exp(-t * 4)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.5) * 0.7


def shimmer(base=84, g=1.0):
    out = np.zeros(int(1.6 * SR))
    for i, m in enumerate([base, base + 4, base + 7, base + 12, base + 16]):
        p = pluck(m, 1.2, 0.12); a = int(i * 0.045 * SR); out[a:a + len(p)] += p
    return out * g


def pulse():  # soft heartbeat-like sub pulse for the countdown (no clicks)
    n = int(0.45 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 55 * t) * np.minimum(1, t / 0.02) * np.exp(-t * 9) * 0.55


PROG = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])]  # Am F C G
level_col = {'easy': 0, 'normal': 2, 'hard': 4, 'expert': 5}
S = D['scenes']
end_scene = [s for s in S if s['kind'] == 'end'][0]
cd_windows = [tuple(s['countdown']) for s in S if s['kind'] == 'question']


def in_cd(t): return any(a <= t < b for a, b in cd_windows)


# ---- groove bed (drums thin out during countdowns so the pulse reads) ----
t0, bar = 0.0, 0
while t0 < end_scene['start'] - 0.01:
    root, ch = PROG[bar % 4]
    place(pad(ch, BAR), t0, 1.0)
    for b in range(4):
        tb = t0 + b * BEAT
        if tb >= end_scene['start']: break
        cd = in_cd(tb)
        place(kick(), tb, 0.35 if cd else 0.8)
        place(hat(), tb + BEAT / 2, 0.5 if cd else 1.0, 0.3)
        if not cd:
            place(bass(root, BEAT * 0.9), tb, 0.9)
            if b in (1, 3): place(pluck(ch[-1] + 12, 0.3, 0.08), tb + BEAT / 2, 1.0, -0.3)
    bar += 1; t0 += BAR

# ---- scene SFX ----
for s in S:
    st = s['start']
    if s['kind'] in ('question', 'outro'): place(whoosh(0.45), st - 0.2, 0.8)
    if s['kind'] == 'intro':
        place(subdrop(), 0.0, 0.9); place(shimmer(79, 0.8), 0.15)
    if s['kind'] == 'level':
        place(whoosh(0.6), st - 0.35, 0.9); place(subdrop(), st + 0.05, 0.9)
    if s['kind'] == 'question':
        a, b = s['countdown']
        for k in range(5): place(pulse(), a + k, 0.8 + 0.1 * k)
        place(whoosh(0.5), b - 0.45, 0.7)
        place(subdrop(1.0), b, 0.7); place(shimmer(84 + level_col[s['level']]), b + 0.02, 1.0)
    if s['kind'] == 'outro':
        for i in range(5): place(pluck(72 + i * 2, 0.6, 0.15), st + 1.0 + i * 0.35, 1.0)

# ---- magazine ending ----
e0 = end_scene['start']; ED = end_scene['end'] - e0
place(subdrop(), e0, 0.8); place(pad([69, 72, 76], ED, 0.15), e0, 1.0)
for b in range(int(ED / BEAT) - 1):
    tb = e0 + b * BEAT; place(kick(), tb, 0.6 if b % 2 == 0 else 0.35); place(hat(), tb + BEAT / 2, 0.8, 0.3)
    place(bass(45 if b % 2 == 0 else 52, BEAT), tb, 0.8)
for u in (0.7, 1.0, 1.4, 1.7):  # like, subscribe presses
    place(pluck(84, 0.25, 0.2), e0 + u, 1.0)
place(shimmer(91, 0.7), e0 + 2.1)  # bell
place(subdrop(0.8), e0 + 2.6, 0.6); place(shimmer(84), e0 + 2.65)  # badge
place(kick(), e0 + ED - 0.7, 0.9); place(subdrop(), e0 + ED - 0.7, 0.7)

bgm = np.stack([L, R], 1); bgm = np.tanh(bgm * 1.2) / np.tanh(1.2)
vo = np.zeros(N)
for l in D['lines']:
    with wave.open(f"{ROOT}/public/audio/narration/ep06/{l['key']}.wav") as w:
        x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    a = int(l['start'] * SR); vo[a:a + len(x)] += x[:max(0, N - a)]
e = np.convolve(np.abs(vo), np.ones(int(0.15 * SR)) / int(0.15 * SR), 'same')
e = np.clip(e / (e.max() * 0.25 + 1e-9), 0, 1)
bgm *= (1 - 0.6 * e)[:, None]
bgm *= 0.5 / np.abs(bgm).max(); vo *= 0.95 / np.abs(vo).max()
mix = bgm + vo[:, None] * 0.9; mix *= 0.95 / np.abs(mix).max()
with wave.open(f'{ROOT}/public/audio/ep06_mix_raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('mix ok', round(N / SR, 2))
