// ===== Nướng thế đất Đảo Lá: san nền đường, nặn đất và núi đá vôi thành lưới, tô màu, tối khe =====
// Ra luoi/dao_dat.js (12 ô đất), luoi/dao_duong.js (đường đất, bậc gạch, bậc đá, cầu đá), luoi/dao_nuoc.js (sông, ao, đầm, lạch), luoi/dao_so.js (cao độ + số liệu cho lúc chơi).
// Ảnh xem trước khi nặn: bản ghi trong tham-khao-mo-hinh.md (núi Hang Múa, ruộng Mù Cang Chải, ao làng, ngõ làng).
import fs from 'fs';
import { San, MS, hypot, abs, min, max, sin, cos, PI, sqrt, round, atan2, floor, kep, tron01, lan, R, rr, chon, so, pha, chuan, nhieu, datHat } from '../tools/nan_san.mjs';
const Q = new URL('../', import.meta.url).pathname;
export const D = new Function(fs.readFileSync(Q + 'src/dao_dia.js', 'utf8') + ';return {DAO_W,DAO_H,DAO_AI,DAO_DAC,DAO_TUYEN,DAO_LUOI,daoCaoGoc,daoCao,daoCong,daoNhieu,daoSuoiX,daoKenhX,daoHoAoD,daoHoSenD,daoHoAoR,daoHoSenR,daoEm}')();
const { DAO_W: W, DAO_H: H, DAO_AI, daoNhieu: N2, daoEm } = D;
export const BIEN = -0.06; // mặt biển
// ---- đường: lấy cao độ, làm êm rồi san nền ----
export const TUYEN = D.DAO_TUYEN.map(([k, p]) => ({ k, p: D.daoCong(p, .25) }));
for (const t of TUYEN) { let h = t.p.map(([x, z]) => max(.12, D.daoCaoGoc(x / W, z / W) * H)); const ao = (x, z) => abs(x / W - D.daoSuoiX(z / W)) < .75 && z / W < 5 && z / W > -1.9; t.cau = t.p.map(([x, z]) => ao(x, z)); // chỗ vắt qua sông: lấy cao hai bờ
  for (let i = 0; i < h.length; i++) if (t.cau[i]) { let a = i, b = i; while (a > 0 && t.cau[a]) a--; while (b < h.length - 1 && t.cau[b]) b++; h[i] = lan(h[a], h[b], (i - a) / max(1, b - a)); }
  const dau = h[0], cuoi = h[h.length - 1], n = t.k === 'da' ? 60 : 24; for (let k = 0; k < n; k++) { const g = h.slice(); for (let i = 1; i < h.length - 1; i++) h[i] = (g[i - 1] + g[i] * 2 + g[i + 1]) / 4; h[0] = dau; h[h.length - 1] = cuoi; } t.h = h; }
