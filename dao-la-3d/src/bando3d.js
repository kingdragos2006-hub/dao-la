// ===== Bản đồ sống 3D (v2.7): Đảo Lá dân gian sống động, sắc nét, mịn màng & rực rỡ =====
// - Địa hình lưới mịn (smooth normals) kết hợp shader đa vùng theo từng điểm ảnh (0 răng cưa ranh giới cát/cỏ/ruộng/gạch/núi).
// - Đường làng, sân gạch & bậc đá núi vẽ liền mạch theo đường cong mềm hòa quyện vào vùng đất xung quanh (0 hộp chồng lấn, 0 đứt đoạn).
// - Sông Làng có thác nước đổ từ khe núi đầu nguồn, cửa sông & lạch Cầu Gió hòa êm ra biển, sóng bờ ôm sát đường bờ tự nhiên.
// - Nền đất nhà dân gian có sân hiên, bậc tam cấp, lối rẽ nhỏ; bệ móng riêng khớp khít từng công trình (0 hở chân, 0 lệch trụ).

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

// Hình dáng đảo địa hình bậc thềm & vách núi độ dốc cực lớn: đồng bằng ven biển thấp phẳng -> gò Ruộng Cạn/Sân Đình/Cây Đa vách dựng -> 4 tầng vách núi Vách Dê -> Rừng Than -> Đường Mây -> ĐỈNH SẤM chọc trời!
function daoCao(x, z) {
  const g = (cx, cz, rx, rz) => {
    const dx = (x - cx) / rx, dz = (z - cz) / rz;
    return Math.exp(-(dx * dx + dz * dz));
  };
  // Hàm bậc thềm vách dựng (mesa cliff): đỉnh phẳng đặt công trình chắc chắn, sườn vách dốc 55-70 độ cực kỳ hùng vĩ!
  const mesa = (cx, cz, rx, rz, pw = 3) => {
    const dx = (x - cx) / rx, dz = (z - cz) / rz;
    const d2 = dx * dx + dz * dz;
    return 1 / (1 + Math.pow(d2, pw));
  };
  let m =
    g(-6.3, 3.3,  4.4, 3.7) * 1.18 +
    g(-3.4, 3.1,  3.7, 3.6) * 1.05 +
    g(-6.5, -2.1, 3.1, 2.7) * 1.15 +
    g(-1.0, 5.2,  2.15, 1.92) * 0.8 +
    g(4.6,  3.1,  4.55, 3.55) * 1.19 +
    g(1.6,  4.2,  2.4, 2.2) * 0.88 +
    g(8.2,  0.4,  2.75, 2.15) * 0.98 +
    g(0.6,  0.7,  4.4, 3.2) * 0.86 +
    g(1.1,  -4.8, 6.4, 3.6) * 1.38 +
    g(-2.8, -4.6, 3.3, 2.8) * 1.06 +
    g(5.0,  -2.6, 3.2, 2.7) * 1.04;

  m -= g(2.9,  7.2,  2.3, 1.7) * 0.72;
  m -= g(8.9,  3.5,  1.8, 1.9) * 0.65;
  m -= g(-9.8, 0.2,  2.2, 2.0) * 0.68;
  m -= g(-4.7, 7.3,  2.2, 1.5) * 0.56;
  m -= g(8.2,  -2.4, 1.9, 1.6) * 0.52;
  m += Math.sin(x * 0.68 + z * 0.52) * 0.042 + Math.cos(x * 0.44 - z * 0.74) * 0.032;

  if (m < 0.34) return -0.95 + (Math.max(0, m) / 0.34) * 0.9;
  let h = (m - 0.34) * 0.36;

  // Vùng đồng bằng thấp sát biển & cửa sông: Bờ Cỏ, Bãi Lầy, bãi cát Trốn Tìm
  h -= g(-8.1, 4.5, 1.75, 1.65) * 0.10;
  h -= g(1.4,  4.6, 1.65, 1.55) * 0.32;
  h -= g(-0.9, 5.3, 1.55, 1.45) * 0.28;

  // Các bậc thềm vách dốc rõ rệt ở Bãi Sương & Vịnh Nồm: Ruộng Cạn, Cổng Gạch, Sân Đình, Cầu Gió, Gò Cây Đa
  h += mesa(-6.0, 1.9, 1.85, 1.55, 3) * 0.84;   // Ruộng Cạn: đồi ruộng bậc thang vách dốc
  h += mesa(-3.7, 4.6, 1.48, 1.38, 3) * 0.50;   // Cổng Gạch: gò tam quan
  h += mesa(5.9,  4.1, 2.15, 1.75, 3) * 0.98;   // Sân Đình: bậc thềm đình cao nhìn ra vịnh
  h += mesa(8.1,  0.4, 1.65, 1.35, 3) * 0.74;   // Cầu Gió: mũi đá cao đón gió biển
  h += mesa(-6.5, -2.1, 2.05, 1.75, 3.5) * 1.88;// Gò Cây Đa: vách đất cổ thụ dựng cao vút!

  // Dãy núi Đỉnh Sấm Khan — 4 tầng vách đá dựng cực dốc (60-70 độ) chồng tầng lên trời!
  const wallN = 1 / (1 + Math.exp((z + 1.82 + Math.sin(x * 0.38) * 0.30) * 3.2));
  const maskN = mesa(1.2, -4.6, 6.3, 3.9, 3);
  h += wallN * maskN * 1.85;
  h += mesa(5.0,  -2.4, 1.68, 1.48, 3.5) * 1.42; // Vách Dê: mỏm vách đá dựng đứng
  h += mesa(1.8,  -3.5, 1.85, 1.55, 3.5) * 1.68; // Rừng Than: cao nguyên vách núi lửa đen
  h += mesa(-2.5, -4.6, 1.95, 1.65, 3.5) * 2.58; // Đường Mây: sống núi cao vút xuyên tầng mây
  h += mesa(1.4,  -6.3, 2.15, 1.75, 4.0) * 3.48; // ĐỈNH SẤM: đỉnh núi tháp đá chọc trời uy nghi nhất đảo!
  // Các chóp núi vách dựng phông nền hùng vĩ phía sau
  h += mesa(-5.4, -6.2, 1.85, 1.65, 3.0) * 3.85;
  h += mesa(-1.2, -7.8, 2.15, 1.65, 3.0) * 4.45;
  h += mesa(4.8,  -6.6, 2.25, 1.75, 3.0) * 4.55;
  h += mesa(7.1,  -4.4, 1.75, 1.55, 3.0) * 3.25;

  // Ruộng bậc thang sắc nét tại Ruộng Cạn
  const ruongW = g(-6.2, 1.9, 2.1, 1.7);
  if (ruongW > 0.18) {
    const u = h * 4.5;
    const fl = Math.floor(u), fr = u - fl;
    const sm = fl + (fr < 0.76 ? fr * 0.12 : 0.0912 + ((fr - 0.76) / 0.24) * 0.9088);
    const bac = sm / 4.5;
    const w = Math.min(1, (ruongW - 0.18) / 0.55) * 0.65;
    h = h * (1 - w) + bac * w;
  }

  // Gợn đồi đất nặn mềm mại
  h += Math.sin(x * 0.5 + z * 0.36) * 0.036 + Math.cos(x * 0.32 - z * 0.58) * 0.028;

  // Khoét lòng hồ Ao Làng & Đầm Sen mở rộng hình dáng tự nhiên uốn lượn (đáy vẫn > 0.15 cho phép thử địa hình)
  const dAoC = daoHoAoD(x, z);
  if (dAoC < 1.15) {
    const t = Math.max(0, 1 - (dAoC / 1.15) * (dAoC / 1.15));
    h = Math.max(0.16, h - Math.pow(t, 1.35) * 0.42);
  }
  const dSenC = daoHoSenD(x, z);
  if (dSenC < 1.15) {
    const t = Math.max(0, 1 - (dSenC / 1.15) * (dSenC / 1.15));
    h = Math.max(0.16, h - Math.pow(t, 1.35) * 0.44);
  }

  // Khoét lòng Sông Làng êm từ hồ chân thác đầu nguồn (z = -2.05) tới cửa biển phía nam
  if (z > -2.15 && z < 7.0) {
    const fadeIn = Math.min(1, Math.max(0, (z + 2.15) / 0.45));
    const ds = Math.abs(x - daoSuoiX(z));
    const rong = 0.58 + (z > 4.2 ? (z - 4.2) * 0.22 : 0);
    if (ds < rong) {
      const t = 1 - ds / rong;
      h -= t * t * (3 - 2 * t) * 0.30 * fadeIn;
    }
  }
  // Khoét hẻm lạch nước sâu dưới gầm Cầu Gió nối thông ra biển hai đầu
  if (z > -2.3 && z < 3.5) {
    const dk = Math.abs(x - daoKenhX(z));
    if (dk < 0.62) {
      const t = 1 - dk / 0.62;
      h -= t * t * (3 - 2 * t) * 0.52;
    }
  }
  return Math.max(-0.95, h);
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

// Bầu trời & ánh sáng rực rỡ sắc nét ban ngày, huyền ảo ấm áp hội làng ban đêm
function daoTroi(gio, dem) {
  if (dem) {
    return {
      sky: 0x050b20, fog: 0x0a1535, sea: 0x061536, foam: 0x5c8cd6,
      hSky: 0x567ae0, hGnd: 0x1a0e34, hI: 0.62,
      sCol: 0x96c2ff, sI: 1.08, sPos: [22, 32, -16],
      rimCol: 0x6a8af0, rimI: 0.68,
      stars: 1.0, lantern: 1.92, night: 1.0, fogA: 0.84,
      rayCol: 0x82b8ff, rayOp: 0.2,
    };
  }
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) {
    return {
      sky: 0x82dafb, fog: 0xc2f0ff, sea: 0x12a4ce, foam: 0xf6fdfd,
      hSky: 0xeafaff, hGnd: 0xc49458, hI: 1.58,
      sCol: 0xffe4a0, sI: 3.18, sPos: [30, 27, 20],
      rimCol: 0xfff2c8, rimI: 0.6,
      stars: 0.0, lantern: 0.08, night: 0.0, fogA: 0.86,
      rayCol: 0xffe6a2, rayOp: 0.22,
    };
  }
  if (g >= 9 && g < 16) {
    return {
      sky: 0x48c6f8, fog: 0x9ce5fc, sea: 0x0e96c8, foam: 0xf9ffff,
      hSky: 0xf0fcff, hGnd: 0xc28f52, hI: 1.65,
      sCol: 0xfff6d8, sI: 3.36, sPos: [-20, 39, 24],
      rimCol: 0xc8f2ff, rimI: 0.62,
      stars: 0.0, lantern: 0.0, night: 0.0, fogA: 0.85,
      rayCol: 0xfff3be, rayOp: 0.22,
    };
  }
  if (g >= 16 && g < 19) {
    return {
      sky: 0xf4a456, fog: 0xfac996, sea: 0x1e88b0, foam: 0xffe8ca,
      hSky: 0xffe3b8, hGnd: 0xa46c40, hI: 1.52,
      sCol: 0xffb860, sI: 3.22, sPos: [-32, 23, 18],
      rimCol: 0xffd288, rimI: 0.7,
      stars: 0.0, lantern: 0.26, night: 0.04, fogA: 0.84,
      rayCol: 0xffca7a, rayOp: 0.28,
    };
  }
  return {
    sky: 0x72c4ee, fog: 0xbce2f6, sea: 0x168eba, foam: 0xf4fbfd,
    hSky: 0xe0f4ff, hGnd: 0xb08450, hI: 1.58,
    sCol: 0xffde96, sI: 3.12, sPos: [26, 29, 20],
    rimCol: 0xffe8ba, rimI: 0.58,
    stars: 0.0, lantern: 0.16, night: 0.0, fogA: 0.85,
    rayCol: 0xffe49a, rayOp: 0.2,
  };
}

function taoVanClay(aniso = 4) {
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
      const v = sample(x, y, 6) * 0.55 + sample(x, y, 12) * 0.3 + Math.sin((x * 0.22 + y * 0.14) + Math.sin(y * 0.08) * 2.2) * 0.08 + R() * 0.05;
      const b = Math.max(0, Math.min(255, Math.round(v * 235)));
      const i = (x + y * n) * 4;
      im.data[i] = b; im.data[i + 1] = b; im.data[i + 2] = b; im.data[i + 3] = 255;
    }
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(10, 10);
  t.anisotropy = aniso;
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

// Hoành Phi & Câu Đối độ phân giải cao + lọc dị hướng (anisotropy) chống nhòe/răng cưa ở góc nhìn nghiêng
function taoBienTex(chu, kieu = 'hoanh', nen = '#7c1712', vien = '#f5ca4c', aniso = 4) {
  const doc = kieu === 'caudoi';
  const w = doc ? 160 : 448, h = doc ? 448 : 160;
  const c = mkCanvas(w, h), g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, nen);
  bg.addColorStop(0.5, nen === '#7c1712' ? '#a42219' : nen);
  bg.addColorStop(1, '#460c08');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = vien;
  g.lineWidth = 10;
  g.strokeRect(9, 9, w - 18, h - 18);
  g.lineWidth = 3.6;
  g.strokeRect(21, 21, w - 42, h - 42);
  g.fillStyle = vien;
  for (const [cx, cy] of [[21, 21], [w - 21, 21], [21, h - 21], [w - 21, h - 21]]) {
    g.beginPath(); g.arc(cx, cy, 7.5, 0, Math.PI * 2); g.fill();
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (doc) {
    const tu = String(chu || '').trim().split(/\s+/);
    const fs = tu.length <= 4 ? 44 : 36;
    g.font = `900 ${fs}px "Be Vietnam Pro", "Segoe UI", Tahoma, sans-serif`;
    const step = (h - 78) / Math.max(1, tu.length);
    tu.forEach((word, i) => {
      const y0 = 44 + step * (i + 0.5);
      g.fillStyle = '#320604';
      g.fillText(word, w / 2 + 3, y0 + 3, w - 44);
      g.fillStyle = '#fff1a6';
      g.fillText(word, w / 2, y0, w - 44);
    });
  } else {
    const text = String(chu || '').trim();
    const fs = text.length > 9 ? 54 : 66;
    g.font = `900 ${fs}px "Be Vietnam Pro", "Segoe UI", Tahoma, sans-serif`;
    g.fillStyle = '#2b0604';
    g.fillText(text, w / 2 + 4, h / 2 + 5, w - 58);
    g.fillStyle = '#fff3ad';
    g.fillText(text, w / 2, h / 2 + 2, w - 58);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// Bản đồ mặt nạ vector độ phân giải cao (R: đường đi liền mạch, G: nền sân nhà & sân làng, B: sân lát gạch Bát Tràng / đá xanh chùa đền)
// Dùng phép cộng kênh độc lập ('lighter' trên nền đen đặc A=1) nên giao lộ chữ T/Y mượt tuyệt đối, KHÔNG chồng viền, KHÔNG răng cưa!
const MASK_W = 66, MASK_H = 54;
function taoBanDoMask(tuyenDuong, sanNha, sanGach, sz = 1024, aniso = 4) {
  const c = mkCanvas(sz, sz), g = c.getContext('2d');
  const toX = wx => ((wx + MASK_W * 0.5) / MASK_W) * sz;
  const toY = wz => ((wz + MASK_H * 0.5) / MASK_H) * sz;
  const pxU = sz / MASK_W;

  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#000000';
  g.fillRect(0, 0, sz, sz);
  g.globalCompositeOperation = 'lighter';
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // 1) Kênh R: Mạng lưới đường làng & đường đá núi (vẽ đồng thời mọi nhánh trong cùng 1 beginPath mỗi lớp để giao lộ gộp mịn 100%!)
  const roadLayers = [
    [2.55, 0.08], [2.15, 0.09], [1.82, 0.11], [1.54, 0.12],
    [1.32, 0.15], [1.14, 0.16], [0.98, 0.15], [0.80, 0.14],
  ];
  for (const [wMul, al] of roadLayers) {
    g.strokeStyle = `rgba(255,0,0,${al})`;
    g.lineWidth = wMul * pxU;
    g.beginPath();
    for (const seg of tuyenDuong) {
      const pts = seg.pts;
      if (pts.length < 2) continue;
      g.moveTo(toX(pts[0][0]), toY(pts[0][1]));
      for (let i = 1; i < pts.length; i++) g.lineTo(toX(pts[i][0]), toY(pts[i][1]));
    }
    g.stroke();
  }

  // 2) Kênh G: Nền đất sân nhà dân gian, sân phơi, sân cổng & lối nhỏ từ hiên nhà ra đường chính
  const yardLayers = [
    [1.42, 0.10], [1.24, 0.13], [1.08, 0.16], [0.94, 0.20], [0.80, 0.22], [0.64, 0.20],
  ];
  for (const [sMul, al] of yardLayers) {
    g.fillStyle = `rgba(0,255,0,${al})`;
    g.strokeStyle = `rgba(0,255,0,${al})`;
    g.beginPath();
    for (const y of sanNha) {
      g.save();
      g.translate(toX(y.wx), toY(y.wz));
      g.rotate(-(y.rotY || 0));
      const hw = y.rx * sMul * pxU, hd = y.rz * sMul * pxU, rr = Math.min(hw, hd) * (y.tron ? 0.95 : 0.45);
      g.moveTo(-hw + rr, -hd);
      g.lineTo(hw - rr, -hd); g.quadraticCurveTo(hw, -hd, hw, -hd + rr);
      g.lineTo(hw, hd - rr);  g.quadraticCurveTo(hw, hd, hw - rr, hd);
      g.lineTo(-hw + rr, hd); g.quadraticCurveTo(-hw, hd, -hw, hd - rr);
      g.lineTo(-hw, -hd + rr); g.quadraticCurveTo(-hw, -hd, -hw + rr, -hd);
      g.restore();
    }
    g.fill();

    // Lối rẽ nhỏ từ bậc tam cấp nhà dân ra đường làng gần nhất
    g.lineWidth = 0.78 * sMul * pxU;
    g.beginPath();
    for (const y of sanNha) {
      if (!y.loi) continue;
      g.moveTo(toX(y.loi[0]), toY(y.loi[1]));
      g.lineTo(toX(y.loi[2]), toY(y.loi[3]));
    }
    g.stroke();
  }

  // 3) Kênh B: Sân gạch Bát Tràng đỏ (Sân Đình & Chợ Quê, Cổng Gạch) và sân đá xanh chùa/đền trên núi
  const brickLayers = [
    [1.22, 0.11], [1.12, 0.15], [1.03, 0.20], [0.95, 0.26], [0.87, 0.28],
  ];
  for (const [sMul, al] of brickLayers) {
    g.fillStyle = `rgba(0,0,255,${al})`;
    g.beginPath();
    for (const b of sanGach) {
      g.save();
      g.translate(toX(b.wx), toY(b.wz));
      g.rotate(-(b.rotY || 0));
      const hw = b.rx * sMul * pxU, hd = b.rz * sMul * pxU, rr = Math.min(hw, hd) * (b.tron ? 0.92 : 0.28);
      g.moveTo(-hw + rr, -hd);
      g.lineTo(hw - rr, -hd); g.quadraticCurveTo(hw, -hd, hw, -hd + rr);
      g.lineTo(hw, hd - rr);  g.quadraticCurveTo(hw, hd, hw - rr, hd);
      g.lineTo(-hw + rr, hd); g.quadraticCurveTo(-hw, hd, -hw, hd - rr);
      g.lineTo(-hw, -hd + rr); g.quadraticCurveTo(-hw, -hd, -hw + rr, -hd);
      g.restore();
    }
    g.fill();
  }

  const t = new THREE.CanvasTexture(c);
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// Bộ gộp hình đất nặn tĩnh tốc độ cao (2 draw call cho toàn bộ kiến trúc & cây cối trên đảo)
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
      const k = Math.max(0.78, Math.min(1.18, 1 + (n.y * 0.5 + (ly > 0 ? 0.2 : -0.32)) * shade));
      C.push(Math.min(1, r0 * k), Math.min(1, g0 * k), Math.min(1, b0 * k));
    }
    if (idx) { for (let i = 0; i < idx.count; i++) I.push(base + idx.getX(i)); }
    else { for (let i = 0; i < pos.count; i++) I.push(base + i); }
  }
  doan(ax, ay, az, bx, by, bz, rA, rB, hex, seg = 8) {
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
    const nx = 10, nz = 7;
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
        const corner = Math.pow(Math.abs(xNorm) * Math.abs(zNorm), 2.15);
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
    this.doan(r1x, r1y, r1z, r2x, r2y, r2z, 0.062, 0.062, colRidge, 8);
    if (dauDao) {
      for (const sx of [-1, 1]) {
        const [kx, ky, kz] = toW(sx * ridgeHW * 1.06, h + 0.04, 0);
        const [kx2, ky2, kz2] = toW(sx * (ridgeHW * 1.18 + 0.06), h + 0.24, 0);
        this.doan(kx, ky, kz, kx2, ky2, kz2, 0.055, 0.024, colRidge, 6);
        for (const sz of [-1, 1]) {
          const [cx1, cy1, cz1] = toW(sx * hw * 1.02, h * 0.16, sz * hd * 1.02);
          const [cx2, cy2, cz2] = toW(sx * hw * 1.2, h * 0.44, sz * hd * 1.2);
          this.doan(cx1, cy1, cz1, cx2, cy2, cz2, 0.05, 0.02, colRidge, 6);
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
    cyl6: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
    cyl8: new THREE.CylinderGeometry(0.5, 0.5, 1, 12),
    cyl10: new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
    cyl16: new THREE.CylinderGeometry(0.5, 0.5, 1, 20),
    cone4: new THREE.ConeGeometry(0.5, 1, 5),
    cone6: new THREE.ConeGeometry(0.5, 1, 8),
    rock: new THREE.IcosahedronGeometry(0.5, 0),
    ico0: new THREE.IcosahedronGeometry(0.5, 1),
    ico1: new THREE.IcosahedronGeometry(0.5, 2),
    oct: new THREE.SphereGeometry(0.5, 7, 5),
  };
}
function huyBoMau(M) { for (const k in M) M[k].dispose(); }

function caoNenDat(wx, wz, w = 2.0, d = 1.6) {
  const hw = w * 0.45, hd = d * 0.45;
  const hs = [
    daoWY(wx / DAO_W, wz / DAO_W),
    daoWY((wx - hw) / DAO_W, (wz - hd) / DAO_W),
    daoWY((wx + hw) / DAO_W, (wz - hd) / DAO_W),
    daoWY((wx - hw) / DAO_W, (wz + hd) / DAO_W),
    daoWY((wx + hw) / DAO_W, (wz + hd) / DAO_W),
  ];
  const wy = Math.max(0.24, Math.max(...hs) - 0.03);
  const minY = Math.min(...hs) - 2.35;
  return { wy, mongH: Math.max(0.95, wy - minY) };
}

// Bệ thềm chữ nhật giật cấp đá ong / gạch Bát Tràng / đá xanh cắm sâu vào nền dốc, có bậc tam cấp mặt tiền khớp khít (0 hở chân, 0 tràn trụ!)
function veBeThem(gop, M, wx, wy, wz, w, d, mongH, cDuoi, cTren, rotY = 0, bacTruoc = true, wBac = 1.2) {
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];
  gop.them(M.box, cDuoi, wx, wy + 0.06 - mongH * 0.5, wz, 0, rotY, 0, w + 0.24, mongH, d + 0.24, 0.1);
  gop.them(M.box, cTren, wx, wy + 0.11, wz, 0, rotY, 0, w, 0.14, d, 0.08);
  if (bacTruoc) {
    const [b1x, b1y, b1z] = toW(0, 0.04, d * 0.5 + 0.14);
    const [b2x, b2y, b2z] = toW(0, -0.05, d * 0.5 + 0.30);
    gop.them(M.box, cTren, b1x, b1y, b1z, 0, rotY, 0, wBac, 0.22, 0.24, 0.08);
    gop.them(M.box, cDuoi, b2x, b2y, b2z, 0, rotY, 0, wBac + 0.14, 0.26, 0.26, 0.1);
  }
}

// ===== Thực vật & Kiến trúc dân gian Việt Nam mịn màng, rực rỡ =====

function veCayDa(gop, M, wx, wy, wz, sc = 1.0, seed = 1) {
  let sd = (seed * 9301 + 49297) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x5e3d24, cVoDam = 0x462b18, cRe = 0x6e4a2d;
  const cLa0 = 0x1d5928, cLa1 = 0x2b7c35, cLa2 = 0x42a23f, cLa3 = 0x66c449;

  gop.them(M.cyl10, 0x3b7438, wx, wy - 0.12 * sc, wz, 0, 0, 0, 2.08 * sc, 0.42 * sc, 2.08 * sc, 0.12);
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + (R() - 0.5) * 0.24;
    const len = (1.08 + R() * 0.36) * sc;
    const mx = wx + Math.cos(a) * len * 0.55, mz = wz + Math.sin(a) * len * 0.55;
    const ex = wx + Math.cos(a) * len, ez = wz + Math.sin(a) * len;
    const ey = Math.min(wy - 0.22 * sc, daoWY(ex / DAO_W, ez / DAO_W) - 0.28 * sc);
    gop.doan(wx + Math.cos(a) * 0.34 * sc, wy + 0.86 * sc, wz + Math.sin(a) * 0.34 * sc, mx, wy + 0.22 * sc, mz, 0.22 * sc, 0.16 * sc, cVo, 7);
    gop.doan(mx, wy + 0.22 * sc, mz, ex, ey, ez, 0.16 * sc, 0.07 * sc, cVoDam, 6);
  }

  const hThan = 2.05 * sc;
  gop.doan(wx, wy - 0.3 * sc, wz, wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, 0.6 * sc, 0.46 * sc, cVo, 10);
  gop.doan(wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, wx, wy + hThan, wz, 0.46 * sc, 0.4 * sc, cVo, 10);
  for (let k = 0; k < 5; k++) {
    const a = k * 1.25 + seed;
    gop.doan(
      wx + Math.cos(a) * 0.42 * sc, wy + 0.08 * sc, wz + Math.sin(a) * 0.42 * sc,
      wx + Math.cos(a + 0.35) * 0.3 * sc, wy + hThan * 0.92, wz + Math.sin(a + 0.35) * 0.3 * sc,
      0.15 * sc, 0.11 * sc, k % 2 ? cVoDam : cRe, 6
    );
  }

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.28 + (R() - 0.5) * 0.22;
    const vLen = (1.38 + R() * 0.4) * sc;
    const vCao = (1.02 + R() * 0.38) * sc;
    const p1x = wx + Math.cos(a) * vLen * 0.52, p1y = wy + hThan + vCao * 0.58, p1z = wz + Math.sin(a) * vLen * 0.52;
    const p2x = wx + Math.cos(a) * vLen, p2y = wy + hThan + vCao, p2z = wz + Math.sin(a) * vLen;
    gop.doan(wx, wy + hThan * 0.88, wz, p1x, p1y, p1z, 0.23 * sc, 0.15 * sc, cVo, 7);
    gop.doan(p1x, p1y, p1z, p2x, p2y, p2z, 0.15 * sc, 0.08 * sc, cRe, 6);
    const a2 = a + (k % 2 ? 0.52 : -0.52);
    const qx = p1x + Math.cos(a2) * 0.82 * sc, qy = p1y + 0.52 * sc, qz = p1z + Math.sin(a2) * 0.82 * sc;
    gop.doan(p1x, p1y, p1z, qx, qy, qz, 0.11 * sc, 0.055 * sc, cVoDam, 6);

    for (let r = 0; r < 2; r++) {
      const f = 0.42 + r * 0.32;
      const rx0 = wx + (p2x - wx) * f + (R() - 0.5) * 0.12 * sc;
      const ry0 = wy + hThan + (p2y - wy - hThan) * f;
      const rz0 = wz + (p2z - wz) * f + (R() - 0.5) * 0.12 * sc;
      // Tránh rễ phụ đâm trúng phía đông nam nơi đặt miếu gốc đa
      if (rx0 - wx > 1.05 * sc && rz0 - wz > 0.65 * sc) continue;
      const gy = daoWY(rx0 / DAO_W, rz0 / DAO_W) - 0.18 * sc;
      gop.doan(rx0, ry0, rz0, rx0, gy, rz0, 0.042 * sc, 0.036 * sc, cRe, 5);
    }

    const rTan = (0.98 + R() * 0.2) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.14, R() * 6, 0.1, rTan * 1.58, rTan * 0.5, rTan * 1.44, 0.14);
    gop.them(M.ico0, cLa1, p2x + Math.cos(a) * 0.16 * sc, p2y + 0.22 * sc, p2z + Math.sin(a) * 0.16 * sc, -0.12, R() * 6, 0.08, rTan * 1.28, rTan * 0.44, rTan * 1.2, 0.14);
    gop.them(M.ico0, cLa2, qx, qy + 0.16 * sc, qz, 0.12, R() * 6, -0.1, rTan * 1.08, rTan * 0.4, rTan * 1.02, 0.15);
    gop.them(M.ico0, cLa3, p2x * 0.58 + wx * 0.42, p2y + 0.44 * sc, p2z * 0.58 + wz * 0.42, 0.08, R() * 6, 0, rTan * 0.84, rTan * 0.36, rTan * 0.8, 0.14);
  }
  gop.them(M.ico0, cLa1, wx, wy + hThan + 1.32 * sc, wz, 0.06, 0.7, 0.05, 2.22 * sc, 0.64 * sc, 2.08 * sc, 0.14);
  gop.them(M.ico0, cLa2, wx + 0.18 * sc, wy + hThan + 1.68 * sc, wz - 0.12 * sc, -0.08, 2.1, 0.06, 1.7 * sc, 0.54 * sc, 1.6 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx - 0.12 * sc, wy + hThan + 1.98 * sc, wz + 0.1 * sc, 0.1, 3.6, -0.05, 1.12 * sc, 0.42 * sc, 1.06 * sc, 0.15);
}

function veCayDe(gop, M, wx, wy, wz, sc = 1.0, seed = 7) {
  let sd = (seed * 49297 + 12345) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x7d6652, cVoDam = 0x5e4a3a;
  const cLa0 = 0x267035, cLa1 = 0x3b963f, cLa2 = 0x59b84a, cLa3 = 0x80d252;

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + R() * 0.3, l = (0.86 + R() * 0.28) * sc;
    const ex = wx + Math.cos(a) * l, ez = wz + Math.sin(a) * l;
    const ey = Math.min(wy - 0.2 * sc, daoWY(ex / DAO_W, ez / DAO_W) - 0.25 * sc);
    gop.doan(wx + Math.cos(a) * 0.24 * sc, wy + 0.65 * sc, wz + Math.sin(a) * 0.24 * sc, ex, ey, ez, 0.16 * sc, 0.06 * sc, cVoDam, 6);
  }
  const hT = 1.8 * sc;
  gop.doan(wx, wy - 0.28 * sc, wz, wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, 0.42 * sc, 0.32 * sc, cVo, 8);
  gop.doan(wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, wx, wy + hT, wz, 0.32 * sc, 0.26 * sc, cVo, 8);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.4, l = (1.1 + R() * 0.28) * sc, hc = (0.95 + R() * 0.3) * sc;
    const p2x = wx + Math.cos(a) * l, p2y = wy + hT + hc, p2z = wz + Math.sin(a) * l;
    gop.doan(wx, wy + hT * 0.88, wz, p2x, p2y, p2z, 0.15 * sc, 0.065 * sc, cVo, 6);
    const rt = (0.86 + R() * 0.18) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.14, R() * 6, 0.08, rt * 1.44, rt * 0.46, rt * 1.32, 0.14);
    gop.them(M.ico0, cLa1, p2x, p2y + 0.22 * sc, p2z, -0.12, R() * 6, -0.08, rt * 1.16, rt * 0.4, rt * 1.1, 0.15);
    gop.them(M.oct, cLa2, p2x * 0.72 + wx * 0.28, p2y + 0.42 * sc, p2z * 0.72 + wz * 0.28, 0.1, R() * 6, 0.06, rt * 0.94, rt * 0.34, rt * 0.86, 0.15);
  }
  gop.them(M.ico0, cLa2, wx, wy + hT + 1.28 * sc, wz, 0.06, 1.4, -0.05, 1.68 * sc, 0.54 * sc, 1.58 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx, wy + hT + 1.62 * sc, wz, -0.08, 2.7, 0.06, 1.1 * sc, 0.4 * sc, 1.04 * sc, 0.15);
}

function veBuiTre(gop, M, wx, wy, wz, sc = 1.0, seed = 3) {
  let sd = (seed * 3571 + 7919) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cGoc = 0x5c472e, cThan1 = 0x5cb248, cThan2 = 0x7ac650, cDot = 0xd8de82;
  const cLa1 = 0x2f8638, cLa2 = 0x4aae45, cLa3 = 0x70ce52;

  gop.them(M.cyl8, cGoc, wx, wy - 0.1 * sc, wz, 0, 0, 0, 0.84 * sc, 0.36 * sc, 0.84 * sc, 0.12);
  const nCay = 8;
  for (let k = 0; k < nCay; k++) {
    const a = (k / nCay) * Math.PI * 2 + (R() - 0.5) * 0.32;
    const rGoc = (0.1 + R() * 0.2) * sc;
    const hMax = (2.15 + R() * 1.02) * sc;
    const cong = (0.48 + R() * 0.5) * sc;
    let px = wx + Math.cos(a) * rGoc, py = wy - 0.22 * sc, pz = wz + Math.sin(a) * rGoc;
    for (let s = 1; s <= 4; s++) {
      const f = s / 4, bend = f * f * cong;
      const nx = wx + Math.cos(a) * (rGoc + bend), ny = wy + hMax * f, nz = wz + Math.sin(a) * (rGoc + bend);
      const r0 = (0.062 - (f - 0.25) * 0.032) * sc, r1 = (0.062 - f * 0.035) * sc;
      gop.doan(px, py, pz, nx, ny, nz, Math.max(0.02, r0), Math.max(0.016, r1), s % 2 ? cThan1 : cThan2, 6);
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
  const cVo = 0x8a5e38, cVo2 = 0x724b2b, cLa1 = 0x3ea042, cLa2 = 0x60c24e;
  gop.them(M.cyl8, 0x745438, wx, wy - 0.12 * sc, wz, 0, 0, 0, 0.56 * sc, 0.36 * sc, 0.56 * sc, 0.1);
  let px = wx, py = wy - 0.2 * sc, pz = wz;
  for (let s = 1; s <= 4; s++) {
    const f = s / 4;
    const nx = wx + Math.cos(huong) * f * f * 0.78 * sc;
    const ny = wy + f * 2.2 * sc;
    const nz = wz + Math.sin(huong) * f * f * 0.78 * sc;
    gop.doan(px, py, pz, nx, ny, nz, (0.14 - f * 0.04) * sc, (0.12 - f * 0.04) * sc, s % 2 ? cVo : cVo2, 7);
    px = nx; py = ny; pz = nz;
  }
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1;
    gop.them(M.ico0, 0x76b23a, px + Math.cos(a) * 0.16 * sc, py - 0.12 * sc, pz + Math.sin(a) * 0.16 * sc, 0, 0, 0, 0.2 * sc, 0.22 * sc, 0.2 * sc, 0.1);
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
  const cChan = cao ? 0x4d4860 : 0x485852;
  const cGiua = cao ? 0x65607c : 0x5a556e;
  const cDinh = cao ? 0x807a9a : 0x706b88;
  gop.them(M.cone6, cChan, wx, wy + 0.25 * sc, wz, 0, R() * 6, 0, 2.68 * sc, 2.0 * sc, 2.34 * sc, 0.16);
  gop.them(M.cone6, cGiua, wx + (R() - 0.5) * 0.34 * sc, wy + 1.05 * sc, wz + (R() - 0.5) * 0.24 * sc, (R() - 0.5) * 0.12, R() * 6, (R() - 0.5) * 0.12, 1.78 * sc, 2.52 * sc, 1.58 * sc, 0.18);
  for (const sgn of [-1, 1]) {
    const ox = sgn * (0.74 + R() * 0.28) * sc, oz = (R() - 0.3) * 0.5 * sc;
    const hSub = (1.2 + R() * 0.54) * sc;
    gop.them(M.cone6, sgn > 0 ? cDinh : cChan, wx + ox, wy + hSub * 0.36, wz + oz, (R() - 0.5) * 0.1, R() * 6, -sgn * 0.14, 1.4 * sc, hSub, 1.26 * sc, 0.16);
  }
  if (!cao) gop.them(M.ico0, 0x3d7445, wx + 0.52 * sc, wy + 0.18 * sc, wz + 0.56 * sc, 0.1, R() * 6, 0, 0.88 * sc, 0.38 * sc, 0.84 * sc, 0.14);
}

function veKhomCo(gop, M, wx, wy, wz, sc = 1.0, hex = 0x52be49, hoaHex = 0) {
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + wx * 0.7;
    gop.them(M.cone4, hex, wx + Math.cos(a) * 0.08 * sc, wy + 0.13 * sc, wz + Math.sin(a) * 0.08 * sc, Math.sin(a) * 0.28, a, -Math.cos(a) * 0.28, 0.16 * sc, 0.36 * sc, 0.16 * sc, 0.14);
  }
  if (hoaHex) gop.them(M.ico0, hoaHex, wx, wy + 0.29 * sc, wz, 0, wx, 0, 0.15 * sc, 0.13 * sc, 0.15 * sc, 0.08);
}

function veBuiCay(gop, M, wx, wy, wz, sc = 1.0, c1 = 0x287633, c2 = 0x44a241, hoaHex = 0) {
  gop.them(M.ico0, c1, wx, wy + 0.15 * sc, wz, 0.1, wx, 0.08, 0.74 * sc, 0.45 * sc, 0.7 * sc, 0.15);
  gop.them(M.ico0, c2, wx + 0.24 * sc, wy + 0.22 * sc, wz + 0.14 * sc, -0.08, wz, 0.12, 0.56 * sc, 0.37 * sc, 0.54 * sc, 0.15);
  gop.them(M.ico0, c2, wx - 0.22 * sc, wy + 0.2 * sc, wz - 0.16 * sc, 0.12, wx + wz, -0.08, 0.52 * sc, 0.35 * sc, 0.5 * sc, 0.15);
  gop.them(M.oct, 0x64be4c, wx, wy + 0.32 * sc, wz, 0.08, 0.5, 0, 0.48 * sc, 0.28 * sc, 0.44 * sc, 0.14);
  if (hoaHex) {
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + wx;
      gop.them(M.ico0, hoaHex, wx + Math.cos(a) * 0.24 * sc, wy + 0.36 * sc, wz + Math.sin(a) * 0.24 * sc, 0, 0, 0, 0.14 * sc, 0.13 * sc, 0.14 * sc, 0.06);
    }
  }
}

