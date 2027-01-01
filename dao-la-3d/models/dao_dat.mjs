// ===== Nướng thế đất Đảo Lá: san nền đường, nặn đất và núi đá vôi thành lưới, tô màu, tối khe =====
// Ra luoi/dao_dat.js (12 ô đất), luoi/dao_duong.js (đường đất, bậc gạch, bậc đá, cầu đá), luoi/dao_nuoc.js (sông, ao, đầm, lạch), luoi/dao_so.js (cao độ + số liệu cho lúc chơi).
// Ảnh xem trước khi nặn: bản ghi trong tham-khao-mo-hinh.md (núi Hang Múa, ruộng Mù Cang Chải, ao làng, ngõ làng).
import fs from 'fs';
import { San, MS, hypot, abs, min, max, sin, cos, PI, sqrt, round, atan2, floor, kep, tron01, lan, R, rr, chon, so, pha, chuan, nhieu, datHat } from '../tools/nan_san.mjs';
const Q = new URL('../', import.meta.url).pathname;
export const D = new Function(fs.readFileSync(Q + 'src/dao_dia.js', 'utf8') + ';return {DAO_W,DAO_H,DAO_AI,DAO_DAC,DAO_TUYEN,DAO_LUOI,daoCaoGoc,daoCao,daoCong,daoNhieu,daoSuoiX,daoSuoiR,daoBo,DAO_TO,DAO_CHOI,DAO_HO,DAO_SONG,DAO_O,daoO,daoHoAoD,daoHoSenD,daoHoAoR,daoHoSenR,daoEm}')();
const { DAO_W: W, DAO_H: H, DAO_AI, daoNhieu: N2, daoEm } = D;
export const BIEN = -0.06; // mặt biển
// ---- đường: lấy cao độ, làm êm rồi san nền ----
export const TUYEN = D.DAO_TUYEN.map(([k, p]) => ({ k, p: D.daoCong(p, .25) }));
for (const t of TUYEN) { let h = t.p.map(([x, z]) => max(.12, D.daoCaoGoc(x / W, z / W) * H)); const ao = (x, z) => abs(x / W - D.daoSuoiX(z / W)) < D.daoSuoiR(z / W) * 1.15 && z / W < 11 && z / W > -4.4; t.cau = t.p.map(([x, z]) => ao(x, z)); // chỗ vắt qua sông: lấy cao hai bờ
  for (let i = 0; i < h.length; i++) if (t.cau[i]) { let a = i, b = i; while (a > 0 && t.cau[a]) a--; while (b < h.length - 1 && t.cau[b]) b++; h[i] = lan(h[a], h[b], (i - a) / max(1, b - a)); }
  const dau = h[0], cuoi = h[h.length - 1], n = t.k === 'da' ? 60 : 24; for (let k = 0; k < n; k++) { const g = h.slice(); for (let i = 1; i < h.length - 1; i++) h[i] = (g[i - 1] + g[i] * 2 + g[i + 1]) / 4; h[0] = dau; h[h.length - 1] = cuoi; } t.h = h; }
