// Hai dáng tiến hoá của Cóc Tía: coc1 Cậu Ông Trời (mũ cánh chuồn, áo quan, ngồi trống đỏ, mây giông đội sau lưng), coc2 Cóc Cầu Mưa (xanh rêu, nhắm mắt chắp tay, che tàu lá khoai).
// Theo hình vẽ coc(a, 1) trong art2.js và DRAWB.coc trong art3.js. Cách nặn mượn của models/coc.mjs; chép tay chứ không import, vì nạp file đó là nó ghi đè luoi/coc.js.
// node models/coc_tien.mjs [khoá...]   Khớp trùng tên dáng gốc để chạy chung NGHI.coc và DIEN.coc: goc than dau mat nham ham luoi tayT tayP chanT chanP may mua.
// Nhớ: NGHI.coc xoay khớp `may` theo máy (-45 - yaw độ), trôi ±.12 và thu về 0 lúc gục, nên thứ gắn vào `may` phải tròn đều quanh trục đứng và chân phải cắm sâu vào khối khác.
import { Mo, xuat, cau, que, tru, vong, tien, day, khoet, tuy, chi } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, cos, sin, atan2, PI } = Math, D = PI / 180;

// ---- đồ nghề ----
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; }, smin = (a, b, k) => -smax(-a, -b, k), sm = t => { t = max(0, min(1, t)); return t * t * (3 - 2 * t); };
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const cat = (p, f) => tuy((x, y, z) => max(p.d(x, y, z), f(x, y, z)), p.lo, p.hi, p.k); // chỉ giữ phần f < 0
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { const l = hypot(...n); n = n.map(v => v / l); const s = [n[2], 0, -n[0]], ls = hypot(...s); s[0] /= ls; s[2] /= ls; const u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2], t = a * n[0] + b * n[1] + c * n[2], p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2], e = (hypot(p / rx, q / ry) - 1) * min(rx, ry); return max(smax(nc.d(x, y, z) - dy, e, k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };
const truoc = (x, y, f, z0 = 1.2) => { let z = z0; for (let i = 0; i < 90; i++) { const d = f(x, y, z); if (d < 5e-4 || z < -1) break; z -= d * .8; } return z; }; // chạm mặt trước của khối
const phapT = (f, p, e = .01) => { const g = [0, 1, 2].map(i => { const a = p.slice(), b = p.slice(); a[i] += e; b[i] -= e; return f(...a) - f(...b); }), l = hypot(...g) || 1; return g.map(v => v / l); };
const ghim = (f, goc, h) => { let t = 1.4; const l = hypot(...h); h = h.map(v => v / l); for (let i = 0; i < 120; i++) { const d = f(...goc.map((v, j) => v + h[j] * t)); if (d < 5e-4) break; t -= d * .7; } return goc.map((v, j) => v + h[j] * t); }; // bắn từ ngoài vào cho chạm da
const dia = (p, n, r, dy, nhoc) => { const c = p.map((v, i) => v + n[i] * nhoc), k = r / dy; return tuy((x, y, z) => { const a = x - c[0], b = y - c[1], q = z - c[2], t = a * n[0] + b * n[1] + q * n[2], w = sqrt(max(0, a * a + b * b + q * q - t * t)); return (hypot(w, t * k) - r) / k * 1.6; }, c.map(v => v - r), c.map(v => v + r)); };
const ngon = (x, y, z, g, r, d, ha = .012) => { const a = g * D; return que([x, y, z], [x + sin(a) * d, y - ha, z + cos(a) * d], r * .92, r); };
const mun = (m, khop, f, ds, o = {}) => { const c = ds.map(([p, r]) => [p, phapT(f, p), r]); m.mieng(khop, 'munDam', c.map(([p, n, r]) => dia(p, n, r * 1.24, r * .42, 0)), { k: 0, o: .021, non: 0, sai: .0035, ...o }); m.mieng(khop, 'mun', c.map(([p, n, r]) => dia(p, n, r * .84, r * .56, r * .22)), { k: 0, o: .018, non: 0, bong: .5, sai: .0035, ...o }); }; // mụn cóc: đế sẫm, trên dán một cục nhạt
// tấm phẳng cắt theo đa giác trong mặt phẳng (u, v), dày 2t, đặt ở at rồi xoay quanh trục đứng
const kcv = (P, x, y) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx, by] = P[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = max(0, min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))), qx = wx - ex * t, qy = wy - ey * t; d = min(d, qx * qx + qy * qy); const a = y >= ay, b = y < by, c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return s * sqrt(d); };
const tam = (P, at, xoay, t, bo = .014) => { const c = cos(xoay * D), s = sin(xoay * D), R = max(...P.map(p => abs(p[0]))) + .05; return tuy((x, y, z) => { x -= at[0]; z -= at[2]; const a = kcv(P, x * c - z * s, y - at[1]) + bo, b = abs(x * s + z * c) - t + bo; return (min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - bo) * .9; }, [at[0] - R, at[1] + min(...P.map(p => p[1])) - .04, at[2] - R], [at[0] + R, at[1] + max(...P.map(p => p[1])) + .04, at[2] + R]); };
// lưỡi: nằm dọc +Z, dài đúng 1.0 từ khớp (y như dáng gốc)
const luoi = (m, M) => m.mieng('luoi', 'luoi', [tuy((x, y, z) => { const a = z - M[2], t = max(0, min(1, a)), e = .062 + .034 * sm((t - .72) / .2), q = a > 1 - e ? hypot(x, a - (1 - e)) - e : a < 0 ? hypot(max(abs(x) - e, 0), a) : abs(x) - e, h = abs(y - M[1]) - (.03 + .012 * sm((t - .75) / .2)); return smax(q, h, .045); }, [-.1, M[1] - .055, M[2] - .01], [.1, M[1] + .055, M[2] + 1])], { o: .03, non: .002, bong: .75 });

