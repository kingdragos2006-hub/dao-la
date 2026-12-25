// ===== Nghê Con: con nghê đất nung ngồi gác cổng đình, bờm là những cuộn đất vê xoáy ốc =====
// Theo hình vẽ goc/art.js nghe(a, 0): ô 200 đổi ra 3D bằng x = (X - 100) / 100, y = (186 - Y) / 100
import { Mo, xuat, cau, que, vong, day, xoan, khoet, tuy, guong, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, PI, asin, atan2 } = Math, D = PI / 180;
const m = new Mo('nghe', { mau: { dat: '#d8966b', dam: '#a8643f', nau: '#8d4d36', cuon: '#ecb485', kem: '#fff6df', muc: '#2a1820', trang: '#ffffff', mieng: '#6a2220', luoi: '#b0503f', vang: '#f0b42e', day: '#3b2226' }, o: .036, k: .05, non: .006, bong: .3, sai: .0045 });

// ---- mấy phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const cat = (p, q, k = .02) => tuy((x, y, z) => -smin(-p.d(x, y, z), q.d(x, y, z), k), p.lo, p.hi); // p bỏ đi q
const chung = (p, q, k = .02) => tuy((x, y, z) => -smin(-p.d(x, y, z), -q.d(x, y, z), k), p.lo, p.hi);
const doi = p => [p, guong(p)];
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const huong = (f, p) => { const e = .004, n = [0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); }), l = hypot(...n); return n.map(v => v / l); };
const cham = (f, o, h, xa = 1.2) => { const l = hypot(...h); h = h.map(v => v / l); let t = xa; for (let i = 0; i < 120; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào, chạm mặt đất ở đâu
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const chuan = v => { const l = hypot(...v); return v.map(t => t / l); };
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const san = khoet(tuy((x, y) => y, [-1, -1, -1], [1, 0, 1], .03)); // cắt phẳng dưới chân

// con đất dán: ống nửa tròn chạy theo đường, dựng lưới thẳng cho gọn và mịn. P: [điểm, hướng mặt, nửa bề ngang]
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, ONG = [];
const ong = (khop, mau, P, o = {}) => ONG.push({ khop, mau, P, o });
// viên đất dẹt ấn lên mặt khối f: tâm at, hướng n, bán kính rx ry, phồng cao h
const VIEN = [], vien = (khop, mau, f, at, n, rx, ry, h, o = {}) => VIEN.push({ khop, mau, f, at, n, rx, ry, h, o });
const goiCu = m.goi.bind(m);
m.goi = (V, T, dem) => {
  for (const { khop, mau, P, o } of ONG) {
    const K = o.canh || 5, mo = (o.mo || 105) * D, c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length, L = P.length;
    P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), e = chuan([t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]]), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
      for (let k = 0; k <= K; k++) { const g = -mo + 2 * mo * k / K, x = sin(g), y = cos(g), q = p.map((v, j) => v + (e[j] * x + n[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => e[j] * x + n[j] * y + t[j] * dau * .8)); let oc = 0;
        for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = min(m.chung(...ra(q, h, d)), q[1] + h[1] * d + .01); oc += min(1, max(0, (d - z) / d)) * w; }
        V.push([...q, ...h, ...c, max(.2, 1 - oc / 2.8 * .9) * (.62 + .38 * max(0, y)), o.bong ?? .3, 0, kh, kh, 0, 0]); } });
    for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
    if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); }
  }
  for (const { khop, mau, f, at, n, rx, ry, h, o } of VIEN) { const S = o.canh || 22, vg = o.vong || [1.06, .97, .8, .5], c = mauSo(m.mau[mau]), kh = m.ix(khop), M = mtx(xoayTheo(n)), b0 = V.length, diem = (a, q) => { const x = cos(a) * q * rx, y = sin(a) * q * ry, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], w = cham(f, at.map((u, j) => u + v[j]), n, .5), them = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * Math.sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w.p, n, them + (q > 1 ? -.02 : h * Math.sqrt(max(0, 1 - q * q)))); };
    const day = (a, q) => { if (q > 1) q = 1.0; const e = .02, u = diem(a + e, min(q, .995)), v = diem(a - e, min(q, .995)), g = diem(a, min(q + e, .999)), l = diem(a, min(q, .97) - e), A = u.map((t, j) => t - v[j]), B = g.map((t, j) => t - l[j]), N = chuan([B[1] * A[2] - B[2] * A[1], B[2] * A[0] - B[0] * A[2], B[0] * A[1] - B[1] * A[0]]); return N[0] * n[0] + N[1] * n[1] + N[2] * n[2] < 0 ? N.map(t => -t) : N; };
    const them = (q, h2, toi) => V.push([...q, ...h2, ...c, toi, o.bong ?? .3, o.sang || 0, kh, kh, 0, o.vet || 0]);
    vg.forEach((q, i) => { for (let k = 0; k < S; k++) { const a = k / S * 2 * PI; them(diem(a, q), day(a, q), i === 0 ? .55 : i === 1 ? .8 : 1); } }); { const q = diem(0, 0); them(q, n, 1); }
    for (let i = 0; i < vg.length; i++) for (let k = 0; k < S; k++) { const a = b0 + i * S + k, b = b0 + i * S + (k + 1) % S, c2 = a + S, d = b + S; i === vg.length - 1 ? T.push(a, b, b0 + vg.length * S) : T.push(a, b, c2, b, d, c2); }
  } return goiCu(V, T, dem);
};
// cuộn xoáy ốc nằm trên mặt khối f quanh điểm at, hướng n; R bán kính ngoài, sv số vòng, r nửa bề ngang
const cuonTren = (f, at, n, R, sv, r, o = {}) => { const M = mtx(xoayTheo(n)), S = o.day || 13, N = Math.ceil(sv * S), P = []; for (let i = 0; i <= N; i++) { const t = i / N, a = t * sv * 2 * PI + (o.goc || 0) * D, q = R * (.1 + .9 * t), x = cos(a) * q * (o.nguoc ? -1 : 1), y = sin(a) * q, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], c = cham(f, at.map((w, j) => w + v[j]), n, .4), dau = min(1, (i + .55) / 2.2, (N - i + .55) / 2.2); P.push([ra(c.p, c.n, -r * .25), c.n, r * (.45 + .55 * dau) * (1 + .1 * sin(i * 1.9 + at[0] * 30))]); } return P; };

