// ===== Cối Đá (coi), Cối Đại (coi1), Cối Giã Gạo (coi2) =====
// Theo hình vẽ coi() trong gamenow/art2.js và art3.js. Đá: x = (X-100)*.0095, y = (186-Y)*.0095. Chạy: node models/coi.mjs [khoá...]
// Khớp riêng: thot (thớt trên, xoay quanh trục đứng r:[0,độ,0]; mặt mũi dán vào dau nên đứng yên khi thớt quay), can (cần quay, gắn trên thot, gốc cần),
//   dongT / dongP (dòng sữa đậu chảy ở vòi máng, trục ở miệng vòi: co giãn y cho chảy dài ngắn), gao + chayT / chayP (coi2: đống gạo, hai chày trong nắm tay)
import { Mo, xuat, cau, que, hop, tien, vong, day, khoet, tuy, mtx } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, atan2, asin, cos, sin, PI, round } = Math, D = PI / 180;
if (process.env.DEM) { const g = Mo.prototype.goi; Mo.prototype.goi = function (V, T, d) { console.log(d.map(([i, n]) => i + ' ' + this.xuong_[this.mieng_[i].kh].ten + ' ' + n).join(' | ')); return g.call(this, V, T, d); }; }
const chon = process.argv.slice(2), lam = id => !chon.length || chon.includes(id);

// ---- đồ nghề nhỏ ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const quanh = (g, r, y) => [sin(g * D) * r, y, cos(g * D) * r]; // điểm quanh trục: g độ, 0 là trước mặt, 90 là bên +X
const cham = (f, y, x, z = 1.6) => { for (let i = 0; i < 90; i++) { const d = f.d(x, y, z); if (d < 4e-4) break; z -= d * .85; } return z; }; // mặt trước của f tại x, y
const khung = (at, pitch, yaw) => { const M = mtx([pitch, yaw, 0]); return (x, y, z) => { x -= at[0]; y -= at[1]; z -= at[2]; return [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z]; }; }; // toạ độ (ngang, cao, ra ngoài) tại một chỗ trên mặt
// miếng đất dán ôm theo mặt khối f, đường viền là hàm h(ngang, cao) < 0
const dan = (f, at, yaw, R, h, dy = .01, bo = .014, pitch = 0) => { const K = khung(at, pitch, yaw); return tuy((x, y, z) => { const [u, v, w] = K(x, y, z); return max(smax(f.d(x, y, z) - dy, h(u, v), bo), -w - R * .7, -f.d(x, y, z) - .03); }, at.map(v => v - R), at.map(v => v + R)); };
const dom = (...ds) => (u, v) => { let d = 9; for (const [x, y, r] of ds) d = smin(d, hypot(u - x, v - y) - r, .04); return d; }; // vệt nhiều cục tròn
// khoảng tối ở khe: phần nào hay rời nhau thì không in bóng lên nhau
const khe = (m, bo) => { let nay = null; const het = m.mieng_, goc = m.chung, ten = p => m.xuong_[p.kh].ten, loc = new Map(); het.forEach(p => { const c = p.c, t = ten(p); if (!loc.has(t)) loc.set(t, het.filter(q => q === p || ten(q) === t || !bo(t, ten(q)))); Object.defineProperty(p, 'c', { get() { nay = t; return c; } }); }); m.chung = function (x, y, z) { this.mieng_ = loc.get(nay); const d = goc.call(this, x, y, z); this.mieng_ = het; return d; }; };

