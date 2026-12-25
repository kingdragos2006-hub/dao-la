# Dựng mọi tiếng trong mon.py, nén mp3, đóng thành tieng/<gói>.js và ghi bảng TEP vào src/tiengthu.js, danh sách tệp gốc vào nguon.tsv.
# Chạy: python3 dong.py [chất lượng mp3, 5]. Cần numpy, scipy, ffmpeg và kho tiếng gốc (xem README.md)
import sys, os, subprocess, base64, hashlib, re, json, concurrent.futures as cf
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D); import numpy as np, mon; from xuong import *
Q = sys.argv[1] if len(sys.argv) > 1 else '5'; T = os.path.join(D, '..', 'tieng'); os.makedirs(T, exist_ok=True)
# mốc chạm: tiếng lấy đà thì mốc ở cuối (đà hết là trúng), tiếng vút thì mốc ở lúc vút mạnh nhất, còn lại là lúc đủ to
def moc(k, y):
    e = np.sqrt(np.convolve(y * y, np.ones(480) / 480, 'same')); m = e.max()
    if k.startswith('tu_'): return len(y) / SR * 1000 - 70
    if k.startswith('vut'): return int(np.argmax(e >= m * .8)) / SR * 1000
    if k.startswith(('trung_', 'cuoi_', 'dam')): return min(130, max(0, int(np.argmax(e >= m * .5)) / SR * 1000 - 12))
    return 0
def lam(k):
    g, f, L, o = mon.M[k]; b = f(); y = xong(b, L, **o); a = np.abs(y); dau = int(np.argmax(a >= a.max() * .06)) / SR * 1000
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-q:a', Q, '-map_metadata', '-1', '-id3v2_version', '0', '-f', 'mp3', '-'], input=y.astype(np.float32).tobytes(), capture_output=True); assert p.returncode == 0, p.stderr
    return k, g, round(dau, 1), round(moc(k, y)), base64.b64encode(p.stdout).decode(), sorted(b.goc)
if __name__ == '__main__':
    with cf.ProcessPoolExecutor(4) as ex: R = list(ex.map(lam, mon.M))
    G = {}; [G.setdefault(r[1], []).append(r) for r in R]; tep = {}; tong = 0
    for g, l in G.items():
        th = '{' + ','.join(f"{k}:[{d:g},{m},'{s}']" for k, _, d, m, s, _ in l) + '}'; ma = hashlib.sha256(th.encode()).hexdigest()[:8]; s = f"TiengThu.them('{g}','{ma}',{th});\n"; open(f'{T}/{g}.js', 'w', newline='\n').write(s); tep[g] = [len(s), ma, ' '.join(r[0] for r in l)]; tong += len(s); print(g, len(l), 'tiếng', round(len(s) / 1024), 'KB')
    print('tổng', round(tong / 1024), 'KB'); f = os.path.join(D, '..', 'src', 'tiengthu.js'); t = open(f, encoding='utf8').read(); t, n = re.subn(r'^  TEP: \{.*\},$', lambda _: '  TEP: ' + json.dumps(tep, separators=(',', ':'), ensure_ascii=False) + ',', t, flags=re.M); assert n == 1; open(f, 'w', encoding='utf8', newline='\n').write(t)
    json.dump({r[0]: r[5] for r in R}, open(os.path.join(D, 'goc.json'), 'w'), ensure_ascii=False, indent=0)