// ---- khớp ----
m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .26, -.06]).khop('dau', 'than', [0, .66, -.02]).khop('mat', 'dau', [0, 1.05, .38]).khop('nham', 'dau', [0, 1.05, .38])
  .khop('bom', 'dau', [0, 1, -.02]).khop('ham', 'dau', [0, .74, .15]).khop('chuong', 'than', [0, .55, .33]).khop('duoi', 'than', [.14, .2, -.32])
  .khop('tayT', 'than', [.25, .48, .12]).khop('tayP', 'than', [-.25, .48, .12]).khop('chanT', 'goc', [.34, .26, -.14]).khop('chanP', 'goc', [-.34, .26, -.14]);

// ---- thân: quả chuông đất, ngực ưỡn ----
const than = gop([cau([0, .32, -.09], [.42, .33, .36]), cau([0, .46, .02], [.31, .26, .26]), que([0, .56, -.06], [0, .76, -.08], .24, .21)], .14);
m.mieng('than', 'dat', [than], { o: .046 });

// ---- chân trước: hai cột đất mập, bàn chân ba ngón ----
const ngon = (x, y, z, r, k = .016) => Object.assign(cau([x, y, z], r), { k });
for (const [s, t] of [[1, 'T'], [-1, 'P']]) {
  m.mieng('tay' + t, 'dat', [que([s * .245, .48, .12], [s * .29, .18, .25], .165, .15), cau([s * .3, .11, .31], [.185, .13, .19]), ngon(s * .3 - .112, .085, .41, [.066, .088, .09]), ngon(s * .3, .09, .445, [.066, .094, .09]), ngon(s * .3 + .112, .085, .41, [.066, .088, .09]), san], { k: .07, o: .032 });
  // ---- đùi sau và bàn chân sau ----
  const dui = cau([s * .37, .25, -.14], [.175, .25, .26]);
  m.mieng('chan' + t, 'dat', [dui, cau([s * .455, .08, .05], [.12, .09, .17]), ngon(s * .4, .066, .19, [.056, .068, .065]), ngon(s * .505, .066, .175, [.056, .068, .065]), san], { k: .06, o: .036 });
  { const n = chuan([s, .2, -.1]); ong('chan' + t, 'dam', cuonTren(dui, [s * .37, .27, -.15], n, .105, 1.4, .024, { nguoc: s < 0, goc: 200 })); } // vân mây trên đùi, như nghê đá đình làng
}

