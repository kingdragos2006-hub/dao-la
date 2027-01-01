// ===== Tiếng động =====
/* Nút bấm và chiêu thức kêu bằng tiếng thu thật (tiengthu.js). Phần tổng hợp dưới đây giữ ba việc: tiếng kêu của từng con (KEU), tiếng tiến hoá, và bản thay khi gói tiếng thu chưa tải được.
   Mỗi tiếng tổng hợp là một công thức ngắn: 'chất liệu*cao thấp:to nhỏ@lúc nào', nối nhau bằng dấu cộng. Ví dụ 'gom*1.2:.5+nuoc@.1' là cú gõ gốm hơi cao, nhẹ, rồi tiếng nước sau 0,1 giây.
   Chất liệu nằm trong taoTieng, tổng hợp bằng mã. Hàm này không dùng gì ngoài DSP vì chữ của nó còn chạy ở luồng phụ */
function taoTieng(D) {
  const { moi, chum, on, quet, em, toVua, bang, xuc, Loc, SR, kep, doc } = D, { pow, max, min, sin, PI, exp } = Math, CUA = bang(Array.from({ length: 14 }, (_, k) => 1 / (k + 1))), VUONG = bang(Array.from({ length: 9 }, (_, k) => k % 2 ? 0 : 1 / (k + 1)));
  let R = xuc(1), hat = 1; const nho = () => { hat = hat * 7 + 13 & 65535; return hat; };
  // rắc n hạt trong khoảng d giây kể từ t
  const rac = (n, t, d, f) => { for (let i = 0; i < n; i++) f(t + d * (i + R() * .9) / n, i / n); };
  // giọng: nguồn răng cưa qua ba cộng hưởng miệng sắc nét cộng thêm âm nền ấm cho nghe rõ và sống động cả trên loa điện thoại
  function giong(y, t, d, f, f1, A, B, a = 1, khan = 0) { const i0 = t * SR | 0, n = min(y.length - i0, d * SR | 0), L = new Loc(A[0], 6.5), M = new Loc(A[1], 8.5), H = new Loc(min(3900, A[1] * 1.85), 4.2); let ph = 0, q = f / SR; for (let i = 0; i < n; i++) { const u = i / n; if (i % 32 === 0) { q = f * pow(f1 / f, u) * (1 + .016 * sin(u * d * 42)) / SR; const fA = A[0] + (B[0] - A[0]) * u, fB = A[1] + (B[1] - A[1]) * u; L.dat(fA, 6.5); M.dat(fB, 8.5); H.dat(min(3900, fB * 1.85), 4.2); } ph += q; const x = doc(CUA, ph) * (1 - khan) + (R() * 2 - 1) * khan, e = min(1, u * 10) * min(1, (1 - u) * 5); y[i0 + i] += a * e * (L.buoc(x).bp * 1.02 + M.buoc(x).bp * .84 + H.buoc(x).bp * .45 + doc(D.SIN, ph) * .3 * (1 - khan * .6)); } }
  // chất liệu: (y, p cao thấp, a to nhỏ, t từ lúc nào)
  const C = {
    go: (y, p, a, t) => { chum(y, [[520 * p, a, .05], [1180 * p, a * .5, .025], [2100 * p, a * .2, .012]], t); on(y, { f: 1800 * p, a, T: .004, tu: t, hat: nho() }); },
    tre: (y, p, a, t) => { chum(y, [[700 * p, a, .06], [1430 * p, a * .32, .028]], t); on(y, { f: 2600 * p, a: a * .7, T: .004, tu: t, hat: nho() }); },
    gom: (y, p, a, t) => { chum(y, [[1150 * p, a * .8, .07], [1990 * p, a * .5, .05], [3170 * p, a * .28, .03]], t); on(y, { f: 3300, a: a * .7, T: .005, tu: t, hat: nho() }); },
    da: (y, p, a, t) => { chum(y, [[230 * p, a, .07], [430 * p, a * .7, .045], [760 * p, a * .4, .025]], t, .5, .02); on(y, { f: 1500, a: a * .9, T: .025, tu: t, loai: 'lp', hat: nho() }); },
    dat: (y, p, a, t) => { chum(y, [[135 * p, a, .13], [245 * p, a * .75, .08], [410 * p, a * .4, .05]], t, .9, .035); on(y, { f: 1000, a: a * 1.2, T: .06, tu: t, loai: 'lp', hat: nho() }); rac(7, t + .05, .28, s => on(y, { f: 900 + R() * 900, a: a * .25, T: .012, tu: s, hat: nho() })); },
    la: (y, p, a, t) => rac(13, t, .3, s => on(y, { f: (1500 + R() * 1900) * p, q: 1.1, a: a * (.4 + R() * .6), T: .018 + R() * .03, tu: s, vao: .004, hat: nho() })),
    giay: (y, p, a, t) => rac(6, t, .12, s => on(y, { f: (1300 + R() * 1500) * p, q: 1.2, a: a * (.5 + R() * .5), T: .012 + R() * .014, tu: s, vao: .003, hat: nho() })),
    vai: (y, p, a, t) => { on(y, { f: 800 * p, f1: 330 * p, q: .8, a: a * 1.5, T: .06, d: .2, tu: t, vao: .02, hat: nho() }); on(y, { f: 2300 * p, q: .9, a: a * .4, T: .03, tu: t + .02, hat: nho() }); },
    giot: (y, p, a, t) => { quet(y, { f: 520 * p, f1: 1500 * p, d: .09, a, T: .05, tu: t, cong: 1.6 }); on(y, { f: 2400, a: a * .25, T: .01, tu: t, hat: nho() }); },
    nuoc: (y, p, a, t) => { on(y, { f: 900 * p, f1: 2300 * p, q: .7, a, T: .12, d: .42, tu: t, vao: .012, hat: nho() }); rac(7, t + .05, .4, s => { const f = (420 + R() * 700) * p; quet(y, { f, f1: f * 1.9, d: .05 + R() * .04, a: a * .4, T: .04, tu: s }); }); },
    gio: (y, p, a, t) => on(y, { f: 380 * p, f1: 1300 * p, q: 1.4, a: a * 1.6, T: .16, d: .55, tu: t, vao: .16, hat: nho() }),
    vut: (y, p, a, t) => on(y, { f: 700 * p, f1: 2300 * p, q: 1.3, a: a * 1.3, T: .06, d: .22, tu: t, vao: .06, hat: nho() }),
    lua: (y, p, a, t) => { on(y, { f: 420 * p, f1: 1300 * p, q: .7, a: a * 1.4, T: .2, d: .6, tu: t, vao: .07, loai: 'lp', hat: nho() }); rac(12, t + .03, .5, s => on(y, { f: 2400 + R() * 2200, a: a * (.3 + R() * .5), T: .004, tu: s, hat: nho() })); },
    no: (y, p, a, t) => { on(y, { f: 1900 * p, f1: 220 * p, q: .6, a: a * 1.8, T: .16, d: .7, tu: t, loai: 'lp', hat: nho() }); chum(y, [[135 * p, a * .8, .18], [235 * p, a * .6, .1], [390 * p, a * .3, .06]], t, 1, .04); },
    xet: (y, p, a, t) => { rac(9, t, .2, s => { const f = (700 + R() * 2100) * p; quet(y, { f, f1: f * (R() < .5 ? .6 : 1.5), d: .022, a: a * .55, T: .02, tu: s, vao: .001, song: CUA }); }); on(y, { f: 3200, f1: 1500, q: .8, a: a * .6, T: .05, d: .24, tu: t, hat: nho() }); },
    set: (y, p, a, t) => { on(y, { f: 5200, f1: 900, q: .6, a: a * 1.4, T: .045, d: .25, tu: t, loai: 'lp', hat: nho() }); on(y, { f: 620 * p, f1: 120, q: .6, a: a * 1.5, T: .34, d: 1.1, tu: t + .04, vao: .03, loai: 'lp', hat: nho() }); C.xet(y, p, a * .7, t); },
    sat: (y, p, a, t) => { chum(y, [[640, .9, .16], [1090, .7, .13], [1730, .5, .1], [2650, .35, .07], [3570, .2, .05]].map(([f, b, T]) => [f * p, a * b, T]), t); on(y, { f: 3000, a: a * .6, T: .006, tu: t, hat: nho() }); },
    xu: (y, p, a, t) => rac(5, t, .16, s => chum(y, [0, 1].map(() => [(1750 + R() * 1150) * p, a * (.35 + R() * .4), .05 + R() * .05]), s)),
    chuong: (y, p, a, t) => chum(y, [[880, 1, .5], [880 * 2.76, .32, .2], [880 * 5.4, .1, .07], [883, .4, .45]].map(([f, b, T]) => [f * p, a * b, T]), t),
    trong: (y, p, a, t) => { chum(y, [[140 * p, a, .2], [224 * p, a * .7, .13], [330 * p, a * .45, .08]], t, 1.1, .035); on(y, { f: 1500, a: a * 1.1, T: .018, tu: t, loai: 'lp', hat: nho() }); },
    chieng: (y, p, a, t) => chum(y, [[196, 1, .9], [294, .6, .7], [389, .5, .55], [478, .35, .4, .04], [578, .25, .3, .05], [823, .12, .22, .05]].map(([f, b, T, n]) => [f * p, a * b, T, n]), t, .015, .1),
    loa: (y, p, a, t) => { quet(y, { f: 760 * p, f1: 690 * p, d: .13, a: a * .5, T: .3, tu: t, song: VUONG }); on(y, { f: 1900 * p, q: 1.6, a: a * .7, T: .1, d: .2, tu: t, hat: nho() }); },
    re: (y, p, a, t) => { const n = .34 * SR | 0, i0 = t * SR | 0, L = new Loc(2300 * p, 1.6); let ph = 0; for (let i = 0; i < n && i0 + i < y.length; i++) { const u = i / n, m = .5 + .5 * sin(2 * PI * 62 * i / SR); ph += 310 * p / SR; y[i0 + i] += a * 1.4 * L.buoc(doc(CUA, ph) * m * m + (R() - .5) * .3).bp * sin(PI * u); } },
    nhao: (y, p, a, t) => { on(y, { f: 420 * p, f1: 1100 * p, q: 2.6, a: a * 1.8, T: .05, d: .15, tu: t, vao: .012, hat: nho() }); quet(y, { f: 330 * p, f1: 170 * p, d: .09, a: a * .7, T: .05, tu: t + .02 }); },
    khi: (y, p, a, t) => on(y, { f: 2100 * p, q: .8, a, T: .2, d: .65, tu: t, vao: .04, hat: nho() }),
    boi: (y, p, a, t) => rac(9, t, .5, s => { const f = (170 + R() * 260) * p; quet(y, { f, f1: f * 1.7, d: .07, a: a * (.5 + R() * .5), T: .05, tu: s }); }),
    nhai: (y, p, a, t) => rac(5, t, .1, s => { on(y, { f: (1300 + R() * 1300) * p, q: 1.2, a: a * .9, T: .009, tu: s, hat: nho() }); on(y, { f: 420, a: a * .7, T: .02, tu: s, loai: 'lp', hat: nho() }); }),
    ket: (y, p, a, t) => { let u = t, d = .016 / p; const L = []; while (u < t + .24) { L.push(u); d = max(.0036, d * .955); u += d; } for (const s of L) chum(y, [[930 * p, a * .5, .008], [1510 * p, a * .4, .006]], s); on(y, { f: 1300 * p, q: 2, a: a * .3, T: .1, d: .24, tu: t, vao: .05, hat: nho() }); },
    rung: (y, p, a, t) => rac(9, t, .36, (s, u) => { chum(y, [[(620 + R() * 260) * p, a * (1 - u * .6) * .7, .02]], s); on(y, { f: 2200 * p, a: a * .3, T: .004, tu: s, hat: nho() }); }),
    keng: (y, p, a, t) => chum(y, [[1760, 1, .34], [3530, .3, .16], [5210, .12, .08]].map(([f, b, T]) => [f * p, a * b, T]), t),
    sao: (y, p, a, t) => { quet(y, { f: 780 * p, f1: 880 * p, d: .5, a: a * .8, T: 1, tu: t, vao: .04, rung: .035, nr: 7, song: bang([1, .28, .15]) }); on(y, { f: 1700 * p, q: 1.5, a: a * .25, T: .2, d: .5, tu: t, vao: .03, hat: nho() }); },
    bong: (y, p, a, t) => { quet(y, { f: 330 * p, f1: 980 * p, d: .055, a, T: .06, tu: t }); on(y, { f: 1500 * p, a: a * .5, T: .005, tu: t, hat: nho() }); },
    bup: (y, p, a, t) => { chum(y, [[215 * p, a, .05], [390 * p, a * .6, .03]], t, .6, .015); on(y, { f: 900, a: a * .5, T: .012, tu: t, loai: 'lp', hat: nho() }); },
    hut: (y, p, a, t) => { on(y, { f: 500 * p, f1: 2600 * p, q: 1.6, a: a * 1.1, T: .05, d: .4, tu: t, vao: .36, hat: nho() }); quet(y, { f: 330 * p, f1: 880 * p, d: .4, a: a * .25, T: 2, tu: t, vao: .36 }); },
    sut: (y, p, a, t) => quet(y, { f: 520 * p, f1: 230 * p, d: .3, a, T: .22, tu: t, vao: .015, rung: .03, nr: 11, song: bang([1, .3, .12]) }),
    nay: (y, p, a, t) => quet(y, { f: 260 * p, f1: 620 * p, d: .15, a, T: .12, tu: t, song: bang([1, .35, .12]), cong: .6 }),
    tho: (y, p, a, t) => on(y, { f: 950 * p, f1: 520 * p, q: 1.1, a: a * 1.5, T: .12, d: .32, tu: t, vao: .07, hat: nho() }),
    gu: (y, p, a, t) => { giong(y, t, .16, 330 * p, 350 * p, [420, 900], [380, 800], a); giong(y, t + .22, .32, 440 * p, 400 * p, [440, 950], [360, 780], a); },
    alo: (y, p, a, t) => { giong(y, t, .13, 215 * p, 235 * p, [780, 1250], [760, 1200], a); giong(y, t + .16, .24, 265 * p, 205 * p, [470, 900], [420, 820], a); },
    kho: (y, p, a, t) => { giong(y, t, .42, 74 * p, 62 * p, [420, 1100], [300, 900], a, .35); giong(y, t + .52, .34, 96 * p, 118 * p, [350, 1500], [420, 1900], a * .5, .75); },
    hum: (y, p, a, t) => giong(y, t, .34, 128 * p, 108 * p, [300, 820], [260, 700], a),
    meo: (y, p, a, t) => giong(y, t, .46, 520 * p, 430 * p, [420, 2100], [900, 1300], a),
    tac: (y, p, a, t) => { giong(y, t, .09, 330 * p, 300 * p, [620, 1500], [560, 1300], a * .8); giong(y, t + .15, .2, 430 * p, 640 * p, [800, 1700], [950, 2000], a); },
    quac: (y, p, a, t) => { giong(y, t, .16, 270 * p, 230 * p, [950, 1700], [780, 1500], a, .15); giong(y, t + .22, .18, 255 * p, 205 * p, [950, 1650], [740, 1400], a, .15); },
  };
  // công thức: [chữ, độ to, dài bao nhiêu giây]. Trong trận: phong_ lúc tung chiêu theo hệ, trung_ lúc trúng, _to là trúng nặng
  const T = {
    // nút bấm và giấy tờ
    tap: ['tre*1.6:.7', .05], lui: ['tre*1.15:.7', .05], mo: ['giay:.8+tre*1.3:.35@.02', .06], dong: ['giay*.8:.7+tre:.3@.02', .05], bung: ['vai*1.2:.5+tre*1.2:.6@.02+tre*1.5:.6@.06+tre*1.8:.6@.1', .07], gap: ['tre*1.8:.6+tre*1.5:.6@.04+tre*1.2:.6@.08', .055], lat: ['giay*1.2:.7+tre*1.9:.2', .05], khong: ['go*.7:.8+go*.55:.8@.1', .08], chon: ['giay:.6+gom*.9:.4@.02', .07], trang: ['la:.9+gio*1.2:.4', .075, .7],
    duyen: ['chuong*.89:.5+chuong*1.12:.5@.09+chuong*1.335:.5@.18+keng*.75:.3@.27', .08, 1.1], la: ['la:.9', .07],
    xu: ['xu', .09], deo: ['da*1.2:.6+xu*.8:.5@.05', .1], ren: ['sat*.9:.9+sat*1.05:.4@.17+khi:.15@.05', .12, .7], ghep: ['sat*.8:.7+chuong:.6@.14+chuong*1.335:.6@.24+chuong*1.5:.7@.34', .13, 1.3], doi: ['giay*.8:.8+xu:.4@.08', .08], an: ['nhai:.9+nhai*1.15:.8@.15+nhai:.6@.29', .1], tim: ['nhai:.7+nhai*1.1:.6@.13+chuong*1.2:.5@.26+chuong*1.5:.6@.36', .11, 1.2], len: ['chuong*.75:.6+chuong:.6@.08+chuong*1.335:.8@.16', .11, 1.1], stamp: ['da*.8+giay:.4@.01+go*.6:.5', .15], phahoai: ['sut', .08],
    // Trốn Tìm
    dem: ['tre*.8:.8+go:.4', .06], lo: ['sat*.6:.6+go*.7@.02', .13], vach: ['la*1.1+vut:.4', .11, .6], khongco: ['nhao*1.2:.6+sut*1.2:.5@.05', .08], thay: ['bong:.8+chuong:.5@.07+chuong*1.335:.6@.15+chuong*1.78:.7@.23', .13, 1.2], buoc0: ['da*1.5:.8+tre*1.2:.4', .08], buoc1: ['da*1.75:.8+tre*1.4:.4', .08], vap: ['da*.8+nhao:.7@.05+la:.4@.06', .13], up: ['go*.8+da:.9+chuong*1.2:.5@.12+chuong*1.5:.6@.22', .16, 1.2], thoat: ['vut*1.2:.8+sut:.6@.08', .1], thoila: ['gio:.9+la*1.2:.7@.12+la:.6@.4', .11, 1],
    // trận
    luot: ['tre*1.3:.7+tre*1.74:.8@.1', .085], vong: ['chieng*1.2:.7', .09, 1.6], net: ['keng*.75:.5', .045], dayno: ['hut:.5+keng*.9:.8@.36+keng*1.2:.6@.44', .1, 1.2], qua: ['giay:.6+chuong*1.12:.5@.06', .09, .9], bau: ['chieng*.9+chuong*1.5:.4@.1+chuong*1.12:.4@.2+keng:.3@.3', .14, 2], chieucuoi: ['hut:.8+chieng*.8:.9@.36+trong*.9@.36', .15, 1.8],
    ne: ['vut*1.3:.9', .075], do: ['gom*.7:.8+sat*.8:.35', .11], chi: ['sat*1.4:.6+keng*1.1:.4', .1, .6], hoi: ['giot*.8:.4+chuong*.89:.45@.03+chuong*1.12:.4@.12+chuong*1.335:.4@.21', .09, 1], khien: ['gom*.55:.8+keng*.6:.5@.02', .1, .8], vokhien: ['gom*.8+gom*1.1:.8@.04+gom*1.4:.6@.09+gom*1.8:.5@.15+xu*1.2:.4@.06', .14, .7], sach: ['giot*1.2:.5+keng*1.1:.4@.06', .07, .7], tot: ['hut*1.3:.4+keng*.9:.4@.3', .06, .8], xau: ['sut*.9', .06], te: ['xet*1.2:.8', .09], ngu: ['hum*.8:.6+sut*.6:.3@.2', .07, .7], dot: ['lua*1.2:.7', .08, .6], guc: ['sut*.7:.6+dat@.12+trong*.8:.6@.13', .15, .8], day: ['hut:.6+chuong*.75:.5@.3+chuong:.5@.38+chuong*1.5:.6@.46', .12, 1.4],
    trung_lua: ['da:.8+lua*1.3:.7@.01', .13, .6], trung_nuoc: ['nhao*.8:.6+nuoc:.9@.01', .13, .6], trung_co: ['go*.7:.7+la*1.2:.8@.01', .13, .5], trung_dat: ['da*.9+dat*1.1:.8', .14, .5], trung_dien: ['xet+da*1.2:.6', .13, .5], trung_gio: ['vut*1.2:.8+bup:.8@.03', .13, .4], trung_x: ['bup*1.1+go*.7:.5', .125, .4],
    trung_lua_to: ['no*1.1:.9+lua@.03+da:.6', .19, 1], trung_nuoc_to: ['nuoc*.7+nuoc*1.1:.7@.08+da*.8:.8', .19, .9], trung_co_to: ['go*.5+la@.02+la*.8:.8@.16+trong:.6', .19, .8], trung_dat_to: ['dat*.8+no*.7:.6+da*.7:.8@.03', .2, 1], trung_dien_to: ['set:.9+da:.6', .19, 1.3], trung_gio_to: ['vut*.8+gio*1.5:.8@.02+trong:.8@.04', .19, .8], trung_x_to: ['da*.8+trong:.8+go*.6:.5', .19, .7],
    // tiến hoá
    nut: ['gom*.6+da*1.2:.8+gom*1.2:.5@.05+gom*1.7:.3@.11', .16, .6], xonghoa: ['no*.8:.5+chieng:.8@.02+chuong*.75:.5@.12+chuong:.5@.24+chuong*1.12:.5@.36+chuong*1.5:.6@.48+chuong*2:.5@.6+trong:.7', .2, 2.6],
  };
  // tiếng riêng của từng con, theo đúng chữ TIENG ở bat.js; sáu con câu đố và ba tiếng đánh lạc hướng cũng ở đây
  const KEU = { cualo: 'go*1.9:.8+go*1.7:.8@.13+lua*1.4:.2@.05', thoiloi: 'giot*.6+nuoc*1.2:.4@.02+giot*.5@.25+nuoc:.4@.27', mang: 'ket*1.2:.9+la:.4@.05+ket*1.35:.9@.28', vere: 're+re*1.06@.38', nghe: 'gom*.45+da:.6+gom*.4@.17+da:.6@.17', dieu: 'sao*1.1+gio*1.2:.6', culi: 'kho', ngheo: 'tho*.9+tho*.6@.36+hum*.9:.4@.36', de: 'xet+xet*1.25@.24', co: 'nay+nay*1.25@.2', chung: 'la:.9+giay*.7:.6@.08+la*.8@.3', rua: 'nhao*.9+da:.5@.01+nhao*.75@.22+da*.9:.5@.23', nieu: 'boi+boi*.8:.7@.2', den: 'keng*.6:.6+keng*.8:.5@.12+keng*.5:.6@.26+lua*1.5:.25', thung: 'ket*.7+nuoc*.8:.3@.12+ket*.6@.32', muc: 'giot*.75+giot*.62@.2+nuoc*1.3:.2@.21', chuoi: 'bup*1.2+bup@.17+nhao*1.3:.3@.18', trau: 'nhao*1.4:.8+nhao*1.6:.8@.17', loa: 'alo+alo*1.02@.52+loa:.15', coc: 'ket*1.5+ket*1.8@.27', heo: 'xu+chuong*2.2:.3+xu*.9@.2+chuong*2:.3@.2', coi: 'ket*.6+da:.3+ket*.75@.28+da:.3@.28', mocau: 'vai*1.3+vai*1.1@.14+vai*1.25@.28', lac: 'gu', gieng: 'giot*.7+giot*.7:.5@.26+giot*.7:.25@.52+chieng*1.3:.12', phich: 'bong*.8+khi*1.1:.6@.05', rom: 'la*1.3+vai:.5@.1+la*1.1:.8@.26', voi: 'gom*.7:.7+hum@.1', tivi: 'loa+khi*.8:.4+loa*1.35@.2', phoi: 'vai*.9+vai*1.2:.8@.16+keng*.7:.2@.2', taudien: 'chuong*1.35:.7+chuong*1.35:.6@.22+xet*1.1:.3@.36', phongdat: 'hum*.85:.8+da*.8:.6@.08+trong*.7:.7@.22', roinuoc: 'trong*1.15:.7+trong*1.3:.7@.18+nuoc*1.2:.4@.28+go*1.5:.6@.36', sieuthuoc: 'boi*1.1:.8+boi*.9:.7@.22+khi*1.2:.5@.44', kemdao: 'loa*1.45:.6+loa*1.45:.6@.22+keng*1.6:.3@.42', matna: 'tac*1.15:.7+tac*1.25:.6@.18+hum*.9:.7@.42', ga0: 'tac', ga1: 'meo', ga2: 'quac' };
  // lúc tung từng kỹ năng: không phải thêm gì cho thú mới, tiếng chiêu thức tự chọn theo hệ và loại chiêu (TG ở dưới)
  function nau(ct, to, d = .5) {
    const y = moi(d + .35); hat = 1; for (let i = 0; i < ct.length; i++) hat = hat * 31 + ct.charCodeAt(i) & 65535; R = xuc(hat + 1); for (const k of ct.split('+')) { const m = /^([a-z]+)(?:\*([\d.]+))?(?::([\d.]+))?(?:@([\d.]+))?$/.exec(k); if (!m || !C[m[1]]) throw new Error('chất liệu lạ ' + k); C[m[1]](y, +(m[2] || 1), +(m[3] || 1), +(m[4] || 0)); }
    let n = y.length; while (n > 2000 && Math.abs(y[n - 1]) < .002) n--; return toVua(em(y.slice(0, n), .0006, min(.12, n / SR * .3)), to, .9);
  }
  // tiến hoá: ba giây rưỡi dâng dần, leng keng lấp lánh
  function dang() { const y = moi(3.7); [131, 196, 262, 392].forEach((f, i) => quet(y, { f, f1: f * 2, d: 3.6, a: .32 - i * .04, T: 99, vao: 3 - i * .4, song: bang([1, .45, .24, .12]), rung: .004, nr: 5 })); on(y, { f: 500, f1: 5200, q: 1.5, a: .54, T: .1, d: 3.6, vao: 3.4, hat: 5 }); R = xuc(9); rac(34, .24, 3.26, (s, u) => C.keng(y, [.5, .56, .67, .75, 1, 1.12][R() * 6 | 0] * (1 + u * 1.1), .14 + .24 * u, s)); return toVua(em(y, .02, .12), .21, .88); }
  return { T, KEU, C, nau, ten: () => [...Object.keys(T), 'tienhoa', ...Object.keys(KEU).map(k => 'keu_' + k)], lam: ten => ten === 'tienhoa' ? dang() : ten.startsWith('keu_') ? nau(KEU[ten.slice(4)], .185, 1) : nau(...T[ten]) };
}
const TIENG_LAM = taoTieng(DSP);

