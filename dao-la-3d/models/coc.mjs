// Cóc Tía: con cóc tía bè bè, mồm rộng, mắt sụp mí, đầu đội một cụm mây mưa. Nặn theo hình vẽ coc() trong goc/art2.js.
// Đổi từ hình vẽ sang 3D: X = (x-100)*0.0095, Y = (188-y)*0.0095.
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, khoet, guong, tuy, chi } from '../tools/nan.mjs';
const { hypot, max, min, abs, sqrt, cos, sin, PI } = Math;
const m = new Mo('coc', { non: .008, sai: .005, mau: { tia: '#a66468', kem: '#fadfba', mun: '#dc988a', munDam: '#7c3f50', mat: '#ffe57e', den: '#2a1820', mep: '#4a202c', hong: '#3d1420', luoi: '#ee8f96', may: '#9fadbd', mayDam: '#6f7c8a', mua: '#86d2f8', trang: '#ffffff' } });

// ---- khớp ----
const MAT = [.365, 1.06, .185], MIENG = [0, .555, .41], MAY = [0, 1.63, 0];
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .2, -.05]).khop('dau', 'than', [0, .55, -.05]).khop('mat', 'dau', [0, MAT[1], MAT[2]]).khop('nham', 'dau', [0, MAT[1], MAT[2]]);
m.khop('ham', 'dau', [0, .62, .14]).khop('luoi', 'dau', MIENG);
m.khop('tayT', 'than', [.37, .36, .25]).khop('tayP', 'than', [-.37, .36, .25]).khop('chanT', 'goc', [.46, .34, -.2]).khop('chanP', 'goc', [-.46, .34, -.2]);
m.khop('may', 'goc', MAY).khop('mua', 'may', [0, 1.45, 0]);

// ---- đồ nghề nhỏ ----
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; }, smin = (a, b, k) => -smax(-a, -b, k), sm = t => { t = max(0, min(1, t)); return t * t * (3 - 2 * t); };
const phong = (p, r) => tuy((x, y, z) => p.d(x, y, z) - r, p.lo.map(v => v - r), p.hi.map(v => v + r), p.k);
const chom = (nc, tam, n, rx, ry, dy, k = .012) => { const l = hypot(...n); n = n.map(v => v / l); const s = [n[2], 0, -n[0]], ls = hypot(...s); s[0] /= ls; s[2] /= ls; const u = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; return tuy((x, y, z) => { const a = x - tam[0], b = y - tam[1], c = z - tam[2]; const t = a * n[0] + b * n[1] + c * n[2]; const p = a * s[0] + b * s[1] + c * s[2], q = a * u[0] + b * u[1] + c * u[2]; const e = (hypot(p / rx, q / ry) - 1) * min(rx, ry); return max(smax(nc.d(x, y, z) - dy, e, k), -t); }, nc.lo.map(v => v - dy), nc.hi.map(v => v + dy)); };
const truoc = (x, y, f, z0 = 1.2) => { let z = z0; for (let i = 0; i < 90; i++) { const d = f(x, y, z); if (d < 5e-4 || z < -1) break; z -= d * .8; } return z; }; // chạm mặt trước của khối