// ---- đuôi cuộn, đầu đuôi xoáy ốc, thò ra bên trái của nó ----
{ const P = [[.12, .2, -.3], [.36, .16, -.42], [.63, .22, -.42], [.78, .41, -.38], [.76, .61, -.36], [.62, .69, -.345], [.5, .61, -.34], [.52, .49, -.335], [.61, .49, -.33], [.625, .555, -.325]]; m.mieng('duoi', 'dat', [day(P, [.11, .095, .086, .08, .073, .067, .06, .053, .047, .044], { n: 4 })], { o: .03, k: .02 }); }

// ---- đầu: khối vuông tròn, má bầu ----
const so = gop([sieu([0, 1.01, -.02], [.46, .42, .4], 2.5), ...doi(cau([.18, .85, .08], [.27, .27, .29])), cau([0, .82, .23], [.25, .2, .22])], .12);
// miệng cười: trên là vành môi cong, dưới là đáy bầu
const cuoi = tuy((x, y, z) => { const a = .325, b = .215, Y = y - .845, k0 = hypot(x / a, Y / b), k1 = hypot(x / a / a, Y / b / b), e = k0 * (k0 - 1) / max(k1, 1e-6), t = (y - (.786 + .7 * x * x)) * .85; return max(-smin(-e, -t, .02), .02 - z); }, [-.34, .6, 0], [.34, .9, .7]);
// hàm dưới: khúc cằm giữa hai má, mép ăn vào trong đầu nên lúc ngậm thì liền mặt
const khucHam = (w, z0) => tuy((x, y, z) => max(abs(x) - w, y - .72, z0 - z), [-.3, .4, .1], [.3, .9, .7]);
m.mieng('dau', 'dat', [cat(cat(so, cuoi, .02), khucHam(.2, .15), .006)], { o: .03 });
m.mieng('dau', 'mieng', [cau([0, .77, .03], [.34, .2, .25])], { o: .05, non: 0, bong: .5 });
const hamNgoai = chung(tuy((x, y, z) => so.d(x, y, z) - .003 - .012 * cos(min(1, abs(x) / .21) * PI / 2), so.lo, so.hi), khucHam(.214, .16), .006);
m.mieng('ham', 'dat', [cat(cat(hamNgoai, cuoi, .02), tuy((x, y, z) => max(so.d(x, y, z) + .06, .66 - y), so.lo, so.hi), .02)], { o: .028, k: .01 });
m.mieng('ham', 'mieng', [cat(chung(tuy((x, y, z) => so.d(x, y, z) + .05, so.lo, so.hi), khucHam(.18, .19), .02), tuy((x, y) => .652 - y, [-1, 0, -1], [1, 1, 1]), .01)], { o: .04, non: 0, bong: .5 });
// môi: con đất mảnh chạy quanh miệng, khoé vểnh lên
{ const M = (x, y, n = .002) => { const q = cham(so, [x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, n), q.n]; }, tren = x => .789 + .7 * x * x, duoi = x => .845 - .215 * Math.sqrt(max(0, 1 - (x / .325) ** 2)), O = { canh: 4, cao: .9 };
  const T1 = []; for (let i = -12; i <= 12; i++) { const x = i / 12 * .335; T1.push([...M(x, tren(x) + (abs(i) > 10 ? .006 : 0)), .0185 - (abs(i) > 10 ? (abs(i) - 10) * .004 : 0)]); } ong('dau', 'nau', T1, O);
  const H1 = []; for (let i = -8; i <= 8; i++) { const x = i / 8 * .2; H1.push([...M(x, duoi(x), .008), .017]); } ong('ham', 'nau', H1, O);
  for (const s of [1, -1]) { const P = []; for (let i = 0; i <= 6; i++) { const x = (.2 + i / 6 * .12) * s; P.push([...M(x, duoi(x)), .017]); } ong('dau', 'nau', P, O); } }
