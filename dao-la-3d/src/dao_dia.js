// ===== Đảo Lá: thế đất, sông hồ, đường đi (dùng chung cho lúc nướng và lúc chơi) =====
// Lúc nướng (models/dao.mjs) đọc file này để nặn đất, lúc chơi bando3d.js đọc đúng các hàm ấy để thú đứng đúng mặt đất.
const DAO_W = 2.45;
const DAO_H = 2.55;
const daoWX = x => x * DAO_W;
const daoWZ = z => z * DAO_W;

// Đảo lớn (bản 2/1/2027): đất rộng hơn đảo cũ chừng mười mấy lần. Phần đang chơi nằm giữa phía nam, phần còn lại là đất cho các bản đồ sau, phủ mây.
// Tên ải nào thì thế đất phải ra đúng cái tên ấy; x, z: chỗ đứng của ải, cua: điểm đón đường (độ lệch), r: bán kính mây tan khi ải mở
const DAO_AI = [
  // Vùng 0: Bãi Sương, bờ tây: bờ đê cỏ sát biển, ruộng nẻ, cổng gạch đầu làng, ao giữa làng
  { i: 0, a: 0, x: -9.5, z: 10.0,  loai: 'co',    ten: 'BỜ CỎ',     cua: [0.2, -0.4],  bien: 0, r: 4.6 },
  { i: 1, a: 0, x: -6.0, z: 4.8,   loai: 'ruong', ten: 'RUỘNG CẠN', cua: [0.0, 1.25],  bien: 0, r: 4.2 },
  { i: 2, a: 0, x: -1.8, z: 7.6,   loai: 'cong',  ten: 'CỔNG GẠCH', cua: [0.0, 0.9],   bien: 2, r: 4.0, cd: ['TAM QUAN RẠNG RỠ', 'MỞ LỐI VÀO LÀNG'] },
  { i: 3, a: 0, x: 1.1,  z: 3.0,   loai: 'ao',    ten: 'AO LÀNG',   cua: [-0.1, 1.75], bien: 1, r: 4.0, boss: 1 },
  // Vùng 1: Vịnh Nồm, phía đông nam: bãi lầy cửa sông, đầm sen, sân đình, cầu qua eo biển lộng gió
  { i: 4, a: 1, x: 5.5,  z: 8.5,   loai: 'lay',   ten: 'BÃI LẦY',   cua: [0.0, -1.15], bien: 0, r: 4.2 },
  { i: 5, a: 1, x: 8.5,  z: 3.4,   loai: 'sen',   ten: 'ĐẦM SEN',   cua: [0.1, 2.35],  bien: 1, r: 4.2 },
  { i: 6, a: 1, x: 13.5, z: 5.2,   loai: 'dinh',  ten: 'SÂN ĐÌNH',  cua: [0.0, 1.75],  bien: 2, r: 4.4, cd: ['ĐÌNH LÀNG HỘI MỞ', 'CHỢ QUÊ ĐÔNG VUI'] },
  { i: 7, a: 1, x: 18.65, z: 8.5,  loai: 'cau',   ten: 'CẦU GIÓ',   cua: [-1.5, 0.0],  bien: 1, r: 4.4, boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan, phía bắc: chân vách đá có dê, rừng cháy trên thềm núi, đường sống núi nổi trên mây, chóp cao nhất đảo
  { i: 8, a: 2, x: 13.5, z: -1.7,  loai: 'vach',  ten: 'VÁCH DÊ',   cua: [0.0, 1.0],   bien: 0, r: 4.4 },
  { i: 9, a: 2, x: 7.5,  z: -5.0,  loai: 'than',  ten: 'RỪNG THAN', cua: [0.2, 1.4],   bien: 0, r: 4.2 },
  { i: 10,a: 2, x: 1.0,  z: -7.5,  loai: 'may',   ten: 'ĐƯỜNG MÂY', cua: [0.0, 0.0],   bien: 1, r: 4.6 },
  { i: 11,a: 2, x: 5.5,  z: -12.5, loai: 'sam',   ten: 'ĐỈNH SẤM',  cua: [-0.4, 0.6],  bien: 2, r: 5.4, cd: ['ĐỀN THƯỢNG UY NGHI', 'SẤM DẬY TRỜI NAM'], boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -6.5, z: -2.5, a: 0, ten: 'CÂY ĐA',   cua: [0.2, 1.5], r: 4.6 },
  bat: { id: 'bat', x: -0.4, z: 9.9,  a: 0, ten: 'TRỐN TÌM', cua: [-0.1, -0.1], r: 3.4 },
};
const DAO_VUNG = [
  { x: -4.2, z: 6.2,  dist: 22 },
  { x: 11.6, z: 5.6,  dist: 24 },
  { x: 7.0,  z: -7.0, dist: 25 },
];
const DAO_BAI = [
  { x0: -10.5, x1: 2.6, z0: 1.0,   z1: 9.8 },
  { x0: 4.0,   x1: 16.4, z0: 2.0,  z1: 9.0 },
  { x0: 0.5,   x1: 15.5, z0: -8.5, z1: -0.4 },
];
// giới hạn kéo và phóng của máy quay (đơn vị đảo)
const DAO_KHUNG = { x0: -12, x1: 21.5, z0: -14.5, z1: 11, gan: 10.2, xa: 92 };
// khung thế giới của cả đảo lớn và của phần đang chơi, ô chia lưới
const DAO_TO = { x0: -102, z0: -98, w: 204, d: 144 }, DAO_CHOI = { x0: -36, z0: -44, w: 98, d: 80 };
const DAO_O = 18, DAO_OX = 12, daoO = (X, Z) => Math.floor((X - DAO_TO.x0) / DAO_O) + Math.floor((Z - DAO_TO.z0) / DAO_O) * DAO_OX;

// Sông Làng: từ chân thác dưới sống núi chảy về nam, đổ ra biển bên rìa bãi lầy
const DAO_SONG = { z0: -4.5, z1: 11.6 };
function daoSuoiX(z) { return 3.6 + Math.sin(z * 0.42 + 0.4) * 0.9; }
function daoSuoiR(z) { return 0.5 + Math.max(0, z + 4.5) * 0.024 + Math.max(0, z - 6.4) * 0.17; }

// Hai hồ nước: bờ uốn nhiều múi, dùng chung cho đất, mặt nước và thú bơi
function daoHoAoR(a) { return 1.0 - 0.14 * Math.cos(2 * a - 0.6) + 0.13 * Math.sin(3 * a - 0.4) + 0.06 * Math.cos(4 * a + 0.8); }
function daoHoSenR(a) { return 1.0 + 0.12 * Math.cos(2 * a + 0.65) + 0.1 * Math.sin(3 * a + 0.5) - 0.06 * Math.cos(5 * a - 0.5); }
const DAO_HO = { ao: { x: 1.1, z: 3.0, rx: 1.62, rz: 1.38, rf: daoHoAoR }, sen: { x: 8.3, z: 3.4, rx: 2.35, rz: 1.95, rf: daoHoSenR } };
const daoHoD = (h, x, z) => { const dx = (x - h.x) / h.rx, dz = (z - h.z) / h.rz; return Math.hypot(dx, dz) / h.rf(Math.atan2(dz, dx)); };
const daoHoAoD = (x, z) => daoHoD(DAO_HO.ao, x, z), daoHoSenD = (x, z) => daoHoD(DAO_HO.sen, x, z);

// nhiễu êm hai chiều, -1..1
const daoBam = (x, z) => { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function daoNhieu(x, z) {
  const X = Math.floor(x), Z = Math.floor(z), a = x - X, b = z - Z, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return ((daoBam(X, Z) * (1 - u) + daoBam(X + 1, Z) * u) * (1 - v) + (daoBam(X, Z + 1) * (1 - u) + daoBam(X + 1, Z + 1) * u) * v) * 2 - 1;
}
const daoKep = (v, a, b) => v < a ? a : v > b ? b : v;
const daoEm = (a, b, v) => { v = daoKep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

// ---- thế đất ----
// bờ biển: gộp mềm nhiều thùy. Âm là trong đất, đơn vị đảo.
const DAO_THUY = [[-7, 4, 8, 8.2], [2, 2, 11, 8.5], [13, 0, 9, 8.2], [4, -10, 14, 9], [-10, 8.2, 3.6, 3], [5.2, 8, 3.4, 2.7], [13.5, 4.5, 5, 4], [16.0, 7.9, 1.75, 1.7], [21.4, 8.6, 1.95, 1.75], [-0.4, 9.4, 2.2, 1.9],
  [-21, -3, 15, 14], [-29, -11, 10, 12.5], [-18, 9, 8.5, 4.2], [-9, -24, 20, 13], [15, -26, 18, 11], [28, -12, 10, 14], [30, 2, 6, 7], [-32, 10, 3.6, 2.8], [34.5, 12, 2.6, 2.2]];
const DAO_VINH = [[11.2, 10.9, 4.0, 3.2], [-4.2, 12.4, 2.6, 2.2], [22.5, 2.2, 2.6, 3.2]];
const daoBau = (x, z, [cx, cz, rx, rz]) => { const a = (x - cx) / rx, b = (z - cz) / rz, k = Math.hypot(a, b); return (k - 1) * Math.min(rx, rz); };
function daoBo(x, z) {
  let d = 99; for (const e of DAO_THUY) { const q = daoBau(x, z, e); if (q > d + 2) continue; const k = 1.3, t = Math.max(k - Math.abs(d - q), 0) / k; d = Math.min(d, q) - t * t * k * 0.25; }
  for (const e of DAO_VINH) { const q = -daoBau(x, z, e), k = 0.8, t = Math.max(k - Math.abs(d - q), 0) / k; d = Math.max(d, q) + t * t * k * 0.25; }
  // eo biển dưới Cầu Gió: lạch nước chảy giữa mũi đất và hòn ngoài, rộng chừng hai đơn vị
  { const q = 1.0 + 0.12 * Math.sin(z * 1.7) - Math.abs(x - 18.65 - Math.sin(z * 0.5) * 0.15); if (z > 4) d = Math.max(d, q - 1.6 * (1 - daoEm(4, 6.6, z))); }
  return d + daoNhieu(x * 0.42 + 3, z * 0.42 + 9) * 0.5 * daoEm(0, 3, Math.hypot(x - 18.6, z - 8.5)) + daoNhieu(x * 1.3, z * 1.3) * 0.14;
}
const daoMax = (a, b, k) => { const t = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + t * t * k * 0.25; };
// sống núi: đường mòn chạy trên đỉnh, hai sườn dốc xuống biển mây, dẫn tới chóp cao nhất (cao tính theo thế giới)
const DAO_SONGNUI = [[6.3, -5.9, 7.0], [4.2, -6.6, 9.6], [2.4, -7.2, 12.2], [1.0, -7.5, 13], [-0.5, -8.9, 15], [1.1, -10.9, 17.5], [3.3, -12.1, 21], [5.5, -12.5, 25.6]];
function daoSongNui(x, z) { let m = -99; for (let i = 0; i < DAO_SONGNUI.length - 1; i++) { const A = DAO_SONGNUI[i], B = DAO_SONGNUI[i + 1], ux = B[0] - A[0], uz = B[1] - A[1], t = daoKep(((x - A[0]) * ux + (z - A[1]) * uz) / (ux * ux + uz * uz), 0, 1), d = Math.hypot(x - A[0] - ux * t, z - A[1] - uz * t), h = A[2] + (B[2] - A[2]) * t - (Math.sqrt(d * d + 0.09) - 0.3) * (3.1 + 1.1 * daoEm(16, 24, A[2] + (B[2] - A[2]) * t)); if (h > m) m = h; } return m; }
function daoCaoW(x, z) {
  const d = daoBo(x, z); if (d > 0) return -0.1 - 2.35 * (1 - Math.exp(-d * 0.62)) + 0.12 * daoNhieu(x * 1.7, z * 1.7) * Math.min(1, d);
  const go = (cx, cz, rx, rz, p) => { const a = (x - cx) / rx, b = (z - cz) / rz; return 1 / (1 + Math.pow(a * a + b * b, p)); }, n1 = daoNhieu(x * 0.5 + 3, z * 0.5), n2 = daoNhieu(x * 1.4, z * 1.4 + 7);
  let h = 1.35 * (1 - Math.exp(d * 1.5)) + 0.5 * daoEm(0.8, 4, -d) + (n1 * 0.28 + n2 * 0.1) * daoEm(0.2, 1.6, -d);
  // gò đất: bờ đê cỏ ở mép tây nam, gò Cây Đa, nền làng, nền đình, hai mũi đất giữ đầu cầu
  h += go(-9.3, 9.7, 2.7, 1.1, 2.2) * 1.1 + go(-6.5, -2.5, 2.9, 2.5, 2.2) * 2.9 + go(-1.8, 7.3, 2.4, 1.6, 2) * 0.35 + go(13.5, 4.9, 3.1, 2.4, 2.6) * 0.75 + go(16.2, 8.0, 1.3, 1.1, 2.4) * 0.5 + go(21.4, 8.6, 1.3, 1.1, 2.4) * 0.6;
  // đất ngoài: đồi thấp để lượn, núi dựng bằng mô hình riêng
  const ngoai = daoEm(0.5, 5, Math.max(-14 - x, x - 24, -17 - z)); h += ngoai * (1.8 + 2.6 * daoNhieu(x * 0.22, z * 0.22 + 5)) * daoEm(0.5, 4, -d);
  // ruộng nẻ: mặt phẳng, bậc nhẹ
  { const w = go(-6.25, 4.35, 2.7, 1.95, 4); h += (1.95 + 0.12 * Math.round((x + 6.2) * 0.45) - h) * w; }
  // núi: méo miệng vách bằng nhiễu để có khe, có mũi
  if (z < 1.6) {
    const wx = x + daoNhieu(x * 0.9 + 11, z * 0.9) * 0.34 + daoNhieu(x * 2.6, z * 2.6 + 5) * 0.1, wz = z + daoNhieu(x * 0.9, z * 0.9 + 23) * 0.34 + daoNhieu(x * 2.6 + 9, z * 2.6) * 0.1;
    h = daoMax(h, daoSongNui(wx, wz), 1.6);
    // thềm Rừng Than, bậc thềm dẫn lên từ chân Vách Dê
    { const a = (wx - 7.6) / 2.9, b = (wz + 5.4) / 2.2, k = 1 / (1 + Math.pow(a * a + b * b, 3)); h = daoMax(h, 5.5 * k + h * (1 - k) * 0.6, 0.6); }
    // Vách Dê: mặt nam dựng đứng, có gờ hẹp cho dê đứng, lưng thoải về bắc
    { const a = (wx - 13.5) / 2.75, mat = -2.95 + Math.sin(x * 1.3) * 0.16, kx = 1 / (1 + Math.pow(a * a, 5)), v = mat - wz; let c = v > 0 ? 9.6 * daoEm(0, 0.34, v) * (1 - daoEm(3.0, 6.0, v)) : 0; if (v > 0 && v < 1.05) { const g1 = 0.1 + 0.28 * daoEm(-0.3, 0.55, Math.sin(x * 3.1 + 0.6)), g2 = 0.1 + 0.28 * daoEm(-0.3, 0.55, Math.sin(x * 2.7 + 3.4)), v2 = 0.08 + g1, v3 = v2 + 0.08 + g2; c = 9.6 * (daoEm(0, 0.08, v) * 0.34 + daoEm(v2, v2 + 0.08, v) * 0.33 + daoEm(v3, v3 + 0.1, v) * 0.33); } h = daoMax(h, c * kx, 0.5); }
  }
  // bãi lầy cửa sông: bùn phẳng sát mặt biển, chỗ trũng đọng nước
  { const w = go(5.6, 8.75, 2.35, 1.75, 3); h += (0.16 + n2 * 0.1 + daoNhieu(x * 2.3 + 40, z * 2.3) * 0.13 - h) * w; }
  const dA = daoHoAoD(x, z); if (dA < 1.5) { h += (1.75 - h) * daoEm(1.5, 1.15, dA); if (dA < 1.12) h -= Math.pow(Math.max(0, 1 - dA * dA / 1.2544), 1.1) * 1.15; }
  const dS = daoHoSenD(x, z); if (dS < 1.45) { h += (1.5 - h) * daoEm(1.45, 1.12, dS); if (dS < 1.1) h -= Math.pow(Math.max(0, 1 - dS * dS / 1.21), 1.1) * 1.05; }
  if (z > DAO_SONG.z0 - 0.3 && z < 12) { const r = daoSuoiR(z), ds = Math.abs(x - daoSuoiX(z)), t0 = daoEm(DAO_SONG.z0 - 0.2, DAO_SONG.z0 + 0.5, z); if (ds < r * 1.25) { const t = 1 - ds / (r * 1.25); h -= t * t * (3 - 2 * t) * (0.85 + 0.35 * daoEm(4, 9, z)) * t0; } }
  return h;
}
function daoCaoGoc(x, z) { return daoCaoW(x, z) / DAO_H; }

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
  if (daoHoAoD(x, z) < 1.0) return { nuoc: true, loai: 'ao', h };
  if (daoHoSenD(x, z) < 1.0) return { nuoc: true, loai: 'sen', h };
  if (z > DAO_SONG.z0 + 0.2 && z < 10.4 && Math.abs(x - daoSuoiX(z)) < daoSuoiR(z) * 0.92) return { nuoc: true, loai: 'song', h };
  if (h <= 0.03) return { nuoc: true, loai: 'bien', h };
  return { nuoc: false, loai: 'dat', h };
}

function datLienAnToan(wx, wz, rW = 0.4, minH = 0.1) {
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
  const c = i => { const m = DAO_AI[i]; return [m.x + m.cua[0], m.z + m.cua[1]]; }, k = d => [DAO_DAC[d].x + DAO_DAC[d].cua[0], DAO_DAC[d].z + DAO_DAC[d].cua[1]];
  return [
    ['dat', [[-9.55, 10.0], c(0), [-8.7, 8.0], [-7.3, 6.7], c(1)]],
    ['dat', [c(1), [-4.6, 6.9], [-3.2, 8.55], c(2), [-1.8, 7.6], [-1.75, 6.4], [-0.6, 5.35], c(3)]],
    ['dat', [c(3), [2.5, 5.15], [3.4, 5.35], [4.7, 5.6], [5.6, 5.95], [5.5, 6.7], c(4)]],
    ['dat', [[5.6, 5.95], [7.1, 6.15], c(5)]],
    ['dat', [c(5), [10.7, 6.1], [12.1, 6.75], c(6)]],
    ['dat', [c(6), [14.9, 7.25], [16.0, 8.15], [17.15, 8.5]]],
    ['dat', [[20.15, 8.5], [21.3, 8.7]]],
    ['da', [[14.9, 7.25], [16.7, 5.4], [16.9, 2.6], [15.3, 0.1], c(8)]],
    ['da', [c(8), [11.6, -1.2], [9.7, -2.2], c(9)]],
    ['da', [c(9), [7.0, -4.05], [6.15, -4.35], [5.7, -5.2], [5.15, -6.1], [4.2, -6.6], [2.4, -7.2], c(10)]],
    ['da', [c(10), [-0.5, -8.9], [1.1, -10.9], [3.3, -12.1], c(11)]],
    ['dat', [[-4.6, 6.9], [-3.5, 4.9], [-3.6, 2.4], [-5.2, 0.2], k('da')]],
    ['dat', [c(2), [-1.1, 9.2], k('bat')]],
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