// chỗ các tuyến gặp nhau phải cùng cao: kéo đầu tuyến về cao độ tuyến khác đi qua đó
for (let v = 0; v < 3; v++) for (const t of TUYEN) for (const e of [0, t.p.length - 1]) { let g = null, gd = .5, gt; for (const u of TUYEN) if (u !== t) u.p.forEach(([x, z], i) => { const d = hypot(x - t.p[e][0], z - t.p[e][1]); if (d < gd) { gd = d; g = i; gt = u; } }); if (g == null) continue; const dh = gt.h[g] - t.h[e]; for (let i = 0; i < t.h.length; i++) { const k = 1 - abs(i - e) / 12; if (k > 0) t.h[i] += dh * k * k * (3 - 2 * k); } }
const DP = []; for (const t of TUYEN) t.p.forEach(([x, z], i) => DP.push([x, z, t.h[i], t.k === 'da' ? 1 : 0, t.cau[i]]));
const oD = new Map(); DP.forEach((p, i) => { const k = floor(p[0] / 2) + ',' + floor(p[1] / 2); if (!oD.has(k)) oD.set(k, []); oD.get(k).push(i); });
export const ganDuong = (x, z, R0 = 2) => { let b = null, bd = R0, tw = 0, th = 0; const a = floor(x / 2), c = floor(z / 2); for (let i = a - 1; i <= a + 1; i++) for (let j = c - 1; j <= c + 1; j++) for (const k of oD.get(i + ',' + j) || []) { const p = DP[k], d = hypot(p[0] - x, p[1] - z); if (d < R0) { const w = 1 / (d * d * d * d + .004); tw += w; th += w * p[2]; if (d < bd) { bd = d; b = p; } } } return b ? { d: bd, h: th / tw, da: b[3], cau: b[4] } : null; };
// sân phẳng trước công trình: [x, z, nửa rộng, nửa sâu, cao (null: lấy đất ở tâm)]
export const SAN_PHANG = [[5.9, 4.3, 3.9, 2.9, 2.46], [-3.7, 4.6, 1.7, 1.4, 2.2], [-6.0, 1.75, 1.9, 1.4, 3.3], [5.0, -2.45, 2.2, 1.6, 7.7], [1.8, -3.55, 2.2, 1.7, 9.5], [-2.5, -4.7, 2.5, 1.9, 11.7], [1.4, -6.35, 2.4, 1.8, 15.6], [-6.5, -2.15, 3.3, 2.9, 5.45]];
const nenSan = (x, z) => { let r = null; for (const [cx, cz, a, b, h] of SAN_PHANG) { const u = (x - cx * W) / a, v = (z - cz * W) / b, q = Math.pow(u * u * u * u + v * v * v * v, .25) * (1 + .1 * N2(x * .7 + cx, z * .7)), dd = (q - 1) * min(a, b); if (dd < 1.4) { const w = 1 - daoEm(-.1, 1.4, dd); if (!r || w > r[0]) r = [w, h]; } } return r; };
const caoGoc = (x, z) => { let h = D.daoCaoGoc(x / W, z / W) * H; const s = nenSan(x, z); if (s) h = lan(h, s[1], s[0]); const g = ganDuong(x, z); if (g && !g.cau) { const r = g.da ? .75 : .7, w = 1 - daoEm(r, 1.75, g.d); h = lan(h, g.h - .03, w * (s ? 1 - s[0] * .6 : 1)); } const kx = abs(x / W - D.daoKenhX(z / W)), lz = z / W; const kr = .62 * sqrt(daoEm(-2.75, -1.35, lz)) * (1 + .12 * N2(x * .9, z * .9)); if (kx < kr && lz > -2.75 && lz < 3.6) h = min(h, lan(h, -1.3, daoEm(kr, kr * .5, kx) * daoEm(-2.75, -2.0, lz))); return h; };
// lưới cao độ: 0.25 một ô
const X0 = -31, Z0 = -27, O = .25, NX = round(62 / O) + 1, NZ = round(51 / O) + 1, HH = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) HH[i + j * NX] = caoGoc(X0 + i * O, Z0 + j * O);
Object.assign(D.DAO_LUOI, { nx: NX, nz: NZ, x0: X0, z0: Z0, o: O, h: HH });
export const cao = (x, z) => D.daoCao(x / W, z / W) * H;
export const doc = (x, z) => hypot(cao(x + .3, z) - cao(x - .3, z), cao(x, z + .3) - cao(x, z - .3)) / .6;
// ---- mặt nước ----
const thapBo = z => min(...[-.78, .78].map(d => cao((D.daoSuoiX(z / W) + d) * W, z)), ...[-.7, .7].map(d => cao((D.daoSuoiX(z / W) + d) * W, z + .5)));
export const SONG = []; { const z0 = -2.02 * W, z1 = 7.1 * W; let y = 9; for (let z = z0; z <= z1; z += .3) { y = min(y, thapBo(z) - .22); y = max(y, BIEN + .01); SONG.push([z, y]); } for (let k = 0; k < 14; k++) for (let i = 1; i < SONG.length - 1; i++) SONG[i][1] = (SONG[i - 1][1] + SONG[i][1] * 2 + SONG[i + 1][1]) / 4; }
export const songY = z => { const i = kep((z - SONG[0][0]) / .3, 0, SONG.length - 1.001), a = floor(i); return lan(SONG[a][1], SONG[a + 1][1], i - a); };
const vienHo = (d, cx, cz, rx, rz, rf) => { let m = 9; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * PI, r = rf(a) * 1.06; m = min(m, cao((cx + cos(a) * rx * r) * W, (cz + sin(a) * rz * r) * W)); } return m; };
export const Y_AO = round((vienHo(0, -2.30, 1.00, 1.68, 1.44, D.daoHoAoR) - .16) * 100) / 100, Y_SEN = round((vienHo(0, 3.30, 1.48, 1.76, 1.48, D.daoHoSenR) - .16) * 100) / 100;