function veDaCuoi(gop, M, wx, wy, wz, sc = 1.0, reu = true) {
  gop.them(M.rock, 0x7b7884, wx, wy + 0.08 * sc, wz, 0.1, wx, 0.08, 0.52 * sc, 0.32 * sc, 0.44 * sc, 0.16);
  gop.them(M.rock, 0x918d98, wx + 0.24 * sc, wy + 0.05 * sc, wz + 0.14 * sc, -0.1, wz, 0.12, 0.34 * sc, 0.22 * sc, 0.3 * sc, 0.16);
  if (reu) gop.them(M.oct, 0x4b9244, wx - 0.08 * sc, wy + 0.14 * sc, wz + 0.06 * sc, 0, 0.4, 0, 0.34 * sc, 0.14 * sc, 0.3 * sc, 0.12);
}

// Nhà dân gian có nền đá ong bó gạch thẻ, hiên gỗ, bậc tam cấp trước cửa & sân nhà ấm cúng
function veNhaDan(gop, M, wx, wz, rotY, kieu = 'ngoi', sc = 1.0, onWin = null) {
  const isTranh = kieu === 'tranh';
  const w = (isTranh ? 1.66 : 1.84) * sc, d = (isTranh ? 1.16 : 1.26) * sc, h = (isTranh ? 0.74 : 0.84) * sc;
  const { wy, mongH } = caoNenDat(wx, wz, w + 0.46, d + 0.56);
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];

  // Nền đá ong giật cấp + thềm hiên gạch đỏ + bậc tam cấp ngay cửa chính
  gop.them(M.box, 0x8a583c, wx, wy + 0.05 * sc - mongH * 0.5, wz + 0.04 * ca * sc, 0, rotY, 0, w + 0.54 * sc, mongH, d + 0.62 * sc, 0.1);
  gop.them(M.box, isTranh ? 0xc88a56 : 0xc95e3c, wx, wy + 0.11 * sc, wz + 0.04 * ca * sc, 0, rotY, 0, w + 0.38 * sc, 0.14 * sc, d + 0.46 * sc, 0.08);
  const [st1x, st1y, st1z] = toW(0, 0.05 * sc, d * 0.5 + 0.28 * sc);
  const [st2x, st2y, st2z] = toW(0, -0.03 * sc, d * 0.5 + 0.42 * sc);
  gop.them(M.box, 0xd88e5c, st1x, st1y, st1z, 0, rotY, 0, 0.66 * sc, 0.18 * sc, 0.2 * sc, 0.08);
  gop.them(M.box, 0x9e6340, st2x, st2y, st2z, 0, rotY, 0, 0.78 * sc, 0.22 * sc, 0.22 * sc, 0.1);

  // Tường vôi kem / vách đất vàng ấm + cột hiên gỗ lim
  gop.them(M.box, isTranh ? 0xeed4a6 : 0xf7ead0, wx, wy + 0.16 * sc + h * 0.5, wz, 0, rotY, 0, w, h, d, 0.08);
  for (const sx of [-0.46, -0.16, 0.16, 0.46]) {
    const [cx, cy, cz] = toW(sx * w, 0.16 * sc + h * 0.5, d * 0.55);
    gop.them(M.cyl6, 0x5c341d, cx, cy, cz, 0, rotY, 0, 0.085 * sc, h, 0.085 * sc, 0.1);
  }
  const [dx, dy, dz] = toW(0, 0.16 * sc + h * 0.44, d * 0.51);
  gop.them(M.box, 0x6b3a1e, dx, dy, dz, 0, rotY, 0, 0.38 * sc, h * 0.8, 0.06 * sc, 0.08);
  if (isTranh) gop.maiCong(wx, wy + 0.14 * sc + h, wz, w + 0.62 * sc, d + 0.64 * sc, 0.8 * sc, 0xe4b64c, 0x9c6e26, rotY, false);
  else gop.maiCong(wx, wy + 0.14 * sc + h, wz, w + 0.58 * sc, d + 0.6 * sc, 0.82 * sc, 0xd8482c, 0x922414, rotY, true);
  if (onWin) {
    for (const sx of [-0.31, 0.31]) {
      const [fx, fy, fz] = toW(sx * w, 0.16 * sc + h * 0.54, d * 0.525);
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
  gop.them(M.box, 0xb86440, wx, wy + 0.04 - mongH * 0.5, wz, 0, rotY, 0, w + 0.22 * sc, mongH, d + 0.22 * sc, 0.08);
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
  gop.them(M.cyl10, 0xdea936, wx, wy + 0.18 * sc, wz, 0, 0, 0, 0.88 * sc, 0.62 * sc, 0.88 * sc, 0.12);
  gop.them(M.cone6, 0xf0c248, wx, wy + 0.72 * sc, wz, 0, wx, 0, 0.96 * sc, 0.64 * sc, 0.96 * sc, 0.14);
  gop.them(M.cyl6, 0x6e4724, wx, wy + 1.06 * sc, wz, 0, 0, 0, 0.07 * sc, 0.32 * sc, 0.07 * sc, 0.08);
}

function veChumNuoc(gop, M, wx, wy, wz, sc = 1.0) {
  gop.them(M.ico1, 0xa45230, wx, wy + 0.2 * sc, wz, 0, 0, 0, 0.48 * sc, 0.54 * sc, 0.48 * sc, 0.1);
  gop.them(M.cyl8, 0x7c3b1e, wx, wy + 0.45 * sc, wz, 0, 0, 0, 0.34 * sc, 0.1 * sc, 0.34 * sc, 0.08);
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
    this.nuocUniforms = [];
    this.trang = null;
    this.saoBang = null;
    this.sbT = 2.8;
    this.sbP = 0;
    this.daVongDem = null;
    this._bienMats = [];
    this.vatDat = [];
    this._duongPts = [];
    this._tuyenDuong = [];
    this._sanNha = [];
    this._sanGach = [];
    this._senPts = [];
    this.aniso = 4;
    this.datU = null;
    this.songVenU = null;
    this.thacU = null;
    // Hệ thống mây mù 3D che vùng/ải chưa mở & hiệu ứng xua tan mây mù + trang trí Tết 3D theo vùng và ngày/đêm
    this.suongDa = null;
    this.suongVung = [null, null, null];
    this.suongMat = null;
    this.xuaList = [];
    this.xuaFx = [];
    this.tetVung = [null, null, null];
    this.tetHoat = [];
    this.tetDenMat = [];
    this.tetHero = null;
    this.hoaBay = null;
    this.phao3D = null;
    this._moVung = [true, true, true];
    this._moAi = new Array(12).fill(true);
    this._daMo = true;
    this._bacThangPts = [];
    this.caKoi = [];
    this.vitHo = [];
    this.thuyenHo = [];
    this.lauHo = [];
    this.asset3D = [];
  }

  _g(geo) { this.geos.push(geo); return geo; }
  _m(mat) { this.mats.push(mat); return mat; }
  _tx(tex) { this.texs.push(tex); return tex; }

  _matClay(hex, rough = 0.82, em = 0x000000, emI = 0, flat = false) {
    return this._m(new THREE.MeshStandardMaterial({
      color: hex, roughness: rough, metalness: 0.04, flatShading: flat,
      emissive: em, emissiveIntensity: emI,
    }));
  }

  _dangKy(wx, wz, rW, loai = 'vat', truNuoc = false) {
    this.vatDat.push({ wx, wz, r: rW, loai, truNuoc });
  }

  _trongCho(wx, wz, rW, o = {}) {
    const pad = o.pad != null ? o.pad : 0.35;
    if (!o.choNuoc && !datLienAnToan(wx, wz, rW * 0.92, o.minH != null ? o.minH : 0.25)) return false;
    if (o.maxDoc != null && daoDoDoc(wx / DAO_W, wz / DAO_W) > o.maxDoc) return false;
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
    if (!o.choBac && this._bacThangPts && this._bacThangPts.length) {
      const br = rW + (o.padBac != null ? o.padBac : 1.15);
      for (let i = 0; i < this._bacThangPts.length; i++) {
        const bp = this._bacThangPts[i];
        if (Math.hypot(wx - bp[0], wz - bp[1]) < br) return false;
      }
    }
    if (o.tranhMatTien) {
      const lx = wx / DAO_W, lz = wz / DAO_W;
      for (const a of DAO_AI) {
        const wCor = a.loai === 'dinh' ? 2.5 : 1.55;
        const dCor = a.loai === 'dinh' ? 2.9 : 2.15;
        if (Math.abs(lx - a.x) < wCor && lz > a.z - 0.25 && lz < a.z + dCor) return false;
      }
      if (Math.abs(lx - DAO_DAC.da.x) < 1.8 && lz > DAO_DAC.da.z - 0.2 && lz < DAO_DAC.da.z + 2.5) return false;
      if (Math.abs(lx - DAO_DAC.bat.x) < 1.35 && lz > DAO_DAC.bat.z - 0.2 && lz < DAO_DAC.bat.z + 1.5) return false;
    }
    return true;
  }

  _themCuaSo(wx, wy, wz, w, h, d, rotY = 0, col = 0xffcf54) {
    const mat = this._m(new THREE.MeshStandardMaterial({
      color: 0x3b261b, emissive: col, emissiveIntensity: 0, roughness: 0.42,
    }));
    const m = new THREE.Mesh(this._g(new THREE.BoxGeometry(w, h, d)), mat);
    m.position.set(wx, wy, wz);
    m.rotation.y = rotY;
    this.s.add(m);
    this.cuaSoDem.push({ mat, col });
    return m;
  }

  _themBien(wx, wy, wz, ten, cd, o = {}) {
    const sc = o.sc || 1.0, rotY = o.rotY || 0;
    const g = new THREE.Group();
    g.position.set(wx, wy, wz);
    g.rotation.y = rotY;
    const hy = o.hy != null ? o.hy : 1.82 * sc;
    const hz = o.hz != null ? o.hz : 1.18 * sc;

    const bw = (o.bw || 2.16) * sc, bh = (o.bh || 0.7) * sc;
    const texH = this._tx(taoBienTex(ten, 'hoanh', o.nen || '#7c1712', o.vien || '#f7ce52', this.aniso));
    const matH = this._m(new THREE.MeshStandardMaterial({
      map: texH, emissiveMap: texH, roughness: 0.38, metalness: 0.14,
      emissive: 0xffe09a, emissiveIntensity: 0.12,
    }));
    const matGoBien = this._matClay(0x52210e, 0.6);
    const khung = new THREE.Mesh(this._g(new THREE.BoxGeometry(bw + 0.12, bh + 0.1, 0.12)), matGoBien);
    khung.position.set(0, hy, hz);
    khung.rotation.x = -0.32;
    khung.castShadow = true;
    const matTruoc = new THREE.Mesh(this._g(new THREE.PlaneGeometry(bw, bh)), matH);
    matTruoc.position.set(0, 0, 0.066);
    khung.add(matTruoc);
    g.add(khung);
    this._bienMats.push(matH);

    const dxTru = (o.cdX || bw * 0.46) * sc;
    const zTru = o.cdZ != null ? o.cdZ : hz - 0.08;
    const yChan = o.yChan != null ? o.yChan : 0;
    if (!o.khongTru) {
      const hTru = Math.max(0.4, hy - yChan + 0.12);
      const gTru = this._g(new THREE.CylinderGeometry(0.065 * sc, 0.082 * sc, hTru, 8));
      for (const sgn of [-1, 1]) {
        const tru = new THREE.Mesh(gTru, matGoBien);
        tru.position.set(sgn * dxTru, yChan + hTru * 0.5, zTru);
        tru.castShadow = true;
        g.add(tru);
      }
    }

    if (cd && cd.length === 2 && !o.khongCD) {
      const cw = (o.cw || 0.42) * sc, ch = (o.ch || 1.2) * sc;
      const cy = o.cdY != null ? o.cdY : Math.max(yChan + ch * 0.52 + 0.12, hy - bh * 0.62 - ch * 0.44);
      for (let k = 0; k < 2; k++) {
        const texC = this._tx(taoBienTex(cd[k], 'caudoi', '#8a1612', '#f7ce52', this.aniso));
        const matC = this._m(new THREE.MeshStandardMaterial({
          map: texC, emissiveMap: texC, roughness: 0.42, metalness: 0.1,
          emissive: 0xffd888, emissiveIntensity: 0.1,
        }));
        const b = new THREE.Mesh(this._g(new THREE.BoxGeometry(cw + 0.05, ch + 0.06, 0.07)), matGoBien);
        b.position.set(k ? dxTru : -dxTru, cy, zTru + 0.07);
        b.rotation.x = -0.16;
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
    const qV = (wz < -1.2 * DAO_W && wx > -4.5 * DAO_W) ? 2 : (wx > 0.5 * DAO_W ? 1 : 0);
    const qDa = Math.hypot(wx - daoWX(-6.5), wz - daoWZ(-2.1)) < 4.5;
    this.quangDem.push({ mesh, mat: mesh.material, sz, opNight, opDay, ph, flat, v: qV, da: qDa });
    return mesh;
  }

  // Vật liệu mặt nước sông, lạch, ao làng & đầm sen sống động: sóng ánh nắng chảy êm, lòng sâu - bờ nông, viền bờ mờ tự nhiên (0 răng cưa!)
  _taoMatNuoc(dayShallow, dayDeep, nightShallow, nightDeep, flowSpd = 1.0) {
    const u = {
      uT: { value: 0 },
      uNight: { value: 0 },
      uFlow: { value: flowSpd },
      uC0: { value: new THREE.Color(dayShallow) },
      uC1: { value: new THREE.Color(dayDeep) },
      uN0: { value: new THREE.Color(nightShallow) },
      uN1: { value: new THREE.Color(nightDeep) },
    };
    this.nuocUniforms.push(u);
    return this._m(new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
        attribute float aBank;
        varying vec2 vUv;
        varying float vBank;
        varying vec3 vW;
        void main() {
          vUv = uv;
          vBank = aBank;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uT, uNight, uFlow;
        uniform vec3 uC0, uC1, uN0, uN1;
        varying vec2 vUv;
        varying float vBank;
        varying vec3 vW;
        void main() {
          float edge = smoothstep(0.0, 0.22, vBank);
          if (edge <= 0.004) discard;
          float deep = smoothstep(0.12, 0.85, vBank);
          vec3 cDay = mix(uC0, uC1, deep);
          vec3 cNig = mix(uN0, uN1, deep);
          vec3 col = mix(cDay, cNig, uNight);

          float flow = uT * uFlow;
          float w1 = sin(vW.z * 2.1 - flow * 2.4 + sin(vW.x * 1.7 + flow * 1.1) * 0.95);
          float w2 = cos(vW.x * 2.5 + vW.z * 1.5 - flow * 1.8);
          float w3 = sin((vW.x - vW.z) * 3.4 + flow * 2.2) * 0.5;
          float caust = smoothstep(0.36, 0.96, 0.48 + 0.26 * w1 + 0.22 * w2 + 0.12 * w3);
          float glint = pow(clamp(0.5 + 0.5 * sin(vW.x * 4.8 + vW.z * 3.9 - uT * 2.6), 0.0, 1.0), 7.0);
          float shoreRip = smoothstep(0.36, 0.04, vBank) * (0.55 + 0.45 * sin(vBank * 30.0 - uT * 2.8 + vW.x * 1.4 + vW.z * 1.1));

          vec3 glintCol = mix(vec3(0.92, 1.0, 1.0), vec3(0.56, 0.94, 0.98), uNight);
          col = mix(col, glintCol, caust * mix(0.30, 0.24, uNight) * smoothstep(0.05, 0.45, vBank));
          col += glintCol * glint * mix(0.34, 0.28, uNight) * smoothstep(0.15, 0.65, vBank);
          col = mix(col, mix(vec3(0.95, 1.0, 1.0), vec3(0.46, 0.85, 0.96), uNight), shoreRip * 0.42);

          float alpha = edge * mix(0.76, 0.93, deep);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    }));
  }

  mo(w = 400, h = 320, chat = 'thuong') {
    if (this.mo_) return true;
    const nhe = chat === 'nhe';
    const cv = document.createElement('canvas');
    cv.id = 'bando3d';
    cv.width = Math.max(4, w);
    cv.height = Math.max(4, h);
    let r;
    try {
      r = new THREE.WebGLRenderer({ canvas: cv, antialias: !nhe, alpha: false, stencil: false, powerPreference: 'high-performance' });
    } catch (e) {
      console.warn('bando3d', e);
      return false;
    }
    this.aniso = Math.min(8, (r.capabilities && r.capabilities.getMaxAnisotropy) ? r.capabilities.getMaxAnisotropy() : 4);
    r.setPixelRatio(1);
    r.setSize(cv.width, cv.height, false);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.shadowMap.enabled = !nhe;
    if (r.shadowMap.enabled) r.shadowMap.type = THREE.PCFShadowMap;

    const s = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, cv.width / Math.max(1, cv.height), 0.8, 260);
    this.r = r; this.cv = cv; this.s = s; this.cam = cam; this.w = cv.width; this.h = cv.height;

    this.hatTex = this._tx(taoHatTex('hat'));
    this.bongTex = this._tx(taoHatTex('bong'));
    this.quangTex = this._tx(taoHatTex('quang'));
    this.tiaTex = this._tx(taoHatTex('tia'));
    this.clayTex = this._tx(taoVanClay(this.aniso));

    this.hemi = new THREE.HemisphereLight(0xf0fcff, 0xc28f52, 1.65);
    this.sun = new THREE.DirectionalLight(0xfff6d8, 3.36);
    this.sun.position.set(-20, 39, 24);
    if (r.shadowMap.enabled) {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      Object.assign(this.sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 2, far: 145 });
      this.sun.shadow.bias = -0.0006;
      this.sun.shadow.normalBias = 0.04;
      this.sun.shadow.radius = 2.2;
    }
    this.rim = new THREE.DirectionalLight(0xc8f2ff, 0.62);
    this.rim.position.set(26, 18, -26);
    s.add(this.hemi, this.sun, this.sun.target, this.rim);

    const DEN_VUNG = [
      { x: -3.7, z: 4.6,  dy: 3.0, col: 0xffa836, dist: 16, dayI: 0.0, nightI: 7.6, spd: 3.1, amp: 0.14, v: 0 },
      { x: -2.0, z: 1.1,  dy: 2.6, col: 0xffc04c, dist: 15, dayI: 0.0, nightI: 6.4, spd: 2.5, amp: 0.12, v: 0 },
      { x: 5.9,  z: 4.1,  dy: 3.4, col: 0xff8228, dist: 19, dayI: 0.0, nightI: 9.0, spd: 4.6, amp: 0.18, v: 1 },
      { x: 3.4,  z: 1.6,  dy: 2.4, col: 0x54f4de, dist: 15, dayI: 0.0, nightI: 6.6, spd: 2.2, amp: 0.16, v: 1 },
      { x: 1.8,  z: -3.5, dy: 2.8, col: 0xff4a16, dist: 18, dayI: 1.8, nightI: 9.4, spd: 5.2, amp: 0.22, v: 2 },
      { x: -6.5, z: -2.1, dy: 3.6, col: 0x80ffa6, dist: 16, dayI: 0.0, nightI: 7.4, spd: 2.4, amp: 0.16, v: 0, da: true },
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

    const gop = new GopDat();
    const gopSon = new GopDat();
    const M = taoBoMau();

    // Trình tự chuẩn không gian:
    // 1. Quy hoạch tuyến đường cong mượt + sân gạch trước để mọi nhà/cây biết chính xác vị trí đường
    // 2. Dựng 12 Cửa ải, Địa danh đặc biệt, Cầu & Thác đầu nguồn, Nhà dân & Làng xóm (thu thập đủ nền sân nhà)
    // 3. Vẽ mặt nạ vector độ phân giải cao (maskTex) rồi dựng mặt đất shader đa vùng + mặt nước sông hồ biển mịn màng!
    this._quyHoachDuong();
    this._dungBien(nhe);
    this._dungCacMoc(gop, gopSon, M);
    this._dungDacBiet(gop, gopSon, M);
    this._dungSongHoVaThac(gop, gopSon, M);
    this._dungBoBien(gop, M);
    this._dungLangVaThucVat(gop, M);
    this._dungBacThangDuong(gop, gopSon, M);
    this._dungTet(M);
    this._dungSuongVung();
    this._dungDat(nhe);

    const matGop = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.84, metalness: 0.03,
      bumpMap: this.clayTex, bumpScale: 0.035,
    }));
    const meshGop = new THREE.Mesh(this._g(gop.xuat()), matGop);
    meshGop.castShadow = true;
    meshGop.receiveShadow = true;
    this.s.add(meshGop);

    if (gopSon.P.length > 0) {
      const matSon = this._m(new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 0.32, metalness: 0.2,
        bumpMap: this.clayTex, bumpScale: 0.015,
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
    this._dungHoaTetBay();
    this._dungPhao3D();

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

  // Quy hoạch mạng lưới đường cong mượt hòa hợp địa hình: nối chuẩn từng bậc cửa ải, xuyên qua cổng Tam Quan, KHÔNG đứt đoạn, KHÔNG hộp nổi!
  _quyHoachDuong() {
    this._duongPts = [];
    this._tuyenDuong = [];
    this._sanNha = [];
    this._sanGach = [];

    const cuaOf = m => [m.x + (m.cua ? m.cua[0] : 0), m.z + (m.cua ? m.cua[1] : 0.9)];
    const c = i => cuaOf(DAO_AI[i]);
    const cDa = cuaOf(DAO_DAC.da), cBat = cuaOf(DAO_DAC.bat);
    const cauX = daoSuoiX(3.1);

    const themTuyen = (ctrlPts) => {
      const vecs = ctrlPts.map(([lx, lz]) => new THREE.Vector3(lx, 0, lz));
      const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.5);
      let approxLen = 0;
      for (let i = 0; i < ctrlPts.length - 1; i++) {
        approxLen += Math.hypot(ctrlPts[i + 1][0] - ctrlPts[i][0], ctrlPts[i + 1][1] - ctrlPts[i][1]);
      }
      const steps = Math.max(12, Math.round(approxLen * 6.5));
      let curSub = [];
      for (let k = 0; k <= steps; k++) {
        const pt = curve.getPoint(k / steps);
        const lx = pt.x, lz = pt.z;
        const inf = daoNuocInfo(lx, lz);
        if (inf.loai === 'bien' || inf.h <= 0.12) {
          if (curSub.length >= 2) this._tuyenDuong.push({ pts: curSub });
          curSub = [];
          continue;
        }
        const wx = daoWX(lx), wz = daoWZ(lz);
        curSub.push([wx, wz]);
        if (k % 2 === 0 && !inf.nuoc && inf.h > 0.15) this._duongPts.push([wx, wz]);
      }
      if (curSub.length >= 2) this._tuyenDuong.push({ pts: curSub });
    };

    // 1) Bãi Sương: Bờ Cỏ -> sân phơi Ruộng Cạn -> vòng vào quảng trường trước Cổng Gạch -> xuyên qua chính giữa vòm Tam Quan -> bến gạch Ao Làng -> mố tây Cầu Sông Làng
    themTuyen([[-8.06, 4.48], c(0), [-6.88, 3.68], c(1)]);
    themTuyen([c(1), [-5.28, 3.08], [-4.86, 4.52], [-4.32, 5.28], c(2), [-3.7, 4.6], [-3.7, 3.84], [-2.92, 3.04], c(3)]);
    themTuyen([c(3), [-1.22, 2.78], [cauX - 0.56, 3.1]]);
    // Nhánh rẽ êm lên thềm đá Cây Đa & nhánh ra bãi bồi Trốn Tìm
    themTuyen([[-5.28, 3.08], [-4.72, 2.08], [-4.95, 0.72], [-5.68, -0.32], cDa]);
    themTuyen([c(2), [-2.52, 5.32], cBat]);

    // 2) Vịnh Nồm: mố đông Cầu Sông Làng -> mố đá Bãi Lầy, bến đá Đầm Sen -> hòa êm vào mép sân gạch Sân Đình -> mố tây Cầu Gió & mũi dừa phía đông
    themTuyen([[cauX + 0.56, 3.1], [1.62, 3.08], [2.32, 2.95], c(5), [4.38, 2.62], [5.48, 2.02], [6.38, 1.08], c(7)]);
    themTuyen([[1.62, 3.08], [1.94, 3.58], c(4)]);
    themTuyen([[4.38, 2.62], [5.08, 3.18], [5.56, 3.78]]);
    themTuyen([[8.84, 0.40], [9.48, 0.68]]);

    // 3) Đỉnh Sấm Khan: đường đá phiến uốn lượn mềm sát chân bậc đá Vách Dê -> vòng phía bắc thác đầu nguồn -> Rừng Than -> Đường Mây -> Đỉnh Sấm
    themTuyen([[6.38, 1.08], [6.12, -0.15], [5.62, -1.06], c(8)]);
    themTuyen([c(8), [3.95, -1.96], [2.85, -2.36], [1.82, -2.50], [0.55, -2.62], [-0.82, -2.98], [-1.85, -3.48], c(10)]);
    themTuyen([[1.82, -2.50], c(9)]);
    themTuyen([[-1.92, -3.68], [-1.34, -4.58], [-0.36, -5.12], [0.66, -5.36], c(11)]);

    // Sân lát gạch Bát Tràng đỏ & sân đá xanh chùa/đền (không một gợn răng cưa lưới tam giác!)
    this._sanGach.push(
      { wx: daoWX(5.9),  wz: daoWZ(4.55), rx: 4.55, rz: 3.15, rotY: 0, tron: false }, // Đại sân gạch Bát Tràng Sân Đình & Chợ Quê
      { wx: daoWX(-3.7), wz: daoWZ(4.64), rx: 2.35, rz: 1.95, rotY: 0, tron: false }, // Sân gạch Tam Quan Cổng Gạch
      { wx: daoWX(-2.5), wz: daoWZ(-4.35),rx: 2.15, rz: 1.95, rotY: 0, tron: false }, // Sân đá xanh Chùa Đường Mây
      { wx: daoWX(1.4),  wz: daoWZ(-6.05),rx: 2.55, rz: 2.35, rotY: 0, tron: true }   // Đàn tế đá xanh Đỉnh Sấm
    );

    // Sân đất nện ấm cúng quanh các cửa ải làng quê & địa danh
    this._sanNha.push(
      { wx: daoWX(-8.0), wz: daoWZ(4.45), rx: 2.1,  rz: 1.65, rotY: 0.42, tron: true },
      { wx: daoWX(-6.0), wz: daoWZ(2.15), rx: 2.65, rz: 2.15, rotY: 0,    tron: false },
      { wx: daoWX(-6.4), wz: daoWZ(-1.85),rx: 2.85, rz: 2.45, rotY: 0,    tron: true },
      { wx: daoWX(-0.95),wz: daoWZ(5.28), rx: 2.15, rz: 1.75, rotY: 0,    tron: true },
      { wx: daoWX(1.68), wz: daoWZ(4.32), rx: 1.55, rz: 1.35, rotY: 0.2,  tron: true },
      { wx: daoWX(5.0),  wz: daoWZ(-2.05),rx: 2.05, rz: 1.65, rotY: 0,    tron: true }
    );
  }

  _dungBien(nhe) {
    // Biển khơi mượt mà (tắt flatShading thô, thêm vành nước nông ngọc lam & sóng bọt trắng ôm sát đường bờ tự nhiên của toàn đảo!)
    const geo = this._g(new THREE.PlaneGeometry(250, 250, 36, 36));
    geo.rotateX(-Math.PI / 2);
    this.bienMat = this._m(new THREE.MeshStandardMaterial({
      color: 0x0e96c8, roughness: 0.18, metalness: 0.16, flatShading: false,
    }));
    this.bien = new THREE.Mesh(geo, this.bienMat);
    this.bien.position.y = -0.14;
    this.bien.receiveShadow = true;
    this.s.add(this.bien);
    const p = geo.attributes.position;
    this.bienY0 = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) this.bienY0[i] = p.getY(i);

    // Thềm nước nông ven đảo & dải bọt sóng vỗ bờ tự động ôm khít từng mũi đất, vũng vịnh (thay hoàn toàn 48 miếng bọt bầu dục rời rạc!)
    const segW = nhe ? 112 : 168, segH = nhe ? 92 : 138;
    const gVen = this._g(new THREE.PlaneGeometry(66, 54, segW, segH));
    gVen.rotateX(-Math.PI / 2);
    const vp = gVen.attributes.position;
    const aH = new Float32Array(vp.count);
    for (let i = 0; i < vp.count; i++) {
      aH[i] = daoCao(vp.getX(i) / DAO_W, vp.getZ(i) / DAO_W);
    }
    gVen.setAttribute('aH', new THREE.BufferAttribute(aH, 1));
    this.songVenU = {
      uT: { value: 0 },
      uNight: { value: 0 },
      uFoam: { value: new THREE.Color(0xf9ffff) },
      uLagoon: { value: new THREE.Color(0x2cd8dc) },
    };
    const matVen = this._m(new THREE.ShaderMaterial({
      uniforms: this.songVenU,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aH;
        varying float vH;
        varying vec3 vW;
        void main() {
          vH = aH;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uT, uNight;
        uniform vec3 uFoam, uLagoon;
        varying float vH;
        varying vec3 vW;
        void main() {
          if (vH > 0.035 || vH < -0.58) discard;
          float landMask = smoothstep(0.035, -0.015, vH);
          float outerMask = smoothstep(-0.58, -0.14, vH);
          float lagoon = landMask * outerMask;

          float phase = vH * 28.0 + uT * 2.3 + sin(vW.x * 0.45 + vW.z * 0.38) * 1.1;
          float wave1 = smoothstep(0.55, 0.95, sin(phase)) * smoothstep(-0.34, -0.02, vH);
          float shoreLine = smoothstep(-0.075, -0.005, vH) * smoothstep(0.035, -0.002, vH);
          float foam = clamp(shoreLine * (0.78 + 0.22 * sin(uT * 2.6 + vW.x * 0.8)) + wave1 * 0.46, 0.0, 1.0);

          vec3 lagCol = mix(uLagoon, vec3(0.10, 0.34, 0.56), uNight);
          vec3 fmCol = mix(uFoam, vec3(0.48, 0.72, 0.96), uNight * 0.72);
          vec3 col = mix(lagCol, fmCol, foam);
          float alpha = clamp(lagoon * mix(0.44, 0.28, uNight) + foam * mix(0.68, 0.46, uNight), 0.0, 0.88);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    }));
    const meshVen = new THREE.Mesh(gVen, matVen);
    meshVen.position.y = -0.115;
    meshVen.renderOrder = 2;
    this.s.add(meshVen);

    // Ánh nắng/ánh trăng lấp lánh mặt biển khơi
    const N = 64, pos = new Float32Array(N * 3), phs = new Float32Array(N);
    let sd = 9001;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      let x = 0, z = 0;
      for (let tr = 0; tr < 20; tr++) {
        const a = R() * Math.PI * 2, rad = 11.4 + R() * 19.0;
        x = Math.cos(a) * rad * 1.18; z = Math.sin(a) * rad * 0.94;
        if (daoCao(x, z) < -0.28) break;
      }
      pos[i * 3] = daoWX(x); pos[i * 3 + 1] = 0.02; pos[i * 3 + 2] = daoWZ(z);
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

  // Địa hình đảo lưới mịn (smooth normals) + Shader đa vùng theo từng điểm ảnh:
  // chuyển sắc cát-cỏ-ruộng-đường-sân gạch-núi đá mượt như tranh lụa & đất nặn thủ công, 0 răng cưa tam giác!
  _dungDat(nhe) {
    const maskSz = nhe ? 512 : 1024;
    this.maskTex = this._tx(taoBanDoMask(this._tuyenDuong, this._sanNha, this._sanGach, maskSz, this.aniso));

    const segX = nhe ? 156 : 240, segZ = nhe ? 128 : 196;
    const geo = this._g(new THREE.PlaneGeometry(MASK_W, MASK_H, segX, segZ));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const aCao = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i), wz = pos.getZ(i);
      const h = daoCao(wx / DAO_W, wz / DAO_W);
      pos.setY(i, h * DAO_H);
      aCao[i] = h;
    }
    geo.setAttribute('aCao', new THREE.BufferAttribute(aCao, 1));
    geo.computeVertexNormals();

    const uDat = {
      uMask: { value: this.maskTex },
      uT: { value: 0 },
      uNight: { value: 0 },
    };
    this.datU = uDat;

    const mat = this._m(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: false,
      bumpMap: this.clayTex,
      bumpScale: 0.028,
    }));

    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, uDat);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aCao;
          varying vec3 vWPos;
          varying float vCao;
          varying float vNormY;
        `)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vWPos = (modelMatrix * vec4(position, 1.0)).xyz;
          vCao = aCao;
          vNormY = normalize(normal).y;
        `);

      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform sampler2D uMask;
          uniform float uT, uNight;
          varying vec3 vWPos;
          varying float vCao;
          varying float vNormY;
          float bHash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          float bNoise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(bHash(i), bHash(i + vec2(1.0, 0.0)), u.x),
              mix(bHash(i + vec2(0.0, 1.0)), bHash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }
          float bFbm(vec2 p) {
            return bNoise(p) * 0.56 + bNoise(p * 2.13 + 3.7) * 0.29 + bNoise(p * 4.71 + 7.3) * 0.15;
          }
          // Họa tiết đá phiến cuội tự nhiên (Voronoi 2D không phụ thuộc hướng cong, không có lưới ô vuông cứng!)
          vec2 bVoronoi(vec2 p) {
            vec2 ip = floor(p), fp = fract(p);
            float d1 = 8.0, d2 = 8.0, id = 0.0;
            for (int j = -1; j <= 1; j++) {
              for (int i = -1; i <= 1; i++) {
                vec2 g = vec2(float(i), float(j));
                vec2 cell = ip + g;
                vec2 o = vec2(bHash(cell), bHash(cell + vec2(37.2, 91.7)));
                vec2 r = g + 0.18 + 0.64 * o - fp;
                float d = dot(r, r);
                if (d < d1) { d2 = d1; d1 = d; id = o.x; }
                else if (d < d2) { d2 = d; }
              }
            }
            return vec2(sqrt(d2) - sqrt(d1), id);
          }
        `)
        .replace('#include <color_fragment>', `
          vec2 lp = vWPos.xz / 2.45;
          vec2 mUv = vec2((vWPos.x + 33.0) / 66.0, (vWPos.z + 27.0) / 54.0);
          vec3 mk = texture2D(uMask, clamp(mUv, 0.001, 0.999)).rgb;

          float n1 = bFbm(vWPos.xz * 0.42);
          float n2 = bFbm(vWPos.xz * 1.45 + 11.3);
          float n3 = bNoise(vWPos.xz * 5.2);

          float rivX = -0.05 + sin(lp.y * 0.52 + 0.4) * 0.58 + cos(lp.y * 0.24) * 0.14;
          float kenX = 8.05 + sin(lp.y * 0.85) * 0.22;

          // 1) Cỏ đồng quê rực rỡ phân sắc tự nhiên giữa Bãi Sương (xanh ngọc non) & Vịnh Nồm (xanh lá nắng ấm)
          float eastBlend = smoothstep(rivX - 0.55, rivX + 0.55, lp.x);
          vec3 grassW = mix(vec3(0.24, 0.66, 0.23), vec3(0.45, 0.82, 0.28), n1 * 0.72 + n2 * 0.28);
          grassW = mix(grassW, vec3(0.56, 0.88, 0.34), smoothstep(0.62, 0.88, n1) * 0.55);
          vec3 grassE = mix(vec3(0.32, 0.70, 0.24), vec3(0.53, 0.84, 0.30), n1 * 0.68 + n2 * 0.32);
          grassE = mix(grassE, vec3(0.64, 0.89, 0.36), smoothstep(0.60, 0.86, n2) * 0.48);
          vec3 col = mix(grassW, grassE, eastBlend);

          // Điểm lấm tấm hoa cỏ dại nhỏ trên thảo nguyên
          float wildFl = smoothstep(0.84, 0.94, n3) * smoothstep(0.54, 0.75, n2);
          col = mix(col, vec3(0.96, 0.88, 0.36), wildFl * 0.28);

          // Gò Cây Đa cổ thụ: rêu phong xanh thẫm mát rượi
          float dDa = length(lp - vec2(-6.5, -2.1));
          float wDa = 1.0 - smoothstep(1.2, 2.7, dDa + (n1 - 0.5) * 0.4);
          col = mix(col, mix(vec3(0.16, 0.49, 0.22), vec3(0.28, 0.64, 0.28), n2), wDa * 0.82);

          // Ruộng Cạn: ruộng lúa chín vàng óng rực rỡ có bờ thửa cỏ xanh mềm theo đường đồng mức (0 răng cưa!)
          float dRuong = length((lp - vec2(-6.05, 1.92)) * vec2(0.82, 1.0));
          float wRuong = 1.0 - smoothstep(1.4, 2.45, dRuong + (n1 - 0.5) * 0.45);
          if (wRuong > 0.005) {
            float ter = fract(vCao * 3.8 + (n1 - 0.5) * 0.12);
            float bund = smoothstep(0.74, 0.86, ter) * (1.0 - smoothstep(0.94, 1.0, ter));
            float rows = 0.5 + 0.5 * sin((lp.x * 11.0 + lp.y * 7.5) + n2 * 2.0);
            vec3 lua = mix(vec3(0.84, 0.61, 0.10), vec3(0.99, 0.82, 0.20), n2 * 0.55 + ter * 0.3 + rows * 0.15);
            lua = mix(lua, vec3(0.27, 0.64, 0.20), bund * 0.85);
            col = mix(col, lua, wRuong * 0.96);
          }

          // Bãi Lầy: đất phù sa ven sông & rêu ẩm tự nhiên
          float dLay = length((lp - vec2(1.42, 4.55)) * vec2(0.95, 1.05));
          float wLay = 1.0 - smoothstep(0.85, 1.75, dLay + (n1 - 0.5) * 0.35);
          col = mix(col, mix(vec3(0.47, 0.38, 0.25), vec3(0.62, 0.52, 0.34), n2), wLay * 0.72);

          // Mũi đất dừa Cầu Gió: cát thảo nguyên sáng ấm
          float dMui = length((lp - vec2(8.35, 0.45)) * vec2(0.82, 1.05));
          col = mix(col, mix(vec3(0.88, 0.79, 0.52), vec3(0.96, 0.88, 0.64), n2), (1.0 - smoothstep(0.95, 1.95, dMui + (n1 - 0.5) * 0.3)) * 0.55);

          // 2) Cánh cung núi đá phía bắc Đỉnh Sấm Khan (giữ trọn gò Cây Đa xanh rêu, thêm vân địa tầng & thảm rêu núi cao!)
          float nuiLine = -1.18 - sin(lp.x * 0.42) * 0.36 + (n1 - 0.5) * 0.44;
          float wNui = (1.0 - smoothstep(nuiLine - 0.54, nuiLine + 0.54, lp.y)) * smoothstep(1.55, 3.05, dDa);
          float lavaGlow = 0.0;
          if (wNui > 0.005) {
            float hN = clamp((vCao - 0.36) / 5.4, 0.0, 1.0);
            float strata = 0.5 + 0.5 * sin(vCao * 10.5 + n1 * 4.6 + lp.x * 0.8);
            float ridge = smoothstep(0.60, 0.90, strata);
            float mossPatch = smoothstep(0.56, 0.82, n1) * (1.0 - smoothstep(0.42, 0.80, hN));
            vec3 cFoot = mix(vec3(0.20, 0.46, 0.26), vec3(0.31, 0.56, 0.34), n2);
            vec3 cRock = mix(vec3(0.31, 0.29, 0.43), vec3(0.50, 0.48, 0.64), strata * 0.55 + n2 * 0.45);
            cRock = mix(cRock, vec3(0.62, 0.60, 0.75), ridge * 0.34);
            cRock = mix(cRock, vec3(0.28, 0.47, 0.33), mossPatch * 0.52);
            vec3 cPeak = mix(vec3(0.46, 0.45, 0.63), vec3(0.72, 0.72, 0.86), n1 * 0.55 + strata * 0.45);
            cPeak = mix(cPeak, vec3(0.86, 0.86, 0.95), smoothstep(0.72, 0.98, hN) * 0.45 + ridge * 0.25);
            vec3 cMtn = mix(cFoot, cRock, smoothstep(0.05, 0.32, hN));
            cMtn = mix(cMtn, cPeak, smoothstep(0.44, 0.84, hN));

            // Quanh Chùa Đường Mây: ánh đá xanh sương lam thanh tịnh
            float dMay = length(lp - vec2(-2.5, -4.6));
            cMtn = mix(cMtn, mix(vec3(0.44, 0.53, 0.65), vec3(0.62, 0.72, 0.83), n2), (1.0 - smoothstep(1.0, 2.2, dMay)) * 0.68);

            // Lòng chảo Rừng Than: đá bazan đen xám & mạch than hồng âm ỉ (chừa sạch đường đi & thềm miếu!)
            float dThan = length(lp - vec2(1.8, -3.5));
            float wThan = 1.0 - smoothstep(1.15, 2.15, dThan + (n1 - 0.5) * 0.35);
            if (wThan > 0.005) {
              vec3 ash = mix(vec3(0.16, 0.13, 0.17), vec3(0.27, 0.22, 0.26), n2);
              float veinRaw = sin(lp.x * 5.2 + lp.y * 4.1 + n1 * 3.8);
              float safeZone = smoothstep(0.65, 1.05, length(lp - vec2(1.8, -3.45))) * (1.0 - smoothstep(0.18, 0.48, mk.r));
              float vein = smoothstep(0.76, 0.95, veinRaw) * wThan * safeZone;
              lavaGlow = vein * (0.75 + 0.25 * sin(uT * 4.2 + lp.x * 2.0));
              ash = mix(ash, vec3(1.0, 0.36, 0.08), vein * 0.92);
              cMtn = mix(cMtn, ash, wThan * 0.94);
            }
            col = mix(col, cMtn, wNui);
          }

          // Vách đá dựng theo độ dốc thật (mọi vách dốc đứng > 38 độ lập tức lộ thớ đá phân tầng sắc nét, không kéo giãn cỏ!)
          float cliffW = smoothstep(0.84, 0.50, vNormY) * smoothstep(0.08, 0.30, vCao);
          if (cliffW > 0.01) {
            float cStr = 0.5 + 0.5 * sin(vWPos.y * 4.4 + n1 * 4.2);
            float cCrk = smoothstep(0.68, 0.94, bNoise(vec2(vWPos.x * 1.6 + vWPos.z * 1.6, vWPos.y * 0.7)));
            vec3 cliffLow = mix(vec3(0.36, 0.31, 0.27), vec3(0.52, 0.46, 0.38), cStr * 0.6 + n2 * 0.4);
            vec3 cliffHi  = mix(vec3(0.24, 0.23, 0.34), vec3(0.45, 0.44, 0.58), cStr * 0.6 + n2 * 0.4);
            vec3 cliffCol = mix(cliffLow, cliffHi, clamp((vCao - 0.8) / 2.2, 0.0, 1.0));
            cliffCol *= 1.0 - cCrk * 0.28;
            // Viền rêu xanh mỏng bám mép trên vách đá
            float topMoss = smoothstep(0.55, 0.82, vNormY) * (1.0 - wNui * 0.6);
            cliffCol = mix(cliffCol, vec3(0.24, 0.52, 0.25), topMoss * 0.5);
            col = mix(col, cliffCol, cliffW * 0.92);
          }

          // 3) Nền đất sân nhà dân gian & sân làng (Kênh G): đất nện vàng ấm viền cỏ rêu mềm mại
          if (mk.g > 0.04) {
            float yCore = smoothstep(0.22, 0.72, mk.g + (n2 - 0.5) * 0.08);
            float yRim = smoothstep(0.12, 0.36, mk.g) * (1.0 - smoothstep(0.46, 0.76, mk.g));
            vec3 cYard = mix(vec3(0.84, 0.69, 0.45), vec3(0.93, 0.80, 0.55), n2 * 0.65 + n3 * 0.35);
            cYard = mix(cYard, vec3(0.66, 0.49, 0.31), yRim * 0.48);
            if (wNui > 0.45) cYard = mix(cYard, mix(vec3(0.50, 0.48, 0.60), vec3(0.63, 0.61, 0.73), n2), wNui * 0.85);
            col = mix(col, cYard, yCore * 0.88);
          }

          // 4) Sân gạch Bát Tràng đỏ (Sân Đình, Cổng Gạch) & sân đá phiến chùa/đền (Kênh B): mạch gạch/đá sắc nét, 0 răng cưa!
          float wBrick = smoothstep(0.32, 0.56, mk.b + (n2 - 0.5) * 0.04);
          if (wBrick > 0.005) {
            float bRim = smoothstep(0.30, 0.45, mk.b) * (1.0 - smoothstep(0.50, 0.66, mk.b));
            if (wNui > 0.5) {
              vec2 vrS = bVoronoi(vWPos.xz * 1.75);
              float joint = 1.0 - smoothstep(0.04, 0.13, vrS.x);
              vec3 cStone = mix(vec3(0.48, 0.47, 0.60), vec3(0.62, 0.61, 0.74), vrS.y * 0.6 + n2 * 0.4);
              cStone = mix(cStone, vec3(0.28, 0.34, 0.36), joint * 0.72);
              cStone = mix(cStone, vec3(0.35, 0.33, 0.45), bRim * 0.58);
              col = mix(col, cStone, wBrick * 0.94);
            } else {
              vec2 brUv = vWPos.xz * 2.35;
              float row = floor(brUv.y);
              vec2 cell = fract(vec2(brUv.x + mod(row, 2.0) * 0.5, brUv.y));
              vec2 ed = min(cell, 1.0 - cell);
              float mortar = 1.0 - smoothstep(0.03, 0.085, min(ed.x, ed.y * 1.35));
              float tileVar = bHash(floor(vec2(brUv.x + mod(row, 2.0) * 0.5, row)));
              vec3 cTile = mix(vec3(0.75, 0.29, 0.17), vec3(0.89, 0.42, 0.24), tileVar * 0.6 + n2 * 0.4);
              cTile = mix(cTile, vec3(0.93, 0.83, 0.67), mortar * 0.52);
              cTile = mix(cTile, vec3(0.56, 0.22, 0.14), bRim * 0.64);
              col = mix(col, cTile, wBrick * 0.96);
            }
          }

          // 5) Đường đi liền mạch hòa hợp từng vùng đất (Kênh R): chuyển êm từ đất nện -> đá cuội Voronoi trên núi, hòa tan vào sân gạch Bát Tràng!
          float rVal = mk.r + (n2 - 0.5) * 0.04;
          if (rVal > 0.10) {
            float plazaFade = 1.0 - smoothstep(0.38, 0.78, wBrick);
            float verge = smoothstep(0.10, 0.44, rVal) * plazaFade;
            float curb = smoothstep(0.42, 0.55, rVal) * (1.0 - smoothstep(0.57, 0.70, rVal)) * plazaFade;
            float core = smoothstep(0.53, 0.67, rVal) * plazaFade;

            vec3 cVerge = mix(col, mix(vec3(0.58, 0.47, 0.29), vec3(0.38, 0.36, 0.48), wNui), 0.5);
            col = mix(col, cVerge, verge);

            // Đường làng đất nện cát vàng điểm sỏi mịn
            vec3 cEarth = mix(vec3(0.88, 0.74, 0.48), vec3(0.96, 0.85, 0.60), n2 * 0.65 + smoothstep(0.68, 0.95, rVal) * 0.35);
            cEarth = mix(cEarth, vec3(0.75, 0.59, 0.37), smoothstep(0.76, 0.94, n3) * 0.34);
            vec3 cCurbE = vec3(0.55, 0.35, 0.20);

            // Đường đá phiến cuội Voronoi rêu phong tự nhiên trên núi (không kẻ ô vuông!)
            float stoneMix = smoothstep(0.22, 0.76, wNui);
            vec3 cRoad = cEarth;
            vec3 cCurb = cCurbE;
            if (stoneMix > 0.01) {
              vec2 vr = bVoronoi(vWPos.xz * 2.05);
              float fJoint = 1.0 - smoothstep(0.045, 0.14, vr.x);
              vec3 cStoneR = mix(vec3(0.52, 0.50, 0.63), vec3(0.68, 0.66, 0.78), vr.y * 0.68 + n2 * 0.32);
              cStoneR = mix(cStoneR, vec3(0.23, 0.35, 0.28), fJoint * 0.78);
              cRoad = mix(cEarth, cStoneR, stoneMix);
              cCurb = mix(cCurbE, vec3(0.30, 0.28, 0.39), stoneMix);
            }

            col = mix(col, cRoad, core);
            col = mix(col, cCurb, curb * 0.76);
          }

          // 6) Lòng sông, lạch & bờ 2 hồ nước lớn tự nhiên (Ao Làng & Đầm Sen): sỏi cát ướt, bờ rêu xanh & đáy ngọc lam mượt tuyệt đối!
          vec2 pAo = (lp - vec2(-2.30, 1.00)) / vec2(1.68, 1.44);
          float aAo = atan(pAo.y, pAo.x);
          float rAo = 1.0 - 0.14 * cos(2.0 * aAo - 0.6) + 0.13 * sin(3.0 * aAo - 0.4) + 0.06 * cos(4.0 * aAo + 0.8);
          float dAo = length(pAo) / rAo;

          vec2 pSen = (lp - vec2(3.30, 1.48)) / vec2(1.76, 1.48);
          float aSen = atan(pSen.y, pSen.x);
          float rSen = 1.0 + 0.14 * cos(2.0 * aSen + 0.65) + 0.12 * sin(3.0 * aSen + 0.5) - 0.06 * cos(4.0 * aSen - 0.5);
          float dSen = length(pSen) / rSen;
          float rW = 0.58 + max(0.0, lp.y - 4.2) * 0.22;
          float dRiv = (lp.y > -2.18 && lp.y < 7.0)
            ? max(abs(lp.x - rivX) / rW, smoothstep(-1.7, -2.18, lp.y) + 0.01)
            : 9.0;
          float dKen = (lp.y > -2.2 && lp.y < 3.4) ? abs(lp.x - kenX) / 0.56 : 9.0;
          float dWat = min(min(dAo, dSen), min(dRiv, dKen));

          if (dWat < 1.32 && vCao > 0.04) {
            float bankMoss = smoothstep(1.32, 0.98, dWat) * smoothstep(0.76, 1.04, dWat);
            float wetShoal = smoothstep(1.06, 0.86, dWat);
            float deepBed  = smoothstep(0.90, 0.42, dWat);
            vec3 cBank = mix(vec3(0.28, 0.56, 0.28), vec3(0.56, 0.49, 0.34), n3 * 0.6);
            col = mix(col, cBank, bankMoss * (1.0 - smoothstep(0.5, 0.72, mk.r)) * 0.72);
            col = mix(col, mix(vec3(0.68, 0.66, 0.48), vec3(0.20, 0.64, 0.68), 0.55), wetShoal * 0.85);
            vec3 bedCol = dSen < dAo ? vec3(0.10, 0.54, 0.50) : vec3(0.11, 0.52, 0.64);
            col = mix(col, bedCol, deepBed * 0.92);
          }

          // 7) Bãi cát vàng ven biển mịn màng, vệt cát ướt sát mép sóng & ghềnh đá bazan bờ bắc (0 răng cưa!)
          float hPert = vCao + (n1 - 0.5) * 0.042;
          float beachW = 1.0 - smoothstep(0.18, 0.29, hPert);
          if (beachW > 0.004) {
            float northCliff = 1.0 - smoothstep(-2.5, -1.5, lp.y);
            vec3 drySand = mix(vec3(0.93, 0.82, 0.55), vec3(0.98, 0.90, 0.67), n2 * 0.7 + n3 * 0.3);
            vec3 wetSand = vec3(0.77, 0.64, 0.41);
            vec3 seaFloor = mix(vec3(0.07, 0.45, 0.58), vec3(0.16, 0.68, 0.76), smoothstep(-0.45, 0.02, vCao));
            vec3 shoreCol = mix(drySand, wetSand, 1.0 - smoothstep(0.02, 0.11, vCao));
            shoreCol = mix(shoreCol, mix(vec3(0.35, 0.33, 0.44), vec3(0.46, 0.44, 0.55), n2), northCliff * 0.88);
            shoreCol = mix(seaFloor, shoreCol, smoothstep(-0.04, 0.045, vCao));
            col = mix(col, shoreCol, beachW * (1.0 - smoothstep(0.55, 0.78, mk.r) * smoothstep(0.12, 0.22, vCao)));
          }

          // Chuyển từ hệ màu sRGB sang Linear để khớp chuẩn ánh sáng vật lý PBR + ACES ToneMapping (màu rực rỡ, sâu, không bạc phấn!)
          diffuseColor.rgb *= pow(max(col, vec3(0.0)), vec3(2.2));
        `)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += vec3(1.0, 0.28, 0.05) * lavaGlow * mix(0.85, 2.2, uNight);
        `);
    };
    mat.customProgramCacheKey = () => 'bando_dat_v27';

    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.s.add(mesh);
  }

  // Sông Làng, Thác Nước Đầu Nguồn, Lạch Cầu Gió, 2 Hồ Nước Tự Nhiên Lớn (Ao Làng & Đầm Sen) & Cầu Gỗ Đỏ
  _dungSongHoVaThac(gop, gopSon, M) {
    const matNuocSong = this._taoMatNuoc(0x7ef8fa, 0x1fc2de, 0x22789e, 0x0f466c, 1.15);
    const matNuocAo   = this._taoMatNuoc(0x7df8f2, 0x1598ba, 0x1c789c, 0x0c3e66, 0.48);
    const matNuocSen  = this._taoMatNuoc(0x74f6da, 0x149c8c, 0x1c8484, 0x0d4854, 0.44);

    // 1) Mặt hồ Ao Làng & Đầm Sen đa vòng đồng tâm 64 cạnh ôm khít đường bờ uốn lượn tự nhiên (nước nông bờ trong vắt -> tâm hồ sâu thẳm!)
    const taoMatHo = (px, pz, rxL, rzL, rFn, y0, matW) => {
      const segs = 64;
      const rings = [
        [0.34, 0.94],
        [0.64, 0.70],
        [0.86, 0.34],
        [1.03, 0.00],
      ];
      const vs = [0, 0, 0], uvs = [0.5, 0.5], banks = [1.0], is = [];
      for (let r = 0; r < rings.length; r++) {
        const [radF, bk] = rings[r];
        for (let k = 0; k <= segs; k++) {
          const a = (k / segs) * Math.PI * 2;
          const wob = rFn(a);
          const x = Math.cos(a) * rxL * DAO_W * wob * radF;
          const z = Math.sin(a) * rzL * DAO_W * wob * radF;
          vs.push(x, 0, z);
          uvs.push(0.5 + Math.cos(a) * 0.5 * radF, 0.5 + Math.sin(a) * 0.5 * radF);
          banks.push(bk);
        }
      }
      const stride = segs + 1;
      for (let k = 0; k < segs; k++) is.push(0, 1 + k + 1, 1 + k);
      for (let r = 0; r < rings.length - 1; r++) {
        const row0 = 1 + r * stride, row1 = 1 + (r + 1) * stride;
        for (let k = 0; k < segs; k++) {
          const a = row0 + k, b = a + 1, c = row1 + k, d = c + 1;
          is.push(a, b, c, b, d, c);
        }
      }
      const gH = this._g(new THREE.BufferGeometry());
      gH.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3));
      gH.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      gH.setAttribute('aBank', new THREE.Float32BufferAttribute(banks, 1));
      gH.setIndex(is);
      gH.computeVertexNormals();
      const m = new THREE.Mesh(gH, matW);
      m.position.set(daoWX(px), y0, daoWZ(pz));
      m.renderOrder = 3;
      this.s.add(m);

      // Gợn sóng lan tròn tự nhiên trên mặt hồ rộng
      for (let ri = 0; ri < 2; ri++) {
        const rMat = this._m(new THREE.MeshBasicMaterial({ color: 0xeaffff, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }));
        const ring = new THREE.Mesh(this._g(new THREE.RingGeometry(0.85, 0.96, 36)), rMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(daoWX(px + (ri ? 0.35 : -0.32)), y0 + 0.02, daoWZ(pz + (ri ? -0.22 : 0.25)));
        ring.renderOrder = 4;
        this.s.add(ring);
        this.songBo.push({ mesh: ring, mat: rMat, base: 1.0, ph: px + ri * 0.5, loai: 'ao' });
      }
    };

    const yAo = Math.max(0.54, daoWY(-2.30, 1.00) + 0.56);
    const ySen = Math.max(0.54, daoWY(3.30, 1.48) + 0.56);
    this._yAo = yAo; this._ySen = ySen;
    taoMatHo(-2.30, 1.00, 1.68, 1.44, daoHoAoR,  yAo,  matNuocAo);
    taoMatHo(3.30,  1.48, 1.76, 1.48, daoHoSenR, ySen, matNuocSen);

    // Đá cuội rêu phong & bụi cỏ nước ôm theo đúng đường bờ uốn lượn tự nhiên của 2 hồ lớn (chừa thoáng đầu bến gỗ phía nam!)
    for (const [px, pz, rxL, rzL, rFn, y0] of [
      [-2.30, 1.00, 1.68, 1.44, daoHoAoR,  yAo],
      [3.30,  1.48, 1.76, 1.48, daoHoSenR, ySen],
    ]) {
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        if (Math.sin(a) > 0.72 && Math.abs(Math.cos(a)) < 0.45) continue; // chừa thoáng bến gỗ phía nam
        const rr = rFn(a) * (0.98 + (k % 3) * 0.04);
        const lx = px + Math.cos(a) * rxL * rr, lz = pz + Math.sin(a) * rzL * rr;
        const bx = daoWX(lx), bz = daoWZ(lz);
        const by = Math.max(y0 - 0.08, daoWY(lx, lz));
        veDaCuoi(gop, M, bx, by, bz, 0.65 + (k % 3) * 0.22, k % 2 === 0);
        if (k % 2 === 1) veKhomCo(gop, M, bx + Math.cos(a) * 0.35, Math.max(y0 + 0.02, by), bz + Math.sin(a) * 0.35, 0.92, 0x3b9c42, k % 4 === 1 ? 0xffe466 : 0);
      }
    }

    // 2) Dải mặt nước Sông Làng & Lạch Cầu Gió 5 cột đỉnh (biên aBank=0 -> giữa aBank=1 -> biên aBank=0)
    // Hạ dần cao độ và vuốt mờ aBank=0 khi hòa vào biển nên TUYỆT ĐỐI KHÔNG CÒN dải vuông xanh thò ra biển!
    const veDaiNuocMuot = (z0, z1, steps, fx, halfW, yOff) => {
      const vs = [], uvs = [], banks = [], is = [];
      const fracs = [-1, -0.55, 0, 0.55, 1];
      const bVals = [0.0, 0.68, 1.0, 0.68, 0.0];
      for (let k = 0; k <= steps; k++) {
        const t = k / steps, z = z0 + (z1 - z0) * t, x = fx(z);
        const w = typeof halfW === 'function' ? halfW(z) : halfW;
        const hC = daoCao(x, z);
        const seaFade = Math.min(1, Math.max(0, (hC + 0.14) / 0.24));
        const headFade = Math.min(1, k / 2.2);
        const tailFade = Math.min(1, (steps - k) / 3.0);
        const endFade = seaFade * headFade * tailFade;
        const yRiver = hC * DAO_H + yOff;
        const y = -0.135 + (Math.max(-0.125, yRiver) + 0.135) * seaFade;
        for (let c = 0; c < 5; c++) {
          vs.push(daoWX(x) + fracs[c] * w, y, daoWZ(z));
          uvs.push(c / 4, t * 5);
          banks.push(bVals[c] * endFade);
        }
        if (k < steps) {
          const row0 = k * 5, row1 = (k + 1) * 5;
          for (let c = 0; c < 4; c++) {
            const a = row0 + c, b = a + 1, c0 = row1 + c, d = c0 + 1;
            is.push(a, c0, b, b, c0, d);
          }
        }
      }
      const gR = this._g(new THREE.BufferGeometry());
      gR.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3));
      gR.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      gR.setAttribute('aBank', new THREE.Float32BufferAttribute(banks, 1));
      gR.setIndex(is);
      gR.computeVertexNormals();
      const meshR = new THREE.Mesh(gR, matNuocSong);
      meshR.renderOrder = 3;
      this.s.add(meshR);
    };
    veDaiNuocMuot(-1.82, 6.75, 48, daoSuoiX, z => (0.55 + (z > 4.2 ? (z - 4.2) * 0.22 : 0)) * DAO_W, 0.20);
    veDaiNuocMuot(-2.15, 3.35, 32, daoKenhX, 0.50 * DAO_W, 0.19);

    // 3) Thác Nước Khe Núi Đầu Nguồn Sông Làng (đặt ở z = -1.78 tách thoáng dưới đường núi, có gờ đá hang nguồn & vuốt mờ đỉnh thác!)
    {
      const tz = -1.78, tx = daoSuoiX(tz);
      const wtx = daoWX(tx), wtz = daoWZ(tz), wty = daoWY(tx, tz) + 0.14;
      const topDrop = Math.max(1.65, daoWY(tx, tz - 0.58) - wty + 0.42);
      this._dangKy(wtx, wtz - 0.25, 1.75, 'thac', true);
      for (const [dx, dy, dz, sx, sy, sz, col] of [
        [-1.12, topDrop * 0.35, -0.28, 1.28, topDrop * 1.12, 1.2,  0x524e64],
        [ 1.10, topDrop * 0.34, -0.25, 1.26, topDrop * 1.08, 1.18, 0x5c576e],
        [-0.86, topDrop * 0.62, -0.82, 1.18, topDrop * 1.24, 1.12, 0x66617a],
        [ 0.88, topDrop * 0.60, -0.80, 1.15, topDrop * 1.20, 1.10, 0x605b74],
      ]) {
        gop.them(M.cone6, col, wtx + dx, wty + dy, wtz + dz, 0.1, dx * 1.4, -dx * 0.08, sx, sy, sz, 0.18);
      }
      // Gờ đá bậc thác đầu nguồn che kín mép khởi phát dòng nước (0 mép ngang cắt cứng!)
      gop.them(M.rock, 0x3f3b50, wtx - 0.35, wty + topDrop - 0.12, wtz - 0.96, 0.2, 0.7, 0.1, 1.05, 0.68, 0.82, 0.18);
      gop.them(M.rock, 0x454156, wtx + 0.38, wty + topDrop - 0.15, wtz - 0.94, -0.15, 1.8, -0.1, 1.02, 0.66, 0.80, 0.18);
      gop.them(M.rock, 0x4b475c, wtx - 0.84, wty + 0.24, wtz + 0.22, 0.2, 0.5, 0.1, 0.84, 0.52, 0.76, 0.16);
      gop.them(M.rock, 0x4e4a5f, wtx + 0.82, wty + 0.22, wtz + 0.24, -0.15, 1.2, 0.1, 0.80, 0.50, 0.74, 0.16);
      gop.them(M.oct, 0x3e8244, wtx - 1.04, wty + 0.32, wtz + 0.12, 0, 0.3, 0, 0.72, 0.28, 0.65, 0.14);
      gop.them(M.oct, 0x468d48, wtx + 1.02, wty + 0.30, wtz + 0.14, 0, 1.1, 0, 0.70, 0.26, 0.62, 0.14);

      const wfCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(wtx, wty + topDrop, wtz - 0.92),
        new THREE.Vector3(wtx, wty + topDrop * 0.68, wtz - 0.56),
        new THREE.Vector3(wtx, wty + topDrop * 0.28, wtz - 0.20),
        new THREE.Vector3(wtx, wty + 0.04, wtz + 0.18),
      ]);
      const wfSteps = 14, wfVs = [], wfUvs = [], wfIs = [];
      for (let k = 0; k <= wfSteps; k++) {
        const u = k / wfSteps, pt = wfCurve.getPoint(u);
        const hw = 0.46 + u * 0.26;
        wfVs.push(pt.x - hw, pt.y, pt.z, pt.x + hw, pt.y, pt.z);
        wfUvs.push(0, u, 1, u);
        if (k < wfSteps) {
          const a = k * 2, b = a + 1, c = a + 2, d = a + 3;
          wfIs.push(a, c, b, b, c, d);
        }
      }
      const gWf = this._g(new THREE.BufferGeometry());
      gWf.setAttribute('position', new THREE.Float32BufferAttribute(wfVs, 3));
      gWf.setAttribute('uv', new THREE.Float32BufferAttribute(wfUvs, 2));
      gWf.setIndex(wfIs);
      gWf.computeVertexNormals();
      this.thacU = { uT: { value: 0 }, uNight: { value: 0 } };
      const matWf = this._m(new THREE.ShaderMaterial({
        uniforms: this.thacU,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `
          uniform float uT, uNight;
          varying vec2 vUv;
          void main() {
            float side = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
            float ends = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
            float streak1 = 0.5 + 0.5 * sin(vUv.x * 22.0 + sin(vUv.y * 8.0 - uT * 6.5) * 1.4);
            float streak2 = 0.5 + 0.5 * cos(vUv.y * 18.0 - uT * 8.2 + vUv.x * 7.0);
            float foam = clamp(streak1 * 0.55 + streak2 * 0.45 + smoothstep(0.62, 1.0, vUv.y) * 0.48, 0.0, 1.0);
            vec3 waterC = mix(vec3(0.32, 0.88, 0.94), vec3(0.16, 0.50, 0.72), uNight);
            vec3 foamC  = mix(vec3(0.97, 1.0, 1.0), vec3(0.60, 0.86, 0.98), uNight);
            vec3 col = mix(waterC, foamC, foam * 0.84);
            gl_FragColor = vec4(col, side * ends * 0.92);
          }
        `,
      }));
      const meshWf = new THREE.Mesh(gWf, matWf);
      meshWf.renderOrder = 4;
      this.s.add(meshWf);

      const botThac = new THREE.Mesh(
        this._g(new THREE.PlaneGeometry(2.05, 1.3)),
        this._m(new THREE.MeshBasicMaterial({ map: this.hatTex, color: 0xf2ffff, transparent: true, opacity: 0.62, depthWrite: false }))
      );
      botThac.rotation.x = -Math.PI / 2;
      botThac.position.set(wtx, wty + 0.07, wtz + 0.26);
      botThac.renderOrder = 5;
      this.s.add(botThac);
      this.songBo.push({ mesh: botThac, mat: botThac.material, base: 1.0, ph: 1.7, loai: 'bo' });
    }

    // Đá cuội & bụi cỏ lác điểm xuyết tự nhiên dọc hai bờ Sông Làng (tránh xa Cầu Sông Làng & Bãi Lầy!)
    for (const [zL, side] of [[-1.1, -1], [-0.3, 1], [0.6, -1], [1.6, 1], [2.2, -1], [4.1, -1], [5.3, -1], [5.5, 1]]) {
      const rx = daoSuoiX(zL) + side * (0.64 + (zL > 4.2 ? (zL - 4.2) * 0.2 : 0));
      const wx = daoWX(rx), wz = daoWZ(zL), wy = daoWY(rx, zL);
      if (wy < 0.16) continue;
      veDaCuoi(gop, M, wx, wy, wz, 0.68, true);
      if (Math.abs(zL - 3.1) > 0.9) veKhomCo(gop, M, wx + side * 0.26, wy, wz + 0.18, 0.95, 0x3ea444, 0);
    }

    // 4) Cầu Gỗ Vòm Đỏ bắc qua Sông Làng (mố đá bậc thềm tiếp nối mượt với đường hai bờ)
    const czC = 3.1, cxC = daoSuoiX(czC), wxC = daoWX(cxC), wzC = daoWZ(czC), wyC = Math.max(0.32, daoWY(cxC, czC));
    gop.them(M.box, 0x857e78, wxC - 1.68, wyC - 0.04, wzC, 0, 0, 0, 0.76, 1.06, 1.44, 0.1);
    gop.them(M.box, 0x857e78, wxC + 1.68, wyC - 0.04, wzC, 0, 0, 0, 0.76, 1.06, 1.44, 0.1);
    for (let k = -2; k <= 2; k++) {
      const arch = (1 - (k * k) / 6.5) * 0.38;
      gop.them(M.box, 0xa25e30, wxC + k * 0.62, wyC + 0.28 + arch, wzC, 0, 0, -k * 0.09, 0.68, 0.15, 1.28, 0.1);
      for (const dz of [-0.59, 0.59]) {
        gopSon.them(M.box, 0xd13b26, wxC + k * 0.62, wyC + 0.56 + arch, wzC + dz, 0, 0, -k * 0.09, 0.68, 0.14, 0.09, 0.1);
        gop.them(M.cyl6, 0x6b2816, wxC + k * 0.62, wyC + 0.43 + arch, wzC + dz, 0, 0, 0, 0.09, 0.38, 0.09, 0.1);
      }
      if (Math.abs(k) === 1) {
        gop.them(M.cyl6, 0x5c361d, wxC + k * 0.62, wyC - 0.28, wzC, 0, 0, 0, 0.22, 1.15, 0.22, 0.1);
      }
    }
    this._dangKy(wxC, wzC, 1.85, 'cau', true);
    for (const dx of [-1.46, 1.46]) {
      const denC = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.14, 8, 7)), this._matClay(0xffbc3a, 0.3, 0xff9a1c, 1.0));
      denC.position.set(wxC + dx, wyC + 0.84, wzC + 0.59);
      this.s.add(denC);
      this._themQuang(wxC + dx, wyC + 0.88, wzC + 0.59, 2.4, 0xffa832, 0.82, dx * 3, false);
    }
    this._themQuang(wxC, wyC + 0.38, wzC, 4.6, 0xffaa38, 0.46, 3.1, true);

    // 5) Đèn hoa đăng trôi êm khắp mặt hồ rộng Ao Làng, Đầm Sen & xuôi dòng Sông Làng về đêm (tách theo vùng đã mở)
    const gHoaDang = this._g(new THREE.ConeGeometry(0.21, 0.19, 6));
    const gLoiDang = this._g(new THREE.SphereGeometry(0.09, 6, 5));
    for (const [cx, cz, rad, n, col, yH, v] of [
      [-2.25, 1.05, 2.25, 8, 0xffd258, yAo, 0],
      [3.25,  1.55, 2.45, 10, 0xff9ec8, ySen, 1],
    ]) {
      const y0 = yH + 0.08;
      for (let k = 0; k < n; k++) {
        const grp = new THREE.Group();
        const canh = new THREE.Mesh(gHoaDang, this._m(new THREE.MeshBasicMaterial({ color: k % 2 ? col : 0xffe47a })));
        canh.rotation.x = Math.PI;
        const loi = new THREE.Mesh(gLoiDang, this._m(new THREE.MeshBasicMaterial({ color: 0xfff8d6 })));
        loi.position.y = 0.06;
        const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
          map: this.quangTex, color: col, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false,
        })));
        hal.scale.set(1.18, 1.18, 1); hal.position.y = 0.08;
        grp.add(canh, loi, hal);
        grp.position.set(daoWX(cx), y0, daoWZ(cz));
        grp.visible = false;
        this.s.add(grp);
        this.hoaDang.push({ grp, v, kieu: 'ho', cx: daoWX(cx), cz: daoWZ(cz), y0, rad: rad * (0.42 + (k % 3) * 0.24), ang: k * Math.PI * 2 / n, spd: (k % 2 ? 1 : -1) * (0.24 + (k % 3) * 0.07) });
      }
    }
    // Hoa đăng thả trôi dọc Sông Làng lễ hội Tết ban đêm
    for (let k = 0; k < 7; k++) {
      const grp = new THREE.Group();
      const cH = k % 3 === 0 ? 0xff7fa8 : k % 3 === 1 ? 0xffd248 : 0xff6238;
      const canh = new THREE.Mesh(gHoaDang, this._m(new THREE.MeshBasicMaterial({ color: cH })));
      canh.rotation.x = Math.PI;
      const loi = new THREE.Mesh(gLoiDang, this._m(new THREE.MeshBasicMaterial({ color: 0xfff9da })));
      loi.position.y = 0.06;
      const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: cH, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false,
      })));
      hal.scale.set(1.15, 1.15, 1); hal.position.y = 0.08;
      grp.add(canh, loi, hal);
      grp.visible = false;
      this.s.add(grp);
      this.hoaDang.push({ grp, v: 0, kieu: 'song', ph: k / 7, spd: 0.055 + (k % 3) * 0.01, off: ((k % 3) - 1) * 0.34 });
    }
  }

  // Dựng cụm mây 3D bồng bềnh nhiều tầng (lấy dáng từ polypizza_cloud_*.glb) che kín hoàn toàn công trình/vùng chưa mở
  _taoCumMay3D(gPuff, mat, puffs) {
    const grp = new THREE.Group();
    const list = [];
    for (let k = 0; k < puffs.length; k++) {
      const [px, py, pz, sx, sy, sz] = puffs[k];
      const mesh = new THREE.Mesh(gPuff, mat);
      mesh.position.set(px, py, pz);
      mesh.scale.set(sx, sy, sz);
      mesh.rotation.y = k * 0.9;
      grp.add(mesh);
      const ang = Math.atan2(pz, px) + (k % 2 ? 0.35 : -0.35);
      const rad = Math.hypot(px, pz) + 0.5;
      list.push({ mesh, x0: px, y0: py, z0: pz, sx, sy, sz, ang, rad, ph: k * 1.13 });
    }
    grp.userData.puffs = list;
    return grp;
  }

  // 12 cửa vào ải (đã bỏ hoàn toàn bảng hiệu chữ, thay bằng mây mù 3D dày đặc che kín khi chưa mở!)
  _dungCacMoc(gop, gopSon, M) {
    const mDo = this._matClay(0xd93628), mVang = this._matClay(0xe8b948), mGo = this._matClay(0x6e3d20),
      mLa = this._matClay(0x45a342), mMay = this._matClay(0xf3f7fc, 0.92),
      mSuong = this._m(new THREE.MeshLambertMaterial({ color: 0xf0f6fc, transparent: true, opacity: 0.96 }));
    this.suongMat = mSuong;
    const gDen = this._g(new THREE.SphereGeometry(0.18, 10, 8));
    const gFog = this._g(new THREE.IcosahedronGeometry(1.0, 2));
    this._gFogPuff = gFog;

    DAO_AI.forEach((m, i) => {
      const wx = daoWX(m.x), wz = daoWZ(m.z);
      const isWaterStage = m.loai === 'ao' || m.loai === 'sen' || m.loai === 'cau' || m.loai === 'lay';
      const padW = m.loai === 'dinh' ? 5.0 : m.loai === 'cong' ? 3.8 : m.loai === 'sam' ? 4.0 : m.loai === 'may' ? 3.3 : 3.0;
      const padD = m.loai === 'dinh' ? 3.0 : m.loai === 'cong' ? 2.1 : m.loai === 'sam' ? 3.8 : m.loai === 'may' ? 3.1 : 2.3;
      const { wy, mongH } = isWaterStage
        ? { wy: Math.max(0.24, daoWY(m.x, m.z)), mongH: 0.95 }
        : caoNenDat(wx, wz, padW, padD);

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      const fpR = m.loai === 'dinh' ? 2.35 : m.loai === 'cau' ? 2.85 : m.loai === 'cong' ? 2.55 : m.loai === 'lay' ? 2.15 : m.loai === 'sam' ? 2.35 : m.boss ? 2.55 : 2.25;
      if (m.loai === 'dinh') {
        // Sân Đình: đăng ký chính xác khối Đại Đình + tam cấp, đống lửa giữa sân & 2 cột cờ (0 tự chồng nhau, chừa trọn quảng trường Chợ Quê phía trước!)
        this._dangKy(wx, wz - 0.88, 2.35, 'moc', false);
        this._dangKy(wx, wz + 2.05, 0.55, 'lua', false);
        this._dangKy(wx - 2.05, wz + 0.72, 0.24, 'co', false);
        this._dangKy(wx + 2.05, wz + 0.72, 0.24, 'co', false);
      } else {
        this._dangKy(wx, wz, fpR, 'moc', isWaterStage);
      }

      let yRing = 0.24;
      const prop = new THREE.Group();

      if (m.loai === 'co') {
        // Ải 0 — BỜ CỎ: Cổng tre mái lá xoay đón trục đường làng + bệ đá ong chữ nhật vừa khít chân cột tre!
        const ry0 = 0.42, ca = Math.cos(ry0), sa = Math.sin(ry0);
        veBeThem(gop, M, wx, wy, wz, 2.85, 1.55, mongH, 0x9c6e46, 0xd8b278, ry0, true, 1.35);
        for (const sx of [-1.06, 1.06]) {
          gop.them(M.cyl6, 0x6aa042, wx + sx * ca, wy + 1.12, wz - sx * sa, 0, ry0, 0, 0.18, 2.25, 0.18, 0.1);
          gop.them(M.cyl8, 0x7c746c, wx + sx * ca, wy + 0.22, wz - sx * sa, 0, ry0, 0, 0.34, 0.18, 0.34, 0.1);
        }
        gop.maiCong(wx, wy + 2.04, wz, 3.0, 1.18, 0.78, 0xe2ae42, 0x8f6424, ry0, false);
        veDunRom(gop, M, wx - 1.92, daoWY((wx - 1.92) / DAO_W, (wz - 0.85) / DAO_W), wz - 0.85, 1.0);
        const dieuG = new THREE.Group();
        dieuG.position.set(0.45, 3.18, -0.35);
        const canh = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.62, 0.16, 4)), mDo);
        canh.rotation.set(0.55, 0.4, 0.2); canh.scale.set(1.3, 1, 0.85);
        const duoi = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.11, 0.88, 0.05)), mVang);
        duoi.position.set(0, -0.52, 0.14); duoi.rotation.z = 0.25;
        dieuG.add(canh, duoi);
        this.hoatVat.push({ k: 'dieu', obj: dieuG, y0: 3.18, ph: 0.4 });
        prop.add(dieuG);
        this._themQuang(wx, wy + 0.24, wz, 4.4, 0xffbe4a, 0.46, i, true);
      } else if (m.loai === 'ruong') {
        // Ải 1 — RUỘNG CẠN: Nhà tranh 3 gian trên nền đá ong + sân phơi thóc lát gạch tròn phẳng phiu phía trước
        const wyN = veNhaDan(gop, M, wx, wz - 0.42, 0, 'tranh', 1.56, (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry));
        veDunRom(gop, M, wx + 2.08, daoWY((wx + 2.08) / DAO_W, (wz + 0.15) / DAO_W), wz + 0.15, 1.12);
        veDunRom(gop, M, wx - 2.08, daoWY((wx - 2.08) / DAO_W, (wz + 0.18) / DAO_W), wz + 0.18, 0.92);
        // Sân gạch phơi lúa chín vàng viền gạch đỏ cắm êm xuống đất
        gop.them(M.cyl16, 0xb85c3a, wx, wyN - 0.12, wz + 1.02, 0, 0, 0, 1.92, 0.46, 1.56, 0.1);
        gop.them(M.cyl16, 0xf5cf46, wx, wyN + 0.12, wz + 1.02, 0, 0, 0, 1.66, 0.06, 1.34, 0.06);
        this._themQuang(wx, wy + 0.24, wz + 0.4, 4.6, 0xffb83c, 0.55, i, true);
      } else if (m.loai === 'cong') {
        // Ải 2 — CỔNG GẠCH: Nền gạch Bát Tràng chữ nhật rộng 3.85 ôm trọn cả 4 trụ Tam Quan (±1.4), lối gạch xuyên qua chính giữa vòm!
        veBeThem(gop, M, wx, wy, wz, 3.85, 1.95, mongH, 0x8f341f, 0xc95234, 0, true, 1.65);
        gop.them(M.box, 0xd8744a, wx, wy + 0.19, wz, 0, 0, 0, 1.12, 0.04, 2.05, 0.06); // lối gạch giữa vòm cổng
        for (const [tx, th] of [[-1.4, 1.68], [-0.62, 2.22], [0.62, 2.22], [1.4, 1.68]]) {
          gop.them(M.box, 0xcc4e32, wx + tx, wy + th * 0.5 + 0.14, wz, 0, 0, 0, 0.38, th + 0.18, 0.44, 0.1);
          gop.them(M.box, 0x8f341f, wx + tx, wy + 0.24, wz, 0, 0, 0, 0.5, 0.24, 0.56, 0.1);
        }
        gop.maiCong(wx - 1.01, wy + 1.78, wz, 1.38, 1.18, 0.6, 0xd84628, 0xf2c646, 0, true);
        gop.maiCong(wx + 1.01, wy + 1.78, wz, 1.38, 1.18, 0.6, 0xd84628, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.3, wz, 2.24, 1.38, 0.9, 0xd84628, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.98, wz, 1.38, 0.95, 0.6, 0xd84628, 0xf2c646, 0, true);
        for (const dx of [-1.0, 1.0]) {
          const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 8, 6)), this._matClay(0xff4a24, 0.35, 0xff7a1c, 0.9));
          dl.position.set(dx, 1.5, 0.38); dl.scale.set(0.9, 1.25, 0.9);
          this.hoatVat.push({ k: 'den', obj: dl, ph: dx * 3 });
          prop.add(dl);
          this._themQuang(wx + dx, wy + 1.54, wz + 0.4, 2.5, 0xff9a2e, 0.88, i + dx, false);
        }
        const co = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.56, 0.28, 0.04)), mDo);
        co.position.set(0.28, 3.68, 0);
        this.hoatVat.push({ k: 'co', obj: co, ph: 1.2 });
        prop.add(co);
        this._themQuang(wx, wy + 0.24, wz + 0.3, 6.4, 0xff9e32, 0.68, i, true);
      } else if (m.loai === 'ao') {
        // Ải 3 (TRÙM) — AO LÀNG: Hồ nước tự nhiên rộng thoáng hoàn toàn (đã bỏ Thủy Đình giữa hồ!), chỉ giữ bến bậc đá nhỏ ven bờ nam & ánh nước lung linh ban đêm!
        yRing = 0.44;
        gop.them(M.box, 0x9b8e7e, wx, wy + 0.18, wz + 3.18, 0, 0, 0, 1.65, 0.56, 0.72, 0.1);
        this._themQuang(daoWX(-2.25), (this._yAo || wy + 0.38) + 0.12, daoWZ(1.05), 7.6, 0x62e8ff, 0.52, i, true);
      } else if (m.loai === 'lay') {
        // Ải 4 — BÃI LẦY: Bến nước sàn gỗ + mố đá bậc gỗ nối thẳng lên bờ đông bắc đón đúng nhánh đường làng!
        yRing = 0.42;
        gop.them(M.box, 0x8d5730, wx - 0.18, wy + 0.38, wz, 0, 0.14, 0, 2.55, 0.18, 1.75, 0.1);
        gop.them(M.box, 0x847c74, wx + 1.12, wy + 0.06, wz - 1.15, 0, -0.55, 0, 1.32, 0.68, 0.92, 0.1); // mố đá bờ đất
        gop.them(M.box, 0x734624, wx + 0.72, wy + 0.28, wz - 0.72, 0.18, -0.55, 0, 1.04, 0.18, 1.18, 0.1); // cầu ván nối mố đá
        for (const sx of [-1.15, 0.72]) for (const sz of [-0.68, 0.68]) {
          gop.them(M.cyl6, 0x5c361d, wx + sx, wy + 0.45, wz + sz, 0, 0, 0, 0.15, 2.58, 0.15, 0.1);
        }
        gop.maiCong(wx - 0.18, wy + 1.68, wz, 2.38, 1.82, 0.74, 0xc85630, 0x8f341c, 0.14, true);
        const guong = new THREE.Group();
        guong.position.set(-1.62, 0.72, 0.12);
        guong.add(new THREE.Mesh(this._g(new THREE.TorusGeometry(0.82, 0.075, 8, 18)), mGo));
        for (let k = 0; k < 6; k++) {
          const nan = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.64, 0.07, 0.12)), mGo);
          nan.rotation.z = k * Math.PI / 6;
          guong.add(nan);
        }
        this.hoatVat.push({ k: 'guong', obj: guong, ph: 0 });
        prop.add(guong);
        for (let k = 0; k < 4; k++) {
          const lau = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.04, 0.06, 1.15, 6)), mLa);
          lau.position.set(1.25 + k * 0.2, 0.56, k % 2 ? 0.55 : -0.55);
          lau.rotation.z = (k - 1.5) * 0.14;
          this.hoatVat.push({ k: 'tre', obj: lau, ph: k * 1.1 });
          prop.add(lau);
        }
        this._themQuang(wx, wy + 0.32, wz, 4.4, 0x62e8d4, 0.45, i, true);
      } else if (m.loai === 'sen') {
        // Ải 5 — ĐẦM SEN: Đầm sen tự nhiên rộng lớn hoàn toàn thoáng mặt nước (đã bỏ công trình giữa hồ!), đầy hoa sen nở phát sáng dịu về đêm!
        yRing = 0.44;
        gop.them(M.box, 0x857f7a, wx, wy + 0.18, wz + 2.88, 0, 0, 0, 1.60, 0.56, 0.68, 0.1);

        const SEN_POS = [
          [-2.05,  0.55, 1.18, 0xff82b6], [ 2.15, -0.42, 1.16, 0xff94c2],
          [ 1.45,  1.15, 1.05, 0xfff0f6], [-1.58, -1.08, 1.14, 0xff82b6],
          [ 0.65, -1.45, 1.08, 0xff9cc8], [-0.45,  0.22, 1.02, 0xfff0f6],
          [-2.45, -0.25, 1.10, 0xff82b6], [ 2.42,  0.65, 1.06, 0xff94c2],
        ];
        const yS = (this._ySen || wy + 0.38) - wy;
        for (const [lx, lz, sc0, hCol] of SEN_POS) {
          const sxW = wx + lx, szW = wz + lz;
          if (!daoNuocInfo(sxW / DAO_W, szW / DAO_W).nuoc) continue;
          this._senPts.push([sxW, szW]);
          const la = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.42 * sc0, 0.42 * sc0, 0.04, 14)), mLa);
          la.position.set(lx, yS + 0.02, lz);
          const hoaMat = this._m(new THREE.MeshStandardMaterial({
            color: hCol, emissive: 0xff6ad2, emissiveIntensity: 0.08, roughness: 0.38,
          }));
          const dai = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.24 * sc0, 0.11 * sc0, 0.16 * sc0, 8)), hoaMat);
          dai.position.set(lx, yS + 0.11, lz);
          const bup = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.16 * sc0, 0.25 * sc0, 8)), hoaMat);
          bup.position.set(lx, yS + 0.20, lz);
          const nhuy = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.075 * sc0, 6, 5)), mVang);
          nhuy.position.set(lx, yS + 0.18, lz);
          this.hoaSenDem.push(hoaMat);
          prop.add(la, dai, bup, nhuy);
        }
        this._themQuang(daoWX(3.25), (this._ySen || wy + 0.38) + 0.12, daoWZ(1.55), 8.2, 0x52f2dc, 0.56, i, true);
      } else if (m.loai === 'dinh') {
        // Ải 6 — SÂN ĐÌNH: Bỏ hẳn trụ tròn lồi trước cửa! Dựng thềm đá xanh chữ nhật bậc tam cấp rộng 5.0 + Phố Chợ Quê giãn thoáng hai bên đại lộ gạch đỏ!
        gop.them(M.box, 0x8f867c, wx, wy + 0.18 - mongH * 0.5, wz - 0.92, 0, 0, 0, 4.85, mongH + 0.26, 2.78, 0.1);
        gop.them(M.box, 0x7a7268, wx, wy + 0.31, wz - 0.92, 0, 0, 0, 4.42, 0.22, 2.42, 0.1);
        // Bậc thềm đá tam cấp rộng dẫn thẳng xuống sân gạch Bát Tràng
        gop.them(M.box, 0x8a8278, wx, wy + 0.20, wz + 0.42, 0, 0, 0, 2.55, 0.22, 0.36, 0.08);
        gop.them(M.box, 0x9a9186, wx, wy + 0.10, wz + 0.72, 0, 0, 0, 2.85, 0.20, 0.36, 0.08);

        gop.them(M.box, 0x6b3a1c, wx, wy + 1.04, wz - 1.04, 0, 0, 0, 3.62, 1.28, 1.7, 0.1);
        for (let c = -2; c <= 2; c++) {
          gopSon.them(M.cyl6, 0xbd2c1e, wx + c * 0.8, wy + 1.04, wz + 0.06, 0, 0, 0, 0.16, 1.36, 0.16, 0.1);
        }
        gop.maiCong(wx, wy + 1.68, wz - 0.82, 4.95, 3.04, 1.32, 0xd84226, 0xf2c846, 0, true);
        gop.maiCong(wx, wy + 2.68, wz - 0.82, 2.78, 1.62, 0.7, 0xd84226, 0xf2c846, 0, true);
        gopSon.them(M.ico0, 0xffd24a, wx, wy + 3.5, wz - 0.82, 0, 0, 0, 0.35, 0.35, 0.35, 0.08);
        this._themCuaSo(wx, wy + 0.98, wz - 0.18, 1.28, 0.74, 0.08, 0, 0xffc642);

        // 2 gian Chợ Quê truyền thống đặt thoáng hai cánh sau quảng trường (cánh trước nhường trọn cho 2 quầy 3D dc_gianhang & dc_quayan — 0 chồng mái!)
        const CHO_GIAN = [
          [wx - 3.24, wz + 0.58,  0.22, 0.90, [0xe84830, 0xf2c238, 0x52b046], 0xe2b148],
          [wx + 3.24, wz + 0.58, -0.22, 0.90, [0x4cb548, 0xf7b838, 0xc85236], 0x3b789c],
        ];
        for (const [gx, gz, ry, sc0, mh, mm] of CHO_GIAN) {
          if (datLienAnToan(gx, gz, 0.72, 0.18)) {
            veLeuCho(gop, M, gx, gz, ry, sc0, mh, mm);
            this._dangKy(gx, gz, 0.84, 'cho');
          }
        }
        for (const dx of [-2.05, 2.05]) {
          gop.them(M.cyl6, 0x6b3a1e, wx + dx, wy + 1.18, wz + 0.72, 0, 0, 0, 0.08, 2.45, 0.08, 0.1);
          const laC = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.38, 0.88, 0.05)), dx < 0 ? mDo : mVang);
          laC.position.set(dx + 0.2, 1.8, 0.72);
          this.hoatVat.push({ k: 'co', obj: laC, ph: dx * 2 });
          prop.add(laC);
        }
        const lua = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.28, 0.58, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffa62b })));
        lua.position.set(0, 0.42, 2.05);
        gop.them(M.cyl8, 0x6e645c, wx, wy + 0.12, wz + 2.05, 0, 0, 0, 0.76, 0.16, 0.76, 0.1);
        this.hoatVat.push({ k: 'lua', obj: lua, ph: 0.7 });
        prop.add(lua);
        this._themQuang(wx, wy + 0.75, wz + 2.05, 4.0, 0xff8424, 0.92, i, false, 0.18);
        this._themQuang(wx, wy + 0.26, wz + 0.8, 8.6, 0xff8c28, 0.74, i, true);
      } else if (m.loai === 'cau') {
        // Ải 7 (TRÙM) — CẦU GIÓ: Cầu Ngói cổ 5 nhịp có 2 mố đá xanh bậc dốc hai bờ đón trọn đường làng, biển treo gọn trên diềm mái (0 trụ cắm xuống lạch!)
        yRing = 1.08;
        gop.them(M.box, 0x827c76, wx - 2.32, wy + 0.08, wz, 0, 0, 0.14, 0.95, 0.98, 1.66, 0.1); // mố cầu bờ tây
        gop.them(M.box, 0x827c76, wx + 2.32, wy + 0.08, wz, 0, 0, -0.14, 0.95, 0.98, 1.66, 0.1); // mố cầu bờ đông
        gopSon.them(M.box, 0xf2c849, wx - 2.32, wy + 0.56, wz, 0, 0, 0.14, 0.98, 0.07, 1.72, 0.08);
        gopSon.them(M.box, 0xf2c849, wx + 2.32, wy + 0.56, wz, 0, 0, -0.14, 0.98, 0.07, 1.72, 0.08);
        for (let k = -2; k <= 2; k++) {
          const arch = (1 - (k * k) / 6.5) * 0.44;
          gop.them(M.box, 0x92562e, wx + k * 0.84, wy + 0.48 + arch, wz, 0, 0, -k * 0.08, 0.9, 0.22, 1.54, 0.1);
          for (const dz of [-0.7, 0.7]) {
            gopSon.them(M.cyl6, 0xbd2c1e, wx + k * 0.84, wy + 1.04 + arch, wz + dz, 0, 0, 0, 0.12, 1.14, 0.12, 0.1);
            gop.them(M.box, 0x7c4624, wx + k * 0.84, wy + 0.74 + arch, wz + dz, 0, 0, -k * 0.08, 0.88, 0.16, 0.08, 0.1);
          }
          if (Math.abs(k) === 1 || Math.abs(k) === 2) {
            gop.them(M.cyl6, 0x6b645c, wx + k * 0.84, wy - 0.14, wz, 0, 0, 0, 0.32, 1.38, 0.32, 0.1);
          }
        }
        gop.maiCong(wx, wy + 1.72, wz, 4.62, 2.04, 1.06, 0xd84226, 0xf2c846, 0, true);
        this._themQuang(wx, wy + 1.18, wz, 3.8, 0xffc64a, 0.84, i, false);
        this._themQuang(wx, wy + 0.34, wz, 6.2, 0xffb438, 0.56, i, true);
      } else if (m.loai === 'vach') {
        // Ải 8 — VÁCH DÊ: Bệ đá núi chữ nhật nối liền 4 bậc thang đá đón thẳng đường đá phiến lên cổng Sơn Môn!
        veBeThem(gop, M, wx, wy, wz + 0.15, 3.25, 2.15, mongH, 0x5c566c, 0x7e788e, 0, false);
        gop.them(M.cone6, 0x565066, wx - 1.55, wy + 1.24, wz - 0.55, 0.12, 0.6, 0, 1.95, 3.05, 1.65, 0.16);
        gop.them(M.cone6, 0x645d74, wx + 1.62, wy + 0.98, wz - 0.48, -0.1, 1.5, 0, 1.68, 2.38, 1.48, 0.16);
        for (const sx of [-0.82, 0.82]) {
          gop.them(M.box, 0x787286, wx + sx, wy + 1.02, wz + 0.16, 0, 0, 0, 0.46, 2.1, 0.54, 0.12);
        }
        gop.maiCong(wx, wy + 1.98, wz + 0.16, 2.78, 1.44, 0.84, 0x4f6c5d, 0x9ea894, 0, true);
        for (let b = 0; b < 4; b++) {
          gop.them(M.box, 0x8d879a, wx, wy + 0.14 - b * 0.08, wz + 1.18 + b * 0.3, 0, 0, 0, 1.64 + b * 0.08, 0.36, 0.34, 0.1);
        }
        const duoc = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.18, 0.42, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xff8828 })));
        duoc.position.set(1.22, 1.32, 0.64);
        this.hoatVat.push({ k: 'lua', obj: duoc, ph: 2.1 });
        prop.add(duoc);
        this._themQuang(wx + 1.22, wy + 1.36, wz + 0.64, 2.8, 0xff7b22, 0.82, i, false, 0.15);
      } else if (m.loai === 'than') {
        // Ải 9 — RỪNG THAN: Bệ đá bazan đen viền than hồng đồng bộ miệng núi lửa (thay bệ tròn hồng lạc quẻ!) + bậc đá nối thẳng ra đường!
        veBeThem(gop, M, wx, wy, wz - 0.05, 3.05, 2.35, mongH, 0x2a2229, 0x3f353d, 0, true, 1.45);
        gop.them(M.box, 0x3d333a, wx, wy + 0.92, wz - 0.35, 0, 0, 0, 2.18, 1.56, 1.62, 0.12);
        gop.maiCong(wx, wy + 1.62, wz - 0.35, 2.98, 2.32, 0.9, 0x582d24, 0xd95e28, 0, true);
        for (const [tx, tz, h0] of [[-1.82, 0.35, 1.85], [1.82, -0.45, 1.6], [-1.28, -1.25, 1.5]]) {
          gop.doan(wx + tx, wy - 0.2, wz + tz, wx + tx * 1.08, wy + h0, wz + tz, 0.22, 0.08, 0x282026, 6);
        }
        const mLava = this._m(new THREE.MeshStandardMaterial({
          color: 0xff5e1c, emissive: 0xff3d08, emissiveIntensity: 1.18, roughness: 0.36,
        }));
        const than = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.42, 1)), mLava);
        than.position.set(0.88, 0.42, 0.58); than.scale.set(1.25, 0.68, 1.15);
        const khe1 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.55, 0.07, 0.18)), mLava);
        khe1.position.set(-1.35, 0.12, 0.45); khe1.rotation.y = 0.52;
        const khe2 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.5, 0.07, 0.18)), mLava);
        khe2.position.set(1.42, 0.12, 0.25); khe2.rotation.y = -0.62;
        this.dungNham.push(mLava);
        prop.add(than, khe1, khe2);
        this._themCuaSo(wx, wy + 0.88, wz + 0.47, 0.68, 0.52, 0.06, 0, 0xff6a1c);
        this._themQuang(wx, wy + 0.28, wz + 0.5, 8.0, 0xff4c12, 0.88, i, true, 0.32);
        this._themQuang(wx + 0.88, wy + 0.68, wz + 0.58, 3.8, 0xff621c, 0.94, i, false, 0.35);
      } else if (m.loai === 'may') {
        // Ải 10 — ĐƯỜNG MÂY: Thềm đá xanh 2 tầng rộng rãi ôm trọn cả ngôi chùa lẫn 2 chân trụ biển ĐƯỜNG MÂY (0 chồng hình, 0 lơ lửng!)
        veBeThem(gop, M, wx, wy, wz + 0.08, 3.35, 3.05, mongH, 0x6c6880, 0x9490a6, 0, true, 1.55);
        gop.them(M.box, 0xa49fb6, wx, wy + 0.24, wz - 0.18, 0, 0, 0, 2.55, 0.16, 2.25, 0.08);
        gop.them(M.box, 0xf3e4c4, wx, wy + 0.96, wz - 0.18, 0, 0, 0, 1.92, 0.98, 1.62, 0.08);
        gop.maiCong(wx, wy + 1.44, wz - 0.18, 2.98, 2.52, 0.8, 0xd4482c, 0xf2c848, 0, true);
        gop.them(M.box, 0xf2e4c6, wx, wy + 2.12, wz - 0.18, 0, 0, 0, 1.34, 0.66, 1.18, 0.08);
        gop.maiCong(wx, wy + 2.44, wz - 0.18, 2.18, 1.92, 0.7, 0xd4482c, 0xf2c848, 0, true);
        gop.maiCong(wx, wy + 3.06, wz - 0.18, 1.34, 1.22, 0.58, 0xd4482c, 0xf2c848, 0, true);
        gopSon.them(M.ico0, 0xffd64e, wx, wy + 3.74, wz - 0.18, 0, 0, 0, 0.26, 0.44, 0.26, 0.08);
        for (const [cx, cy, cz, r0] of [[-1.42, 0.52, 0.48, 0.44], [1.42, 0.58, 0.32, 0.48], [-1.25, 0.46, -1.05, 0.4]]) {
          const cu = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), mMay);
          cu.position.set(cx, cy, cz);
          prop.add(cu);
        }
        this._themCuaSo(wx, wy + 0.96, wz + 0.64, 0.56, 0.48, 0.06, 0, 0xffe07a);
        this._themQuang(wx, wy + 1.0, wz, 5.0, 0x8cc8ff, 0.68, i, false);
      } else if (m.loai === 'sam') {
        // Ải 11 (TRÙM) — ĐỈNH SẤM: Đàn tế bát giác 2 tầng viền vàng kim + bậc thềm đá đón thẳng đường núi + Đền Thượng uy nghi!
        gop.them(M.cyl8, 0x5c5570, wx, wy + 0.08 - mongH * 0.5, wz + 0.06, 0, Math.PI / 8, 0, 4.35, mongH + 0.22, 4.35, 0.12);
        gop.them(M.cyl8, 0x766e8a, wx, wy + 0.22, wz, 0, Math.PI / 8, 0, 3.92, 0.24, 3.92, 0.1);
        gopSon.them(M.cyl8, 0xf2c849, wx, wy + 0.34, wz, 0, Math.PI / 8, 0, 4.02, 0.08, 4.02, 0.08);
        for (let b = 0; b < 3; b++) {
          gop.them(M.box, 0x847c98, wx, wy + 0.18 - b * 0.1, wz + 1.82 + b * 0.28, 0, 0, 0, 1.75 + b * 0.12, 0.34, 0.32, 0.1);
        }
        for (const sx of [-1.34, 1.34]) {
          gop.them(M.cyl8, 0x5e5772, wx + sx, wy + 1.56, wz - 0.15, 0, 0, 0, 0.4, 2.45, 0.4, 0.12);
          gopSon.them(M.ico0, 0xffd64e, wx + sx, wy + 2.88, wz - 0.15, 0, 0, 0, 0.34, 0.5, 0.34, 0.08);
        }
        gop.them(M.box, 0x4f485e, wx, wy + 1.26, wz - 0.58, 0, 0, 0, 2.58, 1.5, 1.62, 0.12);
        gop.maiCong(wx, wy + 2.02, wz - 0.58, 3.84, 2.68, 1.08, 0x4c3d6c, 0xf5cc4a, 0, true);
        gop.maiCong(wx, wy + 2.94, wz - 0.58, 2.28, 1.72, 0.8, 0x4c3d6c, 0xf5cc4a, 0, true);
        const set = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.46, 0)), this._matClay(0xffe45c, 0.22, 0xffcf22, 1.35, true));
        set.scale.set(0.82, 1.55, 0.82);
        set.position.set(0, 1.64, 0.68);
        const vongS = new THREE.Mesh(
          this._g(new THREE.TorusGeometry(0.9, 0.055, 8, 24)),
          this._m(new THREE.MeshBasicMaterial({ color: 0x7ce2ff, transparent: true, opacity: 0.82 }))
        );
        vongS.position.set(0, 1.64, 0.68);
        this.hoatVat.push({ k: 'sam', obj: set, ring: vongS, y0: 1.64, ph: 0 });
        prop.add(set, vongS);

        const boltCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.55, 7.8, -0.25),
          new THREE.Vector3(0.42, 5.6, 0.22),
          new THREE.Vector3(-0.35, 3.7, -0.1),
          new THREE.Vector3(0.18, 2.18, 0.55),
        ]);
        const boltGeo = this._g(new THREE.TubeGeometry(boltCurve, 12, 0.085, 6, false));
        const boltMat = this._m(new THREE.MeshBasicMaterial({ color: 0xdcf6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
        this.setTia = new THREE.Mesh(boltGeo, boltMat);
        grp.add(this.setTia);

        this._themQuang(wx, wy + 1.68, wz + 0.5, 6.2, 0x7cd8ff, 0.9, i, false, 0.22);
        this._themQuang(wx, wy + 0.38, wz, 7.8, 0x64b8ff, 0.68, i, true, 0.12);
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

      // Cụm mây mù 3D dày đặc 2 tầng ôm trọn toàn bộ công trình ải chưa mở (bồng bềnh kiểu polypizza_cloud)
      const fMat = this._m(new THREE.MeshLambertMaterial({ color: 0xf0f6fc, transparent: true, opacity: 0.97 }));
      const scF = m.loai === 'dinh' ? 1.32 : m.loai === 'sam' ? 1.28 : m.boss ? 1.18 : 1.06;
      const fogPuffs = [
        [0, 2.35, 0, 2.45 * scF, 1.48 * scF, 2.25 * scF],
        [-1.75 * scF, 1.48,  0.75 * scF, 1.92 * scF, 1.26 * scF, 1.80 * scF],
        [ 1.78 * scF, 1.54,  0.65 * scF, 1.95 * scF, 1.28 * scF, 1.82 * scF],
        [ 0.15 * scF, 1.42,  1.65 * scF, 1.88 * scF, 1.22 * scF, 1.76 * scF],
        [-1.45 * scF, 1.52, -1.25 * scF, 1.85 * scF, 1.24 * scF, 1.78 * scF],
        [ 1.42 * scF, 1.48, -1.28 * scF, 1.82 * scF, 1.22 * scF, 1.75 * scF],
        [-0.72 * scF, 2.75, -0.35 * scF, 1.55 * scF, 1.18 * scF, 1.48 * scF],
        [ 0.88 * scF, 2.68,  0.32 * scF, 1.52 * scF, 1.15 * scF, 1.45 * scF],
      ];
      const fogG = this._taoCumMay3D(gFog, fMat, fogPuffs);
      fogG.userData.mat = fMat;
      grp.add(fogG);
      this.suong.push(fogG);

      this.s.add(grp);
      this.moc.push({ i, a: m.a, loai: m.loai, x: m.x, z: m.z, wx, wy, wz, yRing, grp, prop, boss: !!m.boss });
    });
  }

  // Hai địa danh đặc biệt: Cây Đa Cổ Thụ (miếu gốc đa đặt trên bệ đá riêng không đụng rễ phụ!) & Bãi Trốn Tìm
  _dungDacBiet(gop, gopSon, M) {
    const da = DAO_DAC.da, wdx = daoWX(da.x), wdz = daoWZ(da.z);
    const { wy: wdy, mongH: mdH } = caoNenDat(wdx, wdz, 3.8, 3.2);
    this._dangKy(wdx, wdz, 3.2, 'da');
    gop.them(M.cyl16, 0x6e6a64, wdx, wdy - mdH * 0.45, wdz + 0.15, 0, 0, 0, 4.2, mdH, 3.8, 0.1);
    gop.them(M.cyl16, 0x457d3e, wdx, wdy + 0.04, wdz + 0.15, 0, 0, 0, 3.9, 0.12, 3.5, 0.08);
    veCayDa(gop, M, wdx, wdy + 0.08, wdz, 1.88, 11);

    // Miếu gốc đa đặt trên bệ đá riêng phía đông nam, hoàn toàn thoáng khỏi rễ cây & biển tên!
    const mx = wdx + 2.02, mz = wdz + 1.18;
    gop.them(M.box, 0x827c74, mx, wdy + 0.02, mz, 0, -0.35, 0, 1.28, 0.42, 1.18, 0.1);
    gop.them(M.box, 0xcf3c26, mx, wdy + 0.56, mz, 0, -0.35, 0, 0.92, 0.84, 0.8, 0.1);
    gop.maiCong(mx, wdy + 1.0, mz, 1.38, 1.24, 0.56, 0xe8b944, 0x9c3218, -0.35, true);

    const gDa = new THREE.Group();
    gDa.position.set(wdx, wdy, wdz);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.6, lx = Math.cos(a) * 2.05, lz = Math.sin(a) * 2.05;
      const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 8, 7)), this._matClay(0xffb838, 0.3, 0xff9e1c, 1.0));
      dl.position.set(lx, 2.42, lz);
      this.hoatVat.push({ k: 'den', obj: dl, ph: k * 1.5 });
      gDa.add(dl);
      this._themQuang(wdx + lx, wdy + 2.42, wdz + lz, 2.5, 0xffbe42, 0.85, k, false);
    }
    const vMat = this._m(new THREE.MeshBasicMaterial({ color: 0x7effb2, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.daVongDem = new THREE.Mesh(this._g(new THREE.RingGeometry(2.2, 2.75, 32)), vMat);
    this.daVongDem.rotation.x = -Math.PI / 2;
    this.daVongDem.position.y = 0.16;
    gDa.add(this.daVongDem);
    this._themQuang(wdx, wdy + 0.25, wdz, 8.2, 0x7effa8, 0.64, 5, true);

    // Đèn lồng linh thiêng treo dưới tán đa (có nắp vàng tinh tế thay vì quả cầu trơn)
    const denG = new THREE.Group();
    denG.position.set(-0.65, 2.18, 1.48);
    const bauDen = new THREE.Mesh(
      this._g(new THREE.SphereGeometry(0.23, 10, 8)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffe066 }))
    );
    bauDen.scale.set(0.95, 1.15, 0.95);
    const napDen = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.22, 0.14, 8)), this._matClay(0x9c2418));
    napDen.position.y = 0.24;
    denG.add(bauDen, napDen);
    this.daDen = denG;
    gDa.add(denG);

    // Cụm mây mù 3D che kín hoàn toàn cả tán Cây Đa Cổ Thụ khi chưa mở khóa (S.clear < DA_MO)
    const fDaMat = this._m(new THREE.MeshLambertMaterial({ color: 0xf0f6fc, transparent: true, opacity: 0.98 }));
    const fogDa = this._taoCumMay3D(this._gFogPuff, fDaMat, [
      [0, 3.6, 0, 3.8, 2.5, 3.5],
      [0, 6.0, 0, 3.4, 2.2, 3.2],
      [-2.4, 2.4,  1.2, 2.6, 1.8, 2.4],
      [ 2.5, 2.4,  1.1, 2.7, 1.8, 2.5],
      [ 0.2, 2.2,  2.4, 2.5, 1.7, 2.3],
      [-2.1, 2.6, -1.8, 2.5, 1.8, 2.4],
      [ 2.2, 2.6, -1.7, 2.5, 1.8, 2.4],
      [-1.4, 5.2, -0.5, 2.6, 1.9, 2.4],
      [ 1.5, 5.1,  0.5, 2.5, 1.8, 2.3],
      [ 0.0, 4.9,  1.4, 2.4, 1.7, 2.2],
    ]);
    fogDa.userData.mat = fDaMat;
    gDa.add(fogDa);
    this.suongDa = fogDa;

    this.s.add(gDa);
    this.daPos = { x: da.x, z: da.z, wx: wdx, wy: wdy, wz: wdz, grp: gDa };

    const bt = DAO_DAC.bat, wbx = daoWX(bt.x), wbz = daoWZ(bt.z), wby = Math.max(0.24, daoWY(bt.x, bt.z));
    this._dangKy(wbx, wbz, 2.4, 'bat');
    gop.them(M.cyl16, 0xdfc488, wbx, wby + 0.04, wbz + 0.1, 0, 0, 0, 2.25, 0.1, 1.85, 0.08);
    veCayDe(gop, M, wbx - 0.98, daoWY((wbx - 0.98) / DAO_W, (wbz - 0.68) / DAO_W), wbz - 0.68, 0.95, 17);
    veBuiCay(gop, M, wbx - 1.06, daoWY((wbx - 1.06) / DAO_W, (wbz + 0.66) / DAO_W), wbz + 0.66, 1.05, 0x266e30, 0x3f963d, 0xffe45c);
    veBuiCay(gop, M, wbx + 0.86, daoWY((wbx + 0.86) / DAO_W, (wbz + 0.64) / DAO_W), wbz + 0.64, 0.95, 0x2f7d38, 0x4ca844, 0xff82a8);
    veChumNuoc(gop, M, wbx + 0.58, wby + 0.04, wbz + 0.12, 1.1);
    veDunRom(gop, M, wbx + 0.98, daoWY((wbx + 0.98) / DAO_W, (wbz - 0.56) / DAO_W), wbz - 0.56, 0.84);

    const gBat = new THREE.Group();
    gBat.position.set(wbx, wby, wbz);
    const non = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.56, 0.38, 14)), this._matClay(0xf4dc92));
    non.position.set(-0.1, 0.65, 0.42); non.rotation.z = -0.18; non.castShadow = true;
    gBat.add(non);
    this._themQuang(wbx, wby + 0.35, wbz + 0.1, 4.0, 0xc8ff7a, 0.56, 9, true);
    this.s.add(gBat);
    this.batPos = { x: bt.x, z: bt.z, wx: wbx, wy: wby, wz: wbz, grp: gBat, non };
  }

  // Núi đá vôi ngoài khơi (vành bọt sóng tròn mịn riêng) & 3 thuyền buồm nâu trên vùng biển sâu
  _dungBoBien(gop, M) {
    const botMat = this._m(new THREE.MeshBasicMaterial({
      map: this.hatTex, color: 0xf6fdfe, transparent: true, opacity: 0.44, depthWrite: false,
    }));
    this.botMat = botMat;

    const KARSTS = [
      [12.6, 4.4, 2.3, 4.6, 0], [12.0, -2.8, 2.0, 4.0, 0], [8.8, 8.8, 2.2, 3.6, 0],
      [-12.8, 1.6, 2.1, 3.5, 0], [-10.8, -6.6, 2.5, 5.0, 1], [8.2, -9.0, 2.7, 5.4, 1],
      [-3.8, 9.4, 1.8, 3.0, 0], [13.8, 0.8, 1.9, 3.8, 0],
    ];
    const gVongBot = this._g(new THREE.RingGeometry(0.72, 1.18, 24));
    gVongBot.rotateX(-Math.PI / 2);
    for (const [kx, kz, kw, kh, bac] of KARSTS) {
      if (daoCao(kx, kz) > -0.25) continue;
      const wx = daoWX(kx), wz = daoWZ(kz);
      gop.them(M.cone6, bac ? 0x575268 : 0x4f8078, wx, kh * 0.42 - 0.25, wz, 0, kx, 0, kw * 2.2, kh, kw * 1.9, 0.14);
      if (!bac) gop.them(M.ico0, 0x3e8c40, wx, kh * 0.78, wz, 0, kz, 0, kw * 1.25, kh * 0.34, kw * 1.2, 0.14);
      const foam = new THREE.Mesh(gVongBot, botMat);
      foam.position.set(wx, -0.09, wz);
      foam.scale.set(kw * 1.22, 1, kw * 1.1);
      this.s.add(foam);
      this.songBo.push({ mesh: foam, mat: botMat, base: kw * 1.18, ph: kx, loai: 'karst' });
    }

    // Hòn Hải Đăng ngoài khơi phía đông nam (tách biệt hoàn toàn khỏi Cầu Gió, làng quê & vòng hải trình thuyền buồm!)
    {
      const hx = 8.9, hz = 6.8, hwx = daoWX(hx), hwz = daoWZ(hz);
      // Bãi đá ngầm & khối đá vôi vươn khỏi mặt biển tạo bệ đứng vững chãi cho Ngọn Hải Đăng
      gop.them(M.cyl8, 0x526b68, hwx, 0.42, hwz, 0, 0.3, 0, 4.1, 1.55, 3.8, 0.14);
      gop.them(M.rock, 0x4b6360, hwx - 1.25, 0.32, hwz + 0.78, 0.1, 0.9, 0.08, 1.95, 1.25, 1.65, 0.16);
      gop.them(M.rock, 0x5a736e, hwx + 1.32, 0.28, hwz - 0.65, -0.08, 2.1, -0.1, 1.85, 1.18, 1.55, 0.16);
      gop.them(M.rock, 0x485e5c, hwx + 0.42, 0.24, hwz + 1.28, 0.12, 1.4, 0.05, 1.55, 1.05, 1.35, 0.15);
      // Bệ đá xanh phẳng trên đỉnh hòn đảo nhỏ đỡ chân Hải Đăng
      gop.them(M.cyl10, 0x7c7a74, hwx, 1.32, hwz, 0, 0, 0, 2.65, 0.48, 2.65, 0.08);
      gop.them(M.cyl10, 0x9b978e, hwx, 1.58, hwz, 0, 0, 0, 2.38, 0.14, 2.38, 0.06);
      const foamH = new THREE.Mesh(gVongBot, botMat);
      foamH.position.set(hwx, -0.09, hwz);
      foamH.scale.set(2.95, 1, 2.75);
      this.s.add(foamH);
      this.songBo.push({ mesh: foamH, mat: botMat, base: 2.85, ph: 4.2, loai: 'karst' });
      this._haiDangPos = { lx: hx, lz: hz, wx: hwx, wy: 1.65, wz: hwz };
    }

    const mThanT = this._matClay(0x704224), mBuom = this._matClay(0xd44c28, 0.76), mCot = this._matClay(0x4c2e1b);
    const THUYEN_CAND = [
      { cxL: 12.1, czL: 5.9,  rxL: 1.12, rzL: 0.98, spd: 0.22,  ph: 0.3, sc: 1.45 },
      { cxL: 2.8,  czL: 9.2,  rxL: 1.85, rzL: 0.9,  spd: -0.18, ph: 2.6, sc: 1.35 },
      { cxL: -12.4,czL: 7.2,  rxL: 1.2,  rzL: 0.95, spd: 0.19,  ph: 4.5, sc: 1.32 },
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
      const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.036, 0.046, 1.28, 6)), mCot);
      cot.position.set(0.04, 0.72, 0);
      const buom = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.07, 0.88, 0.64)), mBuom);
      buom.position.set(0.12, 0.8, 0); buom.rotation.y = 0.28; buom.castShadow = true;
      const den = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.11, 8, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffd966 })));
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

  // Khu dân cư có sân nhà & lối rẽ riêng, dãy núi đá, cây cổ thụ, tre, dừa & thảm cỏ hoa rực rỡ không chồng lấn
  _dungLangVaThucVat(gop, M) {
    const onWin = (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry);

    // 1) Khu dân cư nhà tranh / nhà ngói quy hoạch thoáng đãng, mỗi ngôi nhà có nền sân đất nện & lối nhỏ nối ra đường làng!
    const NHA = [
      [-8.05, 2.55,  0.36, 'tranh', 1.22],
      [-5.85, 5.45, -0.14, 'tranh', 1.16],
      [-3.55, 0.42,  0.22, 'ngoi',  1.22],
      [-4.25, 2.05,  0.45, 'tranh', 1.16],
      [2.75,  4.85, -0.28, 'ngoi',  1.22],
      [4.55,  1.05,  0.24, 'ngoi',  1.22],
      [6.65,  2.25, -0.44, 'ngoi',  1.20],
      [1.72,  0.52, -0.2,  'tranh', 1.16],
    ];
    for (const [nx, nz, ry, kieu, sc] of NHA) {
      const wx = daoWX(nx), wz = daoWZ(nz);
      if (!this._trongCho(wx, wz, 1.38 * sc, { pad: 0.35, padDuong: 0.92, minH: 0.28, tranhMatTien: true })) continue;
      const wy = veNhaDan(gop, M, wx, wz, ry, kieu, sc, onWin);
      this._dangKy(wx, wz, 1.52 * sc, 'nha');

      // Đăng ký nền sân trước hiên nhà + tìm điểm đường làng gần nhất (nếu < 4.5m) để vẽ lối mòn nhỏ nối hiên nhà ra đường!
      const ca = Math.cos(ry), sa = Math.sin(ry);
      const yx = wx + sa * 0.62 * sc, yz = wz + ca * 0.62 * sc;
      let nearD = 4.6, nearPt = null;
      for (let i = 0; i < this._duongPts.length; i += 2) {
        const dp = this._duongPts[i], d0 = Math.hypot(dp[0] - yx, dp[1] - yz);
        if (d0 < nearD) { nearD = d0; nearPt = dp; }
      }
      this._sanNha.push({
        wx: wx + sa * 0.34 * sc,
        wz: wz + ca * 0.34 * sc,
        rx: 1.55 * sc,
        rz: 1.42 * sc,
        rotY: ry,
        tron: false,
        loi: nearPt ? [yx, yz, nearPt[0], nearPt[1]] : null,
      });

      const cx = wx + (ca * 1.12 + sa * 0.42) * sc, cz = wz + (-sa * 1.12 + ca * 0.42) * sc;
      if (this._trongCho(cx, cz, 0.36, { boQua: ['nha'], minH: 0.26 })) {
        veChumNuoc(gop, M, cx, Math.max(wy - 0.04, daoWY(cx / DAO_W, cz / DAO_W)), cz, 0.86);
      }
      this._themQuang(wx, wy + 0.24, wz, 3.6, 0xffb83c, 0.45, nx, true);
    }

    // 2) Dãy núi đá nhiều tầng ôm cánh cung phía bắc (chừa trọn các bình nguyên phẳng đỉnh núi cho Chùa Nhiều Tầng, Miếu Hoàng Kim & Tháp Đá 3D!)
    const DA_NUI = [
      [-4.9, -1.5, 1.15, 0], [-2.8, -1.5, 1.08, 0], [-1.35,-1.65,1.08, 0], [1.4, -1.4, 1.02, 0], [3.4, -1.6, 1.08, 0], [6.4, -1.8, 1.22, 0],
      [-1.5, -7.7, 2.25, 1], [-8.0, -3.5, 1.55, 1],
      [3.7, -4.9, 1.48, 1], [-0.2, -5.9, 1.42, 1], [3.2, -6.1, 1.6, 1], [-0.8, -6.7, 1.68, 1],
    ];
    DA_NUI.forEach(([x, z, sc, cao], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.45 * sc, { pad: 0.25, padDuong: 0.92, minH: 0.25 })) return;
      const wy = daoWY(x, z);
      veNuiDa(gop, M, wx, wy - 0.18, wz, sc, idx + 3, !!cao);
      this._dangKy(wx, wz, 1.55 * sc, 'nui');
    });

    // 3) Cây Đa & Cây Đề cổ thụ làm phông nền xanh mát
    const CAY_DA_PHU = [
      [-9.3, 2.8, 0.94, 1], [-4.5, 0.4, 0.88, 2], [4.4, 0.1, 0.88, 3], [7.7, 4.9, 0.86, 4], [-7.9, -1.6, 0.92, 5],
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

    // 4) Bụi Tre Làng xanh mướt
    const TRE = [
      [-9.5, 4.1, 1.02], [-8.8, 5.5, 0.95], [-7.5, 0.5, 1.04], [-6.6, 5.8, 0.95], [-4.7, -0.5, 1.0],
      [-2.7, 5.6, 0.94], [-1.2, 2.5, 0.92], [-3.5, -0.9, 0.96], [-7.4, 5.3, 1.0], [-8.9, 1.8, 0.94],
      [-5.1, -0.8, 1.0], [0.9, 1.4, 0.94], [2.1, 3.2, 0.92], [3.4, 5.6, 0.95], [8.1, 4.2, 0.94],
      [-7.4, -3.2, 0.92], [-4.5, -3.0, 0.88],
    ];
    TRE.forEach(([x, z, sc], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 1.0 * sc, { pad: 0.4, padDuong: 1.0, minH: 0.26, tranhMatTien: true })) return;
      veBuiTre(gop, M, wx, daoWY(x, z), wz, sc, idx + 11);
      this._dangKy(wx, wz, 1.08 * sc, 'cay');
    });

    // 5) Dừa biển đón gió nồm (tránh hẳn lối lên Cổng Núi Torii!)
    const DUA = [
      [2.1, 5.4], [3.5, 5.4], [7.8, 4.6], [8.4, 2.2], [9.4, 0.9], [8.8, -0.5],
      [6.9, 1.2], [4.1, 0.2], [2.4, 0.0], [0.9, 2.2], [9.3, -0.1], [4.4, 5.5], [2.9, 5.3],
    ];
    DUA.forEach(([x, z], idx) => {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 0.88, { pad: 0.4, padDuong: 0.95, minH: 0.22, tranhMatTien: true })) return;
      veCayDua(gop, M, wx, daoWY(x, z), wz, 0.94 + (idx % 3) * 0.08, (x > 4.5 ? 0.4 : -2.6) + idx * 0.3);
      this._dangKy(wx, wz, 0.95, 'cay');
    });

    // 6) Cây than cháy quanh miệng núi lửa Rừng Than
    for (const [x, z] of [[0.4, -3.9], [3.2, -3.2], [1.0, -2.5], [2.7, -4.5], [0.6, -4.7]]) {
      const wx = daoWX(x), wz = daoWZ(z);
      if (!this._trongCho(wx, wz, 0.6, { pad: 0.3, padDuong: 0.9, minH: 0.3 })) continue;
      const wy = daoWY(x, z);
      gop.doan(wx, wy - 0.15, wz, wx + Math.sin(x * 3) * 0.32, wy + 1.4, wz, 0.15, 0.06, 0x2e262c, 6);
      this._dangKy(wx, wz, 0.6, 'cay');
    }

    // 7) Thảm cỏ non & bụi hoa rực rỡ
    let sd = 202609;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    const HOA = [0xffe048, 0xff729a, 0xfff8dc, 0xff9836];
    let nCo = 0, nBui = 0;
    for (let tr = 0; tr < 900 && (nCo < 185 || nBui < 44); tr++) {
      const x = -9.8 + R() * 19.6, z = -6.2 + R() * 12.6;
      const h = daoCao(x, z);
      if (h < 0.28 || h > 2.4) continue;
      if (z < -1.5 && Math.hypot(x - 1.8, z + 3.5) < 2.35) continue;
      if (Math.hypot(x - 5.9, z - 4.4) < 2.85) continue;
      const wx = daoWX(x), wz = daoWZ(z);
      const isBac = z < -1.2;
      if (nBui < 44 && R() < 0.22) {
        if (!this._trongCho(wx, wz, 0.85, { pad: 0.45, padDuong: 1.15, minH: 0.28, tranhMatTien: true })) continue;
        const c1 = isBac ? 0x355e3d : x < 0 ? 0x287633 : 0x378a3a;
        const c2 = isBac ? 0x4d7c4e : x < 0 ? 0x44a241 : 0x58b246;
        veBuiCay(gop, M, wx, h * DAO_H, wz, 0.72 + R() * 0.48, c1, c2, (!isBac && R() < 0.42) ? HOA[(R() * HOA.length) | 0] : 0);
        this._dangKy(wx, wz, 0.85, 'bui');
        nBui++;
      } else if (nCo < 185) {
        if (!this._trongCho(wx, wz, 0.42, { pad: 0.35, padDuong: 0.95, minH: 0.28 })) continue;
        const cCo = isBac ? 0x4e7e48 : x < 0 ? (R() < 0.5 ? 0x4cb845 : 0x66cc50) : (R() < 0.5 ? 0x6cc248 : 0x86d054);
        veKhomCo(gop, M, wx, h * DAO_H, wz, 0.82 + R() * 0.55, cCo, (!isBac && R() < 0.28) ? HOA[(R() * HOA.length) | 0] : 0);
        nCo++;
      }
    }
  }

  // Xây dựng các bậc thang 3D thực thụ dọc mọi đoạn đường có độ dốc (đường lên Ruộng Cạn, Cổng Gạch, Sân Đình, Gò Cây Đa & đặc biệt dãy bậc đá leo vách núi Vách Dê -> Rừng Than -> Đường Mây -> ĐỈNH SẤM!)
  _dungBacThangDuong(gop, gopSon, M) {
    this._bacThangPts = [];
    const cauSongX = daoWX(daoSuoiX(3.1)), cauSongZ = daoWZ(3.1);
    const cauGioX = daoWX(8.1), cauGioZ = daoWZ(0.4);
    let stepIdx = 0;

    for (const tuyen of this._tuyenDuong) {
      const pts = tuyen.pts;
      if (!pts || pts.length < 2) continue;
      // Lấy mẫu đều theo chiều dài cung (mỗi bậc cách nhau ~0.46 đơn vị thế giới)
      let carry = 0;
      const spacing = 0.46;
      for (let i = 0; i < pts.length - 1; i++) {
        const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
        const segLen = Math.hypot(bx - ax, bz - az);
        if (segLen < 0.01) continue;
        const tx = (bx - ax) / segLen, tz = (bz - az) / segLen;
        const rotY = Math.atan2(tx, tz);
        const nx = -tz, nz = tx;

        let d = carry;
        while (d < segLen) {
          const u = d / segLen;
          const wx = ax + (bx - ax) * u, wz = az + (bz - az) * u;
          const lx = wx / DAO_W, lz = wz / DAO_W;
          d += spacing;

          // Bỏ qua mặt nước, cầu Sông Làng và Cầu Gió
          if (daoNuocInfo(lx, lz).nuoc) continue;
          if (Math.hypot(wx - cauSongX, wz - cauSongZ) < 2.2) continue;
          if (Math.hypot(wx - cauGioX, wz - cauGioZ) < 2.8) continue;

          const y0 = daoWY((wx - tx * 0.24) / DAO_W, (wz - tz * 0.24) / DAO_W);
          const y1 = daoWY((wx + tx * 0.24) / DAO_W, (wz + tz * 0.24) / DAO_W);
          const dh = y1 - y0;
          const slope = Math.abs(dh) / 0.48;
          if (slope < 0.13) continue; // Đoạn bằng phẳng giữ nguyên đường mềm, đoạn có dốc dựng bậc thang 3D!

          const wy = Math.max(y0, y1) + 0.04;
          const isNui = lz < -1.05 || wy > 4.2;
          const isDa = Math.hypot(lx + 6.5, lz + 2.1) < 3.6;
          const wStep = isNui ? 1.32 : 1.18;
          const dStep = 0.56;
          const riserH = Math.max(0.38, Math.abs(dh) * 1.48 + 0.36);

          const colMain = isNui
            ? (stepIdx % 2 === 0 ? 0x8e8ba2 : 0x7c7890)
            : isDa
              ? (stepIdx % 2 === 0 ? 0x8c877c : 0x79756b)
              : (stepIdx % 2 === 0 ? 0xcf9b60 : 0xb8824a);
          const colCurb = isNui ? 0x5c5770 : isDa ? 0x625f58 : 0x8f5d32;

          // Bậc đá/đất nung cắm sâu chắc vào sườn vách (0 hở chân kể cả trên vách dốc 69 độ!)
          gop.them(M.box, colMain, wx, wy - riserH * 0.5, wz, 0, rotY, 0, wStep, riserH, dStep, 0.1);
          // Viền mép bậc sáng nổi bật giúp đọc rõ từng nấc thang từ xa
          gop.them(M.box, isNui ? 0xaca9be : 0xe4bb7e, wx, wy + 0.02, wz, 0, rotY, 0, wStep + 0.04, 0.05, dStep + 0.04, 0.06);

          // Thành bậc đá / lan can thấp ôm hai bên bậc thang khi dốc lớn (slope > 0.34)
          if (slope > 0.32) {
            const curbH = isNui ? 0.36 : 0.24;
            for (const sgn of [-1, 1]) {
              const cx = wx + nx * sgn * (wStep * 0.5 + 0.11);
              const cz = wz + nz * sgn * (wStep * 0.5 + 0.11);
              gop.them(M.box, colCurb, cx, wy + curbH * 0.5 - 0.18, cz, 0, rotY, 0, 0.20, riserH * 0.65 + curbH, dStep + 0.06, 0.12);
              // Trụ đá nhỏ đỉnh vàng cách đều dọc cầu thang núi cao
              if (isNui && stepIdx % 5 === 0) {
                gop.them(M.box, 0x6a6480, cx, wy + 0.42, cz, 0, rotY, 0, 0.28, 0.68, 0.28, 0.1);
                gopSon.them(M.ico0, 0xf2c646, cx, wy + 0.84, cz, 0, 0, 0, 0.20, 0.20, 0.20, 0.06);
              }
            }
          }

          this._bacThangPts.push([wx, wz, wy]);
          stepIdx++;
        }
        carry = d - segLen;
      }
    }
  }

  // Trang trí Tết 3D đặc trưng cho từng vùng trên bản đồ đảo sống (luôn bật 1 kiểu đồng nhất, khác biệt rõ theo vùng và ngày/đêm!)
  _dungTet(M) {
    const gops = [new GopDat(), new GopDat(), new GopDat()];
    const gopsSon = [new GopDat(), new GopDat(), new GopDat()];
    const grpV = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
    this.tetVung = grpV;

    const gLan = this._g(new THREE.SphereGeometry(0.18, 10, 8));
    const gCap = this._g(new THREE.CylinderGeometry(0.12, 0.14, 0.08, 8));
    const gTass = this._g(new THREE.CylinderGeometry(0.025, 0.04, 0.22, 6));
    const gFlag = this._g(new THREE.BoxGeometry(0.54, 0.28, 0.04));
    const gPhuon = this._g(new THREE.BoxGeometry(0.24, 1.05, 0.04));
    const mVang = this._matClay(0xf5c842, 0.35);
    const mDo = this._matClay(0xd92b24, 0.55);
    const mVangCo = this._matClay(0xffc938, 0.45);

    const mkDenMat = (col, em) => {
      const mat = this._m(new THREE.MeshStandardMaterial({
        color: col, emissive: em, emissiveIntensity: 0.12, roughness: 0.38, metalness: 0.06,
      }));
      this.tetDenMat.push({ mat, dayI: 0.12, nightI: 1.75 });
      return mat;
    };
    const mDenDo = mkDenMat(0xe83224, 0xff5a1f);
    const mDenVang = mkDenMat(0xffc942, 0xffa61c);
    const mDenAndon = mkDenMat(0xffe6a8, 0xffb236);

    // Tạo cây hoa Tết 3D (Hoa Đào hồng / Hoa Mai vàng / Đào Rừng tuyết) — tự tìm điểm thoáng gần nhất trong bán kính nhỏ & đăng ký dấu chân để 0 chồng lấn!
    const NUDGE = [[0,0],[0.36,0],[-0.36,0],[0,0.36],[0,-0.36],[0.38,0.38],[-0.38,0.38],[0.38,-0.38],[-0.38,-0.38],[0.68,0],[-0.68,0],[0,0.68],[0,-0.68]];
    const timChoThoang = (lx0, lz0, rW, opts) => {
      for (const [dx, dz] of NUDGE) {
        const lx = lx0 + dx, lz = lz0 + dz;
        const wx = daoWX(lx), wz = daoWZ(lz);
        if (this._trongCho(wx, wz, rW, opts)) return [lx, lz, wx, wz];
      }
      return null;
    };

    const veCayHoa = (v, lx0, lz0, sc, c1, c2, c3) => {
      const rW = 0.78 * sc;
      const hit = timChoThoang(lx0, lz0, rW, { pad: 0.28, padDuong: 0.88, padBac: 1.05, maxDoc: 0.95, minH: 0.24 });
      if (!hit) return;
      const [lx, lz, wx, wz] = hit;
      this._dangKy(wx, wz, rW, 'tet');
      const wy = daoWY(lx, lz);
      const g = gops[v];
      g.doan(wx, wy - 0.18 * sc, wz, wx + 0.14 * sc, wy + 0.88 * sc, wz - 0.06 * sc, 0.20 * sc, 0.12 * sc, 0x4e2d1d, 7);
      g.doan(wx + 0.14 * sc, wy + 0.88 * sc, wz - 0.06 * sc, wx - 0.16 * sc, wy + 1.56 * sc, wz + 0.12 * sc, 0.12 * sc, 0.06 * sc, 0x4e2d1d, 6);
      g.doan(wx + 0.12 * sc, wy + 0.92 * sc, wz - 0.04 * sc, wx + 0.56 * sc, wy + 1.48 * sc, wz - 0.24 * sc, 0.10 * sc, 0.05 * sc, 0x5c3724, 6);
      g.doan(wx + 0.04 * sc, wy + 1.05 * sc, wz + 0.04 * sc, wx - 0.48 * sc, wy + 1.42 * sc, wz - 0.26 * sc, 0.09 * sc, 0.04 * sc, 0x5c3724, 6);
      const blobs = [
        [0.0, 1.88, 0.02, 1.12, 0.72, 1.06, c1],
        [-0.56, 1.56, 0.22, 0.86, 0.62, 0.82, c2],
        [ 0.62, 1.62, -0.18, 0.88, 0.64, 0.84, c1],
        [-0.42, 1.52, -0.42, 0.78, 0.56, 0.76, c3],
        [ 0.28, 1.68,  0.46, 0.76, 0.54, 0.74, c2],
        [ 0.06, 2.24, -0.04, 0.72, 0.52, 0.70, c3],
      ];
      for (const [dx, dy, dz, sx, sy, sz, hex] of blobs) {
        g.them(M.ico1, hex, wx + dx * sc, wy + dy * sc, wz + dz * sc, 0, dx * 3, 0, sx * sc, sy * sc, sz * sc, 0.12);
      }
      g.them(M.cyl8, 0xb83024, wx, wy + 0.12 * sc, wz, 0, 0, 0, 0.54 * sc, 0.32 * sc, 0.54 * sc, 0.08);
      gopsSon[v].them(M.cyl8, 0xf2c846, wx, wy + 0.28 * sc, wz, 0, 0, 0, 0.58 * sc, 0.06 * sc, 0.58 * sc, 0.06);
    };

    // Tạo lồng đèn treo 3D có chóp vàng & tua rua đung đưa
    const themDenTreo = (v, wx, wy, wz, sc = 1.0, vang = false, ph = 0) => {
      const dg = new THREE.Group();
      dg.position.set(wx, wy, wz);
      const bau = new THREE.Mesh(gLan, vang ? mDenVang : mDenDo);
      bau.scale.set(0.92 * sc, 1.18 * sc, 0.92 * sc);
      const c1 = new THREE.Mesh(gCap, mVang); c1.position.y = 0.20 * sc; c1.scale.setScalar(sc);
      const c2 = new THREE.Mesh(gCap, mVang); c2.position.y = -0.20 * sc; c2.scale.setScalar(sc);
      const tua = new THREE.Mesh(gTass, mVang); tua.position.y = -0.34 * sc; tua.scale.setScalar(sc);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: vang ? 0xffcc42 : 0xff6b2e, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(2.2 * sc, 2.2 * sc, 1);
      dg.add(bau, c1, c2, tua, hal);
      grpV[v].add(dg);
      this.tetHoat.push({ k: 'den', obj: dg, hal, halMat, ph, v });
    };

    // Tạo dây đèn lồng vắt cong 2 đầu trụ (đăng ký chân 2 trụ vào vatDat để 0 vật thể nào chạm cột!)
    const veCongDen = (v, wx, wy, wz, w, h, rotY = 0, soDen = 5, dangKyTru = true) => {
      const g = gops[v], gs = gopsSon[v];
      const ca = Math.cos(rotY), sa = Math.sin(rotY);
      const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];
      for (const sgn of [-1, 1]) {
        const [px, py, pz] = toW(sgn * w * 0.5, 0, 0);
        g.doan(px, py - 0.35, pz, px, py + h, pz, 0.12, 0.09, 0x9e221b, 8);
        gs.them(M.ico0, 0xffd24a, px, py + h + 0.14, pz, 0, 0, 0, 0.24, 0.24, 0.24, 0.08);
        if (dangKyTru) this._dangKy(px, pz, 0.48, 'tet', true);
      }
      const [a1, a2, a3] = toW(-w * 0.5, h - 0.12, 0);
      const [b1, b2, b3] = toW(w * 0.5, h - 0.12, 0);
      gs.doan(a1, a2, a3, b1, b2, b3, 0.055, 0.055, 0xf2c242, 6);
      for (let k = 0; k < soDen; k++) {
        const u = (k + 0.5) / soDen - 0.5;
        const sag = (1 - 4 * u * u) * 0.28;
        const [dx, dy, dz] = toW(u * w * 0.88, h - 0.34 - sag, 0);
        themDenTreo(v, dx, dy, dz, 0.86, k % 2 === 1, k * 1.1 + wx);
      }
    };

    // Tạo Cây Nêu ngày Tết 3D — tìm vị trí thoáng & đăng ký dấu chân!
    const veCayNeu = (v, lx0, lz0) => {
      const hit = timChoThoang(lx0, lz0, 0.52, { pad: 0.28, padDuong: 0.88, padBac: 1.05, maxDoc: 0.95, minH: 0.24 });
      if (!hit) return;
      const [lx, lz, wx, wz] = hit;
      this._dangKy(wx, wz, 0.52, 'tet');
      const wy = daoWY(lx, lz);
      const g = gops[v], gs = gopsSon[v];
      g.doan(wx, wy - 0.2, wz, wx + 0.08, wy + 4.45, wz, 0.11, 0.045, 0x589a3c, 7);
      gs.them(M.cyl10, 0xf5cc46, wx + 0.08, wy + 4.35, wz, 0, 0, 0, 0.72, 0.06, 0.72, 0.06);
      g.them(M.ico0, 0x3b8c36, wx + 0.08, wy + 4.68, wz, 0, 0, 0, 0.62, 0.44, 0.62, 0.1);
      const phuon = new THREE.Mesh(gPhuon, mDo);
      phuon.position.set(wx + 0.24, wy + 3.62, wz);
      const vienV = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.28, 0.10, 0.05)), mVang);
      vienV.position.y = -0.52;
      phuon.add(vienV);
      grpV[v].add(phuon);
      this.tetHoat.push({ k: 'co', obj: phuon, ph: lx * 1.7, v });
      themDenTreo(v, wx - 0.28, wy + 3.85, wz, 0.92, false, lx);
    };

    // Tạo Cờ Phướn Đền Thượng 3D phấp phới trên gió núi — tìm vị trí thoáng & đăng ký dấu chân!
    const veCoPhuon = (v, lx0, lz0, vang = false) => {
      const hit = timChoThoang(lx0, lz0, 0.42, { pad: 0.26, padDuong: 0.85, padBac: 1.0, maxDoc: 1.05, minH: 0.24 });
      if (!hit) return;
      const [lx, lz, wx, wz] = hit;
      this._dangKy(wx, wz, 0.42, 'tet');
      const wy = daoWY(lx, lz);
      gops[v].doan(wx, wy - 0.18, wz, wx, wy + 2.85, wz, 0.07, 0.04, 0x6b2814, 6);
      gopsSon[v].them(M.ico0, 0xffd446, wx, wy + 2.94, wz, 0, 0, 0, 0.16, 0.24, 0.16, 0.06);
      const co = new THREE.Mesh(gFlag, vang ? mVangCo : mDo);
      co.position.set(wx + 0.30, wy + 2.48, wz);
      grpV[v].add(co);
      this.tetHoat.push({ k: 'co', obj: co, ph: lx + lz * 1.5, v });
    };

    // ===== VÙNG 0 — BÃI SƯƠNG (Tết Quê Hoa Đào, Cây Nêu & Dây Đèn Lồng Cầu Sông Làng — 0 cổng chồng trước Cổng Gạch!) =====
    for (const [lx, lz, sc] of [
      [-6.4, 5.2, 1.00], [-5.1, 3.6, 0.96], [-2.05, 4.35, 1.02], [-3.85, 1.65, 0.95],
      [-7.8, 1.8, 0.96], [-4.85, -1.55, 0.98], [-8.65, 2.85, 0.96],
    ]) veCayHoa(0, lx, lz, sc, 0xff7aa8, 0xffa8c6, 0xffd4e4);
    veCayNeu(0, -5.05, 4.55);
    veCayNeu(0, -8.15, -1.65);
    // Dây đèn lồng vắt ngang duyên dáng trên Cầu Sông Làng (không chắn Cổng Gạch!)
    const czC = 3.1, cxC = daoSuoiX(czC);
    veCongDen(0, daoWX(cxC), Math.max(0.32, daoWY(cxC, czC)) + 0.48, daoWZ(czC), 3.3, 2.15, 0, 4, false);

    // ===== VÙNG 1 — VỊNH NỒM (Tết Hội Làng Hoa Mai Vàng & Cổng Đèn Lồng Quảng Trường Sân Đình — 0 cổng chồng lên Cầu Gió!) =====
    for (const [lx, lz, sc] of [
      [2.65, 4.55, 1.00], [3.55, 3.95, 1.00], [7.85, 3.75, 1.00], [6.65, 2.85, 0.96],
      [4.75, 2.05, 0.98], [1.95, 2.15, 0.94], [4.55, -0.25, 0.96],
    ]) veCayHoa(1, lx, lz, sc, 0xffcf1f, 0xffe454, 0xfff29c);
    // Cổng vòm đèn lồng mở thoáng mép nam sân gạch Sân Đình (tách hẳn 2 gian Chợ Quê & đống lửa)
    veCongDen(1, daoWX(5.9), daoWY(5.9, 5.26), daoWZ(5.26), 3.65, 2.78, 0, 5, true);

    // ===== VÙNG 2 — ĐỈNH SẤM KHAN (Đào Rừng Tuyết, Cờ Phướn Đền Thượng & Đỉnh Đồng Giao Thừa — đèn trụ dùng 100% asset 3D thật, 0 chồng đôi!) =====
    for (const [lx, lz, sc] of [
      [3.85, -3.55, 0.95], [6.45, -2.55, 0.92], [-1.25, -4.85, 0.96], [-3.65, -4.75, 0.94],
      [0.35, -5.65, 0.92], [2.75, -5.75, 0.92],
    ]) veCayHoa(2, lx, lz, sc, 0xffc6d8, 0xffe6ee, 0xfff8e2);
    for (const [lx, lz, vg] of [
      [4.05, -2.75, false], [5.95, -2.75, true], [-1.45, -5.25, true], [-3.55, -5.05, false],
      [0.25, -6.45, false], [2.65, -6.45, true],
    ]) veCoPhuon(2, lx, lz, vg);
    // Đỉnh Đồng Giao Thừa đặt gọn ngay chính giữa bậc thềm đàn tế Đỉnh Sấm (tách rõ khỏi bậc thang núi!)
    {
      const sx = daoWX(1.4), sz = daoWZ(-5.32), sy = daoWY(1.4, -5.32);
      gopsSon[2].them(M.cyl10, 0xe8b434, sx, sy + 0.52, sz, 0, 0, 0, 0.78, 0.56, 0.78, 0.1);
      gopsSon[2].them(M.cyl10, 0xffd858, sx, sy + 0.80, sz, 0, 0, 0, 0.88, 0.10, 0.88, 0.08);
      const emMat = this._m(new THREE.MeshBasicMaterial({ color: 0xffb832 }));
      const em = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.28, 0.60, 6)), emMat);
      em.position.set(sx, sy + 1.08, sz);
      grpV[2].add(em);
      this.tetHoat.push({ k: 'lua', obj: em, ph: 1.4, v: 2 });
    }

    // Xuất 3 lưới tĩnh siêu nhẹ theo từng vùng (vùng chưa mở khóa tự động ẩn gọn trong mây!)
    const matTetClay = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.78, metalness: 0.04, bumpMap: this.clayTex, bumpScale: 0.025,
    }));
    const matTetSon = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.28, metalness: 0.24, bumpMap: this.clayTex, bumpScale: 0.014,
    }));
    for (let v = 0; v < 3; v++) {
      if (gops[v].P.length > 0) {
        const m1 = new THREE.Mesh(this._g(gops[v].xuat()), matTetClay);
        m1.castShadow = true; m1.receiveShadow = true;
        grpV[v].add(m1);
      }
      if (gopsSon[v].P.length > 0) {
        const m2 = new THREE.Mesh(this._g(gopsSon[v].xuat()), matTetSon);
        m2.castShadow = true; m2.receiveShadow = true;
        grpV[v].add(m2);
      }
      this.s.add(grpV[v]);
    }
  }

  // Gắn trực tiếp toàn bộ bộ asset 3D thu thập thật từ tai-nguyen/3d/mau/ (đã nén vào dc.js) lên 3 miền hòn đảo — KIỂM SOÁT 0 CHỒNG LẤN & CHUẨN LOGIC ĐỊA LÝ!
  nangCapDaoAsset3D() {
    if (!this.mo_ || this.tetHero || typeof LUOI === 'undefined' || typeof vatDat !== 'function') return;
    if (!LUOI.dc_chuamay && !LUOI.dc_daurong && !LUOI.dc_cakoi && !LUOI.dc_banhchung) return;
    this.tetHero = [];
    this.asset3D = [];

    // Bộ đặt chuẩn cho mọi vật thể trên đất liền: tự tìm ô thoáng sát nhất trong bán kính nhỏ nếu vướng nhẹ, LUÔN đảm bảo 0 chồng lấn nước/dốc/đường/bậc thang/vật thể!
    const NUDGE3D = [[0,0],[0.32,0],[-0.32,0],[0,0.32],[0,-0.32],[0.35,0.35],[-0.35,0.35],[0.35,-0.35],[-0.35,-0.35],[0.62,0],[-0.62,0],[0,0.62],[0,-0.62]];
    const datAnToan = (v, ten, lx0, lz0, sc, ry = 0, dy = 0, rW = 0.68, o = {}) => {
      if (!LUOI[ten] || !this.tetVung[v]) return null;
      const checkOpts = Object.assign({ pad: 0.24, padDuong: 0.82, padBac: 0.98, maxDoc: 0.95, minH: 0.24 }, o);
      const listOff = o.noNudge ? [[0, 0]] : NUDGE3D;
      let hit = null;
      for (const [dx, dz] of listOff) {
        const lx = lx0 + dx, lz = lz0 + dz;
        const wx = daoWX(lx), wz = daoWZ(lz);
        if (this._trongCho(wx, wz, rW, checkOpts)) { hit = [lx, lz, wx, wz]; break; }
      }
      if (!hit) return null;
      const [lx, lz, wx, wz] = hit;
      try {
        const m = vatDat(ten);
        if (!m) return null;
        const wy = Math.max(0.22, daoWY(lx, lz));
        m.position.set(wx, wy + dy, wz);
        m.scale.setScalar(sc);
        m.rotation.y = ry;
        m.userData.ten = ten;
        m.userData.rW = rW;
        this.tetVung[v].add(m);
        this.tetHero.push(m);
        this.asset3D.push(m);
        this._dangKy(wx, wz, rW, 'asset');
        return m;
      } catch (_) { return null; }
    };

    // Bộ đặt riêng cho công trình biểu tượng gắn trên bệ/cổng cố định (Hòn Hải Đăng ngoài khơi, Cổng Núi Torii bắc ngang lối phẳng, Sao Vàng trên đỉnh đền)
    const datBieuTuong = (v, ten, wx, yAbs, wz, sc, ry = 0) => {
      if (!LUOI[ten] || !this.tetVung[v]) return null;
      try {
        const m = vatDat(ten);
        if (!m) return null;
        m.position.set(wx, yAbs, wz);
        m.scale.setScalar(sc);
        m.rotation.y = ry;
        m.userData.ten = ten;
        m.userData.dacBiet = true;
        this.tetVung[v].add(m);
        this.tetHero.push(m);
        this.asset3D.push(m);
        return m;
      } catch (_) { return null; }
    };

    // === 1. CÔNG TRÌNH BIỂU TƯỢNG CHUẨN LOGIC ĐỊA LÝ ===
    // a) Ngọn Hải Đăng đặt trên Hòn Hải Đăng ngoài khơi đông nam (cách xa Cầu Gió 16m, tách hẳn đường tàu buồm!)
    if (this._haiDangPos && LUOI.dc_haidang) {
      const hp = this._haiDangPos;
      const hd = datBieuTuong(1, 'dc_haidang', hp.wx, hp.wy - 0.04, hp.wz, 1.36, -0.55);
      if (hd) {
        this._themQuang(hp.wx, hp.wy + 4.95, hp.wz, 9.2, 0xfff08a, 0.98, 1, false, 0.18);
        const lHd = new THREE.PointLight(0xffe882, 0, 22, 1.35);
        lHd.position.set(hp.wx, hp.wy + 4.85, hp.wz);
        this.s.add(lHd);
        this.denVung.push({ light: lHd, ph: 7.7, dayI: 0.0, nightI: 8.2, spd: 2.2, amp: 0.28, v: 1 });
      }
    }
    // b) Cổng Núi Torii đặt chuẩn giữa khoảng phẳng không bậc thang (lx=6.06, lz=-0.28) ngay trước chân dãy bậc đá Vách Dê!
    if (LUOI.dc_congnui) {
      const tx = 6.06, tz = -0.28, twx = daoWX(tx), twz = daoWZ(tz), twy = daoWY(tx, tz);
      const tRy = 0.28;
      const cg = datBieuTuong(2, 'dc_congnui', twx, twy - 0.06, twz, 1.28, tRy);
      if (cg) {
        const ca = Math.cos(tRy), sa = Math.sin(tRy);
        for (const sgn of [-1, 1]) {
          this._dangKy(twx + sgn * 1.15 * ca, twz - sgn * 1.15 * sa, 0.38, 'asset', true);
        }
      }
    }
    // c) Sao Vàng tỏa sáng trên nóc Đền Thượng Đỉnh Sấm
    datBieuTuong(2, 'dc_saovang', daoWX(1.40), daoWY(1.40, -6.30) + 4.48, daoWZ(-6.30), 1.08, 0.0);

    // === 2. VÙNG 0 — BÃI SƯƠNG (Giếng Làng, Chòi Nghỉ Ao Làng, Ngô Lúa, Đụn Rơm, Xe Thồ, Cây Mưa, Chuối, Tre, Nấm, Đèn Đá & Quà Tết) ===
    // Một Giếng Làng cổ đặt tại thảm cỏ bằng phẳng thoáng giữa làng (giữa Ruộng Cạn và Ao Làng!)
    datAnToan(0, 'dc_gienglang', -4.25,  1.85, 0.96,  0.35, -0.04, 0.78, { maxDoc: 0.75 });
    // Chòi Nghỉ gỗ thoáng trên bãi cỏ phía tây bắc Ao Làng
    datAnToan(0, 'dc_choigo',    -3.85, -0.45, 0.92,  0.52, -0.05, 1.02, { maxDoc: 0.75 });
    // Khóm Ngô Lúa vàng rực quanh đồng Ruộng Cạn
    for (const [lx, lz, sc, ry] of [
      [-7.45, 1.25, 1.00, 0.3], [-7.85, 2.05, 0.95, 1.4], [-6.85, 0.65, 0.94, 2.5], [-4.95, 1.55, 0.94, 0.8],
    ]) datAnToan(0, 'dc_coixay', lx, lz, sc, ry, -0.04, 0.52);
    // Xe Thồ & Đụn Rơm dân dã ven làng (tách thoáng khỏi bậc thang!)
    datAnToan(0, 'dc_xetho',     -7.05,  2.75, 0.90,  0.65,  0.00, 0.65);
    datAnToan(0, 'dc_dongrom',   -5.15,  0.95, 0.90,  0.20,  0.00, 0.65);
    datAnToan(0, 'dc_dongrom',   -8.15,  3.15, 0.86,  1.40,  0.00, 0.62);
    datAnToan(0, 'dc_dongrom',   -6.65,  3.55, 0.84,  2.30,  0.00, 0.62);
    // Cặp Đèn Tre, Bonsai & Quà Tết đặt thoáng hai bên ngoài Cổng Gạch Tam Quan (0 đụng mái cổng!)
    datAnToan(0, 'dc_dentre',    -5.25,  4.85, 1.05,  0.00,  0.02, 0.48);
    datAnToan(0, 'dc_dentre',    -2.22,  4.68, 1.05,  0.00,  0.02, 0.48);
    datAnToan(0, 'dc_bonsai',    -5.15,  4.12, 0.78,  0.30,  0.02, 0.45);
    datAnToan(0, 'dc_bonsai',    -2.42,  4.05, 0.78, -0.30,  0.02, 0.45);
    datAnToan(0, 'dc_banhchung', -2.55,  5.62, 0.84,  0.35,  0.02, 0.42);
    datAnToan(0, 'dc_duahau',    -1.95,  5.68, 0.84,  0.20,  0.02, 0.42);
    datAnToan(0, 'dc_hopqua',    -7.15,  5.35, 0.90,  0.45,  0.02, 0.44);
    // Đèn Đá Cổ đặt thoáng bên ngoài lối lên Cây Đa
    datAnToan(0, 'dc_denda',     -6.45, -0.42, 0.88,  0.10, -0.02, 0.44);
    datAnToan(0, 'dc_denda',     -4.65, -0.35, 0.88, -0.20, -0.02, 0.44);
    // Thực vật 3D thật Bãi Sương: Cây Mưa cổ thụ, Chuối Quê, Tre Làng & Khóm Nấm Đỏ quanh gốc Đa
    datAnToan(0, 'dc_caymua',    -8.95,  2.85, 1.02,  0.40, -0.06, 0.96);
    datAnToan(0, 'dc_caymua',    -4.55,  6.05, 0.94,  2.10, -0.06, 0.92);
    for (const [lx, lz, sc, ry] of [
      [-9.05, 5.25, 0.90, 0.2], [-8.25, 1.65, 0.86, 1.5], [-4.55, 3.15, 0.84, 2.6],
      [-3.15, 6.05, 0.86, 0.9], [-1.35, 4.15, 0.84, 3.4],
    ]) datAnToan(0, 'dc_caychuoi', lx, lz, sc, ry, -0.04, 0.56);
    for (const [lx, lz, sc, ry] of [
      [-8.35, -0.95, 1.00, 0.3], [-5.05, -2.95, 0.98, 1.7], [-7.95, -3.25, 1.02, 2.9], [-3.45, -1.25, 0.94, 0.8],
    ]) datAnToan(0, 'dc_buitre', lx, lz, sc, ry, -0.05, 0.72);
    for (const [lx, lz, sc, ry] of [
      [-7.35, -0.95, 0.84, 0.4], [-5.85, -3.25, 0.80, 1.9], [-7.55, -2.65, 0.86, 3.1], [-4.65, 0.65, 0.76, 2.2],
    ]) datAnToan(0, 'dc_namdo', lx, lz, sc, ry, 0.00, 0.42);

    // === 3. VÙNG 1 — VỊNH NỒM (Quảng trường Sân Đình & Chợ Quê rộng thoáng, Chòi Ven Đầm Sen, Dừa Biển, Chuối Quê) ===
    // Chòi Nghỉ đặt thoáng trên bãi cỏ phẳng phía bắc Đầm Sen (sl = 0.16, hướng nhìn trọn mặt đầm!)
    datAnToan(1, 'dc_choigo',     3.45, -0.45, 0.96, -0.25, -0.05, 1.08, { maxDoc: 0.50, noNudge: true });
    // Hai quầy Chợ Quê 3D (dc_gianhang & dc_quayan) đặt cân đối cánh trước sân gạch Bát Tràng (0 chạm mái, 0 chạm trụ cổng đèn!)
    const oSan = { pad: 0.22, choDuong: true, choBac: true, maxDoc: 1.25, minH: 0.24, noNudge: true };
    datAnToan(1, 'dc_gianhang',   4.45,  5.28, 0.80,  0.22, -0.04, 0.78, oSan);
    datAnToan(1, 'dc_quayan',     7.35,  5.24, 0.86, -0.32, -0.04, 0.78, oSan);
    // Đạo cụ Hội Xuân bày gọn hai cánh đại lộ trên sân gạch Sân Đình (tách rạch ròi đống lửa giữa sân & 2 trụ cổng đèn!)
    datAnToan(1, 'dc_tronglan',   5.12,  4.84, 0.78,  0.25,  0.02, 0.42, oSan);
    datAnToan(1, 'dc_chieng',     6.68,  4.84, 0.80, -0.25,  0.02, 0.42, oSan);
    datAnToan(1, 'dc_daurong',    5.52,  5.58, 0.82,  0.30,  0.04, 0.42, oSan);
    datAnToan(1, 'dc_kieuruoc',   6.32,  5.58, 0.80, -0.32,  0.04, 0.46, oSan);
    datAnToan(1, 'dc_dugiay',     3.68,  4.82, 1.00,  0.20,  0.00, 0.62, { pad: 0.24, padDuong: 0.65, maxDoc: 1.05, minH: 0.24, noNudge: true });
    datAnToan(1, 'dc_dugiay',     7.95,  4.75, 1.00, -0.40,  0.00, 0.62, { pad: 0.24, padDuong: 0.65, maxDoc: 1.05, minH: 0.24, noNudge: true });
    datAnToan(1, 'dc_hopqua',     4.78,  5.66, 0.82,  0.30,  0.02, 0.36, oSan);
    datAnToan(1, 'dc_duahau',     7.02,  5.64, 0.76,  0.10,  0.02, 0.36, oSan);
    datAnToan(1, 'dc_bonsai',     4.42,  3.58, 0.78,  0.20,  0.02, 0.42, oSan);
    datAnToan(1, 'dc_bonsai',     7.38,  3.58, 0.78, -0.20,  0.02, 0.42, oSan);
    datAnToan(1, 'dc_xetho',      3.35,  4.95, 0.90, -0.45,  0.00, 0.65);
    // Dừa Biển, Cây Mưa & Chuối Quê ven Vịnh Nồm (0 mọc trên cầu thang!)
    datAnToan(1, 'dc_caymua',     5.15,  1.25, 0.96,  1.20, -0.06, 0.92);
    for (const [lx, lz, sc, ry] of [
      [2.65, 5.45, 1.02, 0.4], [3.65, 5.65, 0.98, 1.9], [8.15, 4.55, 1.02, -0.6],
      [8.75, 2.05, 1.00, 2.5], [9.55, 0.15, 0.96, 1.1], [2.15, 3.65, 0.92, 3.2],
    ]) datAnToan(1, 'dc_duabien', lx, lz, sc, ry, -0.06, 0.64);
    for (const [lx, lz, sc, ry] of [
      [0.95, 3.92, 0.86, 0.5], [2.05, 3.25, 0.84, 2.2], [5.45, 0.35, 0.84, 1.4], [7.65, 3.15, 0.82, 3.0],
    ]) datAnToan(1, 'dc_caychuoi', lx, lz, sc, ry, -0.04, 0.56);

    // === 4. VÙNG 2 — ĐỈNH SẤM KHAN (Chùa Nhiều Tầng & Miếu Hoàng Kim trên 2 bình nguyên đỉnh phẳng tách biệt, 3 Tháp Đá Cổ, Đèn Cột, Đèn Đá dọc lề đường núi!) ===
    // Chùa Nhiều Tầng trên chóp bình nguyên phẳng phía tây bắc (-4.05, -5.52; sl = 0.22; cách Đường Mây gần 5m!)
    datAnToan(2, 'dc_chuamay',   -4.05, -5.52, 1.36,  0.42, -0.08, 1.25, { maxDoc: 0.70 });
    // Miếu Núi Hoàng Kim trên đỉnh cao nguyên phẳng phía đông (4.95, -6.02; sl = 0.55; hướng nhìn ra Đỉnh Sấm!)
    datAnToan(2, 'dc_mieuhoa',    4.95, -6.02, 1.06, -0.45, -0.08, 1.15, { maxDoc: 0.80 });
    // 3 Tháp Đá Cổ trên các mỏm núi đá phẳng tách xa cầu thang
    datAnToan(2, 'dc_thapda',    -5.75, -6.05, 1.08,  0.40, -0.06, 0.95, { maxDoc: 0.85 });
    datAnToan(2, 'dc_thapda',     6.18, -3.95, 1.06, -0.30, -0.06, 0.95, { maxDoc: 0.85 });
    datAnToan(2, 'dc_thapda',     3.78, -3.02, 0.96,  0.20, -0.06, 0.82, { maxDoc: 0.75 });
    // 2 Đống Lửa Trại Rừng Than đặt thoáng trên bình nguyên đá bazan hai bên Rừng Than
    datAnToan(2, 'dc_luatrai',    0.65, -3.55, 0.88,  0.40,  0.02, 0.55, { maxDoc: 0.85 });
    datAnToan(2, 'dc_luatrai',    3.05, -3.52, 0.88,  1.80,  0.02, 0.55, { maxDoc: 0.85 });
    // Đèn Cột Cung Đình & Bó Đuốc Lửa đặt thoáng bên ngoài nền ải núi (0 trùng đèn, 0 đè bậc thang!)
    datAnToan(2, 'dc_dencot',     3.95, -2.55, 1.00,  0.00,  0.00, 0.44, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    datAnToan(2, 'dc_dencot',     6.15, -2.45, 1.00,  0.00,  0.00, 0.44, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    datAnToan(2, 'dc_dencot',     0.22, -5.75, 1.04,  0.20,  0.00, 0.44, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    datAnToan(2, 'dc_dencot',     2.58, -5.75, 1.04, -0.20,  0.00, 0.44, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    datAnToan(2, 'dc_boduoc',     0.72, -3.05, 0.92,  0.00,  0.04, 0.42, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    datAnToan(2, 'dc_boduoc',     2.88, -3.05, 0.92,  0.00,  0.04, 0.42, { padDuong: 0.72, padBac: 0.88, maxDoc: 1.05 });
    // Dãy Đèn Đá Cổ đặt gọn BÊN LỀ đường núi (không bao giờ đè lên bậc thang!)
    for (const [lx, lz, ry] of [
      [6.78, -0.95, 0.2], [3.25, -3.65, -0.3], [0.85, -4.15, 0.1], [-1.45, -4.75, -0.2],
      [-3.55, -4.85, 0.3], [-1.62, -5.55, -0.1], [2.42, -5.25, 0.2],
    ]) datAnToan(2, 'dc_denda', lx, lz, 0.88, ry, -0.02, 0.44, { padDuong: 0.78, padBac: 0.92, maxDoc: 1.05 });
    datAnToan(2, 'dc_bonsai',    -1.65, -5.05, 0.80,  0.50,  0.02, 0.44, { maxDoc: 0.95 });
    datAnToan(2, 'dc_bonsai',     0.52, -6.25, 0.82, -0.40,  0.02, 0.44, { maxDoc: 0.95 });
    for (const [lx, lz, sc, ry] of [
      [6.85, -1.25, 0.94, 0.6], [-4.62, -3.05, 0.98, 2.1], [3.15, -1.05, 0.92, 1.3],
    ]) datAnToan(2, 'dc_buitre', lx, lz, sc, ry, -0.05, 0.72, { maxDoc: 0.95 });
    for (const [lx, lz, sc, ry] of [
      [4.35, -3.95, 0.80, 0.8], [-2.18, -5.92, 0.82, 2.4], [1.95, -1.05, 0.78, 1.5],
    ]) datAnToan(2, 'dc_namdo', lx, lz, sc, ry, 0.00, 0.42, { maxDoc: 0.95 });

    // --- Trọn bộ chi tiết hồ nước tự nhiên 3D thật (Poly Pizza + Quaternius + Kenney CC0): cầu tàu gỗ, thuyền chèo, vịt bơi, thiên nga, rùa hồ, lá súng, hoa sen, cỏ lau sậy, đá bờ hồ & đàn 3 loài cá! ---
    const yAo = this._yAo || Math.max(0.54, daoWY(-2.30, 1.00) + 0.56);
    const ySen = this._ySen || Math.max(0.54, daoWY(3.30, 1.48) + 0.56);
    const datHo = (v, ten, lx, lz, yAbs, sc, ry = 0) => {
      if (!LUOI[ten] || !this.tetVung[v]) return null;
      try {
        const m = vatDat(ten);
        if (!m) return null;
        m.position.set(daoWX(lx), yAbs, daoWZ(lz));
        m.scale.setScalar(sc);
        m.rotation.y = ry;
        this.tetVung[v].add(m);
        this.asset3D.push(m);
        return m;
      } catch (_) { return null; }
    };

    // 1. Hai Bến Gỗ dân dã vươn vuông góc từ đường làng bờ nam ra giữa mặt hồ Ao Làng & Đầm Sen (dc_bengo xoay dọc trục Z!)
    datHo(0, 'dc_bengo', -2.02, 2.28, yAo - 0.38, 0.96, Math.PI * 0.5 + 0.08);
    datHo(1, 'dc_bengo',  3.32, 2.48, ySen - 0.38, 0.96, Math.PI * 0.5 - 0.12);

    // 2. Hai Thuyền Chèo Gỗ (dc_thuyenao) bập bềnh tự nhiên trên mặt nước rộng
    for (const [v, lx, lz, yH, ry, ph] of [
      [0, -2.85, 0.88, yAo - 0.05,  0.55, 0.4],
      [1,  4.18, 1.32, ySen - 0.05, -0.78, 2.1],
    ]) {
      const boat = datHo(v, 'dc_thuyenao', lx, lz, yH, 0.82, ry);
      if (boat) this.thuyenHo.push({ mesh: boat, v, y0: yH, ry0: ry, ph });
    }

    // 3. Lá Súng (dc_lasung) & Hoa Sen 3D (dc_hoasen) mọc thành khóm tự nhiên theo các vịnh bờ của 2 hồ
    const LA_SUNG = [
      // Ao Làng (Vùng 0)
      [0, -3.15, 0.68, yAo + 0.01, 0.82, 0.4],  [0, -2.92, 0.45, yAo + 0.01, 0.68, 1.8],
      [0, -2.42, 0.05, yAo + 0.01, 0.88, 2.7],  [0, -1.55, 0.48, yAo + 0.01, 0.78, 0.9],
      [0, -1.38, 1.32, yAo + 0.01, 0.74, 3.6],  [0, -2.88, 1.72, yAo + 0.01, 0.76, 5.1],
      // Đầm Sen (Vùng 1)
      [1,  2.25, 1.15, ySen + 0.01, 0.92, 0.5], [1,  2.48, 0.88, ySen + 0.01, 0.74, 2.1],
      [1,  3.15, 0.68, ySen + 0.01, 0.96, 3.4], [1,  3.92, 0.92, ySen + 0.01, 0.84, 1.2],
      [1,  4.42, 1.88, ySen + 0.01, 0.88, 4.3], [1,  2.52, 2.02, ySen + 0.01, 0.82, 2.8],
      [1,  3.62, 1.92, ySen + 0.01, 0.76, 0.2], [1,  2.95, 1.48, ySen + 0.01, 0.72, 5.4],
    ];
    for (const [v, lx, lz, yH, sc, ry] of LA_SUNG) {
      if (daoNuocInfo(lx, lz).nuoc) datHo(v, 'dc_lasung', lx, lz, yH, sc, ry);
    }

    const HOA_SEN_3D = [
      // Ao Làng (điểm vài bông súng thanh nhã)
      [0, -3.12, 0.65, yAo + 0.02, 0.56, 0.3], [0, -2.38, 0.08, yAo + 0.02, 0.52, 1.9],
      [0, -1.52, 0.50, yAo + 0.02, 0.50, 2.8],
      // Đầm Sen (nở rộ trù phú!)
      [1,  2.28, 1.14, ySen + 0.02, 0.66, 0.6], [1,  3.16, 0.66, ySen + 0.02, 0.70, 1.4],
      [1,  3.90, 0.94, ySen + 0.02, 0.64, 2.5], [1,  4.40, 1.86, ySen + 0.02, 0.68, 3.8],
      [1,  2.55, 2.00, ySen + 0.02, 0.62, 4.7], [1,  3.60, 1.90, ySen + 0.02, 0.58, 0.9],
      [1,  2.96, 1.46, ySen + 0.02, 0.60, 2.2], [1,  3.48, 1.18, ySen + 0.02, 0.58, 5.0],
    ];
    for (const [v, lx, lz, yH, sc, ry] of HOA_SEN_3D) {
      if (daoNuocInfo(lx, lz).nuoc) datHo(v, 'dc_hoasen', lx, lz, yH, sc, ry);
    }

    // 4. Bụi Cỏ Lau Sậy (dc_lauso) & Đá Tảng Rêu Bờ Hồ (dc_dahonuoc) mọc quanh mép bờ uốn lượn tự nhiên (tránh đường làng, bậc thang & không đè lên nhau!)
    const venHoPts = [];
    const venHoThoang = (lx, lz, rW) => {
      const wx = daoWX(lx), wz = daoWZ(lz);
      for (const dp of this._duongPts) if (Math.hypot(wx - dp[0], wz - dp[1]) < rW + 0.95) return false;
      for (const bp of this._bacThangPts) if (Math.hypot(wx - bp[0], wz - bp[1]) < rW + 1.15) return false;
      for (const vp of venHoPts) if (Math.hypot(wx - vp[0], wz - vp[1]) < rW + vp[2] + 0.28) return false;
      venHoPts.push([wx, wz, rW]);
      return true;
    };
    for (const [v, px, pz, rxL, rzL, rFn, yH, nLau, nDa] of [
      [0, -2.30, 1.00, 1.68, 1.44, daoHoAoR,  yAo,  10, 7],
      [1,  3.30, 1.48, 1.76, 1.48, daoHoSenR, ySen, 11, 8],
    ]) {
      for (let k = 0; k < nLau; k++) {
        const a = (k / nLau) * Math.PI * 2 + 0.22;
        if (Math.sin(a) > 0.60 && Math.abs(Math.cos(a)) < 0.55) continue;
        const rr = rFn(a) * 0.96;
        const lx = px + Math.cos(a) * rxL * rr, lz = pz + Math.sin(a) * rzL * rr;
        if (!venHoThoang(lx, lz, 0.36)) continue;
        const y0 = Math.max(yH - 0.16, daoWY(lx, lz) - 0.06);
        const lau = datHo(v, 'dc_lauso', lx, lz, y0, 0.78 + (k % 3) * 0.14, a + k);
        if (lau) this.lauHo.push({ mesh: lau, v, ph: k * 1.1 + v * 3 });
      }
      for (let k = 0; k < nDa; k++) {
        const a = (k / nDa) * Math.PI * 2 + 0.55;
        if (Math.sin(a) > 0.58 && Math.abs(Math.cos(a)) < 0.55) continue;
        const rr = rFn(a) * 1.00;
        const lx = px + Math.cos(a) * rxL * rr, lz = pz + Math.sin(a) * rzL * rr;
        if (!venHoThoang(lx, lz, 0.48)) continue;
        const y0 = Math.max(yH - 0.14, daoWY(lx, lz) - 0.08);
        const daM = datHo(v, 'dc_dahonuoc', lx, lz, y0, 0.72 + (k % 3) * 0.18, a * 1.7);
        if (daM) daM.scale.y *= 1.55;
      }
    }

    // 5. Đàn Vịt Nước (dc_vitnuoc), Thiên Nga Trắng (dc_thiennga) & Rùa Hồ (dc_ruanuoc) bơi lội thong thả trên 2 hồ lớn!
    for (const [ten, v, cxL, czL, radW, yH, ang, spd, sc] of [
      ['dc_vitnuoc',  0, -2.15, 0.95, 1.45, yAo - 0.03,  0.4,  0.34, 0.56],
      ['dc_vitnuoc',  0, -2.35, 1.12, 1.10, yAo - 0.03,  3.5, -0.30, 0.54],
      ['dc_thiennga', 0, -2.28, 0.85, 1.65, yAo - 0.02,  1.8,  0.24, 0.78],
      ['dc_ruanuoc',  0, -1.78, 1.42, 0.85, yAo - 0.04,  4.8,  0.14, 0.64],
      ['dc_vitnuoc',  1,  3.15, 1.45, 1.65, ySen - 0.03, 1.2,  0.32, 0.56],
      ['dc_vitnuoc',  1,  3.45, 1.62, 1.18, ySen - 0.03, 4.4, -0.28, 0.54],
      ['dc_thiennga', 1,  3.28, 1.38, 1.80, ySen - 0.02, 2.6, -0.22, 0.80],
      ['dc_ruanuoc',  1,  2.85, 1.82, 0.92, ySen - 0.04, 0.7, -0.15, 0.64],
    ]) {
      if (!LUOI[ten]) continue;
      try {
        const mob = vatDat(ten);
        mob.scale.setScalar(sc);
        this.tetVung[v].add(mob);
        this.asset3D.push(mob);
        this.vitHo.push({ mesh: mob, v, cx: daoWX(cxL), cz: daoWZ(czL), y0: yH, rad: radW, ang, spd, ph: ang * 2 });
      } catch (_) {}
    }

    // 6. Đàn 3 loài cá: Cá Koi (dc_cakoi), Cá Vàng (dc_cavang) & Cá Xanh (dc_caxanh) bơi lượn tung tăng khắp lòng hồ rộng!
    const caPool = ['dc_cakoi', 'dc_cavang', 'dc_caxanh'].filter(k => !!LUOI[k]);
    if (caPool.length) {
      const HO_KOI = [
        { v: 0, cx: daoWX(-2.30), cz: daoWZ(1.00), y: yAo - 0.09,  rad: 2.25, n: 8 },
        { v: 1, cx: daoWX(3.30),  cz: daoWZ(1.48), y: ySen - 0.09, rad: 2.45, n: 8 },
      ];
      for (const h of HO_KOI) {
        for (let k = 0; k < h.n; k++) {
          const tenCa = caPool[k % caPool.length];
          try {
            const koi = vatDat(tenCa);
            koi.scale.setScalar(0.32 + (k % 2) * 0.08);
            this.tetVung[h.v].add(koi);
            this.asset3D.push(koi);
            this.caKoi.push({
              mesh: koi, v: h.v, cx: h.cx, cz: h.cz, y0: h.y,
              rad: h.rad * (0.38 + (k % 4) * 0.19),
              ang: (k / h.n) * Math.PI * 2,
              spd: (k % 2 ? 0.50 : -0.44) + k * 0.025,
              ph: k * 1.7,
            });
          } catch (_) {}
        }
      }
    }

    // --- Nâng cấp đàn chim bay bằng Chim Hải Âu 3D thật (dc_haiau) ---
    if (LUOI.dc_haiau) {
      for (const ch0 of this.chimBay) {
        try {
          const gull = vatDat('dc_haiau');
          gull.scale.setScalar(0.95);
          for (const ch of ch0.grp.children) ch.visible = false;
          ch0.grp.add(gull);
          this.asset3D.push(gull);
        } catch (_) {}
      }
    }

    // --- Nâng cấp thuyền buồm trên biển bằng mô hình thuyền gỗ thật (kenney_ship-small) ---
    if (LUOI.dc_thuyennho) {
      for (const th of this.thuyen) {
        try {
          const ship = vatDat('dc_thuyennho');
          ship.scale.setScalar(0.98);
          ship.position.set(0, -0.02, 0);
          ship.rotation.y = Math.PI * 0.5;
          // Ẩn khối hộp thuyền cơ bản (giữ nguyên đèn mũi & quầng sáng đêm!)
          for (const ch of th.grp.children) {
            if (ch !== th.den && ch !== th.hal) ch.visible = false;
          }
          th.grp.add(ship);
          this.asset3D.push(ship);
        } catch (_) {}
      }
    }

    // --- Nâng cấp mây trời bằng cụm mây điêu khắc thật (polypizza_cloud) ---
    if (LUOI.dc_may3d) {
      for (const mb of this.mayBay) {
        try {
          const cl = vatDat('dc_may3d');
          cl.scale.set(1.45, 1.15, 1.35);
          for (const ch of mb.grp.children) ch.visible = false;
          mb.grp.add(cl);
          this.asset3D.push(cl);
        } catch (_) {}
      }
    }
  }

  // Biển mây 3D dày đặc bao phủ trọn vẹn vùng chưa mở khóa (Vùng 1 Vịnh Nồm & Vùng 2 Đỉnh Sấm Khan)
  _dungSuongVung() {
    const gPuff = this._gFogPuff || this._g(new THREE.IcosahedronGeometry(1.0, 2));
    const VUNG_MAY = [
      null,
      // Vùng 1 — Vịnh Nồm: biển mây che phủ trọn vẹn từ Bãi Lầy, Đầm Sen, Sân Đình & Chợ Quê tới Cầu Gió
      {
        cx: 4.6, cz: 2.8,
        puffs: [
          [daoWX(1.6),  daoWY(1.6, 4.3) + 2.6,  daoWZ(4.3),  5.2, 2.6, 4.6],
          [daoWX(3.6),  daoWY(3.6, 1.7) + 2.8,  daoWZ(1.7),  5.6, 2.8, 5.0],
          [daoWX(5.8),  daoWY(5.8, 4.1) + 3.0,  daoWZ(4.1),  6.2, 3.1, 5.4],
          [daoWX(6.8),  daoWY(6.8, 5.0) + 2.7,  daoWZ(5.0),  5.2, 2.7, 4.6],
          [daoWX(7.9),  daoWY(7.9, 0.6) + 2.8,  daoWZ(0.6),  5.2, 2.7, 4.8],
          [daoWX(4.4),  daoWY(4.4, 3.2) + 3.8,  daoWZ(3.2),  6.2, 2.8, 5.2],
          [daoWX(6.6),  daoWY(6.6, 2.2) + 3.4,  daoWZ(2.2),  5.0, 2.6, 4.6],
          [daoWX(2.4),  daoWY(2.4, 3.0) + 3.1,  daoWZ(3.0),  4.8, 2.5, 4.4],
          [daoWX(4.2),  daoWY(4.2, 5.1) + 2.6,  daoWZ(5.1),  4.8, 2.5, 4.2],
        ],
      },
      // Vùng 2 — Đỉnh Sấm Khan: biển mây núi cao phủ kín toàn bộ dãy núi Vách Dê -> Rừng Than -> Đường Mây -> Đỉnh Sấm
      {
        cx: 1.2, cz: -4.2,
        puffs: [
          [daoWX(5.0),  daoWY(5.0, -2.4) + 3.1, daoWZ(-2.4), 5.2, 2.8, 4.6],
          [daoWX(1.8),  daoWY(1.8, -3.5) + 3.3, daoWZ(-3.5), 5.6, 3.0, 4.8],
          [daoWX(-2.5), daoWY(-2.5,-4.6) + 3.4, daoWZ(-4.6), 5.6, 3.0, 4.8],
          [daoWX(1.4),  daoWY(1.4, -6.3) + 3.8, daoWZ(-6.3), 6.2, 3.4, 5.2],
          [daoWX(-0.5), daoWY(-0.5,-3.6) + 3.6, daoWZ(-3.6), 5.4, 2.8, 4.6],
          [daoWX(3.6),  daoWY(3.6, -4.4) + 3.6, daoWZ(-4.4), 5.4, 2.9, 4.6],
          [daoWX(-4.2), daoWY(-4.2,-5.6) + 3.6, daoWZ(-5.6), 5.2, 3.0, 4.6],
          [daoWX(4.4),  daoWY(4.4, -6.0) + 3.8, daoWZ(-6.0), 5.4, 3.0, 4.6],
        ],
      },
    ];
    for (let v = 1; v <= 2; v++) {
      const info = VUNG_MAY[v];
      const mat = this._m(new THREE.MeshLambertMaterial({ color: 0xedf4fb, transparent: true, opacity: 0.96 }));
      const cxW = daoWX(info.cx), czW = daoWZ(info.cz);
      const relPuffs = info.puffs.map(([px, py, pz, sx, sy, sz]) => [px - cxW, py, pz - czW, sx, sy, sz]);
      const grp = this._taoCumMay3D(gPuff, mat, relPuffs);
      grp.position.set(cxW, 0, czW);
      grp.userData.mat = mat;
      grp.userData.v = v;
      grp.visible = false;
      this.s.add(grp);
      this.suongVung[v] = grp;
    }
  }

  // Kích hoạt hoạt ảnh xua tan mây mù 3D hoành tráng khi vừa mở khóa ải mới / vùng mới / Cây Đa
  xuaMay(req = {}) {
    if (!this.mo_) return;
    const ais = Array.isArray(req.ais) ? req.ais : [];
    const vungs = Array.isArray(req.vungs) ? req.vungs : [];
    const themXua = (k, id, grp, wx, wy, wz, big = false) => {
      if (!grp || this.xuaList.some(x => x.k === k && x.id === id)) return;
      grp.visible = true;
      grp.scale.setScalar(1);
      if (grp.userData.mat) grp.userData.mat.opacity = 0.97;
      for (const pf of (grp.userData.puffs || [])) {
        pf.mesh.position.set(pf.x0, pf.y0, pf.z0);
        pf.mesh.scale.set(pf.sx, pf.sy, pf.sz);
      }
      this.xuaList.push({ k, id, grp, t: 0, dur: big ? 2.15 : 1.75, wx, wy, wz, big });
      this._taoPhatXuaMay(wx, wy, wz, big);
    };

    let focusX = null, focusZ = null, focusDist = 15.2;
    for (const v of vungs) {
      const vg = this.suongVung[v];
      if (vg && DAO_VUNG[v]) {
        const dv = DAO_VUNG[v];
        themXua('vung', v, vg, daoWX(dv.x), Math.max(0.6, daoWY(dv.x, dv.z)), daoWZ(dv.z), true);
        focusX = dv.x; focusZ = dv.z; focusDist = 17.5;
      }
    }
    for (const i of ais) {
      const mc = this.moc[i], fg = this.suong[i];
      if (mc && fg) {
        themXua('ai', i, fg, mc.wx, mc.wy, mc.wz, false);
        if (focusX == null) { focusX = mc.x; focusZ = mc.z; }
      }
    }
    if (req.da && this.suongDa && this.daPos) {
      themXua('da', 'da', this.suongDa, this.daPos.wx, this.daPos.wy, this.daPos.wz, false);
      if (focusX == null) { focusX = this.daPos.x; focusZ = this.daPos.z; }
    }
    if (focusX != null) this.toi(focusX, focusZ, focusDist);
  }

  // Luồng sáng vàng, vòng gió & cánh hoa xoáy bung ra ngay khi mây mù xua tan (dịu mắt, ấm áp, không lóa trắng!)
  _taoPhatXuaMay(wx, wy, wz, big = false) {
    const grp = new THREE.Group();
    grp.position.set(wx, wy + 0.35, wz);
    const sc0 = big ? 1.55 : 1.05;
    const rMat = this._m(new THREE.MeshBasicMaterial({
      color: 0xffd248, transparent: true, opacity: 0.46, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const ring = new THREE.Mesh(this._g(new THREE.RingGeometry(0.95, 1.24, 32)), rMat);
    ring.rotation.x = -Math.PI / 2;
    const bMat = this._m(new THREE.MeshBasicMaterial({
      map: this.tiaTex, color: 0xffe484, transparent: true, opacity: 0.38,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    const beam1 = new THREE.Mesh(this._g(new THREE.PlaneGeometry(2.6 * sc0, 10.5)), bMat);
    beam1.position.y = 4.8;
    const beam2 = new THREE.Mesh(this._g(new THREE.PlaneGeometry(2.6 * sc0, 10.5)), bMat);
    beam2.position.y = 4.8; beam2.rotation.y = Math.PI * 0.5;
    const N = 26, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), vel = [];
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2 + (k % 3) * 0.14;
      const spd = (2.6 + (k % 5) * 0.85) * sc0;
      pos[k * 3] = Math.cos(a) * 0.4; pos[k * 3 + 1] = 0.5 + (k % 4) * 0.35; pos[k * 3 + 2] = Math.sin(a) * 0.4;
      const vang = k % 2 === 0;
      col[k * 3] = 1.0; col[k * 3 + 1] = vang ? 0.88 : 0.62; col[k * 3 + 2] = vang ? 0.38 : 0.78;
      vel.push({ a, spd, vy: 1.8 + (k % 4) * 0.65 });
    }
    const pGeo = this._g(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 1 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(220./max(1.,-mv.z),3.5,14.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.08,d)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    const pts = new THREE.Points(pGeo, pMat);
    grp.add(ring, beam1, beam2, pts);
    this.s.add(grp);
    this.xuaFx.push({ grp, ring, rMat, beam1, beam2, bMat, pGeo, pMat, vel, t: 0, dur: big ? 2.1 : 1.7, sc0 });
  }

  _buocXuaMay(s) {
    // Cập nhật các cụm mây đang cuộn xoáy tản ra hai bên & tan biến
    for (let idx = this.xuaList.length - 1; idx >= 0; idx--) {
      const x = this.xuaList[idx];
      x.t += s;
      const p = Math.min(1, x.t / x.dur);
      const e = 1 - Math.pow(1 - p, 3);
      const puffs = x.grp.userData.puffs || [];
      const spread = x.big ? 11.5 : 5.6;
      const lift = x.big ? 5.2 : 3.4;
      for (const pf of puffs) {
        const ang = pf.ang + e * 0.95;
        const dist = e * spread;
        pf.mesh.position.set(
          pf.x0 + Math.cos(ang) * dist,
          pf.y0 + e * lift + Math.sin(p * Math.PI) * 0.7,
          pf.z0 + Math.sin(ang) * dist
        );
        const scK = Math.max(0.05, 1 + Math.sin(p * Math.PI * 0.5) * 0.25 - e * 0.88);
        pf.mesh.scale.set(pf.sx * scK, pf.sy * scK, pf.sz * scK);
        pf.mesh.rotation.y += s * 1.4;
      }
      if (x.grp.userData.mat) x.grp.userData.mat.opacity = Math.max(0, (1 - p * p) * 0.96);
      x.grp.visible = p < 0.99;
      if (p >= 1) {
        x.grp.visible = false;
        x.grp.scale.setScalar(0);
        // Khôi phục vị trí gốc cho mỗi đám mây phòng khi trạng thái đổi lại
        for (const pf of puffs) {
          pf.mesh.position.set(pf.x0, pf.y0, pf.z0);
          pf.mesh.scale.set(pf.sx, pf.sy, pf.sz);
        }
        if (x.grp.userData.mat) x.grp.userData.mat.opacity = 0.96;
        this.xuaList.splice(idx, 1);
      }
    }
    // Cập nhật luồng nắng vàng, vòng sóng gió & cánh hoa xoáy khi mở vùng
    for (let idx = this.xuaFx.length - 1; idx >= 0; idx--) {
      const fx = this.xuaFx[idx];
      fx.t += s;
      const p = Math.min(1, fx.t / fx.dur);
      const e = 1 - Math.pow(1 - p, 3);
      fx.ring.scale.setScalar((0.6 + e * 3.1) * fx.sc0);
      fx.rMat.opacity = (1 - p) * 0.46;
      const bOp = Math.sin(p * Math.PI) * 0.38;
      fx.bMat.opacity = bOp;
      fx.beam1.rotation.y += s * 0.8;
      fx.beam2.rotation.y += s * 0.8;
      fx.pMat.uniforms.uOp.value = Math.max(0, 1 - p * p);
      const pa = fx.pGeo.attributes.position;
      for (let k = 0; k < fx.vel.length; k++) {
        const v = fx.vel[k];
        const a = v.a + e * 2.2;
        const r = (0.4 + e * v.spd * 1.45);
        pa.setXYZ(k, Math.cos(a) * r, 0.4 + e * v.vy * 2.1, Math.sin(a) * r);
      }
      pa.needsUpdate = true;
      if (p >= 1) {
        this.s.remove(fx.grp);
        this.xuaFx.splice(idx, 1);
      }
    }
  }

  _dungGoiY() {
    const g = new THREE.Group();
    const vong = new THREE.Mesh(
      this._g(new THREE.RingGeometry(1.55, 2.0, 36)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }))
    );
    vong.rotation.x = -Math.PI / 2;
    vong.position.y = 0.24;
    const sao = new THREE.Mesh(
      this._g(new THREE.IcosahedronGeometry(0.48, 0)),
      this._m(new THREE.MeshStandardMaterial({ color: 0xffe46b, emissive: 0xffb300, emissiveIntensity: 0.9, roughness: 0.25 }))
    );
    sao.position.y = 3.85;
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
    const dia = new THREE.Mesh(this._g(new THREE.SphereGeometry(3.0, 18, 14)), mat);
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
    const gPuff = this._g(new THREE.IcosahedronGeometry(1.15, 2));
    const mat = this._m(new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 }));
    this.mayMat = mat;
    const MAY = [
      [-30, 26.5, -24, 1.3, 0.4], [-12, 29.0, -30, 1.45, 0.34], [10, 28.4, -29, 1.4, 0.46],
      [30, 26.0, -23, 1.25, 0.38], [-22, 25.8, -34, 1.15, 0.42], [20, 27.0, -33, 1.2, 0.4],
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
      { cx: daoWX(-5.0), cz: daoWZ(2.6),  rx: 8.5, rz: 5.5, y: 7.5, spd: 0.42,  ph: 0.0 },
      { cx: daoWX(-4.6), cz: daoWZ(2.9),  rx: 7.8, rz: 5.0, y: 7.9, spd: 0.42,  ph: 0.35 },
      { cx: daoWX(4.8),  cz: daoWZ(2.8),  rx: 9.0, rz: 5.8, y: 8.2, spd: -0.38, ph: 1.5 },
      { cx: daoWX(5.2),  cz: daoWZ(2.4),  rx: 8.4, rz: 5.2, y: 8.6, spd: -0.38, ph: 1.85 },
      { cx: daoWX(0.2),  cz: daoWZ(0.5),  rx: 13.0,rz: 8.0, y: 9.6, spd: 0.3,   ph: 3.2 },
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
    const gDen = this._g(new THREE.CylinderGeometry(0.28, 0.16, 0.48, 8));
    const gVien = this._g(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 8));
    const mDenDo = this._m(new THREE.MeshBasicMaterial({ color: 0xff6e2a }));
    const mDenVang = this._m(new THREE.MeshBasicMaterial({ color: 0xffcf48 }));
    const mVien = this._m(new THREE.MeshBasicMaterial({ color: 0xffe994 }));
    // Đèn trời 3D phân theo 3 vùng (chỉ thả ở những vùng đã mở khóa vào ban đêm!)
    const DIEM = [
      [-6.5, 3.0, 0], [-3.7, 4.6, 0], [-2.5, 2.2, 0], [-5.4, 0.2, 0], [-3.8, 4.8, 0], [-2.0, 1.1, 0], [-6.5, -1.6, 0],
      [5.9, 4.1, 1],  [4.4, 3.0, 1],  [7.4, 1.2, 1],  [5.4, 4.8, 1],  [2.5, 3.8, 1],  [6.8, 2.6, 1],  [3.4, 1.6, 1],
      [5.0, -2.4, 2], [1.8, -3.5, 2], [-2.5, -4.6, 2], [1.4, -6.3, 2], [0.2, -5.2, 2], [2.8, -4.8, 2],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z, v] = DIEM[i], wx = daoWX(x), wz = daoWZ(z), yBase = Math.max(0.6, daoWY(x, z)) + 1.8;
      const grp = new THREE.Group();
      const body = new THREE.Mesh(gDen, i % 3 === 0 ? mDenDo : mDenVang);
      const vien = new THREE.Mesh(gVien, mVien);
      vien.position.y = -0.22;
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: i % 3 === 0 ? 0xff7a28 : 0xffaa30, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(2.5, 2.5, 1);
      grp.add(body, vien, hal);
      grp.visible = false;
      this.s.add(grp);
      this.denTroi.push({ grp, halMat, v, x0: wx, z0: wz, yBase, ph: i / DIEM.length, spd: 0.08 + (i % 4) * 0.016 });
    }
  }

  // Cánh hoa Đào (Vùng 0), hoa Mai vàng (Vùng 1) & Đào Rừng ánh kim (Vùng 2) bay trong nắng ngày 3D!
  _dungHoaTetBay() {
    const N = 120, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), info = [];
    let sd = 202701;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const v = i < 42 ? 0 : i < 84 ? 1 : 2;
      const b = DAO_BAI[v];
      const x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      const y = Math.max(0.4, daoWY(x, z)) + 1.2 + R() * 5.2;
      pos[i * 3] = daoWX(x); pos[i * 3 + 1] = y; pos[i * 3 + 2] = daoWZ(z);
      if (v === 0) {
        // Hoa Đào hồng thắm / hồng phấn
        const dam = i % 2 === 0;
        col[i * 3] = 1.0; col[i * 3 + 1] = dam ? 0.50 : 0.74; col[i * 3 + 2] = dam ? 0.68 : 0.84;
      } else if (v === 1) {
        // Hoa Mai vàng rực rỡ
        const sang = i % 2 === 0;
        col[i * 3] = 1.0; col[i * 3 + 1] = sang ? 0.86 : 0.74; col[i * 3 + 2] = sang ? 0.24 : 0.12;
      } else {
        // Đào Rừng hồng trắng & hạt vàng kim đỉnh núi
        const kim = i % 3 === 0;
        col[i * 3] = 1.0; col[i * 3 + 1] = kim ? 0.90 : 0.84; col[i * 3 + 2] = kim ? 0.45 : 0.90;
      }
      info.push({ v, ph: R() * 6.28, sp: 0.45 + R() * 0.55 });
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0.9 } },
      transparent: true, depthWrite: false,
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(175./max(1.,-mv.z),3.2,11.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){vec2 p=gl_PointCoord-vec2(.5);float r=length(p*vec2(1.0,1.45));if(r>.5)discard;float a=smoothstep(.5,.14,r)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    const mesh = new THREE.Points(geo, mat);
    this.s.add(mesh);
    this.hoaBay = { geo, mat, mesh, info };
  }

  // Hệ thống Đại Tiệc Pháo Hoa 3D ban đêm: 7 quả đồng thời, 8 kiểu pháo riêng biệt cỡ đại, đuôi sao rực rỡ 4 đốt + ánh sáng chớp chiếu rọi mái đình & mặt biển!
  _dungPhao3D() {
    const N_SHELL = 7, HEADS = 96, TRAIL = 4, PER_SHELL = HEADS * TRAIL, TOT = N_SHELL * PER_SHELL;
    const pos = new Float32Array(TOT * 3), col = new Float32Array(TOT * 3);
    const alp = new Float32Array(TOT), sz = new Float32Array(TOT);
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aAl', new THREE.BufferAttribute(alp, 1));
    geo.setAttribute('aSz', new THREE.BufferAttribute(sz, 1));
    const mat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 color;attribute float aAl;attribute float aSz;varying vec3 vC;varying float vA;void main(){vC=color;vA=aAl;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((285.+165.*vA)*aSz/max(1.,-mv.z),2.2,20.0);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord-vec2(.5);float d=length(p);if(d>.5||vA<=0.01)discard;float core=smoothstep(.20,.015,d);float glow=smoothstep(.5,.06,d)*.72;float star=max(exp(-abs(p.x)*18.)*exp(-abs(p.y)*3.8),exp(-abs(p.y)*18.)*exp(-abs(p.x)*3.8))*.65;vec3 c=mix(vC*1.12,vec3(1.,0.98,0.92),clamp(core*.52+star*.28,0.,0.68));gl_FragColor=vec4(c,clamp(glow+core*.85+star*.75,0.,0.92)*vA*uOp);}',
    }));
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.visible = false;
    this.s.add(pts);

    // 2 đèn PointLight động chiếu bừng sắc màu pháo hoa xuống mái đình, núi đá & mặt biển mỗi khi pháo nổ!
    const lights = [0, 1].map(() => {
      const l = new THREE.PointLight(0xffd860, 0, 44, 1.35);
      this.s.add(l);
      return l;
    });

    const shells = [];
    for (let s0 = 0; s0 < N_SHELL; s0++) {
      const flMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffe488, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const flash = new THREE.Sprite(flMat);
      flash.scale.set(16, 16, 1);
      flash.visible = false;
      this.s.add(flash);
      const rkMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xfff4c2, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const rocket = new THREE.Sprite(rkMat);
      rocket.scale.set(3.4, 3.4, 1);
      rocket.visible = false;
      this.s.add(rocket);
      shells.push({
        base: s0 * PER_SHELL,
        st: 'wait',
        wait: 0.12 + s0 * 0.42,
        t: 0, dur: 1.9,
        x0: 0, y0: 0, z0: 0,
        tx: 0, ty: 15, tz: 0,
        pal: 0, kieu: s0 % 8, grav: 3.8, drag: 0.96, crk: 0,
        flash, flMat, rocket, rkMat,
        hx: new Float32Array(HEADS), hy: new Float32Array(HEADS), hz: new Float32Array(HEADS),
        vx: new Float32Array(HEADS), vy: new Float32Array(HEADS), vz: new Float32Array(HEADS),
        hsz: new Float32Array(HEADS),
        cr: new Float32Array(HEADS), cg: new Float32Array(HEADS), cb: new Float32Array(HEADS),
      });
    }
    this.phao3D = { geo, mat, pts, shells, lights, heads: HEADS, trail: TRAIL, per: PER_SHELL };
  }

  _buocPhao3D(s, nf) {
    const P = this.phao3D;
    if (!P) return;
    const on = nf > 0.22;
    P.pts.visible = on;
    P.mat.uniforms.uOp.value = on ? Math.min(1, (nf - 0.22) / 0.32) : 0;
    if (!on) {
      for (const sh of P.shells) { sh.flash.visible = false; sh.rocket.visible = false; }
      for (const l of P.lights) l.intensity = 0;
      return;
    }
    // 8 bảng màu độ bão hòa siêu cao rực rỡ trên nền trời đêm sâu
    const PALS = [
      [[1.0, 0.90, 0.26], [1.0, 0.30, 0.14], [1.0, 0.98, 0.78]], // 0: Hoàng Kim - Đỏ Son Tết
      [[1.0, 0.88, 0.42], [1.0, 0.72, 0.20], [1.0, 0.98, 0.86]], // 1: Liễu Vàng Ánh Kim Kamuro
      [[1.0, 0.32, 0.62], [1.0, 0.72, 0.88], [1.0, 0.90, 0.34]], // 2: Hoa Đào Phấn - Nhụy Vàng
      [[0.14, 1.0, 0.88], [1.0, 0.28, 0.76], [1.0, 0.92, 0.36]], // 3: Ngọc Lam - Hồng Sen Nhị Tầng
      [[0.26, 0.82, 1.0], [1.0, 0.84, 0.22], [1.0, 1.0, 0.95]],  // 4: Sao Thổ Thiên Thanh - Vàng Chói
      [[1.0, 0.56, 0.14], [1.0, 0.94, 0.42], [1.0, 0.24, 0.38]], // 5: Cọ Lửa Cam Đỏ - Nổ Chùm
      [[0.74, 0.36, 1.0], [0.22, 0.96, 1.0], [1.0, 0.62, 0.94]], // 6: Ngân Hà Tím Điện - Lam Ngọc
      [[1.0, 0.22, 0.36], [1.0, 0.88, 0.22], [0.26, 1.0, 0.48], [0.26, 0.76, 1.0], [0.92, 0.42, 1.0]], // 7: Ngũ Sắc Khai Xuân
    ];
    const SPOTS = [
      [-5.6, 3.2, 0], [-3.7, 4.6, 0], [-2.0, 1.1, 0], [-6.8, -1.6, 0],
      [5.9, 4.1, 1],  [3.4, 1.6, 1],  [7.8, 0.6, 1],  [4.8, 5.2, 1],
      [1.4, -6.3, 2], [-2.5, -4.6, 2],[4.8, -2.6, 2], [0.2, -3.8, 2],
    ];
    const openSpots = SPOTS.filter(sp => this._moVung[sp[2]]);
    const poolSpots = openSpots.length ? openSpots : [SPOTS[0]];
    const pos = P.geo.attributes.position, col = P.geo.attributes.color;
    const alp = P.geo.attributes.aAl, sz = P.geo.attributes.aSz;
    const H = P.heads, TR = P.trail;
    for (const l of P.lights) l.intensity = 0;
    let lightIdx = 0;

    for (let si = 0; si < P.shells.length; si++) {
      const sh = P.shells[si];
      if (sh.st === 'wait') {
        sh.wait -= s;
        sh.flash.visible = false; sh.rocket.visible = false;
        for (let k = 0; k < P.per; k++) alp.setX(sh.base + k, 0);
        if (sh.wait <= 0) {
          const sp = poolSpots[(Math.floor(this.t * 13) + si * 5) % poolSpots.length];
          const lx = sp[0] + (Math.random() - 0.5) * 3.0;
          const lz = sp[1] + (Math.random() - 0.5) * 2.4;
          const gnd = Math.max(0.6, daoWY(lx, lz));
          sh.x0 = daoWX(lx); sh.y0 = gnd + 1.4; sh.z0 = daoWZ(lz);
          sh.tx = sh.x0 + (Math.random() - 0.5) * 2.8;
          sh.ty = gnd + (sp[2] === 2 ? 5.8 : 7.6) + Math.random() * 3.4;
          sh.tz = sh.z0 + (Math.random() - 0.5) * 2.2;
          sh.t = 0; sh.dur = 0.54 + Math.random() * 0.22;
          sh.kieu = (si + Math.floor(this.t * 3 + Math.random() * 8)) % 8;
          sh.pal = (sh.kieu === 1 ? 1 : sh.kieu === 2 ? 2 : sh.kieu === 4 ? 4 : sh.kieu === 6 ? 6 : sh.kieu === 7 ? 7 : Math.floor(Math.random() * PALS.length));
          sh.st = 'rise';
        }
      } else if (sh.st === 'rise') {
        sh.t += s;
        const p = Math.min(1, sh.t / sh.dur);
        const e = 1 - Math.pow(1 - p, 2);
        const rx = sh.x0 + (sh.tx - sh.x0) * e;
        const ry = sh.y0 + (sh.ty - sh.y0) * e;
        const rz = sh.z0 + (sh.tz - sh.z0) * e;
        sh.rocket.visible = true;
        sh.rocket.position.set(rx, ry, rz);
        sh.rkMat.opacity = 1.0 * nf;
        // Đuôi sao sáng rực dài 14 đốt bay vút lên trời đêm
        for (let k = 0; k < P.per; k++) {
          if (k < 14) {
            const back = k * 0.032;
            const pb = Math.max(0, p - back), eb = 1 - Math.pow(1 - pb, 2);
            pos.setXYZ(sh.base + k, sh.x0 + (sh.tx - sh.x0) * eb, sh.y0 + (sh.ty - sh.y0) * eb, sh.z0 + (sh.tz - sh.z0) * eb);
            col.setXYZ(sh.base + k, 1.0, 0.90 - k * 0.03, 0.45);
            alp.setX(sh.base + k, (1 - k / 14) * 0.96);
            sz.setX(sh.base + k, 1.15 - k * 0.05);
          } else {
            alp.setX(sh.base + k, 0);
          }
        }
        if (p >= 1) {
          const kk = sh.kieu;
          sh.st = 'burst'; sh.t = 0; sh.crk = 0;
          sh.dur = kk === 1 ? 2.55 : kk === 5 ? 2.15 : (1.78 + Math.random() * 0.42);
          sh.grav = kk === 1 ? 5.2 : kk === 5 ? 4.4 : 3.4;
          sh.drag = kk === 1 ? 0.952 : 0.962;
          sh.rocket.visible = false;
          sh.flash.visible = true;
          sh.flash.position.set(sh.tx, sh.ty, sh.tz);
          const pal = PALS[sh.pal];
          sh.flMat.color.setRGB(pal[0][0], pal[0][1], pal[0][2]);

          const tiltA = (Math.random() - 0.5) * 0.85;
          const ct = Math.cos(tiltA), stA = Math.sin(tiltA);
          const rotY = Math.random() * Math.PI * 2;
          const cy = Math.cos(rotY), sy = Math.sin(rotY);

          for (let h = 0; h < H; h++) {
            sh.hx[h] = sh.tx; sh.hy[h] = sh.ty; sh.hz[h] = sh.tz;
            let vx = 0, vy = 0, vz = 0, scH = 1.25;
            let c = pal[h % pal.length];

            if (kk === 0) {
              // 0. Cúc Đại Đóa: quả cầu khổng lồ nhiều lớp tia dài cực sáng
              const phi = Math.acos(1 - 2 * ((h + 0.5) / H));
              const th = Math.PI * (1 + Math.sqrt(5)) * h;
              const spd = (h < H * 0.25 ? 6.8 : 11.4 + (h % 5) * 0.75);
              vx = Math.sin(phi) * Math.cos(th) * spd;
              vy = Math.cos(phi) * spd + 1.2;
              vz = Math.sin(phi) * Math.sin(th) * spd;
              scH = h < H * 0.25 ? 1.45 : 1.28;
            } else if (kk === 1) {
              // 1. Liễu Vàng Rủ Kamuro: vòm liễu rủ khổng lồ óng ánh vàng kim kéo dài
              const phi = Math.acos(1 - 2 * ((h + 0.5) / H));
              const th = Math.PI * (1 + Math.sqrt(5)) * h;
              const spd = 9.2 + (h % 7) * 0.55;
              vx = Math.sin(phi) * Math.cos(th) * spd;
              vy = Math.cos(phi) * spd + 2.4;
              vz = Math.sin(phi) * Math.sin(th) * spd;
              scH = 1.22;
            } else if (kk === 2) {
              // 2. Hoa Mai / Hoa Đào 5 Cánh + nhụy vàng rực nghiêng về phía người xem
              if (h < 22) {
                const a = (h / 22) * Math.PI * 2;
                const sp = 3.2 + (h % 3) * 0.7;
                vx = Math.cos(a) * sp; vy = Math.sin(a) * sp; vz = (Math.random() - 0.5) * 1.4;
                c = [1.0, 0.94, 0.34]; scH = 1.45;
              } else {
                const u = (h - 22) / (H - 22);
                const a = u * Math.PI * 2;
                const pet = 0.56 + 0.54 * Math.cos(a * 5 - Math.PI * 0.5);
                const sp = 12.2 * pet;
                const lx = Math.cos(a) * sp, ly = Math.sin(a) * sp, lz = (Math.random() - 0.5) * 0.9;
                vx = lx; vy = ly * ct - lz * stA + 0.9; vz = ly * stA + lz * ct;
                scH = 1.38;
              }
            } else if (kk === 3) {
              // 3. Nhị Tầng Đồng Tâm: cầu ngoài cực đại ngọc lam + cầu trong tương phản hồng vàng
              const split = Math.floor(H * 0.64);
              const outer = h < split;
              const cnt = outer ? split : (H - split);
              const idx0 = outer ? h : (h - split);
              const phi = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * ((idx0 + 0.5) / cnt))));
              const th = Math.PI * (1 + Math.sqrt(5)) * idx0;
              const spd = outer ? (12.4 + (idx0 % 4) * 0.55) : (6.0 + (idx0 % 3) * 0.45);
              vx = Math.sin(phi) * Math.cos(th) * spd;
              vy = Math.cos(phi) * spd + 1.0;
              vz = Math.sin(phi) * Math.sin(th) * spd;
              c = outer ? pal[0] : pal[1];
              scH = outer ? 1.34 : 1.48;
            } else if (kk === 4) {
              // 4. Vòng Sao Thổ: vành đai nghiêng sắc nét 56 tia + nhân cầu 40 tia tương phản
              if (h < 56) {
                const a = (h / 56) * Math.PI * 2;
                const rx0 = Math.cos(a) * 12.8, rz0 = Math.sin(a) * 12.8, ry0 = (Math.random() - 0.5) * 0.5;
                vx = rx0; vy = ry0 * ct - rz0 * stA + 1.0; vz = ry0 * stA + rz0 * ct;
                c = pal[0]; scH = 1.38;
              } else {
                const idx0 = h - 56, cnt = H - 56;
                const phi = Math.acos(1 - 2 * ((idx0 + 0.5) / cnt));
                const th = Math.PI * (1 + Math.sqrt(5)) * idx0;
                const spd = 5.4 + (idx0 % 3) * 0.4;
                vx = Math.sin(phi) * Math.cos(th) * spd;
                vy = Math.cos(phi) * spd + 1.0;
                vz = Math.sin(phi) * Math.sin(th) * spd;
                c = pal[1]; scH = 1.44;
              }
            } else if (kk === 5) {
              // 5. Cọ Vàng Nổ Chùm: 12 nhánh cọ rực lửa vươn mạnh rồi nổ chùm lấp lánh giữa chừng!
              const frond = h % 12, tier = Math.floor(h / 12);
              const phi = 0.25 + (frond % 4) * 0.48;
              const th = (frond / 12) * Math.PI * 2 + (frond % 2) * 0.22;
              const spd = 6.2 + tier * 1.15;
              vx = Math.sin(phi) * Math.cos(th) * spd;
              vy = Math.cos(phi) * spd + 2.2;
              vz = Math.sin(phi) * Math.sin(th) * spd;
              scH = 1.55 - tier * 0.06;
            } else if (kk === 6) {
              // 6. Xoắn Ốc Ngân Hà: 2 dải thiên hà xoắn kép tím - lam - trắng tỏa rộng 3D
              const arm = h % 2, u = Math.floor(h / 2) / (H / 2);
              const a = u * Math.PI * 4.5 + arm * Math.PI;
              const sp = 2.8 + u * 10.6;
              const lx = Math.cos(a) * sp, ly = Math.sin(a) * sp, lz = (u - 0.5) * 4.5;
              vx = lx * cy - lz * sy; vy = ly * ct + 1.1; vz = lx * sy + lz * cy;
              scH = 1.15 + u * 0.45;
            } else {
              // 7. Trái Tim Ngũ Sắc Khai Xuân: dáng trái tim đỏ rực + hào quang sao ngũ sắc
              if (h < 60) {
                const t0 = (h / 60) * Math.PI * 2;
                const hx = 16 * Math.pow(Math.sin(t0), 3);
                const hy = 13 * Math.cos(t0) - 5 * Math.cos(2 * t0) - 2 * Math.cos(3 * t0) - Math.cos(4 * t0);
                vx = hx * 0.72; vy = hy * 0.72 + 1.2; vz = (Math.random() - 0.5) * 1.0;
                c = h % 2 === 0 ? [1.0, 0.22, 0.42] : [1.0, 0.72, 0.84];
                scH = 1.48;
              } else {
                const idx0 = h - 60, cnt = H - 60;
                const phi = Math.acos(1 - 2 * ((idx0 + 0.5) / cnt));
                const th = Math.PI * (1 + Math.sqrt(5)) * idx0;
                const spd = 12.6 + (idx0 % 4) * 0.6;
                vx = Math.sin(phi) * Math.cos(th) * spd;
                vy = Math.cos(phi) * spd + 1.0;
                vz = Math.sin(phi) * Math.sin(th) * spd;
                c = pal[idx0 % pal.length];
                scH = 1.24;
              }
            }
            sh.vx[h] = vx; sh.vy[h] = vy; sh.vz[h] = vz;
            sh.hsz[h] = scH;
            sh.cr[h] = c[0]; sh.cg[h] = c[1]; sh.cb[h] = c[2];
            for (let tr = 0; tr < TR; tr++) {
              const idx = sh.base + h * TR + tr;
              pos.setXYZ(idx, sh.tx, sh.ty, sh.tz);
              col.setXYZ(idx, c[0], c[1], c[2]);
              alp.setX(idx, tr === 0 ? 1.0 : 0.0);
              sz.setX(idx, scH * (1 - tr * 0.22));
            }
          }
        }
      } else {
        sh.t += s;
        const p = Math.min(1, sh.t / sh.dur);
        const drag = Math.pow(sh.drag, s * 60);
        const fade = p < 0.52 ? 1 : Math.max(0, (1 - p) / 0.48);

        // Nổ phụ lách tách ở giữa chừng cho pháo Cọ Vàng (kieu === 5)
        if (sh.kieu === 5 && !sh.crk && p > 0.46) {
          sh.crk = 1;
          for (let h = 0; h < H; h++) {
            const a1 = h * 2.39996, a2 = (h % 7) * 0.9;
            sh.vx[h] += Math.cos(a1) * Math.sin(a2) * 5.2;
            sh.vy[h] += Math.cos(a2) * 4.6 + 0.8;
            sh.vz[h] += Math.sin(a1) * Math.sin(a2) * 5.2;
            sh.cr[h] = 1.0; sh.cg[h] = 0.95; sh.cb[h] = 0.65;
          }
        }

        sh.flash.visible = p < 0.36;
        if (sh.flash.visible) {
          const fk = 1 - p / 0.36;
          sh.flMat.opacity = fk * 0.68 * nf;
          sh.flash.scale.setScalar(9.5 + (1 - fk) * 10.5);
          if (lightIdx < P.lights.length) {
            const l = P.lights[lightIdx++];
            l.position.set(sh.tx, sh.ty, sh.tz);
            l.color.copy(sh.flMat.color);
            l.intensity = fk * 14.0 * nf;
          }
        }

        const dtTrail = sh.kieu === 1 ? 0.068 : 0.044;
        for (let h = 0; h < H; h++) {
          sh.vx[h] *= drag;
          sh.vy[h] = sh.vy[h] * drag - sh.grav * s;
          sh.vz[h] *= drag;
          sh.hx[h] += sh.vx[h] * s;
          sh.hy[h] += sh.vy[h] * s;
          sh.hz[h] += sh.vz[h] * s;
          const tw = (sh.kieu === 5 && p > 0.45)
            ? (0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(this.t * 42 + h * 3.7), 2))
            : (p > 0.38 ? (0.52 + 0.48 * Math.sin(this.t * 26 + h * 2.3)) : 1.0);
          const cr = sh.cr[h], cg = sh.cg[h], cb = sh.cb[h];
          for (let tr = 0; tr < TR; tr++) {
            const idx = sh.base + h * TR + tr;
            const lag = tr * dtTrail;
            pos.setXYZ(idx, sh.hx[h] - sh.vx[h] * lag, sh.hy[h] - sh.vy[h] * lag + 0.5 * sh.grav * lag * lag, sh.hz[h] - sh.vz[h] * lag);
            const tK = 1 - tr / TR;
            col.setXYZ(idx, cr, cg * (0.85 + 0.15 * tK), cb * (0.7 + 0.3 * tK));
            alp.setX(idx, fade * tw * tK * (tr === 0 ? 1.0 : 0.78));
            sz.setX(idx, sh.hsz[h] * (1 - tr * 0.22));
          }
        }
        if (p >= 1) {
          sh.st = 'wait';
          sh.wait = 0.42 + Math.random() * 0.85;
          sh.flash.visible = false;
        }
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    alp.needsUpdate = true;
    sz.needsUpdate = true;
  }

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
    const body = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.24, 12, 10)), mBody);
    body.scale.set(1.0, 0.92, 1.05);
    body.position.y = 0.22;
    body.castShadow = true; body.receiveShadow = true;
    const e1 = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.044, 8, 6)), mEye); e1.position.set(-0.085, 0.28, 0.20);
    const e2 = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.044, 8, 6)), mEye); e2.position.set(0.085, 0.28, 0.20);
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
      p.holder.scale.setScalar(0.54);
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

  // Phân loại tập tính địa hình tự nhiên của từng loài thú trên đảo 3D:
  // 'nuoc': bơi/lội trên Ao Làng, Đầm Sen, Sông Làng; 'bay': bay lượn vượt vách núi; 'dat': đi trên nền phẳng & leo bậc thang tránh vách dựng!
  _loaiDiaHinhThu(p) {
    const id = p.id || '', el = p.el || '';
    if (['thung', 'roinuoc', 'thoiloi', 'muc', 'trau', 'rua', 'gieng'].includes(id) || el === 'nuoc') return 'nuoc';
    if (['dieu', 'co', 'vere', 'den', 'matna', 'loa', 'phongdat'].includes(id) || el === 'gio' || el === 'ma') return 'bay';
    return 'dat';
  }

  _ganBacThang(wx, wz) {
    for (let i = 0; i < this._bacThangPts.length; i++) {
      const bt = this._bacThangPts[i];
      if (Math.hypot(wx - bt[0], wz - bt[1]) < 1.25) return true;
    }
    return false;
  }

  _viTriThuTot(x, z, boId = null, giuDuong = true, kieu = 'dat') {
    const wx = daoWX(x), wz = daoWZ(z);
    if (kieu === 'bay') {
      // Thú bay lượn tự do trên mọi địa hình trong phạm vi đảo (chỉ tránh chồng nhau)
      if (Math.abs(x) > 9.4 || z < -6.8 || z > 6.2) return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 2.6) return false;
      }
      return true;
    }
    if (kieu === 'nuoc') {
      // Thú thủy tự do bơi lội khắp 2 hồ lớn thoáng đãng (Ao Làng, Đầm Sen) và Sông Làng!
      const inf = daoNuocInfo(x, z);
      if (!inf.nuoc || inf.loai === 'bien') return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 1.8) return false;
      }
      return true;
    }
    // Thú đất / núi: đứng vững trên đất liền, TUYỆT ĐỐI tránh vách núi dựng đứng (> 36 độ) trừ khi đi đúng trên đường bậc thang!
    if (!datLienAnToan(wx, wz, 0.82, 0.16)) return false;
    const onStairs = this._ganBacThang(wx, wz);
    if (!onStairs && daoDoDoc(x, z) > 0.58) return false;
    for (const v of this.vatDat) {
      if (v.loai === 'bui') continue;
      if (Math.hypot(wx - v.wx, wz - v.wz) < v.r + 0.85) return false;
    }
    if (giuDuong && !onStairs) {
      for (let i = 0; i < this._duongPts.length; i += 2) {
        const dp = this._duongPts[i];
        if (Math.hypot(wx - dp[0], wz - dp[1]) < 1.05) return false;
      }
    }
    for (const o of this.thuDi) {
      if (o.id === boId) continue;
      if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 3.0) return false;
      if (Math.hypot(wx - daoWX(o.gx), wz - daoWZ(o.gz)) < 2.5) return false;
    }
    return true;
  }

  // Kiểm tra cả đoạn đường đi có an toàn không (tránh thú đất băng ngang vách dựng hoặc sông hồ)
  _duongThuAnToan(ax, az, bx, bz, id, kieu) {
    if (kieu === 'bay') return this._viTriThuTot(bx, bz, id, false, 'bay');
    const steps = 5;
    for (let k = 1; k <= steps; k++) {
      const u = k / steps;
      const mx = ax + (bx - ax) * u, mz = az + (bz - az) * u;
      if (!this._viTriThuTot(mx, mz, id, false, kieu)) return false;
    }
    return true;
  }

  // Mặt nước chuẩn cho thú thủy tại (x, z)
  _caoMatNuoc(x, z) {
    const inf = daoNuocInfo(x, z);
    if (inf.loai === 'ao') return this._yAo || Math.max(0.42, daoWY(-2.25, 1.05) + 0.38);
    if (inf.loai === 'sen') return this._ySen || Math.max(0.42, daoWY(3.25, 1.55) + 0.38);
    return Math.max(-0.04, daoWY(x, z) + 0.22);
  }

  dongBoThu(ds) {
    if (!this.mo_) return;
    const chon = ds.slice(0, 8);
    const key = chon.map(p => p.id + '_' + (p.evo || 0) + '_' + (p.el || '')).join(',');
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

    const BAI_DEP = [
      [[-7.3, 3.6], [-5.9, 2.3], [-4.8, 4.7], [-6.4, -1.7], [-2.9, 2.9]],
      [[2.4, 4.0],  [4.9, 2.4],  [6.9, 3.5],  [5.4, 4.8],   [7.5, 0.9]],
      [[4.6, -2.2], [1.4, -3.2], [-2.0, -4.4],[1.4, -5.6],  [2.6, -3.3]],
    ];
    const HO_DEP = [
      [[-1.3, 0.8], [-2.6, 1.4], [-0.1, 2.0], [0.1, 4.2]],
      [[2.7, 1.3],  [4.1, 1.9],  [3.5, 2.3],  [0.2, 0.8]],
      [[2.8, 1.8],  [-1.4, 1.5], [0.0, 1.0],  [4.0, 1.3]],
    ];
    const demV = [0, 0, 0];

    chon.forEach((p, idx) => {
      const q = p.que == null ? 0 : p.que;
      const kieu = this._loaiDiaHinhThu(p);
      const b = DAO_BAI[q] || DAO_BAI[0];
      const presets = kieu === 'nuoc' ? (HO_DEP[q] || HO_DEP[0]) : (BAI_DEP[q] || BAI_DEP[0]);
      let x = presets[demV[q] % presets.length][0], z = presets[demV[q] % presets.length][1];
      demV[q]++;
      if (!this._viTriThuTot(x, z, p.id, kieu === 'dat', kieu)) {
        let found = false;
        if (kieu === 'nuoc') {
          for (const pt of presets) {
            if (this._viTriThuTot(pt[0], pt[1], p.id, false, 'nuoc')) { x = pt[0]; z = pt[1]; found = true; break; }
          }
          if (!found) { x = daoSuoiX(1.2 + idx * 0.45); z = 1.2 + idx * 0.45; found = true; }
        } else {
          for (let tr = 0; tr < 48; tr++) {
            const rx = b.x0 + 0.5 + ((tr * 19 + idx * 7) % 37) / 37 * (b.x1 - b.x0 - 1.0);
            const rz = b.z0 + 0.5 + ((tr * 13 + idx * 11) % 31) / 31 * (b.z1 - b.z0 - 1.0);
            if (this._viTriThuTot(rx, rz, p.id, tr < 24, kieu)) { x = rx; z = rz; found = true; break; }
          }
          if (!found) {
            for (let tr = 0; tr < 36; tr++) {
              const rx = b.x0 + 0.5 + ((tr * 17 + idx * 5) % 29) / 29 * (b.x1 - b.x0 - 1.0);
              const rz = b.z0 + 0.5 + ((tr * 11 + idx * 3) % 23) / 23 * (b.z1 - b.z0 - 1.0);
              if (datLienAnToan(daoWX(rx), daoWZ(rz), 0.7, 0.16) && daoDoDoc(rx, rz) < 0.85) { x = rx; z = rz; break; }
            }
          }
        }
      }
      const wx = daoWX(x), wz = daoWZ(z);
      const wy = kieu === 'nuoc' ? this._caoMatNuoc(x, z) : Math.max(0.24, daoWY(x, z));

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      // Thú thủy có vòng gợn sóng nước dưới thân; thú đất & thú bay có bóng tiếp đất mềm tỉ lệ gọn gàng theo đảo lớn
      let bong = null, vongNuoc = null;
      if (kieu === 'nuoc') {
        const vMat = this._m(new THREE.MeshBasicMaterial({ color: 0xe6ffff, transparent: true, opacity: 0.58, side: THREE.DoubleSide, depthWrite: false }));
        vongNuoc = new THREE.Mesh(this._g(new THREE.RingGeometry(0.24, 0.36, 24)), vMat);
        vongNuoc.rotation.x = -Math.PI / 2;
        vongNuoc.position.y = 0.03;
        grp.add(vongNuoc);
      } else {
        bong = new THREE.Mesh(
          this._g(new THREE.PlaneGeometry(0.72, 0.72)),
          this._m(new THREE.MeshBasicMaterial({ map: this.bongTex, transparent: true, opacity: kieu === 'bay' ? 0.54 : 0.86, depthWrite: false }))
        );
        bong.rotation.x = -Math.PI / 2;
        bong.position.y = 0.05;
        grp.add(bong);
      }

      const holder = new THREE.Group();
      holder.position.y = kieu === 'bay' ? 1.15 : 0;
      grp.add(holder);
      this.s.add(grp);

      const rec = {
        id: p.id, evo: p.evo || 0, que: q, el: p.el || '', kieu,
        x, z, wx, wz, wy, gx: x, gz: z,
        cho: 0.6 + (idx % 4) * 0.55,
        buoc: idx * 1.3,
        nhay: 0,
        yaw: 20 + idx * 45,
        grp, holder, bong, vongNuoc, con: null, tam: null,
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
    if (this.songVenU) lerpCol(this.songVenU.uFoam.value, tr.foam);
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
    const tyW = Math.max(0.3, daoWY(this.c.tx, this.c.tz)) * 0.82 + 0.45;
    const camD = this.c.dist * 1.58;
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

    const moL = st.mo || [];
    const quaL = st.qua || [];
    const hasMo = Array.isArray(st.mo) && st.mo.length >= 12;
    for (let i = 0; i < 12; i++) this._moAi[i] = hasMo ? !!moL[i] : true;
    this._moVung[0] = true;
    this._moVung[1] = hasMo ? !!(moL[4] || moL[5] || moL[6] || moL[7]) : true;
    this._moVung[2] = hasMo ? !!(moL[8] || moL[9] || moL[10] || moL[11]) : true;
    this._daMo = st.daMo != null ? !!st.daMo : true;

    if (this.datU) {
      this.datU.uT.value = this.t;
      this.datU.uNight.value = nf;
    }
    if (this.songVenU) {
      this.songVenU.uT.value = this.t;
      this.songVenU.uNight.value = nf;
    }
    if (this.thacU) {
      this.thacU.uT.value = this.t;
      this.thacU.uNight.value = nf;
    }
    for (const nu of this.nuocUniforms) {
      nu.uT.value = this.t;
      nu.uNight.value = nf;
    }

    for (const d of this.denVung) {
      const okL = (d.da ? this._daMo : this._moVung[d.v != null ? d.v : 0]);
      const flk = 1 + Math.sin(this.t * d.spd + d.ph) * d.amp + Math.sin(this.t * d.spd * 1.9 + d.ph) * (d.amp * 0.45);
      d.light.intensity = okL ? (d.dayI * df + d.nightI * nf) * flk : 0;
    }
    for (const q of this.quangDem) {
      const okQ = q.da ? this._daMo : this._moVung[q.v != null ? q.v : 0];
      const op = okQ ? (q.opDay * df + q.opNight * nf) : 0;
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
      this.daVongDem.visible = nf > 0.05 && this._daMo;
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
      dt0.grp.visible = nf > 0.12 && !!this._moVung[dt0.v];
      if (!dt0.grp.visible) continue;
      const p = (this.t * dt0.spd + dt0.ph) % 1;
      const al = Math.sin(p * Math.PI) * nf;
      dt0.grp.position.set(
        dt0.x0 + Math.sin(this.t * 0.9 + dt0.ph * 12) * 0.9,
        dt0.yBase + p * 13.5,
        dt0.z0 + Math.cos(this.t * 0.7 + dt0.ph * 9) * 0.7
      );
      dt0.grp.scale.setScalar(Math.max(0.05, al * 1.08));
      dt0.halMat.opacity = al * 0.94;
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
      hd.grp.visible = nf > 0.15 && !!this._moVung[hd.v];
      if (!hd.grp.visible) continue;
      if (hd.kieu === 'song') {
        const p = (this.t * hd.spd + hd.ph) % 1;
        const zl = -1.2 + p * 7.2;
        const xl = daoSuoiX(zl) + hd.off * 0.35;
        const yw = Math.max(-0.04, daoWY(xl, zl) + 0.24);
        hd.grp.position.set(daoWX(xl), yw + Math.sin(this.t * 2.8 + hd.ph * 9) * 0.03, daoWZ(zl));
        hd.grp.scale.setScalar((0.78 + 0.24 * nf) * Math.sin(p * Math.PI));
      } else {
        const a = this.t * hd.spd + hd.ang;
        hd.grp.position.set(hd.cx + Math.cos(a) * hd.rad, hd.y0 + Math.sin(this.t * 2.5 + hd.ang) * 0.03, hd.cz + Math.sin(a) * hd.rad * 0.78);
        hd.grp.scale.setScalar(0.85 + 0.25 * nf);
      }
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
      bp.setY(i, this.bienY0[i] + Math.sin(this.t * 1.5 + bx * 0.14 + bz * 0.12) * 0.09);
    }
    bp.needsUpdate = true;
    this.bienLapMat.uniforms.uT.value = this.t;
    for (const sb of this.songBo) {
      if (sb.loai === 'ao') {
        const p = (this.t * 0.42 + sb.ph) % 1;
        sb.mesh.scale.setScalar(0.55 + p * 1.15); // tối đa 1.7 * 0.82 = 1.39 < bán kính hồ 2.35!
        sb.mat.opacity = Math.sin(p * Math.PI) * (0.34 + 0.16 * nf);
      } else if (sb.loai === 'karst') {
        const k = sb.base * (0.94 + 0.1 * Math.sin(this.t * 1.8 + sb.ph));
        sb.mesh.scale.set(k, 1, k * 0.9);
      } else {
        sb.mesh.scale.setScalar(sb.base * (0.92 + 0.12 * Math.sin(this.t * 2.4 + sb.ph)));
      }
    }

    // Màu mây mù 3D thay đổi theo ngày/đêm (trắng kem nắng ấm ban ngày, lam bạc huyền ảo ban đêm)
    const fogHex = nf > 0.5 ? 0x455888 : 0xf2f7fc;
    const isXua = (k, id) => this.xuaList.some(x => x.k === k && x.id === id);

    for (let i = 0; i < this.moc.length; i++) {
      const open = !!moL[i], done = !!quaL[i];
      const fg = this.suong[i];
      const xuaI = isXua('ai', i);
      if (fg.userData.mat) fg.userData.mat.color.lerp(new THREE.Color(fogHex), 0.12);
      if (!xuaI) {
        const want = open ? 0 : 1;
        const cur = fg.scale.x + (want - fg.scale.x) * Math.min(1, s * 6);
        fg.scale.setScalar(cur);
        fg.visible = cur > 0.03;
        if (fg.visible) {
          fg.rotation.y = this.t * 0.16 + i;
          fg.position.y = Math.sin(this.t * 1.3 + i) * 0.12;
        }
      }
      // Ẩn đạo cụ động của ải khi đang nằm kín trong mây mù chưa mở
      this.moc[i].prop.visible = open || xuaI;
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

    // Mây mù che Cây Đa khi chưa mở khóa (S.clear < DA_MO)
    if (this.suongDa) {
      if (this.suongDa.userData.mat) this.suongDa.userData.mat.color.lerp(new THREE.Color(fogHex), 0.12);
      if (!isXua('da', 'da')) {
        const wantD = this._daMo ? 0 : 1;
        const curD = this.suongDa.scale.x + (wantD - this.suongDa.scale.x) * Math.min(1, s * 6);
        this.suongDa.scale.setScalar(curD);
        this.suongDa.visible = curD > 0.03;
        if (this.suongDa.visible) {
          this.suongDa.rotation.y = this.t * 0.14;
          this.suongDa.position.y = Math.sin(this.t * 1.2) * 0.14;
        }
      }
    }
    // Biển mây mù 3D bao phủ trọn vùng chưa mở khóa (Vùng 1 Vịnh Nồm & Vùng 2 Đỉnh Sấm Khan)
    for (let v = 1; v <= 2; v++) {
      const vg = this.suongVung[v];
      if (!vg) continue;
      if (vg.userData.mat) vg.userData.mat.color.lerp(new THREE.Color(fogHex), 0.12);
      if (!isXua('vung', v)) {
        const wantV = this._moVung[v] ? 0 : 1;
        const curV = vg.scale.x + (wantV - vg.scale.x) * Math.min(1, s * 5);
        vg.scale.setScalar(curV);
        vg.visible = curV > 0.03;
        if (vg.visible) {
          vg.position.y = Math.sin(this.t * 0.9 + v * 2.1) * 0.18;
        }
      }
    }
    // Chạy hoạt ảnh xua tan mây mù 3D & luồng nắng mở vùng
    this._buocXuaMay(s);

    // Trang trí Tết 3D theo từng vùng (chỉ hiện vùng đã mở, ánh đèn lồng & pháo hoa rực sáng về đêm, cánh hoa bay rợp trời ban ngày!)
    for (let v = 0; v < 3; v++) {
      if (this.tetVung[v]) this.tetVung[v].visible = !!this._moVung[v] || isXua('vung', v);
    }
    this.nangCapDaoAsset3D();
    // Đàn Cá Koi & Cá Vàng 3D bơi lượn sinh động trong lòng hồ rộng Ao Làng & Đầm Sen
    for (const k of this.caKoi) {
      k.mesh.visible = !!this._moVung[k.v];
      if (!k.mesh.visible) continue;
      const a = this.t * k.spd + k.ang;
      const x = k.cx + Math.cos(a) * k.rad, z = k.cz + Math.sin(a) * k.rad * 0.80;
      const vx = -Math.sin(a) * k.rad * k.spd, vz = Math.cos(a) * k.rad * 0.80 * k.spd;
      k.mesh.position.set(x, k.y0 + Math.sin(this.t * 3.2 + k.ph) * 0.03, z);
      k.mesh.rotation.y = Math.atan2(vx, vz) + Math.sin(this.t * 7.5 + k.ph) * 0.14;
    }
    // Đàn Vịt Nước 3D bơi uốn lượn nhẹ nhàng trên 2 hồ lớn
    for (const vt of this.vitHo) {
      vt.mesh.visible = !!this._moVung[vt.v];
      if (!vt.mesh.visible) continue;
      const a = this.t * vt.spd + vt.ang;
      const x = vt.cx + Math.cos(a) * vt.rad, z = vt.cz + Math.sin(a * 1.15) * vt.rad * 0.72;
      const vx = -Math.sin(a) * vt.rad * vt.spd, vz = Math.cos(a * 1.15) * vt.rad * 0.72 * vt.spd * 1.15;
      vt.mesh.position.set(x, vt.y0 + Math.sin(this.t * 3.4 + vt.ph) * 0.035, z);
      vt.mesh.rotation.y = Math.atan2(vx, vz);
      vt.mesh.rotation.z = Math.sin(this.t * 3.8 + vt.ph) * 0.07;
    }
    // Thuyền chèo gỗ bập bềnh theo sóng hồ
    for (const th of this.thuyenHo) {
      th.mesh.visible = !!this._moVung[th.v];
      if (!th.mesh.visible) continue;
      th.mesh.position.y = th.y0 + Math.sin(this.t * 1.8 + th.ph) * 0.04;
      th.mesh.rotation.y = th.ry0 + Math.sin(this.t * 0.7 + th.ph) * 0.08;
      th.mesh.rotation.z = Math.sin(this.t * 1.5 + th.ph) * 0.055;
      th.mesh.rotation.x = Math.cos(this.t * 1.3 + th.ph) * 0.035;
    }
    // Cỏ lau sậy ven bờ hồ đung đưa theo gió
    for (const l of this.lauHo) {
      l.mesh.visible = !!this._moVung[l.v];
      if (!l.mesh.visible) continue;
      l.mesh.rotation.z = Math.sin(this.t * 2.1 + l.ph) * 0.09;
    }
    for (const dm of this.tetDenMat) {
      dm.mat.emissiveIntensity = dm.dayI * df + dm.nightI * nf * (0.9 + 0.12 * Math.sin(this.t * 3.8));
    }
    for (const th of this.tetHoat) {
      if (!this._moVung[th.v]) continue;
      if (th.k === 'den') {
        if (!th.fixed) th.obj.rotation.z = Math.sin(this.t * 2.3 + th.ph) * 0.15;
        if (th.hal) {
          th.hal.visible = nf > 0.12;
          if (th.hal.visible) th.halMat.opacity = nf * (0.82 + 0.16 * Math.sin(this.t * 3.6 + th.ph));
        }
      } else if (th.k === 'co') {
        th.obj.rotation.y = Math.sin(this.t * 4.8 + th.ph) * 0.36;
        th.obj.rotation.z = Math.cos(this.t * 3.6 + th.ph) * 0.12;
      } else if (th.k === 'lua') {
        const sc = (0.72 + nf * 0.65) * (0.86 + 0.22 * Math.sin(this.t * 11 + th.ph));
        th.obj.scale.set(0.92 + 0.12 * Math.cos(this.t * 8 + th.ph), sc, 0.92);
      }
    }
    // Cánh hoa Đào / Hoa Mai / Đào Rừng bay nhẹ trong nắng ban ngày theo từng vùng đã mở
    if (this.hoaBay) {
      const H = this.hoaBay;
      H.mesh.visible = df > 0.12;
      H.mat.uniforms.uOp.value = df * 0.92;
      if (H.mesh.visible) {
        const hp = H.geo.attributes.position;
        for (let i = 0; i < H.info.length; i++) {
          const inf = H.info[i], b = DAO_BAI[inf.v];
          if (!this._moVung[inf.v]) { hp.setY(i, -50); continue; }
          let x = hp.getX(i) / DAO_W, y = hp.getY(i), z = hp.getZ(i) / DAO_W;
          x += (Math.sin(this.t * 1.1 + inf.ph) * 0.38 + (inf.v === 1 ? -0.22 : 0.18)) * s * inf.sp;
          z += Math.cos(this.t * 0.9 + inf.ph * 1.4) * 0.28 * s * inf.sp;
          y -= s * (0.58 + (inf.v === 2 ? 0.22 : 0)) * inf.sp;
          const gnd = Math.max(0.3, daoWY(x, z));
          if (y < gnd + 0.2 || y > gnd + 7.5 || x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1) {
            x = b.x0 + ((i * 61 + this.t * 9) % 100) / 100 * (b.x1 - b.x0);
            z = b.z0 + ((i * 37 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
            y = Math.max(0.4, daoWY(x, z)) + 4.8 + (i % 5) * 0.45;
          }
          hp.setXYZ(i, daoWX(x), y, daoWZ(z));
        }
        hp.needsUpdate = true;
      }
    }
    // Pháo Hoa 3D đa sắc bắn rực rỡ trên bầu trời đêm (chỉ hiện ở ban đêm!)
    this._buocPhao3D(s, nf);

    const curI = st.cur != null ? st.cur : 0;
    const mc = this.moc[curI];
    if (mc && this.goi) {
      this.goi.g.visible = true;
      this.goi.g.position.set(mc.wx, mc.wy, mc.wz);
      this.goi.vong.position.y = mc.yRing || 0.24;
      const sc = 0.92 + 0.14 * Math.sin(this.t * 4.2);
      this.goi.vong.scale.setScalar(sc);
      this.goi.sao.position.y = 3.85 + Math.sin(this.t * 3.4) * 0.26;
      this.goi.sao.rotation.y = this.t * 2.1;
    }

    if (this.daDen) {
      this.daDen.visible = !!st.daMo;
      this.daDen.scale.setScalar(0.92 + 0.14 * Math.sin(this.t * 2.8));
    }
    if (this.batPos && this.batPos.non) {
      this.batPos.non.position.y = 0.65 + Math.abs(Math.sin(this.t * 2.2)) * 0.1;
    }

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

    if (this._moVung[2]) {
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
    } else {
      this.setLoe = 0;
      this.setDen.intensity = 0;
      if (this.setTia) this.setTia.material.opacity = 0;
    }

    this.nangCapThu3D();
    for (const p of this.thuDi) {
      p.grp.visible = !!this._moVung[p.que];
      if (!p.grp.visible) continue;
      if (p.nhay > 0) p.nhay = Math.max(0, p.nhay - s * 2.1);
      const dx = p.gx - p.x, dz = p.gz - p.z, d = Math.hypot(dx, dz);
      let hop = 0, nghieng = 0, pitchT = 0;

      if (d > 0.08) {
        const sp = (p.kieu === 'bay' ? 0.85 : p.kieu === 'nuoc' ? 0.42 : 0.48) * s;
        const k = Math.min(1, sp / d);
        const nx = p.x + dx * k, nz = p.z + dz * k;
        if (this._viTriThuTot(nx, nz, p.id, false, p.kieu)) {
          const prevY = p.wy;
          p.x = nx; p.z = nz;
          const tgtYaw = Math.atan2(dx, dz) * (180 / Math.PI);
          const diff = ((tgtYaw - p.yaw + 540) % 360) - 180;
          p.yaw += diff * Math.min(1, s * 6.5);
          p.buoc += s * (p.kieu === 'bay' ? 4.5 : p.kieu === 'nuoc' ? 5.2 : 9.2);

          if (p.kieu === 'bay') {
            nghieng = Math.max(-18, Math.min(18, -diff * 0.35)); // nghiêng cánh khi lượn vòng
          } else if (p.kieu === 'nuoc') {
            hop = Math.sin(p.buoc) * 0.04; // bồng bềnh trên sóng nước
            nghieng = Math.sin(p.buoc * 0.8) * 5.0;
          } else {
            const onStairs = this._ganBacThang(daoWX(nx), daoWZ(nz));
            const newY = Math.max(0.24, daoWY(nx, nz));
            const dh = newY - prevY;
            hop = Math.abs(Math.sin(p.buoc)) * (onStairs ? 0.16 : 0.09);
            nghieng = Math.sin(p.buoc) * (onStairs ? 6.5 : 4.2);
            pitchT = Math.max(-18, Math.min(18, -dh * 110));
          }
        } else {
          p.gx = p.x; p.gz = p.z; p.cho = 0.45;
        }
      } else {
        p.cho -= s;
        if (p.cho <= 0) {
          const b = DAO_BAI[p.que] || DAO_BAI[0];
          for (let tr0 = 0; tr0 < 18; tr0++) {
            const ang = Math.random() * Math.PI * 2;
            const rad = p.kieu === 'bay' ? (1.4 + Math.random() * 2.4) : p.kieu === 'nuoc' ? (0.45 + Math.random() * 1.1) : (0.75 + Math.random() * 1.5);
            const nx = Math.min(b.x1 - 0.4, Math.max(b.x0 + 0.4, p.x + Math.cos(ang) * rad));
            const nz = Math.min(b.z1 - 0.4, Math.max(b.z0 + 0.4, p.z + Math.sin(ang) * rad));
            if (this._duongThuAnToan(p.x, p.z, nx, nz, p.id, p.kieu)) {
              p.gx = nx; p.gz = nz; break;
            }
          }
          p.cho = p.kieu === 'bay' ? (0.5 + Math.random() * 1.1) : (1.5 + Math.random() * 2.2);
        }
      }
      const nhayH = p.nhay > 0 ? Math.sin(p.nhay * Math.PI) * (p.kieu === 'nuoc' ? 0.72 : 0.62) : 0;
      p.wx = daoWX(p.x); p.wz = daoWZ(p.z);
      p.wy = p.kieu === 'nuoc' ? this._caoMatNuoc(p.x, p.z) : Math.max(0.24, daoWY(p.x, p.z));
      p.grp.position.set(p.wx, p.wy, p.wz);

      if (p.kieu === 'bay') {
        const hoverH = 1.15 + Math.sin(this.t * 2.4 + p.buoc * 0.4) * 0.24;
        p.holder.position.y = hoverH + nhayH;
        if (p.bong) p.bong.scale.setScalar(0.85 - Math.sin(this.t * 2.4 + p.buoc * 0.4) * 0.12);
      } else if (p.kieu === 'nuoc') {
        p.holder.position.y = -0.04 + hop + nhayH;
        if (p.vongNuoc) {
          const rp = (this.t * 0.65 + p.buoc * 0.15) % 1;
          p.vongNuoc.scale.setScalar(0.75 + rp * 0.95);
          p.vongNuoc.material.opacity = Math.sin(rp * Math.PI) * 0.62;
        }
      } else {
        p.holder.position.y = hop + nhayH;
      }

      if (p.con) {
        p.con.yaw = p.yaw + (p.nhay > 0 ? (1 - p.nhay) * 360 : 0);
        p.con.ng[2] = nghieng;
        if (p.kieu === 'dat') p.con.ng[0] = pitchT * 0.4;
        p.con.buoc(ms);
      } else if (p.tam) {
        p.holder.rotation.y = p.yaw * (Math.PI / 180);
        p.holder.rotation.z = nghieng * (Math.PI / 180);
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
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.wx, m.wy + (m.loai === 'ao' || m.loai === 'sen' ? 1.35 : 2.35), m.wz, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.wx, this.daPos.wy + 3.5, this.daPos.wz, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.wx, this.batPos.wy + 1.45, this.batPos.wz, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.wx, p.wy + (p.kieu === 'bay' ? 1.55 : 0.58), p.wz, vw, vh)));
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
    this.songBo = []; this.nuocMats = []; this.nuocUniforms = []; this.trang = null; this.saoBang = null;
    this._bienMats = []; this.vatDat = []; this._duongPts = []; this._tuyenDuong = [];
    this._sanNha = []; this._sanGach = []; this._senPts = [];
    this.datU = null; this.songVenU = null; this.thacU = null;
    this.suongDa = null; this.suongVung = [null, null, null]; this.suongMat = null;
    this.xuaList = []; this.xuaFx = []; this.tetVung = [null, null, null];
    this.tetHoat = []; this.tetDenMat = []; this.tetHero = null;
    this.hoaBay = null; this.phao3D = null;
    this._bacThangPts = []; this.caKoi = []; this.vitHo = []; this.thuyenHo = []; this.lauHo = []; this.asset3D = [];
  }
}