// ---- mắt ----
const chom = (nc, K, u, v, rx, ry, dy) => tuy((x, y, z) => { const [a, b, c] = K(x, y, z); return max(smax(nc.d(x, y, z) - dy, (hypot((a - u) / rx, (b - v) / ry) - 1) * min(rx, ry), .012), -c); }, nc.lo, nc.hi);
// mắt tròn đen hiền: hai đốm, vệt sáng dưới đáy mắt. mắt dữ (o.mi): tròng vàng, mí xếch
function mat(m, tuong, mx, my, r, o) {
  const NC = [], KK = [], sau = o.sau ?? .02, pit = o.pit || 0;
  for (const s of [1, -1]) { const yaw = s * (o.yaw ?? 14), z = cham(tuong, my, s * mx) - sau, at = [s * mx, my, z]; NC.push(cau(at, [r[0], r[1], r[2]], { xoay: [pit, yaw, 0] })); KK.push(khung(at, pit, yaw)); }
  const hai = f => [0, 1].map(i => f(NC[i], KK[i], i ? -1 : 1)), T = { k: 0, vet: 0, non: 0 };
  if (!o.mi) {
    m.mieng('mat', 'muc', NC, { ...T, bong: 1, o: .022, sai: .003 });
    m.mieng('mat', o.day, hai((n, K) => chom(n, K, 0, -r[1] * .44, r[0] * .6, r[1] * .36, .008)), { ...T, bong: .8, o: .015, sai: .003 });
    m.mieng('mat', 'trang', hai((n, K) => chom(n, K, -r[0] * .3, r[1] * .38, r[0] * .37, r[1] * .33, .011)), { ...T, bong: 1, o: .014, sang: .25, sai: .0014 });
  } else {
    const [ngoai, trong_] = o.mi, H = (s, u) => { const t = (s * u / r[0] + 1) / 2; return r[1] * (trong_ + (ngoai - trong_) * t); }; // mép mí: cao phía ngoài, thấp phía mũi
    m.mieng('mat', 'tron', NC, { ...T, bong: .9, sang: .16, o: .028, sai: .0045 });
    m.mieng('mat', 'muc', hai((n, K, s) => chom(n, K, -s * r[0] * .14, -r[1] * .1, r[0] * .56, r[1] * .58, .008)), { ...T, bong: 1, o: .016, sai: .003 });
    m.mieng('mat', 'trang', hai((n, K, s) => chom(n, K, -s * r[0] * .14 - r[0] * .2, r[1] * .06, r[0] * .2, r[1] * .19, .016)), { ...T, bong: 1, o: .013, sang: .25, sai: .0014 });
    m.mieng('mat', o.da, hai((n, K, s) => tuy((x, y, z) => { const [a, b, c] = K(x, y, z); return max(smax(n.d(x, y, z) - .02, (H(s, a) - b) * .9, .02), -c - .05); }, n.lo.map(v => v - .03), n.hi.map(v => v + .03))), { k: 0, o: .022, non: .002, sai: .004 });
    m.mieng('mat', 'muc', hai((n, K, s) => { const M = mtx([pit, s * (o.yaw ?? 14), 0]), at = n.lo.map((v, i) => (v + n.hi[i]) / 2), P = [-1.12, -.6, 0, .6, 1.12].map(t => { const u = t * r[0], v = H(s, u); let w = .3; for (let i = 0; i < 40; i++) { const q = [0, 1, 2].map(j => at[j] + M[j * 3] * u + M[j * 3 + 1] * v + M[j * 3 + 2] * w), d = min(n.d(...q) - .02, tuong.d(...q)); if (d < .001) break; w -= d * .8; } return [0, 1, 2].map(j => at[j] + M[j * 3] * u + M[j * 3 + 1] * v + M[j * 3 + 2] * (w - .002)); }); return day(P, [.014, .02, .022, .02, .014], { n: 3 }); }), { ...T, o: .015, sai: .004 });
  }
  // mắt nhắm: mí đất trùm kín, một nét cong
  const mi = [1, -1].map((s, i) => cau(NC[i].lo.map((v, j) => (v + NC[i].hi[j]) / 2), [r[0] * 1.07, r[1] * 1.05, r[2] + (o.mi ? .05 : .024)], { xoay: [pit, s * (o.yaw ?? 14), 0] }));
  m.mieng('nham', o.da, mi, { k: 0, o: .032, non: 0, sai: .007 });
  m.mieng('nham', 'muc', [1, -1].map((s, i) => day([-1, -.5, 0, .5, 1].map(t => { const x = s * mx + t * r[0] * .72, y = my - r[1] * .3 + (o.mi ? s * t * r[1] * .3 : t * t * r[1] * .34); return [x, y, max(cham(mi[i], y, x), cham(tuong, y, x)) + .001]; }), [.012, .018, .02, .018, .012], { n: 3 })), { ...T, k: 0, o: .015, sai: .004 });
}

