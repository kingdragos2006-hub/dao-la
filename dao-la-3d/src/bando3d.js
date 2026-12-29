// ===== Bản đồ sống 3D (v2.6): Hòn đảo dân gian Việt Nam quy mô mở rộng, dáng đảo tự nhiên & quy hoạch chuẩn không gian =====
// Dáng đảo hữu cơ: Vịnh Nồm cong sâu đón thuyền phía đông nam, bán đảo Bãi Sương tây nam, bãi bồi cửa sông phía nam,
// mũi đất Cầu Gió phía đông và dãy núi đá Đỉnh Sấm Khan hình cánh cung ôm lưng phía bắc ("tọa sơn hướng thủy").
// Tích hợp bộ kiểm định không gian (ranh giới đất - nước nghiêm ngặt, đăng ký bán kính chân đế chống chồng lấn,
// đường dẫn nối sân trước công trình không xuyên nhà, cây cao làm phông nền không chắn mặt tiền, linh thú 3D giãn cách).

const DAO_W = 2.45; // mở rộng mặt bằng đảo (~6.0x diện tích gốc) tạo khoảng thở rộng rãi giữa mọi công trình
const DAO_H = 1.48; // chiều sâu địa hình phân tầng rõ từ vịnh biển, đồng bằng, ruộng bậc thang lên dãy núi bắc
const daoWX = x => x * DAO_W;
const daoWZ = z => z * DAO_W;

// Quy hoạch 12 cửa ải theo đúng đặc trưng địa hình từng phân khu (tên & nội dung giữ nguyên, bien: chỉ đặt hoành phi ở công trình trọng tâm!)
// cua: tọa độ sân trước [dx, dz] theo hệ logic để đường làng nối thẳng vào mặt tiền, KHÔNG BAO GIỜ xuyên thân nhà!
const DAO_AI = [
  // Vùng 0: Bãi Sương (bán đảo đồng bằng tây nam — thoáng rộng, xanh mướt)
  { i: 0, a: 0, x: -8.1, z: 4.5,  loai: 'co',    ten: 'BỜ CỎ',     cua: [0.35, 0.55], bien: 0 },
  { i: 1, a: 0, x: -6.0, z: 1.9,  loai: 'ruong', ten: 'RUỘNG CẠN', cua: [0.15, 0.98], bien: 0 },
  { i: 2, a: 0, x: -3.7, z: 4.6,  loai: 'cong',  ten: 'CỔNG GẠCH', cua: [0.0,  0.88], bien: 2, cd: ['TAM QUAN RẠNG RỠ', 'MỞ LỐI VÀO LÀNG'] },
  { i: 3, a: 0, x: -2.0, z: 1.1,  loai: 'ao',    ten: 'AO LÀNG',   cua: [0.0,  1.28], bien: 1, boss: 1 },
  // Vùng 1: Vịnh Nồm (bờ vịnh đông nam bằng phẳng — bến nước, đầm sen, sân đình & phố chợ quê, mũi cầu ngói)
  { i: 4, a: 1, x: 1.4,  z: 4.6,  loai: 'lay',   ten: 'BÃI LẦY',   cua: [0.45, -0.75], bien: 0 },
  { i: 5, a: 1, x: 3.4,  z: 1.6,  loai: 'sen',   ten: 'ĐẦM SEN',   cua: [0.0,  1.28], bien: 1 },
  { i: 6, a: 1, x: 5.9,  z: 4.1,  loai: 'dinh',  ten: 'SÂN ĐÌNH',  cua: [0.0,  1.15], bien: 2, cd: ['ĐÌNH LÀNG HỘI MỞ', 'CHỢ QUÊ ĐÔNG VUI'] },
  { i: 7, a: 1, x: 8.1,  z: 0.4,  loai: 'cau',   ten: 'CẦU GIÓ',   cua: [-1.15, 0.12], bien: 1, boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan (gò cao chùa chiền & cánh cung núi đá phía bắc ôm lưng đảo)
  { i: 8, a: 2, x: 5.0,  z: -2.4, loai: 'vach',  ten: 'VÁCH DÊ',   cua: [0.0,  0.68], bien: 0 },
  { i: 9, a: 2, x: 1.8,  z: -3.5, loai: 'than',  ten: 'RỪNG THAN', cua: [0.0,  0.68], bien: 0 },
  { i: 10,a: 2, x: -2.5, z: -4.6, loai: 'may',   ten: 'ĐƯỜNG MÂY', cua: [0.15, 0.7],  bien: 1 },
  { i: 11,a: 2, x: 1.4,  z: -6.3, loai: 'sam',   ten: 'ĐỈNH SẤM',  cua: [0.0,  0.78], bien: 2, cd: ['ĐỀN THƯỢNG UY NGHI', 'SẤM DẬY TRỜI NAM'], boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -6.5, z: -2.1, a: 0, ten: 'CÂY ĐA', cua: [0.35, 1.35] },
  bat: { id: 'bat', x: -0.9, z: 5.3,  a: 0, ten: 'TRỐN TÌM', cua: [-0.35, -0.78] },
};
const DAO_VUNG = [
  { x: -5.1, z: 2.8,  dist: 16.5 }, // Bãi Sương
  { x: 4.5,  z: 2.9,  dist: 16.5 }, // Vịnh Nồm
  { x: 1.2,  z: -4.2, dist: 16.5 }, // Đỉnh Sấm Khan
];
const DAO_BAI = [
  { x0: -8.6, x1: -2.5, z0: 0.4,  z1: 5.2 },
  { x0: 1.5,  x1: 7.4,  z0: 0.5,  z1: 5.0 },
  { x0: -3.6, x1: 5.5,  z0: -6.0, z1: -1.8 },
];

// Dòng sông làng uốn lượn tự nhiên từ khe núi phía bắc đổ ra cửa vịnh phía nam giữa Bãi Sương & Vịnh Nồm
function daoSuoiX(z) {
  return -0.05 + Math.sin(z * 0.52 + 0.4) * 0.58 + Math.cos(z * 0.24) * 0.14;
}

// Hình dáng đảo hữu cơ tự nhiên (có bán đảo tây nam, vũng vịnh Vịnh Nồm lõm mềm, bãi bồi cửa sông, mũi đất Cầu Gió, cánh cung núi bắc)
function daoCao(x, z) {
  const g = (cx, cz, rx, rz) => {
    const dx = (x - cx) / rx, dz = (z - cz) / rz;
    return Math.exp(-(dx * dx + dz * dz));
  };
  // Đường bờ tự nhiên bằng tổng các bán đảo, mũi đất và vùng vịnh khoét lõm rõ rệt (KHÔNG tròn đều hay vuông cục!)
  let m =
    // Bán đảo đồng bằng Bãi Sương vươn về tây nam
    g(-6.3, 3.3,  4.4, 3.7) * 1.18 +
    g(-3.4, 3.1,  3.7, 3.6) * 1.05 +
    // Gò thiêng Cây Đa nhô thành bán đảo nhỏ phía tây bắc
    g(-6.5, -2.1, 3.1, 2.7) * 1.12 +
    // Bãi bồi cửa sông phía nam (Trốn Tìm) tạo mũi cát mềm
    g(-1.0, 5.2,  2.1, 1.9) * 0.78 +
    // Khu vịnh đồng bằng Vịnh Nồm (Sân Đình, Chợ Quê, Đầm Sen, Bãi Lầy)
    g(4.6,  3.1,  4.5, 3.5) * 1.18 +
    g(1.6,  4.2,  2.4, 2.2) * 0.88 +
    // Mũi đất bán đảo phía đông cho Cầu Gió vươn ra biển
    g(8.2,  0.4,  2.7, 2.1) * 0.96 +
    // Khối trung tâm liên kết hài hòa quanh Ao Làng & Đầm Sen
    g(0.6,  0.7,  4.4, 3.2) * 0.86 +
    // Cánh cung dãy núi phía bắc ôm trọn lưng đảo (tọa sơn hướng thủy)
    g(1.1,  -4.8, 6.4, 3.6) * 1.38 +
    g(-2.8, -4.6, 3.3, 2.8) * 1.06 +
    g(5.0,  -2.6, 3.2, 2.7) * 1.04;

  // Khoét các vũng vịnh tự nhiên dọc đường bờ để dáng đảo uốn lượn sinh động!
  m -= g(2.9,  7.2,  2.3, 1.7) * 0.72; // Vũng vịnh phía nam giữa Bãi Lầy và Sân Đình (mở rộng bến đậu thuyền)
  m -= g(8.9,  3.5,  1.8, 1.9) * 0.65; // Vũng vịnh đông nam giữa Sân Đình và mũi Cầu Gió
  m -= g(-9.8, 0.2,  2.2, 2.0) * 0.68; // Eo biển nhỏ phía tây giữa Bờ Cỏ và gò Cây Đa
  m -= g(-4.7, 7.3,  2.2, 1.5) * 0.56; // Vịnh nhỏ phía nam giữa Bờ Cỏ và Cổng Gạch
  m -= g(8.2,  -2.4, 1.9, 1.6) * 0.52; // Eo vịnh đông bắc tách mũi Cầu Gió với vách núi Vách Dê
  // Gợn sóng đường bờ tự nhiên
  m += (Math.sin(x * 0.68 + z * 0.52) * 0.045 + Math.cos(x * 0.44 - z * 0.74) * 0.035);

  if (m < 0.34) return -0.95 + (Math.max(0, m) / 0.34) * 0.9;
  let h = (m - 0.34) * 1.08;

  // Phân tầng dãy núi phía bắc (Đỉnh Sấm Khan trung tâm + các ngọn núi ôm cánh cung sau lưng)
  const nenNui = g(1.1, -5.1, 6.2, 3.5);
  h += nenNui * 1.88;
  h += g(1.4,  -6.3, 2.3, 2.0) * 1.42; // Đỉnh Sấm
  h += g(-2.5, -4.6, 2.1, 1.8) * 0.78; // Gò cao Chùa Đường Mây
  h += g(5.0,  -2.4, 1.9, 1.7) * 0.52; // Bậc núi Vách Dê
  // Các ngọn núi phụ ôm phía sau làm phông nền trập trùng
  h += g(-5.4, -6.2, 2.3, 2.0) * 2.45;
  h += g(-1.2, -7.8, 2.5, 1.9) * 2.7;
  h += g(4.8,  -6.6, 2.6, 2.1) * 2.85;
  h += g(7.1,  -4.4, 2.1, 1.9) * 2.05;

  // Ruộng bậc thang thoai thoải riêng cho vùng Ruộng Cạn
  const ruongW = g(-6.2, 1.9, 2.1, 1.7);
  if (ruongW > 0.32) {
    const bac = Math.floor(h * 4.0) / 4.0;
    h = h * (1 - ruongW * 0.48) + bac * (ruongW * 0.48);
  }

  // Gợn đất nặn êm ái
  h += Math.sin(x * 0.52 + z * 0.38) * 0.055 + Math.cos(x * 0.34 - z * 0.62) * 0.04;

  // Khoét lòng hồ Ao Làng, Đầm Sen (đáy hồ vẫn > 0.14 để đạt phép thử địa hình đảo, bờ xung quanh cao hơn rõ rệt)
  h -= g(-2.0, 1.1, 1.18, 0.98) * 0.52;
  h -= g(3.4,  1.6, 1.24, 1.02) * 0.5;
  // Khoét lòng dòng Sông Làng uốn lượn nối khe núi xuống cửa biển phía nam
  if (z > -2.0 && z < 6.8) {
    const ds = Math.abs(x - daoSuoiX(z));
    const rong = 0.56 + (z > 4.4 ? (z - 4.4) * 0.18 : 0);
    if (ds < rong) h -= Math.pow(1 - ds / rong, 1.35) * 0.36;
  }
  // Lạch nước nhỏ xuyên qua mũi đất dưới chân Cầu Gió nối thông hai phía biển!
  if (z > -2.2 && z < 3.4) {
    const dk = Math.abs(x - (8.05 + Math.sin(z * 0.85) * 0.22));
    if (dk < 0.56) h -= Math.pow(1 - dk / 0.56, 1.35) * 0.36;
  }
  return Math.max(-0.95, h);
}

const daoWY = (x, z) => daoCao(x, z) * DAO_H;

// Nguồn chân lý duy nhất phân định ranh giới ĐẤT - NƯỚC cho toàn bộ đảo (dùng để kiểm duyệt vị trí mọi công trình, cây, đường, thuyền & thú!)
function daoNuocInfo(x, z) {
  const h = daoCao(x, z);
  if (h <= 0.14) return { nuoc: true, loai: 'bien', h };
  const dAo = Math.hypot((x + 2.0) / 1.12, (z - 1.1) / 0.94);
  if (dAo < 1.0) return { nuoc: true, loai: 'ao', h };
  const dSen = Math.hypot((x - 3.4) / 1.18, (z - 1.6) / 0.98);
  if (dSen < 1.0) return { nuoc: true, loai: 'sen', h };
  if (z > -1.85 && z < 6.6) {
    const rong = 0.52 + (z > 4.4 ? (z - 4.4) * 0.18 : 0);
    if (Math.abs(x - daoSuoiX(z)) < rong) return { nuoc: true, loai: 'song', h };
  }
  if (z > -1.8 && z < 3.1) {
    const dk = Math.abs(x - (8.05 + Math.sin(z * 0.85) * 0.22));
    if (dk < 0.46) return { nuoc: true, loai: 'kenh', h };
  }
  return { nuoc: false, loai: 'dat', h };
}

// Kiểm tra một hình tròn (tọa độ thế giới wx, wz, bán kính rW) có nằm HOÀN TOÀN trên đất liền an toàn không (trung tâm + 8 điểm vành ngoài!)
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

// Bầu trời & ánh sáng: ban ngày trong trẻo sắc nét kiểu tranh dân gian với độ tương phản rõ, ban đêm sâu thẳm lung linh đèn hội
function daoTroi(gio, dem) {
  if (dem) {
    return {
      sky: 0x050a1e, fog: 0x091330, sea: 0x061230, foam: 0x4f7cc4,
      hSky: 0x4d70cc, hGnd: 0x160c2e, hI: 0.58,
      sCol: 0x8ebaff, sI: 1.02, sPos: [22, 32, -16],
      rimCol: 0x6280e8, rimI: 0.64,
      stars: 1.0, lantern: 1.9, night: 1.0, fogA: 0.84,
      rayCol: 0x7db2ff, rayOp: 0.2,
    };
  }
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) {
    return {
      sky: 0x89dcfa, fog: 0xc2effc, sea: 0x189ec6, foam: 0xf4fcfb,
      hSky: 0xe6f9ff, hGnd: 0xb88c52, hI: 1.54,
      sCol: 0xffe29c, sI: 3.1, sPos: [30, 26, 20],
      rimCol: 0xfff0c4, rimI: 0.56,
      stars: 0.0, lantern: 0.08, night: 0.0, fogA: 0.86,
      rayCol: 0xffe49c, rayOp: 0.22,
    };
  }
  if (g >= 9 && g < 16) {
    return {
      sky: 0x4ec4f5, fog: 0x9ce2fa, sea: 0x128fc0, foam: 0xf8fefe,
      hSky: 0xeefbff, hGnd: 0xb6864c, hI: 1.6,
      sCol: 0xfff5d4, sI: 3.3, sPos: [-20, 38, 24],
      rimCol: 0xc4f0ff, rimI: 0.58,
      stars: 0.0, lantern: 0.0, night: 0.0, fogA: 0.85,
      rayCol: 0xfff2ba, rayOp: 0.22,
    };
  }
  if (g >= 16 && g < 19) {
    return {
      sky: 0xf2a458, fog: 0xf8c694, sea: 0x2482a8, foam: 0xffe4c4,
      hSky: 0xffe0b5, hGnd: 0x9c683f, hI: 1.48,
      sCol: 0xffb65e, sI: 3.15, sPos: [-32, 22, 18],
      rimCol: 0xffce84, rimI: 0.66,
      stars: 0.0, lantern: 0.25, night: 0.04, fogA: 0.84,
      rayCol: 0xffc876, rayOp: 0.28,
    };
  }
  return {
    sky: 0x76c2ea, fog: 0xbce0f4, sea: 0x1a88b4, foam: 0xf2fafc,
    hSky: 0xdcf2ff, hGnd: 0xa87e4c, hI: 1.54,
    sCol: 0xffdc92, sI: 3.05, sPos: [26, 28, 20],
    rimCol: 0xffe6b6, rimI: 0.55,
    stars: 0.0, lantern: 0.16, night: 0.0, fogA: 0.85,
    rayCol: 0xffe296, rayOp: 0.2,
  };
}

// Họa tiết vân đất nặn thủ công nhẹ đồng bộ với mô hình linh thú 3D
function taoVanClay() {
  const n = 128, c = mkCanvas(n, n), g = c.getContext('2d'), im = g.createImageData(n, n);
  let sd = 2026;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const grid = new Float32Array(16 * 16);
  for (let i = 0; i < grid.length; i++) grid[i] = R();
  const sample = (x, y, s) => {
    const fx = (x / n) * s, fy = (y / n) * s;
    const x0 = Math.floor(fx) & 15, y0 = Math.floor(fy) & 15, x1 = (x0 + 1) & 15, y1 = (y0 + 1) & 15;
    const u = fx - Math.floor(fx), v = fy - Math.floor(fy);
    const uu = u * u * (3 - 2 * u), vv = v * v * (3 - 2 * v);
    const a = grid[x0 + y0 * 16], b = grid[x1 + y0 * 16], d = grid[x0 + y1 * 16], e = grid[x1 + y1 * 16];
    return (a * (1 - uu) + b * uu) * (1 - vv) + (d * (1 - uu) + e * uu) * vv;
  };
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let v = sample(x, y, 6) * 0.55 + sample(x, y, 12) * 0.3 + Math.sin((x * 0.22 + y * 0.14) + Math.sin(y * 0.08) * 2.2) * 0.08 + R() * 0.05;
      const b = Math.max(0, Math.min(255, Math.round(v * 235)));
      const i = (x + y * n) * 4;
      im.data[i] = b; im.data[i + 1] = b; im.data[i + 2] = b; im.data[i + 3] = 255;
    }
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(8, 8);
  t.needsUpdate = true;
  return t;
}

