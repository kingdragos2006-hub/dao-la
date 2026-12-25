// ===== Hai dáng lớn của Nghê Con: nghe1 Nghê Đình (đất nung, đao lá đỏ, rêu bám) và nghe2 Nghê Men Lam (tráng men trắng vẽ lam, chỗ mẻ hàn vàng) =====
// Theo hình vẽ gamenow/art.js nghe(a, 1) và art3.js nghe(a). Cách nặn mượn của models/nghe.mjs. Nặn: node models/nghe_tien.mjs [nghe1|nghe2]
import { Mo, xuat, cau, que, vong, day, la, khoet, tuy, guong, mtx } from '../tools/nan.mjs';
const { hypot, abs, min, max, sin, cos, sqrt, PI, asin, atan2, ceil } = Math, D = PI / 180, CHI = process.argv.slice(2).filter(k => /^nghe[12]$/.test(k));

// ---- mấy phép dùng riêng ----
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const gop = (ds, k) => tuy((x, y, z) => { let d = 1e9; for (const p of ds) d = d > 1e8 ? p.d(x, y, z) : smin(d, p.d(x, y, z), p.k == null ? k : p.k); return d; }, [0, 1, 2].map(i => min(...ds.map(p => p.lo[i])) - k * .3), [0, 1, 2].map(i => max(...ds.map(p => p.hi[i])) + k * .3));
const cat = (p, q, k = .02) => tuy((x, y, z) => -smin(-p.d(x, y, z), q.d(x, y, z), k), p.lo, p.hi); // p bỏ đi q
const chung = (p, q, k = .02) => tuy((x, y, z) => -smin(-p.d(x, y, z), -q.d(x, y, z), k), p.lo.map((v, i) => max(v, q.lo[i])), p.hi.map((v, i) => min(v, q.hi[i])));
const no = (p, e) => tuy((x, y, z) => p.d(x, y, z) - e, p.lo.map(v => v - e), p.hi.map(v => v + e)); // phồng đều thêm e
const doi = p => [p, guong(p)];
const sieu = (at, [a, b, c], p) => tuy((x, y, z) => { x = abs(x - at[0]) / a; y = abs(y - at[1]) / b; z = abs(z - at[2]) / c; const k = (x ** p + y ** p + z ** p) ** (1 / p); if (k < .3) return -.2; const g = k ** (1 - p); return (k - 1) / hypot(g * x ** (p - 1) / a, g * y ** (p - 1) / b, g * z ** (p - 1) / c); }, [at[0] - a, at[1] - b, at[2] - c], [at[0] + a, at[1] + b, at[2] + c]); // bầu dục hơi vuông
const huong = (f, p) => { const e = .004, n = [0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f.d(...a) - f.d(...b); }), l = hypot(...n); return n.map(v => v / l); };
const cham = (f, o, h, xa = 1.2) => { const l = hypot(...h); h = h.map(v => v / l); let t = xa; for (let i = 0; i < 120; i++) { const d = f.d(...o.map((v, j) => v + h[j] * t)); if (d < .0005) break; t -= d * .7; } const p = o.map((v, j) => v + h[j] * t); return { p, n: huong(f, p) }; }; // đi từ ngoài vào, chạm mặt đất ở đâu
const ra = (p, n, k) => p.map((v, i) => v + n[i] * k);
const chuan = v => { const l = hypot(...v); return v.map(t => t / l); };
const xoayTheo = (n, z = 0) => [-asin(n[1]) / D, atan2(n[0], n[2]) / D, z];
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const ngon = (x, y, z, r, k = .016) => Object.assign(cau([x, y, z], r), { k });