// ===== cối xay đá: coi và coi1 =====
function xay(id, P) {
  const m = new Mo(id, { o: .036, k: .03, non: .006, bong: .3, sai: .0052, mau: { da: '#aeb0a6', dam: '#74776f', sang: '#d2d3c8', sua: '#fbf6e8', go: '#b5783f', goDam: '#7a4a22', reu: '#7fa055', toi: '#3a2f33', muc: '#2a1820', kem: '#e6d7b0', trang: '#ffffff', ma: '#cf8a78', nut: '#5b5e57', tron: '#ffe9a3', dau: '#e0bf6a' } });
  if (P.giam) { const cu = m.mieng; m.mieng = (kh, mau, ds, o = {}) => cu.call(m, kh, mau, ds, { ...o, sai: (o.sai || .0052) * (kh === 'mat' ? 1 : P.giam) }); } // to hơn thì giảm lưới mạnh tay hơn
  const { R, y0, y1, Rd, yd, Rm, ym, Rl, chan: C, to } = P; // thớt trên: bán kính, đáy, đỉnh; Rd, yd: thớt dưới; Rm, ym: vành máng; Rl: lõi
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, yd[0] + .06, 0]).khop('dau', 'than', [0, y0, 0]).khop('mat', 'dau', [0, P.mat.y, R]).khop('nham', 'dau', [0, P.mat.y, R]).khop('thot', 'dau', [0, y0, 0]);
  if (!to) m.khop('can', 'thot', [.4, y1, .06]);
  const VAI = to ? [R - .06, y1 - .13, -.06] : [Rm - .1, ym - .02, .02]; m.khop('tayT', to ? 'dau' : 'than', VAI).khop('tayP', to ? 'dau' : 'than', [-VAI[0], VAI[1], VAI[2]]);
  const VOI = to ? [48, -48] : [50], ten = g => g > 0 ? 'dongT' : 'dongP'; for (const g of VOI) m.khop(ten(g), 'than', quanh(g, Rm + .03, ym + .05));
  m.khop('chanT', 'goc', [C.x, yd[0] + .04, 0]).khop('chanP', 'goc', [-C.x, yd[0] + .04, 0]);

  // thớt dưới tròn bụng, một con đất sáng quấn quanh
  m.mieng('than', 'da', [tien([0, 0, 0], [[0, yd[0]], [Rd * .8, yd[0]], [Rd * .95, yd[0] + .07], [Rd, yd[1] - .06], [Rd, yd[1]], [0, yd[1]]], .03)], { o: .042 });
  m.mieng('than', 'sang', [vong([0, yd[0] * .42 + yd[1] * .58, 0], Rd + .02, .03)], { o: .03, non: .002, sai: .006 });
  // máng hứng: cái đĩa đá sậm có gờ, có vòi
  const voi = g => { const a = quanh(g, Rm - .1, ym), b = quanh(g, Rm + .07, ym - .01); return [que(a, b, .105, .098), khoet(que([a[0], ym + .1, a[2]], [b[0] * 1.2, ym + .07, b[2] * 1.2], .062))]; };
  const long = Rm - .085, VO = VOI.map(voi);
  m.mieng('than', 'dam', [tien([0, 0, 0], [[0, ym - .09], [Rm - .1, ym - .09], [Rm - .01, ym - .03], [Rm - .01, ym + .035], [long + .02, ym + .035], [long, ym - .02], [0, ym - .02]], .024), ...VO.map(v => v[0]), ...VO.map(v => v[1])], { o: .038, k: .04, sai: .006 });
  // sữa đậu trong máng
  m.mieng('than', 'sua', [tien([0, 0, 0], [[Rl - .06, ym - .05], [long + .012, ym - .05], [long + .012, ym + .012], [Rl - .06, ym + .03]], .012)], { o: .036, non: .012, bong: .55, sai: .0045 });
  for (const g of VOI) { const f = (r, y) => quanh(g, r, y); m.mieng(ten(g), 'sua', [day([f(Rm - .13, ym + .015), f(Rm - .01, ym + .035), f(Rm + .085, ym + .0), f(Rm + .115, ym - .12), f(Rm + .105, P.rot)], [.05, .06, .064, .062, .07], { n: 4 })], { o: .027, non: .005, bong: .6, sai: .0045 }); }

  // miệng: lõi tối, răng đá quanh vòng
  m.mieng('than', 'toi', [tien([0, 0, 0], [[0, ym - .04], [Rl, ym - .04], [Rl, y0 + .05], [0, y0 + .05]], .01)], { o: .05, non: 0, bong: .1, sai: .012 });
  const rang = (n, ya, yb, yc, r0, r1, pha, lat) => tuy((x, y, z) => { const r = hypot(x, z), a = atan2(x, z) / PI / 2 * n + pha, t = abs(a - Math.floor(a) - .5) * 2, bien = yb + (yc - yb) * (1 - t) , doc = lat ? (y - bien) : (bien - y), c = .74; return smax(smax(doc * c, lat ? ya - y : y - ya, .02), smax(r - r1 - (lat ? 0 : (y - yc) * .12), r0 - r, .02), .03); }, [-r1 - .05, min(ya, yb, yc) - .03, -r1 - .05], [r1 + .05, max(ya, yb, yc) + .03, r1 + .05]);
  m.mieng('dau', 'sang', [rang(P.rang, y0 + .02, y0 - P.rh[0], y0 - P.rh[1], Rl - .05, Rl + .05, .5)], { o: .026, non: .002, k: 0, sang: .1, sai: .006 });
  if (to) m.mieng('than', 'da', [rang(P.rang, ym - .03, ym + .05, ym + .15, Rl - .05, Rl + .045, 0, 1)], { o: .026, non: .002, k: 0, sang: .06, sai: .006 });

  // thớt trên: vách hơi phình, mặt lõm có gờ sáng
  const ym1 = (y0 + y1) / 2, tho = tien([0, 0, 0], [[0, y0], [R - .035, y0], [R + .005, y0 + .06], [R, ym1], [R - .03, y1 - .03], [R - .05, y1], [0, y1]], .022);
  m.mieng('thot', 'da', [tho], { o: .038, non: .005, sai: .0045 });
  if (P.nut.length) m.mieng('thot', 'nut', P.nut.map(([g, pts]) => day(pts.map(([dg, y]) => quanh(g + dg, R + .006, y)), pts.map((_, i) => i && i < pts.length - 1 ? .031 : .02), { thang: 1 })), { o: .024, non: .002, k: .01, bong: .1, sai: .006 });
  m.mieng('thot', 'sang', [tien([0, 0, 0], [[R - .16, y1 - .02], [R - .055, y1 - .02], [R - .065, y1 + .035], [R - .15, y1 + .035]], .024)], { o: .032, non: .006, sai: .0045 });
  // rêu: mấy vệt đất xanh vắt từ mép xuống
  m.mieng('thot', 'reu', P.reu.map(([g, y, ds]) => { const r = max(...ds.map(q => hypot(q[0], q[1]) + q[2])) + .05; return dan(tho, quanh(g, R, y), g, r, dom(...ds)); }), { k: 0, o: .024, non: .004, bong: .15, sai: .005 });

  // mặt: dán vào dau, thớt quay bên dưới
  mat(m, tho, P.mat.x, P.mat.y, P.mat.r, P.mat);
  if (P.ma) m.mieng('dau', 'ma', [1, -1].map(s => { const [x, y] = P.ma; return cau([s * x, y, cham(tho, y, s * x) - .004], [.078, .047, .022], { xoay: [0, s * asin(x / R) / D, 0] }); }), { k: 0, o: .02, non: .002, sai: .004 });

  if (!to) {
    // lỗ tra đậu có sữa, cần quay gỗ
    m.mieng('thot', 'toi', [vong([0, y1 + .028, 0], .128, .034)], { o: .022, non: .002, bong: .2 });
    m.mieng('thot', 'sua', [cau([0, y1 + .02, 0], [.115, .05, .115])], { o: .028, non: .004, bong: .6 });
    const [cx, , cz] = [.4, 0, .06]; m.mieng('can', 'go', [que([cx, y1 - .04, cz], [cx + .025, y1 + .36, cz], .062, .056)], { o: .026, non: .005 });
    m.mieng('can', 'goDam', [cau([cx + .028, y1 + .405, cz], [.09, .066, .09]), vong([cx, y1 + .02, cz], .066, .026)], { k: 0, o: .025, non: .004 });
    // hai tai máng làm tay
    for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('tay' + t, 'dam', [que([s * (Rm - .16), ym - .02, .02], [s * (Rm + .02), ym - .01, .05], .1, .108), cau([s * (Rm + .1), ym, .07], [.15, .128, .148]), cau([s * (Rm + .04), ym + .1, .13], [.052, .07, .056])], { o: .03, k: .05 });
  } else {
    // hai tai máng cố định, đống đậu trắng trên miệng cối
    m.mieng('than', 'dam', [1, -1].map(s => que([s * (Rm - .1), ym - .02, -.04], [s * (Rm + .06), ym - .02, -.04], .09, .1)), { o: .034, k: 0 });
    const Y = y1 + .01, dong = [cau([0, Y + .02, 0], [.36, .13, .34]), cau([.02, Y + .14, -.01], [.27, .13, .25]), cau([-.17, Y + .1, .13], [.17, .11, .14]), cau([.19, Y + .1, -.1], [.15, .1, .14]), cau([.0, Y + .26, 0], [.14, .1, .13])], gop = tuy((x, y, z) => { let d = 9; for (const q of dong) d = smin(d, q.d(x, y, z), .07); return d; }, [-.45, Y - .15, -.45], [.45, Y + .42, .45]);
    m.mieng('thot', 'sua', [gop], { o: .034, non: .008, bong: .45, sai: .0045 });
    const DAU = [[20, .5], [75, .35], [130, .62], [185, .4], [235, .6], [290, .38], [335, .75], [105, .85], [215, .85]]; const hat = DAU.map(([g, k], i) => { let r = .44, y = Y + .02 + k * .24; const [a, , b] = quanh(g, 1, 0); for (let j = 0; j < 40; j++) { const d = gop.d(a * r, y, b * r); if (d < .001) break; r -= d * .8; } return cau([a * r, y, b * r], [.056, .046, .046], { xoay: [i * 40, g, i * 57] }); });
    m.mieng('thot', 'dau', hat, { k: 0, o: .024, non: 0, bong: .6, sai: .0032 });
    // giằng xay làm tay: gỗ cong, nắm tay là thanh gỗ sậm
    for (const [s, t] of [[1, 'T'], [-1, 'P']]) {
      const [x, y, z] = VAI, X = v => s * v; m.mieng('tay' + t, 'go', [day([[X(x - .1), y, z], [X(x + .13), y + .02, z + .02], [X(x + .29), y - .14, z + .08], [X(x + .29), y - .37, z + .15], [X(x + .25), y - .5, z + .19]], [.085, .082, .078, .074, .07], { n: 4 })], { o: .032, non: .006 });
      m.mieng('tay' + t, 'goDam', [que([X(x + .1), y - .53, z + .25], [X(x + .4), y - .53, z + .15], .088, .088)], { o: .03, non: .006 });
    }
  }
  // chân đá vuông
  for (const [s, t] of [[1, 'T'], [-1, 'P']]) { m.mieng('chan' + t, 'dam', [hop([s * C.x, C.h / 2, C.z], [C.w, C.h / 2, C.d], .045)], { o: .036, non: .006 }); if (to) m.mieng('chan' + t, 'sang', [hop([s * C.x, .075, C.z], [C.w + .014, .022, C.d + .014], .018)], { o: .026, non: .003 }); }

  khe(m, (a, b) => b === 'nham' || /^(tay|chan|dong|can)/.test(b) || (a === 'thot' && /^(dau|mat)$/.test(b)) || (a === 'mat' && b === 'thot') || (/^chan/.test(a) && b === 'than') || (/^tay/.test(a) && b !== 'dau' && b !== 'thot' && to));
  m.diem = P.diem; return xuat(m);
}

