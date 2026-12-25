// ===== Bộ nặn đất: mỗi miếng đất là một khối mềm (hàm khoảng cách), nướng thành lưới lúc ghép trang =====
// Toạ độ: con thú đứng ở gốc, chân chạm y=0, mặt nhìn về +Z, tay TRÁI của nó ở +X (hậu tố T), tay PHẢI ở -X (hậu tố P).
import { MeshoptSimplifier as MS } from 'meshoptimizer';
import fs from 'fs';
const { hypot, abs, min, max, sin, cos, PI, sqrt, floor, round } = Math;
const kep = (v, a, b) => v < a ? a : v > b ? b : v;
const D = PI / 180;
export function mtx([x = 0, y = 0, z = 0]) { // xoay theo độ, thứ tự Z rồi X rồi Y (Y ngoài cùng)
  const a = cos(x * D), b = sin(x * D), c = cos(y * D), d = sin(y * D), e = cos(z * D), f = sin(z * D);
  return [c * e + d * b * f, -c * f + d * b * e, d * a, a * f, a * e, -b, -d * e + c * b * f, d * f + c * b * e, c * a];
}
const nhan = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
// dựng một khối từ hàm khoảng cách cục bộ, đặt tại at, xoay theo độ, bán kính bao R
function khoi(f, at, R, o = {}) {
  const [cx, cy, cz] = at, m = o.xoay ? mtx(o.xoay) : null;
  const d = m ? (x, y, z) => { x -= cx; y -= cy; z -= cz; return f(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z); } : (x, y, z) => f(x - cx, y - cy, z - cz);
  return { d, lo: [cx - R, cy - R, cz - R], hi: [cx + R, cy + R, cz + R], k: o.k };
}
// ---- các khối ----
export const cau = (at, r, o) => { // cầu hoặc bầu dục
  if (typeof r === 'number') return khoi((x, y, z) => hypot(x, y, z) - r, at, r, o);
  const [a, b, c] = r; return khoi((x, y, z) => { const k0 = hypot(x / a, y / b, z / c), k1 = hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-9 ? -min(a, b, c) : k0 * (k0 - 1) / k1; }, at, max(a, b, c), o);
};
export const que = (a, b, ra, rb = ra, o = {}) => { // que tròn đầu, hai đầu to nhỏ khác nhau
  const [ax, ay, az] = a, bx = b[0] - ax, by = b[1] - ay, bz = b[2] - az, l2 = bx * bx + by * by + bz * bz || 1e-9, R = max(ra, rb);
  return { d: (x, y, z) => { x -= ax; y -= ay; z -= az; const h = kep((x * bx + y * by + z * bz) / l2, 0, 1); return hypot(x - bx * h, y - by * h, z - bz * h) - (ra + (rb - ra) * h); }, lo: [0, 1, 2].map(i => min(a[i], b[i]) - R), hi: [0, 1, 2].map(i => max(a[i], b[i]) + R), k: o.k };
};
export const hop = (at, h, bo = .03, o) => khoi((x, y, z) => { const a = abs(x) - h[0] + bo, b = abs(y) - h[1] + bo, c = abs(z) - h[2] + bo; return hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - bo; }, at, hypot(...h), o);
// trụ hoặc nón cụt đứng theo trục Y: r đáy, r2 đỉnh, h nửa chiều cao
export const tru = (at, r, h, bo = .03, o = {}) => { const r2 = o.r2 == null ? r : o.r2; return tien(at, [[0, -h], [r, -h], [r2, h], [0, h]], bo, o); };
export const vong = (at, R, r, o = {}) => { const e = o.det || 1; return khoi((x, y, z) => { const q = hypot(x, z) - R; return e === 1 ? hypot(q, y) - r : (hypot(q, y / e) - r) * min(1, e); }, at, R + r * max(1, e), o); }; // vòng nằm ngang, det: dẹt/cao theo Y
// khối tiện tròn quanh trục Y: đường viền [[bán kính, y], ...] khép kín, bo: bo góc
export function tien(at, pts, bo = .02, o = {}) {
  const n = pts.length, R = max(...pts.map(([r, y]) => hypot(r, y))) + bo;
  return khoi((x, y, z) => { const px = hypot(x, z), py = y; let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay, t = kep((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9), 0, 1), qx = wx - ex * t, qy = wy - ey * t; if (!(abs(ax) < 1e-6 && abs(bx) < 1e-6)) d = min(d, qx * qx + qy * qy); const c1 = py >= ay, c2 = py < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d) - bo; }, at, R, o);
}
// đường cong mềm đi qua các điểm
export function congQua(pts, n = 6) { const o = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[min(pts.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n; o.push(p1.map((_, k) => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t))); } } o.push(pts[pts.length - 1].slice()); return o; }
// con đất vê dài uốn qua các điểm; r: một số hoặc mảng bán kính theo điểm
export function day(pts, r, o = {}) {
  const P = pts.map((p, i) => [...p, Array.isArray(r) ? r[i] : r]), Q = o.thang ? P : congQua(P, o.n || 6), S = []; for (let i = 0; i < Q.length - 1; i++) S.push(que(Q[i], Q[i + 1], Q[i][3], Q[i + 1][3]));
  return { d: (x, y, z) => { let d = 1e9; for (const s of S) { const a = s.d(x, y, z); if (a < d) d = a; } return d; }, lo: [0, 1, 2].map(i => min(...S.map(s => s.lo[i]))), hi: [0, 1, 2].map(i => max(...S.map(s => s.hi[i]))), k: o.k };
}
// con đất vê tròn xoáy ốc nằm trong mặt phẳng XY cục bộ (xoay để đổi hướng). R: bán kính ngoài, sv: số vòng, r: độ mập
export function xoan(at, R, sv, r, o = {}) { const m = mtx(o.xoay || [0, 0, 0]), n = Math.ceil(sv * 14), P = []; for (let i = 0; i <= n; i++) { const t = i / n, a = t * sv * 2 * PI + (o.goc || 0) * D, q = R * (o.tam || .08) + (R - R * (o.tam || .08)) * t; const v = nhan(m, [cos(a) * q * (o.nguoc ? -1 : 1), sin(a) * q, (o.loi || 0) * (1 - t)]); P.push([at[0] + v[0], at[1] + v[1], at[2] + v[2]]); } return day(P, r, { thang: 1, k: o.k }); }
// chiếc lá dẹt từ a tới b: rong nửa bề ngang, dayl nửa độ dày, phap: hướng mặt lá, cong: độ võng theo hướng mặt lá
export function la(a, b, rong, dayl = .02, o = {}) {
  const u0 = b.map((v, i) => v - a[i]), L = hypot(...u0), u = u0.map(v => v / L); let n = o.phap || [0, 1, 0]; const dt = n[0] * u[0] + n[1] * u[1] + n[2] * u[2]; n = n.map((v, i) => v - u[i] * dt); const ln = hypot(...n) || 1; n = n.map(v => v / ln); const s = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  const hl = L / 2, w = rong, cg = o.cong || 0, R = (hl * hl + w * w) / (2 * w), dd = R - w, lech = o.lech || 0; // lech: chỗ phình lệch về gốc lá (0..0.4)
  const f = (x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; let t = x * u[0] + y * u[1] + z * u[2]; const v = abs(x * s[0] + y * s[1] + z * s[2]), q = kep(t / L, 0, 1); const h = x * n[0] + y * n[1] + z * n[2] - cg * 4 * q * (1 - q); if (lech) { const e = kep(t / L, 0, 1); t = L * (e + lech * Math.sin(PI * e) * (1 - e) * 1.2); }
    const px = abs(t - hl), d2 = (px - hl) * dd > v * hl ? hypot(px - hl, v) : hypot(px, v + dd) - R; const e2 = d2 + dayl, eh = abs(h) - dayl * .15; return (min(max(e2, eh), 0) + hypot(max(e2, 0), max(eh, 0)) - dayl) * .8; };
  const e = rong + dayl + abs(cg); return { d: f, lo: [0, 1, 2].map(i => min(a[i], b[i]) - e), hi: [0, 1, 2].map(i => max(a[i], b[i]) + e), k: o.k };
}
export const tuy = (d, lo, hi, k) => ({ d, lo, hi, k });
export const khoet = p => Object.assign({}, p, { khoet: 1 }); // miếng khoét đi
export const chi = (p, q) => ({ d: (x, y, z) => max(p.d(x, y, z), q.d(x, y, z)), lo: p.lo.map((v, i) => max(v, q.lo[i])), hi: p.hi.map((v, i) => min(v, q.hi[i])), k: p.k }); // phần chung
export const vo = (p, dy) => ({ d: (x, y, z) => abs(p.d(x, y, z)) - dy, lo: p.lo.map(v => v - dy), hi: p.hi.map(v => v + dy), k: p.k }); // chỉ lấy lớp vỏ dày dy mỗi bên
export const guong = p => Array.isArray(p) ? p.map(guong) : Object.assign({}, p, { d: (x, y, z) => p.d(-x, y, z), lo: [-p.hi[0], p.lo[1], p.lo[2]], hi: [-p.lo[0], p.hi[1], p.hi[2]] }); // lật trái phải