// ---- núi đá vôi đứng riêng: [x, z, bán kính, cao, nghiêng] (toạ độ đảo) ----
export const NUI = [[-5.3, -6.3, 3.4, 19, .1], [-7.6, -5.2, 2.3, 12, -.1], [-3.6, -7.7, 3.1, 23, .05], [-.9, -8.2, 3.3, 20, .1], [4.1, -7.3, 3.5, 24, -.05], [6.6, -5.7, 3.0, 18, .1], [8.2, -4.0, 2.2, 11, 0], [3.9, -5.0, 1.7, 14.5, .1], [-.55, -6.1, 1.45, 15.5, 0], [-4.6, -3.2, 1.3, 9.6, .05],
  [-11.6, -3.4, 2.2, 7.5, .1], [-12.3, 1.4, 1.5, 5.2, -.1], [11.9, -2.3, 2.3, 8.2, .05], [12.4, 3.9, 1.7, 5.6, .1], [-10.6, 7.4, 1.3, 3.6, 0], [10.3, 7.3, 1.5, 4.6, 0]];
const thap = (x, y, z, [cx, cz, r, h, ng], i) => { const Y = y / h, px = x - cx * W - ng * y * .3, pz = z - cz * W, a = atan2(pz, px), d = hypot(px, pz); if (d > r * 2.2 + 1 || y > h + 2) return 9; const ca = cos(a) * 1.6, sa = sin(a) * 1.6; let R1 = r * (Y < 0 ? 1.12 : lan(1.12, .8, daoEm(0, .55, Y)) * sqrt(max(0, 1 - Math.pow(max(0, Y - .42) / .58, 2.3)))); R1 *= 1 + .2 * nhieu(ca + i * 7, y * .12, sa) + .1 * nhieu(ca * 2.4 + i * 3, y * .1, sa * 2.4); return (d - R1) * .75; };
export const trongNui = (x, z, y, le = 0) => NUI.some((n, i) => thap(x, y, z, n, i) < le);
const ra = (x, y, z) => { // khe dọc và thớ ngang trên vách
  const a = nhieu(x * .95, y * .17, z * .95), b = nhieu(x * 2.3 + 9, y * .36, z * 2.3), c = nhieu(x * .5, y * 1.25, z * .5 + 31); return (1 - abs(a)) * .42 - .24 + b * .17 + c * .1; };
const d3 = (x, y, z) => { const h = cao(x, z), e = .35, gx = (cao(x + e, z) - cao(x - e, z)) / (2 * e), gz = (cao(x, z + e) - cao(x, z - e)) / (2 * e), s = hypot(gx, gz); let d = (y - h) / sqrt(1 + s * s); const nui = daoEm(1.6, -1.2, z / W) * tron01(.8, 1.9, s); if (nui > .01 && abs(d) < 1.2) d -= ra(x, y, z) * nui * 1.15; for (let i = 0; i < NUI.length; i++) { let t = thap(x, y, z, NUI[i], i); if (t < 1.2) { t -= ra(x, y, z) * .9; const k = .7, q = max(k - abs(d - t), 0) / k; d = min(d, t) - q * q * k * .25; } } return d; };