m.mieng('ham', 'luoi', [cau([0, .652, .25], [.12, .035, .13])], { o: .03, bong: .6 });

// ---- mũi ----
{ const z = cham(so, [0, .89, 0], [0, 0, 1]).p[2]; m.mieng('dau', 'nau', [cau([0, .912, z - .005], [.115, .055, .07]), cau([0, .88, z - .01], [.075, .045, .065])], { k: .05, o: .024, bong: .75, non: .003 }); }
// nanh trên, nanh dưới
{ const z = cham(so, [.185, .8, 0], [0, 0, 1]).p[2] - .035, z2 = cham(so, [.1, .67, 0], [0, 0, 1]).p[2] - .05;
  m.mieng('dau', 'trang', [1, -1].map(s => que([s * .19, .806, z - .006], [s * .176, .712, z], .038, .009)), { k: 0, o: .018, non: 0, bong: .7, vet: 0 });
  m.mieng('ham', 'trang', [1, -1].map(s => que([s * .1, .655, z2], [s * .1, .71, z2], .022, .007)), { k: 0, o: .016, non: 0, bong: .7, vet: 0 }); }

// ---- mắt: viên đất kem dẹt ấn vào mặt, con ngươi, đốm sáng ----
const MX = .2, MY = 1.05, hm = [-1, 1].map(s => { const q = cham(so, [s * MX, MY, 0], [0, 0, 1]); return { p: q.p, n: chuan([q.n[0] * .55, q.n[1] * .5, q.n[2]]) }; }), H = s => hm[s > 0 ? 1 : 0];
for (const s of [1, -1]) { const { p, n } = H(s), P = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 2 * PI, q = cham(so, [p[0] + cos(a) * .137, p[1] + sin(a) * .143, 0], [0, 0, 1]); P.push([ra(q.p, q.n, -.004), q.n, .02]); } ong('mat', 'nau', P, { canh: 4, cao: 1.1, kin: 1 }); // vành mí
  // lòng trắng, con ngươi, đốm sáng: ba viên dẹt chồng nhau
  vien('mat', 'kem', so, p, n, .132, .138, .055, { bong: .75, canh: 26, vong: [1.03, .98, .9, .72, .4] });
  const M = mtx(xoayTheo(n)), dat = (x, y) => p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), nx = -s * .006, ny = -.004, nk = [nx, ny, .132, .138, .055];
  vien('mat', 'muc', so, dat(nx, ny), n, .068, .076, .014, { bong: .95, canh: 22, vong: [1.04, .96, .7], nen: [nk] });
  vien('mat', 'trang', so, dat(nx - .026, ny + .028), n, .024, .026, .008, { bong: .9, canh: 12, vong: [1.05, .9], sang: .25, nen: [[nx - .026, ny + .028, .132, .138, .055], [-.026, .028, .068, .076, .014]] }); }
// mắt nhắm: mí đất trùm lên con mắt đã bóp dẹt, vành cong úp dán trên mí
for (const s of [1, -1]) { const { p, n } = H(s), M = mtx(xoayTheo(n)), RX = .168, RY = .128, CAO = .078; vien('nham', 'dat', so, p, n, RX, RY, CAO, { canh: 22, vong: [1.04, .96, .8, .5], vet: 1 });
  ong('nham', 'muc', [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => { const x = i * .0245, y = -.035 + .058 * cos(i / 5 * PI / 2), q = cham(so, p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y), n, .5), c = CAO * Math.sqrt(max(0, 1 - (x / RX) ** 2 - (y / RY) ** 2)); return [ra(q.p, n, c - .002), chuan(n.map((v, j) => v + M[j * 3] * x * 3 + M[j * 3 + 1] * y * 3)), .02 - abs(i) * .0015]; }), { canh: 4, bong: .4 }); }