// chỗ các tuyến gặp nhau phải cùng cao: kéo đầu tuyến về cao độ tuyến khác đi qua đó
for (let v = 0; v < 3; v++) for (const t of TUYEN) for (const e of [0, t.p.length - 1]) { let g = null, gd = .5, gt; for (const u of TUYEN) if (u !== t) u.p.forEach(([x, z], i) => { const d = hypot(x - t.p[e][0], z - t.p[e][1]); if (d < gd) { gd = d; g = i; gt = u; } }); if (g == null) continue; const dh = gt.h[g] - t.h[e]; for (let i = 0; i < t.h.length; i++) { const k = 1 - abs(i - e) / 12; if (k > 0) t.h[i] += dh * k * k * (3 - 2 * k); } }
const DP = []; for (const t of TUYEN) t.p.forEach(([x, z], i) => DP.push([x, z, t.h[i], t.k === 'da' ? 1 : 0, t.cau[i]]));
const oD = new Map(); DP.forEach((p, i) => { const k = floor(p[0] / 2) + ',' + floor(p[1] / 2); if (!oD.has(k)) oD.set(k, []); oD.get(k).push(i); });
export const ganDuong = (x, z, R0 = 2) => { let b = null, bd = R0, tw = 0, th = 0; const a = floor(x / 2), c = floor(z / 2); for (let i = a - 1; i <= a + 1; i++) for (let j = c - 1; j <= c + 1; j++) for (const k of oD.get(i + ',' + j) || []) { const p = DP[k], d = hypot(p[0] - x, p[1] - z); if (d < R0) { const w = 1 / (d * d * d * d + .004); tw += w; th += w * p[2]; if (d < bd) { bd = d; b = p; } } } return b ? { d: bd, h: th / tw, da: b[3], cau: b[4] } : null; };
// sân phẳng trước công trình: [x, z, nửa rộng, nửa sâu, cao (null: lấy đất ở tâm)]
export const SAN_PHANG = [[-9.6, 9.7, 1.9, 1.5, null], [-1.8, 7.5, 2.0, 1.7, null], [13.5, 4.75, 5.6, 4.6, 2.3], [13.5, -1.75, 3.6, 1.9, 2.15], [7.5, -5.1, 3.6, 2.7, 5.5], [1.0, -7.5, 2.1, 1.35, 13], [5.5, -12.5, 2.7, 2.2, 25.2], [-6.5, -2.5, 4.4, 3.8, null], [16.95, 8.5, 1.1, 1.4, 1.15], [20.35, 8.5, 1.1, 1.4, 1.15]].map(q => q[4] == null ? [...q.slice(0, 4), D.daoCaoGoc(q[0], q[1]) * H] : q);
const nenSan = (x, z) => { let r = null; for (const [cx, cz, a, b, h] of SAN_PHANG) { const u = (x - cx * W) / a, v = (z - cz * W) / b; if (abs(u) > 3 || abs(v) > 3) continue; const q = Math.pow(u * u * u * u + v * v * v * v, .25) * (1 + .1 * N2(x * .7 + cx, z * .7)), dd = (q - 1) * min(a, b); if (dd < 1.4) { const w = 1 - daoEm(-.1, 1.4, dd); if (!r || w > r[0]) r = [w, h]; } } return r; };
const caoGoc = (x, z) => { let h = D.daoCaoGoc(x / W, z / W) * H; const s = nenSan(x, z); if (s) h = lan(h, s[1], s[0]); const g = ganDuong(x, z); if (g && !g.cau) { const r = g.da ? .75 : .7, w = 1 - daoEm(r, 1.75, g.d); h = lan(h, g.h - .03, w * (s ? 1 - s[0] * .6 : 1)); } return h; };
// lưới cao độ: phần đang chơi 0.25 một ô; đất ngoài tính thẳng
const C0 = D.DAO_CHOI, T0 = D.DAO_TO, X0 = C0.x0, Z0 = C0.z0, O = .25, NX = round(C0.w / O) + 1, NZ = round(C0.d / O) + 1, HH = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) HH[i + j * NX] = caoGoc(X0 + i * O, Z0 + j * O);
export const cao = (x, z) => { const u = (x - X0) / O, v = (z - Z0) / O; if (u < 0 || v < 0 || u >= NX - 1 || v >= NZ - 1) return caoGoc(x, z); const i = u | 0, j = v | 0, a = u - i, b = v - j, o = i + j * NX; return (HH[o] * (1 - a) + HH[o + 1] * a) * (1 - b) + (HH[o + NX] * (1 - a) + HH[o + NX + 1] * a) * b; };
export const doc = (x, z) => hypot(cao(x + .3, z) - cao(x - .3, z), cao(x, z + .3) - cao(x, z - .3)) / .6;
// ---- mặt nước ----
const thapBo = z => { const c = D.daoSuoiX(z / W), r = D.daoSuoiR(z / W) * 1.28; return min(cao((c - r) * W, z), cao((c + r) * W, z), cao((c - r) * W, z + .5), cao((c + r) * W, z + .5)); };
export const SONG = []; { const z0 = (D.DAO_SONG.z0 + .1) * W, z1 = D.DAO_SONG.z1 * W; let y = 9; for (let z = z0; z <= z1; z += .3) { y = min(y, thapBo(z) - .2); y = max(y, BIEN + .012); SONG.push([z, y]); } for (let k = 0; k < 14; k++) for (let i = 1; i < SONG.length - 1; i++) SONG[i][1] = (SONG[i - 1][1] + SONG[i][1] * 2 + SONG[i + 1][1]) / 4; }
export const songY = z => { const i = kep((z - SONG[0][0]) / .3, 0, SONG.length - 1.001), a = floor(i); return lan(SONG[a][1], SONG[a + 1][1], i - a); };
const vienHo = h => { let m = 9; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * PI, r = h.rf(a) * 1.06; m = min(m, cao((h.x + cos(a) * h.rx * r) * W, (h.z + sin(a) * h.rz * r) * W)); } return m; };
export const Y_AO = round((vienHo(D.DAO_HO.ao) - .12) * 100) / 100, Y_SEN = round((vienHo(D.DAO_HO.sen) - .12) * 100) / 100;