// ---- mình, đầu, hàm ----
const DAU = cau([0, .70, -.01], [.655, .35, .56]), BUNG = cau([0, .44, -.11], [.66, .435, .50]), H1 = cau([0, .63, .115], [.59, .25, .46]), H2 = cau([0, .49, .14], [.47, .185, .405]);
const HAM = tuy((x, y, z) => smin(H1.d(x, y, z), H2.d(x, y, z), .08), [-.6, .29, -.36], [.6, .89, .58]);
const mom = x => .60 + .17 * x * x; // đường mép: giữa trũng, hai khoé nhếch lên
const uMat = s => cau([s * .355, 1.035, .10], [.205, .215, .205], { k: .11 });
const lung = (x, y, z) => { let d = smin(DAU.d(x, y, z), BUNG.d(x, y, z), .10); return d; };
const khoang = tuy((x, y, z) => max(HAM.d(x, y, z) - .012, y - mom(x) - .004), [-.62, .27, -.36], [.62, .72, .6], .014);
const MEM = { khop2: 'dau', tron: (x, y, z) => sm((y + .35 * z - .42) / .28) };
m.mieng('than', 'tia', [tuy(lung, [-.67, 0, -.63], [.67, 1.06, .56]), uMat(1), uMat(-1), khoet(khoang), khoet(phong(cau([.365, 1.06, .185], .135), .004)), khoet(phong(cau([-.365, 1.06, .185], .135), .004))], { k: .10, non: .008, ...MEM });
// yếm bụng màu kem
m.mieng('than', 'kem', [tuy((x, y, z) => smax(smax(BUNG.d(x, y, z) - .016, (y - .265 - .42 * x * x) * .92, .025), (-.02 - z) * .9, .03), [-.6, 0, -.06], [.6, .48, .42])], { non: .004 });
// hàm dưới: miếng kem, mặt trong tối
m.mieng('ham', 'kem', [tuy((x, y, z) => smax(HAM.d(x, y, z), y - mom(x) + .012, .02), [-.6, .29, -.36], [.6, .72, .59])], { non: .004 });
m.mieng('ham', 'hong', [tuy((x, y, z) => max(HAM.d(x, y, z) + .05, abs(y - mom(x) + .02) - .014), [-.58, .52, -.32], [.58, .70, .54])], { non: 0, o: .024, bong: .5, vet: 0 });
m.mieng('dau', 'hong', [tuy((x, y, z) => max(DAU.d(x, y, z) + .045, abs(y - mom(x) - .012) - .022), [-.62, .56, -.5], [.62, .74, .52]), tuy((x, y, z) => max(HAM.d(x, y, z) + .03, y - mom(x), z - .2), [-.58, .3, -.32], [.58, .70, .2])], { k: 0, non: 0, o: .03, bong: .4, vet: 0 });
// mép: con đất sẫm chạy dọc miệng, hai khoé nhếch
const mep = []; for (let i = -7; i <= 7; i++) { const x = i / 7 * .575, y = mom(x) + .002; mep.push([x, y, max(.05, truoc(x, y, (a, b, c) => DAU.d(a, b, c))) - .004]); }
const kh = [.61, .715, .10]; kh[2] = truoc(kh[0], kh[1], (a, b, c) => DAU.d(a, b, c)); mep.unshift([-kh[0], kh[1], kh[2]]); mep.push(kh);
m.mieng('dau', 'mep', [day(mep, mep.map((_, i) => i === 0 || i === mep.length - 1 ? .009 : .0155), { n: 3 })], { o: .0145, non: 0, vet: 0 });
m.mieng('dau', 'mep', [1, -1].map(s => { const x = s * .076, y = .815; return cau([x, y, truoc(x, y, lung) - .002], [.024, .021, .016]); }), { k: 0, o: .0125, non: 0, vet: 0 });

// ---- mắt sụp mí ----
const XM = s => ({ xoay: [-4, s * 12, 0] }), cauMat = s => cau([s * MAT[0], MAT[1], MAT[2]], [.138, .138, .13], XM(s)), MI = MAT[1] + .042, tamM = s => [s * MAT[0], MAT[1], MAT[2]];
m.mieng('mat', 'mat', [cauMat(1), cauMat(-1)], { k: 0, bong: .8, vet: 0, o: .021, non: 0, sai: .0026, sang: .26 });
m.mieng('mat', 'den', [1, -1].map(s => chom(cauMat(s), [s * MAT[0], MAT[1] - .004, MAT[2]], [s * .1, .03, 1], .068, .074, .008)), { k: 0, bong: 1, vet: 0, o: .013, non: 0, sai: .0008 });
m.mieng('mat', 'trang', [1, -1].map(s => chom(cauMat(s), [s * MAT[0] - .024, MAT[1] + .02, MAT[2]], [s * .1, .03, 1], .022, .022, .015, .01)), { k: 0, bong: 1, vet: 0, o: .0095, non: 0, sang: .25, sai: .0008 });
const mi = (s, r) => cau(tamM(s), [.138 + r, .138 + r, .13 + r], XM(s));
const MI_ = m.mieng_.length;
m.mieng('dau', 'tia', [1, -1].map(s => tuy((x, y, z) => smax(mi(s, .028).d(x, y, z), (MI - y) * .98, .014), mi(s, .03).lo, mi(s, .03).hi)), { k: 0, o: .024, non: .003 });
m.mieng('dau', 'mep', [1, -1].map(s => day([-1, -.75, -.4, 0, .4, .75, 1].map(t => { const x = s * MAT[0] + t * .158, y = MI + .002; return [x, y, abs(t) === 1 ? MAT[2] + .055 : truoc(x, y, mi(s, .026).d)]; }), [.01, .0145, .0155, .0155, .0155, .0145, .01], { n: 4 })), { k: 0, o: .0145, non: 0, vet: 0 });
const MI2 = m.mieng_.length;
m.mieng('nham', 'tia', [1, -1].map(s => tuy((x, y, z) => smax(mi(s, .02).d(x, y, z), (y - MI - .01) * .98, .01), mi(s, .02).lo, mi(s, .02).hi)), { k: 0, o: .024, non: .002 });
m.mieng('nham', 'mep', [1, -1].map(s => day([-1, -.5, 0, .5, 1].map(t => { const x = s * MAT[0] + t * .1, y = MAT[1] - .06 + t * t * .04; return [x, y, truoc(x, y, mi(s, .02).d) + .001]; }), [.01, .0145, .0155, .0145, .01])), { k: 0, o: .0135, non: 0, vet: 0 });