// xuất: tối ở khe chỉ tính giữa các phần không rời nhau (như dáng gốc)
async function ra(m, tay) { // tay: 1 thì hai tay không in bóng khe cố định lên bụng
  let nay = 'minh'; const KY = { may: ['minh', 'mua', 'luoi', 'nham', 'mat', 'mi'], mua: ['minh', 'may', 'luoi', 'nham', 'mat', 'mi'], luoi: ['minh', 'may', 'mua', 'nham', 'mat', 'mi'], minh: ['may', 'mua', 'luoi', 'nham'], mi: ['may', 'mua', 'luoi', 'nham'], mat: ['may', 'mua', 'luoi', 'nham', 'mi'], nham: ['may', 'mua', 'luoi'] };
  if (tay) { KY.tay = KY.minh; KY.minh = KY.minh.concat('tay'); }
  const het = m.mieng_, nh = het.map(p => { const t = m.xuong_[p.kh].ten; return p.c.mi ? 'mi' : tay && /^tay/.test(t) ? 'tay' : KY[t] ? t : 'minh'; }), ds = Object.fromEntries(Object.entries(KY).map(([k, bo]) => [k, het.filter((p, i) => !bo.includes(nh[i]))])), chungGoc = m.chung;
  het.forEach((p, i) => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = nh[i]; return c; } }); });
  m.chung = function (x, y, z) { this.mieng_ = ds[nay]; const d = chungGoc.call(this, x, y, z); this.mieng_ = het; return d; };
  if (process.env.DEM) { const nu = m.nuong; m.nuong = async function () { const g = await nu.call(this); console.log(g.dem.map(([i, n]) => `${i} ${this.xuong_[het[i].kh].ten}: ${n}`).join(', ')); return g; }; }
  await xuat(m); 
}