// ---- bộ đồ nghề cho một dáng. ha: đất nằm thấp hơn y=0 bao nhiêu lúc nặn, S: phóng to cả con khi xong ----
function bo(id, mau, { S = 1, ha = 0 } = {}) {
  const m = new Mo(id, { mau, o: .04, k: .05, non: .006, bong: .3, sai: .0085, nen: 0 }), ONG = [], VIEN = [], DAO = [], cc = m.chung.bind(m), goi = m.goi.bind(m); m.chung = (x, y, z, t) => min(cc(x, y, z, t), y + ha + .04);
  const san = khoet(tuy((x, y) => y + ha, [-1, -1, -1], [1, 0, 1], .03)); // cắt phẳng dưới chân
  const ong = (khop, mau, P, o = {}) => ONG.push({ khop, mau, P, o }); // con đất dán: ống nửa tròn chạy theo đường, P: [điểm, hướng mặt, nửa bề ngang]
  const vien = (khop, mau, f, at, n, rx, ry, h, o = {}) => VIEN.push({ khop, mau, f, at, n, rx, ry, h, o }); // viên đất dẹt ấn lên mặt khối f, phồng cao h
  // đao lá: lưỡi lửa bằng đất như trên đầu đao mái đình. a gốc, b ngọn, w nửa bề ngang, dy nửa độ dày, phap hướng mặt lá, uon: ngọn lượn sang một bên
  const dao = (khop, mau, a, b, w, dy, phap, uon = 0, o = {}) => DAO.push({ khop, mau, a, b, w, dy, phap, uon, o });
  m.goi = (V, T, dem) => {
    for (const { khop, mau, a, b, w, dy, phap, uon, o } of DAO) {
      const u0 = b.map((v, i) => v - a[i]), L = hypot(...u0), u = u0.map(v => v / L), k0 = phap.reduce((r, v, i) => r + v * u[i], 0), n = chuan(phap.map((v, i) => v - u[i] * k0)), s = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length, K = 8, TT = o.vong || [0, .18, .36, .54, .71, .86, .96];
      const W = q => w * (q < .34 ? .6 + .4 * sin(q / .34 * PI / 2) : cos((q - .34) / .66 * PI / 2) ** .85) * (1 + .05 * sin(q * 9 + a[0] * 20)), diem = (q, g) => { const v = cos(g), h = sin(g), x = v * W(q) + uon * (q * q * 1.6 - q * .6), y = dy * h * (.7 + .3 * abs(h)) * (.3 + .7 * W(q) / w); return a.map((p, i) => p + u[i] * q * L + s[i] * x + n[i] * y); };
      const dinh = (q, h) => { let oc = 0; for (const [d, w2] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = m.chung(...ra(q, h, d)); oc += min(1, max(0, (d - z) / d)) * w2; } V.push([...q, ...h, ...c, max(.2, 1 - oc / 2.8 * .9), o.bong ?? m.o.bong, 0, kh, kh, 0, 1]); };
      for (const q of TT) for (let k = 0; k < K; k++) { const g = k / K * 2 * PI, e = .01, A = diem(q, g + e).map((v, i) => v - diem(q, g - e)[i]), B = diem(min(.99, q + e), g).map((v, i) => v - diem(max(0, q - e), g)[i]); let N = chuan([A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]); const G = s.map((v, i) => v * cos(g) + n[i] * sin(g)); if (N[0] * G[0] + N[1] * G[1] + N[2] * G[2] < 0) N = N.map(v => -v); dinh(diem(q, g), N); }
      dinh(diem(1, 0), u); const R = TT.length, dao3 = (i, j, k) => { const P = V[i], Q = V[j], S2 = V[k], x = [0, 1, 2].map(t => Q[t] - P[t]), y = [0, 1, 2].map(t => S2[t] - P[t]), N = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], h = [0, 1, 2].reduce((r, t) => r + N[t] * (P[3 + t] + Q[3 + t] + S2[3 + t]), 0); h > 0 ? T.push(i, j, k) : T.push(i, k, j); };
      for (let r = 0; r < R; r++) for (let k = 0; k < K; k++) { const i = b0 + r * K + k, j = b0 + r * K + (k + 1) % K; if (r === R - 1) dao3(i, j, b0 + R * K); else { dao3(i, j, i + K); dao3(j, j + K, i + K); } }
    }
    const t0 = T.length;
    for (const { khop, mau, P, o } of ONG) {
      const K = o.canh || 3, mo = (o.mo || 105) * D, c = mauSo(m.mau[mau]), kh = m.ix(khop), b0 = V.length, L = P.length;
      P.forEach(([p, n, r], i) => { const a = P[o.kin && i === 0 ? L - 2 : max(0, i - 1)][0], b = P[o.kin && i === L - 1 ? 1 : min(L - 1, i + 1)][0], t = chuan(b.map((v, j) => v - a[j])), e = chuan([t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]]), dau = o.kin ? 0 : i === 0 ? -1 : i === L - 1 ? 1 : 0;
        for (let k = 0; k <= K; k++) { const g = -mo + 2 * mo * k / K, x = sin(g), y = cos(g), q = p.map((v, j) => v + (e[j] * x + n[j] * y * (o.cao || 1)) * r), h = chuan([0, 1, 2].map(j => e[j] * x + n[j] * y + t[j] * dau * .8)); let oc = 0;
          for (const [d, w] of [[.03, 1], [.07, .8], [.14, .6], [.25, .4]]) { const z = m.chung(...ra(q, h, d)); oc += min(1, max(0, (d - z) / d)) * w; }
          V.push([...q, ...h, ...c, max(.2, 1 - oc / 2.8 * .9) * (.62 + .38 * max(0, y)), o.bong ?? m.o.bong, 0, kh, kh, 0, 0]); } });
      for (let i = 0; i < L - 1; i++) for (let k = 0; k < K; k++) { const a = b0 + i * (K + 1) + k, b = a + K + 1; T.push(a, a + 1, b, a + 1, b + 1, b); }
      if (!o.kin) for (const [i, dao] of [[0, 0], [L - 1, 1]]) for (let k = 1; k < K; k++) { const a = b0 + i * (K + 1); dao ? T.push(a, a + k, a + k + 1) : T.push(a, a + k + 1, a + k); }
    }
    const t1 = T.length; ONG.forEach((w, i) => { if (w.P.some(([p, n]) => [...p, ...n].some(v => !(abs(v) < 3)))) console.log(id, 'con đất hỏng', i, w.khop, w.mau, JSON.stringify(w.P[0])); });
    for (const { khop, mau, f, at, n, rx, ry, h, o } of VIEN) { const S = o.canh || 20, vg = o.vong || [1.06, .97, .8, .5], c = mauSo(m.mau[mau]), kh = m.ix(khop), M = mtx(xoayTheo(n)), b0 = V.length, diem = (a, q) => { const x = cos(a) * q * rx, y = sin(a) * q * ry, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], w = cham(f, at.map((u, j) => u + v[j]), n, .5), them = (o.nen || []).reduce((s, [dx, dy, a2, b2, h2]) => s + h2 * sqrt(max(0, 1 - ((x + dx) / a2) ** 2 - ((y + dy) / b2) ** 2)), 0); return ra(w.p, n, them + (q > 1 ? -.02 : h * sqrt(max(0, 1 - q * q)))); };
      const mat = (a, q) => { if (q > 1) q = 1; const e = .02, u = diem(a + e, min(q, .995)), v = diem(a - e, min(q, .995)), g = diem(a, min(q + e, .999)), l = diem(a, min(q, .97) - e), A = u.map((t, j) => t - v[j]), B = g.map((t, j) => t - l[j]), N = chuan([B[1] * A[2] - B[2] * A[1], B[2] * A[0] - B[0] * A[2], B[0] * A[1] - B[1] * A[0]]); return N[0] * n[0] + N[1] * n[1] + N[2] * n[2] < 0 ? N.map(t => -t) : N; };
      const them = (q, h2, toi) => V.push([...q, ...h2, ...c, toi, o.bong ?? m.o.bong, o.sang || 0, kh, kh, 0, o.vet || 0]);
      vg.forEach((q, i) => { for (let k = 0; k < S; k++) { const a = k / S * 2 * PI; them(diem(a, q), mat(a, q), i === 0 ? .55 : i === 1 ? .8 : 1); } }); them(diem(0, 0), n, 1);
      for (let i = 0; i < vg.length; i++) for (let k = 0; k < S; k++) { const a = b0 + i * S + k, b = b0 + i * S + (k + 1) % S, c2 = a + S, d = b + S; i === vg.length - 1 ? T.push(a, b, b0 + vg.length * S) : T.push(a, b, c2, b, d, c2); }
    }
    console.log(id, 'khối', t0 / 3, 'con đất dán', (t1 - t0) / 3, 'viên', (T.length - t1) / 3);
    for (const v of V) { v[0] *= S; v[1] = (v[1] + ha) * S; v[2] *= S; } for (const x of m.xuong_) x.at = [x.at[0] * S, x.ten === 'goc' ? 0 : (x.at[1] + ha) * S, x.at[2] * S].map(v => +v.toFixed(4)); return goi(V, T, dem);
  };
  const noi = ([x, y, z]) => [x * S, (y + ha) * S, z * S].map(v => +v.toFixed(3)); // toạ độ lúc nặn -> toạ độ khi xong
  return { m, ong, vien, dao, san, noi, ha };
}
// cuộn xoáy ốc nằm trên mặt khối f quanh điểm at, hướng n; R bán kính ngoài, sv số vòng, r nửa bề ngang
const cuonTren = (f, at, n, R, sv, r, o = {}) => { const M = mtx(xoayTheo(n)), N = ceil(sv * (o.day || 12)), P = []; for (let i = 0; i <= N; i++) { const t = i / N, a = t * sv * 2 * PI + (o.goc || 0) * D, q = R * (.1 + .9 * t), x = cos(a) * q * (o.nguoc ? -1 : 1), y = sin(a) * q, v = [M[0] * x + M[1] * y, M[3] * x + M[4] * y, M[6] * x + M[7] * y], c = cham(f, at.map((w, j) => w + v[j]), n, .4), dau = min(1, (i + .55) / 2.2, (N - i + .55) / 2.2); P.push([ra(c.p, c.n, -r * .25), c.n, r * (.45 + .55 * dau) * (1 + .1 * sin(i * 1.9 + at[0] * 30))]); } return P; };
// nét gấp khúc (vết nứt, vết hàn) trên mặt khối f: G các góc [x, y, z] gần mặt, nhìn theo hướng h
const vetNut = (f, G, h, r, o = {}) => { const P = [], n = o.n || 3; G.slice(1).forEach((b, i) => { const a = G[i]; for (let j = i ? 1 : 0; j <= n; j++) P.push(a.map((v, k) => v + (b[k] - v) * j / n)); }); const c = P.length - 1; return P.map((p, i) => { const q = cham(f, p, h, .6); return [ra(q.p, q.n, -r * .3), q.n, r * (i === 0 || i === c ? .45 : 1)]; }); };
// vòng quanh một cột (chân, cổ): tâm at, trục đứng, nghiêng theo ng
const vongQuanh = (f, at, r, N, o = {}) => { const P = []; for (let i = 0; i <= N; i++) { const a = i / N * 2 * PI, q = cham(f, [at[0], at[1] + (o.ng || 0) * cos(a), at[2]], [sin(a), 0, cos(a)], o.xa || .5); P.push([ra(q.p, q.n, o.lun ?? -r * .25), q.n, r]); } return P; };