// ---- núi đá vôi đứng riêng: [x, z, bán kính, cao, nghiêng] (toạ độ đảo) ----
export const NUI = [[-5.2, -8, 3.2, 13, .1], [-8.5, -6.5, 2.4, 10, -.1], [-3.5, -11.5, 3.2, 15, .05], [10.5, -9.5, 3.3, 14, .1], [13.8, -9.2, 2.8, 12, -.05], [17.3, -6.4, 2.6, 11, .1], [9.4, -13.9, 3.1, 16, 0], [1, -15.3, 3.4, 15, .1], [-11.8, -1.5, 2, 7, .05], [18.8, -1.4, 2, 7.5, 0],
  [-13.4, 12.6, 1.3, 4, .1], [23.3, 5.0, 1.7, 6.2, -.1], [8.7, 12.6, 1.1, 3.4, .05], [15.5, 12.6, 1.3, 4.2, .1], [-12.6, -8.6, 2.8, 11, 0], [21.5, -9, 3, 12, .05]];
const thap = (x, y, z, [cx, cz, r, h, ng], i) => { const Y = y / h, px = x - cx * W - ng * y * .3, pz = z - cz * W, a = atan2(pz, px), d = hypot(px, pz); if (d > r * 2.2 + 1 || y > h + 2) return 9; const ca = cos(a) * 1.6, sa = sin(a) * 1.6; let R1 = r * (Y < 0 ? 1.12 : lan(1.12, .8, daoEm(0, .55, Y)) * sqrt(max(0, 1 - Math.pow(max(0, Y - .42) / .58, 2.3)))); R1 *= 1 + .2 * nhieu(ca + i * 7, y * .12, sa) + .1 * nhieu(ca * 2.4 + i * 3, y * .1, sa * 2.4); return (d - R1) * .75; };
export const trongNui = (x, z, y, le = 0) => NUI.some((n, i) => thap(x, y, z, n, i) < le);
const ra = (x, y, z) => { // khe dọc và thớ ngang trên vách
  const a = nhieu(x * .95, y * .17, z * .95), b = nhieu(x * 2.3 + 9, y * .36, z * 2.3), c = nhieu(x * .5, y * 1.25, z * .5 + 31); return (1 - abs(a)) * .42 - .24 + b * .17 + c * .1; };
// sườn cỏ của sống núi: đá ít lồi, chỉ vách Dê và chóp núi mới lộ đá
const co1 = (x, z) => { const a = x / W, b = z / W; return 1 - max(tron01(.95, .55, hypot((a - 13.5) / 4.2, (b + 4.6) / 3.4)), tron01(1.1, .6, hypot(a - 5.5, b + 12.5) / 3.2)); };
const d3 = (x, y, z) => { const h = cao(x, z), e = .35, gx = (cao(x + e, z) - cao(x - e, z)) / (2 * e), gz = (cao(x, z + e) - cao(x, z - e)) / (2 * e), s = hypot(gx, gz); let d = (y - h) / sqrt(1 + s * s); const nui = (1 - co1(x, z) * .72) * tron01(1.1, 2.4, s); if (nui > .01 && abs(d) < 1.2) d -= ra(x, y, z) * nui * 1.15; for (let i = 0; i < NUI.length; i++) { let t = thap(x, y, z, NUI[i], i); if (t < 1.2) { t -= ra(x, y, z) * .9; const k = .7, q = max(k - abs(d - t), 0) / k; d = min(d, t) - q * q * k * .25; } } return d; };

