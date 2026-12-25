# Xưởng tiếng: ghép tiếng thu CC0 thành tiếng dùng trong game. mỗi lớp là một đoạn của một tệp thu, cắt, lọc, đổi cao thấp, rồi trộn
import numpy as np, subprocess, os, json, glob, functools
from scipy.signal import butter, sosfilt, resample, fftconvolve, sosfiltfilt
SR = 48000; R = os.path.join(os.environ.get('KHO_THU', '/home/claude/zuujis-cc0'), '')
_ds = None
def ds():
    global _ds
    if _ds is None: _ds = [f for f in glob.glob(R + '*/*/**/*', recursive=True) if f.lower().endswith(('.wav', '.ogg', '.mp3', '.flac'))]
    return _ds
DUNG = {}
@functools.lru_cache(None)
def tim(ten):
    goi, _, t = ten.partition(':'); l = [f for f in ds() if f[len(R):].split('/')[1] == goi and os.path.basename(f) == t]
    if not l: l = [f for f in ds() if f[len(R):].split('/')[1] == goi and os.path.basename(f).rsplit('.', 1)[0] == t]; l = [f for f in l if not f.endswith('.mp3')] or l
    if not l: raise KeyError(ten)
    return sorted(l)[0]
@functools.lru_cache(None)
def doc(ten):
    f = tim(ten); p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True); y = np.frombuffer(p.stdout, np.float32).astype(np.float64)
    m = np.abs(y).max(); return y / m if m > 0 else y
def loc(y, kieu, f, bac=2):
    f = min(f, SR * .49) if not isinstance(f, (list, tuple)) else [f[0], min(f[1], SR * .49)]; return sosfilt(butter(bac, f, kieu, fs=SR, output='sos'), y)
def chuong(y, f, db, q=1.):  # cân một dải (peaking)
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / 2 / q; c = np.cos(w); b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A]); return sosfilt(np.concatenate([b, a])[None] / a[0], y)
def ke(y, f, db, cao=1):  # kệ cao hoặc thấp
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / 2 * np.sqrt(2); c = np.cos(w); s = 1 if cao else -1; k = 2 * np.sqrt(A) * al
    b = A * np.array([(A + 1) + s * (A - 1) * c + k, -2 * s * ((A - 1) + s * (A + 1) * c), (A + 1) + s * (A - 1) * c - k]); a = np.array([(A + 1) - s * (A - 1) * c + k, 2 * s * ((A - 1) - s * (A + 1) * c), (A + 1) - s * (A - 1) * c - k]); return sosfilt(np.concatenate([b, a])[None] / a[0], y)