// ---- phần mặt chung: đầu, miệng há, hàm rời, mũi, nanh, mắt ----
function mat(K, so, o = {}) {
  const { m, ong, vien } = K, bg = o.bong ?? .3;
  const cuoi = tuy((x, y, z) => { const a = .325, b = .215, Y = y - .845, k0 = hypot(x / a, Y / b), k1 = hypot(x / a / a, Y / b / b), e = k0 * (k0 - 1) / max(k1, 1e-6), t = (y - (.786 + .7 * x * x)) * .85; return max(-smin(-e, -t, .02), .02 - z); }, [-.34, .6, 0], [.34, .9, .7]); // miệng cười
  const khucHam = (w, z0) => tuy((x, y, z) => max(abs(x) - w, y - .72, z0 - z), [-.3, .4, .1], [.3, .9, .7]); // khúc cằm giữa hai má
  m.mieng('dau', 'dat', [cat(cat(so, cuoi, .02), khucHam(.2, .15), .006)], { o: .034, bong: bg });
  m.mieng('dau', 'mieng', [cau([0, .77, .03], [.34, .2, .25])], { o: .06, non: 0, bong: .5 });
  const ngoai = tuy((x, y, z) => so.d(x, y, z) - .003 - .012 * cos(min(1, abs(x) / .21) * PI / 2), so.lo, so.hi);
  m.mieng('ham', 'dat', [cat(cat(chung(ngoai, khucHam(.214, .16), .006), cuoi, .02), tuy((x, y, z) => max(so.d(x, y, z) + .06, .66 - y), so.lo, so.hi), .02)], { o: .032, k: .01, bong: bg });
  m.mieng('ham', 'mieng', [cat(chung(tuy((x, y, z) => so.d(x, y, z) + .05, so.lo, so.hi), khucHam(.18, .19), .02), tuy((x, y) => .68 - y, [-1, 0, -1], [1, 1, 1]), .01)], { o: .045, non: 0, bong: .5 });
  // môi
  { const M = (x, y, n = .002) => { const q = cham(so, [x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, n), q.n]; }, tren = x => .789 + .7 * x * x, duoi = x => .845 - .215 * sqrt(max(0, 1 - (x / .325) ** 2)), O = { cao: .9, bong: bg }, rm = o.moi || .0185;
    const T1 = []; for (let i = -9; i <= 9; i++) { const x = i / 9 * .335; T1.push([...M(x, tren(x) + (abs(i) > 7 ? .006 : 0)), rm - (abs(i) > 7 ? (abs(i) - 7) * .004 : 0)]); } ong('dau', 'nau', T1, O);
    const H1 = []; for (let i = -6; i <= 6; i++) { const x = i / 6 * .2; H1.push([...M(x, duoi(x), .008), rm * .92]); } ong('ham', 'nau', H1, O);
    for (const s of [1, -1]) { const P = []; for (let i = 0; i <= 5; i++) { const x = (.2 + i / 5 * .12) * s; P.push([...M(x, duoi(x)), rm * .92]); } ong('dau', 'nau', s > 0 ? P : P, O); } }
  m.mieng('ham', 'luoi', [cau([0, .652, .25], [.12, .035, .13])], { o: .035, bong: .6 });
  { const z = cham(so, [0, .89, 0], [0, 0, 1]).p[2]; m.mieng('dau', 'mui', [cau([0, .912, z - .005], [.12, .058, .07]), cau([0, .88, z - .01], [.08, .046, .065])], { k: .05, o: .028, bong: .75, non: .003 }); }
  { const z = cham(so, [.185, .8, 0], [0, 0, 1]).p[2] - .035, z2 = cham(so, [.1, .67, 0], [0, 0, 1]).p[2] - .05, r = o.nanh || .038;
    m.mieng('dau', 'trang', [1, -1].map(s => que([s * .19, .806, z - .006], [s * .176, .712 - (r - .038) * 1.2, z], r, .009)), { k: 0, o: .021, non: 0, bong: .7, vet: 0 });
    if (o.nanhDuoi) m.mieng('ham', 'trang', [1, -1].map(s => que([s * .1, .655, z2], [s * .1, .715, z2], .025, .008)), { k: 0, o: .02, non: 0, bong: .7, vet: 0 }); }
  // mắt: viên đất dẹt ấn vào mặt, con ngươi, đốm sáng
  const { x: MX = .2, y: MY = 1.05, rx = .132, ry = .138, tx = .068, ty = .076, dy = 0 } = o.mat || {}, H = {}; for (const s of [-1, 1]) { const q = cham(so, [s * MX, MY, 0], [0, 0, 1]); H[s] = { p: q.p, n: chuan([q.n[0] * .55, q.n[1] * .5, q.n[2]]) }; }
  for (const s of [1, -1]) { const { p, n } = H[s], M = mtx(xoayTheo(n)), dat = (x, y) => p.map((v, j) => v + M[j * 3] * x + M[j * 3 + 1] * y);
    { const P = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * 2 * PI, q = cham(so, [p[0] + cos(a) * (rx + .005), p[1] + sin(a) * (ry + .005), 0], [0, 0, 1]); P.push([ra(q.p, q.n, -.004), q.n, .02]); } ong('mat', 'nau', P, { cao: 1.1, kin: 1, bong: bg }); } // vành mí
    vien('mat', 'kem', so, p, n, rx, ry, .055, { bong: .75, canh: 22, vong: [1.03, .96, .78, .42] });
    const nx = -s * .012, ny = -.004 + dy; vien('mat', 'muc', so, dat(nx, ny), n, tx, ty, .014, { bong: .95, canh: 18, vong: [1.04, .96, .6], nen: [[nx, ny, rx, ry, .055]] });
    vien('mat', 'trang', so, dat(nx - .026, ny + .026), n, .025, .027, .008, { bong: .9, canh: 10, vong: [1.05, .85], sang: .25, nen: [[nx - .026, ny + .026, rx, ry, .055], [-.026, .026, tx, ty, .014]] });
    // mí sụp xếch: miếng đất trùm nửa trên con mắt, gờ mí đậm chúc vào giữa
    if (o.mi) { const { y0, xech, cao = .012 } = o.mi, A = rx + .016, B = ry + .018, cao2 = (x, y) => { const e = 1 - (x / A) ** 2 - (y / B) ** 2; return e > 0 ? .058 * sqrt(e) + cao * min(1, e * 6) : max(-.04, e * .2); }, vao = (x, y, z) => { x -= p[0]; y -= p[1]; z -= p[2]; return [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z]; }, mep = x => y0 + xech * s * x;
      m.mieng('mat', 'dat', [tuy((x, y, z) => { const [u, v] = vao(x, y, z); return max(so.d(x, y, z) - cao2(u, v), mep(u) - v, -.05 - so.d(x, y, z)) * .7; }, p.map(v => v - .17), p.map(v => v + .17))], { o: .026, non: 0, bong: bg });
      const P = []; for (let i = -4; i <= 4; i++) { const x = i / 4 * (A + .008), y = mep(x), q = cham(so, dat(x, y), n, .5); P.push([ra(q.p, n, max(.004, cao2(x, y) - .003)), chuan(n.map((v, j) => v - M[j * 3 + 1] * .45)), abs(i) === 4 ? .017 : .0245]); } ong('mat', 'nauDam', P, { canh: 4, bong: bg }); }
    // mắt nhắm: mí đất trùm lên con mắt đã bóp dẹt, vành cong úp dán trên mí
    const RX = rx + .034, RY = ry - .008, CAO = o.mi ? .104 : .08; vien('nham', 'dat', so, p, n, RX, RY, CAO, { canh: 18, vong: [1.04, .95, .75, .42], vet: 1, bong: bg });
    ong('nham', 'nauDam', [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => { const x = i * .03, y = -.035 + (o.mi ? .02 : .058) * cos(i / 4 * PI / 2) + (o.mi ? s * x * .22 : 0), q = cham(so, dat(x, y), n, .5), c = CAO * sqrt(max(0, 1 - (x / RX) ** 2 - (y / RY) ** 2)); return [ra(q.p, n, c - .002), chuan(n.map((v, j) => v + M[j * 3] * x * 3 + M[j * 3 + 1] * y * 3)), .02 - abs(i) * .002]; }), { bong: .4 }); }
  return H;
}
// bờm: một mũ đất, dán từng vành cuộn xoáy ốc. vanh: [số cuộn, góc từ, góc đến, góc từ trước ra sau, góc ngả mặt cuộn, bán kính, {sv, r, day, ra, z}]
function bom(K, mu, vanh, { tam = [0, 1.005, -.11], cung = [.575, .54, .48], bong, o = .06, sai = .022 } = {}) {
  const nen = [mu]; for (const [sl, tu, den, th0, nga, R, q0 = {}] of vanh) for (let i = 0; i < sl; i++) { const a = (tu + (den - tu) * (sl > 1 ? i / (sl - 1) : .5)) * D, t = th0 * D, u = nga * D, g = q0.ra || 1, p = [cos(a) * sin(t) * cung[0] * g + tam[0], tam[1] + sin(a) * sin(t) * cung[1] * g, tam[2] + cos(t) * cung[2] + (q0.z || 0)], n = [cos(a) * sin(u), sin(a) * sin(u), cos(u)], q = R * (1 + .05 * sin(i * 2.7 + th0)), s = p[0] >= -.01 ? 1 : -1;
    const c = cau(p, [q, q, q * .66], { xoay: xoayTheo(n) }); nen.push(c); K.ong('bom', 'cuon', cuonTren(c, p, n, q * .82, q0.sv || 1.5, q * (q0.r || .19), { nguoc: s < 0, goc: 30 + a / D, day: q0.day || 11 }), { bong }); }
  K.m.mieng('bom', 'bom', nen, { k: .012, o, sai, non: 0, bong });
}
const KHOP = (m, o) => { const t = { dau: [0, .66, -.02], mat: [0, 1.05, .38], bom: [0, 1, -.02], ham: [0, .74, .15], ...o }; m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', t.than).khop('dau', 'than', t.dau).khop('mat', 'dau', t.mat).khop('nham', 'dau', t.mat).khop('bom', 'dau', t.bom).khop('ham', 'dau', t.ham).khop('chuong', 'than', t.chuong).khop('duoi', 'than', t.duoi);
  for (const [n, s] of [['T', 1], ['P', -1]]) { m.khop('tay' + n, 'than', [s * t.tay[0], t.tay[1], t.tay[2]]); } for (const [n, s] of [['T', 1], ['P', -1]]) m.khop('chan' + n, 'goc', [s * t.chan[0], t.chan[1], t.chan[2]]); };
