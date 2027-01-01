# Kho tiếng thu cho tiếng cảnh: tìm tệp theo tên ngắn, cắt từng cú trong một bản thu dài
import os, glob, fnmatch, functools, subprocess, numpy as np
SR = 48000; K = os.environ.get('KHO_CANH', '/kho'); FSL, VC, OG = K + '/free-sfx-library', K + '/VCSL', K + '/oga'  # ba kho chép về: github.com/Robj1925/free-sfx-library, github.com/sgossner/VCSL, và các bộ OpenGameArt CC0 (kho gương zuujis-cc0)
G = {'lv': FSL + '/sounds/lavender-cc0-sounds', 'sk': FSL + '/sounds/sfx-kit', 'kit': FSL + '/sounds/soundkit', 'pl': FSL + '/sounds/plopsnd', 'sc': FSL + '/sounds/sound-cc0', 're': FSL + '/sounds/redeclipse-ambience', 'bm': FSL + '/sounds/barty-motion-graphics', 'vc': VC, 'og': OG}
@functools.lru_cache(None)
def ds():
    o = {}
    for g, r in G.items():
        for p, _, fs in os.walk(r):
            if '/.git' in p or g == 'og' and ('/lavender-' in p or '/vcsl' in p or '/kenney' in p or '/rubberduck' in p or '/oga-cc0' in p or 'plinkfx' in p): continue
            for f in fs:
                b, e = os.path.splitext(f)
                if e.lower() in ('.wav', '.ogg', '.mp3', '.flac'): o.setdefault((g, b), os.path.join(p, f))
    return o
@functools.lru_cache(None)
def tim(mau):  # 'vc:gong_mf' hoặc 'lv:impactWood_heavy_*'
    g, t = mau.split(':', 1); l = sorted(v for (a, b), v in ds().items() if a == g and (b == t or fnmatch.fnmatchcase(b, t)))
    if not l: print('THIEU',mau); return []
    return l
@functools.lru_cache(200)
def doc(f):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True); y = np.frombuffer(p.stdout, np.float32).astype(np.float64); m = np.abs(y).max() if len(y) else 0; return y / m if m > 0 else y
@functools.lru_cache(None)
def cu(f, nguong=.18, nghi=.09):  # các cú trong tệp: [(đầu, đỉnh, hết, to)] tính bằng mẫu
    y = np.abs(doc(f)); h = 240; n = len(y) // h; e = y[:n * h].reshape(n, h).max(1) if n else np.array([0.]); r = []; i = 0; gi = int(nghi * SR / h)
    while i < n:
        if e[i] > nguong:
            a = i
            while a > 0 and e[a - 1] > .02 and i - a < 8: a -= 1
            j = i; p = i; lang = 0
            while j < n and lang < gi:
                if e[j] > e[p]: p = j
                lang = lang + 1 if e[j] < max(.03, e[p] * .15) else 0; j += 1
            r.append((a * h, p * h, min(n, j) * h, float(e[p]))); i = j
        else: i += 1
    return r