class Bai:  # một bản trộn dài d giây
    def __init__(s, d): s.y = np.zeros(int(d * SR) + SR // 10); s.goc = set()
    # ten: 'gói:tệp'. tu: đặt ở giây nào. o: bắt đầu từ giây nào trong tệp. d: lấy bao lâu. g: dB. r: nhanh chậm. hp, lp: cắt. vao, ra: mờ vào, mờ ra (giây). tat: hằng số tắt dần
    def lop(s, ten, tu=0, o=0, d=None, g=0, r=1, hp=None, lp=None, vao=.001, ra=.02, tat=None, dao=0, eq=(), gon=0, bien=None, r2=None):
        y = doc(ten); s.goc.add(ten); a = int(o * SR); y = y[a:a + int(d * r * SR)] if d else y[a:]
        if r2 is not None:  # cao thấp trượt từ r tới r2
            n = int(len(y) / ((r + r2) / 2)); v = np.cumsum(np.linspace(r, r2, n)); y = np.interp(v[v < len(y) - 1], np.arange(len(y)), y)
        elif r != 1: n = int(len(y) / r); y = np.interp(np.arange(n) * r, np.arange(len(y)), y)
        if dao: y = y[::-1].copy()
        m = np.abs(y).max(); y = y / m if m > 0 else y
        return s.them(y, tu, g, hp, lp, vao, ra, tat, eq, gon, bien)
    def them(s, y, tu=0, g=0, hp=None, lp=None, vao=.001, ra=.02, tat=None, eq=(), gon=0, bien=None):
        y = np.array(y, float)
        if hp: y = loc(y, 'highpass', hp)
        if lp: y = loc(y, 'lowpass', lp)
        for f, db, q in eq: y = chuong(y, f, db, q)
        n = len(y); t = np.arange(n) / SR
        if vao: k = min(n, int(vao * SR)); y[:k] *= np.linspace(0, 1, k) ** 1.5 if vao > .02 else np.linspace(0, 1, k)
        if tat: y *= np.exp(-t / tat)
        if bien: y *= np.interp(t, *zip(*bien))
        if ra: k = min(n, int(ra * SR)); y[n - k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
        if gon: y = np.tanh(y * (1 + gon)) / np.tanh(1 + gon)
        i = int(tu * SR); y = y[:max(0, len(s.y) - i)]; s.y[i:i + len(y)] += y * 10 ** (g / 20); return s
    # thân tổng hợp nhẹ để dày: sin trượt xuống
    def than(s, f, f1, d, tu=0, g=0, tat=None, vao=.002, hoa=.25):
        n = int(d * SR); t = np.arange(n) / SR; fr = f1 + (f - f1) * np.exp(-t * 6 / d); p = 2 * np.pi * np.cumsum(fr) / SR; y = np.sin(p) + hoa * np.sin(2 * p) + hoa * .5 * np.sin(3 * p); return s.them(y, tu, g, vao=vao, ra=.02, tat=tat or d / 3)
    def vang(s, d=.5, g=-14, lp=5000, hp=300, hat=3):  # tiếng vang phòng nhỏ
        r = np.random.default_rng(hat); n = int(d * SR); ir = r.normal(size=n) * np.exp(-np.arange(n) / SR / (d / 6.9)); ir = loc(loc(ir, 'lowpass', lp), 'highpass', hp); ir /= np.sqrt((ir ** 2).sum()); w = fftconvolve(s.y, ir)[:len(s.y)]; s.y += w * 10 ** (g / 20); return s
# loa điện thoại: mất hẳn dưới 350, vồng 1 tới 4 nghìn, hụt trên 10 nghìn
def loaDT(y): y = loc(loc(y, 'highpass', 420, 2), 'highpass', 250, 2); y = chuong(y, 2600, 4, .8); return loc(y, 'lowpass', 11000, 2)
def to(y, cua=.08):  # độ to cảm nhận: khúc to nhất, cân K, trung bình của nghe thẳng và nghe qua loa điện thoại
    def k(z):
        z = ke(loc(z, 'highpass', 60, 2), 1500, 4); n = int(cua * SR); e = np.convolve(z ** 2, np.ones(n) / n)[:len(z)]; return 10 * np.log10(np.sort(e)[-max(1, len(e) // 200):].mean() + 1e-12) - .69
    return .5 * k(y) + .5 * (k(loaDT(y)) + 5)
def nen(y, nguong=-16, ty=3, nhanh=.002, nha=.09):  # nén
    e = np.abs(y); a, b = np.exp(-1 / SR / nhanh), np.exp(-1 / SR / nha); v = np.empty_like(e); c = 0.
    for i, x in enumerate(e): c = (a if x > c else b) * c + (1 - (a if x > c else b)) * x; v[i] = c
    db = 20 * np.log10(v + 1e-6); return y * 10 ** (-np.maximum(0, db - nguong) * (1 - 1 / ty) / 20)
def chan(y, tran=.89):  # chặn đỉnh êm, nhìn trước 1,5 ms
    n = int(.0015 * SR); e = np.abs(y); from scipy.ndimage import maximum_filter1d, uniform_filter1d; g = np.minimum(1, tran / (maximum_filter1d(e, 2 * n + 1) + 1e-9)); return y * uniform_filter1d(g, n)
# hoàn thiện: cắt trầm thừa, bớt chói, nén nhẹ, chỉnh cho đủ to, chặn đỉnh, cắt đuôi im
def xong(b, L=-16, hp=80, choi=-3, nenK=1, sang=0, gon=.0, giuDau=0):
    y = b.y if isinstance(b, Bai) else np.array(b); y = loc(y, 'highpass', hp, 2); y = ke(y, 7500, choi)
    if sang: y = chuong(y, 2400, sang, .8)
    y /= np.abs(y).max() + 1e-9
    if nenK: y = nen(y)
    if gon: y = np.tanh(y * gon / np.abs(y).max()) 
    for _ in range(4): y = y * 10 ** ((L - to(y)) / 20); y = chan(y)
    a = np.abs(y); th = a.max() * .004; i = np.where(a > th)[0]; i0 = 0 if giuDau else max(0, i[0] - 24); y = y[i0:min(len(y), i[-1] + int(.01 * SR))].copy(); k = min(len(y) // 4, int(.03 * SR)); y[-k:] *= np.linspace(1, 0, k) ** 2; return y
