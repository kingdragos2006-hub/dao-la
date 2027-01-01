# Bộ ghép lớp cho tiếng cảnh: C = cú chạm (đỉnh rơi đúng mốc), N = chất nền trải dài, S = tự tổng hợp
import zlib, numpy as np, os
from kho import *
import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); import xuong as X
from scipy.signal import butter, sosfilt
MON = {}  # tên -> hàm dựng (v) trả (y, moc, nguồn)
def hat(*a): return np.random.default_rng(zlib.crc32('|'.join(map(str, a)).encode()))
def C(mau, g=0, tu=0, k=None, d=None, **o): return ('C', mau, g, tu, k, d, o)
def N(mau, g=0, tu=0, o=None, d=None, **q): return ('N', mau, g, tu, o, d, q)
def S(f, g=0, tu=0, **o): return ('S', f, g, tu, None, None, o)
def _chon(mau, v):
    l = []
    for m in mau.split('|'): l += tim(m)
    if not l: raise KeyError(mau)
    return l[v % len(l)]
def _bien(y, o):
    r = o.get('r', 1); r2 = o.get('r2')
    if r2 is not None: n = int(len(y) / ((r + r2) / 2)); w = np.cumsum(np.linspace(r, r2, n)); y = np.interp(w[w < len(y) - 1], np.arange(len(y)), y)
    elif r != 1: n = int(len(y) / r); y = np.interp(np.arange(n) * r, np.arange(len(y)), y)
    return y