// ---- phát tiếng trong game ----
// lúc đòn chạm trong sân 3D, phần nghìn giây kể từ lúc ra chiêu, đo ở tốc độ thường. Chiêu mới chưa có ở đây thì lần đầu đoán, lần sau dùng số vừa đo
const CHAM = Object.fromEntries('quetduoi:718 mo:701 modong:701 maicheo:518 kepthan:668 dapmai:534 thoidat:501 saicanh:401 upthung:735 cangdo:785 khacten:701 luonvong:701 trongdong:735 tiengsao:701 nghiengnon:668 lacthung:451 monaplo:1119 biado:751 baove:1152 matthuyen:1286 nungchay:1670 muathao:952 bangvang:1202 danchim:885 phonggiay:1169 ganhgao:1102 rangno:818 chonoi:1136 ralo:1202 thagau:601 gautrong:685 tiengvong:484 vottrang:1202 quaybun:484 chammuc:668 phongvay:401 xinchu:551 nhaytrieu:534 vaymuc:785 songbuom:1553 muabut:1169 quangluoi:1169 congthap:1085 quatnan:480 loakinh:560 gioman:720 nuongmuc:1470 batnut:585 rotnuoc:551 giunhiet:701 soiuc:1470 bemang:735 nemvo:518 lanvuong:534 requan:868 votron:401 buoclat:701 nhumam:1069 quatla:451 goila:685 luytre:1971 rungbuong:952 mobanh:1102 tebuot:1353 dungneu:1269 catkhoanh:1002 rutrom:518 ramrom:701 trumrom:551 ngarom:1169 rere:568 uimom:785 nhieusong:384 boong:785 ranhe:501 lanlongloc:551 samdau:1269 dapheo:2171 hatkhuya:1269 xuban:885 gonap:585 voianda:701 mimmieng:468 dovoi:1486 cangom:635 govung:852 luoidai:451 trungmat:635 phahoi:818 nghienrang:785 giamsan:1002 xoicom:969 trongtroi:918 giucua:2104 daynieu:1804 kientroi:1887 menran:1119 gionrum:1169 muatrut:1419 votivi:668 nhieuhat:384 anten:735 dutsong:1169 huccuon:534 aloalo:568 vachda:568 tiendien:451 napsung:367 namgio:701 setsung:1019 caphuong:1269 batduoc:885 banhkhuc:1102 xepgiay:668 nemtan:551 nghienhat:701 bongngua:518 vongkhoi:534 xayhai:568 thapnen:685 omthan:367 dethot:568 demram:1236 demruc:1486 xaytoiben:969 lenden:1102 khoimu:1269 giatoi:1069 kepphoi:534 tayao:568 giatkep:668 bayday:885 phephay:668 quetvoi:685 hucnhe:468 quatnguoc:568 caymoi:484 dambun:551 keomo:635 nuocmat:802 moitrau:601 chintrau:1152 canhphuong:1202 trauve:1119 chemua:1169 quettrau:1269 cayruong:1035 taudien_chuong:560 taudien_xetdien:620 taudien_lenben:580 taudien_chayngang:680 taudien_luongdien:1180 phongdat_vovai:520 phongdat_dungtan:560 phongdat_daptay:620 phongdat_tuongdat:660 phongdat_quyenphap:1180 roinuoc_quatnuoc:560 roinuoc_giatday:580 roinuoc_teucuoi:620 roinuoc_haoman:680 roinuoc_rongphun:1220 sieuthuoc_rotnuoc:560 sieuthuoc_hamthuoc:580 sieuthuoc_xonghoi:640 sieuthuoc_sacba:680 sieuthuoc_doba:1180 kemdao_bopken:540 kemdao_phahoi:600 kemdao_giolanh:620 kemdao_dongthung:660 kemdao_kemong:1180 matna_cuoimim:540 matna_latmat:580 matna_muadem:640 matna_hoadia:680 matna_tuongco:1200'.split(' ').map(x => { const [k, v] = x.split(':'); return [k, +v]; }));
// tiếng riêng của đủ 144 kỹ năng: tên tiếng ky_... (nằm ở gói ky.js và ky2.js) và những chiêu dùng nó, số đi kèm là to nhỏ
const KY = {}; for (const [ten, l] of Object.entries({
  // --- 19 tiếng thật cũ (gói ky.js) ---
  lo: 'monaplo ralo nungchay demruc',
  song: 'songbuom quangluoi.9 nuocmat.7 lacthung.85 matthuyen chonoi thagau.8 gautrong.85 vottrang roinuoc_quatnuoc.9 roinuoc_rongphun gioman.95',
  tre: 'luytre dungneu upthung.9',
  sam: 'samdau setsung.95 muatrut taudien_xetdien.95 taudien_luongdien',
  da: 'giucua cayruong vachda.85 biado xayhai.85 xaytoiben phongdat_dungtan.9 phongdat_tuongdat',
  loc: 'baove quatnguoc.85 chintrau giatkep.8 thoidat.9 kemdao_giolanh.9 quatnan.9',
  giay: 'phonggiay xepgiay.85',
  canh: 'saicanh canhphuong luonvong.9 danchim ganhgao',
  vai: 'muathao chemua phephay.8 tayao.9 bayday matna_latmat.95',
  rom: 'goila.8 quatla.85 rungbuong keomo.8 rutrom.9 ramrom.9 trumrom ngarom mobanh',
  chieng: 'bangvang congthap demram tiengvong.85 matna_tuongco',
  chuong: 'lenden taudien_chuong taudien_lenben.85 taudien_chayngang',
  soi: 'phahoi.85 daynieu nuongmuc.9 rotnuoc.9 soiuc giunhiet.85 sieuthuoc_rotnuoc.9 sieuthuoc_hamthuoc.9 sieuthuoc_sacba',
  nhai: 'gionrum caymoi.85 moitrau.8 nghienrang.9 rangno.9',
  bang: 'tebuot kemdao_phahoi.9 kemdao_dongthung kemdao_kemong',
  xu: 'tiendien boong dapheo xuban',
  trong: 'trongtroi kientroi trongdong tiengsao_2 roinuoc_haoman matna_muadem.9 matna_hoadia',
  gia: 'nghienhat.85 giatoi',
  nhieu: 'nhieusong.9 votivi.9 nhieuhat dutsong anten.8',
  // --- 28 tiếng thật CC0 mới (gói ky2.js) phủ kín 100% kỹ năng và sửa chỗ lạc quẻ ---
  kep: 'kepthan.95 cangdo kepphoi.9',
  bun: 'quaybun.95 dambun.9 phongdat_daptay.9',
  nhay: 'phongvay.95 nhaytrieu roinuoc_teucuoi.95',
  re: 'bemang.9 requan.95 buoclat.95 roinuoc_giatday.9',
  mam: 'nhumam',
  ve: 'rere.9 ranhe hatkhuya',
  vung: 'govung.95 gonap.9 dapmai.95 mimmieng.9 phongdat_vovai.9',
  ran: 'cangom.95 menran',
  gam: 'giamsan trungmat.95 dethot.95 phongdat_quyenphap',
  sao: 'tiengsao',
  butve: 'quetduoi.9 chammuc.85 xinchu.9 muabut',
  khoi: 'vongkhoi.95 khoimu nemtan.9 omthan.9 sieuthuoc_xonghoi.95 sieuthuoc_doba',
  huc: 'hucnhe.9 huccuon.95 trauve batduoc lanvuong.9',
  nap: 'napsung',
  mo: 'mo.95 modong.95 nghiengnon.85',
  cat: 'catkhoanh',
  duc: 'khacten',
  xoi: 'xoicom.95',
  ngua: 'bongngua',
  diem: 'thapnen loakinh.95',
  cheo: 'maicheo.95',
  tet: 'vaymuc.95 quetvoi.9 quettrau voianda.95 dovoi',
  truot: 'nemvo.9 votron',
  loa: 'aloalo.95 caphuong kemdao_bopken.95',
  rao: 'namgio banhkhuc matna_cuoimim.9',
  luoi: 'luoidai',
  heo: 'uimom.95 lanlongloc',
  but: 'batnut',
})) for (const x of l.split(' ')) { const m = /^([a-z0-9_]+?)(\.\d+)?$/.exec(x); KY[m[1]] = [ten, +(m[2] || 1)]; }
// những chiêu mà tiếng đặc trưng nên ngân rõ ngay từ nhịp ra chiêu / phát hiệu (sáo diều, nạp sừng, thắp nến, loa phường, ve kêu...)
const KY_SOM = new Set('tiengsao napsung thapnen namgio banhkhuc aloalo caphuong rere ranhe hatkhuya trungmat nhumam dambun nghiengnon anten boong xoicom ganhgao ralo mobanh daynieu lenden chonoi vottrang moitrau canhphuong bangvang congthap giucua luytre upthung goila nuocmat gautrong keomo chemua trumrom giatkep trongdong nghienrang omthan giunhiet mimmieng taudien_chuong taudien_lenben taudien_chayngang phongdat_dungtan phongdat_tuongdat roinuoc_giatday sieuthuoc_hamthuoc sieuthuoc_xonghoi sieuthuoc_sacba kemdao_bopken matna_latmat matna_muadem matna_hoadia'.split(' '));
const TG = {
  cuoi: {}, roi: new WeakSet(), L: null, luot: {}, hoc: {}, bien: { tap: .02, dongy: 0, thuong: 0, tim: 0, len: 0, ghep: 0, luot: 0, thay: 0, up: 0, hoi: 0, bau: 0, qua: 0, duyen: 0, tot: 0, khien: .015, day: 0, xonghoa: 0, tienhoa: 0, dayno: 0, chieucuoi: 0 }, // L: chiêu đang diễn; bien: đổi cao thấp ngẫu nhiên bao nhiêu phần, 0 là giữ đúng giọng
  // phân tầng độ to (TiengThu.dep đã chuẩn hoá mẫu gốc theo nhóm nên bảng này chia tầng rõ: nút gọn < đòn thường < chí mạng/khắc hệ/vỡ khiên < chiêu cuối & thưởng)
  MUC: {
    tap: .92, lui: .9, mo: .94, dong: .92, bung: .96, gap: .94, lat: .94, trang: .98, la: .98,
    chon: 1.12, dongy: 1.24, khong: 1.05, deo: 1.14, doi: 1.12, an: 1.1, stamp: 1.18, phahoai: 1.1,
    xu: 1.26, thuong: 1.32, ren: 1.28, ghep: 1.32, tim: 1.26, len: 1.32, duyen: 1.34,
    dem: .96, lo: 1.08, vach: 1.14, khongco: 1.08, thay: 1.28, buoc0: .94, buoc1: .94, vap: 1.12, up: 1.28, thoat: 1.12, thoila: 1.16, nut: 1.2, xonghoa: 1.4, tienhoa: 1.22,
    tu_ho: 1.12, tu_lua: 1.08, tu_nuoc: 1.1, tu_dien: 1.14, tu_dat: 1.08, tu_gio: 1.12, tu_co: 1.12, vut: 1.15, vut_to: 1.22,
    trung_x: 1.12, trung_lua: 1.14, trung_dat: 1.16, trung_nuoc: 1.18, trung_gio: 1.2, trung_dien: 1.22, trung_co: 1.2, dam: 1.12,
    trung_x_to: 1.26, trung_lua_to: 1.28, trung_dat_to: 1.3, trung_nuoc_to: 1.28, trung_gio_to: 1.3, trung_dien_to: 1.32, trung_co_to: 1.3,
    cuoi_lua: 1.36, cuoi_dat: 1.38, cuoi_nuoc: 1.36, cuoi_dien: 1.38, cuoi_gio: 1.36, cuoi_co: 1.38,
    chi: 1.38, khac: 1.42, do: 1.26, vokhien: 1.38, ne: 1.26,
    hoi: 1.24, hoi_to: 1.34, khien: 1.24, khien_to: 1.32, tot: 1.2, tot_to: 1.28, nhanh: 1.2, sach: 1.24,
    xau: 1.14, cham: 1.14, nutgiap: 1.24, cay: 1.16, nghen: 1.14, ngu: 1.12, dot: 1.22, uot: 1.2, te: 1.26,
    dayno: 1.28, guc: 1.32, day: 1.32, net: 1.24, luot: 1.2, vong: 1.28, qua: 1.26, bau: 1.34, chieucuoi: 1.34,
    ky_trong: 1.28, ky_sam: 1.34, ky_gia: 1.28, ky_chieng: 1.34, ky_da: 1.3, ky_canh: 1.26, ky_soi: 1.26, ky_tre: 1.28, ky_loc: 1.28, ky_vai: 1.26, ky_song: 1.3, ky_chuong: 1.34, ky_lo: 1.32, ky_nhai: 1.26, ky_bang: 1.34, ky_rom: 1.26, ky_xu: 1.32, ky_giay: 1.24, ky_nhieu: 1.26,
    ky_kep: 1.32, ky_bun: 1.3, ky_nhay: 1.3, ky_re: 1.28, ky_mam: 1.32, ky_ve: 1.3, ky_vung: 1.34, ky_ran: 1.34, ky_gam: 1.36, ky_sao: 1.32, ky_butve: 1.28, ky_khoi: 1.28, ky_huc: 1.34, ky_nap: 1.32, ky_mo: 1.3, ky_cat: 1.34, ky_duc: 1.34, ky_xoi: 1.3, ky_ngua: 1.32, ky_diem: 1.3, ky_cheo: 1.32, ky_tet: 1.3, ky_truot: 1.34, ky_loa: 1.32, ky_rao: 1.32, ky_luoi: 1.34, ky_heo: 1.32, ky_but: 1.36,
  },
  // độ vang sân đình tách tầng mạnh: nút bấm gọn nhẹ (0.14-0.24), đòn thường vang rõ (0.48-0.56), đòn nặng/chí mạng/khắc hệ/vỡ khiên ngân rộng (0.8-0.95), chiêu cuối/hồi/thưởng/duyên/tiến hoá vang dài rực rỡ (0.98-1.15)
  VANG: {
    tap: .14, lui: .14, lat: .16, buoc0: .16, buoc1: .16, dem: .18, mo: .2, dong: .18, bung: .22, gap: .2, chon: .28, khong: .22, an: .2, deo: .32, doi: .28, vach: .26, ne: .38, vut: .32, net: .46,
    dongy: .48, xu: .66, luot: .52, stamp: .52, ren: .82, dam: .44, do: .64, vut_to: .54,
    chi: .92, khac: .88, vokhien: .96, hoi: .84, hoi_to: 1.06, khien: .8, khien_to: 1.02, tot: .68, tot_to: .9, nhanh: .66, sach: .74,
    dayno: .86, guc: .82, day: .98, qua: .86, bau: 1.1, vong: 1.02, chieucuoi: 1.06,
    thuong: 1.04, ghep: 1.02, tim: .88, len: 1.04, duyen: 1.12, thay: .84, up: .84, nut: .72, xonghoa: 1.15, tienhoa: .92,
    ky_chieng: 1.08, ky_chuong: 1.08, ky_trong: .92, ky_sam: 1.1, ky_song: .9, ky_bang: .94, ky_da: .84, ky_loc: .86,
    ky_sao: 1.04, ky_gam: .96, ky_vung: .9, ky_ran: .9, ky_duc: .92, ky_loa: .96, ky_rao: .98, ky_mam: .9, ky_xoi: .88, ky_diem: .88, ky_nap: .9, ky_ve: .84, ky_but: .82, ky_cheo: .86, ky_nhay: .84, ky_huc: .82, ky_cat: .8, ky_kep: .74, ky_luoi: .78, ky_truot: .82, ky_ngua: .8, ky_heo: .76, ky_bun: .76, ky_tet: .76, ky_khoi: .84, ky_re: .78, ky_mo: .74, ky_butve: .78,
  },
  muc(ten) { return this.MUC[ten] || (ten.startsWith('keu_') ? 1.18 : 1); },
  vang(ten) {
    if (this.VANG[ten] != null) return this.VANG[ten];
    if (ten.startsWith('cuoi_')) return 1.08;
    if (/_to$/.test(ten)) return .84;
    if (ten.startsWith('trung_')) return .52;
    if (ten.startsWith('tu_')) return .42;
    if (ten.startsWith('ky_')) return .78;
    if (ten.startsWith('keu_')) return .48;
    return .42;
  },
  // tiếng có nhiều bản thu thì xoay vòng cho khỏi chán tai
  ban(ten) { const n = /^trung_.*_to$/.test(ten) || ten === 'vut' ? 2 : /^trung_/.test(ten) || ten === 'dam' ? 3 : 0; if (!n) return ten; const i = this.luot[ten] = ((this.luot[ten] || 0) + 1) % n; return ten + (i + 1); },
  // chưa có tiếng thu thì dùng tiếng tổng hợp nào, '' là im
  thay(ten) { const T = TIENG_LAM.T; if (T[ten] || ten === 'tienhoa' || ten.startsWith('keu_')) return ten; const m = /^cuoi_(.*)/.exec(ten); if (m) return 'trung_' + m[1] + '_to'; const k = ten.replace(/_to$/, ''); return T[k] ? k : { dongy: 'chon', thuong: 'xu', vut: 'ne', khac: 'chi', nhanh: 'tot', cham: 'xau', nutgiap: 'vokhien', cay: 'xau', nghen: 'xau', uot: 'trung_nuoc' }[k] || ''; },
  /* phát tiếng ten. o: v, pan, nhanh, vang, uu (không bị bỏ), tre (giây).
     den: chỗ chạm của tiếng phải rơi đúng sau bấy nhiêu giây. Tiếng lấy đà dài hơn thì vào giữa chừng, ngắn hơn thì đợi rồi mới kêu.
     het: sau bấy nhiêu giây thì tắt hẳn, nhường chỗ cho tiếng khác.
     Cùng một tiếng dồn dập quá 45 phần nghìn giây thì bỏ bớt */
  phat(ten, o = {}) {
    const ac = Am.ac; if (!ac || !Am.mucTieng()) return; if (ac.state !== 'running') { if (ac.state !== 'suspended' || o.lai || document.hidden) return; const h = Date.now(), p = ac.resume(); if (p && p.then) p.then(() => { if (Date.now() - h < 350) this.phat(ten, Object.assign({}, o, { lai: 1 })); }, () => {}); return; }
    const k = this.ban(ten), g0 = Am.gio(), t = g0 + (o.den || 0) + (o.tre || 0); if (Math.abs(t - (this.cuoi[k] || -9)) < .045) return; this.cuoi[k] = t; const r = this.bien[ten.split('_')[0]], nh = (o.nhanh || 1) * (1 + (Math.random() * 2 - 1) * (r == null ? .035 : r));
    if (ten === 'thuong' || ten === 'duyen' || ten === 'ghep' || ten === 'len' || ten === 'bau') Am.nho(.56, .75, .016, .28);
    const v0 = (o.v == null ? 1 : o.v) * this.muc(ten), vg = o.vang != null ? o.vang : this.vang(ten);
    const choi = b => { const g = Am.gio(), co = o.den != null; if (o.den > 0 ? t - g < .06 : g - t > .12) return; const s = t - (co ? (b.moc || 0) / nh : 0), bo = Math.max(0, g - s); Am.keu(b, Object.assign({}, o, { v: v0, vang: vg, t: Math.max(s, g), nhanh: nh, tu: (b.dau || 0) + (co ? bo * nh : 0), vao: co && bo > .004 ? o.den > 0 ? .03 : Math.min(.025, .004 + bo * .25) : 0 })); };
    if (TiengThu.co(k) && TiengThu.khi(k, choi)) return; const c = this.thay(ten); if (c && !(o.den > 0)) Am.khi('tg ' + c, choi);
  },
  // lần chạm đầu: mở sẵn gói nút, làm sẵn tiếng tiến hoá
  san() { if (this.xong || !Am.ac) return; this.xong = 1; this.nut(); Am.xep(['tg tienhoa']); },
  nut() { TiengThu.san(TiengThu.TEP.nut ? TiengThu.TEP.nut[2].split(' ') : []); },
  can(g) { if (Am.mucTieng() && TiengThu.TEP[g]) TiengThu.san(TiengThu.TEP[g][2].split(' ')); },
  // những tiếng một trận cần, theo hệ và chiêu của sáu con
  cuaTran(us) { const l = new Set(TiengThu.TEP.tran ? TiengThu.TEP.tran[2].split(' ') : []); for (const u of us) { const el = SPECIES[u.id].el; for (const t of TiengThu.TEP[el] ? TiengThu.TEP[el][2].split(' ') : []) l.add(t); for (const k of u.kn || knOf(u.id, u.evo)) { const y = KY[k] || KY[muonKN(k)]; if (y) l.add('ky_' + y[0]); } } return [...l]; },
  sanTran(us) { this.L = null; if (!Am.mucTieng()) return; TiengThu.san(this.cuaTran(us)); if (Am.ac) Am.xep([...new Set(us.map(u => 'tg keu_' + u.id))]); },
  // lúc rảnh ngoài menu: tải trước gói tiếng của trận kế tiếp, chưa mở nén
  truoc() { if (!Am.mucTieng()) return; const at = Math.min(S.clear, STAGES.length - 1), l = this.cuaTran([...S.team.map(id => ({ id, evo: S.own[id].evo })), ...foesFor(at)]); for (const g of new Set(l.map(t => TiengThu.cua[t]))) TiengThu.tai(g).catch(() => {}); },
  // tiếng kêu của một con
  keu(id, o) { if (TIENG_LAM.KEU[id]) this.phat('keu_' + id, o); },
  ben: u => u && u.side ? .42 : -.42,

  // ---- sự kiện của luật trận (engine.js) thành tiếng, dùng chung cho trận 2D và 3D ----
  NGAY: { round: 1, turn: 1, skip: 1, burn: 1, heal: 1, shield: 1, fx: 1, delay: 1, no: 1, net: 1, dmg: 1, clean: 1, pha: 1, keo: 1, ht: 1, day: 1, ko: 1 }, // những sự kiện kêu ngay khi trận 2D diễn tới; đòn đánh thì chờ lúc chạm
  FXT: { bong: 'dot', uot: 'uot', te: 'te', ngu: 'ngu', cham: 'cham', nut: 'nutgiap', cay: 'cay', nghen: 'nghen', nhanh: 'nhanh' }, // trạng thái nào kêu tiếng nào, không có thì tốt: tot, xấu: xau
  f(ten, u, o = {}) { this.phat(ten, Object.assign(u ? { pan: this.ben(u) } : {}, o, o.tre ? { tre: o.tre / TS } : null)); },
  // bao lâu nữa thì đòn chạm, giây
  lucCham(e) { const d = KN[e.c], b = e.u.side; return (Am.t3 ? this.hoc[muonKN(e.c)] || CHAM[muonKN(e.c)] || 520 : (d.ult ? b ? 620 : 420 : b ? 430 : 200) + (d.suc ? d.k === 'c' ? 200 : 340 : 130)) / 1e3 / TS; },
  // ra chiêu: lấy đà theo hệ, đà hết đúng lúc đòn chạm. Chiêu phát hiệu/hỗ trợ/hiệu lệnh cho tiếng đặc trưng ngân sớm để nghe rõ tên chiêu ngay lúc tung
  ra(e) {
    const d = KN[e.c], u = e.u, den = this.lucCham(e), ky = KY[e.c] || KY[muonKN(e.c)]; this.L = { c: e.c, d, he: u.el, ky, t: Am.ac ? Am.gio() : 0, t3: Am.t3, n: 0, da: {} };
    if (d.ult) { Am.nho(.32, den, .016, .3); this.f('chieucuoi', null, { uu: 1, het: den, vang: 1.06 }); this.keu(u.id, { pan: this.ben(u), tre: .14, v: 1.12, het: den }); }
    if (!d.suc) {
      this.f('tu_ho', u, { den, v: ky ? .78 : 1 });
      if (ky && KY_SOM.has(muonKN(e.c))) { this.L.daKy = 1; this.f('ky_' + ky[0], u, { v: ky[1] * (d.ult ? 1.16 : 1.06), tre: d.ult ? .12 : .04, uu: 1 }); }
      return;
    }
    const cong = d.k === 'c', el = TiengThu.TEP[u.el] ? u.el : 'dat'; this.f('tu_' + el, u, { den, v: d.ult ? 1.22 : d.n ? .74 : cong ? .82 : 1.0 });
    if (cong) this.f(d.ult ? 'vut_to' : 'vut', u, { pan: this.ben(u) * .35, den: den - .015 });
    if (ky && KY_SOM.has(muonKN(e.c))) { this.L.daKy = 1; this.f('ky_' + ky[0], u, { v: ky[1] * (d.ult ? 1.16 : 1.05), tre: Math.max(.02, den * .32), uu: !!d.ult }); }
  },
  // kết quả đầu tiên của chiêu: ghi lại lúc chạm thật, rồi bật tiếng riêng của chiêu rõ nét ngay nhịp chạm (căn đúng mốc nếu mẫu có khúc lấy đà)
  dau(L, u) {
    if (!L || L.xong) return; L.xong = 1;
    if (L.t3 && Am.ac) { const ms = (Am.gio() - L.t) * 1e3 * TS; if (ms > 150 && ms < 3500) this.hoc[muonKN(L.c)] = ms; }
    if (L.ky && !L.daKy) {
      L.daKy = 1;
      const ten = 'ky_' + L.ky[0], tho = TiengThu.tho[ten], coMoc = tho && tho[1] > 0;
      const o = { v: L.ky[1] * (L.d.ult ? 1.18 : 1.08), uu: 1 };
      if (coMoc) o.den = 0; else o.tre = L.d.ult ? .022 : .006;
      this.f(ten, u, o);
    }
  },
  // đòn trúng: thường, nặng (chí mạng), chiêu cuối. Vừa giữ lực hệ + độ vang, vừa chừa khoảng thoáng cho tiếng riêng của chiêu bật rõ; đòn nhiều nhát cho tiếng riêng nảy nhịp theo
  trung(e) {
    const L = this.L, n = L ? L.n++ : 0, v = e.v, d = L && L.d || {};
    if (e.mul === 0) { this.f('khong', v, { den: 0, v: .85 }); if (n === 0) this.dau(L, v); return; }
    const el0 = e.el || 'x', el = el0 === 'x' || TiengThu.TEP[el0] ? el0 : 'x', chan = !e.real && e.sh, cuoi = d.ult && !n && el !== 'x', coKy = !!(L && L.ky), k = (e.mul < 1 ? .72 : 1) * (n ? .76 : 1) * (chan ? .52 : 1), o = { den: 0, v: k * (coKy && !cuoi ? .88 : 1), nhanh: (e.mul < 1 ? .87 : 1) * (1 + .045 * Math.min(4, n)) };
    if (chan) this.f('do', v, { uu: 1, v: n ? .85 : 1.05 });
    if (cuoi) {
      Am.nho(.18, 1.35, .014, .36);
      this.f('cuoi_' + el, v, Object.assign({}, o, { uu: 1, pan: this.ben(v) * .28, vang: 1.1 }));
      this.f('trung_' + el + '_to', v, Object.assign({}, o, { uu: 1, pan: -this.ben(v) * .36, tre: .03, v: k * .58, nhanh: .96, vang: .95 }));
    } else {
      if (!n) Am.nho(e.big || e.crit || e.mul > 1 ? .36 : .68, e.big || e.crit || e.mul > 1 ? .48 : .2, .014, e.big ? .28 : .2);
      this.f('trung_' + el + (e.big ? '_to' : ''), v, Object.assign({}, o, { uu: e.big || e.crit }));
    }
    if (!chan) {
      if (el === 'x' && L) this.f('trung_' + L.he, v, { den: 0, v: k * .52, pan: this.ben(v) * .65 });
      if (d.k === 'c' || el === 'gio') this.f('dam', v, { den: 0, pan: this.ben(v) * .55, v: k * (d.k !== 'c' ? .36 : el === 'x' ? .88 : el === 'gio' ? .44 : el === 'co' ? .64 : .66) });
      else if (!n) this.f('dam', v, { den: 0, pan: this.ben(v) * .5, v: k * (cuoi ? .58 : e.big ? .48 : .36), nhanh: .94 });
    }
    if (e.crit) this.f('chi', v, { tre: .012, uu: 1, pan: this.ben(v) * .58, v: n ? .88 : 1.15, vang: .94 });
    if (e.mul > 1 && !(L && L.da.khac)) { if (L) L.da.khac = 1; this.f('khac', v, { tre: .042, uu: 1, pan: -this.ben(v) * .28, v: 1.14, vang: .9 }); }
    if (n === 0) this.dau(L, v);
    else if (coKy && n <= 2 && (d.lan > 1 || d.to === '2' || /^r\d$/.test(d.to || ''))) {
      this.f('ky_' + L.ky[0], v, { v: L.ky[1] * .76, nhanh: 1 + .055 * n, tre: .006 });
    }
  },
  // hồi máu, khiên, trạng thái: mỗi thứ một lần cho cả chiêu, cả đội cùng được thì tiếng rộng hơn
  phu(ten, u, id) {
    const L = this.L, d = L && L.d, danh = d && d.suc; if (L) { if (L.da[id]) return; } const sau = L && (L.da.hoi || L.da.khien) && id !== 'hoi'; if (L) L.da[id] = 1; this.dau(L, u); const to = d && !danh && d.to === 'A' && /^(hoi|khien|tot)$/.test(ten);
    this.f(ten + (to ? '_to' : ''), u, { v: danh || !L ? .72 : sau ? .76 : 1.05, tre: danh ? .14 : sau ? .2 : 0, pan: to ? 0 : this.ben(u) });
  },
  kien(e) { if (this.roi.has(e)) return; this.roi.add(e); try { this.kien_(e); } catch (x) { Am.ghiLoi('tiếng trận', x); } }, // tiếng hỏng thì trận vẫn phải chạy
  kien_(e) {
    const f = (t, u, o) => this.f(t, u, o);
    switch (e.t) {
      case 'card': return this.ra(e);
      case 'hit': return this.trung(e);
      case 'miss': if (this.L) this.L.n++; f('ne', e.v, { den: 0 }); return this.dau(this.L, e.v);
      case 'burn': return f(e.doc ? 'xau' : 'dot', e.v);
      case 'heal': return e.h > 0 ? this.phu('hoi', e.v, 'hoi') : 0;
      case 'shield': return this.phu('khien', e.v, 'khien');
      case 'fx': return e.off ? 0 : this.phu(this.FXT[e.id] || (FX[e.id] && FX[e.id].xau ? 'xau' : 'tot'), e.v, 'fx ' + (this.FXT[e.id] || (FX[e.id] && FX[e.id].xau ? 'xau' : 'tot')));
      case 'clean': return this.phu('sach', e.v, 'sach');
      case 'delay': return this.phu('cham', e.v, 'cham');
      case 'keo': return this.phu('nhanh', e.v, 'nhanh');
      case 'skip': return f(e.id === 'te' ? 'te' : 'ngu', e.u);
      case 'no': return e.d > 0 && e.no >= NO_MAX && e.no - e.d < NO_MAX ? f('dayno', e.u, { tre: .05 }) : 0;
      case 'net': return f('net', e.u);
      case 'dmg': return f('trung_' + (e.el || 'x'), e.v, { den: 0, v: .78 });
      case 'pha': Am.nho(.36, .52, .014, .26); return f('vokhien', e.v, { uu: 1, tre: .025 });
      case 'day': Am.nho(.42, .95, .018, .3); return f('day', e.v, { uu: 1 });
      case 'ko': Am.nho(.4, .55, .016, .28); f('guc', e.v, { tre: .09, uu: 1 }); return this.keu(e.v.id, { pan: this.ben(e.v), tre: .14, v: .88, nhanh: .74 });
      case 'turn': this.L = null; return !e.u.side && scr.auto === false ? f('luot', null, { tre: .05 }) : 0;
      case 'round': this.L = null; return e.n > 1 ? f('vong') : 0;
      case 'ht': return f(QUA[e.k] ? 'qua' : 'bau', null, { uu: 1 });
    }
  },
  // sân 3D gọi tiếng theo tên chung chung; thay bằng tiếng theo từng sự kiện
  noi3d(N) { if (!N || N.coTieng) return; N.coTieng = 1; N.am = () => {}; const m = N.mot, d = N.dienKN, an = f => { try { f(); } catch (e) { Am.ghiLoi('tiếng trận', e); } }; N.mot = function (e, o) { an(() => TG.kien(e)); return m.call(this, e, o); }; N.dienKN = function (e, s) { an(() => { Am.t3 = 1; TG.kien(e); Am.t3 = 0; }); return d.call(this, e, s); }; },
};
// nút bấm: một lần chạm có thể gọi mấy tiếng một lúc (chạm, đóng bảng, chuyển màn). Gom lại, chỉ giữ tiếng nói rõ việc vừa làm
const TIENG_NUT = { tap: 1, lui: 1, mo: 1, dong: 1, chon: 1, dongy: 1, khong: 1, trang: 1, lat: 1 }; let nutCho = null;
function xaNut() { const l = new Set(nutCho.l), rieng = nutCho.rieng; nutCho = null; if (l.size > 1 || rieng) l.delete('tap'); if (l.size > 1 || rieng) l.delete('dong'); if (rieng) { l.delete('dongy'); l.delete('chon'); } for (const n of l) TG.phat(n, { uu: 1 }); }
function sfx(n, o) { try { if (TIENG_NUT[n] && !o) { if (!nutCho) { nutCho = { l: [], rieng: 0 }; Promise.resolve().then(() => { try { xaNut(); } catch (e) { nutCho = null; Am.ghiLoi('nút', e); } }); } nutCho.l.push(n); return; } if (nutCho && !(o && o.tre)) nutCho.rieng = 1; TG.phat(n, o); } catch (e) { Am.ghiLoi('tiếng ' + n, e); } }
function audioWake() { try { Am.day(); TG.san(); } catch (e) { Am.ghiLoi('chạm', e); } }
TiengThu.dung();
{ const m = Tran3D.mo, t = Tran3D.truoc; Tran3D.mo = function (M) { const r = m.call(this, M); try { TG.noi3d(M && M.SAN); } catch (e) {} return r; }; Tran3D.truoc = async function () { await t.call(this); const n = navigator.connection; if (!(n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) && scr.name !== 'battle') TG.truoc(); }; }
setTimeout(() => { try { if (Am.mucTieng()) TG.nut(); } catch (e) {} }, 1200); // gói nút tải lúc trang vừa yên, để lần chạm đầu đã có tiếng thật
document.addEventListener('visibilitychange', () => Am.an(document.hidden));