// ===== Cậu Ông Trời =====
async function cauOngTroi() {
  const MAT = [.31, 1.215, .195], MIENG = [0, .895, .40], MAY = [0, 1.22, -.66], GT = .405; // GT: mặt trống
  const m = new Mo('coc1', { non: .005, sai: .007, mau: { tia: '#a66468', tiaDam: '#7c4450', kem: '#f0cb9c', mun: '#dc988a', munDam: '#6e3444', mat: '#ffe57e', den: '#2a1820', mep: '#4a202c', hong: '#3d1420', luoi: '#ee8f96', rang: '#fdf3e0', trang: '#ffffff', may: '#8d9bac', mayDam: '#5f6c7c', set: '#ffd53f', do: '#c9463b', doDam: '#8c2a2b', da: '#e9d3a4', vang: '#f8cb3c', camDam: '#c98412', ao: '#4d73a6', aoDam: '#2f4f7e', lot: '#f3ead8', mu: '#332c3c', go: '#dcb472' } });
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .42, -.05]).khop('dau', 'than', [0, .78, -.05]).khop('mat', 'dau', MAT.map((v, i) => i ? v : 0)).khop('nham', 'dau', MAT.map((v, i) => i ? v : 0));
  m.khop('ham', 'dau', [0, .93, .12]).khop('luoi', 'dau', MIENG).khop('tayT', 'than', [.38, .70, .10]).khop('tayP', 'than', [-.38, .70, .10]).khop('chanT', 'goc', [.40, .50, -.12]).khop('chanP', 'goc', [-.40, .50, -.12]);
  m.khop('may', 'goc', MAY).khop('mua', 'may', [0, 1.2, -.66]).khop('giong', 'than', [0, .95, -.42]).khop('setT', 'giong', [.64, .93, -.46]).khop('setP', 'giong', [-.64, .93, -.46]).khop('mu', 'dau', [0, 1.33, -.1]).khop('chuonT', 'mu', [.2, 1.51, -.29]).khop('chuonP', 'mu', [-.2, 1.51, -.29]);

  // trống: tang đỏ phình bụng, mặt da, đinh đồng quanh vành
  const tang = y => .665 + .062 * sin(max(0, min(1, y / GT)) * PI);
  m.mieng('goc', 'do', [tien([0, 0, 0], [[0, .014], [.62, .014], [.685, .09], [.708, .19], [.69, .30], [.655, GT - .03], [0, GT - .03]], .014)], { o: .05, non: .004, bong: .55 });
  m.mieng('goc', 'da', [tien([0, 0, 0], [[0, GT - .06], [.692, GT - .06], [.68, GT - .024], [.64, GT - .012], [0, GT - .008]], .014)], { o: .04, non: .001, bong: .2, sai: .0065 }); // da trùm qua vành
  const N = 13; m.mieng('goc', 'vang', Array.from({ length: N }, (_, i) => { const a = i / N * 2 * PI + .24, y = GT - .115, r = tang(y) + .006; return cau([sin(a) * r, y, cos(a) * r], .036); }), { k: 0, o: .028, non: 0, bong: .7, vet: 0, sai: .007 });

  // thân trong áo quan: cổ tròn, thắt đai, bố tử vàng trước ngực
  const THAN = tuy((x, y, z) => smin(cau([0, .50, -.03], [.46, .30, .41]).d(x, y, z), cau([0, .69, -.03], [.42, .20, .36]).d(x, y, z), .12), [-.5, .2, -.48], [.5, .92, .42]);
  m.mieng('than', 'ao', [cat(THAN, (x, y) => max(y - .84, .34 - y))], { o: .042, non: .006, bong: .3 });
  const F = [0, .60], zF = (x, y) => truoc(x, y, THAN.d);
  const vuong = (r, dy) => tuy((x, y, z) => { const a = [abs(x - F[0]) - r + .012, abs(y - F[1]) - r * .86 + .012, abs(THAN.d(x, y, z)) - dy + .008]; return hypot(max(a[0], 0), max(a[1], 0), max(a[2], 0)) + min(max(...a), 0) - .012; }, [-r - .02, F[1] - r, .2], [r + .02, F[1] + r, .5]);
  m.mieng('than', 'vang', [vuong(.128, .028)], { o: .026, non: .002, bong: .5 }); m.mieng('than', 'camDam', [vuong(.074, .044)], { o: .024, non: .001, bong: .4 });
  // đai áo quanh bụng, cổ lót trắng, vạt trước rủ qua vành trống
  const quanh = (f, y, r, a0, a1, n, z0 = -.03) => day(Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * D; return ghim(f, [0, y, z0], [sin(a), 0, cos(a)]); }), r, { n: 2 });
  m.mieng('than', 'aoDam', [quanh(THAN.d, .50, .034, 24, 336, 16)], { o: .036, non: 0, sai: .009 });
  const VAT = [[GT + .10, .30], [GT + .045, .42], [GT + .032, .56], [GT + .022, .655], [GT - .05, .712], [.24, .738], [.165, .73]], vat = (rong, r) => tuy((x, y, z) => { let d = 1e9; for (let i = 0; i < VAT.length - 1; i++) { const [y0, z0] = VAT[i], [y1, z1] = VAT[i + 1], c = sqrt(max(0, 1 - (x / 1.02) ** 2)), a = z / c, ey = y1 - y0, ez = z1 - z0, t = max(0, min(1, ((y - y0) * ey + (a - z0) * ez) / (ey * ey + ez * ez))); d = min(d, hypot(y - y0 - ey * t, a - z0 - ez * t)); } return smax(d - r, abs(x) - rong - .07 * max(0, z - .35), .015) * .92; }, [-rong - .06, .10, .25], [rong + .06, GT + .14, .80]);
  const MEMV = { khop2: 'than', tron: (x, y, z) => 1 - sm((z - .36) / .2) };
  m.mieng('goc', 'vang', [vat(.188, .021)], { o: .027, non: 0, sai: .0085, ...MEMV }); m.mieng('goc', 'ao', [cat(vat(.142, .036), (x, y) => .220 - y)], { o: .031, non: 0, sai: .0085, ...MEMV });

  // đầu và hàm: mồm rộng hơi hé, răng cưa
  const DAU = cau([0, 1.04, -.005], [.545, .24, .445]), GAY = cau([0, .925, -.10], [.515, .225, .36]), H1 = cau([0, .945, .11], [.495, .175, .355]), H2 = cau([0, .84, .115], [.375, .13, .325]);
  const HAM = tuy((x, y, z) => smin(H1.d(x, y, z), H2.d(x, y, z), .07), [-.51, .70, -.28], [.51, 1.13, .47]), mom = x => .935 + .20 * x * x, HE = .052; // HE: độ hé của mồm
  const uMat = s => cau([s * .31, 1.205, .10], [.182, .19, .178], { k: .08 }), so = tuy((x, y, z) => smin(DAU.d(x, y, z), GAY.d(x, y, z), .10), [-.56, .68, -.47], [.56, 1.3, .45]);
  const khoang = tuy((x, y, z) => max(HAM.d(x, y, z) - .014, y - mom(x)), [-.52, .68, -.30], [.52, 1.0, .5], .014), oMat = s => khoet(phong(cau([s * MAT[0], MAT[1], MAT[2]], [.118, .118, .11]), .004));
  m.mieng('dau', 'tia', [so, uMat(1), uMat(-1), khoet(khoang), oMat(1), oMat(-1)], { k: .09, o: .042, non: .004, sai: .0085 });
  m.mieng('ham', 'kem', [tuy((x, y, z) => smax(HAM.d(x, y, z), y - mom(x) + HE, .022), [-.51, .70, -.28], [.51, .97, .48])], { o: .036, non: .004 });
  m.mieng('dau', 'hong', [tuy((x, y, z) => max(HAM.d(x, y, z) + .045, y - mom(x) - .01, mom(x) - .16 - y), [-.46, .76, -.24], [.46, 1.0, .45])], { k: 0, non: 0, o: .036, bong: .4, vet: 0 });
  const mz = (x, y) => truoc(x, y, DAU.d), mep = []; for (let i = -6; i <= 6; i++) { const x = i / 6 * .47, y = mom(x) + .004; mep.push([x, y, max(.05, mz(x, y)) - .002]); } const kh = [.507, 1.035, .08]; kh[2] = mz(kh[0], kh[1]); mep.unshift([-kh[0], kh[1], kh[2]]); mep.push(kh);
  m.mieng('dau', 'mep', [day(mep, mep.map((_, i) => i === 0 || i === mep.length - 1 ? .010 : .0165), { n: 2 })], { o: .019, non: 0, vet: 0 });
  // răng: nón đất trắng chúc xuống từ mép trên
  m.mieng('dau', 'rang', [-.36, -.255, -.152, -.05, .05, .152, .255, .36].map((x, i) => { const y = mom(x) + .006, z = truoc(x, y - .03, HAM.d) - .010, l = .054 + (i % 2) * .008; return day([[x, y, z - .016], [x, y - l, z - .004]], [.037, .012], { thang: 1 }); }), { k: 0, o: .021, non: 0, bong: .6, vet: 0 });
  m.mieng('dau', 'mep', [1, -1].map(s => { const x = s * .062, y = 1.085; return cau([x, y, truoc(x, y, so.d) - .002], [.022, .019, .015]); }), { k: 0, o: .017, non: 0, vet: 0 });

  // mắt: mí sụp chéo vào giữa, oai mà cau có
  const RM = [.12, .12, .112], XM = s => ({ xoay: [-4, s * 12, 0] }), ph = (s, r = 0) => cau([s * MAT[0], MAT[1], MAT[2]], RM.map(v => v + r), XM(s)), nep = (s, x) => MAT[1] + .036 + (s * x - MAT[0]) * .26;
  m.mieng('mat', 'mat', [ph(1), ph(-1)], { k: 0, bong: .8, vet: 0, o: .027, non: 0, sang: .26 });
  m.mieng('mat', 'den', [1, -1].map(s => chom(ph(s), [s * (MAT[0] - .008), MAT[1] - .012, MAT[2]], [-s * .04, .02, 1], .058, .064, .008)), { k: 0, bong: 1, vet: 0, o: .017, non: 0, sai: .0024 });
  m.mieng('mat', 'trang', [1, -1].map(s => chom(ph(s), [s * (MAT[0] - .008) - .02, MAT[1] + .004, MAT[2]], [-s * .04, .02, 1], .019, .019, .014, .01)), { k: 0, bong: 1, vet: 0, o: .0105, non: 0, sang: .25, sai: .0015 });
  m.mieng('dau', 'tia', [1, -1].map(s => cat(ph(s, .026), (x, y) => (nep(s, x) - y) * .92)), { k: 0, o: .027, non: .002, mi: 1 });
  m.mieng('dau', 'mep', [1, -1].map(s => day([-1, -.5, 0, .5, 1].map(t => { const x = s * (MAT[0] + t * .132), y = nep(s, x); return [x, y, max(MAT[2] + .03, truoc(x, y, ph(s, .024).d) - .002)]; }), [.010, .0165, .018, .0165, .010], { n: 3 })), { k: 0, o: .0175, non: 0, vet: 0, mi: 1 });
  m.mieng('nham', 'tia', [1, -1].map(s => cat(ph(s, .018), (x, y) => (y - nep(s, x) - .01) * .92)), { k: 0, o: .032, non: 0, sai: .0085 });
  m.mieng('nham', 'mep', [1, -1].map(s => day([-1, -.5, 0, .5, 1].map(t => { const x = s * MAT[0] + t * .088, y = MAT[1] - .058 + t * t * .034; return [x, y, truoc(x, y, ph(s, .018).d) + .001]; }), [.010, .0155, .0165, .0155, .010], { n: 3 })), { k: 0, o: .017, non: 0, vet: 0 });
  const da = (x, y, z) => min(so.d(x, y, z), uMat(1).d(x, y, z), uMat(-1).d(x, y, z));
  mun(m, 'dau', da, [[0, 1.17, .046], [-.40, 1.075, .042], [.405, 1.085, .046]].map(([x, y, r]) => [[x, y, truoc(x, y, da)], r]));

  // mũ cánh chuồn: chỏm trước tròn, gò sau cao, viền chỉ vàng, hột đỏ giữa trán
  const CHOM = cau([0, 1.36, -.15], [.33, .205, .275]), GO = cau([0, 1.575, -.255], [.225, .215, .165]), MU = tuy((x, y, z) => smax(smin(CHOM.d(x, y, z), GO.d(x, y, z), .018), 1.275 - y, .03), [-.36, 1.24, -.45], [.36, 1.80, .14]);
  const quanhMu = (y, r) => day(Array.from({ length: 17 }, (_, i) => { const a = i / 16 * 2 * PI; return ghim(MU.d, [0, y, -.15], [sin(a), 0, cos(a)]); }), r, { n: 2 });
  m.mieng('mu', 'mu', [MU], { o: .038, non: .005, bong: .5 });
  m.mieng('mu', 'vang', [quanhMu(1.318, .023), ], { o: .029, non: 0, bong: .7, vet: 0, sai: .0085 });
  { const P = []; for (let i = -4; i <= 4; i++) { const a = i / 4 * 82 * D; P.push(ghim(GO.d, [0, 1.575, -.255], [sin(a), .28 * cos(a * 1.1), cos(a)])); } m.mieng('mu', 'vang', [day(P, [.012, .02, .021, .021, .021, .021, .021, .02, .012], { n: 2 })], { o: .023, non: 0, bong: .7, vet: 0 }); }
  { const y = 1.42, z = truoc(0, y, MU.d); m.mieng('mu', 'do', [cau([0, y, z + .012], [.066, .066, .05])], { o: .026, non: 0, bong: .8 }); m.mieng('mu', 'vang', [vong([0, y, z + .004], .068, .017, { xoay: [62, 0, 0] })], { o: .021, non: 0, bong: .7, vet: 0 }); }
  // hai cánh chuồn: phiến dẹt đầu tròn, ngửa mặt lên trời cho máy trên cao thấy
  for (const [S, s] of [['T', 1], ['P', -1]]) {
    const a = [s * .15, 1.50, -.29], b = [s * .80, 1.565, -.29], L = hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, G = 48 * D; // G: ngửa bao nhiêu
    const pv = (x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = x * ux + y * uy, v0 = -x * uy * s + y * ux * s, v = s * v0 * cos(G) - z * sin(G), n = s * v0 * sin(G) + z * cos(G); return [t, v, n]; };
    const w = t => .040 + .052 * sm((t - .05) / .3), phien = (dy, bo) => tuy((x, y, z) => { const [t, v, n] = pv(x, y, z), W = w(t) - bo, e = L - w(L), q = t > e ? hypot(t - e, v) - W : abs(v) - W; return smax(smax(q, -t + bo, .01), abs(n - .03 * sin(t / L * PI)) - dy, .016) * .9; }, [min(a[0], b[0]) - .1, 1.36, -.46], [max(a[0], b[0]) + .1, 1.72, -.12]);
    m.mieng('chuon' + S, 'mu', [phien(.022, 0)], { o: .03, non: .002, bong: .5 });
    m.mieng('chuon' + S, 'vang', [tuy((x, y, z) => { const [t, v, n] = pv(x, y, z); return hypot(max(abs(t - .36) - .17, 0), max(abs(v) - .010, 0), n - .03 * sin(t / L * PI)) - .032; }, [min(a[0], b[0]) - .1, 1.36, -.46], [max(a[0], b[0]) + .1, 1.72, -.12])], { o: .024, non: 0, bong: .7, vet: 0 });
  }

  // chân sau gập trên mặt trống
  for (const [S, s] of [['T', 1], ['P', -1]]) { m.mieng('chan' + S, 'tia', [cau([s * .435, .53, -.10], [.17, .20, .25], { xoay: [14, s * 14, 0] }), que([s * .50, GT + .055, -.18], [s * .50, GT + .055, .16], .07, .06), cau([s * .485, GT + .035, .22], [.07, .042, .09]), ...[-36, 2, 38].map(g => ngon(s * .485, GT + .03, .25, s * 12 + g, .034, .125, .006))], { k: .03, o: .034, non: .005 }); mun(m, 'chan' + S, cau([s * .435, .53, -.10], [.17, .20, .25], { xoay: [14, s * 14, 0] }).d, [[ghim(cau([s * .435, .53, -.10], [.17, .20, .25], { xoay: [14, s * 14, 0] }).d, [s * .435, .53, -.1], [s, .45, .1]), .044]]); }

  // tay áo thụng, tay phải chống mặt trống, tay trái cầm dùi
  const TAY = { P: [[-.33, .74, .06], [-.50, .69, .17], [-.545, .575, .31]], T: [[.33, .74, .06], [.51, .70, .17], [.585, .63, .32]] };
  for (const [S, s] of [['T', 1], ['P', -1]]) {
    const [A, B, C] = TAY[S], u = C.map((v, i) => v - B[i]), l = hypot(...u), n = u.map(v => v / l), mu = (x, y, z) => (x - C[0]) * n[0] + (y - C[1]) * n[1] + (z - C[2]) * n[2];
    m.mieng('tay' + S, 'ao', [cat(day([A, B, C.map((v, i) => v + n[i] * .05)], [.115, .128, .160], { n: 4 }), mu)], { o: .035, non: .005 });
    m.mieng('tay' + S, 'vang', [cat(cat(que(B, C.map((v, i) => v + n[i] * .05), .132, .175), (x, y, z) => mu(x, y, z) - .012), (x, y, z) => -mu(x, y, z) - .032)], { o: .027, non: 0, bong: .6 });
    m.mieng('tay' + S, 'aoDam', [cat(cau(C, .118), (x, y, z) => abs(mu(x, y, z) - .003) - .026)], { o: .027, non: 0, vet: 0, sai: .0085 }); // lòng ống tay
    if (s < 0) m.mieng('tayP', 'tia', [day([B, C, [-.53, GT + .075, .40]], [.07, .075, .062], { n: 3 }), cau([-.52, GT + .045, .42], [.072, .046, .072]), ...[-42, 0, 42].map(g => ngon(-.52, GT + .035, .43, -8 + g, .034, .12, .006))], { k: .03, o: .029, non: .004 });
    else m.mieng('tayT', 'tia', [day([B, C, [.60, .615, .40]], [.07, .075, .07], { n: 3 }), cau([.60, .625, .435], [.085, .08, .078]), ...[-.05, .002, .054].map(d => que([.63, .615 + d, .495], [.575, .62 + d, .505], .031))], { k: .02, o: .023, non: .002 });
  }
  { const a = [.55, .47, .455], b = [.735, 1.14, .47]; m.mieng('tayT', 'go', [que(a, b, .030, .026)], { o: .024, non: .002, bong: .4 }); m.mieng('tayT', 'do', [cau([.745, 1.185, .47], [.088, .092, .088])], { o: .032, non: .003, bong: .6 }); }

  // mây giông ôm sau lưng, đáy phẳng sẫm; cụm trên cùng là khớp `may`, bay đi được
  const c1 = [[-.62, .985, -.47, .185], [-.40, 1.10, -.50, .225], [-.14, 1.06, -.56, .24], [.16, 1.07, -.56, .245], [.41, 1.11, -.50, .22], [.625, .98, -.47, .18], [-.27, .96, -.62, .18], [.29, .96, -.62, .18], [0, .95, -.50, .22], [0, 1.20, -.62, .2]], day1 = .845;
  m.mieng('giong', 'may', [tuy((x, y, z) => { let d = 1e9; for (const [a, b, c, r] of c1) d = smin(d, hypot(x - a, (y - b) / .96, z - c) - r, .045); return smax(d, day1 - y, .03); }, [-.84, day1 - .02, -.84], [.84, 1.44, -.22])], { o: .046, non: .007, bong: .2, sai: .0085 });
  m.mieng('giong', 'mayDam', [cau([-.30, day1 - .005, -.52], [.36, .062, .18]), cau([.30, day1 - .005, -.52], [.36, .066, .18]), cau([0, day1 - .01, -.60], [.3, .055, .17])], { k: .05, o: .04, non: .006, bong: .2 });
  m.mieng('may', 'may', [[0, 1.43, -.67, .20], [-.185, 1.33, -.66, .172], [.185, 1.34, -.67, .176], [.01, 1.30, -.49, .16], [-.02, 1.32, -.84, .16]].map(([x, y, z, r]) => cau([x, y, z], [r, r * .95, r])), { k: .035, o: .043, non: .006, bong: .2, sai: .0085 });
  // sét: mảnh đất vàng cắt khấc, cắm vào đáy mây
  const SET = [[-.075, .06], [.095, .06], [.045, -.135], [.125, -.135], [-.075, -.475], [-.025, -.215], [-.11, -.215]];
  for (const [S, s] of [['T', 1], ['P', -1]]) m.mieng('set' + S, 'set', [tam(SET.map(([a, b]) => [a * s * 1.12, b * 1.12]), [s * .70, .875, -.45], s * 32, .045, .016)], { o: .027, non: .002, bong: .6, sang: .24, vet: 0 });

  luoi(m, MIENG);
  m.diem = { cao: 1.78, tam: [0, .85, 0], mieng: [0, .90, .50], tay: [-.52, .44, .50], beo: .74, dinh: [0, 1.78, -.2], may: MAY };
  await ra(m);
}

