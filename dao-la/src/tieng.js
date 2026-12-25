// ===== Tiếng động =====
/* Mỗi tiếng là một công thức ngắn: 'chất liệu*cao thấp:to nhỏ@lúc nào', nối nhau bằng dấu cộng. Ví dụ 'gom*1.2:.5+nuoc@.1' là cú gõ gốm hơi cao, nhẹ, rồi tiếng nước sau 0,1 giây.
   Chất liệu nằm trong taoTieng, tổng hợp bằng mã. Hàm này không dùng gì ngoài DSP vì chữ của nó còn chạy ở luồng phụ */
function taoTieng(D) {
  const { moi, chum, on, quet, em, toVua, bang, xuc, Loc, SR, kep, doc } = D, { pow, max, min, sin, PI, exp } = Math, CUA = bang(Array.from({ length: 14 }, (_, k) => 1 / (k + 1))), VUONG = bang(Array.from({ length: 9 }, (_, k) => k % 2 ? 0 : 1 / (k + 1)));
  let R = xuc(1), hat = 1; const nho = () => { hat = hat * 7 + 13 & 65535; return hat; };
  // rắc n hạt trong khoảng d giây kể từ t
  const rac = (n, t, d, f) => { for (let i = 0; i < n; i++) f(t + d * (i + R() * .9) / n, i / n); };
  // giọng: nguồn răng cưa qua hai cộng hưởng miệng, A và B là hai chỗ mở miệng đầu và cuối [thấp, cao]
  function giong(y, t, d, f, f1, A, B, a = 1, khan = 0) { const i0 = t * SR | 0, n = min(y.length - i0, d * SR | 0), L = new Loc(A[0], 7), M = new Loc(A[1], 9); let ph = 0, q = f / SR; for (let i = 0; i < n; i++) { const u = i / n; if (i % 32 === 0) { q = f * pow(f1 / f, u) * (1 + .012 * sin(u * d * 37)) / SR; L.dat(A[0] + (B[0] - A[0]) * u, 7); M.dat(A[1] + (B[1] - A[1]) * u, 9); } ph += q; const x = doc(CUA, ph) * (1 - khan) + (R() * 2 - 1) * khan, e = min(1, u * 9) * min(1, (1 - u) * 5); y[i0 + i] += a * e * (L.buoc(x).bp * 1.1 + M.buoc(x).bp * .7); } }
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
  const KEU = { cualo: 'go*1.9:.8+go*1.7:.8@.13+lua*1.4:.2@.05', thoiloi: 'giot*.6+nuoc*1.2:.4@.02+giot*.5@.25+nuoc:.4@.27', mang: 'ket*1.2:.9+la:.4@.05+ket*1.35:.9@.28', vere: 're+re*1.06@.38', nghe: 'gom*.45+da:.6+gom*.4@.17+da:.6@.17', dieu: 'sao*1.1+gio*1.2:.6', culi: 'kho', ngheo: 'tho*.9+tho*.6@.36+hum*.9:.4@.36', de: 'xet+xet*1.25@.24', co: 'nay+nay*1.25@.2', chung: 'la:.9+giay*.7:.6@.08+la*.8@.3', rua: 'nhao*.9+da:.5@.01+nhao*.75@.22+da*.9:.5@.23', nieu: 'boi+boi*.8:.7@.2', den: 'keng*.6:.6+keng*.8:.5@.12+keng*.5:.6@.26+lua*1.5:.25', thung: 'ket*.7+nuoc*.8:.3@.12+ket*.6@.32', muc: 'giot*.75+giot*.62@.2+nuoc*1.3:.2@.21', chuoi: 'bup*1.2+bup@.17+nhao*1.3:.3@.18', trau: 'nhao*1.4:.8+nhao*1.6:.8@.17', loa: 'alo+alo*1.02@.52+loa:.15', coc: 'ket*1.5+ket*1.8@.27', heo: 'xu+chuong*2.2:.3+xu*.9@.2+chuong*2:.3@.2', coi: 'ket*.6+da:.3+ket*.75@.28+da:.3@.28', mocau: 'vai*1.3+vai*1.1@.14+vai*1.25@.28', lac: 'gu', gieng: 'giot*.7+giot*.7:.5@.26+giot*.7:.25@.52+chieng*1.3:.12', phich: 'bong*.8+khi*1.1:.6@.05', rom: 'la*1.3+vai:.5@.1+la*1.1:.8@.26', voi: 'gom*.7:.7+hum@.1', tivi: 'loa+khi*.8:.4+loa*1.35@.2', phoi: 'vai*.9+vai*1.2:.8@.16+keng*.7:.2@.2', ga0: 'tac', ga1: 'meo', ga2: 'quac' };
  // lúc tung từng kỹ năng: nghe ra được nó làm bằng gì
  const KN_ = {
    kepthan: 'go*1.8:.7+lua*1.2:.7@.05', cangdo: 'sat*.9:.7+lua:.9@.04', monaplo: 'sat*.7:.6+khi:.5@.05+lua*.8@.08', nungchay: 'lua*.6+boi*.7:.7@.1+lua*.9@.3', ralo: 'sat*.8:.5+khi:.5@.05+chuong*1.2:.4@.2',
    quaybun: 'nhao*.7+dat*1.3:.5@.05', phongvay: 'vut*1.4:.8+nuoc*1.2:.7@.05', nhaytrieu: 'nay*.8:.5+nuoc*.8@.16', songbuom: 'gio*.8+nuoc*.6@.1+nuoc*.8:.8@.35', quangluoi: 'vut*.7+rung*1.4:.5@.1+nuoc:.6@.25',
    bemang: 'tre*.9:.8+la:.6@.03', requan: 'ket*.8:.7+dat*1.3:.6@.08', nhumam: 'nay*1.3:.5+la*1.3:.5@.1+keng*.75:.3@.2', luytre: 'tre*.7+tre*.85@.08+tre@.16+la@.2', dungneu: 'tre*.6+chuong*1.5:.4@.15+keng*.8:.4@.25+vai@.3',
    rere: 're', nhieusong: 're*1.3:.7+loa*1.5:.7@.1+xet:.5@.2', ranhe: 're*.95+re*1.05@.2+re*1.1:.8@.4', samdau: 'set*.8+re:.4@.4', hatkhuya: 'loa*.8:.6+re*.8@.1+re*1.2@.35+chuong*.75:.3@.5',
    cangom: 'nhai*.8+gom*.7:.8@.06', trungmat: 'hum*.8+keng*.5:.4@.2', giamsan: 'dat+da*.8:.8@.02+dat*.9:.8@.18', giucua: 'go*.45+da*.6@.03+chieng:.6@.1', menran: 'gom*.6+gom*.8@.06+gom*1.1@.13+gom*1.5@.21+gom*2:.7@.3',
    quetduoi: 'vai*1.3+vut*1.2:.6@.06', thoidat: 'gio*1.1+vai:.5@.2', tiengsao: 'sao+sao*1.335:.7@.3', baove: 'gio*.6+gio*.9@.2+gio*1.3@.45+vai:.7@.3', phonggiay: 'giay+giay*1.2@.14+vut*1.5@.32',
    nemtan: 'vut:.7+lua*1.5:.6@.1', vongkhoi: 'tho*.8+tho*1.1:.8@.2', omthan: 'da*1.3:.4+lua*.8:.7@.05', demruc: 'lua*.6+lua*.9@.2+lua*1.2@.4', khoimu: 'tho*.6+khi*.6:.8@.15+tho*.8@.4',
    hucnhe: 'bup*.9+hum:.4', dambun: 'nhao*.6+boi*.8:.6@.1', nuocmat: 'nuoc*1.1:.7+giot:.6@.25+giot*1.3:.5@.4', trauve: 'hum*.7+dat*.9@.2+dat*.8@.42+chuong*.6:.3@.3', cayruong: 'ket*.5:.6+dat@.1+dat*.85@.3+dat*1.1:.7@.45',
    huccuon: 'bup+go*.7:.6@.02', vachda: 'vut*.8:.6+da*.8@.14+da*1.1:.6@.22', napsung: 'xet*.7:.7+hut:.6@.05', setsung: 'xet*.8+set@.18+set*1.2:.8@.42', batduoc: 'vut+xet@.1+vut*1.2@.22+xet*1.2@.32',
    mo: 'go*2.1:.8+giot:.3@.03', saicanh: 'vai*.8+vai:.8@.16', nghiengnon: 'vai*1.4:.5+hut*.8:.4@.05', muathao: 'vai*1.2+keng*.7:.3@.05+vai*1.4@.2+vai*1.6@.38', ganhgao: 'ket*.9:.5+ket:.5@.2+chuong:.4@.3+chuong*1.335:.4@.42',
    lanvuong: 'bup*.7+la:.5@.02+bup*.75@.18', buoclat: 'ket*1.3:.6+vut*1.3:.5@.1', goila: 'la+giay*.8:.6@.15', mobanh: 'giay:.7+khi*.8:.5@.1+chuong*.89:.5@.25', catkhoanh: 'vut*1.4+nhao*.9@.12+go*.8:.6@.16',
    dapmai: 'da*.6+gom*.4:.7', khacten: 'nhai*1.4:.6+gom*1.1:.6@.08+gom*1.2:.6@.18', biado: 'da*.5:.8+dat*.8@.14+da*.7@.2', bangvang: 'chieng+trong*1.1:.7+trong*1.1:.7@.2+chuong*1.5:.3@.35', congthap: 'da*.5+da*.6@.14+da*.7@.28+chieng*.75:.8@.3',
    govung: 'sat*.75:.8+gom*.6:.5@.02', phahoi: 'khi*.8+tho:.6', xoicom: 'go*1.1:.6+go*1.2:.6@.12+khi*.6:.4@.05', daynieu: 'boi:.7+go*.9:.5@.2+chuong*.89:.5@.25+chuong*1.12:.5@.37', gionrum: 'nhai*.8+nhai*1.1@.13+gom*.9:.5@.2+lua:.7@.1',
    xepgiay: 'giay*.9+giay*1.2:.8@.13', bongngua: 'bup*1.3:.6+bup*1.1:.6@.1+bup*1.3:.6@.2+lua*1.4:.4', thapnen: 'nhai*1.8:.3+lua*1.6:.5@.05+keng*.6:.4@.2', demram: 'chieng*1.2:.6+keng*.75:.5@.15+keng*.9:.5@.3+keng:.5@.45', lenden: 'keng*.5:.5+keng*.6:.5@.1+keng*.67:.5@.2+keng*.8:.5@.3+keng:.5@.4+lua*1.3:.3',
    maicheo: 'go*.7+nuoc*1.2:.6@.04', upthung: 'bup*.6+tre*.5:.8@.02+giot*.6:.4@.15', lacthung: 'ket*.6:.6+nuoc*.8@.08+nuoc*1.1:.8@.3', matthuyen: 'keng*.5:.6+hut*.8:.6@.05+nuoc*.7@.35', chonoi: 'alo*1.2:.4+go*1.2:.5@.1+nuoc:.6@.15+chuong*1.335:.4@.35',
    chammuc: 'giot*.6+giot*.8:.7@.12', xinchu: 'giay*.7:.7+nhao*1.1:.6@.08+giot*.7:.5@.2', vaymuc: 'vut:.7+nuoc*1.3@.08', muabut: 'vut*.9+vut*1.1@.16+vut*1.3@.32+giot*.5@.45', nuongmuc: 'lua*.9:.9+khi*1.1:.7@.1+boi*1.2:.5@.2',
    nemvo: 'vut*1.2:.6+nhao*1.2@.12', votron: 'nhao*1.5+nay*1.4:.6@.08', quatla: 'vut*.6+la*.9@.08+go*.6:.6@.12', rungbuong: 'la+bup@.15+bup*.9@.27+bup*1.1@.4+bup*.8@.52', tebuot: 'khi*1.4:.6+keng*1.2:.5@.1+keng*1.5:.4@.2+gom*1.6:.4@.3',
    quetvoi: 'nhao+giay*.7:.5@.05', caymoi: 'nhai:.7+khi*1.3:.5@.12', moitrau: 'giay*.9:.6+chuong*1.12:.4@.12', canhphuong: 'vai+vai*1.2:.8@.15+sao*1.2:.5@.1+chuong*1.335:.4@.35', quettrau: 'nhao*.8+nhao*.6@.15+dat*1.2:.6@.2',
    aloalo: 'alo+loa:.4', tiendien: 'loa*1.1:.7+xu@.12+xet:.4@.2', namgio: 'loa*.7:.6+chuong*.89:.5@.16+chuong*1.12:.5@.3+chuong*1.5:.5@.44', caphuong: 'loa*.6+alo*.8@.12+alo*.85@.5', banhkhuc: 'alo*1.1:.8+khi*.7:.3@.3+chuong:.4@.4',
    luoidai: 'nhao*1.1:.8+vut*1.5:.6@.02+nhao*1.4@.12', nghienrang: 'ket*1.4+ket*1.7@.25', trongtroi: 'trong+trong*1.1@.15+set:.6@.2', kientroi: 'trong*.9+trong@.16+trong*1.1@.3+set@.4', muatrut: 'set*.7:.7+nuoc*.7@.2+nuoc@.4+nuoc*1.3:.8@.55',
    uimom: 'hum*1.2:.7+dat*1.4:.6@.08', boong: 'xu*.9+gom*.5:.6@.1', lanlongloc: 'rung*.6+xu:.4@.1+da:.7@.35', dapheo: 'gom*.45+gom*.7@.04+xu@.1+xu*1.2@.25+dat:.7', xuban: 'xu*1.2+vut*1.3:.6@.05+xu*.9@.16+xu*1.4@.3+xu@.45',
    nghienhat: 'nhai*.7+ket*.5:.6@.02', xayhai: 'ket*.45+da:.4+ket*.5@.26+da:.4@.26', dethot: 'da*.5+dat*.7:.8@.03', xaytoiben: 'ket*.4+ket*.5@.2+ket*.65@.4+dat*.8@.5', giatoi: 'trong*.8+da*.7:.6+trong*.8@.24+da*.7:.6@.24+trong*.7@.5',
    phephay: 'vai*1.1:.7+gio*1.3:.4@.05', quatnguoc: 'vai*.9:.8+gio@.06', keomo: 'ket*1.1:.5+la*.9:.6@.08+vut:.4@.2', chintrau: 'gio*.7+vai@.1+vai*1.1@.28+vai*1.25@.46', chemua: 'vai*.7+giot*1.2:.3@.2+giot:.3@.32+giot*1.4:.3@.41+khi:.2@.15',
    modong: 'sat*1.4:.8+go*1.8:.5@.02', luonvong: 'gio*1.4:.8+vut*1.2@.22', trongdong: 'chieng*1.3:.5+trong*1.3:.8+trong*1.3:.7@.18+trong*1.5:.7@.28', danchim: 'gu*1.6:.6+vai*1.4:.7@.1+gu*1.8:.5@.25+vai*1.6:.7@.35', rangno: 'nhai*1.2+go*2@.1+go*2.3@.18+go*1.9@.27+go*2.2@.34+go*2@.44',
    thagau: 'ket*.8:.5+nuoc*.7@.18', gautrong: 'giot*.7+nuoc*1.2:.6@.08+keng*.6:.3@.2', tiengvong: 'hum+hum:.6@.24+hum:.35@.48+giot*.5:.4@.1', vottrang: 'nuoc*.7:.7+keng*.45:.6@.15+keng*.6:.5@.3+keng*.75:.5@.45',
    batnut: 'bong+khi*1.3:.5@.03', rotnuoc: 'boi*1.3:.7+khi:.7@.08+nuoc:.6@.05', giunhiet: 'bup*.8:.7+khi*.5:.4@.05+keng*.5:.4@.2', soiuc: 'boi*.6+boi*.8@.2+khi*.8@.3+boi@.45',
    rutrom: 'la*1.4:.8+vut:.5@.05', ramrom: 'la*1.2+nhai*1.5:.4@.05+la*1.5:.7@.18', trumrom: 'la*.7+vai*.7:.6@.08', ngarom: 'ket*.6:.6+la*.7@.15+la*.9@.3+la*1.1@.45+dat*.8@.35',
    gonap: 'gom*.75+gom*.7:.6@.1', voianda: 'khi*1.1:.8+nhao:.5@.03+boi*1.5:.4@.1', mimmieng: 'hum*.9+da*.9:.4@.2', dovoi: 'dat*1.2:.7+khi*.7@.08+nhao*.6@.2+khi@.35',
    votivi: 'bup+rung*.8:.4@.02+loa:.5@.12', nhieuhat: 'khi*.9:.9+loa*1.7:.4@.1', anten: 'ket*1.6:.4+loa*1.2:.6@.12+keng*.9:.4@.3', dutsong: 'loa*.7+khi*.7@.08+xet@.25+sut*.7:.8@.4',
    kepphoi: 'tre*1.9+tre*2.1@.09', tayao: 'vai*.9+vut*1.1:.7@.08', giatkep: 'vut*1.4+tre*2@.05+hut*1.2:.4@.1', bayday: 'gio*.9+vai@.12+tre*2:.6@.2+vai*1.2@.3+tre*2.2:.6@.38+vai*1.4@.48',
  };
  function nau(ct, to, d = .5) {
    const y = moi(d + .35); hat = 1; for (let i = 0; i < ct.length; i++) hat = hat * 31 + ct.charCodeAt(i) & 65535; R = xuc(hat + 1); for (const k of ct.split('+')) { const m = /^([a-z]+)(?:\*([\d.]+))?(?::([\d.]+))?(?:@([\d.]+))?$/.exec(k); if (!m || !C[m[1]]) throw new Error('chất liệu lạ ' + k); C[m[1]](y, +(m[2] || 1), +(m[3] || 1), +(m[4] || 0)); }
    let n = y.length; while (n > 2000 && Math.abs(y[n - 1]) < .002) n--; return toVua(em(y.slice(0, n), .0006, min(.12, n / SR * .3)), to, .9);
  }
  // tiến hoá: ba giây rưỡi dâng dần
  function dang() { const y = moi(3.7); [131, 196, 262, 392].forEach((f, i) => quet(y, { f, f1: f * 2, d: 3.6, a: .3 - i * .04, T: 99, vao: 3 - i * .4, song: bang([1, .4, .2, .1]), rung: .004, nr: 5 })); on(y, { f: 400, f1: 4200, q: 1.5, a: .5, T: .1, d: 3.6, vao: 3.4, hat: 5 }); R = xuc(9); rac(26, .3, 3.2, (s, u) => C.keng(y, [.5, .56, .67, .75, 1][R() * 5 | 0] * (1 + u), .1 + .16 * u, s)); return toVua(em(y, .02, .12), .13, .85); }
  return { T, KEU, KN: KN_, C, nau, ten: () => [...Object.keys(T), 'tienhoa', ...Object.keys(KEU).map(k => 'keu_' + k), ...Object.keys(KN_).map(k => 'kn_' + k)], lam: ten => ten === 'tienhoa' ? dang() : ten.startsWith('keu_') ? nau(KEU[ten.slice(4)], .11, 1) : ten.startsWith('kn_') ? nau(KN_[ten.slice(3)], .11, 1) : nau(...T[ten]) };
}
const TIENG_LAM = taoTieng(DSP);