if (lam('coi')) await xay('coi', { R: .64, y0: .79, y1: 1.23, Rd: .66, yd: [.24, .52], Rm: .81, ym: .555, Rl: .56, rot: .17, rang: 16, rh: [.07, .19],
  chan: { x: .36, z: .14, w: .185, d: .25, h: .36 }, mat: { x: .195, y: 1.015, r: [.1, .12, .062], yaw: 16, sau: 0, day: 'kem', da: 'da' }, ma: [.34, .9], nut: [],
  reu: [[-68, 1.15, [[0, .05, .1], [.08, -.02, .06], [-.09, .0, .07], [0, -.09, .055]]], [168, 1.14, [[0, .05, .11], [.12, .03, .08], [-.12, .04, .07], [.03, -.1, .06]]]],
  diem: { cao: 1.72, tam: [0, .74, 0], mieng: [0, .68, .66], tay: [-1, .56, .1], beo: .76, dinh: [0, 1.27, 0] } });

if (lam('coi1')) await xay('coi1', { to: 1, giam: 1.3, R: .72, y0: .96, y1: 1.46, Rd: .73, yd: [.27, .6], Rm: .87, ym: .635, Rl: .63, rot: .17, rang: 14, rh: [.05, .17],
  chan: { x: .4, z: .15, w: .22, d: .28, h: .4 }, mat: { x: .235, y: 1.21, r: [.135, .14, .07], yaw: 17, sau: 0, da: 'da', mi: [.62, .02] },
  nut: [[-52, [[1, 1.3], [7, 1.19], [0, 1.08]]], [50, [[-1, 1.38], [-8, 1.28], [0, 1.18]]], [150, [[0, 1.4], [7, 1.29], [-1, 1.2], [6, 1.09]]]],
  reu: [[-78, 1.38, [[0, .05, .12], [.1, .0, .07], [-.11, .02, .08], [0, -.1, .06]]], [72, 1.04, [[0, -.02, .08], [.08, -.03, .05]]], [192, 1.36, [[0, .05, .12], [.13, .04, .09], [-.13, .05, .08], [-.04, -.1, .07]]]],
  diem: { cao: 1.86, tam: [0, .85, 0], mieng: [0, .8, .72], tay: [-.92, .8, .16], beo: .86, dinh: [0, 1.78, 0] } });