// ---- lông mày xoắn ----
for (const s of [1, -1]) ong('dau', 'nau', cuonTren(so, [s * .245, 1.25, 0], chuan([s * .12, .22, 1]), .085, 1.3, .026, { nguoc: s > 0, goc: 75 }), { bong: .35 });

// ---- bờm: một mũ đất sẫm, dán các cuộn xoáy ốc lên ----
const nen = [cau([0, 1.01, -.12], [.49, .46, .4])];
// một vành cuộn: th là góc tính từ mặt trước ra sau, nga là góc ngả của mặt cuộn
const vanh = (sl, tu, den, th, nga, R, o = {}) => { for (let i = 0; i < sl; i++) { const a = (tu + (den - tu) * (sl > 1 ? i / (sl - 1) : .5)) * D, t = th * D, u = nga * D, p = [cos(a) * sin(t) * .575, 1.005 + sin(a) * sin(t) * .54, -.11 + cos(t) * .48], n = [cos(a) * sin(u), sin(a) * sin(u), cos(u)], q = R * (1 + .05 * sin(i * 2.7 + th)), x = xoayTheo(n), s = p[0] >= -.01 ? 1 : -1;
  const c = cau(p, [q, q, q * .64], { xoay: x }); nen.push(c); ong('bom', 'cuon', cuonTren(c, p, n, q * .84, o.sv || 1.75, q * (o.r || .175), { nguoc: s < 0, goc: 30 + a / D, day: o.day }), { canh: o.canh || 4 }); } };
vanh(9, -34, 214, 78, 46, .168, { day: 16 });
vanh(7, -34, 214, 112, 98, .178);
vanh(5, -42, 222, 146, 146, .18, { sv: 1.4, r: .21, day: 11, canh: 3 });
vanh(1, 90, 90, 180, 180, .16, { sv: 1.4, r: .21, day: 11, canh: 3 });
m.mieng('bom', 'nau', nen, { k: .012, o: .054, sai: .014, non: 0 });

// ---- dây và lục lạc vàng ----
{ const P = [], co = gop([than, ...[1, -1].map(s => que([s * .245, .48, .12], [s * .29, .18, .25], .165, .15))], .05); for (let i = 0; i <= 18; i++) { const a = i / 18 * 2 * PI, q = cham(co, [0, .625 - .105 * cos(a), 0], [sin(a), 0, cos(a)]); P.push(ra(q.p, q.n, .008)); } m.mieng('than', 'day', [day(P, .025, { thang: 1 })], { o: .026, non: 0 });
  const z = cham(than, [0, .42, 0], [0, 0, 1]).p[2] + .07; m.xuong_[m.ix('chuong')].at = [0, .52, z - .05];
  m.mieng('chuong', 'vang', [cau([0, .405, z], [.105, .1, .098]), vong([0, .512, z - .01], .027, .014, { xoay: [90, 0, 0] })], { k: .02, o: .02, bong: .85, non: 0, vet: 0 });
  { const f = cau([0, .405, z], [.105, .1, .098]), P = []; for (let i = 0; i <= 8; i++) { const a = (-4 + i * 10.5) * D, q = cham(f, [0, .405, z], [0, -sin(a), cos(a)], .4); P.push([ra(q.p, q.n, -.004), q.n, i === 0 || i === 8 ? .01 : .017]); } ong('chuong', 'muc', P, { canh: 3, cao: .7, bong: .1 }); } }

m.diem = { cao: 1.68, tam: [0, .7, 0], mieng: [0, .74, .5], tay: [.3, .1, .44], beo: .55 };
await xuat(m);
