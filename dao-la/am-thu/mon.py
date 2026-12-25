from xuong import *
M = {}  # tên -> (gói, hàm dựng, độ to, tuỳ chọn)
def mon(ten, goi, L, **k):
    def f(g): M[ten] = (goi, g, L, k); return g
    return f
OGA = dict
R0 = np.random.default_rng
def rac(b, ten, n, t0, d, hat, g=0, tan=1, tr=(.8, 1.3), doan=(0, .1), dai=.09, **k):  # rải n mẩu của một tệp thu
    r = R0(hat); z = len(doc(ten)) / SR
    for i in range(n): u = (i + r.random() * .9) / n; b.lop(ten, tu=t0 + d * u ** tan, o=doan[0] + r.random() * max(0, min(doan[1], z - dai) - doan[0]), d=dai, g=g + r.random() * 7 - 7, r=tr[0] + r.random() * (tr[1] - tr[0]), ra=dai * .6, **k)
def tia(b, t0, d, hat, g=0, n=None, lp=9000):  # tia điện: mẩu tia lửa điện thu thật, lặp dồn dập không đều, nền rè 100 Hz
    r = R0(hat); t = t0
    while t < t0 + d: b.lop('electricity-sound-effects-0:spark.wav', tu=t, g=g - 9 * r.random(), r=.42 + r.random() * .55, lp=lp, ra=.02); t += .006 + r.random() ** 2 * .05