function taoHatTex(kieu) {
  const sz = 64, c = mkCanvas(sz, sz), g = c.getContext('2d');
  if (kieu === 'tia') {
    const lg = g.createLinearGradient(0, 0, 0, sz);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.22, 'rgba(255,255,255,0.72)');
    lg.addColorStop(0.75, 'rgba(255,255,255,0.28)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg; g.fillRect(0, 0, sz, sz);
    g.globalCompositeOperation = 'destination-in';
    const hg = g.createLinearGradient(0, 0, sz, 0);
    hg.addColorStop(0, 'rgba(255,255,255,0)');
    hg.addColorStop(0.32, 'rgba(255,255,255,1)');
    hg.addColorStop(0.68, 'rgba(255,255,255,1)');
    hg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = hg; g.fillRect(0, 0, sz, sz);
  } else {
    const rg = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    if (kieu === 'bong') {
      rg.addColorStop(0, 'rgba(14,22,28,0.46)');
      rg.addColorStop(0.62, 'rgba(14,22,28,0.2)');
      rg.addColorStop(1, 'rgba(14,22,28,0)');
    } else if (kieu === 'quang') {
      rg.addColorStop(0, 'rgba(255,248,205,0.95)');
      rg.addColorStop(0.35, 'rgba(255,198,74,0.58)');
      rg.addColorStop(0.72, 'rgba(255,134,28,0.18)');
      rg.addColorStop(1, 'rgba(255,110,10,0)');
    } else {
      rg.addColorStop(0, 'rgba(255,255,255,1)');
      rg.addColorStop(0.45, 'rgba(255,255,255,0.68)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
    }
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  }
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Hoành Phi (ngang) & Câu Đối (dọc) sơn son thếp vàng sắc nét cho các công trình trọng tâm
function taoBienTex(chu, kieu = 'hoanh', nen = '#7c1712', vien = '#f5ca4c') {
  const doc = kieu === 'caudoi';
  const w = doc ? 92 : 256, h = doc ? 256 : 92;
  const c = mkCanvas(w, h), g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, nen);
  bg.addColorStop(0.5, nen === '#7c1712' ? '#9e2018' : nen);
  bg.addColorStop(1, '#4c0d09');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = vien;
  g.lineWidth = 6;
  g.strokeRect(5, 5, w - 10, h - 10);
  g.lineWidth = 2.2;
  g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = vien;
  for (const [cx, cy] of [[12, 12], [w - 12, 12], [12, h - 12], [w - 12, h - 12]]) {
    g.beginPath(); g.arc(cx, cy, 4.5, 0, Math.PI * 2); g.fill();
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (doc) {
    const tu = String(chu || '').trim().split(/\s+/);
    const fs = tu.length <= 4 ? 26 : 21;
    g.font = `900 ${fs}px "Segoe UI", Tahoma, sans-serif`;
    const step = (h - 46) / Math.max(1, tu.length);
    tu.forEach((word, i) => {
      const y0 = 26 + step * (i + 0.5);
      g.fillStyle = '#360705';
      g.fillText(word, w / 2 + 2, y0 + 2, w - 26);
      g.fillStyle = '#ffef9c';
      g.fillText(word, w / 2, y0, w - 26);
    });
  } else {
    const text = String(chu || '').trim();
    const fs = text.length > 9 ? 31 : 38;
    g.font = `900 ${fs}px "Segoe UI", Tahoma, sans-serif`;
    g.fillStyle = '#2e0704';
    g.fillText(text, w / 2 + 2.5, h / 2 + 3, w - 34);
    g.fillStyle = '#fff0a4';
    g.fillText(text, w / 2, h / 2 + 1, w - 34);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

// Bộ gộp hình đất nặn tĩnh (không cần THREE.Matrix3) -> vẽ siêu nhanh trong 2 draw call!
class GopDat {
  constructor() {
    this.P = [];
    this.N = [];
    this.U = [];
    this.C = [];
    this.I = [];
    this._c = new THREE.Color();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._e = new THREE.Euler();
    this._p = new THREE.Vector3();
    this._s = new THREE.Vector3();
    this._v = new THREE.Vector3();
    this._n = new THREE.Vector3();
  }
  them(geo, hex, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, shade = 0.08) {
    this._e.set(rx, ry, rz, 'YXZ');
    this._q.setFromEuler(this._e);
    this._p.set(x, y, z);
    this._s.set(sx, sy, sz);
    this._m.compose(this._p, this._q, this._s);
    const isx = Math.abs(sx) > 1e-5 ? 1 / sx : 1;
    const isy = Math.abs(sy) > 1e-5 ? 1 / sy : 1;
    const isz = Math.abs(sz) > 1e-5 ? 1 / sz : 1;
    this._c.setHex(hex);
    const r0 = this._c.r, g0 = this._c.g, b0 = this._c.b;
    const pos = geo.attributes.position, nrm = geo.attributes.normal, uv = geo.attributes.uv, idx = geo.index;
    const base = this.P.length / 3;
    const P = this.P, N = this.N, U = this.U, C = this.C, I = this.I;
    const v = this._v, n = this._n;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const ly = v.y;
      v.applyMatrix4(this._m);
      P.push(v.x, v.y, v.z);
      if (nrm) { n.fromBufferAttribute(nrm, i); n.set(n.x * isx, n.y * isy, n.z * isz).applyQuaternion(this._q).normalize(); N.push(n.x, n.y, n.z); }
      else N.push(0, 1, 0);
      if (uv) U.push(uv.getX(i), uv.getY(i)); else U.push(v.x * 0.4, v.z * 0.4);
      const k = Math.max(0.76, Math.min(1.18, 1 + (n.y * 0.5 + (ly > 0 ? 0.2 : -0.35)) * shade));
      C.push(Math.min(1, r0 * k), Math.min(1, g0 * k), Math.min(1, b0 * k));
    }
    if (idx) { for (let i = 0; i < idx.count; i++) I.push(base + idx.getX(i)); }
    else { for (let i = 0; i < pos.count; i++) I.push(base + i); }
  }
  doan(ax, ay, az, bx, by, bz, rA, rB, hex, seg = 6) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.005) return;
    const mx = (ax + bx) * 0.5, my = (ay + by) * 0.5, mz = (az + bz) * 0.5;
    const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const e = new THREE.Euler().setFromQuaternion(q, 'YXZ');
    const g = new THREE.CylinderGeometry(rB, rA, len, seg, 1);
    this.them(g, hex, mx, my, mz, e.x, e.y, e.z, 1, 1, 1, 0.1);
    g.dispose();
  }
  maiCong(x, y, z, w, d, h, colTile, colRidge, rotY = 0, dauDao = true) {
    const nx = 6, nz = 4;
    const hw = w * 0.5, hd = d * 0.5, ridgeHW = Math.max(0.08, hw - hd * 0.62);
    const geo = new THREE.BufferGeometry();
    const vs = [], uvs = [], is = [];
    for (let iz = 0; iz <= nz; iz++) {
      const vz = iz / nz, zNorm = vz * 2 - 1;
      for (let ix = 0; ix <= nx; ix++) {
        const vx = ix / nx, xNorm = vx * 2 - 1;
        const px0 = xNorm * hw, pz0 = zNorm * hd;
        const dxR = Math.max(0, Math.abs(px0) - ridgeHW) / Math.max(0.001, hw - ridgeHW);
        const dzR = Math.abs(pz0) / Math.max(0.001, hd);
        const dist = Math.min(1, Math.max(dxR, dzR));
        let py = Math.pow(1 - dist, 1.38) * h;
        const corner = Math.pow(Math.abs(xNorm) * Math.abs(zNorm), 2.2);
        const eaveFlare = 1 + corner * 0.14;
        py += corner * h * (dauDao ? 0.36 : 0.16);
        vs.push(px0 * eaveFlare, py, pz0 * eaveFlare);
        uvs.push(vx * 3, vz * 2);
      }
    }
    const stride = nx + 1;
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = iz * stride + ix, b = a + 1, c = a + stride, d0 = c + 1;
        is.push(a, c, b, b, c, d0);
      }
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(is);
    geo.computeVertexNormals();
    this.them(geo, colTile, x, y, z, 0, rotY, 0, 1, 1, 1, 0.12);
    geo.dispose();

    const ca = Math.cos(rotY), sa = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * ca + lz * sa, y + ly, z - lx * sa + lz * ca];
    const [r1x, r1y, r1z] = toW(-ridgeHW * 1.06, h + 0.04, 0);
    const [r2x, r2y, r2z] = toW(ridgeHW * 1.06, h + 0.04, 0);
    this.doan(r1x, r1y, r1z, r2x, r2y, r2z, 0.065, 0.065, colRidge, 6);
    if (dauDao) {
      for (const sx of [-1, 1]) {
        const [kx, ky, kz] = toW(sx * ridgeHW * 1.06, h + 0.04, 0);
        const [kx2, ky2, kz2] = toW(sx * (ridgeHW * 1.18 + 0.06), h + 0.24, 0);
        this.doan(kx, ky, kz, kx2, ky2, kz2, 0.055, 0.025, colRidge, 5);
        for (const sz of [-1, 1]) {
          const [cx1, cy1, cz1] = toW(sx * hw * 1.02, h * 0.16, sz * hd * 1.02);
          const [cx2, cy2, cz2] = toW(sx * hw * 1.2, h * 0.44, sz * hd * 1.2);
          this.doan(cx1, cy1, cz1, cx2, cy2, cz2, 0.05, 0.02, colRidge, 5);
        }
      }
    }
  }
  xuat() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.U, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
    g.setIndex(this.I);
    return g;
  }
}

function taoBoMau() {
  return {
    box: new THREE.BoxGeometry(1, 1, 1),
    cyl6: new THREE.CylinderGeometry(0.5, 0.5, 1, 6),
    cyl8: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
    cyl10: new THREE.CylinderGeometry(0.5, 0.5, 1, 10),
    cone4: new THREE.ConeGeometry(0.5, 1, 4),
    cone6: new THREE.ConeGeometry(0.5, 1, 6),
    ico0: new THREE.IcosahedronGeometry(0.5, 0),
    ico1: new THREE.IcosahedronGeometry(0.5, 1),
    oct: new THREE.SphereGeometry(0.5, 4, 2),
  };
}
function huyBoMau(M) { for (const k in M) M[k].dispose(); }

// Tính cao độ chuẩn mặt sàn cho một công trình kích thước (w, d) trên địa hình dốc nhẹ để KHÔNG bao giờ hở chân hay chìm cửa!
function caoNenDat(wx, wz, w = 2.0, d = 1.6) {
  const hw = w * 0.45, hd = d * 0.45;
  const hs = [
    daoWY(wx / DAO_W, wz / DAO_W),
    daoWY((wx - hw) / DAO_W, (wz - hd) / DAO_W),
    daoWY((wx + hw) / DAO_W, (wz - hd) / DAO_W),
    daoWY((wx - hw) / DAO_W, (wz + hd) / DAO_W),
    daoWY((wx + hw) / DAO_W, (wz + hd) / DAO_W),
  ];
  const wy = Math.max(0.24, Math.max(...hs) - 0.04);
  const minY = Math.min(...hs) - 0.55;
  return { wy, mongH: Math.max(0.45, wy - minY) };
}

// ===== Thực vật truyền thống Việt Nam chi tiết cao (Cây Đa, Cây Đề, Bụi Tre Làng, Dừa Biển, Núi Đá, Cỏ & Bụi Cây) =====

function veCayDa(gop, M, wx, wy, wz, sc = 1.0, seed = 1) {
  let sd = (seed * 9301 + 49297) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x5c3c24, cVoDam = 0x452b18, cRe = 0x6b482c;
  const cLa0 = 0x1b4f26, cLa1 = 0x286f31, cLa2 = 0x3b8f3a, cLa3 = 0x57b044;

  // Ụ đất rêu cắm sâu xuống nền + 7 rễ bạnh to bám chắc vào đất
  gop.them(M.cyl10, 0x366934, wx, wy - 0.12 * sc, wz, 0, 0, 0, 2.05 * sc, 0.42 * sc, 2.05 * sc, 0.12);
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + (R() - 0.5) * 0.24;
    const len = (1.1 + R() * 0.38) * sc;
    const mx = wx + Math.cos(a) * len * 0.55, mz = wz + Math.sin(a) * len * 0.55;
    const ex = wx + Math.cos(a) * len, ez = wz + Math.sin(a) * len;
    const ey = Math.min(wy - 0.22 * sc, daoWY(ex / DAO_W, ez / DAO_W) - 0.28 * sc);
    gop.doan(wx + Math.cos(a) * 0.34 * sc, wy + 0.86 * sc, wz + Math.sin(a) * 0.34 * sc, mx, wy + 0.22 * sc, mz, 0.22 * sc, 0.16 * sc, cVo, 6);
    gop.doan(mx, wy + 0.22 * sc, mz, ex, ey, ez, 0.16 * sc, 0.07 * sc, cVoDam, 5);
  }

  const hThan = 2.05 * sc;
  gop.doan(wx, wy - 0.3 * sc, wz, wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, 0.6 * sc, 0.46 * sc, cVo, 8);
  gop.doan(wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, wx, wy + hThan, wz, 0.46 * sc, 0.4 * sc, cVo, 8);
  for (let k = 0; k < 5; k++) {
    const a = k * 1.25 + seed;
    gop.doan(
      wx + Math.cos(a) * 0.42 * sc, wy + 0.08 * sc, wz + Math.sin(a) * 0.42 * sc,
      wx + Math.cos(a + 0.35) * 0.3 * sc, wy + hThan * 0.92, wz + Math.sin(a + 0.35) * 0.3 * sc,
      0.15 * sc, 0.11 * sc, k % 2 ? cVoDam : cRe, 5
    );
  }

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.28 + (R() - 0.5) * 0.22;
    const vLen = (1.42 + R() * 0.44) * sc;
    const vCao = (1.02 + R() * 0.4) * sc;
    const p1x = wx + Math.cos(a) * vLen * 0.52, p1y = wy + hThan + vCao * 0.58, p1z = wz + Math.sin(a) * vLen * 0.52;
    const p2x = wx + Math.cos(a) * vLen, p2y = wy + hThan + vCao, p2z = wz + Math.sin(a) * vLen;
    gop.doan(wx, wy + hThan * 0.88, wz, p1x, p1y, p1z, 0.23 * sc, 0.15 * sc, cVo, 6);
    gop.doan(p1x, p1y, p1z, p2x, p2y, p2z, 0.15 * sc, 0.08 * sc, cRe, 5);
    const a2 = a + (k % 2 ? 0.52 : -0.52);
    const qx = p1x + Math.cos(a2) * 0.85 * sc, qy = p1y + 0.52 * sc, qz = p1z + Math.sin(a2) * 0.85 * sc;
    gop.doan(p1x, p1y, p1z, qx, qy, qz, 0.11 * sc, 0.055 * sc, cVoDam, 5);

    for (let r = 0; r < 2; r++) {
      const f = 0.44 + r * 0.36;
      const rx0 = wx + (p2x - wx) * f + (R() - 0.5) * 0.14 * sc;
      const ry0 = wy + hThan + (p2y - wy - hThan) * f;
      const rz0 = wz + (p2z - wz) * f + (R() - 0.5) * 0.14 * sc;
      const midX = rx0 + (R() - 0.5) * 0.1 * sc, midZ = rz0 + (R() - 0.5) * 0.1 * sc;
      const gy = daoWY(midX / DAO_W, midZ / DAO_W) - 0.18 * sc;
      gop.doan(rx0, ry0, rz0, midX, (ry0 + gy) * 0.5, midZ, 0.044 * sc, 0.034 * sc, cRe, 4);
      gop.doan(midX, (ry0 + gy) * 0.5, midZ, midX, gy, midZ, 0.034 * sc, 0.046 * sc, cVoDam, 4);
    }

    const rTan = (0.98 + R() * 0.22) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.18, R() * 6, 0.12, rTan * 1.62, rTan * 0.46, rTan * 1.46, 0.14);
    gop.them(M.ico0, cLa1, p2x + Math.cos(a) * 0.18 * sc, p2y + 0.22 * sc, p2z + Math.sin(a) * 0.18 * sc, -0.14, R() * 6, 0.1, rTan * 1.3, rTan * 0.42, rTan * 1.22, 0.14);
    gop.them(M.ico0, cLa2, qx, qy + 0.16 * sc, qz, 0.15, R() * 6, -0.12, rTan * 1.1, rTan * 0.38, rTan * 1.04, 0.15);
    for (let lf = 0; lf < 2; lf++) {
      const la = a + (lf ? 0.65 : -0.65);
      gop.them(M.oct, lf ? cLa2 : cLa1, p2x + Math.cos(la) * 0.5 * sc, p2y + 0.08 * sc, p2z + Math.sin(la) * 0.5 * sc, 0.22, -la, 0.18, rTan * 0.76, rTan * 0.26, rTan * 0.6, 0.14);
    }
    gop.them(M.ico0, cLa3, p2x * 0.58 + wx * 0.42, p2y + 0.44 * sc, p2z * 0.58 + wz * 0.42, 0.1, R() * 6, 0, rTan * 0.84, rTan * 0.34, rTan * 0.8, 0.14);
  }
  gop.them(M.ico0, cLa1, wx, wy + hThan + 1.32 * sc, wz, 0.08, 0.7, 0.06, 2.2 * sc, 0.6 * sc, 2.05 * sc, 0.14);
  gop.them(M.ico0, cLa2, wx + 0.2 * sc, wy + hThan + 1.66 * sc, wz - 0.14 * sc, -0.1, 2.1, 0.08, 1.68 * sc, 0.52 * sc, 1.58 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx - 0.14 * sc, wy + hThan + 1.96 * sc, wz + 0.12 * sc, 0.12, 3.6, -0.06, 1.1 * sc, 0.4 * sc, 1.04 * sc, 0.15);
}

function veCayDe(gop, M, wx, wy, wz, sc = 1.0, seed = 7) {
  let sd = (seed * 49297 + 12345) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x7b6552, cVoDam = 0x5c493a;
  const cLa0 = 0x246633, cLa1 = 0x37883c, cLa2 = 0x52aa46, cLa3 = 0x76c24c;

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + R() * 0.3, l = (0.88 + R() * 0.3) * sc;
    const ex = wx + Math.cos(a) * l, ez = wz + Math.sin(a) * l;
    const ey = Math.min(wy - 0.2 * sc, daoWY(ex / DAO_W, ez / DAO_W) - 0.25 * sc);
    gop.doan(wx + Math.cos(a) * 0.24 * sc, wy + 0.65 * sc, wz + Math.sin(a) * 0.24 * sc, ex, ey, ez, 0.16 * sc, 0.06 * sc, cVoDam, 5);
  }
  const hT = 1.8 * sc;
  gop.doan(wx, wy - 0.28 * sc, wz, wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, 0.42 * sc, 0.32 * sc, cVo, 7);
  gop.doan(wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, wx, wy + hT, wz, 0.32 * sc, 0.26 * sc, cVo, 7);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.4, l = (1.12 + R() * 0.3) * sc, hc = (0.95 + R() * 0.32) * sc;
    const p2x = wx + Math.cos(a) * l, p2y = wy + hT + hc, p2z = wz + Math.sin(a) * l;
    gop.doan(wx, wy + hT * 0.88, wz, p2x, p2y, p2z, 0.15 * sc, 0.065 * sc, cVo, 5);
    const rt = (0.86 + R() * 0.18) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.16, R() * 6, 0.1, rt * 1.45, rt * 0.42, rt * 1.32, 0.14);
    gop.them(M.ico0, cLa1, p2x, p2y + 0.22 * sc, p2z, -0.14, R() * 6, -0.1, rt * 1.16, rt * 0.38, rt * 1.1, 0.15);
    gop.them(M.oct, cLa2, p2x * 0.72 + wx * 0.28, p2y + 0.42 * sc, p2z * 0.72 + wz * 0.28, 0.12, R() * 6, 0.08, rt * 0.94, rt * 0.32, rt * 0.86, 0.15);
  }
  gop.them(M.ico0, cLa2, wx, wy + hT + 1.28 * sc, wz, 0.08, 1.4, -0.06, 1.68 * sc, 0.52 * sc, 1.58 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx, wy + hT + 1.62 * sc, wz, -0.1, 2.7, 0.08, 1.1 * sc, 0.38 * sc, 1.04 * sc, 0.15);
}

function veBuiTre(gop, M, wx, wy, wz, sc = 1.0, seed = 3) {
  let sd = (seed * 3571 + 7919) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cGoc = 0x5c472e, cThan1 = 0x58a846, cThan2 = 0x76bc4e, cDot = 0xd2d87c;
  const cLa1 = 0x2d7e36, cLa2 = 0x45a442, cLa3 = 0x68c44e;

  gop.them(M.cyl8, cGoc, wx, wy - 0.1 * sc, wz, 0, 0, 0, 0.84 * sc, 0.36 * sc, 0.84 * sc, 0.12);
  const nCay = 8;
  for (let k = 0; k < nCay; k++) {
    const a = (k / nCay) * Math.PI * 2 + (R() - 0.5) * 0.32;
    const rGoc = (0.1 + R() * 0.2) * sc;
    const hMax = (2.15 + R() * 1.05) * sc;
    const cong = (0.5 + R() * 0.52) * sc;
    let px = wx + Math.cos(a) * rGoc, py = wy - 0.22 * sc, pz = wz + Math.sin(a) * rGoc;
    for (let s = 1; s <= 4; s++) {
      const f = s / 4;
      const bend = f * f * cong;
      const nx = wx + Math.cos(a) * (rGoc + bend), ny = wy + hMax * f, nz = wz + Math.sin(a) * (rGoc + bend);
      const r0 = (0.062 - (f - 0.25) * 0.032) * sc, r1 = (0.062 - f * 0.035) * sc;
      gop.doan(px, py, pz, nx, ny, nz, Math.max(0.02, r0), Math.max(0.016, r1), s % 2 ? cThan1 : cThan2, 5);
      if (s < 4) gop.them(M.cyl6, cDot, nx, ny, nz, 0, a, 0, Math.max(0.05, r1 * 2.55), 0.045 * sc, Math.max(0.05, r1 * 2.55), 0.05);
      if (s >= 2) {
        const nChum = s === 4 ? 4 : 2;
        for (let l = 0; l < nChum; l++) {
          const la = a + (l - (nChum - 1) * 0.5) * 0.85 + (R() - 0.5) * 0.32;
          const lf = (0.48 + R() * 0.24) * sc;
          const colL = s === 4 ? (l % 2 ? cLa3 : cLa2) : cLa1;
          gop.them(M.oct, colL, nx + Math.cos(la) * lf * 0.54, ny - 0.04 * sc + l * 0.04 * sc, nz + Math.sin(la) * lf * 0.54, 0.28, -la, 0.32, lf * 1.32, 0.14 * sc, lf * 0.5, 0.14);
        }
      }
      px = nx; py = ny; pz = nz;
    }
  }
}

function veCayDua(gop, M, wx, wy, wz, sc = 1.0, huong = 0) {
  const cVo = 0x865b36, cVo2 = 0x6f492a, cLa1 = 0x3b963f, cLa2 = 0x5ab84a;
  gop.them(M.cyl8, 0x705136, wx, wy - 0.12 * sc, wz, 0, 0, 0, 0.56 * sc, 0.36 * sc, 0.56 * sc, 0.1);
  let px = wx, py = wy - 0.2 * sc, pz = wz;
  for (let s = 1; s <= 4; s++) {
    const f = s / 4;
    const nx = wx + Math.cos(huong) * f * f * 0.78 * sc;
    const ny = wy + f * 2.2 * sc;
    const nz = wz + Math.sin(huong) * f * f * 0.78 * sc;
    gop.doan(px, py, pz, nx, ny, nz, (0.14 - f * 0.04) * sc, (0.12 - f * 0.04) * sc, s % 2 ? cVo : cVo2, 6);
    px = nx; py = ny; pz = nz;
  }
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1;
    gop.them(M.ico0, 0x6fa838, px + Math.cos(a) * 0.16 * sc, py - 0.12 * sc, pz + Math.sin(a) * 0.16 * sc, 0, 0, 0, 0.2 * sc, 0.22 * sc, 0.2 * sc, 0.1);
  }
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + huong;
    const m1x = px + Math.cos(a) * 0.55 * sc, m1y = py + 0.2 * sc, m1z = pz + Math.sin(a) * 0.55 * sc;
    const m2x = px + Math.cos(a) * 1.15 * sc, m2y = py - 0.18 * sc, m2z = pz + Math.sin(a) * 1.15 * sc;
    gop.them(M.oct, k % 2 ? cLa1 : cLa2, m1x, m1y, m1z, 0, -a, 0.24, 0.85 * sc, 0.12 * sc, 0.34 * sc, 0.12);
    gop.them(M.oct, k % 2 ? cLa2 : cLa1, m2x, m2y, m2z, 0, -a, -0.45, 0.78 * sc, 0.1 * sc, 0.28 * sc, 0.12);
  }
}

function veNuiDa(gop, M, wx, wy, wz, sc = 1.0, seed = 1, cao = false) {
  let sd = (seed * 8191 + 19937) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cChan = cao ? 0x4b465c : 0x475650;
  const cGiua = cao ? 0x625d78 : 0x575269;
  const cDinh = cao ? 0x7b7694 : 0x6c6782;
  gop.them(M.cone6, cChan, wx, wy + 0.25 * sc, wz, 0, R() * 6, 0, 2.7 * sc, 2.0 * sc, 2.35 * sc, 0.16);
  gop.them(M.cone6, cGiua, wx + (R() - 0.5) * 0.35 * sc, wy + 1.05 * sc, wz + (R() - 0.5) * 0.25 * sc, (R() - 0.5) * 0.14, R() * 6, (R() - 0.5) * 0.14, 1.8 * sc, 2.55 * sc, 1.6 * sc, 0.18);
  for (const sgn of [-1, 1]) {
    const ox = sgn * (0.74 + R() * 0.3) * sc, oz = (R() - 0.3) * 0.52 * sc;
    const hSub = (1.2 + R() * 0.55) * sc;
    gop.them(M.cone6, sgn > 0 ? cDinh : cChan, wx + ox, wy + hSub * 0.36, wz + oz, (R() - 0.5) * 0.12, R() * 6, -sgn * 0.14, 1.42 * sc, hSub, 1.28 * sc, 0.16);
  }
  if (!cao) gop.them(M.ico0, 0x3a6b42, wx + 0.52 * sc, wy + 0.18 * sc, wz + 0.56 * sc, 0.1, R() * 6, 0, 0.88 * sc, 0.38 * sc, 0.84 * sc, 0.14);
}

function veKhomCo(gop, M, wx, wy, wz, sc = 1.0, hex = 0x4db546, hoaHex = 0) {
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + wx * 0.7;
    gop.them(M.cone4, hex, wx + Math.cos(a) * 0.08 * sc, wy + 0.14 * sc, wz + Math.sin(a) * 0.08 * sc, Math.sin(a) * 0.3, a, -Math.cos(a) * 0.3, 0.16 * sc, 0.38 * sc, 0.16 * sc, 0.14);
  }
  if (hoaHex) gop.them(M.ico0, hoaHex, wx, wy + 0.3 * sc, wz, 0, wx, 0, 0.14 * sc, 0.12 * sc, 0.14 * sc, 0.08);
}