// ---- phát tiếng trong game ----
const TG = {
  cuoi: {}, roi: new WeakSet(), con: '', conT: 0, bien: { tap: .02, tim: 0, len: 0, ghep: 0, luot: 0, thay: 0, up: 0, hoi: 0, bau: 0, day: 0, xonghoa: 0, tienhoa: 0, dayno: 0 }, // bien: đổi cao thấp ngẫu nhiên bao nhiêu phần, 0 là giữ đúng giọng
  // phát tiếng ten. o: tre (giây), pan, v, nhanh, vang, uu (không bị bỏ). Cùng một tiếng dồn dập quá 45 phần nghìn giây thì bỏ bớt
  phat(ten, o = {}) {
    if (!Am.ac || Am.ac.state !== 'running' || !Am.mucTieng()) return; const t = Am.gio() + (o.tre || 0); if (Math.abs(t - (this.cuoi[ten] || -9)) < .045) return; this.cuoi[ten] = t;
    const b = this.bien[ten.split('_')[0]], r = b == null ? .035 : b; Am.khi('tg ' + ten, m => { const g = Am.gio(); if (g - t < .12) Am.keu(m, Object.assign({}, o, { t: Math.max(t, g), nhanh: (o.nhanh || 1) * (1 + (Math.random() * 2 - 1) * r) })); });
  },
  // làm sẵn những tiếng hay dùng, rồi tiếng của trận sắp đánh
  san() { if (this.xong || !Am.ac) return; this.xong = 1; Am.xep([...Object.keys(TIENG_LAM.T), 'tienhoa'].map(k => 'tg ' + k)); },
  sanTran(us) { if (!Am.ac || !Am.mucTieng()) return; const l = new Set(); for (const u of us) { for (const k of u.kn || knOf(u.id, u.evo)) if (TIENG_LAM.KN[k]) l.add('tg kn_' + k); l.add('tg keu_' + u.id); } Am.xep([...l]); },
  // tiếng kêu của một con
  keu(id, o) { if (TIENG_LAM.KEU[id]) this.phat('keu_' + id, o); },
  ben: u => u && u.side ? .34 : -.34,
  // sự kiện của luật trận (engine.js) thành tiếng, dùng chung cho trận 2D và 3D
  NGAY: { round: 1, turn: 1, skip: 1, burn: 1, heal: 1, shield: 1, fx: 1, delay: 1, no: 1, net: 1, dmg: 1, clean: 1, pha: 1, keo: 1, ht: 1, day: 1, ko: 1 }, // những sự kiện kêu ngay khi trận 2D diễn tới; đòn đánh thì chờ lúc chạm
  kien(e) {
    if (this.roi.has(e)) return; this.roi.add(e); const f = (ten, u, o = {}) => this.phat(ten, Object.assign(u ? { pan: this.ben(u) } : {}, o, o.tre ? { tre: o.tre / Math.max(1, TS) } : null));
    if (e.t === 'card') { const d = KN[e.c], u = e.u; if (d.ult) { Am.nho(.45, 1.5); f('chieucuoi', null, { uu: 1 }); this.keu(u.id, { pan: this.ben(u), tre: .16, v: .9 }); f('kn_' + e.c, u, { tre: .42, v: 1.25, uu: 1 }); } else f('kn_' + e.c, u, { v: .95, tre: u.side && !(Am.t3) ? .2 : .06 }); }
    else if (e.t === 'hit') { if (!e.real && e.sh) f('do', e.v); else f('trung_' + (e.el || 'x') + (e.big ? '_to' : ''), e.v, { v: e.mul > 1 ? 1.15 : e.mul < 1 ? .75 : 1, nhanh: e.mul < 1 ? .88 : 1, uu: e.big }); if (e.crit) f('chi', e.v, { tre: .015 }); }
    else if (e.t === 'miss') f('ne', e.v); else if (e.t === 'burn') f('dot', e.v); else if (e.t === 'heal') { if (e.h > 0) f('hoi', e.v, { v: .85 }); } else if (e.t === 'shield') f('khien', e.v);
    else if (e.t === 'fx') { if (!e.off) f(e.id === 'te' ? 'te' : e.id === 'ngu' ? 'ngu' : FX[e.id] && FX[e.id].xau ? 'xau' : 'tot', e.v, { v: .8, tre: .06 }); } else if (e.t === 'delay') f('xau', e.v); else if (e.t === 'keo') f('tot', e.v); else if (e.t === 'skip') f(e.id === 'te' ? 'te' : 'ngu', e.u);
    else if (e.t === 'no') { if (e.d > 0 && e.no >= NO_MAX && e.no - e.d < NO_MAX) f('dayno', e.u, { tre: .05 }); } else if (e.t === 'net') f('net', e.u); else if (e.t === 'dmg') f(e.el === 'dien' ? 'te' : 'trung_' + (e.el || 'x'), e.v, { v: .75 });
    else if (e.t === 'clean') f('sach', e.v); else if (e.t === 'pha') f('vokhien', e.v, { uu: 1 }); else if (e.t === 'day') f('day', e.v, { uu: 1 }); else if (e.t === 'ko') { f('guc', e.v, { tre: .11, uu: 1 }); this.keu(e.v.id, { pan: this.ben(e.v), tre: .14, v: .55, nhanh: .74 }); }
    else if (e.t === 'turn') { if (!e.u.side && scr.auto === false) f('luot', null, { tre: .05 }); } else if (e.t === 'round') { if (e.n > 1) f('vong'); } else if (e.t === 'ht') f(QUA[e.k] ? 'qua' : 'bau', null, { uu: 1 });
  },
  // sân 3D gọi tiếng theo tên chung chung; thay bằng tiếng theo từng sự kiện
  noi3d(N) { if (!N || N.coTieng) return; N.coTieng = 1; N.am = () => {};  const m = N.mot, d = N.dienKN, an = f => { try { f(); } catch (e) {} }; N.mot = function (e, o) { an(() => TG.kien(e)); return m.call(this, e, o); }; N.dienKN = function (e, s) { an(() => { Am.t3 = 1; TG.kien(e); Am.t3 = 0; }); return d.call(this, e, s); }; },
};
function sfx(n, o) { try { TG.phat(n, o); } catch (e) { Am.ghiLoi('tiếng ' + n, e); } }
function audioWake() { try { Am.day(); TG.san(); } catch (e) { Am.ghiLoi('chạm', e); } }
{ const m = Tran3D.mo; Tran3D.mo = function (M) { const r = m.call(this, M); try { TG.noi3d(M && M.SAN); } catch (e) {} return r; }; }
document.addEventListener('visibilitychange', () => Am.an(document.hidden));
