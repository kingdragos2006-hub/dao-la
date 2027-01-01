# Dựng tiếng ra wav rồi đo: python3 dung.py <phần> <số phần> [tên...]
import sys, json, os, zlib, wave; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import numpy as np, warnings; warnings.filterwarnings('ignore')
import mon; from lop import MON, SR; import xuong as X; TAM = os.environ.get('TAM', '/tmp/canh')
ph, sp = int(sys.argv[1]), int(sys.argv[2]); loc = set(sys.argv[3:]); R = {}; RA = TAM + '/ra'; os.makedirs(RA, exist_ok=True)
for i, (t, (lam, n, L)) in enumerate(sorted(MON.items())):
    if i % sp != ph or loc and t not in loc: continue
    for v in range(n):
        try: y, moc, goc = lam(v)
        except Exception as e: print('HONG', t, v, repr(e)[:160]); continue
        y = np.nan_to_num(y); w = wave.open(f'{RA}/{t}.{v + 1}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
        Y = np.abs(np.fft.rfft(y)) ** 2; f = np.fft.rfftfreq(len(y), 1 / SR); s = Y.sum() + 1e-12; e = np.abs(y); R[f'{t}.{v + 1}'] = dict(d=round(len(y) / SR, 2), moc=round(moc, 3), dinh=round(float(np.argmax(e)) / SR, 3), pk=round(float(e.max()), 2), to=round(float(X.to(y)), 1), L=L, b=[int(100 * Y[(f >= a) & (f < b)].sum() / s) for a, b in ((0, 200), (200, 800), (800, 3000), (3000, 8000), (8000, 24000))], goc=sorted(x if x[0] != '/' else x for x in goc))
json.dump(R, open(f'{RA}/do_{ph}.json' if not loc else RA + '/do_x.json', 'w'), ensure_ascii=False)