const BEN = [[1, 'T'], [-1, 'P']];
// dây và chuông
function chuong(K, co, than, { y = .625, ng = .105, r = .105, cy = .405, khe = 1 }) { const { m, ong } = K; ong('than', 'day', vongQuanh(co, [0, y, 0], .03, 26, { ng: -ng, xa: 1 }).map(([p, n, q]) => [ra(p, n, .008), n, q]), { canh: 4, kin: 1 });
  const z = cham(than, [0, cy, 0], [0, 0, 1]).p[2] + r * .66; m.xuong_[m.ix('chuong')].at = [0, cy + r + .01, z - .05]; const f = cau([0, cy, z], [r, r * .96, r * .94]);
  m.mieng('chuong', 'vang', [f, vong([0, cy + r + .002, z - .01], .027, .015, { xoay: [90, 0, 0] })], { k: .012, o: .021, bong: .85, non: 0, vet: 0, sai: .0028 });
  if (khe) ong('chuong', 'muc', [0, 1, 2, 3, 4, 5].map(i => { const a = (-2 + i * 17) * D, q = cham(f, [0, cy, z], [0, -sin(a), cos(a)], .4); return [ra(q.p, q.n, -.004), q.n, (i === 0 || i === 5 ? .6 : 1) * r * .17]; }), { cao: .7, bong: .1 }); }