// ---- chân trước ----
const ngon = (x, y, z, g, r, d) => { const a = g * PI / 180; return que([x, y, z], [x + sin(a) * d, y - .012, z + cos(a) * d], r * .92, r); };
for (const [S, s] of [['T', 1], ['P', -1]]) {
  m.mieng('tay' + S, 'tia', [cau([s * .37, .35, .24], [.13, .13, .125]), day([[s * .37, .37, .26], [s * .425, .24, .375], [s * .405, .09, .41]], [.115, .092, .075]), cau([s * .405, .052, .44], [.085, .05, .085]), ...[-40, 0, 40].map(g => ngon(s * .405, .043, .45, s * 8 + g, .038, .15))], { k: .03, o: .026, non: .005 });
  // chân sau gập: đùi to, cẳng ép sát, bàn chân bẹt
  m.mieng('chan' + S, 'tia', [cau([s * .62, .315, -.19], [.235, .29, .335], { xoay: [18, s * 14, 0] }), cau([s * .52, .33, -.22], [.2, .2, .2]), que([s * .73, .10, -.36], [s * .735, .085, .02], .095, .075), cau([s * .735, .05, .05], [.085, .048, .11]), ...[-38, 0, 40].map(g => ngon(s * .735, .043, .08, s * 14 + g, .04, .165))], { k: .032, o: .03, non: .008 });
}

// ---- mụn cóc: đế sẫm, trên dán một cục nhạt ----
const than0 = (x, y, z) => min(lung(x, y, z), uMat(1).d(x, y, z), uMat(-1).d(x, y, z)), dui = s => cau([s * .62, .315, -.19], [.235, .29, .335], { xoay: [18, s * 14, 0] }).d;
const phapT = (f, p, e = .01) => { const g = [0, 1, 2].map(i => { const a = p.slice(), b = p.slice(); a[i] += e; b[i] -= e; return f(...a) - f(...b); }), l = hypot(...g); return g.map(v => v / l); };
const ghim = (f, goc, h) => { let t = 1.4; const l = hypot(...h); h = h.map(v => v / l); for (let i = 0; i < 120; i++) { const d = f(...goc.map((v, j) => v + h[j] * t)); if (d < 5e-4) break; t -= d * .7; } return goc.map((v, j) => v + h[j] * t); }; // bắn từ ngoài vào cho chạm da
const dia = (p, n, r, dy, nhoc) => { const c = p.map((v, i) => v + n[i] * nhoc), k = r / dy; return tuy((x, y, z) => { const a = x - c[0], b = y - c[1], q = z - c[2], t = a * n[0] + b * n[1] + q * n[2], w = sqrt(max(0, a * a + b * b + q * q - t * t)); return (hypot(w, t * k) - r) / k * 1.6; }, c.map(v => v - r), c.map(v => v + r)); };
const MUN = { dau: [[than0, -.49, .775, 0, .058], [than0, .475, .80, 0, .068], [than0, .30, .905, 0, .046], [than0, 0, .955, 0, .052], [than0, .125, 1.0, 0, .038]], chanP: [[dui(-1), -.73, .41, 0, .058]], chanT: [[dui(1), .75, .39, 0, .062]] };
const LUNG = [[-.2, .55, -.8, .07], [.25, .7, -.75, .058], [.02, .32, -1, .062], [-.38, .22, -.9, .052], [.42, .28, -.8, .06], [-.1, .95, -.45, .05], [.18, 1, -.2, .044], [.0, -.05, -1, .05]];
for (const [k, l] of Object.entries(MUN)) { const c = l.map(([f, x, y, , r]) => { const p = [x, y, truoc(x, y, f)]; return [p, phapT(f, p), r]; }); if (k === 'dau') c.push(...LUNG.slice(5, 7).map(([a, b, d, r]) => { const p = ghim(than0, [0, .6, -.05], [a, b, d]); return [p, phapT(than0, p), r]; }));
  m.mieng(k, 'munDam', c.map(([p, n, r]) => dia(p, n, r * 1.22, r * .42, 0)), { k: 0, o: .019, non: .001, sai: .0026 }); m.mieng(k, 'mun', c.map(([p, n, r]) => dia(p, n, r * .82, r * .55, r * .22)), { k: 0, o: .0165, non: .001, bong: .5, sai: .0026 }); }
{ const c = LUNG.filter((_, i) => i < 5 || i > 6).map(([a, b, d, r]) => { const p = ghim(than0, [0, .5, -.1], [a, b - .1, d]); return [p, phapT(than0, p), r]; }); m.mieng('than', 'munDam', c.map(([p, n, r]) => dia(p, n, r * 1.22, r * .42, 0)), { k: 0, o: .021, non: .001, sai: .003, ...MEM }); m.mieng('than', 'mun', c.map(([p, n, r]) => dia(p, n, r * .82, r * .55, r * .22)), { k: 0, o: .018, non: .002, ...MEM }); }