Q = ('hp', 'lp', 'vao', 'ra', 'tat', 'eq', 'gon', 'bien')
def mon(ten, d, L, *lop, M=0., n=3, hp=80, choi=-3, nen=1, vang=None, lech=.05, gon=0, nguon='', ra=None, moc=None, tram=0):
    """d: dài; L: độ to (dB cảm nhận); M: mốc chạm; n: mấy bản; lech: bản nào cũng lệch cao thấp chừng này"""
    def lam(v):
        b = X.Bai(d); goc = set(); R = hat(ten, v)
        for i, (loai, mau, g, tu, k, dd, o) in enumerate(lop):
            o = dict(o); q = {a: o[a] for a in Q if a in o}; g += R.uniform(-1.2, 1.2) if i else 0
            if loai == 'S':
                y = mau(R, v, **{a: b_ for a, b_ in o.items() if a not in Q and a != 'moc'}); goc.add('tự tổng hợp'); b.them(y, max(0, M + tu) if o.get('moc', 1) else tu, g, **q); continue
            f = _chon(mau, v + o.get('bu', 0)); y = doc(f); goc.add(f); o['r'] = o.get('r', 1) * (1 + R.uniform(-lech, lech))
            if 'r2' in o: o['r2'] *= o['r'] / max(1e-6, o['r']) 
            if loai == 'C':
                cs = cu(f); 
                if k is None and len(cs) > 1: to = max(c[3] for c in cs); hay = [c for c in cs if c[3] > to * .55]; c = hay[v // max(1, len(mau.split('|'))) % len(hay)]
                elif cs: c = cs[(k or 0) % len(cs)]
                else: c = (0, int(np.argmax(np.abs(y))), len(y), 1)
                a, p, h, _ = c; e = np.abs(y[a:p + 1]); s = a + int(np.argmax(e > e.max() * .5)) if len(e) else a; dai = int((dd or max(.12, (h - a) / SR + .25)) * o['r'] * SR); het = min(len(y), s + dai); dau = max(0, a - int(.004 * SR)) if s - a < .25 * SR else max(0, s - int(.05 * SR))
                z = _bien(y[dau:het], o); z = z / (np.abs(z).max() + 1e-9); off = (s - dau) / SR / o['r']; q.setdefault('ra', min(.12, len(z) / SR * .3)); t = M + tu - off
                if t < 0: z = z[int(-t * SR):]; t = 0
                b.them(z, t, g, **q)
            else:
                dai = int((dd or d) * max(o['r'], o.get('r2', 0)) * 1.02 * SR); du = max(0, len(y) - dai); s = int(mauO * SR) if (mauO := k) is not None else int(R.uniform(0, du)); z = _bien(y[s:s + dai], o); z = z / (np.abs(z).max() + 1e-9); q.setdefault('vao', .02); q.setdefault('ra', min(.25, len(z) / SR * .4)); b.them(z, tu, g, **q)
        if vang: b.vang(*vang)
        if tram: b.y = X.ke(b.y, 210, tram, 0)
        y = X.xong(b, L=L, hp=hp, choi=choi, nenK=nen, gon=gon, giuDau=1); 
        if ra: k = min(len(y), int(ra * SR)); y[-k:] *= np.linspace(1, 0, k) ** 1.5
        return y, (M if moc is None else moc), goc
    MON[ten] = (lam, n, L)
# ---- tự tổng hợp: chỉ dùng chỗ không có bản thu, hoặc thêm sức cho cú nặng ----
def tam(f=70, f1=38, d=.35, hoa=.35, tat=None):  # sức nặng: trầm trượt xuống, có hoạ âm cho loa nhỏ nghe được
    def g(R, v):
        n = int(d * SR); t = np.arange(n) / SR; fr = f1 + (f - f1) * np.exp(-t * 7 / d); p = 2 * np.pi * np.cumsum(fr) / SR; y = np.sin(p) + hoa * np.sin(2 * p) + hoa * .55 * np.sin(3 * p) + hoa * .25 * np.sin(4 * p); return y * np.exp(-t / (tat or d / 3.2)) * np.minimum(1, t / .003)
    return g
def on(d, f0, f1=None, q=1., kieu='bandpass', bien=None, rung=0, nr=9):  # tiếng ồn lọc trượt: hơi nước, gió
    def g(R, v):
        n = int(d * SR); x = R.normal(size=n); f1_ = f1 or f0; y = np.zeros(n); K = 12; b = n // K + 1
        for i in range(K + 1):
            f = f0 * (f1_ / f0) ** (i / K); w = np.interp(np.arange(n), [(i - 1) * b, i * b, (i + 1) * b], [0, 1, 0]); bd = [f / 2 ** (.5 / q), min(SR * .48, f * 2 ** (.5 / q))]
            y += w * sosfilt(butter(2, bd if kieu == 'bandpass' else f, kieu, fs=SR, output='sos'), x)
        t = np.arange(n) / SR
        if rung: y *= 1 + rung * np.sin(2 * np.pi * nr * t + R.uniform(0, 6))
        if bien: y *= np.interp(t, *zip(*bien))
        return y / (np.abs(y).max() + 1e-9)
    return g
def rac(n, d, lam, don=1.):  # rắc n cú nhỏ trong d giây; don > 1 thì dồn về đầu
    def g(R, v):
        y = np.zeros(int((d + .3) * SR))
        for i in range(n):
            z = lam(R) * R.uniform(.35, 1); t = int(d * SR * R.uniform(0, 1) ** don); z = z[:len(y) - t]; y[t:t + len(z)] += z
        return y
    return g
def tia(R):  # một tia lửa điện: xung rất ngắn, đuôi rè
    n = int(R.uniform(.004, .022) * SR); x = R.normal(size=n) * np.exp(-np.arange(n) / n * 4); x *= np.sign(np.sin(2 * np.pi * R.uniform(90, 420) * np.arange(n) / SR) + .3); return sosfilt(butter(2, [R.uniform(900, 2600), R.uniform(5000, 13000)], 'bandpass', fs=SR, output='sos'), x)
def dien(d, day=70, ho=100):  # hồ quang: chuỗi xung theo điện lưới 100 Hz, lúc dày lúc đứt
    def g(R, v):
        n = int(d * SR); y = np.zeros(n + 2000); t = 0.
        while t < d:
            if R.random() < .84: z = tia(R) * R.uniform(.3, 1); i = int(t * SR); z = z[:len(y) - i]; y[i:i + len(z)] += z
            t += (1 / ho if R.random() < .6 else R.uniform(.002, .03)) * R.uniform(.9, 1.1)
        return y[:n]
    return g
def giong(d, f, f1, F0, F1, kho=.1, rung=0, nr=6, bien=None):  # cuống họng: xung thanh môn qua ba cộng hưởng, trượt từ dáng miệng F0 sang F1
    def g(R, v):
        n = int(d * SR); t = np.arange(n) / SR; u = t / d; f_ = f * (f1 / f) ** u * (1 + rung * np.sin(2 * np.pi * nr * t)) * (1 + .012 * np.interp(t, np.arange(0, d + .05, .03), R.normal(size=len(np.arange(0, d + .05, .03))))); p = np.cumsum(f_) / SR % 1; x = np.where(p < .6, np.sin(np.pi * p / .6) ** 2, 0); x = np.diff(x, prepend=0) * 40 + kho * R.normal(size=n); y = np.zeros(n)
        for i in range(len(F0)):
            K = 8; b = n // K + 1; A = [1, .7, .35, .2][i]
            for k in range(K + 1): fc = F0[i] * (F1[i] / F0[i]) ** (k / K); w = np.interp(np.arange(n), [(k - 1) * b, k * b, (k + 1) * b], [0, 1, 0]); y += A * w * sosfilt(butter(1, [fc * .92, fc * 1.09], 'bandpass', fs=SR, output='sos'), x)
        y *= np.interp(t, *zip(*(bien or [(0, 0), (d * .15, 1), (d * .7, .9), (d, 0)]))); return y / (np.abs(y).max() + 1e-9)
    return g
