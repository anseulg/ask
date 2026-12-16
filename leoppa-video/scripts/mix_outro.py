"""LeoPpa Christmas outro audio: original synthesized music + SFX + TTS voice-over.

Everything here is generated from code (no samples, no existing recordings), so the music and
sound effects are original works owned by the channel. Melody and arrangement are original.

Output:
  public/audio/outro_mix_raw.wav       music + SFX + VO (then mastered by scripts/master.sh)
  public/audio/outro_mix_novo_raw.wav  same mix without VO (for swapping in a real recording)
Run:  python3 scripts/mix_outro.py && scripts/master.sh public/audio/outro_mix_raw.wav public/audio/outro_mix.wav
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
DUR = 20.0
N = int(SR * DUR)
BPM = 120
BEAT = 60 / BPM
T0 = 1.0          # groove downbeat (logo reveal)
VO_AT = 3.0       # voice-over start (slogan reveal)
rng = np.random.default_rng(2026)


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def buf():
    return np.zeros((N, 2))


def add(dst, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    l = np.cos((pan + 1) * np.pi / 4)
    r = np.sin((pan + 1) * np.pi / 4)
    dst[i:i + len(sig), 0] += sig * gain * l
    dst[i:i + len(sig), 1] += sig * gain * r


def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d)
    return e


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, btype='high', fs=SR, output='sos'), x)


# ---------------- instruments ----------------
def bell(m, dur=1.2, bright=1.0):
    """Glockenspiel-like bell: inharmonic partials with individual decays."""
    n = int(SR * (dur + 1.5))
    t = np.arange(n) / SR
    f = mtof(m)
    out = np.zeros(n)
    for ratio, amp, dec in [(1, 1.0, 1.1), (2.76, 0.45 * bright, 0.45), (5.40, 0.22 * bright, 0.22), (8.93, 0.10 * bright, 0.12)]:
        out += amp * np.sin(2 * np.pi * f * ratio * t) * np.exp(-t / (dec * dur))
    out *= np.minimum(1, t / 0.002)
    return out * 0.5


def pluck(m, dur=0.22):
    """Soft pluck (Karplus-Strong) for off-beat chord stabs."""
    n = int(SR * (dur + 0.25))
    p = int(SR / mtof(m))
    line = rng.uniform(-1, 1, p)
    out = np.zeros(n)
    for i in range(n):
        out[i] = line[i % p]
        line[i % p] = 0.5 * (line[i % p] + line[(i + 1) % p]) * 0.996
    out = lp(out, 3500)
    return out * env(n, 0.003, dur * 0.8)


def bass(m, dur=0.45):
    n = int(SR * (dur + 0.1))
    t = np.arange(n) / SR
    f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return s * env(n, 0.006, dur * 0.7) * 0.8


def pad(chord, dur):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in chord:
        for det in (-0.08, 0.08):
            ph = 2 * np.pi * mtof(m + det) * t
            s += np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    s = lp(s, 1800)
    a = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.5)
    return s * a / (len(chord) * 2) * 0.6


def kick():
    n = int(SR * 0.35)
    t = np.arange(n) / SR
    f = 50 + 90 * np.exp(-t / 0.04)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.12) * np.minimum(1, t / 0.002)


def clap():
    n = int(SR * 0.25)
    t = np.arange(n) / SR
    nz = bp(rng.uniform(-1, 1, n), 900, 4200)
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05) * 0.4
    return (nz * np.exp(-t / 0.07) + body) * np.minimum(1, t / 0.004)


def sleigh(accent=1.0):
    """Sleigh-bell shake: cluster of tiny bright jingles, soft attack (no hard ticks)."""
    n = int(SR * 0.16)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for _ in range(7):
        f = rng.uniform(5200, 9800)
        off = rng.uniform(0, 0.035)
        tt = np.clip(t - off, 0, None)
        s += np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.035) * (t > off)
    s += bp(rng.uniform(-1, 1, n), 6000, 12000) * np.exp(-t / 0.04) * 0.6
    return s * np.minimum(1, t / 0.006) * accent * 0.12


def reverb(x, sec=2.2, mix=0.25):
    n = int(SR * sec)
    t = np.arange(n) / SR
    out = np.zeros_like(x)
    for ch in range(2):
        ir = rng.normal(0, 1, n) * np.exp(-t / (sec / 5))
        ir = lp(ir, 6000)
        ir /= np.sqrt(np.sum(ir ** 2))
        out[:, ch] = fftconvolve(x[:, ch], ir)[: len(x)]
    return x * (1 - mix) + out * mix * 1.6


# ---------------- music ----------------
CH = {'D': [62, 66, 69], 'Bm': [59, 62, 66], 'G': [55, 59, 62], 'A': [57, 61, 64]}
ROOT = {'D': 38, 'Bm': 35, 'G': 43, 'A': 45}
PROG = ['D', 'Bm', 'G', 'A', 'D', 'Bm', 'G', 'A']
MEL = [  # (beat, midi, beats) per bar, original melody
    [(0, 81, .5), (.5, 78, .5), (1, 81, .5), (1.5, 86, .5), (2, 85, 1), (3, 81, 1)],
    [(0, 83, .5), (.5, 78, .5), (1, 83, .5), (1.5, 86, .5), (2, 88, 1.5), (3.5, 86, .5)],
    [(0, 86, .5), (.5, 83, .5), (1, 79, .5), (1.5, 83, .5), (2, 86, 1), (3, 88, .5), (3.5, 86, .5)],
    [(0, 85, 1), (1, 81, .5), (1.5, 85, .5), (2, 88, 2)],
    [(0, 81, .5), (.5, 78, .5), (1, 81, .5), (1.5, 86, .5), (2, 85, 1), (3, 81, 1)],
    [(0, 83, .5), (.5, 78, .5), (1, 83, .5), (1.5, 86, .5), (2, 88, 1.5), (3.5, 86, .5)],
    [(0, 86, .5), (.5, 88, .5), (1, 90, .5), (1.5, 88, .5), (2, 86, 1), (3, 83, 1)],
    [(0, 85, .5), (.5, 88, .5), (1, 85, .5), (1.5, 81, .5), (2, 88, 1), (3, 85, 1)],
]
BAR = 4 * BEAT

mel, harm, low, drums = buf(), buf(), buf(), buf()

# intro pad under the light sweep, then pads per bar
add(harm, pad(CH['D'], T0 + 0.3), 0.0, 0.5)
for b, c in enumerate(PROG):
    t = T0 + b * BAR
    add(harm, pad(CH[c], BAR + 0.3), t, 0.55)
    for beat in range(4):
        tb = t + beat * BEAT
        # bass on 1 and 3, octave bounce on the "and" of 2 and 4
        if beat in (0, 2):
            add(low, bass(ROOT[c]), tb, 0.9)
        else:
            add(low, bass(ROOT[c] + 12, 0.2), tb + BEAT / 2, 0.45)
        # off-beat pluck chords
        for k, m in enumerate(CH[c]):
            add(harm, pluck(m + 12), tb + BEAT / 2 + k * 0.004, 0.32, pan=(k - 1) * 0.35)
        # drums
        if beat in (0, 2):
            add(drums, kick(), tb, 0.75)
        else:
            add(drums, clap(), tb, 0.30, pan=0.05)
        for e in range(2):
            add(drums, sleigh(1.0 if e == 0 else 0.6), tb + e * BEAT / 2, 1.0, pan=0.3)
    for beat, m, d in MEL[b]:
        add(mel, bell(m, d * BEAT + 0.3), t + beat * BEAT, 0.42, pan=-0.12)

# final bar: sustained D chord + rising sparkle arpeggio, ringing out to 20 s
tf = T0 + 8 * BAR  # 17.0 s
add(harm, pad(CH['D'] + [74], DUR - tf), tf, 0.6)
add(low, bass(38, 2.5), tf, 0.9)
add(drums, kick(), tf, 0.7)
for i, m in enumerate([86, 90, 93, 98]):
    add(mel, bell(m, 1.8, 0.8), tf + i * 0.09, 0.36, pan=-0.3 + i * 0.2)
add(mel, bell(86, 2.6), tf + 0.5, 0.40)

music = mel * 1.0 + harm * 0.9 + low * 0.8 + drums * 0.7
music = reverb(music, 2.0, 0.22)
# fade out tail
tt = np.arange(N) / SR
music *= np.clip((DUR - tt) / 2.2, 0, 1)[:, None] ** 1.2

# ---------------- SFX ----------------
sfx = buf()
# 0 s: light-sweep whoosh panned left -> right + shimmer
n = int(SR * 1.1)
t = np.arange(n) / SR
nz = rng.uniform(-1, 1, n)
# one-pole low-pass + high-pass with a cutoff gliding 300 Hz -> 6 kHz (a smooth "light" whoosh)
fc = 300 + 5700 * (t / t[-1]) ** 1.4
al = 1 - np.exp(-2 * np.pi * fc / SR)
sweep = np.zeros(n)
y = 0.0
for i in range(n):
    y += al[i] * (nz[i] - y)
    sweep[i] = y
sweep = hp(sweep, 150)
sweep *= np.sin(np.pi * np.clip(t / 1.0, 0, 1)) ** 2
pan = np.linspace(-0.8, 0.8, n)
sfx[:n, 0] += sweep * np.cos((pan + 1) * np.pi / 4) * 0.5
sfx[:n, 1] += sweep * np.sin((pan + 1) * np.pi / 4) * 0.5
for i in range(26):  # twinkles riding the sweep
    tw = bell(rng.choice([98, 100, 102, 105, 107, 110]), 0.25, 0.4)
    add(sfx, tw, 0.1 + i * 0.033 + rng.uniform(0, 0.02), 0.05, pan=-0.8 + i * 0.06)

# 1 s: branded sting (bell arpeggio + soft sub drop)
for i, m in enumerate([86, 90, 93, 98]):
    add(sfx, bell(m, 0.9, 0.9), 1.0 + i * 0.06, 0.30, pan=-0.2 + i * 0.13)
n = int(SR * 0.7)
t = np.arange(n) / SR
sub = np.sin(2 * np.pi * np.cumsum(40 + 45 * np.exp(-t / 0.15)) / SR) * np.exp(-t / 0.25) * np.minimum(1, t / 0.01)
add(sfx, sub, 1.0, 0.55)

# 2 s: soft reveal whoosh
n = int(SR * 0.7)
t = np.arange(n) / SR
w = bp(rng.uniform(-1, 1, n), 500, 3500) * np.sin(np.pi * t / 0.7) ** 2
add(sfx, w, 1.85, 0.22)

# 4 s: subscribe ding + 4.6 s bell (notification)
add(sfx, bell(93, 0.6, 0.7), 4.05, 0.22, pan=0.4)
add(sfx, bell(98, 0.5, 0.6), 4.62, 0.16, pan=0.45)
add(sfx, bell(102, 0.5, 0.6), 4.70, 0.12, pan=0.45)
sfx = reverb(sfx, 1.6, 0.18)

# ---------------- voice-over + ducking ----------------
sr_vo, vo = wavfile.read('public/audio/narration/outro_vo.wav')
assert sr_vo == SR
vo = vo.astype(np.float64) / 32768.0
vo /= np.max(np.abs(vo)) + 1e-9
vo_len = len(vo) / SR
voice = buf()
add(voice, vo, VO_AT, 0.95)

duck = np.ones(N)
a, b = VO_AT - 0.15, VO_AT + vo_len + 0.25
duck_db = -7.0
g = 10 ** (duck_db / 20)
ramp = 0.15
d = np.clip(np.minimum((tt - (a - ramp)) / ramp, ((b + ramp) - tt) / ramp), 0, 1)
duck = 1 - (1 - g) * d


def finish(with_vo):
    mix = music * 0.55 * duck[:, None] + sfx * 0.6
    if with_vo:
        mix = mix + voice * 0.85
    mix = hp(mix.T, 25).T
    mix /= np.max(np.abs(mix)) / 0.89
    return (mix * 32767).astype(np.int16)


wavfile.write('public/audio/outro_mix_raw.wav', SR, finish(True))
wavfile.write('public/audio/outro_mix_novo_raw.wav', SR, finish(False))
print(f'VO {VO_AT:.2f}s -> {VO_AT + vo_len:.2f}s ; music ends {DUR}s')