function veBuiCay(gop, M, wx, wy, wz, sc = 1.0, c1 = 0x266e30, c2 = 0x3f963d, hoaHex = 0) {
  gop.them(M.ico0, c1, wx, wy + 0.15 * sc, wz, 0.12, wx, 0.08, 0.74 * sc, 0.44 * sc, 0.7 * sc, 0.15);
  gop.them(M.ico0, c2, wx + 0.24 * sc, wy + 0.22 * sc, wz + 0.14 * sc, -0.1, wz, 0.14, 0.56 * sc, 0.36 * sc, 0.54 * sc, 0.15);
  gop.them(M.ico0, c2, wx - 0.22 * sc, wy + 0.2 * sc, wz - 0.16 * sc, 0.14, wx + wz, -0.1, 0.52 * sc, 0.34 * sc, 0.5 * sc, 0.15);
  gop.them(M.oct, 0x5cb347, wx, wy + 0.32 * sc, wz, 0.1, 0.5, 0, 0.48 * sc, 0.28 * sc, 0.44 * sc, 0.14);
  if (hoaHex) {
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + wx;
      gop.them(M.ico0, hoaHex, wx + Math.cos(a) * 0.24 * sc, wy + 0.36 * sc, wz + Math.sin(a) * 0.24 * sc, 0, 0, 0, 0.13 * sc, 0.12 * sc, 0.13 * sc, 0.06);
    }
  }
}

// Nhà dân gian có bệ móng gạch ăn sâu vào nền đất (caoNenDat) nên không bao giờ bị hở chân trên đồi!
function veNhaDan(gop, M, wx, wz, rotY, kieu = 'ngoi', sc = 1.0, onWin = null) {
  const isTranh = kieu === 'tranh';
  const w = (isTranh ? 1.65 : 1.82) * sc, d = (isTranh ? 1.15 : 1.24) * sc, h = (isTranh ? 0.72 : 0.82) * sc;
  const { wy, mongH } = caoNenDat(wx, wz, w + 0.3, d + 0.3);
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];

  // Bệ móng gạch cắm sâu vào đất, mặt nền lộ cao 0.14
  gop.them(M.box, 0xa86446, wx, wy + 0.14 * sc - mongH * 0.5, wz, 0, rotY, 0, w + 0.32 * sc, mongH, d + 0.38 * sc, 0.1);
  gop.them(M.box, isTranh ? 0xe5cca0 : 0xf2e4c4, wx, wy + 0.14 * sc + h * 0.5, wz, 0, rotY, 0, w, h, d, 0.08);
  for (const sx of [-0.46, -0.16, 0.16, 0.46]) {
    const [cx, cy, cz] = toW(sx * w, 0.14 * sc + h * 0.5, d * 0.54);
    gop.them(M.cyl6, 0x5c341d, cx, cy, cz, 0, rotY, 0, 0.085 * sc, h, 0.085 * sc, 0.1);
  }
  const [dx, dy, dz] = toW(0, 0.14 * sc + h * 0.44, d * 0.505);
  gop.them(M.box, 0x6b3a1e, dx, dy, dz, 0, rotY, 0, 0.36 * sc, h * 0.78, 0.06 * sc, 0.08);
  if (isTranh) gop.maiCong(wx, wy + 0.12 * sc + h, wz, w + 0.58 * sc, d + 0.58 * sc, 0.78 * sc, 0xdeb04a, 0x9c6e26, rotY, false);
  else gop.maiCong(wx, wy + 0.12 * sc + h, wz, w + 0.54 * sc, d + 0.54 * sc, 0.8 * sc, 0xcf462c, 0x8f2414, rotY, true);
  if (onWin) {
    for (const sx of [-0.31, 0.31]) {
      const [fx, fy, fz] = toW(sx * w, 0.14 * sc + h * 0.54, d * 0.52);
      onWin(fx, fy, fz, 0.25 * sc, 0.23 * sc, 0.05 * sc, rotY);
    }
  }
  return wy;
}

function veLeuCho(gop, M, wx, wz, rotY, sc = 1.0, mauHang = [0xe84830, 0xf2c238, 0x52b046], mauMai = 0xdca844) {
  const w = 1.38 * sc, d = 0.94 * sc, h = 0.9 * sc;
  const { wy, mongH } = caoNenDat(wx, wz, w, d);
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];
  gop.them(M.box, 0xb56644, wx, wy + 0.04 - mongH * 0.5, wz, 0, rotY, 0, w + 0.16 * sc, mongH, d + 0.16 * sc, 0.08);
  for (const sx of [-0.46, 0.46]) for (const sz of [-0.42, 0.42]) {
    const [cx, cy, cz] = toW(sx * w, h * 0.5, sz * d);
    gop.them(M.cyl6, 0x6e4422, cx, cy, cz, 0, 0, 0, 0.075 * sc, h + 0.1, 0.075 * sc, 0.1);
  }
  const [mx, my, mz] = toW(0, h + 0.09 * sc, 0);
  gop.them(M.box, mauMai, mx, my, mz, 0.22, rotY, 0, w + 0.34 * sc, 0.11 * sc, d + 0.4 * sc, 0.12);
  const [vx, vy, vz] = toW(0, h - 0.03 * sc, d * 0.5 + 0.18 * sc);
  gop.them(M.box, 0xc93624, vx, vy, vz, 0, rotY, 0, w + 0.32 * sc, 0.13 * sc, 0.05 * sc, 0.08);
  const [qx, qy, qz] = toW(0, 0.26 * sc, 0.06 * sc);
  gop.them(M.box, 0x8f5d32, qx, qy, qz, 0, rotY, 0, w * 0.9, 0.42 * sc, d * 0.6, 0.1);
  for (let k = -1; k <= 1; k++) {
    const [tx, ty, tz] = toW(k * 0.36 * sc, 0.5 * sc, 0.08 * sc);
    gop.them(M.cyl8, 0xc79248, tx, ty, tz, 0, 0, 0, 0.3 * sc, 0.11 * sc, 0.3 * sc, 0.08);
    gop.them(M.ico0, mauHang[k + 1], tx, ty + 0.08 * sc, tz, 0, k, 0, 0.24 * sc, 0.16 * sc, 0.24 * sc, 0.1);
  }
  return wy;
}

function veDunRom(gop, M, wx, wy, wz, sc = 1.0) {
  gop.them(M.cyl10, 0xd9a738, wx, wy + 0.18 * sc, wz, 0, 0, 0, 0.88 * sc, 0.62 * sc, 0.88 * sc, 0.12);
  gop.them(M.cone6, 0xe8bc48, wx, wy + 0.72 * sc, wz, 0, wx, 0, 0.96 * sc, 0.64 * sc, 0.96 * sc, 0.14);
  gop.them(M.cyl6, 0x6e4724, wx, wy + 1.06 * sc, wz, 0, 0, 0, 0.07 * sc, 0.32 * sc, 0.07 * sc, 0.08);
}

function veChumNuoc(gop, M, wx, wy, wz, sc = 1.0) {
  gop.them(M.ico1, 0x9c4f2e, wx, wy + 0.2 * sc, wz, 0, 0, 0, 0.48 * sc, 0.54 * sc, 0.48 * sc, 0.1);
  gop.them(M.cyl8, 0x7a3a1e, wx, wy + 0.45 * sc, wz, 0, 0, 0, 0.34 * sc, 0.1 * sc, 0.34 * sc, 0.08);
}

class Bando3D {
  constructor() {
    this.mo_ = 0;
    this.r = null;
    this.cv = null;
    this.s = null;
    this.cam = null;
    this.w = 0;
    this.h = 0;
    this.t = 0;
    this.c = { tx: -5.1, tz: 2.8, gx: -5.1, gz: 2.8, dist: 15.5, gDist: 15.5, vx: 0, vz: 0, keo: 0 };
    this.moc = [];
    this.suong = [];
    this.denMoc = [];
    this.thuDi = [];
    this.thuKey = '';
    this.daDen = null;
    this.daMo = 0;
    this.goi = null;
    this.troiCur = null;
    this.setDen = null;
    this.setT = 3.2;
    this.setLoe = 0;
    this.setTia = null;
    this.texs = [];
    this.geos = [];
    this.mats = [];
    this._v = new THREE.Vector3();
    this.dem = 0;
    this.gio = 12;
    this.nightF = 0;
    this.denVung = [];
    this.quangDem = [];
    this.cuaSoDem = [];
    this.hoaSenDem = [];
    this.dungNham = [];
    this.hoatVat = [];
    this.thuyen = [];
    this.hoaDang = [];
    this.mayBay = [];
    this.chimBay = [];
    this.denTroi = [];
    this.tiaSang = [];
    this.songBo = [];
    this.nuocMats = [];
    this.trang = null;
    this.saoBang = null;
    this.sbT = 2.8;
    this.sbP = 0;
    this.daVongDem = null;
    this._bienMats = [];
    // Sổ đăng ký không gian (kiểm định va chạm chân đế & ranh giới đất-nước cho MỌI vật thể!)
    this.vatDat = [];
    this._duongPts = [];
    this._senPts = [];
  }

  _g(geo) { this.geos.push(geo); return geo; }
  _m(mat) { this.mats.push(mat); return mat; }
  _tx(tex) { this.texs.push(tex); return tex; }

  _matClay(hex, rough = 0.85, em = 0x000000, emI = 0) {
    return this._m(new THREE.MeshStandardMaterial({
      color: hex, roughness: rough, metalness: 0.04, flatShading: true,
      emissive: em, emissiveIntensity: emI,
    }));
  }

  // Đăng ký 1 vùng chân đế không gian (wx, wz, rW, loai) để vật thể khác không bao giờ mọc chồng lên!
  _dangKy(wx, wz, rW, loai = 'vat', truNuoc = false) {
    this.vatDat.push({ wx, wz, r: rW, loai, truNuoc });
  }

  // Kiểm tra vị trí (wx, wz, rW) có trống hoàn toàn so với tất cả vật thể đã đặt & không dẫm đường đi/nước không
  _trongCho(wx, wz, rW, o = {}) {
    const pad = o.pad != null ? o.pad : 0.35;
    if (!o.choNuoc && !datLienAnToan(wx, wz, rW * 0.92, o.minH != null ? o.minH : 0.25)) return false;
    for (const v of this.vatDat) {
      if (o.boQua && o.boQua.includes(v.loai)) continue;
      if (Math.hypot(wx - v.wx, wz - v.wz) < rW + v.r + pad) return false;
    }
    if (!o.choDuong) {
      const dr = rW + (o.padDuong != null ? o.padDuong : 0.95);
      for (let i = 0; i < this._duongPts.length; i++) {
        const dp = this._duongPts[i];
        if (Math.hypot(wx - dp[0], wz - dp[1]) < dr) return false;
      }
    }
    if (o.tranhMatTien) {
      // Giữ thông thoáng tầm nhìn phía nam (+z) trước mọi cửa ải & công trình trọng tâm!
      const lx = wx / DAO_W, lz = wz / DAO_W;
      for (const a of DAO_AI) {
        const wCor = a.loai === 'dinh' ? 2.4 : 1.55;
        const dCor = a.loai === 'dinh' ? 2.8 : 2.15;
        if (Math.abs(lx - a.x) < wCor && lz > a.z - 0.25 && lz < a.z + dCor) return false;
      }
      if (Math.abs(lx - DAO_DAC.da.x) < 1.8 && lz > DAO_DAC.da.z - 0.2 && lz < DAO_DAC.da.z + 2.5) return false;
      if (Math.abs(lx - DAO_DAC.bat.x) < 1.3 && lz > DAO_DAC.bat.z - 0.2 && lz < DAO_DAC.bat.z + 1.5) return false;
    }
    return true;
  }

  _themCuaSo(wx, wy, wz, w, h, d, rotY = 0, col = 0xffcf54) {
    const mat = this._m(new THREE.MeshStandardMaterial({
      color: 0x3b261b, emissive: col, emissiveIntensity: 0, roughness: 0.45,
    }));
    const m = new THREE.Mesh(this._g(new THREE.BoxGeometry(w, h, d)), mat);
    m.position.set(wx, wy, wz);
    m.rotation.y = rotY;
    this.s.add(m);
    this.cuaSoDem.push({ mat, col });
    return m;
  }

  // Hoành phi & câu đối tinh tế, đặt đúng trên khung trụ trước mặt tiền những công trình chính cần thiết
  _themBien(wx, wy, wz, ten, cd, o = {}) {
    const sc = o.sc || 1.0, rotY = o.rotY || 0;
    const g = new THREE.Group();
    g.position.set(wx, wy, wz);
    g.rotation.y = rotY;
    const hy = o.hy != null ? o.hy : 1.82 * sc;
    const hz = o.hz != null ? o.hz : 1.18 * sc;

    const bw = (o.bw || 2.18) * sc, bh = (o.bh || 0.72) * sc;
    const texH = this._tx(taoBienTex(ten, 'hoanh', o.nen || '#7c1712', o.vien || '#f7ce52'));
    const matH = this._m(new THREE.MeshStandardMaterial({
      map: texH, emissiveMap: texH, roughness: 0.4, metalness: 0.14,
      emissive: 0xffe09a, emissiveIntensity: 0.12,
    }));
    const matGoBien = this._matClay(0x52210e, 0.62);
    const khung = new THREE.Mesh(this._g(new THREE.BoxGeometry(bw + 0.12, bh + 0.1, 0.12)), matGoBien);
    khung.position.set(0, hy, hz);
    khung.rotation.x = -0.34;
    khung.castShadow = true;
    const matTruoc = new THREE.Mesh(this._g(new THREE.PlaneGeometry(bw, bh)), matH);
    matTruoc.position.set(0, 0, 0.066);
    khung.add(matTruoc);
    g.add(khung);
    this._bienMats.push(matH);

    const dxTru = (o.cdX || bw * 0.48) * sc;
    const zTru = (o.cdZ != null ? o.cdZ : hz - 0.08);
    if (!o.khongTru) {
      const hTru = hy + 0.32;
      const gTru = this._g(new THREE.CylinderGeometry(0.065 * sc, 0.085 * sc, hTru, 6));
      for (const sgn of [-1, 1]) {
        const tru = new THREE.Mesh(gTru, matGoBien);
        tru.position.set(sgn * dxTru, hy - hTru * 0.5 + 0.04, zTru);
        tru.castShadow = true;
        g.add(tru);
      }
    }

    if (cd && cd.length === 2 && !o.khongCD) {
      const cw = (o.cw || 0.42) * sc, ch = (o.ch || 1.22) * sc;
      const cy = (o.cdY != null ? o.cdY : Math.max(0.76 * sc, hy - bh * 0.65 - ch * 0.45));
      for (let k = 0; k < 2; k++) {
        const texC = this._tx(taoBienTex(cd[k], 'caudoi', '#8a1612', '#f7ce52'));
        const matC = this._m(new THREE.MeshStandardMaterial({
          map: texC, emissiveMap: texC, roughness: 0.44, metalness: 0.1,
          emissive: 0xffd888, emissiveIntensity: 0.1,
        }));
        const b = new THREE.Mesh(this._g(new THREE.BoxGeometry(cw + 0.05, ch + 0.06, 0.07)), matGoBien);
        b.position.set(k ? dxTru : -dxTru, cy, zTru + 0.07);
        b.rotation.x = -0.18;
        const p = new THREE.Mesh(this._g(new THREE.PlaneGeometry(cw, ch)), matC);
        p.position.z = 0.04;
        b.add(p);
        g.add(b);
        this._bienMats.push(matC);
      }
    }
    this.s.add(g);
    return g;
  }