// ---- màu ----
const M = { cat: so('#e3cb98'), catU: so('#bda273'), co: so('#7f9f50'), co2: so('#98ae5c'), co3: so('#5f8c44'), dat: so('#a98258'), bun: so('#7a6248'), da: so('#8d8f90'), da2: so('#6d7178'), da3: so('#aba99f'), reu: so('#5e8a47'), reu2: so('#7d9c50'), tro: so('#5b5250'), lua: so('#d9b94e'), lua2: so('#b9b64c'), bo: so('#6c9440'), day: so('#8f9a78'), suong: so('#8fa88a') };
const tuoi = (c, k) => c.map(v => kep(v * k, 0, 255));
export const mauDat = (x, y, z, n) => { const lx = x / W, lz = z / W, g = (a, b, r, s) => Math.exp(-(((lx - a) / r) ** 2 + ((lz - b) / s) ** 2)), v1 = N2(x * .35, z * .35), v2 = N2(x * 1.1 + 5, z * 1.1), v3 = nhieu(x * .8, y * .8, z * .8);
  let c = pha(M.co, v1 > 0 ? M.co2 : M.co3, min(1, abs(v1) * 1.5)); c = tuoi(c, 1 + v2 * .07);
  // ruộng bậc thang: mặt ruộng vàng, bờ xanh
  const rg = g(-6.2, 1.9, 1.95, 1.6); if (rg > .3 && n[1] > .2) { const mat = tron01(.86, .97, n[1]); c = pha(pha(M.bo, M.co3, .4), pha(M.lua, M.lua2, kep(.5 + v1, 0, 1)), mat * tron01(.3, .42, rg)); }
  if (lz > -1.2 || y < 2.2) c = pha(c, tuoi(M.dat, .95 + v2 * .1), tron01(.45, .9, 1 - n[1]) * .8); // bờ đất lở
  const bl = g(1.35, 4.75, 1.25, 1.0); if (bl > .35) c = pha(c, tuoi(M.bun, 1 + v2 * .12), tron01(.35, .7, bl + v2 * .12)); // bãi lầy
  // cát ven biển
  const cat = tron01(.95, .42, y + v2 * .16 + v1 * .12); c = pha(c, tuoi(M.cat, 1 + v2 * .05), cat * (1 - tron01(.4, .7, bl))); if (y < .12) c = pha(c, M.catU, tron01(.12, -.05, y)); if (y < -.15) c = pha(c, M.day, tron01(-.15, -1.1, y));
  const dA = D.daoHoAoD(lx, lz), dS = D.daoHoSenD(lx, lz); if (min(dA, dS) < 1.06) c = pha(c, M.bun, tron01(1.06, .95, min(dA, dS))); const sx = abs(lx - D.daoSuoiX(lz)); if (lz > -2.1 && lz < 6.6 && sx < .62) c = pha(c, pha(M.catU, M.bun, .4), tron01(.62, .44, sx));
  // núi: vách xám có rãnh sẫm, chỏm và vai phủ xanh
  const cot = NUI.some((q, i) => i > 9 && hypot(x - q[0] * W, z - q[1] * W) < q[2] * 1.7) && y > .1, nv = max(tron01(-.9, -1.7, lz + N2(x * .5, z * .5) * .35), cot ? 1 : 0); if (nv > 0) { const r = ra(x, y, z); let d = pha(M.da, r > .08 ? M.da3 : M.da2, kep(abs(r - .03) * 3.2, 0, 1)); d = tuoi(d, 1 + v3 * .1); const xanh = pha(M.reu, M.reu2, kep(.5 + v3, 0, 1)), px = tron01(.5, .74, n[1] + v3 * .2); let e = pha(d, xanh, px);
    const tr = g(1.8, -3.5, 1.25, 1.0); if (tr > .3) e = pha(e, tuoi(M.tro, 1 + v2 * .15), tron01(.3, .6, tr) * tron01(.3, .7, n[1])); const mm = g(-2.5, -4.6, 1.5, 1.2); if (mm > .3) e = pha(e, M.suong, tron01(.3, .8, mm) * .5 * tron01(.5, .9, n[1])); c = pha(c, e, nv * max(tron01(1.0, 2.6, y), cot ? 1 : 0)); }
  return c; };