// ================= Nghê Đình: ngồi chễm chệ trước cửa đình, đao lá đỏ sau bờm, búp sen trên trán =================
async function ngheDinh() {
  const K = bo('nghe1', { dat: '#d08a5e', dam: '#a05a38', nau: '#84452e', nauDam: '#3b2226', bom: '#84452e', cuon: '#e8ab78', kem: '#fff2d6', muc: '#2a1820', trang: '#ffffff', mieng: '#6a2220', luoi: '#b0503f', mui: '#84452e', vang: '#f0b42e', day: '#3b2226', la: '#ab3a28', bup: '#f0c896', reu: '#7f9358' }, { S: 1.01, ha: .05 }), { m, ong, dao, san, noi } = K;
  KHOP(m, { than: [0, .26, -.08], chuong: [0, .55, .4], duoi: [.16, .18, -.38], tay: [.31, .48, .13], chan: [.41, .24, -.17] });
  // thân ngồi vững, ngực nở
  const than = gop([cau([0, .3, -.12], [.49, .36, .41]), cau([0, .47, .05], [.39, .29, .3]), que([0, .56, -.06], [0, .76, -.08], .27, .23)], .14); m.mieng('than', 'dat', [than, san], { o: .054, sai: .011 });
  const tay = [], dui = [];
  for (const [s, t] of BEN) {
    const cot = que([s * .3, .48, .13], [s * .37, .14, .29], .2, .18); tay.push(cot);
    m.mieng('tay' + t, 'dat', [cot, cau([s * .385, .07, .36], [.225, .15, .22]), ngon(s * .385 - .135, .04, .48, [.078, .1, .1]), ngon(s * .385, .045, .52, [.078, .108, .1]), ngon(s * .385 + .135, .04, .48, [.078, .1, .1]), san], { k: .07, o: .04 });
    const q = cau([s * .45, .23, -.17], [.2, .28, .3]); dui.push(q);
    m.mieng('chan' + t, 'dat', [q, cau([s * .55, .03, .04], [.135, .1, .19]), ngon(s * .49, .016, .2, [.064, .076, .07]), ngon(s * .61, .016, .185, [.064, .076, .07]), san], { k: .06, o: .042 });
    ong('chan' + t, 'dam', cuonTren(q, [s * .45, .25, -.18], chuan([s, .2, -.1]), .125, 1.4, .029, { nguoc: s < 0, goc: 200 }));
  }
  // đuôi cuộn cao
  { const P = [[.14, .17, -.36], [.42, .1, -.5], [.74, .17, -.5], [.93, .4, -.45], [.92, .66, -.42], [.76, .78, -.405], [.61, .69, -.4], [.63, .55, -.395], [.735, .54, -.39], [.755, .615, -.385]]; m.mieng('duoi', 'dat', [day(P, [.13, .115, .105, .097, .088, .08, .072, .064, .056, .052], { n: 4 }), san], { o: .038, k: .02 }); }
  // đầu bè, má bạnh
  const so = gop([sieu([0, 1.01, -.02], [.475, .42, .4], 2.7), ...doi(cau([.2, .85, .08], [.285, .27, .29])), cau([0, .82, .23], [.27, .2, .22])], .12);
  mat(K, so, { nanh: .043, nanhDuoi: 1, moi: .021, mi: { y0: .042, xech: .24 }, mat: { dy: -.022 } });
  for (const s of [1, -1]) ong('dau', 'nau', cuonTren(so, [s * .26, 1.265, 0], chuan([s * .14, .25, 1]), .088, 1.25, .029, { nguoc: s > 0, goc: 75, day: 11 }));
  // búp sen trên trán: nụ bầu thắt ngọn, hai ngấn, ba cánh đài ôm chân
  { const z = cham(so, [0, 1.3, 0], [0, 0, 1]).p[2], P = [[0, 1.3, z - .05], [0, 1.41, z - .01], [0, 1.52, z - .01], [0, 1.63, z - .03], [0, 1.72, z - .055], [0, 1.8, z - .085]], b = day(P, [.05, .105, .125, .098, .05, .012], { n: 3 }); m.mieng('dau', 'bup', [b], { o: .036, non: .003, bong: .4 });
    for (const y of [1.5, 1.575]) ong('dau', 'dam', vongQuanh(b, [0, y, z - .015], .016, 12, { xa: .3 }), { kin: 1 });
    for (const g of [-66, 0, 66]) { const x = sin(g * D), c = cos(g * D); dao('dau', 'la', [x * .05, 1.31, z - .03 + c * .05], [x * .175, 1.485 - abs(x) * .02, z - .01 + c * .155], .075, .026, [x, .2, c], 0, { vong: [0, .25, .5, .75, .92] }); } }
  bom(K, cau([0, 1.01, -.12], [.51, .47, .41]), [[11, -32, 212, 76, 44, .158], [7, -34, 214, 112, 98, .18], [5, -42, 222, 146, 146, .18, { sv: 1.3, day: 10 }], [1, 90, 90, 180, 180, .16, { sv: 1.3, day: 10 }]], { cung: [.6, .56, .49], sai: .023 });
  // chín đao lá: vươn chếch lên và ngả ra sau như đầu đao mái đình
  for (let i = 0; i < 9; i++) { const a = (-7 + i / 8 * 194) * D, s = cos(a) > .05 ? 1 : cos(a) < -.05 ? -1 : 0, b = a + s * .3, tr = max(0, sin(a)), g = [cos(a) * .54, 1.01 + sin(a) * .5, -.2], dai = .5 - .09 * tr + .03 * sin(i * 2.1); dao('bom', 'la', g, [g[0] + cos(b) * dai, g[1] + sin(b) * dai, g[2] - .16 - .16 * tr], .13, .06, [cos(a) * .25, sin(a) * .25, 1], s * .09, { bong: .35 }); }
  // sống lưng ba đao nhỏ
  for (const [y, l] of [[.52, .25], [.34, .22], [.16, .18]]) { const q = cham(than, [0, y, -.1], [0, .25, -1]); dao('than', 'la', ra(q.p, q.n, -.02), ra(q.p, chuan([0, q.n[1] * .55 + .8, q.n[2] * .55]), l), .1, .05, q.n, 0, { vong: [0, .25, .5, .75, .92] }); }
  const co = gop([than, ...tay], .05); chuong(K, co, than, { y: .63, r: .125, cy: .385 });
  // rêu bám, vết nứt
  const reu = (khop, f, cs) => m.mieng(khop, 'reu', [chung(no(f, .017), gop(cs, .05), .03)], { o: .032, non: .02, bong: .1 });
  reu('tayP', tay[1], [cau([-.4, .5, .27], [.12, .09, .14]), cau([-.46, .43, .17], [.1, .1, .1])]);
  reu('tayT', gop([tay[0], cau([.385, .07, .36], [.225, .15, .22])], .07), [cau([.5, .2, .36], [.11, .09, .12]), cau([.42, .24, .42], [.08, .07, .08])]);
  reu('than', than, [cau([-.24, .46, -.46], [.13, .1, .12]), cau([-.3, .35, -.46], [.08, .09, .1])]);
  const nut = (khop, f, G, h) => ong(khop, 'nau', vetNut(f, G, h, .019, { n: 2 }), { cao: .8 });
  nut('tayP', tay[1], [[-.4, .37, .1], [-.3, .29, .1], [-.37, .19, .1]], [0, 0, 1]); nut('tayT', tay[0], [[.24, .54, .1], [.35, .46, .1], [.29, .36, .1]], [0, .1, 1]); nut('than', than, [[.2, .56, -.1], [.12, .45, -.1], [.21, .37, -.1], [.15, .27, -.1]], [0, 0, -1]);
  m.diem = { cao: 1.95, tam: noi([0, .7, 0]), mieng: noi([0, .74, .5]), tay: noi([.38, .06, .52]), beo: .66 };
  await xuat(m);
}