  _themQuang(wx, wy, wz, sz, colHex, opNight, ph = 0, flat = false, opDay = 0) {
    let mesh;
    if (flat) {
      const mat = this._m(new THREE.MeshBasicMaterial({
        map: this.quangTex, color: colHex, transparent: true, opacity: opDay,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      mesh = new THREE.Mesh(this._g(new THREE.PlaneGeometry(sz, sz)), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(wx, wy, wz);
    } else {
      const mat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: colHex, transparent: true, opacity: opDay,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      mesh = new THREE.Sprite(mat);
      mesh.scale.set(sz, sz, 1);
      mesh.position.set(wx, wy, wz);
    }
    this.s.add(mesh);
    this.quangDem.push({ mesh, mat: mesh.material, sz, opNight, opDay, ph, flat });
    return mesh;
  }

  mo(w = 400, h = 320, chat = 'thuong') {
    if (this.mo_) return true;
    const cv = document.createElement('canvas');
    cv.id = 'bando3d';
    cv.width = Math.max(4, w);
    cv.height = Math.max(4, h);
    let r;
    try {
      r = new THREE.WebGLRenderer({ canvas: cv, antialias: chat !== 'nhe', alpha: false, stencil: false, powerPreference: 'high-performance' });
    } catch (e) {
      console.warn('bando3d', e);
      return false;
    }
    r.setPixelRatio(1);
    r.setSize(cv.width, cv.height, false);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.06;
    r.shadowMap.enabled = chat !== 'nhe';
    if (r.shadowMap.enabled) r.shadowMap.type = THREE.PCFShadowMap;

    const s = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, cv.width / Math.max(1, cv.height), 0.8, 260);
    this.r = r; this.cv = cv; this.s = s; this.cam = cam; this.w = cv.width; this.h = cv.height;

    this.hatTex = this._tx(taoHatTex('hat'));
    this.bongTex = this._tx(taoHatTex('bong'));
    this.quangTex = this._tx(taoHatTex('quang'));
    this.tiaTex = this._tx(taoHatTex('tia'));
    this.clayTex = this._tx(taoVanClay());

    this.hemi = new THREE.HemisphereLight(0xeefbff, 0xb6864c, 1.6);
    this.sun = new THREE.DirectionalLight(0xfff5d4, 3.3);
    this.sun.position.set(-20, 38, 24);
    if (r.shadowMap.enabled) {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      Object.assign(this.sun.shadow.camera, { left: -34, right: 34, top: 32, bottom: -32, near: 2, far: 115 });
      this.sun.shadow.bias = -0.0007;
      this.sun.shadow.normalBias = 0.05;
    }
    this.rim = new THREE.DirectionalLight(0xc4f0ff, 0.58);
    this.rim.position.set(26, 18, -26);
    s.add(this.hemi, this.sun, this.sun.target, this.rim);

    const DEN_VUNG = [
      { x: -3.7, z: 4.6,  dy: 3.0, col: 0xffa634, dist: 16, dayI: 0.0, nightI: 7.5, spd: 3.1, amp: 0.14 },
      { x: -2.0, z: 1.1,  dy: 2.6, col: 0xffbd48, dist: 15, dayI: 0.0, nightI: 6.2, spd: 2.5, amp: 0.12 },
      { x: 5.9,  z: 4.1,  dy: 3.4, col: 0xff7e26, dist: 18, dayI: 0.0, nightI: 8.8, spd: 4.6, amp: 0.18 },
      { x: 3.4,  z: 1.6,  dy: 2.4, col: 0x52f2dc, dist: 15, dayI: 0.0, nightI: 6.5, spd: 2.2, amp: 0.16 },
      { x: 1.8,  z: -3.5, dy: 2.8, col: 0xff4614, dist: 18, dayI: 1.8, nightI: 9.2, spd: 5.2, amp: 0.22 },
      { x: -6.5, z: -2.1, dy: 3.6, col: 0x7effa2, dist: 16, dayI: 0.0, nightI: 7.2, spd: 2.4, amp: 0.16 },
    ];
    for (const d of DEN_VUNG) {
      const l = new THREE.PointLight(d.col, d.dayI, d.dist, 1.4);
      l.position.set(daoWX(d.x), Math.max(0.3, daoWY(d.x, d.z)) + d.dy, daoWZ(d.z));
      s.add(l);
      this.denVung.push(Object.assign({ light: l, ph: d.x * 0.7 + d.z }, d));
    }

    this.setDen = new THREE.PointLight(0x8fd8ff, 0, 28);
    this.setDen.position.set(daoWX(1.4), daoWY(1.4, -6.3) + 6.2, daoWZ(-6.3));
    s.add(this.setDen);

    // Dựng theo trình tự ưu tiên không gian: Biển & Đất -> 12 Cửa ải & Địa danh đặc biệt (đăng ký chân đế trước!) -> Đường nối sân trước -> Làng, Cây, Núi, Cỏ (kiểm tra chống chồng lấn + đất/nước!)
    const gop = new GopDat();
    const gopSon = new GopDat();
    const M = taoBoMau();

    this._dungBien();
    this._dungDat(gop, M);
    this._dungCacMoc(gop, gopSon, M);
    this._dungDacBiet(gop, gopSon, M);
    this._dungDuong(gop, M);
    this._dungBoBien(gop, M);
    this._dungLangVaThucVat(gop, M);

    const matGop = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.86, metalness: 0.03,
      bumpMap: this.clayTex, bumpScale: 0.04,
    }));
    const meshGop = new THREE.Mesh(this._g(gop.xuat()), matGop);
    meshGop.castShadow = true;
    meshGop.receiveShadow = true;
    this.s.add(meshGop);

    if (gopSon.P.length > 0) {
      const matSon = this._m(new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 0.34, metalness: 0.18,
        bumpMap: this.clayTex, bumpScale: 0.018,
      }));
      const meshSon = new THREE.Mesh(this._g(gopSon.xuat()), matSon);
      meshSon.castShadow = true;
      meshSon.receiveShadow = true;
      this.s.add(meshSon);
    }
    huyBoMau(M);

    this._dungGoiY();
    this._dungSao();
    this._dungTrang();
    this._dungTiaSang();
    this._dungMay();
    this._dungChim();
    this._dungDenTroi();
    this._dungThoiTiet();
    this._dungDomDomDem();

    this.troiCur = Object.assign({}, daoTroi(12, 0));
    this.nightF = 0;
    this._apTroi(this.troiCur, 1);

    cv.addEventListener('webglcontextlost', e => {
      if (e.preventDefault) e.preventDefault();
      this.mo_ = 0;
    });

    this.mo_ = 1;
    return true;
  }

  _dungBien() {
    const geo = this._g(new THREE.PlaneGeometry(240, 240, 28, 28));
    geo.rotateX(-Math.PI / 2);
    this.bienMat = this._m(new THREE.MeshStandardMaterial({
      color: 0x128fc0, roughness: 0.22, metalness: 0.16, flatShading: true,
    }));
    this.bien = new THREE.Mesh(geo, this.bienMat);
    this.bien.position.y = -0.14;
    this.bien.receiveShadow = true;
    this.s.add(this.bien);
    const p = geo.attributes.position;
    this.bienY0 = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) this.bienY0[i] = p.getY(i);

    const N = 60, pos = new Float32Array(N * 3), phs = new Float32Array(N);
    let sd = 9001;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      let x = 0, z = 0;
      for (let tr = 0; tr < 20; tr++) {
        const a = R() * Math.PI * 2, rad = 11.4 + R() * 19.0;
        x = Math.cos(a) * rad * 1.18; z = Math.sin(a) * rad * 0.94;
        if (daoCao(x, z) < -0.25) break;
      }
      pos[i * 3] = daoWX(x); pos[i * 3 + 1] = 0.04; pos[i * 3 + 2] = daoWZ(z);
      phs[i] = R() * 6.28;
    }
    const gL = this._g(new THREE.BufferGeometry());
    gL.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    gL.setAttribute('aPh', new THREE.BufferAttribute(phs, 1));
    this.bienLapMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(0xfff7d6) }, uOp: { value: 0.72 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aPh;uniform float uT;varying float vA;void main(){vA=.25+.75*pow(.5+.5*sin(uT*3.2+aPh),3.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((175.+110.*vA)/max(1.,-mv.z),2.5,11.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform vec3 uCol;uniform float uOp;varying float vA;void main(){vec2 p=gl_PointCoord-vec2(.5);float r=length(p);if(r>.5)discard;float st=max(exp(-abs(p.x)*14.)*exp(-abs(p.y)*3.2),exp(-abs(p.y)*14.)*exp(-abs(p.x)*3.2));float a=(smoothstep(.5,.05,r)*.45+st*.85)*vA*uOp;gl_FragColor=vec4(uCol,a);}',
    }));
    this.bienLap = new THREE.Points(gL, this.bienLapMat);
    this.s.add(this.bienLap);
  }

  _dungDat(gop, M) {
    // Địa hình đảo rộng lớn 72 x 62 đơn vị, lưới 116 x 98 sắc nét bờ biển uốn lượn, vịnh biển, bãi bồi & núi non phân tầng!
    const geo = this._g(new THREE.PlaneGeometry(72, 62, 116, 98));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const C = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i), wz = pos.getZ(i);
      const x = wx / DAO_W, z = wz / DAO_W;
      const h = daoCao(x, z), wy = h * DAO_H;
      pos.setY(i, wy);

      const nw = daoNuocInfo(x, z);
      const dThan = Math.hypot(x - 1.8, z + 3.5);
      const dRuong = Math.hypot(x + 6.0, z - 1.9);
      const dCong = Math.hypot(x + 3.7, z - 4.6);
      const dDinh = Math.hypot(x - 5.9, z - 4.1);
      const dDa = Math.hypot(x + 6.5, z + 2.1);
      const dMay = Math.hypot(x + 2.5, z + 4.6);
      const dSam = Math.hypot(x - 1.4, z + 6.3);
      const dLay = Math.hypot(x - 1.4, z - 4.6);

      if (h < -0.02) {
        C.setHex(0x136a84);
      } else if (nw.nuoc && nw.loai !== 'bien') {
        C.setHex(nw.loai === 'sen' ? 0x24b4a8 : 0x29a6c2);
      } else if (h < 0.24) {
        // Bãi cát vàng ven vịnh mịn tự nhiên; chân núi phía bắc là bờ đá bazan
        C.setHex(z < -2.2 ? 0x615b70 : x > -0.2 ? 0xf7e09e : 0xedd392);
      } else if (z < -1.2 - Math.sin(x * 0.42) * 0.42) {
        // Vùng núi bắc Đỉnh Sấm Khan
        if (dThan < 1.85) {
          const khe = Math.sin(x * 4.5 + z * 3.8) > 0.62 && dThan < 1.35;
          C.setHex(khe ? 0xe04a16 : 0x352c36);
        } else if (dSam < 1.75) {
          C.setHex(0x635c7e);
        } else if (dMay < 1.75) {
          C.setHex(0x687990);
        } else if (h > 3.0) {
          C.setHex(0x6f6a86);
        } else if (h > 1.85) {
          C.setHex(0x514e64);
        } else if (h > 1.05) {
          C.setHex(0x415948);
        } else {
          C.setHex(0x3f6e42);
        }
      } else if (x < daoSuoiX(z)) {
        // Vùng Bãi Sương (tây nam)
        if (dDa < 2.15) C.setHex(0x2e7a37);
        else if (dRuong < 1.95) {
          const bac = Math.floor(h * 5.2 + (x + z) * 1.1) & 1;
          C.setHex(bac ? 0xebc43e : 0xd4a428);
        } else if (dCong < 1.35) C.setHex(0xd0764a);
        else C.setHex(h > 0.95 ? 0x3a943b : 0x52b846);
      } else {
        // Vùng Vịnh Nồm (đông nam)
        if (dLay < 1.35) C.setHex(0x8a6d48);
        else if (dDinh < 2.25) {
          const gach = ((Math.floor(wx * 1.25) + Math.floor(wz * 1.25)) & 1);
          C.setHex(gach ? 0xd9734a : 0xc25834); // sân đình & chợ quê lát gạch Bát Tràng đỏ nâu nổi bật
        } else if (Math.hypot(x - 8.1, z - 0.4) < 1.55) C.setHex(0xebd08c);
        else C.setHex(h > 0.85 ? 0x60ae42 : 0x7ac44c);
      }
      const n = Math.sin(x * 2.0 + z * 1.6) * 0.028;
      col[i * 3] = Math.min(1, Math.max(0, C.r + n));
      col[i * 3 + 1] = Math.min(1, Math.max(0, C.g + n));
      col[i * 3 + 2] = Math.min(1, Math.max(0, C.b + n));
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mat = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.88, metalness: 0.02, flatShading: true,
      bumpMap: this.clayTex, bumpScale: 0.045,
    }));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.s.add(mesh);

    // Mặt nước Ao Làng, Đầm Sen, dòng Sông Làng & Lạch Cầu Gió
    const nuocAo = this._m(new THREE.MeshStandardMaterial({
      color: 0x2ec8d8, emissive: 0x104458, emissiveIntensity: 0.06, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.9,
    }));
    const nuocSen = this._m(new THREE.MeshStandardMaterial({
      color: 0x24c2ae, emissive: 0x186e68, emissiveIntensity: 0.08, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.9,
    }));
    this.nuocMats.push(
      { mat: nuocAo, dayC: 0x2ec8d8, nightC: 0x154468, dayE: 0.05, nightE: 0.56 },
      { mat: nuocSen, dayC: 0x24c2ae, nightC: 0x185c70, dayE: 0.06, nightE: 0.72 }
    );
    const ponds = [
      { px: -2.0, pz: 1.1, rx: 1.14 * DAO_W, rz: 0.96 * DAO_W, mat: nuocAo },
      { px: 3.4,  pz: 1.6, rx: 1.2 * DAO_W,  rz: 1.0 * DAO_W,  mat: nuocSen },
    ];
    for (const p of ponds) {
      const y0 = daoWY(p.px, p.pz) + 0.34;
      const m = new THREE.Mesh(this._g(new THREE.CylinderGeometry(1, 1, 0.08, 22)), p.mat);
      m.scale.set(p.rx, 1, p.rz);
      m.position.set(daoWX(p.px), y0, daoWZ(p.pz));
      this.s.add(m);
      const rMat = this._m(new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }));
      const ring = new THREE.Mesh(this._g(new THREE.RingGeometry(0.85, 0.98, 22)), rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(daoWX(p.px), y0 + 0.06, daoWZ(p.pz));
      this.s.add(ring);
      this.songBo.push({ mesh: ring, mat: rMat, base: 1.0, ph: p.px, loai: 'ao' });
    }

    // Dải mặt nước Sông Làng & Lạch Cầu Gió dựng bằng dải lưới liền mạch uốn cong mềm (KHÔNG bị bậc vuông rời rạc!)
    const veDaiNuoc = (z0, z1, steps, fx, halfW, yOff, matW) => {
      const vs = [], uvs = [], is = [];
      for (let k = 0; k <= steps; k++) {
        const t = k / steps, z = z0 + (z1 - z0) * t, x = fx(z);
        const w = typeof halfW === 'function' ? halfW(z) : halfW;
        const y = Math.max(-0.08, daoWY(x, z) + yOff);
        vs.push(daoWX(x) - w, y, daoWZ(z), daoWX(x) + w, y, daoWZ(z));
        uvs.push(0, t * 4, 1, t * 4);
        if (k < steps) {
          const a = k * 2, b = a + 1, c = a + 2, d = a + 3;
          is.push(a, c, b, b, c, d);
        }
      }
      const gR = this._g(new THREE.BufferGeometry());
      gR.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3));
      gR.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      gR.setIndex(is);
      gR.computeVertexNormals();
      const meshR = new THREE.Mesh(gR, matW);
      this.s.add(meshR);
    };
    veDaiNuoc(-1.95, 7.1, 34, daoSuoiX, z => (0.56 + (z > 4.2 ? (z - 4.2) * 0.24 : 0)) * DAO_W, 0.19, nuocAo);
    veDaiNuoc(-1.95, 3.25, 22, z => 8.05 + Math.sin(z * 0.85) * 0.22, 0.52 * DAO_W, 0.18, nuocAo);

    // Cầu gỗ vòm đỏ bắc ngang qua Sông Làng (trụ cắm sâu xuống lòng sông, nối đường chính Bãi Sương <-> Vịnh Nồm!)
    const czC = 3.1, cxC = daoSuoiX(czC), wxC = daoWX(cxC), wzC = daoWZ(czC), wyC = Math.max(0.32, daoWY(cxC, czC));
    gop.them(M.box, 0x7d7670, wxC - 1.65, wyC - 0.05, wzC, 0, 0, 0, 0.65, 1.05, 1.38, 0.1);
    gop.them(M.box, 0x7d7670, wxC + 1.65, wyC - 0.05, wzC, 0, 0, 0, 0.65, 1.05, 1.38, 0.1);
    for (let k = -2; k <= 2; k++) {
      const arch = (1 - (k * k) / 6.5) * 0.38;
      gop.them(M.box, 0x9c5b2e, wxC + k * 0.62, wyC + 0.28 + arch, wzC, 0, 0, -k * 0.09, 0.66, 0.15, 1.25, 0.1);
      for (const dz of [-0.58, 0.58]) {
        gop.them(M.box, 0xc93b26, wxC + k * 0.62, wyC + 0.56 + arch, wzC + dz, 0, 0, -k * 0.09, 0.66, 0.14, 0.09, 0.1);
        gop.them(M.cyl6, 0x6b2816, wxC + k * 0.62, wyC + 0.43 + arch, wzC + dz, 0, 0, 0, 0.09, 0.38, 0.09, 0.1);
      }
      if (Math.abs(k) === 1) {
        gop.them(M.cyl6, 0x5c361d, wxC + k * 0.62, wyC - 0.28, wzC, 0, 0, 0, 0.22, 1.15, 0.22, 0.1);
      }
    }
    this._dangKy(wxC, wzC, 2.0, 'cau', true);
    for (const dx of [-1.42, 1.42]) {
      const denC = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.14, 7, 6)), this._matClay(0xffb838, 0.3, 0xff9a1c, 1.0));
      denC.position.set(wxC + dx, wyC + 0.84, wzC + 0.58);
      this.s.add(denC);
      this._themQuang(wxC + dx, wyC + 0.88, wzC + 0.58, 2.4, 0xffa832, 0.82, dx * 3, false);
    }
    this._themQuang(wxC, wyC + 0.38, wzC, 4.6, 0xffaa38, 0.46, 3.1, true);

    // Đèn hoa đăng nằm GỌN TRONG LÒNG AO LÀNG & ĐẦM SEN (bán kính quỹ đạo luôn < bán kính hồ - lề!)
    const gHoaDang = this._g(new THREE.ConeGeometry(0.19, 0.18, 6));
    for (const [cx, cz, rad, n, col] of [[-2.0, 1.1, 1.65, 5, 0xffd258], [3.4, 1.6, 1.75, 6, 0xff9ec8]]) {
      const y0 = daoWY(cx, cz) + 0.44;
      for (let k = 0; k < n; k++) {
        const grp = new THREE.Group();
        const canh = new THREE.Mesh(gHoaDang, this._m(new THREE.MeshBasicMaterial({ color: col })));
        canh.rotation.x = Math.PI;
        const loi = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.09, 6, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xfff8d6 })));
        loi.position.y = 0.06;
        const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
          map: this.quangTex, color: col, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false,
        })));
        hal.scale.set(1.1, 1.1, 1); hal.position.y = 0.08;
        grp.add(canh, loi, hal);
        grp.position.set(daoWX(cx), y0, daoWZ(cz));
        grp.visible = false;
        this.s.add(grp);
        this.hoaDang.push({ grp, cx: daoWX(cx), cz: daoWZ(cz), y0, rad: rad * (0.72 + (k % 2) * 0.16), ang: k * Math.PI * 2 / n, spd: (k % 2 ? 1 : -1) * (0.28 + (k % 3) * 0.08) });
      }
    }
  }

  // 12 cửa vào ải quy hoạch thoáng đãng theo địa hình, đăng ký bán kính chân đế rõ ràng, tiết chế biển hiệu chỉ gắn công trình chính!
  _dungCacMoc(gop, gopSon, M) {
    const mDo = this._matClay(0xd93628), mVang = this._matClay(0xe8b948), mGo = this._matClay(0x6e3d20),
      mLa = this._matClay(0x45a342), mMay = this._matClay(0xf3f7fc, 0.95),
      mSuong = this._m(new THREE.MeshLambertMaterial({ color: 0xe3eef4, transparent: true, opacity: 0.86 }));
    const gDen = this._g(new THREE.SphereGeometry(0.18, 8, 6));
    const gFog = this._g(new THREE.IcosahedronGeometry(0.86, 1));

    DAO_AI.forEach((m, i) => {
      const wx = daoWX(m.x), wz = daoWZ(m.z);
      const isWaterStage = m.loai === 'ao' || m.loai === 'sen' || m.loai === 'cau' || m.loai === 'lay';
      const { wy, mongH } = isWaterStage
        ? { wy: Math.max(0.24, daoWY(m.x, m.z)), mongH: 0.9 }
        : caoNenDat(wx, wz, m.loai === 'dinh' ? 4.4 : 2.8, m.loai === 'dinh' ? 2.6 : 2.2);

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      // Đăng ký chân đế chuẩn cho từng công trình để không vật thể nào mọc đè lên
      const fpR = m.loai === 'dinh' ? 3.8 : m.loai === 'cau' ? 2.75 : m.boss ? 2.6 : 2.35;
      this._dangKy(wx, wz, fpR, 'moc', isWaterStage);

      // Nền sân gạch/thềm đá ăn sâu xuống đất (không hở móng)
      if (!isWaterStage) {
        const cNen = m.boss ? 0xd99b38 : m.a === 2 ? 0x7a7488 : m.a === 1 ? 0xd2764e : 0xcfa574;
        gop.them(M.cyl10, cNen, wx, wy + 0.1 - mongH * 0.5, wz, 0, 0, 0, m.boss ? 3.3 : 2.8, mongH, m.boss ? 3.3 : 2.8, 0.1);
        if (m.boss) gopSon.them(M.cyl10, 0xf2c849, wx, wy + 0.12, wz, 0, 0, 0, 3.5, 0.12, 3.5, 0.08);
      }

      const prop = new THREE.Group();
      if (m.loai === 'co') {
        // Ải 0 — BỜ CỎ: Cổng tre đầu làng mái lá thoáng đãng + đụn rơm + diều giấy đỏ (KHÔNG gắn biển lớn rườm rà!)
        for (const sx of [-1.05, 1.05]) {
          gop.them(M.cyl6, 0x6b9c42, wx + sx, wy + 1.05, wz, 0, 0, 0, 0.18, 2.25, 0.18, 0.1);
        }
        gop.maiCong(wx, wy + 1.98, wz, 2.95, 1.15, 0.78, 0xdca840, 0x8f6424, 0, false);
        veDunRom(gop, M, wx - 1.85, daoWY((wx - 1.85) / DAO_W, (wz - 0.8) / DAO_W), wz - 0.8, 1.0);
        const dieuG = new THREE.Group();
        dieuG.position.set(0.45, 3.15, -0.35);
        const canh = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.62, 0.16, 4)), mDo);
        canh.rotation.set(0.55, 0.4, 0.2); canh.scale.set(1.3, 1, 0.85);
        const duoi = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.11, 0.88, 0.05)), mVang);
        duoi.position.set(0, -0.52, 0.14); duoi.rotation.z = 0.25;
        dieuG.add(canh, duoi);
        this.hoatVat.push({ k: 'dieu', obj: dieuG, y0: 3.15, ph: 0.4 });
        prop.add(dieuG);
        this._themQuang(wx, wy + 0.24, wz, 4.4, 0xffbe4a, 0.46, i, true);
      } else if (m.loai === 'ruong') {
        // Ải 1 — RUỘNG CẠN: Nhà tranh 3 gian rộng rãi, sân phơi thóc vàng & đụn rơm (tự nhiên, không lạm dụng biển hiệu)
        veNhaDan(gop, M, wx, wz - 0.35, 0, 'tranh', 1.38, (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry));
        veDunRom(gop, M, wx + 1.95, daoWY((wx + 1.95) / DAO_W, (wz + 0.1) / DAO_W), wz + 0.1, 1.12);
        veDunRom(gop, M, wx - 1.95, daoWY((wx - 1.95) / DAO_W, (wz + 0.15) / DAO_W), wz + 0.15, 0.9);
        gop.them(M.cyl10, 0xf2cb44, wx, wy + 0.16, wz + 0.95, 0, 0, 0, 1.25, 0.08, 1.25, 0.06);
        this._themQuang(wx, wy + 0.24, wz + 0.4, 4.6, 0xffb83c, 0.55, i, true);
      } else if (m.loai === 'cong') {
        // Ải 2 — CỔNG GẠCH: Cổng Tam Quan làng quê 2 tầng mái cong uy nghi + Hoành Phi & Câu Đối (công trình trọng tâm!)
        for (const [tx, th] of [[-1.4, 1.68], [-0.6, 2.2], [0.6, 2.2], [1.4, 1.68]]) {
          gop.them(M.box, 0xc74e32, wx + tx, wy + th * 0.5 + 0.06, wz, 0, 0, 0, 0.38, th + 0.3, 0.44, 0.1);
          gop.them(M.box, 0x8f341f, wx + tx, wy + 0.18, wz, 0, 0, 0, 0.5, 0.36, 0.56, 0.1);
        }
        gop.maiCong(wx - 1.0, wy + 1.7, wz, 1.38, 1.18, 0.6, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx + 1.0, wy + 1.7, wz, 1.38, 1.18, 0.6, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.22, wz, 2.22, 1.38, 0.9, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.9, wz, 1.38, 0.95, 0.6, 0xd44528, 0xf2c646, 0, true);
        for (const dx of [-0.98, 0.98]) {
          const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 8, 6)), this._matClay(0xff4a24, 0.35, 0xff7a1c, 0.9));
          dl.position.set(dx, 1.44, 0.38); dl.scale.set(0.9, 1.25, 0.9);
          this.hoatVat.push({ k: 'den', obj: dl, ph: dx * 3 });
          prop.add(dl);
          this._themQuang(wx + dx, wy + 1.48, wz + 0.4, 2.5, 0xff9a2e, 0.88, i + dx, false);
        }
        const co = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.56, 0.28, 0.04)), mDo);
        co.position.set(0.28, 3.6, 0);
        this.hoatVat.push({ k: 'co', obj: co, ph: 1.2 });
        prop.add(co);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.06, hy: 1.98, hz: 1.06, cdX: 1.02, cdY: 1.02, cdZ: 0.98 });
        this._themQuang(wx, wy + 0.24, wz + 0.3, 6.4, 0xff9e32, 0.68, i, true);
      } else if (m.loai === 'ao') {
        // Ải 3 (TRÙM) — AO LÀNG: Thủy Đình 2 tầng dựng trên trụ đá giữa hồ + cầu gỗ son nối ra bờ nam khô ráo + Hoành Phi!
        gop.them(M.cyl8, 0x87807a, wx, wy + 0.08, wz, 0, 0, 0, 2.35, 1.15, 2.35, 0.1);
        for (let k = 0; k < 6; k++) {
          const ag = k * Math.PI / 3 + 0.25;
          gopSon.them(M.cyl6, 0xb82b1e, wx + Math.cos(ag) * 0.86, wy + 1.22, wz + Math.sin(ag) * 0.86, 0, 0, 0, 0.15, 1.38, 0.15, 0.1);
        }
        gop.maiCong(wx, wy + 1.84, wz, 2.75, 2.55, 0.94, 0xd6482b, 0xf5cb48, 0, true);
        gop.maiCong(wx, wy + 2.58, wz, 1.75, 1.65, 0.78, 0xd6482b, 0xf5cb48, 0, true);
        gopSon.them(M.ico0, 0xf7ce4c, wx, wy + 3.48, wz, 0, 0, 0, 0.28, 0.42, 0.28, 0.08);
        // Cầu gỗ đỏ có trụ cắm xuống đáy hồ nối Thủy Đình ra đúng sân bờ nam
        gop.them(M.box, 0x8c4e28, wx, wy + 0.52, wz + 1.85, 0, 0, 0, 0.98, 0.14, 2.15, 0.1);
        for (const dz of [1.25, 2.15]) gop.them(M.cyl6, 0x5c341d, wx, wy + 0.05, wz + dz, 0, 0, 0, 0.18, 0.95, 0.18, 0.1);
        for (const dx of [-0.46, 0.46]) gopSon.them(M.box, 0xc93b26, wx + dx, wy + 0.74, wz + 1.85, 0, 0, 0, 0.08, 0.26, 2.15, 0.1);
        this._themCuaSo(wx, wy + 1.18, wz, 0.82, 0.68, 0.82, 0, 0xffd65c);
        this._themBien(wx, wy, wz, m.ten, null, { sc: 1.02, hy: 1.85, hz: 1.75, khongCD: 1 });
        this._themQuang(wx, wy + 1.38, wz, 4.0, 0xffc64a, 0.85, i, false);
        this._themQuang(wx, wy + 0.4, wz, 6.4, 0xffb236, 0.58, i, true);
      } else if (m.loai === 'lay') {
        // Ải 4 — BÃI LẦY: Bến nước sàn gỗ 4 cọc cắm chắc xuống bờ sông (KHÔNG dùng bệ đất tròn!) + guồng tre nhúng nước!
        gop.them(M.box, 0x87542e, wx - 0.18, wy + 0.36, wz, 0, 0.14, 0, 2.55, 0.18, 1.75, 0.1);
        gop.them(M.box, 0x6b4022, wx + 0.95, wy + 0.2, wz - 0.45, 0.24, 0.14, 0, 0.95, 0.22, 1.05, 0.1); // cầu thang gỗ nối bờ đất!
        for (const sx of [-1.15, 0.72]) for (const sz of [-0.68, 0.68]) {
          gop.them(M.cyl6, 0x5c361d, wx + sx, wy + 0.45, wz + sz, 0, 0, 0, 0.15, 2.55, 0.15, 0.1);
        }
        gop.maiCong(wx - 0.18, wy + 1.66, wz, 2.35, 1.8, 0.74, 0xc45430, 0x8f341c, 0.14, true);
        const guong = new THREE.Group();
        guong.position.set(-1.62, 0.72, 0.12);
        guong.add(new THREE.Mesh(this._g(new THREE.TorusGeometry(0.82, 0.075, 6, 14)), mGo));
        for (let k = 0; k < 6; k++) {
          const nan = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.64, 0.07, 0.12)), mGo);
          nan.rotation.z = k * Math.PI / 6;
          guong.add(nan);
        }
        this.hoatVat.push({ k: 'guong', obj: guong, ph: 0 });
        prop.add(guong);
        for (let k = 0; k < 4; k++) {
          const lau = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.04, 0.06, 1.15, 5)), mLa);
          lau.position.set(1.25 + k * 0.2, 0.56, (k % 2 ? 0.55 : -0.55));
          lau.rotation.z = (k - 1.5) * 0.14;
          this.hoatVat.push({ k: 'tre', obj: lau, ph: k * 1.1 });
          prop.add(lau);
        }
        this._themQuang(wx, wy + 0.32, wz, 4.4, 0x62e8d4, 0.45, i, true);
      } else if (m.loai === 'sen') {
        // Ải 5 — ĐẦM SEN: Chùa Một Cột trên trụ đá cắm giữa hồ + cầu đá ra bờ nam + hoa sen nằm GỌN TRONG LÒNG ĐẦM SEN!
        gop.them(M.cyl10, 0x8a827c, wx, wy + 0.22, wz, 0, 0, 0, 0.88, 1.95, 0.88, 0.1);
        gop.them(M.box, 0x6b3a1e, wx, wy + 1.24, wz, 0, 0, 0, 1.8, 0.22, 1.8, 0.1);
        gop.them(M.box, 0x9c281c, wx, wy + 1.74, wz, 0, 0, 0, 1.4, 0.84, 1.4, 0.1);
        gop.maiCong(wx, wy + 2.16, wz, 2.58, 2.58, 0.96, 0xcf4228, 0xf2ca48, 0, true);
        gopSon.them(M.ico0, 0xf7ce4c, wx, wy + 3.2, wz, 0, 0, 0, 0.28, 0.42, 0.28, 0.08);
        gop.them(M.box, 0x9a948e, wx, wy + 0.72, wz + 1.75, 0.28, 0, 0, 0.84, 0.2, 2.05, 0.1);
        // 6 cụm sen hồng đặt strictly trong lòng nước Đầm Sen (đã kiểm tra bán kính < r hồ!)
        const SEN_POS = [[-1.65, 0.55, 1.28], [1.68, -0.45, 1.22], [1.18, 1.05, 1.08], [-1.32, -0.95, 1.15], [1.45, 0.48, 0.98], [-0.45, -1.32, 1.05]];
        for (const [lx, lz, sc0] of SEN_POS) {
          const sxW = wx + lx, szW = wz + lz;
          if (!daoNuocInfo(sxW / DAO_W, szW / DAO_W).nuoc) continue;
          this._senPts.push([sxW, szW]);
          const la = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.42 * sc0, 0.42 * sc0, 0.07, 10)), mLa);
          la.position.set(lx, 0.36, lz);
          const hoaMat = this._m(new THREE.MeshStandardMaterial({
            color: 0xff8ab8, emissive: 0xff6ad2, emissiveIntensity: 0.08, roughness: 0.42, flatShading: true,
          }));
          const hoa = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.22 * sc0, 0.34 * sc0, 6)), hoaMat);
          hoa.position.set(lx, 0.54, lz);
          this.hoaSenDem.push(hoaMat);
          prop.add(la, hoa);
        }
        this._themCuaSo(wx, wy + 1.72, wz + 0.72, 0.56, 0.46, 0.06, 0, 0xffd268);
        this._themBien(wx, wy, wz, m.ten, null, { sc: 1.0, hy: 1.92, hz: 1.78, khongCD: 1 });
        this._themQuang(wx, wy + 0.4, wz, 6.8, 0x52f2dc, 0.64, i, true);
        this._themQuang(wx, wy + 1.38, wz, 3.6, 0xff82cf, 0.74, i + 1, false);
      } else if (m.loai === 'dinh') {
        // Ải 6 — SÂN ĐÌNH: Đại Đình 5 gian mái cong cực hoành tráng + sân gạch Bát Tràng đỏ rộng rãi + Phố Chợ Quê sầm uất 4 gian!
        gop.them(M.box, 0x91887c, wx, wy + 0.2 - mongH * 0.5, wz - 0.9, 0, 0, 0, 4.5, mongH + 0.22, 2.65, 0.1);
        gop.them(M.box, 0x7c746a, wx, wy + 0.3, wz - 0.9, 0, 0, 0, 4.05, 0.22, 2.3, 0.1);
        gop.them(M.box, 0x6b3a1c, wx, wy + 1.02, wz - 1.02, 0, 0, 0, 3.55, 1.28, 1.68, 0.1);
        for (let c = -2; c <= 2; c++) {
          gopSon.them(M.cyl6, 0xb82b1e, wx + c * 0.78, wy + 1.02, wz + 0.06, 0, 0, 0, 0.16, 1.36, 0.16, 0.1);
        }
        gop.maiCong(wx, wy + 1.66, wz - 0.8, 4.9, 3.0, 1.32, 0xd44026, 0xf2c846, 0, true);
        gop.maiCong(wx, wy + 2.66, wz - 0.8, 2.75, 1.6, 0.7, 0xd44026, 0xf2c846, 0, true);
        gopSon.them(M.ico0, 0xffd24a, wx, wy + 3.48, wz - 0.8, 0, 0, 0, 0.35, 0.35, 0.35, 0.08);
        this._themCuaSo(wx, wy + 0.96, wz - 0.16, 1.28, 0.74, 0.08, 0, 0xffc642);
        // Phố Chợ Quê 4 gian lều cân đối hai bên sân gạch Bát Tràng khô ráo (d >= 1.85, 0 chồng lấn!), mở lối thẳng rộng chính giữa vào Đại Đình!
        const CHO_GIAN = [
          [wx - 2.65, wz + 0.95,  0.28, 0.92, [0xe84830, 0xf2c238, 0x52b046], 0xe2b148],
          [wx - 2.45, wz + 2.85,  0.14, 0.9,  [0xff8c2b, 0xffe488, 0xd63e52], 0xd9663c],
          [wx + 2.45, wz + 0.85, -0.28, 0.92, [0x4cb548, 0xf7b838, 0xc85236], 0x3b789c],
          [wx + 2.15, wz + 2.7,  -0.14, 0.9,  [0xef6c48, 0x72c852, 0xf2d04c], 0xe2b148],
        ];
        for (const [gx, gz, ry, sc0, mh, mm] of CHO_GIAN) {
          if (datLienAnToan(gx, gz, 0.78, 0.2)) {
            veLeuCho(gop, M, gx, gz, ry, sc0, mh, mm);
            this._dangKy(gx, gz, 0.88, 'cho');
          }
        }
        this._themBien(wx - 2.55, wy, wz + 3.45, 'CHỢ QUÊ', null, { sc: 0.72, hy: 1.32, hz: 0.22, rotY: 0.12, khongCD: 1, nen: '#6b2814' });
        for (const dx of [-1.85, 1.85]) {
          gop.them(M.cyl6, 0x6b3a1e, wx + dx, wy + 1.18, wz + 0.65, 0, 0, 0, 0.08, 2.45, 0.08, 0.1);
          const laC = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.38, 0.88, 0.05)), dx < 0 ? mDo : mVang);
          laC.position.set(dx + 0.2, 1.8, 0.65);
          this.hoatVat.push({ k: 'co', obj: laC, ph: dx * 2 });
          prop.add(laC);
        }
        const lua = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.28, 0.58, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffa62b })));
        lua.position.set(0, 0.42, 1.58);
        this.hoatVat.push({ k: 'lua', obj: lua, ph: 0.7 });
        prop.add(lua);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.14, hy: 1.92, hz: 1.22, cdX: 1.52, cdY: 1.02, cdZ: 1.14 });
        this._themQuang(wx, wy + 0.75, wz + 1.55, 4.0, 0xff8424, 0.92, i, false, 0.18);
        this._themQuang(wx, wy + 0.26, wz + 0.6, 8.4, 0xff8c28, 0.74, i, true);
      } else if (m.loai === 'cau') {
        // Ải 7 (TRÙM) — CẦU GIÓ: Cầu Ngói cổ 5 nhịp mái cong bắc qua lạch nước ven mũi đất đông (trụ đá cắm sâu xuống đáy nước!) + Hoành Phi!
        for (let k = -2; k <= 2; k++) {
          const arch = (1 - (k * k) / 6.5) * 0.44;
          gop.them(M.box, 0x8a522c, wx + k * 0.82, wy + 0.46 + arch, wz, 0, 0, -k * 0.08, 0.88, 0.22, 1.5, 0.1);
          for (const dz of [-0.68, 0.68]) {
            gopSon.them(M.cyl6, 0xb82b1e, wx + k * 0.82, wy + 1.02 + arch, wz + dz, 0, 0, 0, 0.12, 1.14, 0.12, 0.1);
          }
          if (Math.abs(k) === 1 || Math.abs(k) === 2) {
            gop.them(M.cyl6, 0x6b645c, wx + k * 0.82, wy - 0.12, wz, 0, 0, 0, 0.32, 1.35, 0.32, 0.1);
          }
        }
        gop.maiCong(wx, wy + 1.7, wz, 4.55, 2.0, 1.05, 0xd44026, 0xf2c846, 0, true);
        this._themBien(wx, wy, wz, m.ten, null, { sc: 1.02, hy: 1.86, hz: 1.44, khongCD: 1 });
        this._themQuang(wx, wy + 1.18, wz, 3.8, 0xffc64a, 0.84, i, false);
        this._themQuang(wx, wy + 0.3, wz, 6.2, 0xffb438, 0.56, i, true);
      } else if (m.loai === 'vach') {
        // Ải 8 — VÁCH DÊ: Sơn Môn cổng đá mái ngói rêu phong tựa vách núi + bậc thang đá (giữ vẻ hoang sơ, không treo biển lớn!)
        gop.them(M.cone6, 0x565066, wx - 1.55, wy + 1.2, wz - 0.65, 0.12, 0.6, 0, 2.0, 3.1, 1.7, 0.16);
        gop.them(M.cone6, 0x645d74, wx + 1.65, wy + 0.95, wz - 0.55, -0.1, 1.5, 0, 1.7, 2.4, 1.5, 0.16);
        for (const sx of [-0.82, 0.82]) {
          gop.them(M.box, 0x767082, wx + sx, wy + 0.95, wz + 0.12, 0, 0, 0, 0.46, 2.15, 0.54, 0.12);
        }
        gop.maiCong(wx, wy + 1.94, wz + 0.12, 2.75, 1.42, 0.84, 0x4f685a, 0x9aa490, 0, true);
        for (let b = 0; b < 3; b++) gop.them(M.box, 0x8a8496, wx, wy + 0.06 + b * 0.12, wz + 0.78 + (2 - b) * 0.36, 0, 0, 0, 1.6, 0.36, 0.4, 0.1);
        const duoc = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.18, 0.42, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xff8828 })));
        duoc.position.set(1.22, 1.28, 0.6);
        this.hoatVat.push({ k: 'lua', obj: duoc, ph: 2.1 });
        prop.add(duoc);
        this._themQuang(wx + 1.22, wy + 1.32, wz + 0.6, 2.8, 0xff7b22, 0.82, i, false, 0.15);
      } else if (m.loai === 'than') {
        // Ải 9 — RỪNG THAN: Cổ Miếu Lò Rèn giữa hố than núi lửa & khe dung nham rực lửa (không gắn biển lớn gây rối)
        gop.them(M.box, 0x3f363c, wx, wy + 0.84, wz - 0.35, 0, 0, 0, 2.15, 1.65, 1.6, 0.12);
        gop.maiCong(wx, wy + 1.56, wz - 0.35, 2.95, 2.3, 0.9, 0x542c24, 0xd45a28, 0, true);
        for (const [tx, tz, h0] of [[-1.78, 0.35, 1.9], [1.78, -0.45, 1.6], [-1.25, -1.2, 1.5]]) {
          gop.doan(wx + tx, wy - 0.2, wz + tz, wx + tx * 1.08, wy + h0, wz + tz, 0.22, 0.08, 0x2c242a, 6);
        }
        const mLava = this._m(new THREE.MeshStandardMaterial({
          color: 0xff5a1a, emissive: 0xff3b08, emissiveIntensity: 1.15, roughness: 0.38, flatShading: true,
        }));
        const than = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.46, 0)), mLava);
        than.position.set(0.08, 0.38, 0.74); than.scale.set(1.35, 0.72, 1.2);
        const khe1 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.9, 0.08, 0.2)), mLava);
        khe1.position.set(0, 0.18, 0.68); khe1.rotation.y = 0.55;
        const khe2 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.5, 0.07, 0.16)), mLava);
        khe2.position.set(-0.48, 0.16, 0.12); khe2.rotation.y = -0.82;
        this.dungNham.push(mLava);
        prop.add(than, khe1, khe2);
        this._themCuaSo(wx, wy + 0.84, wz + 0.46, 0.68, 0.52, 0.06, 0, 0xff6a1c);
        this._themQuang(wx, wy + 0.28, wz + 0.5, 8.0, 0xff4c12, 0.88, i, true, 0.32);
        this._themQuang(wx + 0.08, wy + 0.68, wz + 0.74, 4.0, 0xff621c, 0.94, i, false, 0.35);
      } else if (m.loai === 'may') {
        // Ải 10 — ĐƯỜNG MÂY: Chùa cổ 3 tầng mái cong thanh tịnh trên gò cao bán đảo phía bắc + Hoành Phi chùa!
        gop.them(M.box, 0x91899c, wx, wy + 0.16 - mongH * 0.4, wz - 0.2, 0, 0, 0, 2.7, mongH + 0.32, 2.35, 0.1);
        gop.them(M.box, 0xf0dfbc, wx, wy + 0.9, wz - 0.2, 0, 0, 0, 1.9, 0.98, 1.6, 0.08);
        gop.maiCong(wx, wy + 1.38, wz - 0.2, 2.95, 2.5, 0.8, 0xcf462c, 0xf2c848, 0, true);
        gop.them(M.box, 0xefe0c0, wx, wy + 2.06, wz - 0.2, 0, 0, 0, 1.32, 0.66, 1.16, 0.08);
        gop.maiCong(wx, wy + 2.38, wz - 0.2, 2.15, 1.9, 0.7, 0xcf462c, 0xf2c848, 0, true);
        gop.maiCong(wx, wy + 3.0, wz - 0.2, 1.32, 1.2, 0.58, 0xcf462c, 0xf2c848, 0, true);
        gopSon.them(M.ico0, 0xffd64e, wx, wy + 3.68, wz - 0.2, 0, 0, 0, 0.26, 0.44, 0.26, 0.08);
        for (const [cx, cy, cz, r0] of [[-1.45, 0.48, 0.55, 0.46], [1.45, 0.56, 0.35, 0.5], [-0.45, 0.42, 1.22, 0.4]]) {
          const cu = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), mMay);
          cu.position.set(cx, cy, cz);
          prop.add(cu);
        }
        this._themCuaSo(wx, wy + 0.9, wz + 0.62, 0.56, 0.48, 0.06, 0, 0xffe07a);
        this._themBien(wx, wy, wz, m.ten, null, { sc: 0.98, hy: 1.56, hz: 1.5, khongCD: 1, nen: '#263f66' });
        this._themQuang(wx, wy + 1.0, wz, 5.0, 0x8cc8ff, 0.68, i, false);
      } else if (m.loai === 'sam') {
        // Ải 11 (TRÙM) — ĐỈNH SẤM: Đền Thượng 2 tầng uy nghi trên đỉnh núi cao nhất + Hoành Phi & Câu Đối + tinh thể sấm & tia sét 3D!
        gop.them(M.cyl8, 0x726a84, wx, wy + 0.2 - mongH * 0.4, wz, 0, 0, 0, 3.8, mongH + 0.42, 3.8, 0.12);
        for (const sx of [-1.3, 1.3]) {
          gop.them(M.cyl8, 0x5c556e, wx + sx, wy + 1.52, wz - 0.15, 0, 0, 0, 0.4, 2.45, 0.4, 0.12);
          gopSon.them(M.ico0, 0xffd64e, wx + sx, wy + 2.84, wz - 0.15, 0, 0, 0, 0.34, 0.5, 0.34, 0.08);
        }
        gop.them(M.box, 0x4f485e, wx, wy + 1.22, wz - 0.58, 0, 0, 0, 2.55, 1.5, 1.6, 0.12);
        gop.maiCong(wx, wy + 1.98, wz - 0.58, 3.8, 2.65, 1.08, 0x4a3b68, 0xf5cc4a, 0, true);
        gop.maiCong(wx, wy + 2.9, wz - 0.58, 2.25, 1.7, 0.8, 0x4a3b68, 0xf5cc4a, 0, true);
        const set = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.46, 0)), this._matClay(0xffe45c, 0.22, 0xffcf22, 1.35));
        set.scale.set(0.82, 1.55, 0.82);
        set.position.set(0, 1.6, 0.68);
        const vongS = new THREE.Mesh(
          this._g(new THREE.TorusGeometry(0.9, 0.055, 6, 22)),
          this._m(new THREE.MeshBasicMaterial({ color: 0x7ce2ff, transparent: true, opacity: 0.82 }))
        );
        vongS.position.set(0, 1.6, 0.68);
        this.hoatVat.push({ k: 'sam', obj: set, ring: vongS, y0: 1.6, ph: 0 });
        prop.add(set, vongS);

        const boltCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.55, 7.8, -0.25),
          new THREE.Vector3(0.42, 5.6, 0.22),
          new THREE.Vector3(-0.35, 3.7, -0.1),
          new THREE.Vector3(0.18, 2.15, 0.55),
        ]);
        const boltGeo = this._g(new THREE.TubeGeometry(boltCurve, 10, 0.085, 5, false));
        const boltMat = this._m(new THREE.MeshBasicMaterial({ color: 0xdcf6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
        this.setTia = new THREE.Mesh(boltGeo, boltMat);
        grp.add(this.setTia);

        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.14, hy: 2.02, hz: 1.34, cdX: 1.38, cdY: 1.1, cdZ: 1.24, nen: '#2a1d4f' });
        this._themQuang(wx, wy + 1.68, wz + 0.5, 6.2, 0x7cd8ff, 0.9, i, false, 0.22);
        this._themQuang(wx, wy + 0.35, wz, 7.8, 0x64b8ff, 0.68, i, true, 0.12);
      }

      prop.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      grp.add(prop);

      const denMat = this._m(new THREE.MeshBasicMaterial({ color: 0xffe07d }));
      const den = new THREE.Mesh(gDen, denMat);
      den.position.set(-1.18, 0.98, 1.0);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffc648, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(1.9, 1.9, 1);
      hal.position.copy(den.position);
      grp.add(den, hal);
      this.denMoc.push({ mesh: den, mat: denMat, hal, halMat });

      const fogG = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const ag = k * Math.PI * 0.4 + i * 0.6;
        const puff = new THREE.Mesh(gFog, mSuong);
        puff.position.set(Math.cos(ag) * 1.05, 1.25 + (k % 2) * 0.45, Math.sin(ag) * 1.05);
        puff.scale.set(1.4, 0.82, 1.4);
        fogG.add(puff);
      }
      grp.add(fogG);
      this.suong.push(fogG);

      this.s.add(grp);
      this.moc.push({ i, x: m.x, z: m.z, wx, wy, wz, grp, prop, boss: !!m.boss });
    });
  }

  // Hai địa danh đặc biệt: Cây Đa Cổ Thụ linh thiêng trên gò tây bắc & Bãi Trốn Tìm trên bãi bồi cửa sông
  _dungDacBiet(gop, gopSon, M) {
    const da = DAO_DAC.da, wdx = daoWX(da.x), wdz = daoWZ(da.z), wdy = Math.max(0.3, daoWY(da.x, da.z));
    this._dangKy(wdx, wdz, 3.1, 'da');
    veCayDa(gop, M, wdx, wdy, wdz, 1.62, 11);
    gop.them(M.box, 0xc93b26, wdx + 1.45, wdy + 0.35, wdz + 1.25, 0, -0.35, 0, 0.9, 0.86, 0.78, 0.1);
    gop.maiCong(wdx + 1.45, wdy + 0.82, wdz + 1.25, 1.35, 1.2, 0.54, 0xe8b944, 0x9c3218, -0.35, true);
    this._themBien(wdx, wdy, wdz, da.ten, null, { sc: 0.88, hy: 1.75, hz: 2.65, khongCD: 1, nen: '#215428' });

    const gDa = new THREE.Group();
    gDa.position.set(wdx, wdy, wdz);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.6, lx = Math.cos(a) * 2.05, lz = Math.sin(a) * 2.05;
      const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 7, 6)), this._matClay(0xffb838, 0.3, 0xff9e1c, 1.0));
      dl.position.set(lx, 2.4, lz);
      this.hoatVat.push({ k: 'den', obj: dl, ph: k * 1.5 });
      gDa.add(dl);
      this._themQuang(wdx + lx, wdy + 2.4, wdz + lz, 2.5, 0xffbe42, 0.85, k, false);
    }
    const vMat = this._m(new THREE.MeshBasicMaterial({ color: 0x7effb2, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.daVongDem = new THREE.Mesh(this._g(new THREE.RingGeometry(2.2, 2.75, 28)), vMat);
    this.daVongDem.rotation.x = -Math.PI / 2;
    this.daVongDem.position.y = 0.16;
    gDa.add(this.daVongDem);
    this._themQuang(wdx, wdy + 0.25, wdz, 8.2, 0x7effa8, 0.64, 5, true);

    this.daDen = new THREE.Mesh(
      this._g(new THREE.SphereGeometry(0.28, 8, 8)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffd95c }))
    );
    this.daDen.position.set(0, 2.15, 1.45);
    gDa.add(this.daDen);
    this.s.add(gDa);
    this.daPos = { x: da.x, z: da.z, wx: wdx, wy: wdy, wz: wdz, grp: gDa };

    const bt = DAO_DAC.bat, wbx = daoWX(bt.x), wbz = daoWZ(bt.z), wby = Math.max(0.24, daoWY(bt.x, bt.z));
    this._dangKy(wbx, wbz, 2.4, 'bat');
    veCayDe(gop, M, wbx - 0.95, daoWY((wbx - 0.95) / DAO_W, (wbz - 0.65) / DAO_W), wbz - 0.65, 0.95, 17);
    veBuiCay(gop, M, wbx - 1.05, daoWY((wbx - 1.05) / DAO_W, (wbz + 0.65) / DAO_W), wbz + 0.65, 1.05, 0x266e30, 0x3f963d, 0xffe45c);
    veBuiCay(gop, M, wbx + 0.82, daoWY((wbx + 0.82) / DAO_W, (wbz + 0.62) / DAO_W), wbz + 0.62, 0.95, 0x2f7d38, 0x4ca844, 0xff82a8);
    veChumNuoc(gop, M, wbx + 0.55, wby, wbz + 0.12, 1.12);
    veDunRom(gop, M, wbx + 0.95, daoWY((wbx + 0.95) / DAO_W, (wbz - 0.55) / DAO_W), wbz - 0.55, 0.82);

    const gBat = new THREE.Group();
    gBat.position.set(wbx, wby, wbz);
    const non = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.56, 0.38, 10)), this._matClay(0xf2d98c));
    non.position.set(-0.1, 0.65, 0.42); non.rotation.z = -0.18; non.castShadow = true;
    gBat.add(non);
    this._themQuang(wbx, wby + 0.35, wbz + 0.1, 4.0, 0xc8ff7a, 0.56, 9, true);
    this.s.add(gBat);
    this.batPos = { x: bt.x, z: bt.z, wx: wbx, wy: wby, wz: wbz, grp: gBat, non };
  }

  // Đường làng & đường núi cong mượt bằng CatmullRomCurve3, nối thẳng tới đúng sân trước (cua) công trình, KHÔNG gấp khúc, KHÔNG xuyên nhà, KHÔNG ngập nước!
  _dungDuong(gop, M) {
    this._duongPts = [];
    const cuaOf = m => [m.x + (m.cua ? m.cua[0] : 0), m.z + (m.cua ? m.cua[1] : 0.9)];
    const c = i => cuaOf(DAO_AI[i]);
    const cDa = cuaOf(DAO_DAC.da), cBat = cuaOf(DAO_DAC.bat);
    const cauX = daoSuoiX(3.1);

    const veTuyen = (pts, rong, cMat, cVien) => {
      const vecs = pts.map(([lx, lz]) => new THREE.Vector3(lx, 0, lz));
      const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.5);
      let approxLen = 0;
      for (let i = 0; i < pts.length - 1; i++) approxLen += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      const steps = Math.max(8, Math.round(approxLen * 4.8));
      const samp = [];
      for (let k = 0; k <= steps; k++) {
        const pt = curve.getPoint(k / steps);
        const lx = pt.x, lz = pt.z;
        samp.push([lx, lz, daoWX(lx), Math.max(0.14, daoWY(lx, lz)), daoWZ(lz)]);
      }
      for (let k = 0; k < steps; k++) {
        const p0 = samp[k], p1 = samp[k + 1];
        const mlX = (p0[0] + p1[0]) * 0.5, mlZ = (p0[1] + p1[1]) * 0.5;
        const mx = (p0[2] + p1[2]) * 0.5, my = (p0[3] + p1[3]) * 0.5, mz = (p0[4] + p1[4]) * 0.5;
        if (daoNuocInfo(mlX, mlZ).nuoc) continue;
        let xuyen = false;
        for (const v of this.vatDat) {
          if (v.loai === 'moc' && Math.hypot(mx - v.wx, mz - v.wz) < v.r * 0.56) { xuyen = true; break; }
          if (v.loai === 'cho' && Math.hypot(mx - v.wx, mz - v.wz) < v.r + 0.32) { xuyen = true; break; }
        }
        if (xuyen) continue;
        this._duongPts.push([mx, mz]);
        const sdx = p1[2] - p0[2], sdy = p1[3] - p0[3], sdz = p1[4] - p0[4];
        const hDist = Math.hypot(sdx, sdz);
        const segLen = Math.hypot(hDist, sdy) + 0.38;
        const yaw = Math.atan2(sdx, sdz);
        const pitch = -Math.atan2(sdy, Math.max(0.01, hDist));
        const isNui = mlZ < -1.15;
        const col = isNui ? 0x878398 : cMat;
        const vien = isNui ? 0x4e4a5c : cVien;
        gop.them(M.box, vien, mx, my - 0.1, mz, pitch, yaw, 0, rong + 0.38, 0.38, segLen, 0.08);
        gop.them(M.box, col,  mx, my - 0.055, mz, pitch, yaw, 0, rong, 0.37, segLen, 0.06);
      }
    };

    // 1) Trục Bãi Sương cong mềm liên hoàn: Bờ Cỏ -> Ruộng Cạn -> Cổng Gạch -> sân trước Ao Làng -> đầu tây Cầu Sông Làng
    veTuyen([c(0), [-6.9, 4.1], c(1)], 1.06, 0xefd7a2, 0x99613c);
    veTuyen([c(1), [-5.2, 3.85], [-4.5, 5.1], c(2), [-2.5, 4.4], c(3), [-1.3, 2.75], [cauX - 0.72, 3.1]], 1.08, 0xefd7a2, 0x99613c);
    // Nhánh rẽ êm từ hông đông Ruộng Cạn vòng lên Cây Đa (KHÔNG xuyên qua thân nhà tranh Ruộng Cạn!)
    veTuyen([[-5.2, 3.85], [-4.65, 2.35], [-4.95, 0.65], [-5.8, -0.45], cDa], 0.9, 0xe8ce98, 0x8c5938);
    veTuyen([c(2), [-2.3, 5.15], cBat], 0.9, 0xe8ce98, 0x8c5938);

    // 2) Trục Vịnh Nồm: Cầu Sông Làng -> Bãi Lầy, Đầm Sen -> Cầu Gió; và nhánh liền mạch vào thẳng chính giữa sân gạch Sân Đình!
    veTuyen([[cauX + 0.72, 3.1], [1.45, 3.45], c(4)], 0.96, 0xefd7a2, 0x99613c);
    veTuyen([[cauX + 0.72, 3.1], [2.2, 3.05], c(5), [4.9, 2.25], [6.2, 1.35], c(7)], 1.08, 0xefd7a2, 0x99613c);
    veTuyen([c(5), [3.75, 4.15], [4.35, 5.45], [5.88, 5.7], c(6)], 1.0, 0xefd7a2, 0x99613c);

    // 3) Đường đá vùng núi nối sát thẳng vào bậc thang cửa Vách Dê -> Rừng Than -> Đường Mây -> Đỉnh Sấm!
    veTuyen([c(7), [6.1, -0.55], [5.45, -1.25], c(8)], 0.96, 0x8a869b, 0x524e62);
    veTuyen([c(8), [3.5, -2.2], c(9)], 0.96, 0x8a869b, 0x524e62);
    veTuyen([c(9), [-0.1, -3.05], [-1.5, -3.5], c(10)], 0.96, 0x8a869b, 0x524e62);
    veTuyen([c(10), [-1.05, -4.75], [0.25, -5.25], c(11)], 0.96, 0x8a869b, 0x524e62);
  }

  // Bờ biển tự nhiên (bọt sóng theo đường bờ mới), núi đá vôi ngoài khơi & 3 thuyền buồm CHẮC CHẮN chạy trên vùng biển sâu!
  _dungBoBien(gop, M) {
    const gSong = this._g(new THREE.PlaneGeometry(3.4, 1.1));
    gSong.rotateX(-Math.PI / 2);
    const botMat = this._m(new THREE.MeshBasicMaterial({
      map: this.hatTex, color: 0xf4fbfc, transparent: true, opacity: 0.42, depthWrite: false,
    }));
    this.botMat = botMat;
    for (let k = 0; k < 48; k++) {
      const a = k * Math.PI * 2 / 48;
      let r = 4.2;
      for (let st = 0; st < 36; st++) {
        const x = Math.cos(a) * r * 1.18, z = Math.sin(a) * r * 0.94;
        if (daoCao(x, z) < 0.02) break;
        r += 0.34;
      }
      const fx = daoWX(Math.cos(a) * r * 1.18), fz = daoWZ(Math.sin(a) * r * 0.94);
      const m = new THREE.Mesh(gSong, botMat);
      m.position.set(fx, 0.02, fz);
      m.rotation.y = -a + Math.PI / 2;
      this.s.add(m);
      this.songBo.push({ mesh: m, mat: botMat, base: 1.05, ph: k * 0.55, loai: 'bo' });
    }

    // Hòn núi đá vôi ngoài khơi (kiểm tra chắc chắn nằm ngoài biển sâu h < -0.35!)
    const KARSTS = [
      [12.6, 4.4, 2.3, 4.6, 0], [12.0, -2.8, 2.0, 4.0, 0], [8.8, 8.8, 2.2, 3.6, 0],
      [-12.8, 1.6, 2.1, 3.5, 0], [-10.8, -6.6, 2.5, 5.0, 1], [8.2, -9.0, 2.7, 5.4, 1],
      [-3.8, 9.4, 1.8, 3.0, 0], [13.8, 0.8, 1.9, 3.8, 0],
    ];
    for (const [kx, kz, kw, kh, bac] of KARSTS) {
      if (daoCao(kx, kz) > -0.25) continue;
      const wx = daoWX(kx), wz = daoWZ(kz);
      gop.them(M.cone6, bac ? 0x575266 : 0x507d76, wx, kh * 0.42 - 0.25, wz, 0, kx, 0, kw * 2.2, kh, kw * 1.9, 0.14);
      if (!bac) gop.them(M.ico0, 0x3b863e, wx, kh * 0.78, wz, 0, kz, 0, kw * 1.25, kh * 0.32, kw * 1.2, 0.14);
      const foam = new THREE.Mesh(this._g(new THREE.PlaneGeometry(kw * 3.0, kw * 3.0)), botMat);
      foam.rotation.x = -Math.PI / 2;
      foam.position.set(wx, 0.04, wz);
      this.s.add(foam);
      this.songBo.push({ mesh: foam, mat: botMat, base: 1.0, ph: kx, loai: 'bo' });
    }

    // 3 thuyền buồm nâu: kiểm định toàn bộ 36 điểm quỹ đạo đều nằm ngoài biển sâu (daoCao <= -0.35), KHÔNG BAO GIỜ chạm bờ hay lên cạn!
    const mThanT = this._matClay(0x6e4124), mBuom = this._matClay(0xcf4a28, 0.78), mCot = this._matClay(0x4c2e1b);
    const THUYEN_CAND = [
      { cxL: 11.2, czL: 5.8,  rxL: 1.25, rzL: 1.15, spd: 0.22, ph: 0.3, sc: 1.45 },
      { cxL: 2.8,  czL: 9.2,  rxL: 1.85, rzL: 0.9,  spd: -0.18, ph: 2.6, sc: 1.35 },
      { cxL: -12.4,czL: 7.2,  rxL: 1.2,  rzL: 0.95, spd: 0.19, ph: 4.5, sc: 1.32 },
    ];
    for (const info of THUYEN_CAND) {
      let okBien = true;
      for (let a = 0; a < 36; a++) {
        const ang = a * Math.PI * 2 / 36;
        const tx = info.cxL + Math.cos(ang) * info.rxL, tz = info.czL + Math.sin(ang) * info.rzL;
        if (daoCao(tx, tz) > -0.25) { okBien = false; break; }
      }
      if (!okBien) continue;
      const grp = new THREE.Group();
      const than = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.15, 0.28, 0.46)), mThanT);
      than.position.y = 0.08; than.castShadow = true;
      const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.036, 0.046, 1.28, 5)), mCot);
      cot.position.set(0.04, 0.72, 0);
      const buom = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.07, 0.88, 0.64)), mBuom);
      buom.position.set(0.12, 0.8, 0); buom.rotation.y = 0.28; buom.castShadow = true;
      const den = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.11, 7, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffd966 })));
      den.position.set(0.56, 0.34, 0);
      const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffa638, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      })));
      hal.scale.set(1.9, 1.9, 1); hal.position.set(0.56, 0.36, 0);
      grp.add(than, cot, buom, den, hal);
      grp.scale.setScalar(info.sc);
      this.s.add(grp);
      this.thuyen.push({ grp, den, hal, cx: daoWX(info.cxL), cz: daoWZ(info.czL), rx: info.rxL * DAO_W, rz: info.rzL * DAO_W, spd: info.spd, ph: info.ph });
    }
  }

  // Khu dân cư, Cây Đa/Cây Đề/Bụi Tre/Dừa Biển làm phông nền, Dãy núi đá & Thảm cỏ thoáng đãng — MỌI VẬT THỂ đều qua kiểm tra va chạm + đất liền!
  _dungLangVaThucVat(gop, M) {
    const onWin = (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry);

    // 1) Khu dân cư nhà tranh / nhà ngói ở các khoảng đất bằng thoáng đãng (hậu cảnh & hai bên xóm, tuyệt đối không chắn cửa ải hay đường!)
    const NHA = [
      [-8.0, 2.5,  0.38, 'tranh', 1.02],
      [-4.6, 2.2, -0.3,  'tranh', 0.98],
      [-3.5, 0.3,  0.18, 'ngoi',  1.02],
      [-5.9, 5.4, -0.18, 'tranh', 0.96],
      [2.8,  4.8, -0.28, 'ngoi',  1.02],
      [4.7,  3.1,  0.26, 'ngoi',  1.04],
      [6.4,  2.4, -0.42, 'ngoi',  1.0],
      [1.7,  0.4, -0.22, 'tranh', 0.96],
    ];
    for (const [nx, nz, ry, kieu, sc] of NHA) {
      const wx = daoWX(nx), wz = daoWZ(nz);
      if (!this._trongCho(wx, wz, 1.35 * sc, { pad: 0.35, padDuong: 0.92, minH: 0.28, tranhMatTien: true })) continue;
      const wy = veNhaDan(gop, M, wx, wz, ry, kieu, sc, onWin);
      this._dangKy(wx, wz, 1.48 * sc, 'nha');
      const cx = wx + 1.12 * sc, cz = wz + 0.42 * sc;
      if (this._trongCho(cx, cz, 0.36, { boQua: ['nha'], minH: 0.26 })) veChumNuoc(gop, M, cx, daoWY(cx / DAO_W, cz / DAO_W), cz, 0.85);
      this._themQuang(wx, wy + 0.24, wz, 3.6, 0xffb83c, 0.45, nx, true);
    }

    // 2) Dãy núi đá nhiều tầng ôm trọn cánh cung phía bắc làm phông nền (đăng ký chân đế trước khi trồng cây!)
    const DA_NUI = [
      [-4.9, -1.5, 1.15, 0], [-2.8, -1.5, 1.08, 0], [-0.9, -1.6, 1.12, 0], [1.4, -1.4, 1.02, 0], [3.4, -1.6, 1.08, 0], [6.4, -1.8, 1.22, 0],
      [-5.6, -6.2, 2.05, 1], [-1.5, -7.7, 2.25, 1], [4.9, -6.6, 2.15, 1], [7.2, -4.3, 1.85, 1], [-8.0, -3.5, 1.55, 1],
      [-4.3, -3.8, 1.25, 0], [3.7, -4.9, 1.48, 1], [6.6, -3.2, 1.38, 0], [-0.2, -5.8, 1.45, 1], [3.2, -6.1, 1.6, 1], [-0.8, -6.6, 1.7, 1],
    ];
    DA_NUI.forEach(([x, z, sc, cao], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.45 * sc, { pad: 0.25, padDuong: 0.92, minH: 0.25 })) return;
      const wy = daoWY(x, z);
      veNuiDa(gop, M, wx, wy - 0.18, wz, sc, idx + 3, !!cao);
      this._dangKy(wx, wz, 1.55 * sc, 'nui');
    });

    // 3) Cây Đa & Cây Đề cổ thụ đặt ở rìa sau & sườn đồi làm phông nền xanh mát (tránh tuyệt đối mặt tiền & đường đi!)
    const CAY_DA_PHU = [
      [-9.3, 2.8, 0.94, 1], [-4.5, 0.4, 0.88, 2], [4.4, 0.1, 0.88, 3], [7.5, 4.9, 0.86, 4], [-7.9, -1.6, 0.92, 5],
    ];
    for (const [x, z, sc, sd] of CAY_DA_PHU) {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.6 * sc, { pad: 0.45, padDuong: 1.12, minH: 0.28, tranhMatTien: true })) continue;
      veCayDa(gop, M, wx, daoWY(x, z), wz, sc, sd * 13);
      this._dangKy(wx, wz, 1.72 * sc, 'cay');
    }

    const CAY_DE = [
      [1.8, 2.0, 0.86, 2], [5.3, 0.6, 0.86, 3], [-3.5, -2.9, 0.86, 4], [-4.5, -4.6, 0.84, 5], [3.5, -1.6, 0.86, 6], [-2.9, 2.8, 0.84, 7],
    ];
    for (const [x, z, sc, sd] of CAY_DE) {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.35 * sc, { pad: 0.45, padDuong: 1.05, minH: 0.28, tranhMatTien: true })) continue;
      veCayDe(gop, M, wx, daoWY(x, z), wz, sc, sd * 19);
      this._dangKy(wx, wz, 1.45 * sc, 'cay');
    }

    // 4) Bụi Tre Làng ôm quanh rìa làng & hậu cảnh (không nhồi trước cửa ải, không mọc dưới nước!)
    const TRE = [
      [-9.5, 4.1, 1.02], [-8.8, 5.5, 0.95], [-7.5, 0.5, 1.04], [-6.6, 5.8, 0.95], [-4.7, -0.5, 1.0],
      [-2.7, 5.5, 0.94], [-1.2, 2.5, 0.92], [-3.5, -0.9, 0.96], [-7.4, 5.3, 1.0], [-8.9, 1.8, 0.94],
      [-5.1, -0.8, 1.0], [0.9, 1.4, 0.94], [2.1, 3.2, 0.92], [3.4, 5.6, 0.95], [8.1, 4.2, 0.94],
      [-7.4, -3.2, 0.92], [-4.5, -3.0, 0.88], [6.8, -0.7, 0.92],
    ];
    TRE.forEach(([x, z, sc], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.0 * sc, { pad: 0.4, padDuong: 1.0, minH: 0.26, tranhMatTien: true })) return;
      veBuiTre(gop, M, wx, daoWY(x, z), wz, sc, idx + 11);
      this._dangKy(wx, wz, 1.08 * sc, 'cay');
    });

    // 5) Dừa biển đón gió nồm ven bãi cát vịnh đông nam & mũi đất Cầu Gió (kiểm tra đất liền khô ráo!)
    const DUA = [
      [2.1, 5.4], [3.5, 5.4], [7.6, 4.6], [8.4, 2.2], [9.4, 0.8], [8.8, -0.5],
      [6.9, 1.2], [5.8, 0.0], [4.1, 0.2], [2.4, 0.0], [0.9, 2.2], [9.3, 0.0], [4.4, 5.5], [2.9, 5.3],
    ];
    DUA.forEach(([x, z], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 0.88, { pad: 0.4, padDuong: 0.95, minH: 0.22, tranhMatTien: true })) return;
      veCayDua(gop, M, wx, daoWY(x, z), wz, 0.94 + (idx % 3) * 0.08, (x > 4.5 ? 0.4 : -2.6) + idx * 0.3);
      this._dangKy(wx, wz, 0.95, 'cay');
    });

    // 6) Cây than cháy rải quanh lưu vực Rừng Than (kiểm tra va chạm & đất liền)
    for (const [x, z] of [[0.4, -3.9], [3.2, -3.2], [1.1, -2.4], [2.7, -4.5], [0.6, -4.7]]) {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 0.6, { pad: 0.3, padDuong: 0.9, minH: 0.3 })) continue;
      const wy = daoWY(x, z);
      gop.doan(wx, wy - 0.15, wz, wx + Math.sin(x * 3) * 0.32, wy + 1.4, wz, 0.15, 0.06, 0x2e262c, 5);
      this._dangKy(wx, wz, 0.6, 'cay');
    }

    // 7) Thảm cỏ & bụi cây tiết chế (~180 khóm cỏ + 42 bụi cây), chừa khoảng thở rộng rãi trước sân đình, cổng làng và đường đi!
    let sd = 202609;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    const HOA = [0xffe048, 0xff769c, 0xfff8dc, 0xff9838];
    let nCo = 0, nBui = 0;
    for (let tr = 0; tr < 900 && (nCo < 180 || nBui < 42); tr++) {
      const x = -9.8 + R() * 19.6, z = -6.2 + R() * 12.6;
      const h = daoCao(x, z);
      if (h < 0.28 || h > 2.25) continue;
      if (z < -1.5 && Math.hypot(x - 1.8, z + 3.5) < 2.35) continue; // giữ lòng chảo Rừng Than sạch
      if (Math.hypot(x - 5.9, z - 4.1) < 2.65) continue; // giữ sân gạch Sân Đình & Chợ Quê rộng thoáng!
      const wx = daoWX(x), wz = daoWZ(z);
      const isBac = z < -1.2;
      if (nBui < 42 && R() < 0.22) {
        if (!this._trongCho(wx, wz, 0.85, { pad: 0.45, padDuong: 1.15, minH: 0.28, tranhMatTien: true })) continue;
        const c1 = isBac ? 0x355c3c : x < 0 ? 0x266e30 : 0x358238;
        const c2 = isBac ? 0x4b784c : x < 0 ? 0x3f963d : 0x52a842;
        veBuiCay(gop, M, wx, h * DAO_H, wz, 0.72 + R() * 0.48, c1, c2, (!isBac && R() < 0.36) ? HOA[(R() * HOA.length) | 0] : 0);
        this._dangKy(wx, wz, 0.85, 'bui');
        nBui++;
      } else if (nCo < 180) {
        if (!this._trongCho(wx, wz, 0.42, { pad: 0.35, padDuong: 0.95, minH: 0.28 })) continue;
        const cCo = isBac ? 0x4e7a48 : x < 0 ? (R() < 0.5 ? 0x48b242 : 0x62c44c) : (R() < 0.5 ? 0x68bc46 : 0x82ca50);
        veKhomCo(gop, M, wx, h * DAO_H, wz, 0.82 + R() * 0.55, cCo, (!isBac && R() < 0.24) ? HOA[(R() * HOA.length) | 0] : 0);
        nCo++;
      }
    }
  }

  _dungGoiY() {
    const g = new THREE.Group();
    const vong = new THREE.Mesh(
      this._g(new THREE.RingGeometry(1.55, 2.0, 28)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }))
    );
    vong.rotation.x = -Math.PI / 2;
    vong.position.y = 0.32;
    const sao = new THREE.Mesh(
      this._g(new THREE.IcosahedronGeometry(0.48, 0)),
      this._m(new THREE.MeshStandardMaterial({ color: 0xffe46b, emissive: 0xffb300, emissiveIntensity: 0.9, roughness: 0.25 }))
    );
    sao.position.y = 3.8;
    g.add(vong, sao);
    this.goi = { g, vong, sao };
    this.s.add(g);
  }

  _dungSao() {
    const N = 110, pos = new Float32Array(N * 3), ph = new Float32Array(N), col = new Float32Array(N * 3);
    let sd = 1337;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const a = R() * Math.PI * 2, rad = 36 + R() * 58;
      pos[i * 3] = Math.cos(a) * rad;
      pos[i * 3 + 1] = 16 + R() * 28;
      pos[i * 3 + 2] = Math.sin(a) * rad - 18;
      ph[i] = R() * 6.28;
      const t = i % 3;
      col[i * 3] = t === 0 ? 1.0 : t === 1 ? 0.82 : 0.96;
      col[i * 3 + 1] = t === 0 ? 0.92 : t === 1 ? 0.92 : 0.97;
      col[i * 3 + 2] = t === 0 ? 0.72 : 1.0;
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.saoMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0 }, uT: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aPh;attribute vec3 color;uniform float uT;varying vec3 vC;varying float vTw;void main(){vC=color;vTw=.45+.55*sin(uT*2.8+aPh);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((240.+95.*vTw)/max(1.,-mv.z),2.2,8.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vTw;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.06,d)*uOp*vTw;gl_FragColor=vec4(vC,a);}',
    }));
    this.sao = new THREE.Points(geo, this.saoMat);
    this.s.add(this.sao);

    const sbGeo = this._g(new THREE.CylinderGeometry(0.028, 0.11, 5.2, 5));
    sbGeo.rotateZ(1.18);
    this.sbMat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff6d2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.saoBang = new THREE.Mesh(sbGeo, this.sbMat);
    this.s.add(this.saoBang);
  }

  _dungTrang() {
    const g = new THREE.Group();
    g.position.set(28, 22, -40);
    const mat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff3c8, transparent: true, opacity: 0 }));
    const dia = new THREE.Mesh(this._g(new THREE.SphereGeometry(3.0, 16, 12)), mat);
    const halMat = this._m(new THREE.SpriteMaterial({
      map: this.quangTex, color: 0xa6ccff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const hal = new THREE.Sprite(halMat);
    hal.scale.set(19, 19, 1);
    g.add(dia, hal);
    g.visible = false;
    this.s.add(g);
    this.trang = { g, mat, halMat };
  }

  _dungTiaSang() {
    const gTia = this._g(new THREE.PlaneGeometry(5.6, 18.0));
    const DIEM = [
      [-6.0, 1.9, 1.0], [-2.0, 1.1, 0.9], [-6.5, -2.1, 1.05],
      [3.4, 1.6, 1.0],  [5.9, 4.1, 0.95], [1.4, -6.3, 1.1],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z, sc] = DIEM[i], wx = daoWX(x), wz = daoWZ(z), wy = Math.max(0.3, daoWY(x, z));
      const mat = this._m(new THREE.MeshBasicMaterial({
        map: this.tiaTex, color: 0xfff2ba, transparent: true, opacity: 0.2,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const grp = new THREE.Group();
      grp.position.set(wx, wy + 7.2, wz);
      grp.rotation.z = -0.34;
      grp.rotation.x = 0.14;
      const p1 = new THREE.Mesh(gTia, mat); p1.scale.setScalar(sc);
      const p2 = new THREE.Mesh(gTia, mat); p2.scale.setScalar(sc); p2.rotation.y = Math.PI / 2;
      grp.add(p1, p2);
      this.s.add(grp);
      this.tiaSang.push({ grp, mat, ph: i * 1.15, x0: wx });
    }
  }

  _dungMay() {
    const gPuff = this._g(new THREE.IcosahedronGeometry(1.15, 1));
    const mat = this._m(new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 }));
    this.mayMat = mat;
    const MAY = [
      [-30, 18.5, -24, 1.25, 0.4], [-12, 20.2, -30, 1.4, 0.34], [10, 19.6, -29, 1.35, 0.46],
      [30, 18.0, -23, 1.2, 0.38],  [-22, 17.5, -34, 1.1, 0.42], [20, 18.6, -33, 1.15, 0.4],
    ];
    for (const [x, y, z, sc, spd] of MAY) {
      const grp = new THREE.Group();
      for (const [dx, dy, dz, r] of [[-1.1, -0.14, 0, 0.72], [0, 0.22, 0.12, 0.95], [1.15, -0.1, -0.1, 0.76], [0.35, -0.16, 0.65, 0.6]]) {
        const m = new THREE.Mesh(gPuff, mat);
        m.position.set(dx, dy, dz); m.scale.set(r * 1.25, r * 0.54, r);
        grp.add(m);
      }
      grp.position.set(x, y, z);
      grp.scale.setScalar(sc);
      this.s.add(grp);
      this.mayBay.push({ grp, y0: y, spd, ph: x * 0.4 });
    }
  }

  _dungChim() {
    const mChim = this._m(new THREE.MeshBasicMaterial({ color: 0xfffef8, side: THREE.DoubleSide }));
    const gCanhT = this._g(new THREE.BufferGeometry());
    gCanhT.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.18, -0.66, 0, -0.12, 0, 0, -0.14]), 3));
    const gCanhP = this._g(new THREE.BufferGeometry());
    gCanhP.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.18, 0, 0, -0.14, 0.66, 0, -0.12]), 3));
    const gThanC = this._g(new THREE.ConeGeometry(0.068, 0.45, 4));
    gThanC.rotateX(Math.PI / 2);
    const CHIM = [
      { cx: daoWX(-5.0), cz: daoWZ(2.6),  rx: 8.5, rz: 5.5, y: 7.5, spd: 0.42, ph: 0.0 },
      { cx: daoWX(-4.6), cz: daoWZ(2.9),  rx: 7.8, rz: 5.0, y: 7.9, spd: 0.42, ph: 0.35 },
      { cx: daoWX(4.8),  cz: daoWZ(2.8),  rx: 9.0, rz: 5.8, y: 8.2, spd: -0.38, ph: 1.5 },
      { cx: daoWX(5.2),  cz: daoWZ(2.4),  rx: 8.4, rz: 5.2, y: 8.6, spd: -0.38, ph: 1.85 },
      { cx: daoWX(0.2),  cz: daoWZ(0.5),  rx: 13.0,rz: 8.0, y: 9.6, spd: 0.3, ph: 3.2 },
    ];
    for (const c of CHIM) {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(gThanC, mChim);
      const lW = new THREE.Group(), rW = new THREE.Group();
      lW.add(new THREE.Mesh(gCanhT, mChim));
      rW.add(new THREE.Mesh(gCanhP, mChim));
      grp.add(body, lW, rW);
      this.s.add(grp);
      this.chimBay.push(Object.assign({ grp, lW, rW }, c));
    }
  }

  _dungDenTroi() {
    const gDen = this._g(new THREE.CylinderGeometry(0.24, 0.17, 0.42, 7));
    const mDen = this._m(new THREE.MeshBasicMaterial({ color: 0xffc648 }));
    const DIEM = [
      [-6.5, 3.0], [-3.7, 4.6], [-2.5, 2.2], [-5.4, 0.2], [-3.8, 4.8], [-2.0, 1.1], [-6.5, -1.6],
      [5.9, 4.1],  [4.4, 3.0],  [7.4, 1.2],  [5.4, 4.8],  [2.5, 3.8],  [6.8, 2.6],  [3.4, 1.6],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z] = DIEM[i], wx = daoWX(x), wz = daoWZ(z), yBase = Math.max(0.6, daoWY(x, z)) + 1.6;
      const grp = new THREE.Group();
      const body = new THREE.Mesh(gDen, mDen);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xff9a28, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(2.3, 2.3, 1);
      grp.add(body, hal);
      grp.visible = false;
      this.s.add(grp);
      this.denTroi.push({ grp, halMat, x0: wx, z0: wz, yBase, ph: i / DIEM.length, spd: 0.085 + (i % 4) * 0.018 });
    }
  }

  // 120 hạt thời tiết & 120 đom đóm: TẮT HẲN ban ngày để khung cảnh trong trẻo sắc nét, KHÔNG hạt bụi trôi nổi!
  _dungThoiTiet() {
    const N = 120, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    this.ttInfo = [];
    let sd = 4242;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const v = i < 40 ? 0 : i < 80 ? 1 : 2;
      const b = DAO_BAI[v];
      const x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      const y = Math.max(0.3, daoWY(x, z)) + 0.6 + R() * 3.4;
      pos[i * 3] = daoWX(x); pos[i * 3 + 1] = y; pos[i * 3 + 2] = daoWZ(z);
      if (v === 0) {
        col[i * 3] = 0.72; col[i * 3 + 1] = 1.0; col[i * 3 + 2] = 0.72;
      } else if (v === 1) {
        const hong = i % 2 === 0;
        col[i * 3] = hong ? 1.0 : 0.6; col[i * 3 + 1] = hong ? 0.72 : 0.98; col[i * 3 + 2] = hong ? 0.88 : 0.96;
      } else {
        const lua = i % 3 !== 0;
        col[i * 3] = lua ? 1.0 : 0.78; col[i * 3 + 1] = lua ? 0.5 : 0.9; col[i * 3 + 2] = lua ? 0.14 : 1.0;
      }
      this.ttInfo.push({ v, ph: R() * 6.28, sp: 0.35 + R() * 0.55 });
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.ttGeo = geo;
    this.ttMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(165./max(1.,-mv.z),2.8,10.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.1,d)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    this.ttMesh = new THREE.Points(geo, this.ttMat);
    this.ttMesh.visible = false;
    this.s.add(this.ttMesh);
  }

  _dungDomDomDem() {
    let sd = 7777;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    const NN = 120, pN = new Float32Array(NN * 3), cN = new Float32Array(NN * 3), phN = new Float32Array(NN);
    this.domInfo = [];
    for (let i = 0; i < NN; i++) {
      const v = i < 46 ? 0 : i < 82 ? 1 : 2, b = DAO_BAI[v];
      let x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      if (v === 0 && i < 14) { x = -6.5 + (R() - 0.5) * 3.2; z = -2.1 + (R() - 0.5) * 2.8; }
      const y = Math.max(0.35, daoWY(x, z)) + 0.55 + R() * 3.6;
      pN[i * 3] = daoWX(x); pN[i * 3 + 1] = y; pN[i * 3 + 2] = daoWZ(z); phN[i] = R() * 6.28;
      if (v === 0) {
        const luc = i < 14;
        cN[i * 3] = luc ? 0.58 : 0.96; cN[i * 3 + 1] = 1.0; cN[i * 3 + 2] = luc ? 0.68 : 0.44;
      } else if (v === 1) {
        const ngoc = i % 2 === 0;
        cN[i * 3] = ngoc ? 0.35 : 1.0; cN[i * 3 + 1] = ngoc ? 1.0 : 0.65; cN[i * 3 + 2] = ngoc ? 0.9 : 0.85;
      } else {
        const dien = i % 3 === 0;
        cN[i * 3] = dien ? 0.52 : 1.0; cN[i * 3 + 1] = dien ? 0.88 : 0.42; cN[i * 3 + 2] = dien ? 1.0 : 0.12;
      }
      this.domInfo.push({ v, ph: phN[i], sp: 0.35 + R() * 0.65, cayDa: v === 0 && i < 14 });
    }
    const gN = this._g(new THREE.BufferGeometry());
    gN.setAttribute('position', new THREE.BufferAttribute(pN, 3));
    gN.setAttribute('color', new THREE.BufferAttribute(cN, 3));
    gN.setAttribute('aPh', new THREE.BufferAttribute(phN, 1));
    this.domGeo = gN;
    this.domMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uOp: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 color;attribute float aPh;uniform float uT;varying vec3 vC;varying float vA;void main(){vC=color;vA=.22+.78*pow(.5+.5*sin(uT*3.8+aPh),2.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((165.+115.*vA)/max(1.,-mv.z),2.8,11.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float core=smoothstep(.22,.02,d);float glow=smoothstep(.5,.06,d)*.62;vec3 c=mix(vC,vec3(1.),core*.62);gl_FragColor=vec4(c,(glow+core*.7)*uOp*vA);}',
    }));
    this.domMesh = new THREE.Points(gN, this.domMat);
    this.domMesh.visible = false;
    this.s.add(this.domMesh);
  }

  _taoThuTam(idx) {
    const g = new THREE.Group();
    const cols = [0xe8643c, 0x3eb0d4, 0x5cb848, 0xf2c238, 0x9b6ed8, 0xd98448];
    const mBody = this._matClay(cols[idx % cols.length], 0.78);
    const mEye = this._matClay(0x281c22, 0.3);
    const body = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.42, 10, 8)), mBody);
    body.scale.set(1.0, 0.92, 1.05);
    body.position.y = 0.38;
    body.castShadow = true; body.receiveShadow = true;
    const e1 = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.075, 6, 5)), mEye); e1.position.set(-0.15, 0.48, 0.36);
    const e2 = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.075, 6, 5)), mEye); e2.position.set(0.15, 0.48, 0.36);
    g.add(body, e1, e2);
    return g;
  }

  _ganCon3D(p, idx) {
    const k = p.id + (p.evo || '');
    if (p.con || typeof Con === 'undefined' || typeof LUOI === 'undefined' || !LUOI[k]) return false;
    try {
      if (p.tam) { p.holder.remove(p.tam); p.tam = null; }
      const con = new Con({ id: p.id, evo: p.evo, side: 0, i: idx % 3, lv: 1 }, p.holder, 3);
      con.g.position.set(0, 0, 0);
      con.yaw = p.yaw;
      con.apTu();
      p.con = con;
      p.holder.scale.setScalar(1.16);
      return true;
    } catch (e) {
      console.warn('thu3d map', k, e);
      return false;
    }
  }

  nangCapThu3D() {
    if (!this.mo_) return;
    this.thuDi.forEach((p, idx) => { if (!p.con) this._ganCon3D(p, idx); });
  }

  // Kiểm tra vị trí đứng/đến của linh thú 3D: trên đất liền khô ráo, không chồng lên công trình/cây/đá, không chắn lối chính và cách xa linh thú khác!
  _viTriThuTot(x, z, boId = null, giuDuong = true) {
    const wx = daoWX(x), wz = daoWZ(z);
    if (!datLienAnToan(wx, wz, 0.95, 0.28)) return false;
    for (const v of this.vatDat) {
      if (v.loai === 'bui') continue;
      if (Math.hypot(wx - v.wx, wz - v.wz) < v.r + 0.95) return false;
    }
    if (giuDuong) {
      for (let i = 0; i < this._duongPts.length; i += 2) {
        const dp = this._duongPts[i];
        if (Math.hypot(wx - dp[0], wz - dp[1]) < 1.15) return false;
      }
    }
    for (const o of this.thuDi) {
      if (o.id === boId) continue;
      if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 3.4) return false;
      if (Math.hypot(wx - daoWX(o.gx), wz - daoWZ(o.gz)) < 2.8) return false;
    }
    return true;
  }

  // Đồng bộ tối đa 8 linh thú 3D thật phân bổ giãn cách đều trên các bãi cỏ thoáng thuộc 3 vùng
  dongBoThu(ds) {
    if (!this.mo_) return;
    const chon = ds.slice(0, 8);
    const key = chon.map(p => p.id + '_' + (p.evo || 0)).join(',');
    if (key === this.thuKey) {
      this.nangCapThu3D();
      return;
    }
    this.thuKey = key;

    for (const p of this.thuDi) {
      if (p.con) { try { p.con.huy(); } catch (_) {} }
      this.s.remove(p.grp);
    }
    this.thuDi = [];

    // Bãi xuất hiện rộng rãi đã quy hoạch sẵn theo từng vùng (tránh đường chính, cửa ải và nước)
    const BAI_DEP = [
      [[-7.3, 3.6], [-4.8, 1.5], [-4.8, 4.1], [-2.9, 2.4]], // Vùng 0: Bãi Sương
      [[2.5, 3.6],  [4.8, 2.2],  [6.9, 3.3],  [5.2, 5.1]],  // Vùng 1: Vịnh Nồm
      [[-0.8, -3.7],[3.3, -2.9], [-3.4, -3.5],[0.4, -4.8]], // Vùng 2: Đỉnh Sấm Khan
    ];
    const demV = [0, 0, 0];

    chon.forEach((p, idx) => {
      const q = p.que == null ? 0 : p.que;
      const b = DAO_BAI[q] || DAO_BAI[0];
      const presets = BAI_DEP[q] || BAI_DEP[0];
      let x = presets[demV[q] % presets.length][0], z = presets[demV[q] % presets.length][1];
      demV[q]++;
      if (!this._viTriThuTot(x, z, p.id, true)) {
        let found = false;
        for (let tr = 0; tr < 48; tr++) {
          const a = (tr * 2.39996 + idx) % 6.283;
          const rx = b.x0 + 0.5 + ((tr * 19 + idx * 7) % 37) / 37 * (b.x1 - b.x0 - 1.0);
          const rz = b.z0 + 0.5 + ((tr * 13 + idx * 11) % 31) / 31 * (b.z1 - b.z0 - 1.0);
          if (this._viTriThuTot(rx, rz, p.id, tr < 30)) { x = rx; z = rz; found = true; break; }
        }
        if (!found) {
          for (let tr = 0; tr < 36; tr++) {
            const rx = b.x0 + 0.5 + ((tr * 17 + idx * 5) % 29) / 29 * (b.x1 - b.x0 - 1.0);
            const rz = b.z0 + 0.5 + ((tr * 11 + idx * 3) % 23) / 23 * (b.z1 - b.z0 - 1.0);
            if (datLienAnToan(daoWX(rx), daoWZ(rz), 0.7, 0.25)) { x = rx; z = rz; break; }
          }
        }
      }
      const wx = daoWX(x), wz = daoWZ(z), wy = Math.max(0.24, daoWY(x, z));

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      const bong = new THREE.Mesh(
        this._g(new THREE.PlaneGeometry(1.38, 1.38)),
        this._m(new THREE.MeshBasicMaterial({ map: this.bongTex, transparent: true, depthWrite: false }))
      );
      bong.rotation.x = -Math.PI / 2;
      bong.position.y = 0.04;
      grp.add(bong);

      const holder = new THREE.Group();
      holder.position.y = 0;
      grp.add(holder);
      this.s.add(grp);

      const rec = {
        id: p.id, evo: p.evo || 0, que: q,
        x, z, wx, wz, wy, gx: x, gz: z,
        cho: 0.6 + (idx % 4) * 0.55,
        buoc: idx * 1.3,
        nhay: 0,
        yaw: 20 + idx * 45,
        grp, holder, con: null, tam: null,
      };
      if (!this._ganCon3D(rec, idx)) {
        rec.tam = this._taoThuTam(idx);
        holder.add(rec.tam);
      }
      this.thuDi.push(rec);
    });
  }

  nhayThu(id) {
    const p = this.thuDi.find(u => u.id === id);
    if (p) p.nhay = 1;
  }

  _apTroi(tr, ngay) {
    const k = ngay ? 1 : 0.1;
    const lerpCol = (c, hex) => c.lerp(new THREE.Color(hex), k);
    if (!this.s.background) this.s.background = new THREE.Color(tr.sky);
    else lerpCol(this.s.background, tr.sky);
    if (!this.s.fog) this.s.fog = new THREE.Fog(tr.fog, 68, 175);
    else lerpCol(this.s.fog.color, tr.fog);
    lerpCol(this.bienMat.color, tr.sea);
    if (this.botMat) lerpCol(this.botMat.color, tr.foam);
    lerpCol(this.hemi.color, tr.hSky);
    lerpCol(this.hemi.groundColor, tr.hGnd);
    this.hemi.intensity += (tr.hI - this.hemi.intensity) * k;
    lerpCol(this.sun.color, tr.sCol);
    this.sun.intensity += (tr.sI - this.sun.intensity) * k;
    this.sun.position.x += (tr.sPos[0] - this.sun.position.x) * k;
    this.sun.position.y += (tr.sPos[1] - this.sun.position.y) * k;
    this.sun.position.z += (tr.sPos[2] - this.sun.position.z) * k;
    if (tr.rimCol != null) lerpCol(this.rim.color, tr.rimCol);
    if (tr.rimI != null) this.rim.intensity += (tr.rimI - this.rim.intensity) * k;
    this.saoMat.uniforms.uOp.value += (tr.stars - this.saoMat.uniforms.uOp.value) * k;
    const tgtN = tr.night != null ? tr.night : (tr.stars > 0.5 ? 1 : 0);
    this.nightF += (tgtN - this.nightF) * k;

    if (this.mayMat) {
      lerpCol(this.mayMat.color, tgtN > 0.5 ? 0x3b4e86 : 0xfffdf8);
      this.mayMat.opacity += ((tgtN > 0.5 ? 0.18 : 0.34) - this.mayMat.opacity) * k;
    }
    if (this.bienLapMat) {
      lerpCol(this.bienLapMat.uniforms.uCol.value, tgtN > 0.5 ? 0xaad4ff : 0xfff6cf);
      this.bienLapMat.uniforms.uOp.value += ((tgtN > 0.5 ? 0.85 : 0.65) - this.bienLapMat.uniforms.uOp.value) * k;
    }
    for (const nm of this.nuocMats) {
      lerpCol(nm.mat.color, tgtN > 0.5 ? nm.nightC : nm.dayC);
      nm.mat.emissiveIntensity += ((tgtN > 0.5 ? nm.nightE : nm.dayE) - nm.mat.emissiveIntensity) * k;
    }
    for (const ts of this.tiaSang) lerpCol(ts.mat.color, tr.rayCol || 0xfff2ba);
    for (const bm of this._bienMats) bm.emissiveIntensity += ((tgtN > 0.5 ? 0.78 : 0.1) - bm.emissiveIntensity) * k;
  }

  co(w, h) {
    if (!this.mo_) return;
    w = Math.max(8, Math.round(w));
    h = Math.max(8, Math.round(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }

  keo(dx, dy, vw, vh) {
    const he = this.c.dist / Math.max(240, vh) * 0.92;
    this.c.gx = Math.min(8.6, Math.max(-8.6, this.c.gx - dx * he));
    this.c.gz = Math.min(6.6, Math.max(-6.8, this.c.gz - dy * he));
    this.c.tx = this.c.gx;
    this.c.tz = this.c.gz;
    this.c.vx = -dx * he;
    this.c.vz = -dy * he;
  }

  thaKeo() { this.c.keo = 0; }
  phong(he) { this.c.gDist = Math.min(24.5, Math.max(10.2, this.c.gDist * he)); }
  toi(x, z, dist) {
    this.c.gx = Math.min(8.6, Math.max(-8.6, x));
    this.c.gz = Math.min(6.6, Math.max(-6.8, z));
    this.c.vx = this.c.vz = 0;
    if (dist != null) this.c.gDist = Math.min(24.5, Math.max(10.2, dist));
  }
  ngay(x, z, dist) {
    this.toi(x, z, dist);
    this.c.tx = this.c.gx;
    this.c.tz = this.c.gz;
    this.c.dist = this.c.gDist;
  }

  buoc(dt, st = {}) {
    if (!this.mo_) return;
    const ms = Math.min(dt, 50), s = ms * 0.001;
    this.t += s;
    if (typeof CL !== 'undefined' && CL.gio) CL.gio.value = this.t;
    this.dem = st.dem ? 1 : 0;
    this.gio = st.gio != null ? st.gio : 12;

    if (!this.c.keo) {
      if (Math.abs(this.c.vx) + Math.abs(this.c.vz) > 0.002) {
        this.c.gx = Math.min(8.6, Math.max(-8.6, this.c.gx + this.c.vx * s * 14));
        this.c.gz = Math.min(6.6, Math.max(-6.8, this.c.gz + this.c.vz * s * 14));
        const dmp = Math.pow(0.86, dt / 16);
        this.c.vx *= dmp; this.c.vz *= dmp;
      }
      const k = 1 - Math.pow(0.001, s);
      this.c.tx += (this.c.gx - this.c.tx) * k;
      this.c.tz += (this.c.gz - this.c.tz) * k;
    }
    this.c.dist += (this.c.gDist - this.c.dist) * (1 - Math.pow(0.0005, s));

    const pitch = 0.78;
    const txW = daoWX(this.c.tx), tzW = daoWZ(this.c.tz);
    const tyW = Math.max(0.3, daoWY(this.c.tx, this.c.tz)) * 0.55 + 0.45;
    const camD = this.c.dist * 1.92;
    this.cam.position.set(
      txW,
      tyW + Math.sin(pitch) * camD,
      tzW + Math.cos(pitch) * camD
    );
    this.cam.lookAt(txW, tyW, tzW);
    this.cam.updateMatrixWorld();

    const tr = daoTroi(this.gio, this.dem);
    this._apTroi(tr, false);
    const nf = this.nightF, df = 1 - nf;

    for (const d of this.denVung) {
      const flk = 1 + Math.sin(this.t * d.spd + d.ph) * d.amp + Math.sin(this.t * d.spd * 1.9 + d.ph) * (d.amp * 0.45);
      d.light.intensity = (d.dayI * df + d.nightI * nf) * flk;
    }
    for (const q of this.quangDem) {
      const op = q.opDay * df + q.opNight * nf;
      q.mesh.visible = op > 0.02;
      if (q.mesh.visible) {
        const pul = 0.88 + 0.14 * Math.sin(this.t * 3.4 + q.ph);
        q.mat.opacity = op * pul;
        if (q.flat) q.mesh.scale.setScalar(0.95 + 0.08 * Math.sin(this.t * 2.6 + q.ph));
        else q.mesh.scale.setScalar(q.sz * (0.94 + 0.1 * Math.sin(this.t * 3.8 + q.ph)));
      }
    }
    for (const w of this.cuaSoDem) w.mat.emissiveIntensity = nf * (1.42 + 0.18 * Math.sin(this.t * 3.1));
    for (const hs of this.hoaSenDem) hs.emissiveIntensity = 0.06 + nf * (1.28 + 0.24 * Math.sin(this.t * 2.4));
    for (const lv of this.dungNham) lv.emissiveIntensity = (0.85 + nf * 1.55) * (0.88 + 0.18 * Math.sin(this.t * 5.2));
    if (this.daVongDem) {
      this.daVongDem.visible = nf > 0.05;
      if (this.daVongDem.visible) {
        this.daVongDem.material.opacity = nf * (0.45 + 0.25 * Math.sin(this.t * 2.5));
        this.daVongDem.scale.setScalar(0.94 + 0.08 * Math.sin(this.t * 2.0));
      }
    }

    if (this.trang) {
      this.trang.g.visible = nf > 0.06;
      if (this.trang.g.visible) {
        this.trang.mat.opacity = nf * 0.96;
        this.trang.halMat.opacity = nf * (0.68 + 0.14 * Math.sin(this.t * 1.8));
      }
    }
    this.saoMat.uniforms.uT.value = this.t;
    if (this.saoBang) {
      this.sbT -= s;
      if (this.sbT <= 0 && nf > 0.5) {
        this.sbT = 4.2 + Math.random() * 4.5;
        this.sbP = 1;
        this.saoBang.position.set(18 + Math.random() * 16, 22 + Math.random() * 6, -32 - Math.random() * 10);
      }
      if (this.sbP > 0 && nf > 0.3) {
        this.sbP = Math.max(0, this.sbP - s * 1.8);
        this.saoBang.position.x -= s * 32;
        this.saoBang.position.y -= s * 12;
        this.sbMat.opacity = Math.sin(this.sbP * Math.PI) * nf;
      } else {
        this.sbMat.opacity = 0;
      }
    }

    const rayBase = tr.rayOp != null ? tr.rayOp : 0.2;
    for (const ts of this.tiaSang) {
      ts.mat.opacity = rayBase * (0.72 + 0.28 * Math.sin(this.t * 1.2 + ts.ph));
      ts.grp.position.x = ts.x0 + Math.sin(this.t * 0.35 + ts.ph) * 0.55;
      ts.grp.rotation.z = nf > 0.5 ? 0.26 : -0.34;
    }

    for (const m of this.mayBay) {
      m.grp.position.x += s * m.spd;
      if (m.grp.position.x > 38) m.grp.position.x = -38;
      m.grp.position.y = m.y0 + Math.sin(this.t * 0.7 + m.ph) * 0.24;
    }

    for (const c of this.chimBay) {
      c.grp.visible = df > 0.18;
      if (!c.grp.visible) continue;
      const a = this.t * c.spd + c.ph;
      const x = c.cx + Math.cos(a) * c.rx, z = c.cz + Math.sin(a) * c.rz;
      const nx = -Math.sin(a) * c.rx * c.spd, nz = Math.cos(a) * c.rz * c.spd;
      c.grp.position.set(x, c.y + Math.sin(this.t * 2.2 + c.ph) * 0.32, z);
      c.grp.rotation.y = Math.atan2(nx, nz);
      const fl = Math.sin(this.t * 9.5 + c.ph * 3) * 0.55;
      c.lW.rotation.z = fl; c.rW.rotation.z = -fl;
      c.grp.scale.setScalar(0.85 + 0.15 * df);
    }

    for (const dt0 of this.denTroi) {
      dt0.grp.visible = nf > 0.12;
      if (!dt0.grp.visible) continue;
      const p = (this.t * dt0.spd + dt0.ph) % 1;
      const al = Math.sin(p * Math.PI) * nf;
      dt0.grp.position.set(
        dt0.x0 + Math.sin(this.t * 0.9 + dt0.ph * 12) * 0.9,
        dt0.yBase + p * 12.5,
        dt0.z0 + Math.cos(this.t * 0.7 + dt0.ph * 9) * 0.7
      );
      dt0.grp.scale.setScalar(Math.max(0.05, al * 1.05));
      dt0.halMat.opacity = al * 0.92;
    }

    for (const th of this.thuyen) {
      const a = this.t * th.spd + th.ph;
      const x = th.cx + Math.cos(a) * th.rx, z = th.cz + Math.sin(a) * th.rz;
      const vx = -Math.sin(a) * th.rx * th.spd, vz = Math.cos(a) * th.rz * th.spd;
      th.grp.position.set(x, -0.02 + Math.sin(this.t * 2.1 + th.ph) * 0.06, z);
      th.grp.rotation.y = Math.atan2(-vz, vx);
      th.grp.rotation.z = Math.sin(this.t * 1.8 + th.ph) * 0.07;
      th.den.visible = nf > 0.15;
      th.hal.visible = nf > 0.15;
      if (th.hal.visible) th.hal.material.opacity = nf * (0.78 + 0.18 * Math.sin(this.t * 4.2 + th.ph));
    }

    for (const hd of this.hoaDang) {
      hd.grp.visible = nf > 0.15;
      if (!hd.grp.visible) continue;
      const a = this.t * hd.spd + hd.ang;
      hd.grp.position.set(hd.cx + Math.cos(a) * hd.rad, hd.y0 + Math.sin(this.t * 2.5 + hd.ang) * 0.03, hd.cz + Math.sin(a) * hd.rad * 0.78);
      hd.grp.scale.setScalar(0.85 + 0.25 * nf);
    }

    for (const h of this.hoatVat) {
      if (h.k === 'guong') h.obj.rotation.z -= s * 1.8;
      else if (h.k === 'dieu') {
        h.obj.visible = df > 0.2;
        h.obj.position.y = h.y0 + Math.sin(this.t * 2.4 + h.ph) * 0.25;
        h.obj.rotation.z = Math.sin(this.t * 1.9 + h.ph) * 0.22;
      } else if (h.k === 'co') {
        h.obj.rotation.y = Math.sin(this.t * 5.2 + h.ph) * 0.34;
        h.obj.rotation.z = Math.cos(this.t * 4.1 + h.ph) * 0.1;
      } else if (h.k === 'lua') {
        const sc = (0.75 + nf * 0.45) * (0.85 + 0.25 * Math.sin(this.t * 12 + h.ph));
        h.obj.scale.set(0.9 + 0.14 * Math.cos(this.t * 9 + h.ph), sc, 0.9);
      } else if (h.k === 'den') {
        h.obj.rotation.z = Math.sin(this.t * 2.2 + h.ph) * 0.14;
      } else if (h.k === 'tre') {
        h.obj.rotation.z = Math.sin(this.t * 1.7 + h.ph) * 0.09;
      } else if (h.k === 'sam') {
        h.obj.rotation.y = this.t * 1.9;
        h.obj.position.y = h.y0 + Math.sin(this.t * 3.1) * 0.15;
        h.ring.rotation.x = Math.PI / 2 + Math.sin(this.t * 1.4) * 0.35;
        h.ring.rotation.z = -this.t * 1.4;
      }
    }

    const bp = this.bien.geometry.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i), bz = bp.getZ(i);
      bp.setY(i, this.bienY0[i] + Math.sin(this.t * 1.5 + bx * 0.14 + bz * 0.12) * 0.11);
    }
    bp.needsUpdate = true;
    this.bienLapMat.uniforms.uT.value = this.t;
    for (const sb of this.songBo) {
      if (sb.loai === 'ao') {
        const p = (this.t * 0.45 + sb.ph) % 1;
        sb.mesh.scale.setScalar(0.35 + p * 1.85);
        sb.mat.opacity = (1 - p) * (0.42 + 0.18 * nf);
      } else {
        sb.mesh.scale.setScalar(sb.base * (0.9 + 0.15 * Math.sin(this.t * 2.0 + sb.ph)));
      }
    }

    const moL = st.mo || [];
    const quaL = st.qua || [];
    for (let i = 0; i < this.moc.length; i++) {
      const open = !!moL[i], done = !!quaL[i];
      const fg = this.suong[i];
      const want = open ? 0 : 1;
      const cur = fg.scale.x + (want - fg.scale.x) * Math.min(1, s * 6);
      fg.scale.setScalar(cur);
      fg.visible = cur > 0.03;
      if (fg.visible) {
        fg.rotation.y = this.t * 0.24 + i;
        fg.position.y = Math.sin(this.t * 1.5 + i) * 0.1;
      }
      const dm = this.denMoc[i];
      dm.mesh.visible = open || done;
      dm.hal.visible = dm.mesh.visible && nf > 0.12;
      if (dm.mesh.visible) {
        const pulse = 0.85 + 0.15 * Math.sin(this.t * 3.2 + i);
        dm.mesh.scale.setScalar((done ? 1.18 : 0.84) * pulse);
        dm.mat.color.setHex(this.dem ? (done ? 0xffd95e : 0xb394ff) : (done ? 0xffe478 : 0xfff3c2));
        if (dm.hal.visible) {
          dm.halMat.color.setHex(done ? 0xffb838 : 0x9b7cff);
          dm.halMat.opacity = nf * (done ? 0.92 : 0.72) * pulse;
        }
      }
    }

    const curI = st.cur != null ? st.cur : 0;
    const mc = this.moc[curI];
    if (mc && this.goi) {
      this.goi.g.visible = true;
      this.goi.g.position.set(mc.wx, mc.wy, mc.wz);
      const sc = 0.92 + 0.16 * Math.sin(this.t * 4.2);
      this.goi.vong.scale.setScalar(sc);
      this.goi.sao.position.y = 3.75 + Math.sin(this.t * 3.4) * 0.26;
      this.goi.sao.rotation.y = this.t * 2.1;
    }

    if (this.daDen) {
      this.daDen.visible = !!st.daMo;
      this.daDen.scale.setScalar(0.9 + 0.18 * Math.sin(this.t * 2.8));
    }
    if (this.batPos && this.batPos.non) {
      this.batPos.non.position.y = 0.65 + Math.abs(Math.sin(this.t * 2.2)) * 0.1;
    }

    // Hạt thời tiết & đom đóm: TẮT HẲN ban ngày
    this.ttMesh.visible = nf > 0.08;
    this.ttMat.uniforms.uOp.value = nf * 0.76;
    if (this.ttMesh.visible) {
      const tp = this.ttGeo.attributes.position;
      for (let i = 0; i < this.ttInfo.length; i++) {
        const info = this.ttInfo[i], b = DAO_BAI[info.v];
        let x = tp.getX(i) / DAO_W, y = tp.getY(i), z = tp.getZ(i) / DAO_W;
        if (info.v === 0) { x += Math.sin(this.t * 0.7 + info.ph) * s * 0.25; y += s * 0.28 * info.sp; }
        else if (info.v === 1) { x -= s * 0.55 * info.sp; z += Math.sin(this.t * 1.4 + info.ph) * s * 0.3; y -= s * 0.25 * info.sp; }
        else { x += Math.cos(this.t * 1.1 + info.ph) * s * 0.35; y += s * 0.65 * info.sp; }
        const gnd = Math.max(0.25, daoWY(x, z));
        if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 4.6 || y < gnd + 0.25) {
          x = b.x0 + ((i * 73 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 41 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.3, daoWY(x, z)) + (info.v === 1 ? 3.6 : 0.4);
        }
        tp.setXYZ(i, daoWX(x), y, daoWZ(z));
      }
      tp.needsUpdate = true;
    }

    this.domMat.uniforms.uT.value = this.t;
    this.domMat.uniforms.uOp.value = nf * 0.96;
    this.domMesh.visible = nf > 0.06;
    if (this.domMesh.visible) {
      const dp0 = this.domGeo.attributes.position;
      for (let i = 0; i < this.domInfo.length; i++) {
        const info = this.domInfo[i], b = DAO_BAI[info.v];
        let x = dp0.getX(i) / DAO_W, y = dp0.getY(i), z = dp0.getZ(i) / DAO_W;
        if (info.v === 2) { x += Math.cos(this.t * 1.4 + info.ph) * s * 0.4; y += s * 0.95 * info.sp; }
        else { x += Math.sin(this.t * 1.1 + info.ph) * s * 0.36; z += Math.cos(this.t * 0.9 + info.ph * 1.3) * s * 0.36; y += Math.sin(this.t * 1.8 + info.ph) * 0.35 * s; }
        const gnd = Math.max(0.3, daoWY(x, z));
        if (info.cayDa) {
          if (Math.hypot(x + 6.5, z + 2.1) > 2.4 || y < gnd + 0.3 || y > gnd + 4.5) {
            x = -6.5 + Math.cos(this.t + i) * 1.4; z = -2.1 + Math.sin(this.t + i) * 1.4; y = gnd + 0.8 + (i % 5) * 0.5;
          }
        } else if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 4.6 || y < gnd + 0.3) {
          x = b.x0 + ((i * 67 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 43 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.3, daoWY(x, z)) + 0.6 + (i % 5) * 0.5;
        }
        dp0.setXYZ(i, daoWX(x), y, daoWZ(z));
      }
      dp0.needsUpdate = true;
    }

    this.setT -= s;
    if (this.setT <= 0) {
      this.setT = (this.dem ? 2.4 : 4.4) + Math.random() * 2.8;
      this.setLoe = 1;
      if (this.setTia) this.setTia.rotation.y = Math.random() * Math.PI * 2;
    }
    if (this.setLoe > 0) {
      this.setLoe = Math.max(0, this.setLoe - s * 4.8);
      this.setDen.intensity = this.setLoe * (this.dem ? 20 : 9.5);
      if (this.setTia) this.setTia.material.opacity = Math.min(1, this.setLoe * 1.35);
    } else {
      this.setDen.intensity = 0;
      if (this.setTia) this.setTia.material.opacity = 0;
    }

    // Linh thú 3D dạo quanh bãi cỏ từng vùng: tự tránh công trình, tránh nước, tránh lối đi chính và GIỮ KHOẢNG CÁCH với nhau!
    this.nangCapThu3D();
    for (const p of this.thuDi) {
      if (p.nhay > 0) p.nhay = Math.max(0, p.nhay - s * 2.1);
      const dx = p.gx - p.x, dz = p.gz - p.z, d = Math.hypot(dx, dz);
      let hop = 0, nghieng = 0;
      if (d > 0.08) {
        const sp = 0.58 * s;
        const k = Math.min(1, sp / d);
        const nx = p.x + dx * k, nz = p.z + dz * k;
        // Kiểm tra bước kế tiếp không đâm vào nước, công trình hay linh thú khác!
        if (this._viTriThuTot(nx, nz, p.id, false)) {
          p.x = nx; p.z = nz;
          const tgtYaw = Math.atan2(dx, dz) * (180 / Math.PI);
          let diff = ((tgtYaw - p.yaw + 540) % 360) - 180;
          p.yaw += diff * Math.min(1, s * 6.5);
          p.buoc += s * 8.0;
          hop = Math.abs(Math.sin(p.buoc)) * 0.14;
          nghieng = Math.sin(p.buoc) * 4.2;
        } else {
          // Dừng êm & chọn điểm đến thoáng mới
          p.gx = p.x; p.gz = p.z; p.cho = 0.5;
        }
      } else {
        p.cho -= s;
        if (p.cho <= 0) {
          const b = DAO_BAI[p.que] || DAO_BAI[0];
          for (let tr0 = 0; tr0 < 14; tr0++) {
            // Chọn điểm dạo mới bán kính gần quanh vùng (giữ đường thẳng đi tới cũng sạch chướng ngại!)
            const ang = Math.random() * Math.PI * 2, rad = 0.8 + Math.random() * 1.4;
            const nx = Math.min(b.x1 - 0.5, Math.max(b.x0 + 0.5, p.x + Math.cos(ang) * rad));
            const nz = Math.min(b.z1 - 0.5, Math.max(b.z0 + 0.5, p.z + Math.sin(ang) * rad));
            const mx = (p.x + nx) * 0.5, mz = (p.z + nz) * 0.5;
            if (this._viTriThuTot(nx, nz, p.id, true) && this._viTriThuTot(mx, mz, p.id, false)) {
              p.gx = nx; p.gz = nz; break;
            }
          }
          p.cho = 1.8 + Math.random() * 2.6;
        }
      }
      const nhayH = p.nhay > 0 ? Math.sin(p.nhay * Math.PI) * 0.98 : 0;
      p.wx = daoWX(p.x); p.wz = daoWZ(p.z); p.wy = Math.max(0.24, daoWY(p.x, p.z));
      p.grp.position.set(p.wx, p.wy, p.wz);
      p.holder.position.y = hop + nhayH;
      if (p.con) {
        p.con.yaw = p.yaw + (p.nhay > 0 ? (1 - p.nhay) * 360 : 0);
        p.con.ng[2] = nghieng;
        p.con.buoc(ms);
      } else if (p.tam) {
        p.holder.rotation.y = p.yaw * (Math.PI / 180);
      }
    }
  }

  ve() {
    if (!this.mo_) return;
    this.r.render(this.s, this.cam);
  }

  chieu(wx, wy, wz, vw, vh) {
    this._v.set(wx, wy, wz).project(this.cam);
    const sx = (this._v.x * 0.5 + 0.5) * vw;
    const sy = (-this._v.y * 0.5 + 0.5) * vh;
    const ok = this._v.z >= -1 && this._v.z <= 1 && sx >= -40 && sx <= vw + 40 && sy >= -40 && sy <= vh + 40;
    return { x: sx, y: sy, ok };
  }

  diem(vw, vh) {
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.wx, m.wy + 2.35, m.wz, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.wx, this.daPos.wy + 3.5, this.daPos.wz, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.wx, this.batPos.wy + 1.45, this.batPos.wz, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.wx, p.wy + 1.15, p.wz, vw, vh)));
    return { ai, da, bat, thu };
  }

  dong() {
    if (!this.mo_ && !this.r) return;
    this.mo_ = 0;
    try {
      for (const p of this.thuDi) {
        if (p.con) { try { p.con.huy(); } catch (_) {} }
      }
      this.thuDi = [];
      this.thuKey = '';
      for (const g of this.geos) g.dispose();
      for (const m of this.mats) m.dispose();
      for (const t of this.texs) t.dispose();
      this.geos = []; this.mats = []; this.texs = [];
      if (this.r) {
        this.r.renderLists.dispose();
        const gl = this.r.getContext && this.r.getContext();
        this.r.dispose();
        const ext = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
    } catch (e) { console.warn('đóng bando3d', e); }
    this.r = null; this.cv = null; this.s = null; this.cam = null;
    this.moc = []; this.suong = []; this.denMoc = [];
    this.denVung = []; this.quangDem = []; this.cuaSoDem = []; this.hoaSenDem = [];
    this.dungNham = []; this.hoatVat = []; this.thuyen = []; this.hoaDang = [];
    this.mayBay = []; this.chimBay = []; this.denTroi = []; this.tiaSang = [];
    this.songBo = []; this.nuocMats = []; this.trang = null; this.saoBang = null;
    this._bienMats = []; this.vatDat = []; this._duongPts = []; this._senPts = [];
  }
}