// ===== Cóc Cầu Mưa =====
async function cocCauMua() {
  const MAT = [.375, .985, .17], RM = .192, MIENG = [0, .575, .45], P0 = [.03, 1.56, -.27], MAY = P0; // P0: chỗ cuống gặp tàu lá, cũng là trục khớp `may`
  const m = new Mo('coc2', { non: .005, sai: .0066, mau: { reu: '#8b9150', reuDam: '#5c6436', yem: '#fbefc6', mun: '#c0654a', munDam: '#6b382a', mep: '#38301c', hong: '#4a1f22', luoi: '#ee8f96', nanh: '#fffaf0', la: '#5fa850', laDam: '#377a3d', gan: '#b2dc7e', cuong: '#83b055', mua: '#79cbf4' } });
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, -.05]).khop('dau', 'than', [0, .58, -.05]).khop('mat', 'dau', [0, MAT[1] - .03, MAT[2]]).khop('nham', 'dau', [0, MAT[1] - .03, MAT[2]]);
  m.khop('ham', 'dau', [0, .63, .14]).khop('luoi', 'dau', MIENG).khop('tayT', 'than', [.44, .42, .20]).khop('tayP', 'than', [-.44, .42, .20]).khop('chanT', 'goc', [.46, .32, -.18]).khop('chanP', 'goc', [-.46, .32, -.18]);
  m.khop('may', 'goc', MAY).khop('mua', 'may', [P0[0], 1.27, P0[2]]);

  // mình ngồi thẳng như ngồi thiền, đầu và lưng liền một khối; hàm dưới há được
  const DAU = cau([0, .72, -.01], [.60, .30, .49]), BUNG = cau([0, .42, -.09], [.63, .43, .49]), H1 = cau([0, .645, .10], [.545, .20, .425]), H2 = cau([0, .52, .12], [.44, .15, .37]);
  const lung = (x, y, z) => smin(DAU.d(x, y, z), BUNG.d(x, y, z), .12), HAM = tuy((x, y, z) => smin(H1.d(x, y, z), H2.d(x, y, z), .08), [-.56, .36, -.34], [.56, .86, .54]), mom = x => .585 + .19 * x * x;
  const uMat = s => cau([s * .355, .93, .09], [.18, .17, .18], { k: .10 }), khoang = tuy((x, y, z) => max(HAM.d(x, y, z) - .012, y - mom(x) - .004), [-.58, .34, -.34], [.58, .70, .56], .014);
  const MEM = { khop2: 'dau', tron: (x, y, z) => sm((y + .35 * z - .44) / .28) };
  m.mieng('than', 'reu', [tuy(lung, [-.65, 0, -.60], [.65, 1.04, .50]), uMat(1), uMat(-1), khoet(khoang)], { k: .10, o: .042, non: .006, sai: .0075, ...MEM });
  m.mieng('than', 'yem', [tuy((x, y, z) => smax(smax(BUNG.d(x, y, z) - .016, (hypot(x / .43, (y - .20) / .33) - 1) * .3, .02), .05 - z, .02), [-.46, 0, .02], [.46, .56, .44])], { o: .036, non: .003 });
  m.mieng('ham', 'reu', [tuy((x, y, z) => smax(HAM.d(x, y, z), y - mom(x) + .012, .02), [-.56, .36, -.34], [.56, .70, .55])], { o: .037, non: .003 });
  m.mieng('ham', 'hong', [tuy((x, y, z) => max(HAM.d(x, y, z) + .05, abs(y - mom(x) + .02) - .014), [-.54, .5, -.3], [.54, .68, .50])], { non: 0, o: .033, bong: .5, vet: 0 });
  m.mieng('dau', 'hong', [tuy((x, y, z) => max(DAU.d(x, y, z) + .045, abs(y - mom(x) - .012) - .022), [-.58, .54, -.44], [.58, .72, .46]), tuy((x, y, z) => max(HAM.d(x, y, z) + .03, y - mom(x), z - .16), [-.54, .38, -.30], [.54, .68, .16])], { k: 0, non: 0, o: .036, bong: .4, vet: 0 });
  const mz = (x, y) => truoc(x, y, DAU.d), mep = []; for (let i = -6; i <= 6; i++) { const x = i / 6 * .53, y = mom(x) + .003; mep.push([x, y, max(.05, mz(x, y)) - .003]); } const kh = [.565, .69, .09]; kh[2] = mz(kh[0], kh[1]); mep.unshift([-kh[0], kh[1], kh[2]]); mep.push(kh);
  m.mieng('dau', 'mep', [day(mep, mep.map((_, i) => i === 0 || i === mep.length - 1 ? .010 : .0175), { n: 2 })], { o: .019, non: 0, vet: 0 });
  m.mieng('dau', 'nanh', [1, -1].map(s => { const x = s * .385, y = mom(x) - .004, z = truoc(x, y - .05, HAM.d); return day([[x, y, z - .004], [x, y - .055, z + .012], [x - s * .004, y - .115, z + .008]], [.044, .032, .010], { n: 2 }); }), { k: 0, o: .02, non: 0, bong: .6, vet: 0 });
  m.mieng('dau', 'mep', [1, -1].map(s => { const x = s * .065, y = .80, z = truoc(x, y, lung); return que([x + s * .012, y + .016, z - .004], [x - s * .012, y - .014, z], .013); }), { k: 0, o: .016, non: 0, vet: 0 });

  // mắt: hai cục tròn to khép mi, đường khép cong như đang mỉm cười trong lòng; `nham` là lúc nhíu chặt
  const CM = s => cau([s * MAT[0], MAT[1], MAT[2]], [RM, RM, RM * .95]), hc = s => (x, y) => truoc(x, y, CM(s).d);
  m.mieng('dau', 'reu', [CM(1), CM(-1)], { k: 0, o: .036, non: .002 });
  const cung = (s, f, r) => day([-1, -.5, 0, .5, 1].map(t => { const [x, y] = f(s, t); return [x, y, hc(s)(x, y) + .003]; }), r, { n: 3 });
  m.mieng('mat', 'mep', [1, -1].map(s => cung(s, (s, t) => [s * MAT[0] + t * .122, MAT[1] - .055 + t * t * .060], [.013, .020, .022, .020, .013])), { k: 0, o: .018, non: 0, vet: 0 });
  m.mieng('nham', 'mep', [1, -1].flatMap(s => [cung(s, (s, t) => [s * MAT[0] + t * .115, MAT[1] - .035 + t * s * .012], [.013, .020, .022, .020, .013]), cung(s, (s, t) => [s * (MAT[0] - .085 + t * .035), MAT[1] - .002 - t * .035], [.010, .013, .013, .013, .010])]), { k: 0, o: .018, non: 0, vet: 0 });
  const da = (x, y, z) => min(lung(x, y, z), uMat(1).d(x, y, z), uMat(-1).d(x, y, z), CM(1).d(x, y, z), CM(-1).d(x, y, z));
  mun(m, 'dau', da, [[-.075, .925, .044], [.10, .895, .056], [-.50, .735, .044], [.505, .73, .052]].map(([x, y, r]) => [[x, y, truoc(x, y, da)], r]));

  // lưng: mảng rêu sẫm dán chồng, mụn cóc rải hai bên sống lưng
  const G = [0, .50, -.10], bam = (h, r) => { const p = ghim(da, G, h), n = phapT(lung, p); return tuy((x, y, z) => { const a = x - p[0], b = y - p[1], c = z - p[2], w = hypot(a, b, c) * (1 + .13 * sin(atan2(a, b) * 3 + p[0] * 9)); return smax(lung(x, y, z) - .014, w - r, .02); }, p.map(v => v - r * 1.2), p.map(v => v + r * 1.2)); };
  m.mieng('than', 'reuDam', [bam([0, .75, -.75], .17), bam([-.30, .30, -.9], .14), bam([.33, .42, -.85], .15), bam([.05, -.05, -1], .15)], { k: .01, o: .032, non: .002, ...MEM });
  mun(m, 'than', da, [[-.30, .62, -.75, .056], [.28, .80, -.62, .05], [.02, .34, -1, .062], [-.55, .12, -.8, .05], [.55, .10, -.8, .056], [.18, .05, -1, .046]].map(([a, b, c, r]) => [ghim(da, G, [a, b, c]), r]), MEM);

  // chân xếp bằng: đùi to hai bên, bàn chân bẹt thò ra trước
  for (const [S, s] of [['T', 1], ['P', -1]]) {
    const DUI = cau([s * .585, .30, -.15], [.235, .29, .335], { xoay: [18, s * 16, 0] });
    m.mieng('chan' + S, 'reu', [DUI, cau([s * .50, .32, -.2], [.2, .2, .2]), que([s * .69, .10, -.30], [s * .66, .085, .10], .095, .08), cau([s * .62, .052, .19], [.10, .05, .12]), ...[-44, -4, 38].map(g => ngon(s * .62, .043, .22, s * 4 + g, .042, .165))], { k: .032, o: .038, non: .005 });
    m.mieng('chan' + S, 'reuDam', [tuy((x, y, z) => smax(DUI.d(x, y, z) - .013, hypot(x - s * .80, (y - .25) * 1.1, z + .30) - .20, .02), [s * .8 - .22, .03, -.52], [s * .8 + .22, .47, -.08])], { o: .032, non: .002 });
    mun(m, 'chan' + S, DUI.d, [[ghim(DUI.d, [s * .585, .30, -.15], [s * .9, .45, .42]), .054]]);
  }
  // hai tay chắp trước bụng
  for (const [S, s] of [['T', 1], ['P', -1]]) {
    const nua = p => cat(p, x => .003 - s * x); // mỗi bàn tay chỉ nằm bên nửa của mình, áp sát nhau
    m.mieng('tay' + S, 'reu', [cau([s * .45, .41, .20], [.14, .14, .13]), day([[s * .47, .42, .22], [s * .53, .25, .40], [s * .32, .185, .57], [s * .085, .26, .63]], [.12, .10, .083, .066], { n: 4 })], { k: .035, o: .034, non: .003 });
    m.mieng('tay' + S, 'reu', [nua(cau([s * .036, .31, .645], [.062, .115, .098])), ...[[-.052, .475], [.004, .53], [.060, .475]].map(([dz, y]) => nua(que([s * .034, .33, .645 + dz * .55], [s * .030, y, .645 + dz * 1.15], .043, .037)))], { k: .014, o: .023, non: .001 });
  }

  // tàu lá khoai: vồng lên quanh cuống rồi rủ dần ra mép, mũi lá dài về -X, khía sâu ở +X; cuống cắm xuống sau gáy
  const goc = (x, z) => atan2(z, -x), lech = (a, b) => { const d = a - b; return atan2(sin(d), cos(d)); }; // 0 là hướng mũi lá
  const ria = a => { const c = abs(a); return .575 + .275 * Math.exp(-((c / .33) ** 2)) + .05 * sin(min(PI, c * 1.35)) + .07 * sm((c - 1.7) / .7) - .42 * Math.exp(-(((PI - c) / .22) ** 2)); };
  const cao = (x, z) => { const r = hypot(x, z), a = goc(x, z), R = max(.50, ria(a)), t = min(1.15, r / R), mui = .5 + .5 * cos(a); return P0[1] + (.06 + .09 * mui) * 4 * t * (1 - t * .92) * .55 - (.17 + .16 * mui) * t * t - .030 * t * t * cos(a * 7) * sm(r / .3); };
  // tấm lá: đo dọc theo mặt lá (chân đường vuông góc) nên mép tròn đều dù lá rủ dốc
  const tamLa = (dy, ngoai, ha, bo) => tuy((x, y, z) => { x -= P0[0]; z -= P0[2]; const r = hypot(x, z), a = goc(x, z), h0 = y - cao(x, z) - ha; if (abs(h0) > .3) return abs(h0) * .6; const gx = (cao(x + .01, z) - cao(x - .01, z)) / .02, gz = (cao(x, z + .01) - cao(x, z - .01)) / .02, g2 = 1 + gx * gx + gz * gz, gr = (gx * x + gz * z) / max(r, .02), R = ria(a), dR = (ria(a + .01) - ria(a - .01)) / .02 / max(r, .12); const e = (r + gr * h0 / g2 - R - ngoai) * sqrt((1 + gr * gr) / (1 + dR * dR)) + bo, h = abs(h0) / sqrt(g2) - dy + bo; return (min(max(e, h), 0) + hypot(max(e, 0), max(h, 0)) - bo) * .85; }, [P0[0] - .92, 1.0, P0[2] - .76], [P0[0] + .76, 1.92, P0[2] + .76]);
  m.mieng('may', 'la', [tamLa(.032, 0, .014, .026)], { o: .032, non: 0, bong: .55, sai: .0066 });
  m.mieng('may', 'laDam', [tamLa(.028, -.075, -.034, .018)], { o: .042, non: 0, bong: .3, sai: .012 });
  const ganLa = (a, t0, t1, r, cg = 0, n = 6) => { const P = [], R = []; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, g = a + cg * t, q = ria(g) * t, x = -cos(g) * q, z = sin(g) * q; P.push([P0[0] + x, cao(x, z) + .043, P0[2] + z]); R.push(r * (1 - .3 * i / n)); } return day(P, R, { n: 2 }); };
  m.mieng('may', 'gan', [ganLa(0, 0, .95, .038, 0, 8), ...[1, -1].flatMap(s => [ganLa(s * .95, 0, .92, .031, -s * .28), ganLa(s * 1.72, 0, .92, .031, -s * .10), ganLa(s * 2.55, 0, .92, .032, s * .10)])], { k: .012, o: .022, non: 0, bong: .4, vet: 0, sai: .0085 });
  m.mieng('may', 'cuong', [day([[P0[0], .55, P0[2]], [P0[0] + .012, .95, P0[2] + .01], [P0[0] - .012, 1.25, P0[2] - .008], [P0[0], P0[1] - .01, P0[2]]], [.050, .050, .044, .050], { n: 3 }), cau([P0[0], P0[1] + .045, P0[2]], [.066, .038, .066])], { k: .03, o: .027, non: .003 });
  // giọt mưa đọng ở mép lá, chực rơi
  const giot = (a, t = .93, k = 1) => { const q = ria(a) * t, x = -cos(a) * q, z = sin(a) * q, y = cao(x, z) - .008; return day([[P0[0] + x, y + .01, P0[2] + z], [P0[0] + x, y - .06 * k, P0[2] + z], [P0[0] + x, y - .115 * k, P0[2] + z]], [.008, .026 * k, .037 * k], { n: 3 }); };
  m.mieng('mua', 'mua', [giot(.05, .96, 1.15), giot(.95), giot(-.95), giot(1.8, .93, 1.1), giot(-1.85, .93, 1.1), giot(2.65), giot(-2.6)], { k: 0, o: .021, non: 0, bong: .9, vet: 0, sang: .22 });

  luoi(m, MIENG);
  m.diem = { cao: 1.68, tam: [0, .56, 0], mieng: [0, .59, .56], tay: [0, .42, .68], beo: .84, dinh: [0, 1.19, .1], may: MAY };
  await ra(m, 1);
}

const chon = process.argv.slice(2), viec = { coc1: cauOngTroi, coc2: cocCauMua }; for (const k in viec) if (!chon.length || chon.includes(k)) await viec[k]();