// ================= Nghê Men Lam: đứng thẳng bốn chân, men trắng vẽ lam, vết mẻ hàn vàng =================
async function ngheLam() {
  const G = .9, K = bo('nghe2', { dat: '#eef3f4', nau: '#1d3978', nauDam: '#1d3978', bom: '#2f57ad', cuon: '#dce8ff', kem: '#ffffff', muc: '#1d3978', trang: '#ffffff', mieng: '#1d3978', luoi: '#4a74c4', mui: '#2f57ad', vang: '#e8b23c', day: '#1d3978', lam: '#2f57ad', lamDam: '#1d3978', ran: '#a9bccb' }, { S: 1.05, ha: .12 }), { m, ong, san, noi } = K; m.o.bong = G; m.o.non = .003;
  KHOP(m, { than: [0, .3, -.1], chuong: [0, .55, .33], duoi: [.05, .42, -.52], tay: [.22, .42, .1], chan: [.23, .36, -.38] });
  const than = gop([cau([0, .42, .06], [.34, .29, .28]), que([0, .4, -.05], [0, .4, -.38], .28, .27), que([0, .5, -.02], [0, .76, -.07], .23, .2)], .12); m.mieng('than', 'dat', [than], { o: .05 });
  const tay = [], chan = [];
  for (const [s, t] of BEN) { const nan = (x, z, r, r2) => gop([que([s * x, .38, z], [s * (x + .03), .02, z + .03], r, r2), cau([s * (x + .03), -.04, z + .07], [r2 * 1.12, .1, r2 * 1.25]), ngon(s * (x + .03) - .07, -.055, z + .185, [.055, .068, .06]), ngon(s * (x + .03) + .07, -.055, z + .185, [.055, .068, .06])], .05), a = nan(.235, .13, .165, .135), b = nan(.235, -.4, .175, .135); tay.push(a); chan.push(b);
    m.mieng('tay' + t, 'dat', [a, san], { o: .034, sai: .005 }); m.mieng('chan' + t, 'dat', [b, san], { o: .036, sai: .006 });
    for (const y of [.03, .1]) { ong('tay' + t, 'lam', vongQuanh(a, [s * .262, y, .155], .019, 14, { lun: .001 }), { kin: 1, cao: .75 }); ong('chan' + t, 'lam', vongQuanh(b, [s * .262, y, -.375], .019, 14, { lun: .001 }), { kin: 1, cao: .75 }); }
    ong('tay' + t, 'lam', cuonTren(a, [s * .27, .37, .13], chuan([s * .75, .2, 1]), .085, 1.4, .022, { nguoc: s > 0, goc: 60 }), { cao: .7 });
    ong('chan' + t, 'lam', cuonTren(b, [s * .25, .36, -.41], chuan([s, .25, -.25]), .11, 1.4, .023, { nguoc: s < 0, goc: 200 }), { cao: .7 }); }
  const so = gop([sieu([0, 1.02, -.02], [.45, .43, .4], 2.35), ...doi(cau([.17, .86, .08], [.265, .265, .29])), cau([0, .82, .23], [.25, .2, .22])], .12);
  mat(K, so, { bong: G, mat: { x: .2, y: 1.045, rx: .118, ry: .122, tx: .07, ty: .074 } });
  m.diem = { cao: 1.9, tam: noi([0, .65, -.05]), mieng: noi([0, .74, .5]), tay: noi([.27, -.05, .32]), beo: .6 };
  bom(K, cau([0, 1.02, -.13], [.48, .45, .4]), [[8, -22, 202, 78, 52, .19, { ra: 1.08, day: 13 }], [6, -34, 214, 116, 104, .19], [4, -30, 210, 150, 150, .18, { sv: 1.3 }]], { bong: G, o: .052, sai: .012 });
  // mày rậm, giọt men giữa trán, chân tóc rạn
  for (const s of [1, -1]) ong('dau', 'lamDam', [[.075, 1.185, .02], [.13, 1.232, .034], [.2, 1.262, .038], [.28, 1.255, .036], [.355, 1.215, .031], [.41, 1.165, .018]].map(([x, y, r]) => { const q = cham(so, [s * x, y, 0], [0, 0, 1]); return [ra(q.p, q.n, -.004), q.n, r]; }), { canh: 4, bong: G });
  { const q = cham(so, [0, 1.31, 0], [0, .1, 1]), a = cham(so, [0, 1.4, 0], [0, 0, 1]).p, b = cham(so, [0, 1.215, 0], [0, 0, 1]).p; m.mieng('dau', 'lam', [la(a, b, .046, .022, { phap: q.n, cong: .012 })], { o: .02, non: 0, bong: .85 }); }
  // ngực vẽ ba lớp sóng, lưng vẽ vảy sóng chạy dọc sống lưng
  for (const [y, w, v] of [[.49, .15, .035], [.36, .17, .05], [.27, .14, .045]]) ong('than', 'lam', [-3, -2, -1, 0, 1, 2, 3].map(i => { const u = i / 3, q = cham(than, [u * w, y - v * (1 - u * u), 0], [0, 0, 1]); return [q.p, q.n, abs(i) === 3 ? .012 : .02]; }), { cao: .75 });
  for (const [z, w] of [[-.3, .15], [-.42, .17], [-.54, .15]]) for (const k of [1, .5]) ong('than', 'lam', [-3, -2, -1, 0, 1, 2, 3].map(i => { const a = i / 3 * 78 * D, q = cham(than, [sin(a) * w * k, .4, z - cos(a) * w * k * .62 + .05], z < -.5 ? [0, 1, -.45] : [0, 1, -.1]); return [q.p, q.n, abs(i) === 3 ? .011 : .018]; }), { cao: .75 });
  // đuôi xù vểnh cao, chót đuôi là một cuộn men lam
  { const P = [[.02, .42, -.5], [.24, .34, -.7], [.54, .36, -.76], [.77, .55, -.72], [.82, .82, -.67], [.7, 1.02, -.64]], R = [.09, .1, .118, .132, .128, .09], d = day(P, R, { n: 4 }); m.mieng('duoi', 'dat', [d], { o: .044 });
    const c = cau([.6, .97, -.63], [.15, .15, .12]); m.mieng('duoi', 'bom', [c], { o: .04, non: 0 }); for (const s of [1, -1]) ong('duoi', 'cuon', cuonTren(c, [.6, .97, -.63], [0, 0, s], .12, 1.4, .025, { nguoc: s < 0, goc: 120 }));
    for (const h of [[.55, -.75, .5], [.55, -.75, -.7]]) ong('duoi', 'lam', [[.36, .33, -.73], [.54, .36, -.76], [.68, .45, -.74], [.77, .57, -.72], [.81, .7, -.7], [.82, .83, -.67]].map((p, i) => { const g = [h[0] * (i / 3), h[1] * (1 - i / 5), h[2]], q = cham(d, p, g, .4); return [q.p, q.n, i % 5 ? .021 : .012]; }), { cao: .75 }); }
  // chỗ mẻ hàn vàng: trán trái, vai phải, ống chân trái, mông
  { const han = (khop, f, C, h, r = .024) => ong(khop, 'vang', vetNut(f, C, h, r, { n: 2 }), { cao: 1, bong: .9 });
    han('dau', so, [[.16, 1.41, 0], [.28, 1.345, 0], [.18, 1.31, 0], [.24, 1.275, 0]], [0, 0, 1]); han('tayT', tay[0], [[.33, .25, .1], [.23, .2, .1], [.3, .14, .1]], [0, 0, 1]); han('tayP', tay[1], [[-.2, .47, .1], [-.2, .39, .02], [-.2, .31, .09], [-.2, .21, .04]], [-1, 0, 0]);
    han('chanP', chan[1], [[-.16, .46, -.3], [-.28, .37, -.3], [-.18, .28, -.3], [-.26, .18, -.3]], [0, 0, -1], .026); }
  chuong(K, gop([than, ...tay], .05), than, { y: .6, r: .085, cy: .42, khe: 0 });
  await xuat(m);
}
if (!CHI.length || CHI.includes('nghe1')) await ngheDinh();
if (!CHI.length || CHI.includes('nghe2')) await ngheLam();