def re_dien(b, t0, d, g=0, f=100, hat=1, vao=.005, bien=None):  # tiếng rè của hồ quang: xung 100 Hz đánh vào nhiễu
    n = int(d * SR); t = np.arange(n) / SR; r = R0(hat); ph = f * t + .15 * np.sin(2 * np.pi * 7 * t); x = (1 - (ph % .5) * 2) ** 6; y = x * (r.normal(size=n) * .5 + np.sign(np.sin(2 * np.pi * ph * 4)) * .6); y = loc(loc(y, 'highpass', 500), 'lowpass', 6500); m = np.convolve(r.random(n // 900 + 2), [.5, .5], 'same'); y *= .35 + .9 * np.interp(np.arange(n) / 900, np.arange(len(m)), m) ** 2; return b.them(y / np.abs(y).max(), t0, g, vao=vao, ra=.04, bien=bien)

LUA = 'ogazuhl-sound-effects:torchBurning.ogg'; NO = '25-cc0-bang-firework-sfx:'; NUOC = '40-cc0-water-splash-slime-sfx:'; VO = '75-cc0-breaking-falling-hit-sfx:'; DAM = '37-hitspunches:'; VUT = 'swish-bamboo-stick-weapon-swhoshes:'; LA = '20-rustles-dry-leaves:'; GO = '35-wooden-crackshitsdestructions:'; RPG = '80-cc0-rpg-sfx:'; S1 = '100-cc0-sfx:'; S2 = '100-cc0-sfx-2:'; KR = '50-rpg-sound-effects:'; BAI = '54-casino-sound-effects-cards-dice-chips:'; MW = '100-cc0-metal-and-wood-sfx:'; OW = 'sound-effects-pack:'
# ---------- LỬA: phừng, nổ, lách tách ----------
PHUNG = 'fireball-1:105016__julien-matthey__jm-fx-fireball-01.wav'; FLARE = 'flare-ignition:ignition.flac'
@mon('tu_lua', 'lua', -21, giuDau=1)
def _():
    b = Bai(.72); b.lop(LUA, o=10.4, d=.64, g=0, r=.9, hp=350, vao=.34, ra=.06); b.lop(PHUNG, o=0, d=.62, g=-3, hp=140, lp=5200, vao=.12, ra=.06); b.lop('catching-fire:flame_0.ogg', tu=.2, g=-7, r=1.5, hp=150, ra=.1); return b
def lua1(no, o, r, g=0, d=.68, fl=0):
    b = Bai(d + .1); b.lop(NO + no, g=g, r=r, hp=100, tat=.25); b.lop(LUA, o=o, d=d, g=-3, hp=500, tat=.3); b.lop(PHUNG, o=.34, d=.6, g=-5, r=1.1, hp=120, vao=.004, tat=.3); b.than(200, 80, .14, g=-8)
    if fl: b.lop(FLARE, o=.36, d=.6, g=-1, tat=.28)
    return b
mon('trung_lua1', 'lua', -16.5)(lambda: lua1('fw_04.ogg', 5.2, 1)); mon('trung_lua2', 'lua', -16.5)(lambda: lua1('fw_03.ogg', 5.2, 1.05)); mon('trung_lua3', 'lua', -16.5)(lambda: lua1('fw_04.ogg', 8.2, 1.22, 0))
def lua2(no, o, d=1.5, fl=0):
    b = Bai(d + .15); b.lop(NO + no, g=0, r=.8, hp=70, tat=.7); b.lop(NO + 'cannon_02.ogg', g=-4, r=.75, hp=60, tat=.3); b.lop(LUA, tu=.02, o=o, d=d, g=-4, hp=500, tat=.55); b.lop(PHUNG, o=.34, d=.8, g=-5, r=.85, hp=110, vao=.004, tat=.4); b.than(170, 52, .35, g=-5)
    if fl: b.lop(FLARE, tu=.04, o=.33, d=.8, g=-3, r=.85, tat=.45)
    return b.vang(.5, -18)
mon('trung_lua_to1', 'lua', -13)(lambda: lua2('fw_04.ogg', 10.6)); mon('trung_lua_to2', 'lua', -13)(lambda: lua2('fw_03.ogg', 5.2, 1.5, 1))
@mon('cuoi_lua', 'lua', -11.5)
def _():
    b = lua2('fw_04.ogg', 9.8, 2.2, 1); b.lop(NO + 'fw_03.ogg', tu=.17, g=-2, r=.7, hp=70, tat=.5); b.lop(NO + 'fw_04.ogg', tu=.36, g=-4, r=.62, hp=60, tat=.8); b.lop(LUA, tu=.25, o=4, d=1.9, g=-3, hp=450, tat=.8); b.than(120, 42, .6, g=-3); return b.vang(1, -15)
@mon('dot', 'tran', -20)
def _():
    b = Bai(.8); b.lop('30-cc0-sfx-loops:rain.ogg', o=.3, d=.75, g=0, hp=500, lp=10000, vao=.015, tat=.35); b.lop(LUA, o=10.6, d=.7, g=-5, hp=500, tat=.3); b.lop('catching-fire:flame_0.ogg', g=-7, r=1.9, hp=180, tat=.12); return b
# ---------- NƯỚC: ào, bắn, nhỏ giọt ----------
@mon('tu_nuoc', 'nuoc', -21, giuDau=1)
def _():
    b = Bai(.75); b.lop(NUOC + 'loop_bubbles_02.ogg', o=.4, d=.6, r=1, r2=1.8, g=0, vao=.12, ra=.08); b.lop('water-waves:wave_03_cc0-11505__transitking__wavesound.flac', o=.45, d=.56, g=-3, hp=300, vao=.35, ra=.06); return b
def nuoc1(f, r, hat, d=.6):
    b = Bai(d + .15); b.lop(NUOC + f, g=0, r=r, hp=160, tat=.28); b.lop('action-sounds:Drop In Water.wav', o=.15, d=.5, g=-1, r=1.5, hp=130, tat=.16); b.lop(S1 + 'splash_01.ogg', g=-3, r=.8, tu=.01, tat=.2); rac(b, NUOC + 'bubble_01.ogg', 4, .16, .35, hat, g=-5, doan=(0, .3), dai=.08, tr=(1.1, 1.9)); b.than(300, 120, .12, g=-7); return b
mon('trung_nuoc1', 'nuoc', -16.5)(lambda: nuoc1('splash_05.ogg', .85, 1)); mon('trung_nuoc2', 'nuoc', -16.5)(lambda: nuoc1('splash_11.ogg', 1, 2)); mon('trung_nuoc3', 'nuoc', -16.5)(lambda: nuoc1('splash_02.ogg', .8, 3))
def nuoc2(r, o, hat, d=1.35):
    b = Bai(d + .15); b.lop('ocean-splash:cannon_miss_0.ogg', g=1, r=r, hp=90, tat=.55); b.lop('action-sounds:Drop In Water.wav', o=.16, d=.8, g=0, r=.95, hp=80, tat=.25); b.lop('water-waves:wave_04_cc0-11505__transitking__wavesound.flac', tu=.05, o=.3, d=1.1, g=-3, hp=200, vao=.03, tat=.5); b.lop(NUOC + 'splash_07.ogg', tu=.28, g=-7, tat=.5); rac(b, NUOC + 'bubble_01.ogg', 7, .4, .8, hat, g=-7, doan=(0, .3), dai=.09, tr=(.9, 1.8)); b.than(190, 60, .3, g=-5); return b.vang(.6, -16)
mon('trung_nuoc_to1', 'nuoc', -13)(lambda: nuoc2(.92, 0, 1)); mon('trung_nuoc_to2', 'nuoc', -13)(lambda: nuoc2(1.08, .1, 5))
@mon('cuoi_nuoc', 'nuoc', -11.5)
def _():
    b = nuoc2(.78, 0, 8, 2.1); b.lop('ocean-splash:cannon_miss_0.ogg', tu=.2, g=-2, r=.68, hp=70, tat=.7); b.lop('water-waves:wave_02_cc0-11505__transitking__wavesound.flac', tu=.05, o=.4, d=2, g=0, hp=120, tat=.9); b.lop('waterflow-sound:waterflow.mp3', tu=.3, o=1, d=1.6, g=-9, hp=600, lp=7000, vao=.2, tat=.6); b.than(110, 45, .6, g=-4); return b.vang(1, -14)
@mon('uot', 'tran', -21)
def _(): b = Bai(.6); [b.lop(NUOC + f, tu=t, g=g, r=r) for f, t, g, r in (('bubble_02.ogg', 0, 0, 1.5), ('splash_10.ogg', .12, -4, 1.3), ('bubble_02.ogg', .25, -2, 1.9))]; b.lop(NUOC + 'splash_12.ogg', g=-7, tat=.15); return b
# ---------- ĐIỆN: tách, xè xè, sấm ----------
SN = 'electricity-game-sound-pack:snaploop.wav'; SET = 'misc-sfx-pack:LightningStrike.ogg'; SAM = S2 + 'sfx100v2_thunder_01.ogg'; TIA = 'misc-sfx-pack:ElectricSpark.ogg'
def phut(d, hat, mat=220, f=(1500, 7000)):  # phóng điện: xung ngẫu nhiên dày, to nhỏ chênh nhau
    r = R0(hat); n = int(d * SR); x = np.zeros(n + 200); t = 0
    while t < n: x[int(t)] += (r.random() ** -.45 - .9) * (1 if r.random() < .5 else -1); t += r.exponential(SR / mat)
    return loc(loc(np.clip(x, -6, 6)[:n], 'highpass', f[0]), 'lowpass', f[1])
@mon('tu_dien', 'dien', -21, giuDau=1)
def _(): b = Bai(.66); b.lop(SN, o=2.4, d=.6, r=.8, r2=1.25, g=0, hp=300, vao=.35, ra=.03); b.them(phut(.6, 8, 160), 0, -5, bien=[(0, .1), (.6, 1)]); return b
def dien1(o, hat, d=.58):
    b = Bai(d + .1); b.lop(SET, g=-1, r=1.35, hp=220, tat=.045, d=.3, gon=1); b.lop(TIA, o=.84, d=.3, g=-4, r=1.3, hp=500, tat=.05); b.lop(SN, tu=.008, o=o, d=d, g=1, hp=180, tat=.45, ra=.16); b.them(phut(d, hat, 240), 0, -11, tat=.1); return b
mon('trung_dien1', 'dien', -16.5)(lambda: dien1(3.6, 3)); mon('trung_dien2', 'dien', -16.5)(lambda: dien1(2.4, 11)); mon('trung_dien3', 'dien', -16.5)(lambda: dien1(3.72, 23, .5))
def dien2(hat, r, d=1.6):
    b = Bai(d + .2); b.lop(SAM, o=.24, d=1.7, g=3, r=r, hp=70, eq=((400, 4, .8),)); b.lop(SET, g=-3, r=1, hp=220, tat=.1, gon=1); b.them(phut(.5, hat, 260), 0, -7, tat=.12); b.lop(SN, tu=.03, o=3.6 if hat % 2 else 2.4, d=.5, g=-5, hp=400, tat=.2); b.than(140, 48, .35, g=-5); return b
mon('trung_dien_to1', 'dien', -13)(lambda: dien2(31, 1.1)); mon('trung_dien_to2', 'dien', -13)(lambda: dien2(46, 1.3))
@mon('cuoi_dien', 'dien', -11.5)
def _():
    b = dien2(71, .95, 2.4); b.lop(SET, tu=.16, g=-3, r=.8, hp=90, tat=.3); b.lop(SAM, tu=.3, o=.2, d=2, g=1, r=.8, hp=55, eq=((300, 4, .8),)); b.lop(SN, tu=.17, o=1.2, d=.5, g=-5, hp=400, tat=.2); b.than(95, 40, .7, g=-3); return b.vang(1.2, -14)
@mon('te', 'tran', -20)
def _(): b = Bai(.55); b.lop(SN, o=1.2, d=.17, g=0, hp=200, ra=.02); b.lop(SN, tu=.21, o=1.3, d=.28, g=0, r=1.06, hp=200, ra=.05); b.them(phut(.45, 5, 90), 0, -9); return b
# ---------- ĐẤT: nện trầm, đá vỡ, đá lăn ----------
@mon('tu_dat', 'dat', -21, giuDau=1)
def _(): b = Bai(.75); b.lop('moving-boulder:move_boulder_0.ogg', g=0, r=1.1, vao=.25, hp=90, eq=((420, 7, .8),)); b.lop(RPG + 'stones_03.ogg', tu=.08, g=-5, r=.8, vao=.2, ra=.1); b.lop('cave-in:cave_in_-_starninjas_0.ogg', o=.4, d=.55, g=-5, hp=150, vao=.3, ra=.06); return b
def dat1(vo, r, hat, d=.62):
    b = Bai(d + .15); b.lop('moving-boulder:boulder_drop_0.ogg', o=.07, d=.4, g=1, r=1.25, hp=80, tat=.14, gon=2, eq=((330, 6, .9),)); b.lop('breaking-rock:rock_break_0.ogg', g=0, r=r, hp=140, tat=.12, gon=1); b.lop(VO + vo, tu=.02, g=-5, r=.8, tat=.16); rac(b, RPG + 'stones_02.ogg', 5, .14, .36, hat, g=-7, doan=(.1, .4), dai=.07, tr=(.8, 1.2)); b.than(165, 62, .2, g=-1); return b
mon('trung_dat1', 'dat', -16)(lambda: dat1('bfh1_rock_breaking_01.ogg', .9, 1)); mon('trung_dat2', 'dat', -16)(lambda: dat1('bfh1_rock_falling_03.ogg', .78, 2)); mon('trung_dat3', 'dat', -16)(lambda: dat1('bfh1_rock_breaking_03.ogg', 1.02, 3))
def dat2(r, hat, d=1.4):
    b = Bai(d + .2); b.lop('moving-boulder:boulder_drop_0.ogg', o=.07, d=.5, g=2, r=.85, hp=60, tat=.22, gon=2.5, eq=((300, 6, .8),)); b.lop('breaking-rock:rock_break_0.ogg', g=0, r=r, hp=100, tat=.2, gon=1.5); b.lop('cave-in:cave_in_-_starninjas_0.ogg', tu=.05, o=.15, d=1.4, g=-1, r=.9, hp=120, tat=.55); b.lop(VO + 'bfh1_rock_falling_01.ogg', tu=.22, g=-7, r=.75); b.lop(VO + 'bfh1_falling_01.ogg', tu=.4, g=-8, r=.7, tat=.4); rac(b, RPG + 'stones_01.ogg', 7, .3, .9, hat, g=-7, doan=(0, .35), dai=.08, tr=(.6, 1)); b.than(120, 42, .45, g=1); return b.vang(.6, -16, lp=3000)
mon('trung_dat_to1', 'dat', -12.5)(lambda: dat2(.7, 4)); mon('trung_dat_to2', 'dat', -12.5)(lambda: dat2(.82, 9))
@mon('cuoi_dat', 'dat', -11)
def _():
    b = dat2(.6, 14, 2.2); b.lop('moving-boulder:boulder_drop_0.ogg', tu=.19, o=.07, d=.5, g=-1, r=.7, hp=55, tat=.3, gon=2, eq=((280, 6, .8),)); b.lop('breaking-rock:rock_break_0.ogg', tu=.2, g=-2, r=.62, tat=.25); b.lop('cave-in:cave_in_-_starninjas_0.ogg', tu=.2, o=.1, d=2, g=1, r=.8, hp=90, tat=.9); b.than(85, 36, .8, g=0); return b.vang(1, -14, lp=3000)
# ---------- GIÓ: rít, xoẹt, lốc ----------
def rit(b, t0, d, g=0, f0=500, f1=1800, f2=700, hat=1, dinh=.6, q=5):  # gió rít: gió thu thật quét qua dải hẹp
    y = doc('air-whoosh:whoosh2_0.wav'); o = int((.6 + hat * .37 % 3) * SR); n = int(d * SR); y = y[o:o + n].copy(); n = len(y); u = np.arange(n) / n; a, c = np.clip(u / dinh, 0, 1), np.clip((u - dinh) / (1 - dinh), 0, 1); f = np.where(u < dinh, f0 + (f1 - f0) * a ** 1.4, f1 + (f2 - f1) * c ** .7); z = np.zeros(n); k = 256; lo = ba = 0.
    F = 2 * np.sin(np.pi * np.minimum(f, SR / 7) / SR); Q = 1 / q
    for i in range(n): lo += F[i] * ba; hi = y[i] - lo - Q * ba; ba += F[i] * hi; z[i] = ba
    e = np.where(u < dinh, a ** 1.8, (1 - c) ** 1.3); z *= e; return b.them(z / np.abs(z).max(), t0, g, vao=0, ra=.02)
QUAT = 'large-wings-flap:wings_flap_large.flac'; LUOT = 'air-woosh-move:air_move.wav'
@mon('tu_gio', 'gio', -21, giuDau=1)
def _(): b = Bai(.72); rit(b, 0, .66, g=0, f0=350, f1=1500, f2=1100, dinh=.9, hat=2, q=1.4); b.lop(QUAT, o=1.75, d=.55, g=0, hp=110, eq=((500, 5, .8),), vao=.15, ra=.05); return b
def gio1(v, hat, o=0, d=.56):
    b = Bai(d + .12); rit(b, 0, d, g=-3, f0=900, f1=2600, f2=600, dinh=.2, hat=hat, q=1.4); b.lop(VUT + v, o=o, g=2, r=.95, eq=((900, 5, .9), (1800, 4, 1))); rit(b, .13, d * .7, g=-8, f0=700, f1=3000, f2=900, dinh=.3, hat=hat + 3, q=2); b.lop(DAM + 'hit25.mp3', g=-6, r=1.05, hp=140, tat=.08); return b
mon('trung_gio1', 'gio', -17)(lambda: gio1('swosh-29.flac', 1, .17)); mon('trung_gio2', 'gio', -17)(lambda: gio1('swosh-42.flac', 4)); mon('trung_gio3', 'gio', -17)(lambda: gio1('swosh-36.flac', 6))
def gio2(hat, d=1.45, r1=.92):  # gió giật: ba lớp vụt thu thật chồng nhau, trên cùng là tiếng rít
    b = Bai(d + .25); b.lop(LUOT, g=1, r=r1, eq=((600, 6, .8), (1500, 5, 1))); b.lop(LUOT, tu=.28, g=-2, r=r1 * .8, eq=((500, 6, .8), (1300, 5, 1)), vao=.05); b.lop(QUAT, o=1.85, d=.75, g=0, r=.8, hp=70, eq=((400, 5, .8),)); b.lop(VUT + 'swosh-29.flac', o=.12, g=1, r=.8, eq=((1200, 8, .8),)); b.lop('air-whoosh:whoosh2_0.wav', o=1 + hat * .3, d=d, g=-5, hp=250, lp=6000, bien=[(0, 0), (.12, 1), (.4, .6), (d, 0)]); rit(b, .02, d * .9, g=-6, f0=700, f1=2100, f2=600, dinh=.25, hat=hat, q=5); rit(b, .3, d * .7, g=-10, f0=1000, f1=2800, f2=900, dinh=.35, hat=hat + 2, q=8); return b
mon('trung_gio_to1', 'gio', -13.5)(lambda: gio2(1)); mon('trung_gio_to2', 'gio', -13.5)(lambda: gio2(4, 1.4, 1.05))
BAO = 'windy-ambient-noise:windy_ambiance_0.ogg'; HU = 'wind:Wind3.ogg'
@mon('cuoi_gio', 'gio', -11.5)
def _():  # bão: hai đợt gió giật thu thật, gió hú trên cao, sải cánh lớn
    b = Bai(2.3); b.lop(BAO, o=24, d=1.9, g=2, hp=90, vao=.01, tat=1.1); b.lop(LUOT, g=2, r=.9, eq=((600, 6, .8), (1500, 5, 1))); b.lop(QUAT, o=1.85, d=.75, g=1, r=.8, hp=70, eq=((400, 5, .8),)); b.lop(HU, tu=.05, r=1.25, vao=.12, ra=.4); b.lop(HU, tu=.5, g=-4, r=1.7, vao=.15, ra=.4)
    b.lop(VUT + 'swosh-29.flac', o=.12, g=1, r=.8, eq=((1200, 8, .8),)); b.lop(BAO, tu=.45, o=4, d=1.7, r=1.1, hp=100, vao=.1, tat=.9); b.than(110, 50, .3, g=-7); return b.vang(1, -16)
# ---------- CỎ: xào xạc, roi quất, gãy cành ----------
@mon('tu_co', 'co', -21, giuDau=1)
def _(): b = Bai(.72); b.lop(LA + 'rustle13.flac', o=.02, d=.62, g=0, r=.8, hp=500, lp=9000, vao=.3, ra=.05); b.lop(LA + 'rustle08.flac', o=.1, d=.6, g=-2, r=.7, vao=.3, ra=.05); b.lop('sound-effects-pack:crumples1.wav', o=.3, d=.55, g=-6, vao=.3); return b
def co1(l, r, g=0, d=.58):
    b = Bai(d + .1); b.lop(BAI + 'card-shove-3.ogg', g=0, r=.95, hp=220, tat=.1, gon=1.5); b.lop(DAM + 'hit29.mp3', g=-1, r=1.05, hp=130, tat=.1); b.lop('10-impactshield-blocks:impact.3.ogg', g=0, r=1.05, tat=.08); b.lop(LA + 'rustle10.flac', tu=.02, g=0, r=.8, lp=8000, tat=.2); b.lop(LA + l, tu=.05, g=-5 + g, r=r, lp=7500, tat=.16); return b
mon('trung_co1', 'co', -16.5)(lambda: co1('rustle02.flac', .72)); mon('trung_co2', 'co', -16.5)(lambda: co1('rustle17.flac', .7)); mon('trung_co3', 'co', -16.5)(lambda: co1('rustle16.flac', .75, 1))
def co2(c, o, l, r=.95, d=1.4):  # cành to gãy răng rắc, lá đổ ào
    b = Bai(d + .2); b.lop(GO + c, o=o, d=1.1, g=2, r=r, hp=110, tat=.4, gon=1); b.lop(GO + 'impactwood15.mp3', o=.01, d=.6, g=-3, hp=90, tat=.14); b.lop(BAI + 'card-shove-3.ogg', g=-3, r=.75, tat=.1); b.lop(LA + l, tu=.05, g=-3, r=.62, lp=8000, tat=.35); b.lop(LA + 'rustle10.flac', tu=.22, g=-2, r=.5, lp=8000, tat=.45); b.than(150, 60, .22, g=-4); return b.vang(.4, -19)
mon('trung_co_to1', 'co', -13)(lambda: co2('crack02.mp3', 1.02, 'rustle13.flac')); mon('trung_co_to2', 'co', -13)(lambda: co2('crack02.mp3', 1.0, 'rustle10.flac', .82))
@mon('cuoi_co', 'co', -11.5)
def _(): b = co2('crack02.mp3', .95, 'rustle13.flac', .8, 2.3); b.lop(GO + 'crack05.mp3', tu=.2, o=.5, d=.6, g=-1, r=.7, tat=.35); b.lop('tree-chop-fall-thud:chop-tree-fall.ogg', tu=.5, o=1.1, d=.8, g=1, r=.85, hp=60, tat=.5); b.lop(GO + 'impactwood17.mp3', tu=.56, o=.1, d=1.3, g=-2, r=.85, tat=.4); [b.lop(LA + 'rustle13.flac', tu=t, g=g, r=r, lp=8000, tat=.4) for t, g, r in ((.4, -7, .7), (.9, -9, .6))]; b.than(95, 42, .5, tu=.5, g=0); return b.vang(.7, -19)
# ---------- KHÔNG HỆ và thân đòn: đấm, vụt ----------
def dam(h, r, h2, g2=-4, d=.3): b = Bai(d + .1); b.lop(DAM + h, g=0, r=r, hp=90, tat=.12, gon=1.5); b.lop('thwack-sounds:' + h2, g=g2, tat=.07, hp=250); b.than(190, 75, .12, g=-3); return b
for i, a in enumerate((('hit06.mp3', 1, 'thwack-09.wav'), ('hit20.mp3', 1.05, 'thwack-07.wav'), ('hit33.mp3', 1, 'thwack-09.wav'))): mon('dam%d' % (i + 1), 'tran', -17.5)(lambda a=a: dam(*a)); mon('trung_x%d' % (i + 1), 'tran', -16)(lambda a=a: dam(a[0], a[1] * .92, a[2], -2, .38))
for i, a in enumerate((('hit36.mp3', .85, 'thwack-07.wav'), ('hit24.mp3', .8, 'thwack-09.wav'))): mon('trung_x_to%d' % (i + 1), 'tran', -13)(lambda a=a: (lambda b: (b.lop(GO + 'impactwood23.mp3', g=-3, r=.8, tat=.2), b.than(120, 45, .35, g=0), b.vang(.5, -16))[0])(dam(*a, g2=-2, d=.75)))
def vut(l, d, g=0):  # vụt người lao tới: đỉnh nằm ở .16 giây
    b = Bai(d + .05); [b.lop(f, tu=t, g=q, r=r, eq=((700, 5, .8), (1700, 4, .9)), hp=140, **k) for f, t, q, r, k in l]; return b
mon('vut1', 'tran', -21, giuDau=1)(lambda: vut([('air-woosh-move:air_move.wav', 0, 0, 1.38, dict(d=.42, vao=.03, ra=.1)), (VUT + 'swosh-36.flac', .1, -3, 1, {})], .42))
mon('vut2', 'tran', -21, giuDau=1)(lambda: vut([('air-woosh-move:air_move.wav', 0, 0, 1.55, dict(d=.38, vao=.03, ra=.1)), (VUT + 'swosh-42.flac', .1, -3, 1.1, {}), (LA + 'rustle10.flac', .03, -9, .9, dict(lp=6000))], .4))
mon('vut_to', 'tran', -18, giuDau=1)(lambda: vut([('large-wings-flap:wings_flap_large.flac', 0, 0, 1, dict(o=1.95, d=.62, vao=.08, ra=.15)), ('air-woosh-move:air_move.wav', .05, -2, 1, dict(vao=.05, ra=.15))], .7))
@mon('ne', 'tran', -21)
def _(): b = Bai(.4); b.lop(VUT + 'swosh-29.flac', o=.2, d=.32, g=0, r=1.25, eq=((1200, 7, .8),)); rit(b, 0, .3, g=-1, f0=900, f1=2600, f2=3600, dinh=.45, hat=5, q=3); return b
# ---------- chí mạng, khắc hệ, đỡ ----------
@mon('chi', 'tran', -15.5)
def _(): b = Bai(.75); b.lop(BAI + 'card-shove-3.ogg', g=0, r=1.25, hp=700, tat=.05, gon=2); b.lop('hit-sounds:Metal Hit 2.wav', g=0, r=1.35, hp=500, tat=.12); b.lop('misc-sfx-pack:MetalDing.ogg', tu=.012, g=-2, r=1.05, tat=.2); b.lop(VO + 'bfh1_glass_breaking_05.ogg', tu=.01, g=-9, lp=8000, tat=.1); b.than(170, 60, .16, g=-2); return b.vang(.5, -15)
@mon('khac', 'tran', -18)
def _(): b = Bai(.45); b.lop(GO + 'impactwood07.mp3', o=.06, d=.4, g=0, r=1.1, hp=160, tat=.13, gon=1); b.lop(VO + 'bfh1_hit_01.ogg', g=-3, r=.9, tat=.12); return b
@mon('do', 'tran', -17)
def _(): b = Bai(.6); b.lop('10-impactshield-blocks:impact.9.ogg', g=-1, r=.9, tat=.08); b.lop('hit-sounds:Metal Hit 1.wav', g=0, r=1.1, hp=220, tat=.13); b.lop('misc-sfx-pack:MetalDing.ogg', tu=.004, g=-7, r=.62, tat=.16); return b
@mon('khien', 'tran', -18)
def _():  # dựng khiên: chuông kính dâng lên rồi đóng khít
    b = Bai(1); b.lop('58-random-sound-effects:Spoon_On_Glass_02.wav', tu=.1, g=-3, r=.5, tat=.4); b.lop('58-random-sound-effects:Spoon_On_Glass_02.wav', tu=.1, g=-5, r=.75, tat=.3); b.lop('100-cc0-sfx-2:sfx100v2_glass_05.ogg', tu=.1, g=-3, r=.7, tat=.3); b.lop(MW + 'wood_close_02.ogg', tu=.1, g=-1, r=.9, tat=.1, hp=120); rit(b, 0, .3, g=-4, f0=500, f1=2200, f2=1800, dinh=.4, hat=3, q=4); return b.vang(.7, -12)
@mon('vokhien', 'tran', -14)
def _(): b = Bai(1); b.lop('glass-break:glass_breaking.wav', o=.1, d=.8, g=0, r=.92, hp=180, tat=.3); b.lop(VO + 'bfh1_glass_breaking_04.ogg', tu=.01, g=-4, r=.85, lp=9000); b.lop(VO + 'bfh1_glass_falling_02.ogg', tu=.16, g=-7, r=.9, lp=9000); b.lop(DAM + 'hit33.mp3', g=-2, r=.9, hp=110, tat=.12); return b

# ---------- hồi, tăng sức, làm yếu, trạng thái ----------
CH = 'sound-effects-pack:'; LY = S2 + 'sfx100v2_glass_01.ogg'; MO = 'childrens-xylophone:child\'s_xylophone-1.wav'; TR = 'sound-effects-pack:djembe'; HUT = 'energy-drain:qubodup-PowerDrain.flac'
def not_(b, f, tu, g=0, tat=.35, kieu='go'):  # một nốt: 'go' đàn gõ 1047 Hz, 'ly' ly thuỷ tinh 2759 Hz, 'ong' chuông ống 888 Hz, 'kim' kim loại 2094 Hz
    a, goc, o = dict(go=(CH + 'UI_020.wav', 1047, .06), ly=(LY, 2759, .015), ong=(CH + 'UI_022.wav', 888, .035), kim=(CH + 'UI_031.wav', 2094, .045), tam=('kalimba-two-notes:kalimba.wav', 396, .155))[kieu]
    return b.lop(a, tu=tu, o=o, g=g, r=f / goc, tat=tat, lp=9000)
C5, D5, E5, G5, A5, C6, D6, E6, G6, A6, C7 = 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093
def giot(b, tu, g, r=1.4): return b.lop(NUOC + 'bubble_02.ogg', tu=tu, o=.02, g=g, r=r)
@mon('hoi', 'tran', -18.5)
def _(): b = Bai(1.1); giot(b, 0, -3, 1.2); giot(b, .1, -7, 1.6); [(not_(b, f, t, g, .4, 'ong'), not_(b, f * 2, t, g - 8, .25)) for f, t, g in ((G5, .03, 0), (C6, .13, -1), (E6, .23, -1))]; return b.vang(.8, -12)
@mon('hoi_to', 'tran', -17)
def _(): b = Bai(1.8); giot(b, 0, -2, 1); giot(b, .1, -5, 1.3); giot(b, .24, -8, 1.7); [(not_(b, f, t, g, .6, 'ong'), not_(b, f * 2, t, g - 7, .35), not_(b, f * 4, t, g - 16, .2, 'ly')) for f, t, g in ((C5, .02, 0), (G5, .12, -1), (C6, .22, -1), (E6, .32, -1), (G6, .44, -2))]; return b.vang(1.3, -10)
@mon('khien', 'tran', -17.5)
def _():  # dựng khiên: "ùm" trầm khép lại, rồi vành kim loại ngân
    b = Bai(1); rit(b, 0, .24, g=-5, f0=400, f1=1500, f2=1200, dinh=.8, hat=3, q=2); b.lop(MW + 'metal_slam_01.ogg', tu=.1, g=-2, r=.9, hp=110, tat=.12); b.lop('misc-sfx-pack:MetalDing.ogg', tu=.1, g=-1, r=.52, tat=.3); b.lop(CH + 'UI_032.wav', tu=.1, o=.05, g=-4, r=.67, tat=.3); return b.vang(.6, -14)
@mon('khien_to', 'tran', -16)
def _(): b = Bai(1.5); rit(b, 0, .3, g=-4, f0=300, f1=1400, f2=1100, dinh=.8, hat=3, q=2); [(b.lop(MW + 'metal_slam_01.ogg', tu=t, g=g - 1, r=r, hp=90, tat=.14), b.lop('misc-sfx-pack:MetalDing.ogg', tu=t, g=g, r=r * .58, tat=.4), b.lop(CH + 'UI_032.wav', tu=t, o=.05, g=g - 3, r=r * .75, tat=.4)) for t, g, r in ((.12, 0, .8), (.24, -2, .9), (.36, -3, 1.07))]; return b.vang(1, -13)
@mon('tot', 'tran', -18.5)
def _():  # tăng sức: ba nhịp trống dồn lên
    b = Bai(.75); [b.lop(TR + n, tu=t, g=g, r=r, hp=100, tat=.12) for n, t, g, r in (('1.wav', 0, -3, .75), ('1.wav', .09, -1, .9), ('2.wav', .18, 0, .95))]; b.than(150, 85, .16, tu=.18, g=-5); not_(b, G5, .18, -7, .25); not_(b, D6, .18, -7, .3); return b.vang(.4, -15)
@mon('tot_to', 'tran', -17)
def _(): b = Bai(1.1); [b.lop(TR + n, tu=t, g=g, r=r, hp=90, tat=.14) for n, t, g, r in (('1.wav', 0, -4, .7), ('1.wav', .09, -2, .8), ('2.wav', .18, -1, .85), ('2.wav', .27, 0, 1), ('1.wav', .27, 0, .6))]; b.than(130, 70, .25, tu=.27, g=-3); [not_(b, f, .27, -6, .4) for f in (G5, C6, D6)]; return b.vang(.8, -13)
@mon('nhanh', 'tran', -19)
def _(): b = Bai(.55); b.lop(LUOT, g=0, r=1.5, r2=2.3, eq=((1500, 6, .8),)); [b.lop(TR + '3.wav', tu=.05 + .07 * i, g=-5 + i, r=1 + .16 * i, tat=.04) for i in range(4)]; return b
@mon('xau', 'tran', -19)
def _():  # bị làm yếu: tuột dốc
    b = Bai(.7); b.lop(HUT, o=.03, d=.55, g=0, r=1.7, r2=.8, hp=120, tat=.3); b.lop(CH + 'UI_022.wav', o=.035, d=.5, g=-6, r=.95, r2=.6, tat=.2); return b
@mon('cham', 'tran', -19)
def _(): b = Bai(.8); b.lop(NUOC + 'slime_10.ogg', g=-2, r=.75); b.lop(HUT, o=.03, d=.6, g=0, r=1.25, r2=.5, hp=100, tat=.35); b.lop(NUOC + 'slime_15.ogg', tu=.22, g=-3, r=.6); return b
@mon('nutgiap', 'tran', -17)
def _(): b = Bai(.55); b.lop('10-impactshield-blocks:impact.3.ogg', g=0, r=.85); b.lop(VO + 'bfh1_rock_breaking_03.ogg', tu=.03, g=-2, r=1.05); b.lop(GO + 'crack05.mp3', tu=.02, o=.54, d=.4, g=-3, tat=.15); return b
@mon('cay', 'tran', -19.5)
def _(): b = Bai(.75); b.lop(OW + 'cough3.wav', o=0, d=.6, g=0, r=1.35, hp=200); return b
@mon('nghen', 'tran', -19)
def _(): b = Bai(.5); b.lop(OW + 'gulp1.wav', g=0, r=1.2, hp=140); b.lop(OW + 'gulp1.wav', tu=.19, g=-1, r=.98, hp=140); return b
@mon('ngu', 'tran', -20)
def _(): b = Bai(1.25); b.lop('action-sounds:Sleep Snorf.wav', o=.35, d=1.15, g=0, r=1.05, hp=130, vao=.05, ra=.15); return b
@mon('sach', 'tran', -19)
def _(): b = Bai(.9); b.lop(NUOC + 'splash_14.ogg', g=-2, r=.9); rit(b, 0, .4, g=-6, f0=900, f1=3000, f2=3600, dinh=.7, hat=2, q=2); [not_(b, f, .1 + .05 * i, -5 - i, .15, 'ly') for i, f in enumerate((G6, A6, C7, C7 * 1.122))]; return b.vang(.6, -14)
@mon('dayno', 'tran', -17.5)
def _(): b = Bai(1); b.lop('catching-fire:flame_0.ogg', g=0, r=1.3, hp=110); b.lop(LUA, o=10.4, d=.6, g=-5, hp=500, tat=.25); b.lop(TR + '1.wav', tu=.02, g=-1, r=.65, tat=.12); [not_(b, f, .16 + .07 * i, -3, .35, 'kim' if i == 2 else 'go') for i, f in enumerate((G5, C6, G6))]; return b.vang(.7, -14)
@mon('guc', 'tran', -15)
def _(): b = Bai(1.1); b.lop(HUT, o=.03, d=.4, g=-4, r=1.5, r2=.7, hp=140, tat=.25); b.lop(MW + 'misc_03.ogg', tu=.24, o=.1, g=1, r=.85, hp=70, gon=1); b.lop('moving-boulder:boulder_drop_0.ogg', tu=.26, o=.07, d=.4, g=0, r=1, hp=70, tat=.15, gon=1.5, eq=((330, 5, .9),)); b.lop(KR + 'cloth3.ogg', tu=.3, g=-7, r=.8); b.than(130, 48, .3, tu=.27, g=0); return b.vang(.5, -17)
@mon('day', 'tran', -16)
def _(): b = Bai(1.7); rit(b, 0, .45, g=-4, f0=300, f1=1800, f2=1500, dinh=.9, hat=1, q=2); [(not_(b, f, t, g, .5), not_(b, f / 2, t, g - 5, .5, 'ong')) for f, t, g in ((C6, .34, -1), (G6, .46, -1), (C7, .58, 0))]; b.lop(TR + '1.wav', tu=.34, g=-2, r=.6); b.lop(TR + '2.wav', tu=.58, g=-2, r=.8); return b.vang(1.1, -12)
@mon('net', 'tran', -23)
def _(): b = Bai(.4); not_(b, A6, 0, 0, .12, 'ly'); not_(b, C7, .05, -4, .12, 'ly'); return b
@mon('luot', 'tran', -21)
def _(): b = Bai(.5); not_(b, G5, 0, 0, .14); not_(b, C6, .09, 0, .22); b.lop(MW + 'wood_hammer_02.ogg', g=-6, tat=.05); return b
@mon('vong', 'tran', -19)
def _(): b = Bai(1.1); b.lop(TR + '1.wav', g=0, r=.55, tat=.2); b.than(120, 72, .3, g=-2); b.lop(S1 + 'gong_02.ogg', g=-3, r=.9, tat=.45); return b.vang(.8, -14)
@mon('qua', 'tran', -19)
def _(): b = Bai(.9); b.lop('various-paper-sound-effects:Paper Crushed - 1.wav', o=.02, d=.35, g=-3, r=1.2, tat=.12); b.lop('7-eating-crunches:crunch.1.ogg', tu=.16, o=.1, g=-1, r=1.1); not_(b, E6, .32, -4, .3); not_(b, A6, .4, -4, .3); return b.vang(.5, -15)
@mon('bau', 'tran', -16)
def _(): b = Bai(1.9); b.lop(S1 + 'gong_01.ogg', g=-2, r=.62, tat=.8); b.lop(S1 + 'gong_02.ogg', g=0, r=.8, tat=.6); b.lop(TR + '1.wav', g=-1, r=.5); [not_(b, f, .12 + .08 * i, -6, .5, 'kim') for i, f in enumerate((C6, E6, G6, C7))]; return b.vang(1.2, -12)
@mon('chieucuoi', 'tran', -13.5)
def _():  # báo chiêu cuối: trống lệnh ba nhịp, chiêng
    b = Bai(1.5); [(b.lop(TR + '1.wav', tu=t, g=g, r=r, hp=70, tat=.16), b.lop(TR + '2.wav', tu=t, g=g - 4, r=r * .9, tat=.1), b.than(125, 62, .25, tu=t, g=g - 1)) for t, g, r in ((0, -4, .6), (.13, -3, .64), (.28, 1, .5))]; b.lop(S1 + 'gong_02.ogg', tu=.28, g=0, r=.72, tat=.6); b.lop(S1 + 'gong_01.ogg', tu=.28, g=-5, r=.55, tat=.6); return b.vang(.9, -13)
@mon('tu_ho', 'tran', -23, giuDau=1)
def _(): b = Bai(.75); b.lop('25-sounds-from-avalanche-minigame:jingle.ogg', o=0, d=.6, dao=1, g=-3, r=1.18); rit(b, 0, .64, g=0, f0=500, f1=2200, f2=1800, dinh=.92, hat=4, q=3); return b
# ---------- tiếng riêng cho chiêu có vật thật ----------
def ky(ten, L=-18): return mon('ky_' + ten, 'ky', L)
@ky('trong', -16)
def _(): b = Bai(.9); [(b.lop(TR + '1.wav', tu=t, g=g, r=r, tat=.16), b.than(130 * r / .6, 68, .2, tu=t, g=g - 2)) for t, g, r in ((0, 0, .6), (.16, -3, .72), (.26, -3, .72), (.4, 1, .55))]; return b.vang(.6, -14)
@ky('chieng', -16)
def _(): b = Bai(1.7); b.lop(S1 + 'gong_02.ogg', g=0, r=.75, tat=.7); b.lop(S1 + 'gong_01.ogg', g=-4, r=.6, tat=.7); return b.vang(1.2, -11)
@ky('chuong', -18)
def _(): b = Bai(1.7); b.lop(CH + 'UI_015.wav', o=.04, g=0, r=1, tat=.7); b.lop(CH + 'UI_015.wav', tu=.42, o=.04, g=-4, r=1, tat=.6); return b.vang(1, -14)
@ky('tre')
def _(): b = Bai(.8); [b.lop('10-impactshield-blocks:impact.%d.ogg' % n, tu=t, g=g, r=r) for n, t, g, r in ((5, 0, -2, .8), (4, .09, -2, .9), (5, .18, -1, 1), (9, .28, 0, 1.1), (4, .36, 0, 1.25))]; return b.vang(.4, -16)
@ky('song')
def _(): b = Bai(1.3); b.lop('water-waves:wave_02_cc0-11505__transitking__wavesound.flac', o=.1, d=1.2, g=0, hp=150, vao=.3, ra=.3); b.lop(OW + 'tap-water-2.wav', o=2, d=1.1, g=-10, vao=.5, ra=.2); return b
@ky('loc')
def _(): b = Bai(1.4); [b.lop(QUAT, tu=t, o=1.75, d=.6, g=g, r=r, hp=100, eq=((450, 6, .8),), vao=.12, ra=.12) for t, g, r in ((0, -3, 1.1), (.32, -1, 1), (.68, 0, .9))]; rit(b, 0, 1.3, g=-3, f0=500, f1=2000, f2=900, dinh=.7, hat=2, q=5); return b
@ky('da')
def _(): b = Bai(1.1); b.lop('stone-door:stone_door.ogg', o=.05, d=1, g=0, hp=120, eq=((500, 5, .8),), vao=.04, ra=.12); b.lop(RPG + 'stones_03.ogg', tu=.05, g=-8, r=.7); b.lop(RPG + 'stones_03.ogg', tu=.5, g=-8, r=.65); return b
@ky('lo')
def _(): b = Bai(.95); b.lop(KR + 'metalPot2.ogg', g=0, r=.9); b.lop(MW + 'metal_slam_01.ogg', g=-2, r=1.05, tat=.1); b.lop(S2 + 'sfx100v2_air_01.ogg', tu=.06, o=.1, d=.75, g=-3, lp=7500, vao=.05, tat=.35); return b
@ky('xu', -19)
def _(): b = Bai(.95); [b.lop('coin-sounds-1:Coin%d.mp3' % n, tu=t, g=g, r=r, lp=9500) for n, t, g, r in ((7, 0, 0, 1), (5, .1, -2, 1), (10, .17, -1, 1.05), (5, .28, -3, 1.2), (7, .36, -3, 1.15), (11, .46, -4, 1))]; return b
@ky('giay', -19)
def _(): b = Bai(.75); b.lop('various-paper-sound-effects:Paper Crushed - 1.wav', o=0, d=.6, g=0, r=1.1); b.lop('10-book-page-flips:book_flip.9.ogg', tu=.25, g=-2, r=1.05); return b
@ky('vai', -19)
def _(): b = Bai(.9); [b.lop(KR + 'cloth%d.ogg' % n, tu=t, g=g, r=r, hp=150) for n, t, g, r in ((1, 0, 0, 1), (3, .2, 0, 1.05), (4, .42, 0, 1.1))]; [b.lop(LUOT, tu=t, g=-6, r=1.7, tat=.12) for t in (.05, .3)]; return b
@ky('soi', -18)
def _(): b = Bai(1.15); b.lop(NUOC + 'loop_bubbles_1.ogg', o=.5, d=1.1, g=0, vao=.03, ra=.15); b.lop('30-cc0-sfx-loops:water_boiling.ogg', o=.3, d=1.1, g=-8, hp=200, vao=.05, ra=.2); b.lop(S2 + 'sfx100v2_air_01.ogg', tu=.4, o=.2, d=.7, g=-14, lp=7000, vao=.2, ra=.2); return b
@ky('nhieu', -20)
def _(): b = Bai(.8); b.lop('frequency-static-sound-effects:static1.wav', o=.1, d=.7, g=0, hp=900, lp=7500, ra=.03, bien=[(0, 1), (.2, .8), (.21, .1), (.26, .1), (.27, 1), (.5, .8), (.51, .1), (.55, .1), (.56, 1), (.7, .8)]); return b
@ky('nhai', -18)
def _(): b = Bai(.75); b.lop('7-eating-crunches:crunch.2.ogg', o=.1, d=.35, g=0, r=.95); b.lop('7-eating-crunches:crunch.7.ogg', tu=.26, g=0, r=1); return b
@ky('rom', -19)
def _(): b = Bai(1.1); b.lop(LA + 'rustle13.flac', g=0, r=.85, lp=9000); b.lop(LA + 'rustle04.flac', tu=.1, o=.3, d=.9, g=-2, r=.9, lp=9000, hp=200); return b
@ky('canh', -18)
def _(): b = Bai(1); [b.lop(QUAT, tu=t, o=1.9, d=.3, g=g, r=r, hp=120, eq=((600, 6, .8),), tat=.12) for t, g, r in ((0, 0, 1.5), (.2, 0, 1.6), (.38, -1, 1.7), (.55, -2, 1.8))]; return b
@ky('bang', -18)
def _(): b = Bai(1.2); b.lop('ice-breakingshattering:LedasLuzta5.ogg', g=0, r=.95, lp=9500); b.lop('ice-breakingshattering:LedasLuzta.ogg', tu=.45, g=-2, r=.8, lp=9500); not_(b, G6 * 1.5, .46, -9, .3, 'ly'); return b.vang(.6, -16)
@ky('gia', -16)
def _(): b = Bai(1); [(b.lop('moving-boulder:boulder_drop_0.ogg', tu=t, o=.07, d=.35, g=0, r=r, hp=80, tat=.12, gon=1.5, eq=((330, 6, .9),)), b.lop(MW + 'wood_hammer_01.ogg', tu=t, g=-2, r=.85)) for t, r in ((0, 1), (.27, 1.06), (.54, .95))]; return b
@ky('sam', -17)
def _(): b = Bai(1.6); b.lop(SAM, o=.5, d=1.7, g=0, r=1, hp=60, lp=2500, vao=.1, tat=.8, eq=((400, 6, .8),)); return b
# ---------- NÚT BẤM ----------
def nut(ten, L=-24, goi='nut', **k): return mon(ten, goi, L, **k)
POP = 'pop-sounds:pop'; CL = '16-button-clicks:'
@nut('tap', -25)
def _(): b = Bai(.12); b.lop(POP + '7.ogg', g=0, r=1.1); b.lop('51-ui-sound-effects-buttons-switches-and-clicks:click3.wav', g=-6, lp=6000); return b
@nut('lui', -25)
def _(): b = Bai(.2); b.lop(POP + '7.ogg', g=0, r=.92); b.lop(POP + '7.ogg', tu=.065, g=-1, r=.68); return b
@nut('mo', -23)
def _(): b = Bai(.36); b.lop(BAI + 'card-slide-7.ogg', g=-3, r=1, hp=300); b.lop('10-book-page-flips:book_flip.1.ogg', o=.12, d=.2, g=-3, r=1.1, lp=8000); b.lop(POP + '1.ogg', tu=.07, g=0, r=.9); b.lop(POP + '1.ogg', tu=.13, g=0, r=1.35); return b
@nut('dong', -23)
def _(): b = Bai(.34); b.lop('10-book-page-flips:book_flip.1.ogg', o=.12, d=.2, g=-4, r=.9, lp=7000); b.lop(POP + '1.ogg', tu=.03, g=0, r=1.2); b.lop(POP + '1.ogg', tu=.1, g=0, r=.78); b.lop(KR + 'bookPlace1.ogg', tu=.1, g=-4, r=.95, tat=.06); return b
@nut('bung', -23)
def _(): b = Bai(.4); [b.lop(POP + '3.ogg', tu=.045 * i, g=-3 + i * .7, r=r) for i, r in enumerate((.8, 1, 1.2, 1.5, 1.8))]; b.lop(LUOT, g=-8, r=2.4); return b
@nut('gap', -23.5)
def _(): b = Bai(.35); [b.lop(POP + '3.ogg', tu=.04 * i, g=0 - i * .7, r=r) for i, r in enumerate((1.8, 1.45, 1.15, .85))]; return b
@nut('lat', -23)
def _(): b = Bai(.3); b.lop(BAI + 'card-slide-1.ogg', g=0, r=1.1, hp=250); b.lop(BAI + 'card-place-1.ogg', tu=.09, g=-3, r=1.1); return b
@nut('trang', -23)
def _(): b = Bai(.5); b.lop(KR + 'bookFlip2.ogg', g=0, r=1.05, lp=9000, hp=200); return b
@nut('chon', -23)
def _(): b = Bai(.25); b.lop(MW + 'wood_hit_05.ogg', g=0, r=1.7, tat=.04); not_(b, G6, .012, -7, .06, 'go'); return b
@nut('dongy', -21)
def _(): b = Bai(.55); b.lop(MW + 'wood_hammer_01.ogg', g=-2, r=1.2, tat=.05); not_(b, C6, .01, -1, .12); not_(b, G6, .085, 0, .22); not_(b, G6 * 2, .085, -12, .1, 'ly'); return b.vang(.3, -17)
@nut('khong', -21)
def _(): b = Bai(.4); [(b.lop(OW + 'fruit3.wav', tu=t, g=0, r=r, hp=110), b.lop(MW + 'wood_hammer_01.ogg', tu=t, g=0, r=r * .72, tat=.06)) for t, r in ((0, 1), (.13, .84))]; return b
@nut('xu', -20)
def _(): b = Bai(.6); b.lop('coin-sounds-1:Coin7.mp3', g=0, r=1, lp=9500); b.lop('coin-sounds-1:Coin5.mp3', tu=.09, g=-2, r=1.12, lp=9500); return b
@nut('thuong', -18.5)
def _(): b = Bai(1.3); b.lop('coin-sounds-1:Coin7.mp3', g=-4, lp=9500); b.lop('coin-sounds-1:Coin10.mp3', tu=.12, g=-5, r=1.1, lp=9500); [(not_(b, f, .04 + .08 * i, -1, .3), not_(b, f * 2, .04 + .08 * i, -11, .15, 'ly')) for i, f in enumerate((C6, E6, G6, C7))]; return b.vang(.8, -13)
@nut('deo', -20)
def _(): b = Bai(.5); b.lop(KR + 'handleSmallLeather.ogg', g=-2, r=1); b.lop(KR + 'metalLatch.ogg', tu=.12, g=0, r=1); b.lop(KR + 'beltHandle1.ogg', tu=.04, g=-4); return b
@nut('ren', -17)
def _(): b = Bai(1.2); [(b.lop('hammer-on-anvil:forger_0.ogg', tu=t, g=g, r=r, lp=9000, tat=.3)) for t, g, r in ((0, 0, 1), (.26, -1, 1.06))]; b.lop(S2 + 'sfx100v2_air_01.ogg', tu=.3, o=.1, d=.6, g=-14, lp=7000, vao=.05, tat=.3); return b.vang(.5, -17)
@nut('ghep', -17.5)
def _(): b = Bai(1.5); b.lop('hammer-on-anvil:forger_0.ogg', g=-2, r=.9, lp=9000, tat=.2); b.lop(PHUNG, tu=.02, o=.3, d=.5, g=-6, hp=150, tat=.2); [(not_(b, f, .2 + .09 * i, -1, .35), not_(b, f * 2, .2 + .09 * i, -11, .2, 'ly')) for i, f in enumerate((G5, C6, E6, G6))]; return b.vang(.9, -12)
@nut('doi', -20)
def _(): b = Bai(.75); b.lop(BAI + 'dice-shake-1.ogg', o=0, d=.35, g=-2); b.lop(BAI + 'dice-throw-1.ogg', tu=.28, g=0); return b
@nut('an', -19)
def _(): b = Bai(.75); [b.lop('7-eating-crunches:crunch.%d.ogg' % n, tu=t, g=g, r=r, lp=9000) for n, t, g, r in ((1, 0, 0, 1), (6, .29, -1, 1))]; return b
@nut('tim', -18.5)
def _(): b = Bai(1.2); [b.lop('7-eating-crunches:crunch.%d.ogg' % n, tu=t, g=g - 3, r=r, lp=9000) for n, t, g, r in ((1, 0, 0, 1), (6, .2, -4, 1.1))]; [(not_(b, f, t, -1, .35), not_(b, f * 2, t, -11, .2, 'ly')) for f, t in ((A5, .38), (E6, .47), (A6, .56))]; return b.vang(.8, -13)
@nut('len', -18)
def _(): b = Bai(1.2); b.lop(TR + '2.wav', g=-3, r=.8, tat=.1); [(not_(b, f, .02 + .07 * i, -1, .3), not_(b, f / 2, .02 + .07 * i, -8, .3, 'ong')) for i, f in enumerate((G5, C6, E6, G6))]; return b.vang(.8, -13)
@nut('duyen', -19)
def _(): b = Bai(1.5); [(not_(b, f, t, g, .5, 'ong'), not_(b, f * 2, t, g - 4, .3)) for f, t, g in ((A5, 0, 0), (C6, .1, 0), (E6, .2, 0), (A6, .32, -2))]; return b.vang(1, -11)
@nut('la', -23)
def _(): b = Bai(.45); b.lop(LA + 'rustle10.flac', g=0, r=.9, lp=8500); return b
@nut('stamp', -19)
def _(): b = Bai(.35); b.lop(KR + 'bookPlace3.ogg', g=0, r=.8); b.lop(OW + 'fruit1.wav', g=0, r=1.1, hp=100); return b
@nut('phahoai', -20)
def _(): b = Bai(.6); b.lop(HUT, o=.03, d=.5, g=0, r=1.7, r2=.9, hp=140, tat=.25); return b
# ---------- TRỐN TÌM ----------
def tr(ten, L=-20): return mon(ten, 'tron', L)
@tr('dem', -21)
def _(): b = Bai(.2); b.lop('10-impactshield-blocks:impact.9.ogg', g=0, r=1.1); b.lop(MW + 'wood_hammer_01.ogg', g=-3, r=1); return b
@tr('lo', -17)
def _(): b = Bai(.7); b.lop(S1 + 'gong_02.ogg', g=0, r=1.3, tat=.3); b.lop(TR + '1.wav', g=0, r=.7); return b.vang(.5, -15)
@tr('vach', -20)
def _(): b = Bai(.85); b.lop(LA + 'rustle02.flac', g=0, r=.85, lp=9000); b.lop(LA + 'rustle10.flac', tu=.02, g=-2, r=.8, lp=8500); return b
@tr('khongco', -20)
def _(): b = Bai(.6); b.lop(HUT, o=.03, d=.4, g=0, r=1.9, r2=1.1, hp=160, tat=.2); b.lop(LA + 'rustle16.flac', g=-6, r=.9, lp=8000); return b
@tr('thay', -17.5)
def _(): b = Bai(1.3); b.lop(POP + '1.ogg', g=0, r=1.1); b.lop(LA + 'rustle10.flac', g=-5, r=1); [(not_(b, f, t, -1, .3), not_(b, f * 2, t, -11, .15, 'ly')) for f, t in ((C6, .06), (E6, .14), (G6, .22), (C7, .32))]; return b.vang(.8, -13)
@tr('buoc0', -23)
def _(): b = Bai(.2); b.lop('different-steps-on-wood-stone-leaves-gravel-and-mud:leaves01.ogg', o=.17, g=0, r=1.05, hp=200); b.lop(OW + 'step2.wav', g=-3, r=1.4, hp=150); return b
@tr('buoc1', -23)
def _(): b = Bai(.2); b.lop('different-steps-on-wood-stone-leaves-gravel-and-mud:leaves01.ogg', o=.17, g=0, r=1.2, hp=200); b.lop(OW + 'step2.wav', g=-3, r=1.65, hp=150); return b
@tr('vap', -17)
def _(): b = Bai(.6); b.lop(OW + 'stumble.wav', o=.3, g=0, r=1.05, hp=100); b.lop(DAM + 'hit22.mp3', tu=.02, g=-1, hp=110, tat=.12); b.lop(LA + 'rustle05.flac', tu=.08, g=-6, lp=8000); return b
@tr('up', -16)
def _(): b = Bai(1.3); b.lop(MW + 'wood_close_02.ogg', g=0, r=.75, gon=1); b.lop(OW + 'flip.wav', g=0, r=1, hp=90); [(not_(b, f, t, -2, .35), not_(b, f * 2, t, -11, .2, 'ly')) for f, t in ((G5, .18), (C6, .27), (E6, .36), (G6, .47))]; return b.vang(.8, -13)
@tr('thoat', -20)
def _(): b = Bai(.6); b.lop(LUOT, g=0, r=1.7, eq=((1500, 5, .8),)); b.lop(HUT, tu=.1, o=.03, d=.4, g=-3, r=1.8, r2=1, hp=160, tat=.2); return b
@tr('thoila', -20)
def _(): b = Bai(1.3); b.lop(QUAT, o=1.75, d=.6, g=-1, r=.9, hp=110, eq=((500, 5, .8),)); b.lop(LA + 'rustle13.flac', tu=.2, g=0, r=.9, lp=9000); rit(b, 0, 1, g=-5, f0=500, f1=1800, f2=700, dinh=.4, hat=3, q=4); return b
# ---------- TIẾN HOÁ ----------
@tr('nut', -15)
def _(): b = Bai(.9); b.lop(VO + 'bfh1_rock_breaking_01.ogg', g=0, r=.85); b.lop('10-impactshield-blocks:impact.3.ogg', g=0, r=.8); b.lop(VO + 'bfh1_glass_breaking_04.ogg', tu=.05, g=-6, r=.9, lp=9000); b.than(180, 70, .2, g=-3); return b.vang(.5, -15)
@tr('xonghoa', -12.5)
def _():
    b = Bai(3); b.lop(NO + 'fw_04.ogg', g=-3, r=.8, hp=70, tat=.5); b.lop(S1 + 'gong_02.ogg', g=0, r=.7, tat=.9); b.lop(S1 + 'gong_01.ogg', g=-6, r=.55, tat=.9); b.lop(TR + '1.wav', g=1, r=.5); b.than(110, 50, .5, g=0)
    [(not_(b, f, .1 + .1 * i, -1, .7), not_(b, f / 2, .1 + .1 * i, -5, .8, 'ong'), not_(b, f * 2, .1 + .1 * i, -11, .3, 'ly')) for i, f in enumerate((C6, E6, G6, C7, E6 * 2))]; [not_(b, f, .72, -4, 1.1, 'ong') for f in (C5, E5, G5, C6)]; b.lop('25-sounds-from-avalanche-minigame:jingle.ogg', tu=.62, g=-10, r=1.18); return b.vang(1.8, -11)
