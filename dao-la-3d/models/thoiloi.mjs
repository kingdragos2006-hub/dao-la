// Thòi Lòi: cá thòi lòi bùn, mắt lồi trên đỉnh đầu, chống hai vây trước mà đứng. Ba dáng: thoiloi (vây lưng vàng), thoiloi1 (dựng buồm), thoiloi2 (vác lưới chài).
// Hình vẽ nhìn ngang, đổi sang 3D: z = (98-x)*0.01, y = (186-y)*0.01 (hàm net() đọc thẳng đường vẽ trong gamenow/art.js, art3.js). Xong mới phóng cả con theo HS.
import { Mo, xuat, cau, que, vong, day, tuy, chi, congQua } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, atan2, asin, cos, sin, PI } = Math, D = PI / 180;
const kep = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = kep((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), chuan = v => { const l = hypot(...v) || 1; return v.map(k => k / l); }, tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const huong = ([a, b, c]) => [-asin(kep(b, -1, 1)) / D, atan2(a, c) / D, 0]; // góc xoay để trục Z chĩa theo hướng này

// ---- miếng đất cán mỏng cắt theo hình ----
// đọc đường vẽ M L Q Z ra danh sách điểm
const net = (s, n = 7) => { const P = []; for (const [, c, so] of s.matchAll(/([MLQ])([^MLQZ]*)/g)) { const v = so.trim().split(/[ ,]+/).map(Number); if (c !== 'Q') { for (let i = 0; i < v.length; i += 2) P.push([v[i], v[i + 1]]); continue; } for (let i = 0; i < v.length; i += 4) { const [a, b] = P[P.length - 1]; for (let j = 1; j <= n; j++) { const t = j / n, u = 1 - t; P.push([u * u * a + 2 * u * t * v[i] + t * t * v[i + 2], u * u * b + 2 * u * t * v[i + 1] + t * t * v[i + 3]]); } } } return P; };
const doc = (s, n) => net(s, n).map(([x, y]) => [(98 - x) * .01, (186 - y) * .01]); // hình vẽ nhìn ngang -> [z, y]
const DOC = { o: [0, 0, 0], u: [0, 0, 1], v: [0, 1, 0], N: [1, 0, 0] }; // khung mặt phẳng dọc giữa thân
// tấm: khung K (gốc o, hai trục u v), đường viền pts, nửa độ dày th, o.cong(u,v): độ vồng theo hướng mặt tấm, o.mong: mỏng dần ra mép
function tam(K, pts, th, o = {}) {
  const n = pts.length, N = K.N || tich(K.u, K.v), bo = o.bo == null ? th : o.bo, cg = o.cong || (() => 0), U = pts.map(p => p[0]), V = pts.map(p => p[1]), u0 = min(...U), u1 = max(...U), v0 = min(...V), v1 = max(...V), vong = o.vong || 0;
  const f2 = (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9)), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };
  const d = (x, y, z) => { x -= K.o[0]; y -= K.o[1]; z -= K.o[2]; const u = x * K.u[0] + y * K.u[1] + z * K.u[2], v = x * K.v[0] + y * K.v[1] + z * K.v[2], w = x * N[0] + y * N[1] + z * N[2] - cg(kep(u, u0, u1), kep(v, v0, v1)), a = f2(u, v) + bo, b = abs(w) - th + bo; return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * (o.cong ? .85 : 1); };
  const e = th + vong, G = []; for (const u of [u0, u1]) for (const v of [v0, v1]) for (const w of [-e, e]) G.push([0, 1, 2].map(i => K.o[i] + K.u[i] * u + K.v[i] * v + N[i] * w)); return { d, lo: [0, 1, 2].map(i => min(...G.map(g => g[i])) - .01), hi: [0, 1, 2].map(i => max(...G.map(g => g[i])) + .01), k: o.k };
}
const tren = (K, u, v, w = 0) => { const N = K.N || tich(K.u, K.v); return [0, 1, 2].map(i => K.o[i] + K.u[i] * u + K.v[i] * v + N[i] * w); };

