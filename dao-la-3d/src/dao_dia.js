// ===== Đảo Lá: thế đất, sông hồ, đường đi (dùng chung cho lúc nướng và lúc chơi) =====
// Lúc nướng (models/dao.mjs) đọc file này để nặn đất, lúc chơi bando3d.js đọc đúng các hàm ấy để thú đứng đúng mặt đất.
const DAO_W = 2.45;
const DAO_H = 2.55;
const daoWX = x => x * DAO_W;
const daoWZ = z => z * DAO_W;

// Quy hoạch 12 cửa ải theo đúng đặc trưng địa hình từng vùng; cua: điểm đón đường ngay bậc thềm/đầu cầu công trình
const DAO_AI = [
  // Vùng 0: Bãi Sương (bán đảo đồng bằng tây nam — thoáng rộng, đồng cỏ & ruộng lúa chín vàng)
  { i: 0, a: 0, x: -8.1, z: 4.5,  loai: 'co',    ten: 'BỜ CỎ',     cua: [0.36, -0.18], bien: 0 },
  { i: 1, a: 0, x: -6.0, z: 1.9,  loai: 'ruong', ten: 'RUỘNG CẠN', cua: [0.0,  0.58],  bien: 0 },
  { i: 2, a: 0, x: -3.7, z: 4.6,  loai: 'cong',  ten: 'CỔNG GẠCH', cua: [0.0,  0.72],  bien: 2, cd: ['TAM QUAN RẠNG RỠ', 'MỞ LỐI VÀO LÀNG'] },
  { i: 3, a: 0, x: -2.0, z: 1.1,  loai: 'ao',    ten: 'AO LÀNG',   cua: [0.0,  1.34],  bien: 1, boss: 1 },
  // Vùng 1: Vịnh Nồm (bờ vịnh đông nam — bến nước, đầm sen, sân đình gạch Bát Tràng & chợ quê, mũi cầu ngói)
  { i: 4, a: 1, x: 1.4,  z: 4.6,  loai: 'lay',   ten: 'BÃI LẦY',   cua: [0.46, -0.46], bien: 0 },
  { i: 5, a: 1, x: 3.4,  z: 1.6,  loai: 'sen',   ten: 'ĐẦM SEN',   cua: [0.0,  1.16],  bien: 1 },
  { i: 6, a: 1, x: 5.9,  z: 4.1,  loai: 'dinh',  ten: 'SÂN ĐÌNH',  cua: [0.0,  0.72],  bien: 2, cd: ['ĐÌNH LÀNG HỘI MỞ', 'CHỢ QUÊ ĐÔNG VUI'] },
  { i: 7, a: 1, x: 8.1,  z: 0.4,  loai: 'cau',   ten: 'CẦU GIÓ',   cua: [-0.72, 0.0],  bien: 1, boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan (cánh cung núi đá phía bắc ôm lưng đảo — sơn môn, miếu rèn, chùa mây, đền thượng)
  { i: 8, a: 2, x: 5.0,  z: -2.4, loai: 'vach',  ten: 'VÁCH DÊ',   cua: [0.0,  0.82],  bien: 0 },
  { i: 9, a: 2, x: 1.8,  z: -3.5, loai: 'than',  ten: 'RỪNG THAN', cua: [0.0,  0.56],  bien: 0 },
  { i: 10,a: 2, x: -2.5, z: -4.6, loai: 'may',   ten: 'ĐƯỜNG MÂY', cua: [0.0,  0.68],  bien: 1 },
  { i: 11,a: 2, x: 1.4,  z: -6.3, loai: 'sam',   ten: 'ĐỈNH SẤM',  cua: [0.0,  0.82],  bien: 2, cd: ['ĐỀN THƯỢNG UY NGHI', 'SẤM DẬY TRỜI NAM'], boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -6.5, z: -2.1, a: 0, ten: 'CÂY ĐA',   cua: [0.14, 0.82] },
  bat: { id: 'bat', x: -0.9, z: 5.3,  a: 0, ten: 'TRỐN TÌM', cua: [-0.12, 0.02] },
};
const DAO_VUNG = [
  { x: -5.1, z: 2.8,  dist: 16.5 },
  { x: 4.5,  z: 2.9,  dist: 16.5 },
  { x: 1.2,  z: -4.2, dist: 16.5 },
];
const DAO_BAI = [
  { x0: -8.6, x1: -2.5, z0: 0.4,  z1: 5.2 },
  { x0: 1.5,  x1: 7.4,  z0: 0.5,  z1: 5.0 },
  { x0: -3.6, x1: 5.5,  z0: -6.0, z1: -1.8 },
];

// Dòng Sông Làng uốn lượn tự nhiên từ khe thác núi bắc đổ ra cửa vịnh phía nam
function daoSuoiX(z) {
  return -0.05 + Math.sin(z * 0.52 + 0.4) * 0.58 + Math.cos(z * 0.24) * 0.14;
}
function daoKenhX(z) {
  return 8.05 + Math.sin(z * 0.85) * 0.22;
}

// Hình dáng tự nhiên uốn lượn đa thùy của 2 hồ nước lớn (Ao Làng & Đầm Sen — đồng nhất từ địa hình, shader, mặt nước tới thú bơi!)
function daoHoAoR(a) {
  return 1.0 - 0.14 * Math.cos(2 * a - 0.6) + 0.13 * Math.sin(3 * a - 0.4) + 0.06 * Math.cos(4 * a + 0.8);
}
function daoHoAoD(x, z) {
  const dx = (x + 2.30) / 1.68, dz = (z - 1.00) / 1.44;
  return Math.hypot(dx, dz) / daoHoAoR(Math.atan2(dz, dx));
}
function daoHoSenR(a) {
  return 1.0 + 0.14 * Math.cos(2 * a + 0.65) + 0.12 * Math.sin(3 * a + 0.5) - 0.06 * Math.cos(4 * a - 0.5);
}
function daoHoSenD(x, z) {
  const dx = (x - 3.30) / 1.76, dz = (z - 1.48) / 1.48;
  return Math.hypot(dx, dz) / daoHoSenR(Math.atan2(dz, dx));
}


// nhiễu êm hai chiều, -1..1
const daoBam = (x, z) => { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function daoNhieu(x, z) {
  const X = Math.floor(x), Z = Math.floor(z), a = x - X, b = z - Z, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return ((daoBam(X, Z) * (1 - u) + daoBam(X + 1, Z) * u) * (1 - v) + (daoBam(X, Z + 1) * (1 - u) + daoBam(X + 1, Z + 1) * u) * v) * 2 - 1;
}
const daoKep = (v, a, b) => v < a ? a : v > b ? b : v;
const daoEm = (a, b, v) => { v = daoKep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

// Thế đất gốc (chưa san nền đường). Đồng bằng thấp ven biển, gò làng, rồi khối núi đá vôi dựng đứng ở phía bắc.
function daoCaoGoc(x, z) {
  const g = (cx, cz, rx, rz) => { const dx = (x - cx) / rx, dz = (z - cz) / rz; return Math.exp(-(dx * dx + dz * dz)); };
  let m =
    g(-6.3, 3.3,  4.4, 3.7) * 1.18 + g(-3.4, 3.1,  3.7, 3.6) * 1.05 + g(-6.5, -2.1, 3.1, 2.7) * 1.15 + g(-1.0, 5.2,  2.15, 1.92) * 0.8 +
    g(4.6,  3.1,  4.55, 3.55) * 1.19 + g(1.6,  4.2,  2.4, 2.2) * 0.88 + g(8.2,  0.4,  2.75, 2.15) * 0.98 + g(0.6,  0.7,  4.4, 3.2) * 0.86 +
    g(1.1,  -4.8, 6.4, 3.6) * 1.38 + g(-2.8, -4.6, 3.3, 2.8) * 1.06 + g(5.0,  -2.6, 3.2, 2.7) * 1.04;
  m -= g(2.9,  7.2,  2.3, 1.7) * 0.72 + g(8.9,  3.5,  1.8, 1.9) * 0.65 + g(-9.8, 0.2,  2.2, 2.0) * 0.68 + g(-4.7, 7.3,  2.2, 1.5) * 0.56 + g(8.2,  -2.4, 1.9, 1.6) * 0.52;
  m += daoNhieu(x * 0.7 + 3, z * 0.7) * 0.06 + daoNhieu(x * 1.9, z * 1.9 + 7) * 0.025;
  if (m < 0.34) return -0.95 + (Math.max(0, m) / 0.34) * 0.9;
  let h = (m - 0.34) * 0.36;
  h -= g(-8.1, 4.5, 1.75, 1.65) * 0.10 + g(1.4,  4.6, 1.65, 1.55) * 0.32 + g(-0.9, 5.3, 1.55, 1.45) * 0.28;

  // gò làng: chân thoải, mặt phẳng để dựng nhà
  const go = (cx, cz, rx, rz, pw) => { const dx = (x - cx) / rx, dz = (z - cz) / rz; return 1 / (1 + Math.pow(dx * dx + dz * dz, pw)); };
  h += go(-6.0, 1.9, 1.95, 1.65, 2.2) * 0.84 + go(-3.7, 4.6, 1.5, 1.4, 2.4) * 0.42 + go(5.9, 4.1, 2.2, 1.8, 2.6) * 0.72 + go(8.1, 0.4, 1.65, 1.35, 2.6) * 0.66 + go(-6.5, -2.1, 2.15, 1.85, 2.6) * 1.55;

  // khối núi đá vôi: méo miệng vách bằng nhiễu để vách có khe, có mũi, không tròn đều
  if (z < 0.6) {
    const wx = x + daoNhieu(x * 1.5 + 11, z * 1.5) * 0.24 + daoNhieu(x * 4.1, z * 4.1 + 5) * 0.09, wz = z + daoNhieu(x * 1.5, z * 1.5 + 23) * 0.24 + daoNhieu(x * 4.1 + 9, z * 4.1) * 0.09;
    const vach = (cx, cz, rx, rz, pw) => { const dx = (wx - cx) / rx, dz = (wz - cz) / rz; return 1 / (1 + Math.pow(dx * dx + dz * dz, pw)); };
    const wallN = 1 / (1 + Math.exp((wz + 1.82 + Math.sin(x * 0.38) * 0.30) * 4.4));
    h += wallN * vach(1.2, -4.6, 6.1, 3.7, 3.4) * 1.7;
    h += vach(5.0,  -2.4, 1.62, 1.42, 4) * 1.42 + vach(1.8,  -3.5, 1.78, 1.45, 4) * 1.5 + vach(-2.5, -4.6, 1.85, 1.55, 4) * 2.3 + vach(1.4,  -6.3, 1.9, 1.5, 4.4) * 3.9;
  }
  // ruộng bậc thang ở Ruộng Cạn
  const rw = g(-6.2, 1.9, 2.3, 1.9);
  if (rw > 0.16) { const u = h * 5.2, fl = Math.floor(u), fr = u - fl, bac = (fl + (fr < 0.72 ? fr * 0.06 : 0.0432 + (fr - 0.72) / 0.28 * 0.9568)) / 5.2, w = Math.min(1, (rw - 0.16) / 0.2); h = h * (1 - w) + bac * w; }
  h += daoNhieu(x * 1.1, z * 1.1 + 40) * 0.022;

  const dA = daoHoAoD(x, z); if (dA < 1.15) h = Math.max(0.16, h - Math.pow(Math.max(0, 1 - dA * dA / 1.3225), 1.1) * 0.42);
  const dS = daoHoSenD(x, z); if (dS < 1.15) h = Math.max(0.16, h - Math.pow(Math.max(0, 1 - dS * dS / 1.3225), 1.1) * 0.44);
  if (z > -2.15 && z < 7.0) { const ds = Math.abs(x - daoSuoiX(z)), rong = 0.58 + (z > 4.2 ? (z - 4.2) * 0.22 : 0); if (ds < rong) { const t = 1 - ds / rong; h -= t * t * (3 - 2 * t) * 0.30 * Math.min(1, (z + 2.15) / 0.45); } }
  if (z > -2.3 && z < 3.5) { const dk = Math.abs(x - daoKenhX(z)); if (dk < 0.72) { const t = Math.min(1, (1 - dk / 0.72) * 1.5); h -= t * t * (3 - 2 * t) * 0.95; } }
  return Math.max(-0.95, h);
}

// Lưới cao độ đã san nền (nướng sẵn trong 3d/dao.js). Chưa nạp thì dùng thế đất gốc.
const DAO_LUOI = { nx: 0, nz: 0, x0: 0, z0: 0, o: 1, h: null };
function daoCao(x, z) {
  const L = DAO_LUOI; if (!L.h) return daoCaoGoc(x, z);
  const u = daoKep((x * DAO_W - L.x0) / L.o, 0, L.nx - 1.001), v = daoKep((z * DAO_W - L.z0) / L.o, 0, L.nz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, o = i + j * L.nx, H = L.h;
  return ((H[o] * (1 - a) + H[o + 1] * a) * (1 - b) + (H[o + L.nx] * (1 - a) + H[o + L.nx + 1] * a) * b) / DAO_H;
}

const daoWY = (x, z) => daoCao(x, z) * DAO_H;

// Tính độ dốc thực tế tại toạ độ (x, z) trên đảo (gradient |∇wy| theo đơn vị thế giới)
function daoDoDoc(x, z) {
  const e = 0.14;
  const gx = (daoWY(x + e, z) - daoWY(x - e, z)) / (2 * e * DAO_W);
  const gz = (daoWY(x, z + e) - daoWY(x, z - e)) / (2 * e * DAO_W);
  return Math.hypot(gx, gz);
}

// Nguồn chân lý duy nhất phân định ranh giới ĐẤT - NƯỚC
function daoNuocInfo(x, z) {
  const h = daoCao(x, z);
  if (h <= 0.14) return { nuoc: true, loai: 'bien', h };
  if (daoHoAoD(x, z) < 1.0) return { nuoc: true, loai: 'ao', h };
  if (daoHoSenD(x, z) < 1.0) return { nuoc: true, loai: 'sen', h };
  if (z > -2.02 && z < 6.7) {
    const rong = 0.52 + (z > 4.3 ? (z - 4.3) * 0.2 : 0);
    if (Math.abs(x - daoSuoiX(z)) < rong) return { nuoc: true, loai: 'song', h };
  }
  if (z > -1.9 && z < 3.15) {
    if (Math.abs(x - daoKenhX(z)) < 0.46) return { nuoc: true, loai: 'kenh', h };
  }
  return { nuoc: false, loai: 'dat', h };
}

function datLienAnToan(wx, wz, rW = 0.4, minH = 0.24) {
  const pts = [[0, 0]];
  if (rW > 0.05) {
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI * 0.25;
      pts.push([Math.cos(a) * rW, Math.sin(a) * rW]);
    }
  }
  for (const [dx, dz] of pts) {
    const lx = (wx + dx) / DAO_W, lz = (wz + dz) / DAO_W;
    const inf = daoNuocInfo(lx, lz);
    if (inf.nuoc || inf.h < minH) return false;
  }
  return true;
}


// ---- đường đi ----
// Mỗi tuyến: [kiểu, các điểm]. kiểu 'dat' đường đất làng, 'da' đường đá núi.
const DAO_TUYEN = (() => {
  const c = i => { const m = DAO_AI[i]; return [m.x + m.cua[0], m.z + m.cua[1]]; }, da = [DAO_DAC.da.x + DAO_DAC.da.cua[0], DAO_DAC.da.z + DAO_DAC.da.cua[1]], bat = [DAO_DAC.bat.x + DAO_DAC.bat.cua[0], DAO_DAC.bat.z + DAO_DAC.bat.cua[1]], cx = daoSuoiX(3.1);
  return [
    ['dat', [[-8.06, 4.48], c(0), [-6.88, 3.68], [-6.2, 3.05], c(1)]],
    ['dat', [[-6.2, 3.05], [-5.28, 3.3], [-4.86, 4.52], [-4.32, 5.28], c(2), [-3.7, 4.6], [-3.7, 3.84], [-2.92, 3.04], c(3)]],
    ['dat', [c(3), [-1.22, 2.78], [cx - 0.56, 3.1], [cx + 0.56, 3.1], [1.62, 3.08], [2.32, 2.95], c(5), [4.38, 2.62], [5.48, 2.02], [6.38, 1.08], c(7)]],
    ['dat', [[-5.28, 3.3], [-4.38, 2.35], [-4.55, 0.9], [-5.3, -0.1], da]],
    ['dat', [c(2), [-2.52, 5.32], bat]],
    ['dat', [[1.62, 3.08], [1.94, 3.58], c(4)]],
    ['dat', [[4.38, 2.62], [5.08, 3.18], [5.56, 3.78]]],
    ['dat', [[8.84, 0.40], [9.48, 0.68]]],
    ['da', [[6.38, 1.08], [6.35, 0.1], [5.9, -0.75], c(8)]],
    ['da', [c(8), [3.95, -1.96], [2.85, -2.36], [1.82, -2.50], [0.55, -2.62], [-0.82, -2.98], [-1.85, -3.48], c(10)]],
    ['da', [[1.82, -2.50], c(9)]],
    ['da', [[-1.92, -3.68], [-1.34, -4.58], [-0.36, -5.12], [0.66, -5.36], c(11)]],
  ];
})();
// cong mềm qua các điểm, chia đều theo quãng (đơn vị thế giới)
function daoCong(pts, buoc = 0.3) {
  const P = pts.map(p => [p[0] * DAO_W, p[1] * DAO_W]), o = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], n = Math.max(6, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.08));
    const kc = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1]))), t0 = 0, t1 = i ? kc(p0, p1) : 1e-3, t2 = t1 + kc(p1, p2), t3 = t2 + (i < P.length - 2 ? kc(p2, p3) : 1e-3);
    for (let k = 0; k < n; k++) { const t = t1 + (t2 - t1) * k / n, L = (a, b, ta, tb) => [0, 1].map(j => tb - ta < 1e-6 ? a[j] : a[j] * (tb - t) / (tb - ta) + b[j] * (t - ta) / (tb - ta)); const A1 = i ? L(p0, p1, t0, t1) : p1, A2 = L(p1, p2, t1, t2), A3 = i < P.length - 2 ? L(p2, p3, t2, t3) : p2, B1 = i ? L(A1, A2, t0, t2) : A2, B2 = i < P.length - 2 ? L(A2, A3, t1, t3) : A2; o.push(L(B1, B2, t1, t2)); }
  }
  o.push(P[P.length - 1]); const r = [o[0]]; let d = 0;
  for (let i = 1; i < o.length; i++) { let a = o[i - 1]; const b = o[i]; let l = Math.hypot(b[0] - a[0], b[1] - a[1]); while (d + l >= buoc) { const k = (buoc - d) / l; a = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; r.push(a); l = Math.hypot(b[0] - a[0], b[1] - a[1]); d = 0; } d += l; }
  if (d > buoc * 0.4) r.push(o[o.length - 1]); else r[r.length - 1] = o[o.length - 1]; return r;
}