// ---- lưỡi: nằm dọc +Z, dài đúng 1.0 từ khớp ----
m.mieng('luoi', 'luoi', [tuy((x, y, z) => { const t = max(0, min(1, z - MIENG[2])), w = .062 + .034 * sm((t - .72) / .2), a = z - MIENG[2], e = w - .0, q = a > 1 - e ? hypot(x, a - (1 - e)) - e : a < 0 ? hypot(max(abs(x) - w, 0), a) : abs(x) - w; const h = abs(y - MIENG[1]) - (.03 + .012 * sm((t - .75) / .2)); return smax(q, h, .045); }, [-.1, .52, MIENG[2] - .01], [.1, .63, MIENG[2] + 1])], { o: .022, non: .003, bong: .75 });

// ---- mây mưa ----
const [, WY, WZ] = MAY, cum = [[-.31, -.045, 0, .135], [-.13, .05, .01, .175], [.075, .062, -.02, .185], [.30, -.02, .0, .16], [-.02, -.05, .1, .15], [.17, -.05, .09, .14], [-.18, -.05, -.09, .14], [.12, -.045, -.11, .15]];
m.mieng('may', 'may', [...cum.map(([x, y, z, r]) => cau([x, WY + y, WZ + z], [r, r * .92, r * .95])), khoet(hop([0, WY - .29, 0], [.7, .17, .6], .02))], { k: .035, o: .036, non: .010, bong: .2 });
m.mieng('may', 'mayDam', [cau([-.02, WY - .115, 0], [.375, .062, .18]), cau([.27, WY - .105, .0], [.155, .066, .135])], { k: .04, o: .034, non: .008, bong: .2 });
const giot = ([x, y, z]) => day([[x + .035, y + .07, z], [x + .012, y + .018, z], [x - .012, y - .035, z]], [.008, .025, .036], { n: 3 });
m.mieng('mua', 'mua', [[-.24, 1.375, .05], [-.01, 1.35, .12], [.23, 1.38, .04], [-.12, 1.40, -.1], [.12, 1.365, -.09]].map(giot), { k: 0, o: .0145, non: 0, bong: .9, vet: 0, sang: .22 });

// tối ở khe chỉ tính giữa các phần không rời nhau (mây, mưa, lưỡi giấu, mí nhắm không in bóng cố định lên con cóc)
let nay = null; const het = m.mieng_, nhom = p => { const t = m.xuong_[p.kh].ten, i = het.indexOf(p); return t === 'mat' ? 'mat' : i >= MI_ && i < MI2 ? 'mi' : ['may', 'mua', 'luoi', 'nham'].includes(t) ? t : 'minh'; }, KY = { may: ['minh', 'mua', 'luoi', 'nham'], mua: ['minh', 'may', 'luoi', 'nham'], luoi: ['minh', 'may', 'mua', 'nham'], minh: ['may', 'mua', 'luoi', 'nham'], mi: ['may', 'mua', 'luoi', 'nham'], mat: ['may', 'mua', 'luoi', 'nham', 'mi'], nham: ['may', 'mua', 'luoi'] }, chungGoc = m.chung;
const ds = Object.fromEntries(Object.entries(KY).map(([k, bo]) => [k, het.filter(p => !bo.includes(nhom(p)))]));
het.forEach(p => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = p; return c; } }); });
m.chung = function (x, y, z) { this.mieng_ = ds[nhom(nay)]; const d = chungGoc.call(this, x, y, z); this.mieng_ = het; return d; };

m.diem = { cao: 1.8, tam: [0, .55, 0], mieng: [0, .57, .57], tay: [.405, .05, .57], beo: .85, dinh: [0, 1.27, .1], may: MAY };
await xuat(m);