// ---- màu ----
const M = { cat: so('#e3cb98'), catU: so('#bda273'), co: so('#7f9f50'), co2: so('#98ae5c'), co3: so('#5f8c44'), dat: so('#a98258'), bun: so('#7b6350'), bun2: so('#5d4b40'), da: so('#8d8f90'), da2: so('#6d7178'), da3: so('#aba99f'), reu: so('#5e8a47'), reu2: so('#7d9c50'), tro: so('#6b6360'), tro2: so('#4b4341'), ne: so('#8f6f4b'), ne2: so('#7a5c3d'), day: so('#8f9a78'), san: so('#7fb0a0'), coN: so('#8fa653'), coN2: so('#6f9a4b'), vang: so('#b9a85c'), lang: so('#b28a5f') };
const tuoi = (c, k) => c.map(v => kep(v * k, 0, 255));
export const mauDat = (x, y, z, n) => { const lx = x / W, lz = z / W, g = (a, b, r, s) => Math.exp(-(((lx - a) / r) ** 2 + ((lz - b) / s) ** 2)), v1 = N2(x * .22, z * .22), v2 = N2(x * 1.1 + 5, z * 1.1), v3 = nhieu(x * .8, y * .8, z * .8);
  let c = pha(M.co, v1 > 0 ? M.co2 : M.co3, min(1, abs(v1) * 1.5)); c = tuoi(c, 1 + v2 * .07);
  // bờ đê cỏ: cỏ dày, đầu cỏ ngả vàng theo gió biển
  const bc = g(-9.3, 9.6, 3.2, 1.8); if (bc > .25) c = pha(c, pha(M.coN2, M.vang, kep(.45 + v2 * .6, 0, 1)), tron01(.25, .6, bc) * .75);
  // đường làng và sân quanh nhà: đất nện
  const lg = max(g(-1.8, 7.2, 2.3, 1.5), g(1.1, 5.1, 2.4, .8), g(13.5, 7.2, 3.2, .8)); if (lg > .4) c = pha(c, tuoi(M.lang, 1 + v2 * .08), tron01(.4, .95, lg + v2 * .25) * .8);
  if (y < 4) c = pha(c, tuoi(M.dat, .95 + v2 * .1), tron01(.45, .9, 1 - n[1]) * .8); // bờ đất lở
  // ruộng nẻ: đất bạc màu
  { const q = hypot((lx + 6.25) / 2.62, (lz - 4.35) / 1.86), q4 = Math.pow(((lx + 6.25) / 2.6) ** 4 + ((lz - 4.35) / 1.85) ** 4, .25); if (q4 < 1.08) c = pha(c, tuoi(pha(M.ne, M.ne2, kep(.5 + v1 + v2 * .4, 0, 1)), 1 + v2 * .05), tron01(1.06, .96, q4)); }
  const bl = Math.pow(((lx - 5.6) / 2.5) ** 4 + ((lz - 8.8) / 1.95) ** 4, .25), blk = tron01(1.06, .88, bl + v2 * .06); // bãi lầy: bùn nâu xám, chỗ trũng sẫm và bóng nước
  // cát ven biển
  const cat = tron01(.85, .35, y + v2 * .16 + v1 * .12); c = pha(c, tuoi(M.cat, 1 + v2 * .05), cat * (1 - blk)); if (y < .1) c = pha(c, M.catU, tron01(.1, -.05, y) * (1 - blk)); if (y < -.12) c = pha(c, M.san, tron01(-.12, -.6, y) * .7); if (y < -.7) c = pha(c, M.day, tron01(-.7, -1.6, y));
  if (blk > 0 && y > -.5) c = pha(c, tuoi(pha(M.bun, M.bun2, tron01(.24, .05, y + v2 * .05)), 1 + v2 * .08), blk);
  const dA = D.daoHoAoD(lx, lz), dS = D.daoHoSenD(lx, lz); if (min(dA, dS) < 1.06) c = pha(c, M.bun, tron01(1.06, .95, min(dA, dS))); const sx = abs(lx - D.daoSuoiX(lz)) / D.daoSuoiR(lz); if (lz > D.DAO_SONG.z0 && lz < 10.6 && sx < 1.16) c = pha(c, pha(M.catU, M.bun, .4), tron01(1.16, .85, sx) * (1 - blk));
  // núi: chỏm đá vôi xám phủ xanh; sống núi cỏ dốc lẫn đá; Vách Dê lộ đá
  const cot = NUI.some(q => hypot(x - q[0] * W, z - q[1] * W) < q[2] * 1.75) && y > .1, cao1 = tron01(3.0, 5.2, y), dv = g(13.5, -4.2, 3.4, 2.2); let nv = max(cot ? 1 : 0, cao1, dv > .35 && y > 2.6 ? tron01(.35, .6, dv) : 0);
  if (nv > 0) { const r = ra(x, y, z), co2 = cot || dv > .35 ? 0 : 1 - tron01(18, 23, y); let d = pha(M.da, r > .08 ? M.da3 : M.da2, kep(abs(r - .03) * 3.2, 0, 1)); d = tuoi(d, 1 + v3 * .1); const xanh = pha(M.reu, M.reu2, kep(.5 + v3, 0, 1)), px = tron01(lan(.5, .22, co2), lan(.74, .44, co2), n[1] + v3 * .2); let e = pha(d, co2 ? pha(xanh, M.coN, .45) : xanh, px);
    const tr = g(7.5, -5.1, 2.3, 1.7); if (tr > .3) e = pha(e, tuoi(pha(M.tro, M.tro2, kep(.45 + v2, 0, 1)), 1 + v1 * .1), tron01(.3, .6, tr + v2 * .1) * tron01(.3, .7, n[1])); c = pha(c, e, nv); }
  return c; };