export async function nuongDat() {
  const h = +process.env.O || .27, lo = [X0 + .3, -1.6, Z0 + .3], hi = [X0 + 61.6, 25.5, Z0 + 50.6], n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h)), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), t0 = Date.now(), sy = nx, sz = nx * ny;
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) { const x = lo[0] + i * h, z = lo[2] + k * h, hc = cao(x, z); let tp = hc; for (const q of NUI) if (hypot(x - q[0] * W, z - q[1] * W) < q[2] * 2) tp = max(tp, q[3]); for (let j = 0; j < ny; j++) { const y = lo[1] + j * h; F[i + j * sy + k * sz] = y > tp + 1.3 ? 1 : y < hc - 1.6 ? -1 : d3(x, y, z); } }
  console.log('trường', nx, ny, nz, Date.now() - t0, 'ms');
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = [], C = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], CP = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const o = i + j * sy + k * sz; let ms = 0; for (let c = 0; c < 8; c++) if (F[o + C[c]] < 0) ms |= 1 << c; if (ms === 0 || ms === 255) continue; let x = 0, y = 0, z = 0, m = 0; for (const [a, b] of E) { const fa = F[o + C[a]], fb = F[o + C[b]]; if ((fa < 0) === (fb < 0)) continue; const t = fa / (fa - fb), A = CP[a], B = CP[b]; x += A[0] + (B[0] - A[0]) * t; y += A[1] + (B[1] - A[1]) * t; z += A[2] + (B[2] - A[2]) * t; m++; } id[o] = P.length / 3; P.push(lo[0] + (i + x / m) * h, lo[1] + (j + y / m) * h, lo[2] + (k + z / m) * h); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = i + j * sy + k * sz, a = F[o] < 0, them = (u, v, dao) => { const A = id[o], B = id[o - u], C1 = id[o - u - v], Dd = id[o - v]; if (A < 0 || B < 0 || C1 < 0 || Dd < 0) return; if (dao) T.push(A, B, C1, A, C1, Dd); else T.push(A, C1, B, A, Dd, C1); }; if (a !== F[o + 1] < 0) them(sy, sz, a); if (a !== F[o + sy] < 0) them(sz, 1, a); if (a !== F[o + sz] < 0) them(1, sy, a); }
  const m = P.length / 3, p = new Float32Array(P), A = new Float32Array(m * 7), e = h * .5; for (let i = 0; i < m; i++) { let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a, b, c; for (let r = 0; r < 2; r++) { a = d3(x + e, y, z) - d3(x - e, y, z); b = d3(x, y + e, z) - d3(x, y - e, z); c = d3(x, y, z + e) - d3(x, y, z - e); const l = hypot(a, b, c) || 1; a /= l; b /= l; c /= l; if (!r) { const g = kep(d3(x, y, z) / max(.5, l / (2 * e)), -h * .4, h * .4); x -= a * g; y -= b * g; z -= c * g; } } p.set([x, y, z], i * 3); const mau = mauDat(x, y, z, [a, b, c]); A.set([a, b, c, mau[0] / 255, mau[1] / 255, mau[2] / 255, 1], i * 7); }
  console.log('đỉnh', m, 'tam giác', T.length / 3, Date.now() - t0, 'ms');
  // bỏ đáy biển sâu, chia 12 ô rồi giảm lưới cả khối một lần
  let ix = []; for (let i = 0; i < T.length; i += 3) { const y = max(p[T[i] * 3 + 1], p[T[i + 1] * 3 + 1], p[T[i + 2] * 3 + 1]); if (y > -1.15) ix.push(T[i], T[i + 1], T[i + 2]); }
  { const G = new Int32Array(m).map((_, i) => i), tim = a => { while (G[a] !== a) a = G[a] = G[G[a]]; return a; }, dem = new Map(); for (let i = 0; i < ix.length; i += 3) { const a = tim(ix[i]); G[tim(ix[i + 1])] = a; G[tim(ix[i + 2])] = a; } for (let i = 0; i < ix.length; i += 3) { const a = tim(ix[i]); dem.set(a, (dem.get(a) || 0) + 1); } const l = []; for (let i = 0; i < ix.length; i += 3) if (dem.get(tim(ix[i])) > 700) l.push(ix[i], ix[i + 1], ix[i + 2]); console.log('khối rời', [...dem.values()].join(), 'bỏ', (ix.length - l.length) / 3); ix = l; } // mảnh đá lơ lửng thì bỏ
  const s = MS.getScale(p, 3), [r] = MS.simplifyWithAttributes(new Uint32Array(ix), p, 3, A, 7, [.16, .16, .16, .3, .3, .3, 0], null, (+process.env.TAM || 36000) * 3, .16 / s, []);
  console.log('sau giảm', r.length / 3, Date.now() - t0, 'ms');
  return { p, A, r, d3 };
}
// tối khe cho một điểm trên mặt đất: đi ra theo hướng mặt, gần thì khe nhỏ, xa thì chân núi
export const toiKhe = (x, y, z, n, them) => { let o = 0, w = 0; for (const [h, k] of [[.25, 1], [.6, .9], [1.3, .7], [2.8, .5]]) { const q = [x + n[0] * h * .8, y + n[1] * h * .8 + h * .3, z + n[2] * h * .8]; let d = d3(...q); if (them) d = min(d, them(...q)); o += kep((h * .8 - d) / (h * .8), 0, 1) * k; w += k; } return kep(1 - o / w * 1.15, .18, 1); };
export { HH, NX, NZ, X0, Z0, O, W, H, DP };
