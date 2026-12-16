# Original calm West-African flavoured groove (kalimba, balafon, congas, shaker). Copyright-free.
# Usage: python3 music2.py out.wav seconds variant
import sys, wave, numpy as np
SR = 44100
out, dur, variant = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 0
rng = np.random.default_rng(7 + variant)
bpm = [92, 96, 88, 94, 90][variant % 5]
beat = 60 / bpm
n = int(SR * dur)
mix = np.zeros(n)
def midi(m): return 440 * 2 ** ((m - 69) / 12)

# major pentatonic keys
keys = [62, 60, 65, 67, 64]  # D, C, F, G, E
root = keys[variant % 5]
penta = [0, 2, 4, 7, 9, 12, 14, 16]
# gentle highlife-like progression I - IV - I - V (in semitones from root)
prog = [0, 5, 0, 7]

def add(start, length, freq, amp, kind):
    s = int(start * SR); e = min(n, s + int(length * SR))
    if s >= n or e <= s: return
    t = np.arange(e - s) / SR
    if kind == 'kalimba':  # bell-like tine: inharmonic partials, quick decay
        w = np.sin(2*np.pi*freq*t) + 0.4*np.sin(2*np.pi*freq*5.4*t)*np.exp(-t*30) + 0.2*np.sin(2*np.pi*freq*2*t)
        env = np.minimum(1, t/0.003) * np.exp(-t*4.5)
    elif kind == 'balafon':  # wooden mallet
        w = np.sin(2*np.pi*freq*t) + 0.5*np.sin(2*np.pi*freq*4*t)*np.exp(-t*40) + 0.15*np.sin(2*np.pi*freq*10*t)*np.exp(-t*80)
        env = np.minimum(1, t/0.002) * np.exp(-t*9)
    elif kind == 'pad':
        w = np.sin(2*np.pi*freq*t) + 0.5*np.sin(2*np.pi*freq*1.004*t) + 0.25*np.sin(2*np.pi*freq*2*t)
        env = np.minimum(1, t/0.6) * np.minimum(1, (length - t)/0.6)
    elif kind == 'bass':
        w = np.sin(2*np.pi*freq*t) + 0.15*np.sin(2*np.pi*2*freq*t)
        env = np.minimum(1, t/0.02) * np.exp(-t*2.2)
    elif kind == 'conga_lo' or kind == 'conga_hi':
        f0 = 140 if kind == 'conga_lo' else 220
        f = f0 * (1 + 0.6*np.exp(-t*40))
        w = np.sin(2*np.pi*np.cumsum(f)/SR) + 0.3*rng.standard_normal(len(t))*np.exp(-t*80)
        env = np.exp(-t*14)
    elif kind == 'shaker':
        w = rng.standard_normal(len(t)); w = np.diff(np.concatenate([[0], w]))
        env = np.minimum(1, t/0.01) * np.exp(-t*35)
    mix[s:e] += amp * w * env

bar = 4 * beat
nbars = int(np.ceil(dur / bar)) + 1
# kalimba melodic cells (indices into pentatonic), played on 8ths with some rests (-1)
cells = [[0, 2, 4, 2, 5, -1, 4, 2], [1, 3, 4, -1, 3, 2, 0, -1], [2, 4, 5, 4, 6, -1, 5, 4], [4, -1, 3, 2, 1, 2, -1, 0]]
for b in range(nbars):
    t0 = b * bar
    ch = root + prog[b % 4]
    for m in (ch - 12, ch - 5, ch - 8 if prog[b % 4] else ch - 8):
        add(t0, bar + 0.3, midi(m), 0.035, 'pad')
    # soft bass: root on 1, fifth on the "and" of 2
    add(t0, beat*1.5, midi(ch - 24), 0.25, 'bass')
    add(t0 + beat*1.5, beat, midi(ch - 17), 0.16, 'bass')
    add(t0 + beat*3, beat, midi(ch - 24), 0.18, 'bass')
    # kalimba melody (starts after first bar for a gentle intro)
    if b >= 1:
        cell = cells[(b + variant) % 4]
        for i, k in enumerate(cell):
            if k < 0: continue
            sw = 0.03 if i % 2 else 0  # slight swing
            add(t0 + i*beat/2 + sw, beat, midi(root + 12 + penta[k]), 0.12, 'kalimba')
    # balafon answer on beats 3-4 every other bar
    if b % 2 == 1:
        for j, k in enumerate([4, 3, 2]):
            add(t0 + beat*2.5 + j*beat/3, beat/2, midi(root + penta[k]), 0.08, 'balafon')
    # congas: tumbao-like pattern
    for pos, kind, a in [(0, 'conga_lo', 0.12), (1.5, 'conga_hi', 0.09), (2, 'conga_hi', 0.07), (2.75, 'conga_lo', 0.1), (3.5, 'conga_hi', 0.08)]:
        add(t0 + pos*beat, 0.3, 0, a, kind)
    # shaker in triplets (12/8 feel)
    for k in range(12):
        add(t0 + k*beat/3, 0.08, 0, 0.025 if k % 3 else 0.04, 'shaker')

mix[:int(0.8*SR)] *= np.linspace(0, 1, int(0.8*SR))
fade = int(1.5*SR); mix[-fade:] *= np.linspace(1, 0, fade)
mix = np.tanh(mix * 1.1); mix = mix / np.max(np.abs(mix)) * 0.8
# light stereo: delay right channel a hair
r = np.concatenate([np.zeros(300), mix[:-300]])
pcm = (np.stack([mix, 0.9*mix + 0.1*r], axis=1) * 32767).astype(np.int16)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', bpm)