export async function nuongDat() {
  const h = +process.env.O || .27, lo = [X0 + .3, -1.6, Z0 + .3], hi = [X0 + C0.w - .3, 28.5, Z0 + C0.d - .3], n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h)), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), t0 = Date.now(), sy = nx, sz = nx * ny;
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) { const x = lo[0] + i * h, z = lo[2] + k * h, hc = cao(x, z); let tp = hc; for (const q of NUI) if (hypot(x - q[0] * W, z - q[1] * W) < q[2] * 2) tp = max(tp, q[3]); for (let j = 0; j < ny; j++) { const y = lo[1] + j * h; F[i + j * sy + k * sz] = y > tp + 1.3 ? 1 : y < hc - 1.6 ? -1 : d3(x, y, z); } }
  console.log('trường', nx, ny, nz, Date.now() - t0, 'ms');
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = [], C = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], CP = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const o = i + j * sy + k * sz; let ms = 0; for (let c = 0; c < 8; c++) if (F[o + C[c]] < 0) ms |= 1 << c; if (ms === 0 || ms === 255) continue; let x = 0, y = 0, z = 0, m = 0; for (const [a, b] of E) { const fa = F[o + C[a]], fb = F[o + C[b]]; if ((fa < 0) === (fb < 0)) continue; const t = fa / (fa - fb), A = CP[a], B = CP[b]; x += A[0] + (B[0] - A[0]) * t; y += A[1] + (B[1] - A[1]) * t; z += A[2] + (B[2] - A[2]) * t; m++; } id[o] = P.length / 3; P.push(lo[0] + (i + x / m) * h, lo[1] + (j + y / m) * h, lo[2] + (k + z / m) * h); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = i + j * sy + k * sz, a = F[o] < 0, them = (u, v, dao) => { const A = id[o], B = id[o - u], C1 = id[o - u - v], Dd = id[o - v]; if (A < 0 || B < 0 || C1 < 0 || Dd < 0) return; if (dao) T.push(A, B, C1, A, C1, Dd); else T.push(A, C1, B, A, Dd, C1); }; if (a !== F[o + 1] < 0) them(sy, sz, a); if (a !== F[o + sy] < 0) them(sz, 1, a); if (a !== F[o + sz] < 0) them(1, sy, a); }
  const m = P.length / 3, p = new Float32Array(P), A = new Float32Array(m * 7), e = h * .5; for (let i = 0; i < m; i++) { let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a, b, c; for (let r = 0; r < 2; r++) { a = d3(x + e, y, z) - d3(x - e, y, z); b = d3(x, y + e, z) - d3(x, y - e, z); c = d3(x, y, z + e) - d3(x, y, z - e); const l = hypot(a, b, c) || 1; a /= l; b /= l; c /= l; if (!r) { const g = kep(d3(x, y, z) / max(.5, l / (2 * e)), -h * .4, h * .4); x -= a * g; y -= b * g; z -= c * g; } } p.set([x, y, z], i * 3); const mau = mauDat(x, y, z, [a, b, c]); A.set([a, b, c, mau[0] / 255, mau[1] / 255, mau[2] / 255, 1], i * 7); }
  console.log('đỉnh', m, 'tam giác', T.length / 3, Date.now() - t0, 'ms');
  // bỏ đáy biển sâu, chia 12 ô rồi giảm lưới cả khối một lần
  let ix = []; for (let i = 0; i < T.length; i += 3) { const y = max(p[T[i] * 3 + 1], p[T[i + 1] * 3 + 1], p[T[i + 2] * 3 + 1]); if (y > -1.5) ix.push(T[i], T[i + 1], T[i + 2]); }
  { const G = new Int32Array(m).map((_, i) => i), tim = a => { while (G[a] !== a) a = G[a] = G[G[a]]; return a; }, dem = new Map(); for (let i = 0; i < ix.length; i += 3) { const a = tim(ix[i]); G[tim(ix[i + 1])] = a; G[tim(ix[i + 2])] = a; } for (let i = 0; i < ix.length; i += 3) { const a = tim(ix[i]); dem.set(a, (dem.get(a) || 0) + 1); } const l = []; for (let i = 0; i < ix.length; i += 3) if (dem.get(tim(ix[i])) > 500) l.push(ix[i], ix[i + 1], ix[i + 2]); console.log('khối rời', [...dem.values()].join(), 'bỏ', (ix.length - l.length) / 3); ix = l; } // mảnh đá lơ lửng thì bỏ
  const s = MS.getScale(p, 3), [r] = MS.simplifyWithAttributes(new Uint32Array(ix), p, 3, A, 7, [.16, .16, .16, .3, .3, .3, 0], null, (+process.env.TAM || 64000) * 3, .2 / s, []);
  console.log('sau giảm', r.length / 3, Date.now() - t0, 'ms');
  return { p, A, r, d3 };
}
// đất ngoài phần đang chơi: lưới thưa, gần như lúc nào cũng nằm dưới mây, chỉ thò bờ biển
export function nuongXa() { const o = 1.5, nx = round(T0.w / o) + 1, nz = round(T0.d / o) + 1, P = [], A = [], T = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = T0.x0 + i * o, z = T0.z0 + j * o, h = caoGoc(x, z), e = .5, n = chuan([-(caoGoc(x + e, z) - caoGoc(x - e, z)) / (2 * e), 1, -(caoGoc(x, z + e) - caoGoc(x, z - e)) / (2 * e)]), m = mauDat(x, h, z, n); P.push(x, h, z); A.push(...n, ...m.map(v => v / 255), 1); }
  const trong = (x, z) => x > X0 + 2.5 && x < X0 + C0.w - 2.5 && z > Z0 + 2.5 && z < Z0 + C0.d - 2.5; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = i + j * nx, q = [a, a + 1, a + nx, a + nx + 1]; if (q.every(k => P[k * 3 + 1] < -1.5) || q.every(k => trong(P[k * 3], P[k * 3 + 2]))) continue; T.push(q[0], q[2], q[1], q[1], q[2], q[3]); }
  const p = new Float32Array(P), B = new Float32Array(A), s = MS.getScale(p, 3), [r] = MS.simplifyWithAttributes(new Uint32Array(T), p, 3, B, 7, [.1, .1, .1, .2, .2, .2, 0], null, 9000 * 3, .5 / s, ['LockBorder']); console.log('đất ngoài', T.length / 3, '->', r.length / 3); return { p, A: B, r }; }
// tối khe cho một điểm trên mặt đất: đi ra theo hướng mặt, gần thì khe nhỏ, xa thì chân núi
export const toiKhe = (x, y, z, n, them) => { let o = 0, w = 0; for (const [h, k] of [[.25, 1], [.6, .9], [1.3, .7], [2.8, .5]]) { const q = [x + n[0] * h * .8, y + n[1] * h * .8 + h * .3, z + n[2] * h * .8]; let d = d3(...q); if (them) d = min(d, them(...q)); o += kep((h * .8 - d) / (h * .8), 0, 1) * k; w += k; } return kep(1 - o / w * 1.15, .18, 1); };
export { HH, NX, NZ, X0, Z0, O, W, H, DP };