// ---- nhiễu để mặt đất có vết tay ----
const bam = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function nhieu(x, y, z) { const X = floor(x), Y = floor(y), Z = floor(z); x -= X; y -= Y; z -= Z; const s = t => t * t * (3 - 2 * t), u = s(x), v = s(y), w = s(z), L = (a, b, t) => a + (b - a) * t; return L(L(L(bam(X, Y, Z), bam(X + 1, Y, Z), u), L(bam(X, Y + 1, Z), bam(X + 1, Y + 1, Z), u), v), L(L(bam(X, Y, Z + 1), bam(X + 1, Y, Z + 1), u), L(bam(X, Y + 1, Z + 1), bam(X + 1, Y + 1, Z + 1), u), v), w) * 2 - 1; }
const smin = (a, b, k) => { if (k <= 0) return min(a, b); const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const mauSo = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };

export class Mo { // mô hình
  constructor(id, o = {}) { this.id = id; this.mau = o.mau || {}; this.o = Object.assign({ o: .035, k: .04, non: .008, bong: .35, sai: .0016 }, o); this.xuong_ = []; this.mieng_ = []; this.diem = {}; }
  // khớp: tên, khớp cha, vị trí trục xoay (toạ độ mô hình lúc đứng yên)
  khop(ten, cha, at) { this.xuong_.push({ ten, cha: cha == null ? -1 : this.ix(cha), at }); return this; }
  ix(t) { const i = this.xuong_.findIndex(x => x.ten === t); if (i < 0) throw new Error(this.id + ': không có khớp ' + t); return i; }
  /* dán một miếng đất một màu lên một khớp. ds: danh sách khối, khối khoet() thì khoét đi.
     o.k: độ mềm chỗ nối, o.o: cỡ ô lưới (nhỏ thì mịn), o.non: độ gồ ghề, o.bong: 0 lì .. 1 bóng, o.sang: 0..1 tự phát sáng, o.khop2 + o.tron(x,y,z)->0..1: uốn mềm theo khớp thứ hai, o.sai: sai số khi giảm lưới, o.vet: 0 để tắt vân tay */
  mieng(khop, mau, ds, o = {}) {
    ds = [].concat(ds).flat(9); const c = Object.assign({}, this.o, o), add = ds.filter(p => !p.khoet), cut = ds.filter(p => p.khoet), nz = c.non, seed = this.mieng_.length * 7.31;
    const d0 = (x, y, z) => { let d = 1e9; for (const p of add) d = smin(d, p.d(x, y, z), p.k == null ? c.k : p.k); for (const p of cut) d = smax(d, -p.d(x, y, z), p.k == null ? c.k * .5 : p.k); return d; };
    const d = nz ? (x, y, z) => { const v = d0(x, y, z); return abs(v) > .2 ? v : v + nz * (nhieu(x * 3.1 + seed, y * 3.1, z * 3.1) * .65 + nhieu(x * 7.3, y * 7.3 + seed, z * 7.3) * .35); } : d0;
    const e = nz + c.k * .25 + c.o * 1.5, lo = [0, 1, 2].map(i => min(...add.map(p => p.lo[i])) - e), hi = [0, 1, 2].map(i => max(...add.map(p => p.hi[i])) + e);
    this.mieng_.push({ kh: this.ix(khop), kh2: c.khop2 ? this.ix(c.khop2) : -1, tron: c.tron, mau: mauSo(this.mau[mau] || mau), d, lo, hi, c }); return this;
  }
  // khoảng cách tới cả con, để tính chỗ tối ở khe
  chung(x, y, z, tru = -1) { let d = 1e9; for (let i = 0; i < this.mieng_.length; i++) { if (i === tru) continue; const m = this.mieng_[i]; const bx = max(m.lo[0] - x, 0, x - m.hi[0]), by = max(m.lo[1] - y, 0, y - m.hi[1]), bz = max(m.lo[2] - z, 0, z - m.hi[2]), b = hypot(bx, by, bz); if (b < d && b < .5) { const v = m.d(x, y, z); if (v < d) d = v; } } return d; }
  async nuong() {
    await MS.ready; const V = [], T = [], dem = [];
    this.mieng_.forEach((m, mi) => {
      const g = luoi(m); if (!g.t.length) { console.warn(this.id, 'miếng', mi, 'rỗng'); return; } const n = g.p.length / 3;
      // tối ở khe: đi dọc theo hướng mặt, chỗ nào sớm đụng miếng khác thì tối
      const ao = new Float32Array(n); for (let i = 0; i < n; i++) { const x = g.p[i * 3], y = g.p[i * 3 + 1], z = g.p[i * 3 + 2], a = g.n[i * 3], b = g.n[i * 3 + 1], c = g.n[i * 3 + 2]; let oc = 0; for (const [h, w] of [[.025, 1], [.06, .8], [.12, .6], [.22, .42], [.36, .28]]) { const d = min(this.chung(x + a * h, y + b * h, z + c * h), this.o.nen === 0 ? 9 : y + b * h + .01); oc += kep((h - d) / h, 0, 1) * w; } ao[i] = kep(1 - oc / 3.1 * 1.25, .12, 1); }
      // bỏ mặt nằm lọt trong miếng khác cùng khớp
      const trong = new Uint8Array(n); for (let i = 0; i < n; i++) { for (let j = 0; j < this.mieng_.length; j++) { const q = this.mieng_[j]; if (j === mi || q.kh !== m.kh || q.kh2 !== m.kh2) continue; const x = g.p[i * 3], y = g.p[i * 3 + 1], z = g.p[i * 3 + 2]; if (x < q.lo[0] || x > q.hi[0] || y < q.lo[1] || y > q.hi[1] || z < q.lo[2] || z > q.hi[2]) continue; if (q.d(x, y, z) < -m.c.o * .9) { trong[i] = 1; break; } } }
      let t = []; for (let i = 0; i < g.t.length; i += 3) if (!(trong[g.t[i]] && trong[g.t[i + 1]] && trong[g.t[i + 2]])) t.push(g.t[i], g.t[i + 1], g.t[i + 2]); if (!t.length) return;
      t = new Uint32Array(t); const at = new Float32Array(n * 4); for (let i = 0; i < n; i++) { at[i * 4] = g.n[i * 3]; at[i * 4 + 1] = g.n[i * 3 + 1]; at[i * 4 + 2] = g.n[i * 3 + 2]; at[i * 4 + 3] = ao[i]; }
      const cx = MS.getScale(g.p, 3), [r] = MS.simplifyWithAttributes(t, g.p, 3, at, 4, [.06, .06, .06, .05], null, 0, m.c.sai * (+process.env.MIN || 1) / cx, []);
      const map = new Map(), base = V.length, w2 = m.kh2 >= 0 && m.tron; for (const i of r) { if (!map.has(i)) { map.set(i, V.length); const x = g.p[i * 3], y = g.p[i * 3 + 1], z = g.p[i * 3 + 2]; V.push([x, y, z, g.n[i * 3], g.n[i * 3 + 1], g.n[i * 3 + 2], ...m.mau, ao[i], m.c.bong, m.c.sang || 0, m.kh, m.kh2 >= 0 ? m.kh2 : m.kh, w2 ? kep(m.tron(x, y, z), 0, 1) : 0, m.c.vet === 0 ? 0 : 1]); } T.push(map.get(i)); }
      dem.push([mi, r.length / 3]);
    });
    return this.goi(V, T, dem);
  }
  goi(V, T, dem) {
    const n = V.length, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const v of V) for (let i = 0; i < 3; i++) { lo[i] = min(lo[i], v[i]); hi[i] = max(hi[i], v[i]); } const s = max(...hi.map((h, i) => h - lo[i])) || 1;
    // 20 byte mỗi đỉnh: vị trí u16x3, vân u8, bóng u8, hướng i8x3, tối u8, màu u8x3, sáng u8, khớp u8, khớp2 u8, trộn u8, 0
    const b = Buffer.alloc(n * 20); V.forEach((v, i) => { const o = i * 20; for (let j = 0; j < 3; j++) b.writeUInt16LE(kep(round((v[j] - lo[j]) / s * 65535), 0, 65535), o + j * 2); b[o + 6] = round(v[15] * 255); b[o + 7] = round(v[10] * 255); for (let j = 0; j < 3; j++) b.writeInt8(kep(round(v[3 + j] * 127), -127, 127), o + 8 + j); b[o + 11] = round(v[9] * 255); for (let j = 0; j < 3; j++) b[o + 12 + j] = v[6 + j]; b[o + 15] = round(v[11] * 255); b[o + 16] = v[12]; b[o + 17] = v[13]; b[o + 18] = round(v[14] * 255); });
    const to = n > 65535, ib = Buffer.alloc(T.length * (to ? 4 : 2)); T.forEach((t, i) => to ? ib.writeUInt32LE(t, i * 4) : ib.writeUInt16LE(t, i * 2));
    return { id: this.id, n, t: T.length / 3, to: to ? 1 : 0, lo: lo.map(v => +v.toFixed(5)), hi: hi.map(v => +v.toFixed(5)), s: +s.toFixed(6), xuong: this.xuong_.map(x => [x.ten, x.cha, ...x.at]), diem: this.diem, v: b.toString('base64'), i: ib.toString('base64'), dem };
  }
}
// dựng lưới từ khối mềm: surface nets rồi kéo đỉnh sát vào mặt
function luoi(m) {
  const h = m.c.o, { lo, hi, d } = m, N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 2), [nx, ny, nz] = N, sx = 1, sy = nx, sz = nx * ny; if (nx * ny * nz > 9e6) throw new Error('lưới quá mịn: ' + N);
  const F = new Float32Array(nx * ny * nz); for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[i + j * sy + k * sz] = d(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = []; const C = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], CP = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const o = i + j * sy + k * sz; let ms = 0; for (let c = 0; c < 8; c++) if (F[o + C[c]] < 0) ms |= 1 << c; if (ms === 0 || ms === 255) continue; let x = 0, y = 0, z = 0, n = 0; for (const [a, b] of E) { const fa = F[o + C[a]], fb = F[o + C[b]]; if ((fa < 0) === (fb < 0)) continue; const t = fa / (fa - fb), A = CP[a], B = CP[b]; x += A[0] + (B[0] - A[0]) * t; y += A[1] + (B[1] - A[1]) * t; z += A[2] + (B[2] - A[2]) * t; n++; } id[o] = P.length / 3; P.push(lo[0] + (i + x / n) * h, lo[1] + (j + y / n) * h, lo[2] + (k + z / n) * h); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = i + j * sy + k * sz, a = F[o] < 0; const q = (u, v) => { const A = id[o], B = id[o - u], C1 = id[o - u - v], Dd = id[o - v]; if (A < 0 || B < 0 || C1 < 0 || Dd < 0) return; return [A, B, C1, Dd]; }; const them = (Q, dao) => { if (!Q) return; const [A, B, C1, Dd] = Q; if (dao) T.push(A, B, C1, A, C1, Dd); else T.push(A, C1, B, A, Dd, C1); }; if (a !== F[o + sx] < 0) them(q(sy, sz), a); if (a !== F[o + sy] < 0) them(q(sz, sx), a); if (a !== F[o + sz] < 0) them(q(sx, sy), a); }
  const n = P.length / 3, p = new Float32Array(P), nn = new Float32Array(P.length), e = h * .35;
  for (let i = 0; i < n; i++) { let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = 0, b = 0, c = 0; for (let r = 0; r < 3; r++) { a = d(x + e, y, z) - d(x - e, y, z); b = d(x, y + e, z) - d(x, y - e, z); c = d(x, y, z + e) - d(x, y, z - e); const l = hypot(a, b, c) || 1; a /= l; b /= l; c /= l; if (r < 2) { const g = kep(d(x, y, z) / max(.3, l / (2 * e)), -h * .5, h * .5); x -= a * g; y -= b * g; z -= c * g; } } p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z; nn[i * 3] = a; nn[i * 3 + 1] = b; nn[i * 3 + 2] = c; }
  return { p, n: nn, t: T };
}
export async function xuat(m, thu = new URL('../luoi/', import.meta.url).pathname) { const t0 = Date.now(), g = await m.nuong(); const dem = g.dem; delete g.dem; fs.mkdirSync(thu, { recursive: true }); fs.writeFileSync(thu + m.id + '.js', `LUOI[${JSON.stringify(m.id)}] = ${JSON.stringify(g)};\n`); console.log(m.id, 'đỉnh', g.n, 'tam giác', g.t, 'khớp', g.xuong.length, 'KB', Math.round((g.v.length + g.i.length) / 1024), 'ms', Date.now() - t0, '| miếng nặng nhất', dem.sort((a, b) => b[1] - a[1]).slice(0, 6).map(([i, n]) => i + ':' + n).join(' ')); return g; }