// ===== cối gỗ giã gạo: coi2 =====
async function gia() {
  const m = new Mo('coi2', { o: .036, k: .03, non: .006, bong: .3, sai: .0052, mau: { go: '#a9713c', goDam: '#6c4320', goSang: '#d9a868', gao: '#fdf8e6', gaoDam: '#c9ba8c', chay: '#caa06a', chayDam: '#87602f', muc: '#2a1820', tron: '#fff3d0', trang: '#ffffff', mom: '#4d1e16', luoi: '#d9606a' } });
  const CO = .36, CX = .93, CY = .97, CZ = .02; // cổ bệ; nắm tay (đứng ngoài vành cối để chày thẳng đứng không đâm vào thân)
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .3, 0]).khop('dau', 'than', [0, CO + .06, 0]).khop('mat', 'dau', [0, 1.06, .7]).khop('nham', 'dau', [0, 1.06, .7]).khop('gao', 'dau', [0, 1.3, 0]);
  for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.khop('tay' + t, 'dau', [s * .6, .97, .02]).khop('canh' + t, 'dau', [s * .6, .97, .02]).khop('cang' + t, 'dau', [s * .765, .97, .02]).khop('khuyu' + t, 'dau', [s * .765, .97, .02]).khop('chay' + t, 'tay' + t, [s * CX, CY, CZ]).khop('chan' + t, 'goc', [s * .24, .2, .06]);

  // lòng cối: thành dày, phình bụng, thắt cổ
  const VO = [[0, CO - .06], [.3, CO - .06], [.35, CO], [.52, .52], [.625, .7], [.68, .9], [.7, 1.12], [.71, 1.3], [0, 1.3]], to = tien([0, 0, 0], VO, .022), rong = y => { for (let i = 2; i < 7; i++) if (y <= VO[i + 1][1]) { const [a, b] = VO[i], [c, d] = VO[i + 1]; return a + (c - a) * (y - b) / (d - b); } return .71; };
  // miệng cười toe: khoét lõm, răng trên, lưỡi
  const MY = .75, mieng = (them, sau) => { const K = khung([0, MY, rong(MY)], 14, 0); return tuy((x, y, z) => { const [u, v, w] = K(x, y, z), W = .255 + them, tr = .1 + them + u * u * .35, d = hypot(u, max(0, (.06 - v)) * 1.08) - W; return smax(smax(d, (v - tr), .06), -w - sau, .02); }, [-.36, .4, .2], [.36, 1.0, .9]); };
  m.mieng('dau', 'go', [to, khoet(mieng(0, .1))], { o: .036, k: .03, non: .006, sai: .0045 });
  const trongMom = (h, lo) => { const M0 = mieng(.012, .3); return tuy((x, y, z) => max(M0.d(x, y, z), hypot(x, z) - rong(y) - .022 + lo, h(x, y, z)), M0.lo, M0.hi); };
  m.mieng('dau', 'mom', [trongMom(() => -1, .075)], { o: .03, non: 0, bong: .4 });
  m.mieng('dau', 'trang', [trongMom((x, y) => .785 - y + x * x * .3, .018)], { o: .024, non: 0, bong: .7, vet: 0, sang: .1 });
  m.mieng('dau', 'luoi', [trongMom((x, y) => (hypot(x / .19, (y - .53) / .13) - 1) * .13, .03)], { o: .024, non: 0, bong: .6 });
  // vành miệng cối sáng, đai sậm, vân gỗ dọc thân, vòng năm sau lưng
  m.mieng('dau', 'goSang', [tien([0, 0, 0], [[.55, 1.27], [.72, 1.27], [.735, 1.33], [.7, 1.365], [.57, 1.365]], .026)], { o: .034, sai: .0048 });
  m.mieng('dau', 'goDam', [vong([0, 1.235, 0], .728, .026, { det: 1.3 })], { o: .03, non: .003, sai: .006 });
  const van = (g, y0, y1, l) => day([0, .33, .66, 1].map(t => { const y = y0 + (y1 - y0) * t; return quanh(g + l * sin(t * 5), rong(y) + .018, y); }), [.01, .02, .02, .01], { n: 3 });
  m.mieng('dau', 'goSang', [van(-47, 1.12, .62, 2), van(-60, 1.0, .68, -2), van(46, 1.1, .7, 2), van(118, 1.14, .7, 2), van(131, 1.02, .6, -2), van(-118, 1.08, .62, -2), van(-132, 1.14, .8, 2)], { k: 0, o: .024, non: 0, sai: .006 });
  m.mieng('dau', 'goDam', [day(Array.from({ length: 23 }, (_, i) => { const t = i / 22, a = t * 2.25 * 2 * PI, r = .03 + .15 * t, y = .86 + sin(a) * r * 1.15; return quanh(180 + cos(a) * r / rong(y) / D, rong(y) + .02, y); }), .021, { n: 2 })], { o: .022, non: 0, sai: .006 });
  mat(m, to, .225, 1.055, [.125, .135, .066], { yaw: 15, pit: -6, sau: .014, da: 'go', mi: [.66, -.02] });

  // gạo đầy vun
  m.mieng('dau', 'goDam', [tien([0, 0, 0], [[0, 1.24], [.56, 1.24], [.56, 1.27], [0, 1.27]], .045)], { o: .05, non: 0, sai: .012 });
  const dong = [cau([0, 1.31, 0], [.52, .13, .52]), cau([-.24, 1.38, .08], [.24, .15, .24]), cau([.24, 1.38, .04], [.25, .16, .25]), cau([-.08, 1.47, -.1], [.22, .15, .2]), cau([.13, 1.48, .05], [.19, .14, .19]), cau([0, 1.38, -.26], [.24, .14, .2])], gop = tuy((x, y, z) => { let d = 9; for (const q of dong) d = smin(d, q.d(x, y, z), .05); return d; }, [-.56, 1.15, -.56], [.56, 1.66, .56]);
  m.mieng('gao', 'gao', [gop], { o: .038, non: .008, bong: .3, sang: .08, sai: .0045 });
  const HAT = []; for (let i = 0; i < 15; i++) { const g = i * 137.5, r = .1 + .37 * sqrt((i + .5) / 15), [x, , z] = quanh(g, r, 0); let y = 1.75; for (let j = 0; j < 60; j++) { const d = gop.d(x, y, z); if (d < .003) break; y -= d * .8; } const t = i * 71; HAT.push(que([x - cos(t) * .035, y, z - sin(t) * .035], [x + cos(t) * .035, y, z + sin(t) * .035], .021)); }
  m.mieng('gao', 'gaoDam', HAT, { k: 0, o: .021, non: 0, sang: .16, sai: .005, vet: 0 });

  // hai tay, hai chày. Chày thật (ảnh người Seediq, Dogon, Tây Nguyên): cây gỗ dài thẳng, giữa thon khắc vòng để nắm, hai đầu to; nắm GIỮA thân, nhấc thẳng lên rồi dộng ĐẦU DƯỚI xuống.
  // canh (vai tới khuỷu), cang (khuỷu tới nắm tay): NGHI.coi đặt theo nắm tay, khuỷu chìa ra ngoài cho khỏi xuyên vành cối. Chày dài 1.56, đầu dưới cách nắm tay .78
  for (const [s, t] of [[1, 'T'], [-1, 'P']]) {
    const X = v => s * v, Q = (y0, y1, r0, r1) => que([X(CX), CY + y0, CZ], [X(CX), CY + y1, CZ], r0, r1);
    const ong1 = (x0, x1, r) => { const q = que([X(x0 - .2), CY, CZ], [X(x1 + .2), CY, CZ], r, r), g = (x0 + x1) / 2, l = (x1 - x0) / 2; return tuy((x, y, z) => max(q.d(x, y, z), abs(s * x - g) - l), [min(X(x0), X(x1)) - .01, CY - r - .01, CZ - r - .01], [max(X(x0), X(x1)) + .01, CY + r + .01, CZ + r + .01]); }; // ống cụt hai đầu, kéo dài không mọc gai
    m.mieng('canh' + t, 'go', [ong1(.6, .765, .1)], { o: .03, k: 0, non: 0 }); m.mieng('cang' + t, 'go', [ong1(.765, .93, .1)], { o: .03, k: 0, non: 0 }); m.mieng('khuyu' + t, 'go', [cau([X(.765), CY, CZ], [.102, .102, .102])], { o: .03, non: .003 });
    m.mieng('tay' + t, 'go', [cau([X(CX), CY, CZ], [.155, .135, .155]), ...[-.045, .045].map(d => khoet(que([X(CX - .14), CY + d, CZ + .12], [X(CX + .14), CY + d, CZ + .12], .016)))], { o: .032, k: .05 });
    m.mieng('chay' + t, 'chay', [Q(-.3, .3, .07, .07), Q(-.3, -.5, .07, .112), Q(-.5, -.67, .112, .112), Q(.3, .5, .07, .104), Q(.5, .68, .104, .1)], { o: .03, k: .05, non: .005, sai: .0048 });
    m.mieng('chay' + t, 'chayDam', [-.34, -.27, .27, .34].map(d => vong([X(CX), CY + d, CZ], .078, .019)), { o: .026, k: 0, non: .003 });
    m.mieng('chay' + t, 'gaoDam', [que([X(CX), CY - .655, CZ], [X(CX), CY - .665, CZ], .119, .119)], { o: .03, non: .005, sai: .006 });
  }
  // bệ loe có rãnh, hai bàn chân lùn thò ra
  m.mieng('goc', 'go', [tien([0, 0, 0], [[0, .07], [.52, .07], [.54, .12], [.43, .27], [.33, CO + .03], [0, CO + .05]], .025)], { o: .036, non: .006 });
  m.mieng('goc', 'goDam', [vong([0, .165, 0], .525, .034)], { o: .032, non: .003, sai: .006 });
  for (const [s, t] of [[1, 'T'], [-1, 'P']]) m.mieng('chan' + t, 'goDam', [cau([s * .27, .07, .34], [.17, .11, .26]), que([s * .25, .1, .1], [s * .25, .16, .06], .1), khoet(hop([s * .27, -.1, .3], [.4, .1, .5], .01))], { o: .034, k: .05 });

  khe(m, (a, b) => b === 'nham' || (/^(tay|chay|canh|cang|khuyu|gao)/.test(b) && a !== b && !(a.slice(0, 3) === 'tay' && b.slice(0, 4) === 'chay')) || (/^chan/.test(a) && b !== a));
  m.diem = { cao: 1.88, tam: [0, .85, 0], mieng: [0, .74, .68], tay: [-.93, .97, .3], beo: .62, dinh: [0, 1.6, 0] }; return xuat(m);
}
if (lam('coi2')) await gia();