const DANG = {
  thoiloi: { HS: .97, mau: { da: '#3f86a8', dam: '#275a7a', bung: '#d8ecd4', dom: '#8ed1c9' } },
  thoiloi1: { HS: 1.03, mau: { da: '#3f86a8', dam: '#275a7a', bung: '#d8ecd4', dom: '#8ed1c9' } },
  thoiloi2: { HS: 1.03, mau: { da: '#4e8f86', dam: '#2c5d5c', bung: '#d8e8c4', dom: '#a7d8c6' } },
};
const CHUNG = { trang: '#fff8e2', den: '#2a1820', muc: '#2a1820', ma: '#ad8288', vang: '#e8b23a', nau: '#b97a18', go: '#7a4a2c', buom: '#c9502f', buom2: '#93301f', nep: '#f0b98a', nanh: '#fffdf4', do: '#d5402b', do2: '#8e2320', luoi: '#efe1b6', chi: '#7d8a94', phao: '#b98a4a', bun: '#7b5c43' };

async function nan(id) {
  const { HS, mau } = DANG[id], S1 = id === 'thoiloi1', S2 = id === 'thoiloi2', LON = S1 || S2;
  const m = new Mo(id, { non: .006, sai: .0045, bong: .5, mau: { ...CHUNG, ...mau } });
  // ---- khớp ----
  const MAT = [.185, 1.2, .37], VAI = [.35, .44, .06], HONG = [.2, .27, -.3], DUOI = [0, .43, -.6];
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .22, -.1]).khop('dau', 'than', [0, .58, .02]).khop('mat', 'dau', [0, MAT[1], MAT[2]]).khop('nham', 'dau', [0, MAT[1], MAT[2]]);
  m.khop('vay', 'than', [0, .92, -.12]).khop('duoi', 'than', DUOI).khop('tayT', 'than', VAI).khop('tayP', 'than', [-VAI[0], VAI[1], VAI[2]]).khop('chanT', 'goc', HONG).khop('chanP', 'goc', [-HONG[0], HONG[1], HONG[2]]);

  // ---- mình: đầu to cùn, thuôn dần về đuôi, ngực nhấc khỏi đất ----
  const rg = S2 ? 1.07 : 1, KH = [cau([0, .71, .33], [.415 * rg, .325, .41]), cau([0, .565, .36], [.375 * rg, .215, .345]), cau([0, .56, -.06], [.375 * rg, .345, .48], { xoay: [-13, 0, 0] }), que([0, .5, -.32], [0, .43, -.62], .26, .15)];
  const minh = tuy((x, y, z) => { let d = KH[0].d(x, y, z); for (let i = 1; i < 4; i++) d = smin(d, KH[i].d(x, y, z), .16); return d; }, [-.48, .14, -.82], [.48, 1.08, .78]);
  const MEM = { khop2: 'dau', tron: (x, y, z) => em(-.14, .16, z) }; // cổ uốn mềm khi gật đầu
  const phap = p => { const e = .01, d = minh.d; return chuan([d(p[0] + e, p[1], p[2]) - d(p[0] - e, p[1], p[2]), d(p[0], p[1] + e, p[2]) - d(p[0], p[1] - e, p[2]), d(p[0], p[1], p[2] + e) - d(p[0], p[1], p[2] - e)]); };
  const ban = (tu, h) => { h = chuan(h); let t = 0; for (let i = 0; i < 90; i++) { const d = minh.d(...cong(tu, h, t)); if (d > -5e-4) break; t -= d * .9; } return cong(tu, h, t); }; // từ trong bụng bắn ra tới mặt da
  const matNgang = (phi, y, them = 0) => { const p = ban([0, y, .3], [sin(phi * D), 0, cos(phi * D)]); return cong(p, phap(p), them); }; // phi: 0 trước mặt, 90 bên trái nó
  const matVong = (z, a, them = 0) => { const p = ban([0, .6, z], [sin(a * D), cos(a * D), 0]); return cong(p, phap(p), them); }; // a: 0 đỉnh lưng, 90 bên trái nó
  const dom = (p, r, dy = .012, o = {}) => { const n = phap(p), e = cau(p, r, { xoay: huong(n) }); return tuy((x, y, z) => smax(minh.d(x, y, z) - dy, e.d(x, y, z), .014), e.lo, e.hi, o.k); }; // miếng mỏng dán ôm theo da
  const ao = (vung, dy, lo, hi, k = .02) => tuy((x, y, z) => smax(minh.d(x, y, z) - dy, vung(x, y, z), k), lo, hi); // lớp áo ôm theo da trong một vùng

  m.mieng('than', 'da', [minh], { o: .044, sai: .0065, non: .005, ...MEM });
  m.mieng('than', 'bung', [ao((x, y, z) => (y - (.455 - .05 * em(-.3, -.62, z) + .02 * sin(z * 9) + .075 * em(.3, .72, z))) * .93, .013, [-.47, .15, -.72], [.47, .58, .78])], { o: .04, sai: .0065, non: .002, ...MEM });
  // vằn sẫm vắt ngang lưng như thòi lòi thật
  const van = (z0, w, y0) => ao((x, y, z) => (abs(z - z0 - .28 * (1 - y) + .02 * sin(y * 23)) - w * (.35 + .65 * kep((y - y0) / .3))) * .8, .012, [-.45, y0, z0 - .12], [.45, 1.04, z0 + .3]);
  m.mieng('than', 'dam', [van(-.05, .07, .6), van(-.27, .08, .5), van(-.48, .07, .42)], { o: .034, k: 0, non: 0, sai: .0065, ...MEM });
  // đốm sáng
  const DS = [[.03, 56, .066], [-.17, 74, .074], [-.36, 92, .054], [.0, 84, .042], [-.42, 48, .046]];
  m.mieng('than', 'dom', DS.flatMap(([z, a, r], i) => [1, -1].map(s => dom(matVong(z + (s < 0 ? .015 * (i % 3 - 1) : 0), s * a), [r, r * .84, .08], .024))), { o: .022, k: 0, non: 0, sai: .005, ...MEM });

  // ---- mặt: miệng rộng ngoác sang hai bên, má, khe mang ----
  const ngoac = S2 ? 60 : 64, yM = p => .595 + (LON ? .1 : .12) * p * p, mp = [-1, -.8, -.55, -.28, 0, .28, .55, .8, 1].map(p => matNgang(p * ngoac, yM(p), -.008));
  if (S2) mp.push(matNgang(ngoac + 5, .76, -.004)); // nhếch mép một bên
  m.mieng('dau', 'muc', [day(mp, mp.map((_, i) => i === 0 || i === mp.length - 1 ? .016 : .021), { n: 3 })], { o: .019, non: 0, vet: 0, sai: .005 });
  m.mieng('dau', 'dam', [1, -1].map(s => { const p = matNgang(s * 13, S2 ? .79 : .85, 0); return cau(p, [.03, .022, .02], { xoay: huong(phap(p)) }); }), { o: .015, k: 0, non: 0, sai: .003 }); // lỗ mũi
  m.mieng('dau', 'ma', [1, -1].map(s => dom(matNgang(s * 60, .565), [.078, .05, .08], .014)), { o: .021, k: 0, non: 0, sai: .0035 });
  m.mieng('than', 'dam', [1, -1].map(s => day([[.2, 60], [.135, 74], [.125, 90], [.17, 106]].map(([z, a]) => matVong(z, s * a, .006)), [.014, .025, .025, .014], { n: 3 })), { o: .021, k: 0, non: 0, sai: .006, ...MEM });
  if (S1) m.mieng('dau', 'nanh', [1, -1].map(s => { const p = matNgang(s * 24, yM(24 / ngoac) - .012, -.004); return que(p, cong(p, [s * .004, -.085, .012]), .032, .006); }), { o: .014, k: 0, non: 0, vet: 0, bong: .8, sai: .0012 });

  // ---- mắt lồi: hai cuống da dựng trên đỉnh đầu ----
  const nua = (q, z) => tuy((x, y, c) => smax(q.d(x, y, c), z - c, .02), [q.lo[0], q.lo[1], z - .03], q.hi); // bỏ nửa sau nằm khuất trong cuống mắt
  const XM = s => [-9, s * 20, 0], NC = s => cau([s * MAT[0], MAT[1], MAT[2]], [.138, .146, .13], { xoay: XM(s) });
  m.mieng('dau', 'da', [1, -1].map(s => [que([s * .18, .9, .27], [s * .18, 1.16, .27], .165, .15), cau([s * .18, 1.24, .275], [.145, .155, .135], { xoay: [-14, 0, 0] }), que([s * .178, 1.33, .25], [s * .176, 1.385, .235], .06, .03)]), { k: .06, o: .036, sai: .0065, non: .003 });
  m.mieng('mat', 'trang', [nua(NC(1), .3), nua(NC(-1), .3)], { k: 0, bong: .85, vet: 0, o: .026, non: 0, sai: .0042 });
  const chom = (nc, tm, n, rx, ry, dy, k = .012) => { n = chuan(n); const s = chuan([n[2], 0, -n[0]]), u = tich(n, s); return tuy((x, y, z) => { const a = x - tm[0], b = y - tm[1], c = z - tm[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; return max(smax(nc.d(x, y, z) - dy, (hypot(p / rx, q / ry) - 1) * min(rx, ry), k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); }; // miếng tròn dán cong theo nhãn cầu
  const T = s => [s * MAT[0], MAT[1], MAT[2]], nhin = (s, a, b) => [s * sin(a * D) * cos(b * D), sin(b * D), cos(a * D) * cos(b * D)];
  m.mieng('mat', 'den', [1, -1].map(s => chom(NC(s), T(s), nhin(s, 14, LON ? 0 : 6), .078, .086, .008)), { k: 0, bong: 1, vet: 0, o: .017, non: 0, sai: .0026 });
  m.mieng('mat', 'trang', [1, -1].map(s => chom(NC(s), cong(T(s), [-.03, .036, 0]), nhin(s, 14, LON ? 0 : 6), .027, .027, .015, .01)), { k: 0, bong: 1, vet: 0, o: .0115, non: 0, sang: .25, sai: .0018 });
  // mí mắt: dáng lớn lim dim, dáng nhỏ mắt mở to
  const MI = s => cau(T(s), [.15, .158, .143], { xoay: XM(s) });
  if (LON) {
    const ngh = S1 ? [.05, .34] : [.038, .19], cat = (s, x, y) => y - MAT[1] - ngh[0] - (abs(x) - MAT[0]) * ngh[1]; // mép mí: dốc vào trong là vẻ gan lì
    m.mieng('dau', 'da', [1, -1].map(s => { const q = MI(s); return tuy((x, y, z) => smax(q.d(x, y, z), -cat(s, x, y) * .93, .015), q.lo, q.hi); }), { k: 0, o: .027, non: .001, sai: .005 });
    m.mieng('dau', 'dam', [1, -1].map(s => { const q = MI(s), P = []; for (let i = 0; i <= 8; i++) { const a = (-78 + i * 19.5) * D + s * 20 * D, h = [sin(a), 0, cos(a)]; let t = .05, p; for (let k = 0; k < 40; k++) { p = [s * MAT[0] + h[0] * t, 0, MAT[2] + h[2] * t]; p[1] = MAT[1] + ngh[0] + (abs(p[0]) - MAT[0]) * ngh[1]; const d = q.d(...p); if (d > -5e-4) break; t -= d * .9; } P.push(p); } return day(P, P.map((_, j) => j === 0 || j === 8 ? .014 : .02), { n: 2 }); }), { k: 0, o: .019, non: 0, sai: .005 });
  }
  m.mieng('nham', 'da', [1, -1].map(s => nua(cau(T(s), [.154, .16, .148], { xoay: XM(s) }), .3)), { k: 0, o: .034, non: 0, sai: .007 });
  m.mieng('nham', 'muc', [1, -1].map(s => { const q = cau(T(s), [.154, .16, .148], { xoay: XM(s) }), P = []; for (let i = -2; i <= 2; i++) { const a = (i * 27 + s * 16) * D, h = [sin(a), 0, cos(a)]; let t = .05, p; for (let k = 0; k < 40; k++) { p = [s * MAT[0] + h[0] * t, MAT[1] - .05 + i * i * .011, MAT[2] + h[2] * t]; const d = q.d(...p); if (d > -5e-4) break; t -= d * .9; } P.push(p); } return day(P, [.011, .017, .018, .017, .011], { n: 3 }); }), { k: 0, o: .018, non: 0, vet: 0, sai: .006 });

  // ---- vây trước làm tay: bắp tay thịt, bàn vây xoè chống đất ----
  for (const [t, s] of [['T', 1], ['P', -1]]) {
    const CO = [s * .53, .27, .2], u = chuan([s * .46, -.56, .72]), v = chuan([u[2], 0, -u[0]]), K = { o: CO, u, v };
    m.mieng('tay' + t, 'da', [day([[s * .3, .47, .04], [s * .42, .45, .09], [s * .505, .37, .15], cong(CO, u, .03)], [.12, .115, .1, .078], { n: 4 })], { o: .036, non: .003, sai: .006 });
    const vien = congQua([[-.06, -.07], [.08, -.15], [.25, -.24], [.35, -.22], [.375, -.14], [.41, -.07], [.41, .02], [.4, .1], [.36, .2], [.26, .24], [.08, .15], [-.06, .07]], 3), cg = (a, b) => .05 * (b * b / .04) * -1 * kep(a / .3) * .8;
    m.mieng('tay' + t, 'dam', [tam(K, vien, .038, { cong: cg, vong: .06 })], { o: .032, non: .002, sai: .006 });
    m.mieng('tay' + t, 'dom', [-.44, 0, .44].map(g => day([.08, .2, .33].map(l => { const a = l * cos(g), b = l * sin(g); return tren(K, a, b, cg(a, b) + .038 * (tich(u, v)[1] > 0 ? 1 : -1)); }), [.015, .021, .015], { n: 2 })), { o: .021, k: 0, non: 0, sai: .007 });
    // vây bụng: hai bàn nhỏ phía sau
    const u2 = chuan([s * .8, -.42, -.3]), v2 = chuan([u2[2], 0, -u2[0]]), K2 = { o: HONG.map((h, i) => i ? h : h * s), u: u2, v: v2 };
    m.mieng('chan' + t, 'dam', [tam(K2, congQua([[-.05, -.06], [.16, -.1], [.34, -.13], [.42, -.05], [.43, .04], [.36, .12], [.16, .1], [-.05, .06]], 3), .036)], { o: .034, non: .002, sai: .005 });
  }

  // ---- đuôi ----
  m.mieng('duoi', 'da', [que([0, .43, -.6], [0, .42, -.72], .152, .11)], { o: .036, non: .003, sai: .005 });
  const cd = (z, y) => .05 * sin((z + .6) * 5);
  m.mieng('duoi', 'dam', [tam(DOC, doc(S2 ? 'M158 134Q178 112 204 110Q194 130 205 154Q178 160 158 155Z' : LON ? 'M160 136Q182 132 192 104Q210 120 201 146Q192 166 160 161Z' : 'M160 136Q176 130 180 102Q198 118 192 143Q186 162 160 159Z', 6), .04, { cong: cd, vong: .06 })], { o: .03, non: .002, sai: .0045 });
  const gd = S2 ? ['M174 139L196 119', 'M176 144L192 134', 'M174 149L197 149'] : LON ? ['M170 146L193 118', 'M174 151L198 135', 'M168 156L191 151'] : ['M168 146L186 114', 'M172 152L191 130', 'M166 155L186 148'];
  m.mieng('duoi', 'dom', gd.map(g => { const [a, b] = doc(g); return day([0, .5, 1].map(t => { const z = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [cd(z, y), y, z]; }), [.05, .055, .047], { n: 2 }); }), { o: .025, k: 0, non: 0, sai: .006 });

  // ---- lưng: vây, buồm hoặc lưới ----
  if (!LON) {
    const cv = (z, y) => .045 * sin((y - .8) * 4 + z * 3);
    m.mieng('vay', 'vang', [tam(DOC, doc('M88 106Q92 50 120 40Q119 57 130 60Q136 47 150 48Q143 68 156 76Q158 96 150 118Z', 6), .038, { cong: cv, vong: .06 })], { o: .03, non: .003, sai: .0045 });
    m.mieng('vay', 'nau', ['M104 96L119 50', 'M120 96L131 66', 'M134 100L148 56'].map(g => { const [a, b] = doc(g); return day([0, .5, 1].map(t => { const z = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [cv(z, y), y, z]; }), [.056, .054, .044], { n: 3 }); }), { o: .025, k: 0, non: 0, sai: .0045 });
  }

  if (S1) { // cột buồm và cánh buồm nâu có nan, no gió phồng sang một bên
    const BUOM = doc('M118 14Q152 16 169 48Q168 62 177 72Q175 86 180 97Q148 110 111 103Z', 6), z0 = y => -.135 - (y - .8) * .115, cb = (z, y) => { const t = kep((z0(y) - z) / .62); return .17 * sin(PI * (t * .86 + .06)) * (.55 + .45 * sin(PI * kep((y - .78) / .98))) - .02; };
    m.mieng('vay', 'buom', [tam(DOC, BUOM, .032, { cong: cb, vong: .18 })], { o: .034, non: .003, sai: .004 });
    m.mieng('vay', 'buom2', [chi(tam(DOC, BUOM, .04, { cong: cb, vong: .18 }), tam(DOC, doc('M136 8Q152 40 156 66Q160 92 156 116L200 116L200 8Z'), .4))], { o: .034, non: 0, sai: .004 });
    m.mieng('vay', 'nep', ['M115 40Q146 42 171 48', 'M113 63Q148 65 180 72', 'M111 86Q148 90 184 96'].map(g => { const P = doc(g, 5); return day(P.map(([z, y]) => [cb(z, y), y, z]), P.map((_, i) => .05 - .003 * i), { thang: 1 }); }), { o: .028, k: 0, non: 0, sai: .0045 });
    m.mieng('vay', 'go', [que([0, .74, -.128], [0, 1.77, -.246], .056, .04), cau([0, 1.79, -.248], [.06, .05, .06])], { o: .03, k: .02, non: .003, sai: .0045 });
    m.mieng('vay', 'luoi', [.985, 1.035].map((y, i) => vong([0, y, z0(y)], .058, .026, { xoay: [-7 + i * 5, 0, i * 6 - 3] })), { o: .02, k: 0, non: 0, sai: .005 }); // dây quấn chân cột
  }
  if (S2) { // lưới chài trùm lưng: chóp có phao gỗ, mép viền dây, chì đeo quanh
    const DINH = [0, 1.55, -.36], VM = a => [.53 * sin(a), .88 + .12 * cos(a) - .33 * sin(a) ** 2, -.4 + .45 * cos(a)], L_ = (a, w) => { const r = VM(a), s = sin(w * 90 * D), c = 1 - cos(w * 90 * D); return [r[0] * s, DINH[1] + (r[1] - DINH[1]) * c, DINH[2] + (r[2] - DINH[2]) * s]; }, SO = 8, S = [];
    for (let i = 0; i < SO; i++) for (const h of [1, -1]) { const P = []; for (let j = 0; j <= 6; j++) { const w = .12 + .88 * j / 6; P.push(L_((i * 360 / SO + h * 80 * w) * D, w)); } S.push(day(P, .023, { thang: 1 })); }
    m.mieng('vay', 'luoi', S, { o: .026, k: .02, non: 0, vet: 0, sai: .014 });
    const vien = []; for (let i = 0; i <= 28; i++) vien.push(VM(i / 28 * 2 * PI)); m.mieng('vay', 'phao', [day(vien, .03, { thang: 1 })], { o: .03, k: 0, non: 0, sai: .01 });
    const chiD = []; for (let i = 0; i < 10; i++) { const p = VM((i + .5) / 10 * 2 * PI); chiD.push(cau(p, .062)); } m.mieng('vay', 'chi', chiD, { o: .032, k: 0, non: 0, bong: .7, sai: .008 });
    m.mieng('vay', 'phao', [que([0, 1.53, -.35], [0, 1.6, -.37], .1, .085), cau([0, 1.69, -.42], [.075, .085, .085]), que([0, 1.7, -.44], [0, 1.72, -.52], .05, .025)], { o: .034, k: .06, non: .003, sai: .006 });
    // khăn đỏ buộc quanh đầu, dưới chân mắt
    m.khop('khan', 'dau', [.31, 1.0, .05]);
    const cuong = [1, -1].map(s => que([s * .18, .9, .27], [s * .18, 1.16, .27], .165, .15)), dauTo = (x, y, z) => smin(minh.d(x, y, z), min(cuong[0].d(x, y, z), cuong[1].d(x, y, z)), .06), dai = (x, y, z) => abs(y - (.918 - .17 * (z - .62))) - .043, LO = [-.5, .78, -.1], HI = [.5, 1.14, .8];
    m.mieng('dau', 'do', [tuy((x, y, z) => smax(dauTo(x, y, z) - .03, dai(x, y, z), .03), LO, HI)], { o: .034, non: .002, sai: .006 });
    m.mieng('dau', 'luoi', [tuy((x, y, z) => { const b = ((atan2(x, z - .2) / D + 375) % 30) - 15; return smax(smax(dauTo(x, y, z) - .037, dai(x, y, z) + .002, .02), (abs(b) - 3.6) * D * .4, .012); }, LO, HI)], { o: .025, k: 0, non: 0, sai: .0075 }); // sọc khăn rằn
    m.mieng('khan', 'do', [cau([.31, 1.01, .05], [.065, .06, .06]), tam({ o: [.32, 1.01, .03], u: chuan([.45, .12, -.85]), v: chuan([-.1, 1, .1]) }, [[-.03, -.03], [.14, -.1], [.27, -.12], [.23, -.03], [.29, .07], [.14, .06], [-.03, .03]], .026, { cong: u => .03 * sin(u * 14), vong: .03 }), tam({ o: [.33, .99, .04], u: chuan([.62, -.42, -.6]), v: chuan([.35, .9, -.25]) }, [[-.03, -.03], [.1, -.08], [.22, -.1], [.19, -.02], [.24, .06], [.1, .05], [-.03, .03]], .024, { cong: u => -.03 * sin(u * 14), vong: .03 })], { o: .028, k: .03, non: .002, sai: .006 });
  }
  await xong(m, id, HS);
}

async function xong(m, id, HS) {
  // phóng cả con; dáng nhiều đồ thì giảm lưới mạnh tay hơn cho vừa số tam giác
  for (const q of m.mieng_) if (q.c.sai < .012) q.c.sai *= { thoiloi: .76, thoiloi1: .96, thoiloi2: 1.06 }[id];
  for (const q of m.mieng_) { const d = q.d; q.d = (x, y, z) => d(x / HS, y / HS, z / HS) * HS; q.lo = q.lo.map(v => v * HS); q.hi = q.hi.map(v => v * HS); if (q.tron) { const t = q.tron; q.tron = (x, y, z) => t(x / HS, y / HS, z / HS); } }
  for (const k of m.xuong_) k.at = k.at.map(v => +(v * HS).toFixed(4));
  // mí nhắm đang giấu đi thì không được in bóng tối lên mắt
  const het = m.mieng_, laN = q => m.xuong_[q.kh].ten === 'nham', ds = het.filter(q => !laN(q)), goc = m.chung; let nay = null; het.forEach(q => { const c = q.c; Object.defineProperty(q, 'c', { get() { nay = q; return c; } }); });
  m.chung = function (x, y, z) { if (laN(nay)) return goc.call(this, x, y, z); this.mieng_ = ds; const d = goc.call(this, x, y, z); this.mieng_ = het; return d; };
  const D_ = { thoiloi: { cao: 1.42 }, thoiloi1: { cao: 1.9 }, thoiloi2: { cao: 1.83 } }[id], h = v => v.map(k => +(k * HS).toFixed(3));
  m.diem = { cao: D_.cao, tam: h([0, .6, 0]), mieng: h([0, .6, .78]), tay: h([.69, .08, .45]), beo: .62 };
  await xuat(m);
}
const chon = process.argv.slice(2); for (const id of Object.keys(DANG)) if (!chon.length || chon.includes(id)) await nan(id);
