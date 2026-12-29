// ===== Bản đồ sống 3D (v2.6): Hòn đảo dân gian Việt Nam đất nặn mở rộng quy mô lớn =====
// Địa hình phân tầng (núi non trập trùng, sông hồ uốn lượn, ruộng bậc thang, đường làng & khu dân cư),
// cây đa/cây đề rễ bạnh rễ phụ nhiều tầng tán, bụi tre đốt lá, kiến trúc đình/chùa/cổng làng/chợ quê/cầu ngói kèm hoành phi câu đối lớn,
// linh thú 3D đất nặn thật di chuyển trên mặt đất y=0, ánh sáng dân gian rực rỡ trong trẻo ban ngày & lung linh ban đêm.

const DAO_W = 1.9;  // hệ số mở rộng mặt bằng đảo (~3.6x diện tích thực, vẫn giữ tọa độ logic gọn trong biên camera chuẩn)
const DAO_H = 1.38; // hệ số nâng chiều sâu địa hình núi non - thung lũng
const daoWX = x => x * DAO_W;
const daoWZ = z => z * DAO_W;

const DAO_AI = [
  // Vùng 0: Bãi Sương (tây nam — làng quê lúa nước, cổng tre, nhà tranh, cổng tam quan gạch đỏ, thủy đình ao làng)
  { i: 0, a: 0, x: -7.8, z: 4.7, loai: 'co',    ten: 'BỜ CỎ',     cd: ['CỎ XANH ĐÓN GIÓ', 'LÀNG QUÊ AN HÒA'] },
  { i: 1, a: 0, x: -5.6, z: 2.2, loai: 'ruong', ten: 'RUỘNG CẠN', cd: ['LÚA VÀNG TRĨU HẠT', 'NHÀ TRANH ẤM LÒNG'] },
  { i: 2, a: 0, x: -3.5, z: 4.6, loai: 'cong',  ten: 'CỔNG GẠCH', cd: ['TAM QUAN RẠNG RỠ', 'MỞ LỐI VÀO LÀNG'] },
  { i: 3, a: 0, x: -1.8, z: 1.4, loai: 'ao',    ten: 'AO LÀNG',   cd: ['THỦY ĐÌNH SOI BÓNG', 'BẾN NƯỚC QUÊ XƯA'], boss: 1 },
  // Vùng 1: Vịnh Nồm (đông nam — bến nước guồng tre, chùa đầm sen, đại đình & phố chợ quê, cầu ngói cổ)
  { i: 4, a: 1, x: 1.3,  z: 4.8, loai: 'lay',   ten: 'BÃI LẦY',   cd: ['BẾN NƯỚC GUỒNG QUAY', 'LAU SẬY DẬP DÌU'] },
  { i: 5, a: 1, x: 3.8,  z: 2.4, loai: 'sen',   ten: 'ĐẦM SEN',   cd: ['SEN THƠM ĐẦM NGỌC', 'CHÙA CỔ AN NHIÊN'] },
  { i: 6, a: 1, x: 6.0,  z: 4.5, loai: 'dinh',  ten: 'SÂN ĐÌNH',  cd: ['ĐÌNH LÀNG HỘI MỞ', 'CHỢ QUÊ ĐÔNG VUI'] },
  { i: 7, a: 1, x: 7.9,  z: 0.4, loai: 'cau',   ten: 'CẦU GIÓ',   cd: ['CẦU NGÓI NỐI BỜ', 'GIÓ NỒM LỒNG LỘNG'], boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan (phía bắc — sơn môn vách đá, cổ miếu rừng than, chùa ba tầng đường mây, đền thượng đỉnh sấm)
  { i: 8, a: 2, x: 4.8,  z: -2.3, loai: 'vach', ten: 'VÁCH DÊ',   cd: ['SƠN MÔN VÁCH ĐÁ', 'BẬC THANG LÊN NGÀN'] },
  { i: 9, a: 2, x: 1.7,  z: -3.3, loai: 'than', ten: 'RỪNG THAN', cd: ['LÒ RÈN RỰC LỬA', 'CỔ MIẾU NGÀN NĂM'] },
  { i: 10,a: 2, x: -2.2, z: -4.6, loai: 'may',  ten: 'ĐƯỜNG MÂY', cd: ['CHÙA MÂY THANH TỊNH', 'CHUÔNG ĐỒNG VANG XA'] },
  { i: 11,a: 2, x: 1.3,  z: -6.3, loai: 'sam',  ten: 'ĐỈNH SẤM',  cd: ['ĐỀN THƯỢNG UY NGHI', 'SẤM DẬY TRỜI NAM'], boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -5.6, z: -2.1, a: 0, ten: 'CÂY ĐA' },
  bat: { id: 'bat', x: -1.1, z: 5.4,  a: 0, ten: 'TRỐN TÌM' },
};
const DAO_VUNG = [
  { x: -4.9, z: 3.1,  dist: 16.5 }, // Bãi Sương
  { x: 4.6,  z: 3.1,  dist: 16.5 }, // Vịnh Nồm
  { x: 1.2,  z: -4.2, dist: 16.5 }, // Đỉnh Sấm Khan
];
const DAO_BAI = [
  { x0: -8.3, x1: -2.2, z0: 1.0,  z1: 5.4 },
  { x0: 1.1,  x1: 7.4,  z0: 0.6,  z1: 5.2 },
  { x0: -3.2, x1: 5.4,  z0: -6.1, z1: -1.8 },
];

// Dòng sông làng uốn lượn từ khe núi bắc chảy xuống giữa đảo, phân ranh mềm mại giữa Bãi Sương và Vịnh Nồm
function daoSuoiX(z) {
  return -0.22 + Math.sin(z * 0.56 + 0.35) * 0.62 + Math.cos(z * 0.28) * 0.16;
}

// Địa hình hòn đảo phân tầng sâu rõ rệt (đồng bằng, ruộng bậc thang, sông hồ trũng, thung lũng, dãy núi bắc trập trùng)
function daoCao(x, z) {
  const g = (cx, cz, rx, rz) => {
    const dx = (x - cx) / rx, dz = (z - cz) / rz;
    return Math.exp(-(dx * dx + dz * dz));
  };
  let m =
    g(-5.3, 2.8,  5.9, 4.7) * 1.24 +
    g(4.7,  2.6,  6.0, 4.7) * 1.18 +
    g(0.6, -4.4,  7.4, 4.8) * 1.46 +
    g(0.0,  0.8,  5.4, 4.0) * 0.78 +
    g(-5.6, -2.1, 3.8, 3.3) * 1.04 +
    g(7.9,  0.4,  2.9, 2.6) * 0.74 +
    g(-1.1, 5.4,  2.5, 2.2) * 0.55;
  if (m < 0.32) return -0.95 + (m / 0.32) * 0.9;
  let h = (m - 0.32) * 1.12;

  // Dãy núi non trập trùng nhiều tầng phía bắc (Đỉnh Sấm Khan + các đỉnh phụ ôm cánh cung tạo chiều sâu kỳ vĩ)
  const nenNui = g(0.9, -5.0, 6.2, 3.7);
  h += nenNui * 1.95;
  h += g(1.3,  -6.3, 2.4, 2.1) * 1.38; // Đỉnh Sấm trung tâm
  h += g(-2.2, -4.6, 2.1, 1.9) * 0.72; // sườn Chùa Đường Mây
  h += g(4.8,  -2.3, 1.9, 1.8) * 0.45; // vách núi Vách Dê
  // Các ngọn núi phụ trập trùng rìa bắc ngoài vòng ải
  h += g(-5.2, -6.2, 2.4, 2.1) * 2.55;
  h += g(-1.2, -7.8, 2.6, 2.0) * 2.75;
  h += g(4.9,  -6.6, 2.7, 2.2) * 2.95;
  h += g(7.4,  -4.2, 2.2, 2.0) * 2.15;
  h += g(-8.1, -3.7, 2.1, 2.0) * 1.65;

  // Phân bậc nhẹ cho vùng ruộng bậc thang quanh Ruộng Cạn (tây nam)
  const ruongW = g(-6.2, 2.1, 2.3, 1.8);
  if (ruongW > 0.28) {
    const bac = Math.floor(h * 4.2) / 4.2;
    h = h * (1 - ruongW * 0.55) + bac * (ruongW * 0.55);
  }

  // Gợn đồi đất nặn mềm mại
  h += Math.sin(x * 0.58 + z * 0.42) * 0.075 + Math.cos(x * 0.36 - z * 0.68) * 0.055;

  // Khoét lòng hồ Ao Làng, Đầm Sen và dòng Sông Làng uốn lượn
  h -= g(-1.8, 1.4, 1.35, 1.12) * 0.68;
  h -= g(3.8,  2.4, 1.45, 1.18) * 0.64;
  if (z > -2.3 && z < 6.5) {
    const ds = Math.abs(x - daoSuoiX(z));
    const rong = 0.66 + (z > 4.2 ? (z - 4.2) * 0.14 : 0);
    if (ds < rong) h -= Math.pow(1 - ds / rong, 1.4) * 0.42;
  }
  return Math.max(-0.95, h);
}

const daoWY = (x, z) => daoCao(x, z) * DAO_H;

// Bầu trời & ánh sáng: ban ngày rực rỡ tươi sáng kiểu tranh dân gian với độ tương phản rõ nét, ban đêm xanh sâu lung linh ánh đèn
function daoTroi(gio, dem) {
  if (dem) {
    return {
      sky: 0x050a1e, fog: 0x091330, sea: 0x061230, foam: 0x4f7cc4,
      hSky: 0x4d70cc, hGnd: 0x160c2e, hI: 0.58,
      sCol: 0x8ebaff, sI: 1.02, sPos: [18, 26, -14],
      rimCol: 0x6280e8, rimI: 0.64,
      stars: 1.0, lantern: 1.9, night: 1.0, fogA: 0.84,
      rayCol: 0x7db2ff, rayOp: 0.22,
    };
  }
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) {
    return {
      sky: 0x89dcfa, fog: 0xc2effc, sea: 0x199ec6, foam: 0xf4fcfb,
      hSky: 0xe6f9ff, hGnd: 0xb88c52, hI: 1.55,
      sCol: 0xffe29c, sI: 3.1, sPos: [26, 22, 16],
      rimCol: 0xfff0c4, rimI: 0.58,
      stars: 0.0, lantern: 0.08, night: 0.0, fogA: 0.86,
      rayCol: 0xffe49c, rayOp: 0.26,
    };
  }
  if (g >= 9 && g < 16) {
    return {
      sky: 0x4ec4f5, fog: 0x9ce2fa, sea: 0x128fc0, foam: 0xf8fefe,
      hSky: 0xeefbff, hGnd: 0xb6864c, hI: 1.62,
      sCol: 0xfff5d4, sI: 3.35, sPos: [-16, 31, 19],
      rimCol: 0xc4f0ff, rimI: 0.6,
      stars: 0.0, lantern: 0.0, night: 0.0, fogA: 0.85,
      rayCol: 0xfff2ba, rayOp: 0.28,
    };
  }
  if (g >= 16 && g < 19) {
    return {
      sky: 0xf2a458, fog: 0xf8c694, sea: 0x2482a8, foam: 0xffe4c4,
      hSky: 0xffe0b5, hGnd: 0x9c683f, hI: 1.48,
      sCol: 0xffb65e, sI: 3.15, sPos: [-28, 18, 16],
      rimCol: 0xffce84, rimI: 0.68,
      stars: 0.0, lantern: 0.25, night: 0.04, fogA: 0.84,
      rayCol: 0xffc876, rayOp: 0.34,
    };
  }
  return {
    sky: 0x76c2ea, fog: 0xbce0f4, sea: 0x1a88b4, foam: 0xf2fafc,
    hSky: 0xdcf2ff, hGnd: 0xa87e4c, hI: 1.54,
    sCol: 0xffdc92, sI: 3.05, sPos: [22, 24, 16],
    rimCol: 0xffe6b6, rimI: 0.56,
    stars: 0.0, lantern: 0.16, night: 0.0, fogA: 0.85,
    rayCol: 0xffe296, rayOp: 0.24,
  };
}

// Tạo họa tiết vân đất nặn thủ công nhẹ để kiến trúc, cây cối và địa hình đồng bộ hoàn hảo với chất liệu linh thú đất nặn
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
  t.repeat.set(6, 6);
  t.needsUpdate = true;
  return t;
}

// Hạt / vầng sáng mềm dùng chung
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

// Tạo bảng Hoành Phi (ngang) & Câu Đối (dọc) nét vẽ sơn son thếp vàng đậm văn hóa dân gian Việt Nam
function taoBienTex(chu, kieu = 'hoanh', nen = '#7c1712', vien = '#f5ca4c') {
  const doc = kieu === 'caudoi';
  const w = doc ? 92 : 256, h = doc ? 256 : 92;
  const c = mkCanvas(w, h), g = c.getContext('2d');
  // Nền gỗ sơn son / mun tối có chiều sâu
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, nen);
  bg.addColorStop(0.5, nen === '#7c1712' ? '#9e2018' : nen);
  bg.addColorStop(1, '#4c0d09');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  // Khung viền đôi thếp vàng + hoa văn góc dân gian
  g.strokeStyle = vien;
  g.lineWidth = 6;
  g.strokeRect(5, 5, w - 10, h - 10);
  g.lineWidth = 2.2;
  g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = vien;
  for (const [cx, cy] of [[12, 12], [w - 12, 12], [12, h - 12], [w - 12, h - 12]]) {
    g.beginPath(); g.arc(cx, cy, 4.5, 0, Math.PI * 2); g.fill();
  }
  // Chữ Việt đậm nét vàng kim có bóng nâu nổi khối cực dễ đọc từ góc nhìn bản đồ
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

// Bộ gộp hình đất nặn tĩnh (vertex-colored BufferGeometry) giúp vẽ hàng nghìn chi tiết kiến trúc, cây đa, bụi tre, cỏ bụi chỉ bằng 1-2 draw call siêu mượt!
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
  // Thêm 1 hình đã biến đổi với màu hex (tự cộng nhẹ độ đậm sáng theo chiều cao để nổi khối đất nặn)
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
  // Nối 2 điểm trong không gian bằng trụ thuôn (làm cành cây đa, rễ bạnh, rễ phụ, thân tre cong, cột cầu!)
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
  // Dựng mái đao cong đặc trưng kiến trúc Việt Nam (mái cong võng, 4 góc vút cong lên trời, bờ nóc & đầu đao rực rỡ)
  maiCong(x, y, z, w, d, h, colTile, colRidge, rotY = 0, dauDao = true) {
    const nx = 6, nz = 4;
    const hw = w * 0.5, hd = d * 0.5, ridgeHW = Math.max(0.08, hw - hd * 0.62);
    const geo = new THREE.BufferGeometry();
    const vs = [], uvs = [], is = [];
    for (let iz = 0; iz <= nz; iz++) {
      const vz = iz / nz, zNorm = vz * 2 - 1; // -1..1
      for (let ix = 0; ix <= nx; ix++) {
        const vx = ix / nx, xNorm = vx * 2 - 1; // -1..1
        const px0 = xNorm * hw, pz0 = zNorm * hd;
        // Tính độ xa so với đường sống nóc (ridge) để tạo dáng mái dốc cong võng mềm
        const dxR = Math.max(0, Math.abs(px0) - ridgeHW) / Math.max(0.001, hw - ridgeHW);
        const dzR = Math.abs(pz0) / Math.max(0.001, hd);
        const dist = Math.min(1, Math.max(dxR, dzR));
        // Độ võng mái cổ truyền: dốc ở đỉnh, thoải và hất cong lên ở 4 góc đao mái!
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

    // Bờ nóc dày uốn cong nhẹ + đôi đầu kìm / rồng chầu ở hai đầu nóc
    const ca = Math.cos(rotY), sa = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * ca + lz * sa, y + ly, z - lx * sa + lz * ca];
    const [r1x, r1y, r1z] = toW(-ridgeHW * 1.06, h + 0.04, 0);
    const [r2x, r2y, r2z] = toW(ridgeHW * 1.06, h + 0.04, 0);
    this.doan(r1x, r1y, r1z, r2x, r2y, r2z, 0.065, 0.065, colRidge, 6);
    if (dauDao) {
      // 4 đầu đao cong vút tại 4 góc mái + 2 đầu kìm bờ nóc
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

// Tập hình học mẫu dùng lại nhiều lần khi gộp vào GopDat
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

// ===== Bộ dựng thực vật truyền thống Việt Nam chi tiết cao (Cây Đa, Cây Đề, Bụi Tre Làng, Dừa Biển, Thảm Cỏ & Bụi Cây) =====

// Cây Đa cổ thụ: gốc rễ bạnh bám đất, thân sần sùi, rễ phụ buông rủ, nhánh cành vươn rộng, tán lá đất nặn phân 3 tầng dẹt xòe tự nhiên
function veCayDa(gop, M, wx, wy, wz, sc = 1.0, seed = 1) {
  let sd = (seed * 9301 + 49297) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x5c3c24, cVoDam = 0x452b18, cRe = 0x6b482c;
  const cLa0 = 0x1b4f26, cLa1 = 0x286f31, cLa2 = 0x3b8f3a, cLa3 = 0x57b044;

  // 1) Ụ đất rêu xanh dưới gốc + 7 rễ bạnh to bám chặt vào đất
  gop.them(M.cyl10, 0x366934, wx, wy - 0.04 * sc, wz, 0, 0, 0, 2.05 * sc, 0.24 * sc, 2.05 * sc, 0.12);
  const nReBanh = 7;
  for (let k = 0; k < nReBanh; k++) {
    const a = (k / nReBanh) * Math.PI * 2 + (R() - 0.5) * 0.25;
    const len = (1.08 + R() * 0.42) * sc;
    const mx = wx + Math.cos(a) * len * 0.55, mz = wz + Math.sin(a) * len * 0.55;
    const ex = wx + Math.cos(a) * len, ez = wz + Math.sin(a) * len;
    gop.doan(wx + Math.cos(a) * 0.34 * sc, wy + 0.85 * sc, wz + Math.sin(a) * 0.34 * sc, mx, wy + 0.22 * sc, mz, 0.22 * sc, 0.16 * sc, cVo, 6);
    gop.doan(mx, wy + 0.22 * sc, mz, ex, wy - 0.3 * sc, ez, 0.16 * sc, 0.07 * sc, cVoDam, 5);
  }

  // 2) Thân chính sần sùi gồm lõi thân và các gờ vỏ cây vặn xoắn
  const hThan = 2.05 * sc;
  gop.doan(wx, wy - 0.12 * sc, wz, wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, 0.6 * sc, 0.46 * sc, cVo, 8);
  gop.doan(wx + 0.06 * sc, wy + hThan * 0.52, wz - 0.04 * sc, wx, wy + hThan, wz, 0.46 * sc, 0.4 * sc, cVo, 8);
  for (let k = 0; k < 5; k++) {
    const a = k * 1.25 + seed;
    gop.doan(
      wx + Math.cos(a) * 0.42 * sc, wy + 0.1 * sc, wz + Math.sin(a) * 0.42 * sc,
      wx + Math.cos(a + 0.35) * 0.3 * sc, wy + hThan * 0.92, wz + Math.sin(a + 0.35) * 0.3 * sc,
      0.15 * sc, 0.11 * sc, k % 2 ? cVoDam : cRe, 5
    );
  }

  // 3) 6 nhánh cành chính vươn rộng + cành phụ + rễ phụ buông rủ + 3 tầng tán lá xòe phân lớp tự nhiên (không bị tròn kiểu bóng!)
  const nCanh = 6;
  for (let k = 0; k < nCanh; k++) {
    const a = (k / nCanh) * Math.PI * 2 + 0.28 + (R() - 0.5) * 0.22;
    const vLen = (1.42 + R() * 0.46) * sc;
    const vCao = (1.02 + R() * 0.42) * sc;
    const p1x = wx + Math.cos(a) * vLen * 0.52, p1y = wy + hThan + vCao * 0.58, p1z = wz + Math.sin(a) * vLen * 0.52;
    const p2x = wx + Math.cos(a) * vLen, p2y = wy + hThan + vCao, p2z = wz + Math.sin(a) * vLen;
    gop.doan(wx, wy + hThan * 0.88, wz, p1x, p1y, p1z, 0.23 * sc, 0.15 * sc, cVo, 6);
    gop.doan(p1x, p1y, p1z, p2x, p2y, p2z, 0.15 * sc, 0.08 * sc, cRe, 5);
    const a2 = a + (k % 2 ? 0.52 : -0.52);
    const qx = p1x + Math.cos(a2) * 0.85 * sc, qy = p1y + 0.52 * sc, qz = p1z + Math.sin(a2) * 0.85 * sc;
    gop.doan(p1x, p1y, p1z, qx, qy, qz, 0.11 * sc, 0.055 * sc, cVoDam, 5);

    // Rễ phụ buông rủ từ nhánh cành xuống đất
    for (let r = 0; r < 2; r++) {
      const f = 0.44 + r * 0.36;
      const rx0 = wx + (p2x - wx) * f + (R() - 0.5) * 0.14 * sc;
      const ry0 = wy + hThan + (p2y - wy - hThan) * f;
      const rz0 = wz + (p2z - wz) * f + (R() - 0.5) * 0.14 * sc;
      const midX = rx0 + (R() - 0.5) * 0.1 * sc, midZ = rz0 + (R() - 0.5) * 0.1 * sc;
      gop.doan(rx0, ry0, rz0, midX, (ry0 + wy) * 0.5, midZ, 0.044 * sc, 0.034 * sc, cRe, 4);
      gop.doan(midX, (ry0 + wy) * 0.5, midZ, midX + (R() - 0.5) * 0.07 * sc, wy - 0.14 * sc, midZ + (R() - 0.5) * 0.07 * sc, 0.034 * sc, 0.046 * sc, cVoDam, 4);
    }

    // Tán lá 3 tầng sắc cạnh đất nặn (bệ tán dẹt xòe + chùm lá phụ góc cạnh + lá rủ rìa tán, bỏ cảm giác khối cầu tròn!)
    const rTan = (0.98 + R() * 0.24) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.18, R() * 6, 0.12, rTan * 1.65, rTan * 0.46, rTan * 1.48, 0.14);
    gop.them(M.ico0, cLa1, p2x + Math.cos(a) * 0.18 * sc, p2y + 0.22 * sc, p2z + Math.sin(a) * 0.18 * sc, -0.14, R() * 6, 0.1, rTan * 1.32, rTan * 0.42, rTan * 1.24, 0.14);
    gop.them(M.ico0, cLa2, qx, qy + 0.16 * sc, qz, 0.15, R() * 6, -0.12, rTan * 1.12, rTan * 0.38, rTan * 1.05, 0.15);
    // Rìa tán có các chùm lá nhỏ xếp tầng tự nhiên
    for (let lf = 0; lf < 2; lf++) {
      const la = a + (lf ? 0.65 : -0.65);
      gop.them(M.oct, lf ? cLa2 : cLa1, p2x + Math.cos(la) * 0.52 * sc, p2y + 0.08 * sc, p2z + Math.sin(la) * 0.52 * sc, 0.22, -la, 0.18, rTan * 0.78, rTan * 0.26, rTan * 0.62, 0.14);
    }
    gop.them(M.ico0, cLa3, p2x * 0.58 + wx * 0.42, p2y + 0.44 * sc, p2z * 0.58 + wz * 0.42, 0.1, R() * 6, 0, rTan * 0.86, rTan * 0.34, rTan * 0.82, 0.14);
  }
  // Tầng đỉnh tán vòm rộng xòe lớp đất nặn
  gop.them(M.ico0, cLa1, wx, wy + hThan + 1.32 * sc, wz, 0.08, 0.7, 0.06, 2.25 * sc, 0.62 * sc, 2.1 * sc, 0.14);
  gop.them(M.ico0, cLa2, wx + 0.2 * sc, wy + hThan + 1.68 * sc, wz - 0.14 * sc, -0.1, 2.1, 0.08, 1.72 * sc, 0.54 * sc, 1.62 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx - 0.14 * sc, wy + hThan + 1.98 * sc, wz + 0.12 * sc, 0.12, 3.6, -0.06, 1.12 * sc, 0.4 * sc, 1.06 * sc, 0.15);
}

// Cây Đề cổ thụ (thân bạc nâu nổi múi, rễ bám đất, cành vươn thanh thoát, tầng lá đất nặn dẹt xòe xanh ngọc)
function veCayDe(gop, M, wx, wy, wz, sc = 1.0, seed = 7) {
  let sd = (seed * 49297 + 12345) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cVo = 0x7b6552, cVoDam = 0x5c493a;
  const cLa0 = 0x246633, cLa1 = 0x37883c, cLa2 = 0x52aa46, cLa3 = 0x76c24c;

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + R() * 0.3, l = (0.9 + R() * 0.32) * sc;
    gop.doan(wx + Math.cos(a) * 0.24 * sc, wy + 0.65 * sc, wz + Math.sin(a) * 0.24 * sc, wx + Math.cos(a) * l, wy - 0.26 * sc, wz + Math.sin(a) * l, 0.16 * sc, 0.06 * sc, cVoDam, 5);
  }
  const hT = 1.8 * sc;
  gop.doan(wx, wy - 0.12 * sc, wz, wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, 0.42 * sc, 0.32 * sc, cVo, 7);
  gop.doan(wx - 0.05 * sc, wy + hT * 0.55, wz + 0.04 * sc, wx, wy + hT, wz, 0.32 * sc, 0.26 * sc, cVo, 7);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.4, l = (1.15 + R() * 0.32) * sc, hc = (0.95 + R() * 0.34) * sc;
    const p2x = wx + Math.cos(a) * l, p2y = wy + hT + hc, p2z = wz + Math.sin(a) * l;
    gop.doan(wx, wy + hT * 0.88, wz, p2x, p2y, p2z, 0.15 * sc, 0.065 * sc, cVo, 5);
    const rt = (0.88 + R() * 0.2) * sc;
    gop.them(M.ico0, cLa0, p2x, p2y + 0.02 * sc, p2z, 0.16, R() * 6, 0.1, rt * 1.48, rt * 0.42, rt * 1.34, 0.14);
    gop.them(M.ico0, cLa1, p2x, p2y + 0.22 * sc, p2z, -0.14, R() * 6, -0.1, rt * 1.18, rt * 0.38, rt * 1.12, 0.15);
    gop.them(M.oct, cLa2, p2x * 0.72 + wx * 0.28, p2y + 0.42 * sc, p2z * 0.72 + wz * 0.28, 0.12, R() * 6, 0.08, rt * 0.96, rt * 0.32, rt * 0.88, 0.15);
  }
  gop.them(M.ico0, cLa2, wx, wy + hT + 1.28 * sc, wz, 0.08, 1.4, -0.06, 1.72 * sc, 0.52 * sc, 1.62 * sc, 0.15);
  gop.them(M.ico0, cLa3, wx, wy + hT + 1.64 * sc, wz, -0.1, 2.7, 0.08, 1.12 * sc, 0.38 * sc, 1.06 * sc, 0.15);
}

// Cụm núi đá nhiều tầng trập trùng (chân đá bazan rộng cắm sâu vào đồi + đỉnh nhọn xếp tầng + rêu núi, KHÔNG bị dạng bóng tròn!)
function veNuiDa(gop, M, wx, wy, wz, sc = 1.0, seed = 1, cao = false) {
  let sd = (seed * 8191 + 19937) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cChan = cao ? 0x4b465c : 0x475650;
  const cGiua = cao ? 0x625d78 : 0x575269;
  const cDinh = cao ? 0x7b7694 : 0x6c6782;
  // Chân vách núi rộng cắm sâu xuống lòng đất
  gop.them(M.cone6, cChan, wx, wy + 0.35 * sc, wz, 0, R() * 6, 0, 2.6 * sc, 1.85 * sc, 2.25 * sc, 0.16);
  // Đỉnh chính nhọn hơi nghiêng tự nhiên
  gop.them(M.cone6, cGiua, wx + (R() - 0.5) * 0.35 * sc, wy + 1.05 * sc, wz + (R() - 0.5) * 0.25 * sc, (R() - 0.5) * 0.15, R() * 6, (R() - 0.5) * 0.15, 1.75 * sc, 2.35 * sc, 1.55 * sc, 0.18);
  // 2 mỏm núi phụ ôm hai bên tạo thế núi non trập trùng
  for (const sgn of [-1, 1]) {
    const ox = sgn * (0.72 + R() * 0.32) * sc, oz = (R() - 0.3) * 0.55 * sc;
    const hSub = (1.15 + R() * 0.55) * sc;
    gop.them(M.cone6, sgn > 0 ? cDinh : cChan, wx + ox, wy + hSub * 0.42, wz + oz, (R() - 0.5) * 0.12, R() * 6, -sgn * 0.14, 1.38 * sc, hSub, 1.25 * sc, 0.16);
  }
  // Bụi rêu/thông núi bám chân đá tạo chiều sâu thiên nhiên
  if (!cao) {
    gop.them(M.ico0, 0x3a6b42, wx + 0.55 * sc, wy + 0.22 * sc, wz + 0.58 * sc, 0.1, R() * 6, 0, 0.92 * sc, 0.42 * sc, 0.86 * sc, 0.14);
  }
}

// Bụi Tre Làng: gốc rễ tre bám đất, 8 thân tre chia đốt cong vút ra ngoài, tán lá tre dạng cánh xếp lớp mềm mại
function veBuiTre(gop, M, wx, wy, wz, sc = 1.0, seed = 3) {
  let sd = (seed * 3571 + 7919) >>> 0;
  const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
  const cGoc = 0x5c472e, cThan1 = 0x58a846, cThan2 = 0x76bc4e, cDot = 0xd2d87c;
  const cLa1 = 0x2d7e36, cLa2 = 0x45a442, cLa3 = 0x68c44e;

  // Ụ gốc rễ tre bám đất
  gop.them(M.cyl8, cGoc, wx, wy - 0.02 * sc, wz, 0, 0, 0, 0.82 * sc, 0.2 * sc, 0.82 * sc, 0.12);
  const nCay = 8;
  for (let k = 0; k < nCay; k++) {
    const a = (k / nCay) * Math.PI * 2 + (R() - 0.5) * 0.32;
    const rGoc = (0.1 + R() * 0.22) * sc;
    const hMax = (2.1 + R() * 1.1) * sc;
    const cong = (0.52 + R() * 0.58) * sc;
    let px = wx + Math.cos(a) * rGoc, py = wy - 0.06 * sc, pz = wz + Math.sin(a) * rGoc;
    const nDot = 4;
    for (let s = 1; s <= nDot; s++) {
      const f = s / nDot;
      const bend = f * f * cong;
      const nx = wx + Math.cos(a) * (rGoc + bend), ny = wy + hMax * f, nz = wz + Math.sin(a) * (rGoc + bend);
      const r0 = (0.062 - (f - 0.25) * 0.032) * sc, r1 = (0.062 - f * 0.035) * sc;
      gop.doan(px, py, pz, nx, ny, nz, Math.max(0.02, r0), Math.max(0.016, r1), s % 2 ? cThan1 : cThan2, 5);
      // Vòng đốt tre vàng nhạt nổi rõ ở từng khớp đốt!
      if (s < nDot) {
        gop.them(M.cyl6, cDot, nx, ny, nz, 0, a, 0, Math.max(0.05, r1 * 2.55), 0.045 * sc, Math.max(0.05, r1 * 2.55), 0.05);
      }
      // Từ đốt thứ 2 trở lên xòe nhiều chùm lá tre xếp tầng mảnh dài (không dùng khối cầu thô)
      if (s >= 2) {
        const nChum = s === nDot ? 4 : 2;
        for (let l = 0; l < nChum; l++) {
          const la = a + (l - (nChum - 1) * 0.5) * 0.85 + (R() - 0.5) * 0.35;
          const lf = (0.48 + R() * 0.26) * sc;
          const colL = s === nDot ? (l % 2 ? cLa3 : cLa2) : cLa1;
          gop.them(M.oct, colL, nx + Math.cos(la) * lf * 0.55, ny - 0.04 * sc + l * 0.04 * sc, nz + Math.sin(la) * lf * 0.55, 0.28, -la, 0.32, lf * 1.35, 0.14 * sc, lf * 0.52, 0.14);
        }
      }
      px = nx; py = ny; pz = nz;
    }
  }
}

// Dừa biển ven Vịnh Nồm (thân cong chia ngấn, buồng dừa, 7 tàu lá cong vòm)
function veCayDua(gop, M, wx, wy, wz, sc = 1.0, huong = 0) {
  const cVo = 0x865b36, cVo2 = 0x6f492a, cLa1 = 0x3b963f, cLa2 = 0x5ab84a;
  gop.them(M.cyl8, 0x705136, wx, wy - 0.02 * sc, wz, 0, 0, 0, 0.56 * sc, 0.18 * sc, 0.56 * sc, 0.1);
  let px = wx, py = wy - 0.05 * sc, pz = wz;
  for (let s = 1; s <= 4; s++) {
    const f = s / 4;
    const nx = wx + Math.cos(huong) * f * f * 0.78 * sc;
    const ny = wy + f * 2.15 * sc;
    const nz = wz + Math.sin(huong) * f * f * 0.78 * sc;
    gop.doan(px, py, pz, nx, ny, nz, (0.14 - f * 0.04) * sc, (0.12 - f * 0.04) * sc, s % 2 ? cVo : cVo2, 6);
    px = nx; py = ny; pz = nz;
  }
  // Chùm quả dừa xanh dưới tán
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1;
    gop.them(M.ico0, 0x6fa838, px + Math.cos(a) * 0.16 * sc, py - 0.12 * sc, pz + Math.sin(a) * 0.16 * sc, 0, 0, 0, 0.2 * sc, 0.22 * sc, 0.2 * sc, 0.1);
  }
  // 7 tàu lá dừa vươn cong hai đoạn
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + huong;
    const m1x = px + Math.cos(a) * 0.55 * sc, m1y = py + 0.2 * sc, m1z = pz + Math.sin(a) * 0.55 * sc;
    const m2x = px + Math.cos(a) * 1.15 * sc, m2y = py - 0.18 * sc, m2z = pz + Math.sin(a) * 1.15 * sc;
    gop.them(M.oct, k % 2 ? cLa1 : cLa2, m1x, m1y, m1z, 0, -a, 0.24, 0.85 * sc, 0.12 * sc, 0.34 * sc, 0.12);
    gop.them(M.oct, k % 2 ? cLa2 : cLa1, m2x, m2y, m2z, 0, -a, -0.45, 0.78 * sc, 0.1 * sc, 0.28 * sc, 0.12);
  }
}

// Khóm cỏ 3D nhiều lá nhọn & bụi cây phân lớp rải phủ khắp hòn đảo
function veKhomCo(gop, M, wx, wy, wz, sc = 1.0, hex = 0x4db546, hoaHex = 0) {
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + wx * 0.7;
    gop.them(M.cone4, hex, wx + Math.cos(a) * 0.08 * sc, wy + 0.16 * sc, wz + Math.sin(a) * 0.08 * sc, Math.sin(a) * 0.32, a, -Math.cos(a) * 0.32, 0.16 * sc, 0.38 * sc, 0.16 * sc, 0.14);
  }
  if (hoaHex) {
    gop.them(M.ico0, hoaHex, wx, wy + 0.32 * sc, wz, 0, wx, 0, 0.14 * sc, 0.12 * sc, 0.14 * sc, 0.08);
  }
}

function veBuiCay(gop, M, wx, wy, wz, sc = 1.0, c1 = 0x266e30, c2 = 0x3f963d, hoaHex = 0) {
  gop.them(M.ico0, c1, wx, wy + 0.18 * sc, wz, 0.12, wx, 0.08, 0.74 * sc, 0.42 * sc, 0.7 * sc, 0.15);
  gop.them(M.ico0, c2, wx + 0.24 * sc, wy + 0.25 * sc, wz + 0.14 * sc, -0.1, wz, 0.14, 0.56 * sc, 0.36 * sc, 0.54 * sc, 0.15);
  gop.them(M.ico0, c2, wx - 0.22 * sc, wy + 0.22 * sc, wz - 0.16 * sc, 0.14, wx + wz, -0.1, 0.52 * sc, 0.34 * sc, 0.5 * sc, 0.15);
  gop.them(M.oct, 0x5cb347, wx, wy + 0.34 * sc, wz, 0.1, 0.5, 0, 0.48 * sc, 0.28 * sc, 0.44 * sc, 0.14);
  if (hoaHex) {
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + wx;
      gop.them(M.ico0, hoaHex, wx + Math.cos(a) * 0.25 * sc, wy + 0.38 * sc, wz + Math.sin(a) * 0.25 * sc, 0, 0, 0, 0.13 * sc, 0.12 * sc, 0.13 * sc, 0.06);
    }
  }
}

// ===== Bộ dựng kiến trúc dân gian Việt Nam (Nhà tranh, Nhà ngói, Lều chợ quê, Đụn rơm) =====
function veNhaDan(gop, M, wx, wy, wz, rotY, kieu = 'ngoi', sc = 1.0, onWin = null) {
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];
  const isTranh = kieu === 'tranh';
  const w = (isTranh ? 1.55 : 1.72) * sc, d = (isTranh ? 1.08 : 1.18) * sc, h = (isTranh ? 0.68 : 0.78) * sc;
  // Nền gạch cao tránh ngập
  gop.them(M.box, 0xb87352, wx, wy + 0.07 * sc, wz, 0, rotY, 0, w + 0.28 * sc, 0.16 * sc, d + 0.36 * sc, 0.1);
  // Tường vách đất vàng / vôi kem
  gop.them(M.box, isTranh ? 0xe5cca0 : 0xf2e4c4, wx, wy + 0.14 * sc + h * 0.5, wz, 0, rotY, 0, w, h, d, 0.08);
  // 4 cột hiên gỗ phía trước
  for (const sx of [-0.46, -0.16, 0.16, 0.46]) {
    const [cx, cy, cz] = toW(sx * w, 0.14 * sc + h * 0.5, d * 0.54);
    gop.them(M.cyl6, 0x5c341d, cx, cy, cz, 0, rotY, 0, 0.08 * sc, h, 0.08 * sc, 0.1);
  }
  // Cửa gỗ chính ở giữa
  const [dx, dy, dz] = toW(0, 0.14 * sc + h * 0.44, d * 0.505);
  gop.them(M.box, 0x6b3a1e, dx, dy, dz, 0, rotY, 0, 0.34 * sc, h * 0.78, 0.06 * sc, 0.08);
  // Mái tranh vàng óng hoặc mái ngói đỏ cong nhẹ
  if (isTranh) {
    gop.maiCong(wx, wy + 0.12 * sc + h, wz, w + 0.56 * sc, d + 0.56 * sc, 0.74 * sc, 0xdeb04a, 0x9c6e26, rotY, false);
  } else {
    gop.maiCong(wx, wy + 0.12 * sc + h, wz, w + 0.52 * sc, d + 0.52 * sc, 0.76 * sc, 0xcf462c, 0x8f2414, rotY, true);
  }
  // Cửa sổ phát sáng ấm ban đêm (tạo bởi callback onWin)
  if (onWin) {
    for (const sx of [-0.31, 0.31]) {
      const [fx, fy, fz] = toW(sx * w, 0.14 * sc + h * 0.54, d * 0.52);
      onWin(fx, fy, fz, 0.24 * sc, 0.22 * sc, 0.05 * sc, rotY);
    }
  }
}

// Gian lều chợ quê với mái vải sọc / mái tranh dân gian, quầy hàng gỗ và 3 thúng mẹt đầy hoa quả/nông sản rực rỡ
function veLeuCho(gop, M, wx, wy, wz, rotY, sc = 1.0, mauHang = [0xe84830, 0xf2c238, 0x52b046], mauMai = 0xdca844) {
  const ca = Math.cos(rotY), sa = Math.sin(rotY);
  const toW = (lx, ly, lz) => [wx + lx * ca + lz * sa, wy + ly, wz - lx * sa + lz * ca];
  const w = 1.35 * sc, d = 0.92 * sc, h = 0.88 * sc;
  // 4 cọc tre chống mái
  for (const sx of [-0.46, 0.46]) {
    for (const sz of [-0.42, 0.42]) {
      const [cx, cy, cz] = toW(sx * w, h * 0.5, sz * d);
      gop.them(M.cyl6, 0x6e4422, cx, cy, cz, 0, 0, 0, 0.075 * sc, h, 0.075 * sc, 0.1);
    }
  }
  // Mái lều chợ nghiêng che nắng + diềm vải đỏ vàng bắt mắt
  const [mx, my, mz] = toW(0, h + 0.09 * sc, 0);
  gop.them(M.box, mauMai, mx, my, mz, 0.22, rotY, 0, w + 0.34 * sc, 0.11 * sc, d + 0.4 * sc, 0.12);
  const [vx, vy, vz] = toW(0, h - 0.03 * sc, (d * 0.5 + 0.18 * sc));
  gop.them(M.box, 0xc93624, vx, vy, vz, 0, rotY, 0, w + 0.32 * sc, 0.13 * sc, 0.05 * sc, 0.08);
  // Quầy gỗ + 3 thúng mẹt nông sản đầy sắc màu
  const [qx, qy, qz] = toW(0, 0.26 * sc, 0.06 * sc);
  gop.them(M.box, 0x8f5d32, qx, qy, qz, 0, rotY, 0, w * 0.9, 0.4 * sc, d * 0.6, 0.1);
  for (let k = -1; k <= 1; k++) {
    const [tx, ty, tz] = toW(k * 0.36 * sc, 0.5 * sc, 0.08 * sc);
    gop.them(M.cyl8, 0xc79248, tx, ty, tz, 0, 0, 0, 0.3 * sc, 0.11 * sc, 0.3 * sc, 0.08);
    gop.them(M.ico0, mauHang[k + 1], tx, ty + 0.08 * sc, tz, 0, k, 0, 0.24 * sc, 0.16 * sc, 0.24 * sc, 0.1);
  }
}

// Đụn rơm vàng có chóp tròn & cọc tre giữa đỉnh
function veDunRom(gop, M, wx, wy, wz, sc = 1.0) {
  gop.them(M.cyl10, 0xd9a738, wx, wy + 0.24 * sc, wz, 0, 0, 0, 0.86 * sc, 0.48 * sc, 0.86 * sc, 0.12);
  gop.them(M.cone6, 0xe8bc48, wx, wy + 0.72 * sc, wz, 0, wx, 0, 0.94 * sc, 0.62 * sc, 0.94 * sc, 0.14);
  gop.them(M.cyl6, 0x6e4724, wx, wy + 1.06 * sc, wz, 0, 0, 0, 0.07 * sc, 0.32 * sc, 0.07 * sc, 0.08);
}

// Ghế/chum nước & cọc đá ven làng
function veChumNuoc(gop, M, wx, wy, wz, sc = 1.0) {
  gop.them(M.ico1, 0x9c4f2e, wx, wy + 0.24 * sc, wz, 0, 0, 0, 0.48 * sc, 0.52 * sc, 0.48 * sc, 0.1);
  gop.them(M.cyl8, 0x7a3a1e, wx, wy + 0.48 * sc, wz, 0, 0, 0, 0.34 * sc, 0.1 * sc, 0.34 * sc, 0.08);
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
    this.c = { tx: -4.9, tz: 3.1, gx: -4.9, gz: 3.1, dist: 15.5, gDist: 15.5, vx: 0, vz: 0, keo: 0 };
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

  // Tạo cửa sổ phát sáng ấm áp ban đêm (đặt ngay tọa độ thế giới đã xoay)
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

  // Gắn bảng Hoành Phi ngang lớn & đôi Câu Đối dọc nét chữ dân gian sắc nét trên khung trụ gỗ sạch sẽ, KHÔNG bao giờ bị mái nhà che!
  _themBien(wx, wy, wz, ten, cd, o = {}) {
    const sc = o.sc || 1.0, rotY = o.rotY || 0;
    const g = new THREE.Group();
    g.position.set(wx, wy, wz);
    g.rotation.y = rotY;
    const hy = o.hy != null ? o.hy : 1.78 * sc;
    const hz = o.hz != null ? o.hz : 1.12 * sc;

    // 1) Bảng Hoành Phi ngang sơn son thếp vàng nghiêng về phía góc nhìn bản đồ cho chữ cực sắc nét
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

    // Đôi trụ gỗ mảnh nâng khung hoành phi & câu đối đứng vững trên mặt đất (không lơ lửng!)
    const dxTru = (o.cdX || bw * 0.48) * sc;
    const zTru = (o.cdZ != null ? o.cdZ : hz - 0.08);
    if (!o.khongTru) {
      const hTru = hy + 0.05;
      const gTru = this._g(new THREE.CylinderGeometry(0.065 * sc, 0.085 * sc, hTru, 6));
      for (const sgn of [-1, 1]) {
        const tru = new THREE.Mesh(gTru, matGoBien);
        tru.position.set(sgn * dxTru, hTru * 0.5 - 0.06, zTru);
        tru.castShadow = true;
        g.add(tru);
      }
    }

    // 2) Đôi Câu Đối dọc hai bên trụ cổng / đình / chùa (nếu có)
    if (cd && cd.length === 2 && !o.khongCD) {
      const cw = (o.cw || 0.42) * sc, ch = (o.ch || 1.22) * sc;
      const cy = (o.cdY != null ? o.cdY : Math.max(0.72 * sc, hy - bh * 0.65 - ch * 0.45));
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
    const cam = new THREE.PerspectiveCamera(35, cv.width / Math.max(1, cv.height), 0.6, 200);
    this.r = r; this.cv = cv; this.s = s; this.cam = cam; this.w = cv.width; this.h = cv.height;

    this.hatTex = this._tx(taoHatTex('hat'));
    this.bongTex = this._tx(taoHatTex('bong'));
    this.quangTex = this._tx(taoHatTex('quang'));
    this.tiaTex = this._tx(taoHatTex('tia'));
    this.clayTex = this._tx(taoVanClay());

    // Ánh sáng bầu trời + mặt trời rực rỡ tạo độ tương phản sâu giữa đường đi, cỏ và kiến trúc
    this.hemi = new THREE.HemisphereLight(0xeefbff, 0xb6864c, 1.6);
    this.sun = new THREE.DirectionalLight(0xfff5d4, 3.25);
    this.sun.position.set(-16, 31, 19);
    if (r.shadowMap.enabled) {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      Object.assign(this.sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -24, near: 2, far: 88 });
      this.sun.shadow.bias = -0.0007;
      this.sun.shadow.normalBias = 0.05;
    }
    this.rim = new THREE.DirectionalLight(0xc4f0ff, 0.58);
    this.rim.position.set(22, 14, -22);
    s.add(this.hemi, this.sun, this.sun.target, this.rim);

    // 6 đèn điểm tô sáng từng vùng vào ban đêm
    const DEN_VUNG = [
      { x: -3.5, z: 4.6,  dy: 2.8, col: 0xffa634, dist: 14, dayI: 0.0, nightI: 7.5, spd: 3.1, amp: 0.14 },
      { x: -1.8, z: 1.4,  dy: 2.4, col: 0xffbd48, dist: 13, dayI: 0.0, nightI: 6.2, spd: 2.5, amp: 0.12 },
      { x: 6.0,  z: 4.5,  dy: 3.2, col: 0xff7e26, dist: 16, dayI: 0.0, nightI: 8.8, spd: 4.6, amp: 0.18 },
      { x: 3.8,  z: 2.4,  dy: 2.2, col: 0x52f2dc, dist: 13, dayI: 0.0, nightI: 6.5, spd: 2.2, amp: 0.16 },
      { x: 1.7,  z: -3.3, dy: 2.6, col: 0xff4614, dist: 16, dayI: 1.8, nightI: 9.2, spd: 5.2, amp: 0.22 },
      { x: -5.6, z: -2.1, dy: 3.4, col: 0x7effa2, dist: 14, dayI: 0.0, nightI: 7.2, spd: 2.4, amp: 0.16 },
    ];
    for (const d of DEN_VUNG) {
      const l = new THREE.PointLight(d.col, d.dayI, d.dist, 1.4);
      l.position.set(daoWX(d.x), Math.max(0.3, daoWY(d.x, d.z)) + d.dy, daoWZ(d.z));
      s.add(l);
      this.denVung.push(Object.assign({ light: l, ph: d.x * 0.7 + d.z }, d));
    }

    // Ánh chớp sét trên Đỉnh Sấm
    this.setDen = new THREE.PointLight(0x8fd8ff, 0, 26);
    this.setDen.position.set(daoWX(1.3), daoWY(1.3, -6.3) + 5.8, daoWZ(-6.3));
    s.add(this.setDen);

    // Gộp tất cả kiến trúc tĩnh, cây đa/cây đề/bụi tre, đường phố, thảm cỏ và bụi cây vào 2 lưới đất nặn đồng bộ!
    const gop = new GopDat();
    const gopSon = new GopDat();
    const M = taoBoMau();

    this._dungBien();
    this._dungDat(gop, M);
    this._dungBoBien(gop, M);
    this._dungDuong(gop, M);
    this._dungCacMoc(gop, gopSon, M);
    this._dungDacBiet(gop, gopSon, M);
    this._dungLangVaThucVat(gop, M);

    // Xuất lưới gộp đất nặn chính + lưới gộp sơn son thếp vàng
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
    const geo = this._g(new THREE.PlaneGeometry(180, 180, 28, 28));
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

    // 56 tia lấp lánh trên mặt biển rộng
    const N = 56, pos = new Float32Array(N * 3), phs = new Float32Array(N);
    let sd = 9001;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      let x = 0, z = 0;
      for (let tr = 0; tr < 14; tr++) {
        const a = R() * Math.PI * 2, rad = 11.2 + R() * 18.0;
        x = Math.cos(a) * rad * 1.15; z = Math.sin(a) * rad * 0.92;
        if (daoCao(x, z) < -0.22) break;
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
      vertexShader: 'attribute float aPh;uniform float uT;varying float vA;void main(){vA=.25+.75*pow(.5+.5*sin(uT*3.2+aPh),3.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((160.+110.*vA)/max(1.,-mv.z),2.5,11.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform vec3 uCol;uniform float uOp;varying float vA;void main(){vec2 p=gl_PointCoord-vec2(.5);float r=length(p);if(r>.5)discard;float st=max(exp(-abs(p.x)*14.)*exp(-abs(p.y)*3.2),exp(-abs(p.y)*14.)*exp(-abs(p.x)*3.2));float a=(smoothstep(.5,.05,r)*.45+st*.85)*vA*uOp;gl_FragColor=vec4(uCol,a);}',
    }));
    this.bienLap = new THREE.Points(gL, this.bienLapMat);
    this.s.add(this.bienLap);
  }

  _dungDat(gop, M) {
    // Địa hình đảo rộng lớn 56 x 48 đơn vị, lưới dày 112 x 96 tạo phân tầng núi non - thung lũng - sông hồ - ruộng bậc thang rõ nét!
    const geo = this._g(new THREE.PlaneGeometry(56, 48, 112, 96));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const C = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i), wz = pos.getZ(i);
      const x = wx / DAO_W, z = wz / DAO_W;
      const h = daoCao(x, z), wy = h * DAO_H;
      pos.setY(i, wy);

      const dAo = Math.hypot(x + 1.8, z - 1.4);
      const dSen = Math.hypot(x - 3.8, z - 2.4);
      const dLay = Math.hypot(x - 1.3, z - 4.8);
      const dThan = Math.hypot(x - 1.7, z + 3.3);
      const dRuong = Math.hypot(x + 5.9, z - 2.1);
      const dCong = Math.hypot(x + 3.5, z - 4.6);
      const dDinh = Math.hypot(x - 6.0, z - 4.5);
      const dDa = Math.hypot(x + 5.6, z + 2.1);
      const dMay = Math.hypot(x + 2.2, z + 4.6);
      const dSam = Math.hypot(x - 1.3, z + 6.3);
      const dSuoi = (z > -2.2 && z < 6.4) ? Math.abs(x - daoSuoiX(z)) : 9;

      if (h < -0.02) {
        C.setHex(0x136a84);
      } else if (h < 0.22) {
        // Bãi cát vàng sáng mịn tách bạch mép nước biển; riêng chân núi phía bắc là đá bazan xám lam
        C.setHex(z < -2.1 ? 0x676175 : x > 0.1 ? 0xf7df9a : 0xebd18e);
      } else if (dAo < 1.38 || dSen < 1.48 || dSuoi < 0.48) {
        C.setHex(dSen < 1.48 ? 0x26b2a6 : 0x2da8bf);
      } else if (z < -1.1 - Math.sin(x * 0.42) * 0.42) {
        // VÙNG 2: ĐỈNH SẤM KHAN — phân tầng chân núi xanh rêu -> vách đá bazan lam xám -> đỉnh sấm huyền ảo -> rừng than đỏ lửa
        if (dThan < 1.95) {
          const khe = Math.sin(x * 4.5 + z * 3.8) > 0.62 && dThan < 1.45;
          C.setHex(khe ? 0xe04a16 : 0x352c36);
        } else if (dSam < 1.85) {
          C.setHex(0x635c7e);
        } else if (dMay < 1.85) {
          C.setHex(0x6a788e);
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
        // VÙNG 0: BÃI SƯƠNG — cỏ xanh mướt tươi rực tranh dân gian, ruộng lúa bậc thang vàng óng, sân gạch đỏ
        if (dDa < 2.25) C.setHex(0x2c7836);
        else if (dRuong < 2.05) {
          const bac = Math.floor(h * 5.2 + (x + z) * 1.1) & 1;
          C.setHex(bac ? 0xebc43e : 0xd4a428);
        } else if (dCong < 1.35) C.setHex(0xcf7248);
        else C.setHex(h > 0.95 ? 0x3a943b : 0x52b846);
      } else {
        // VÙNG 1: VỊNH NỒM — sân đình & phố chợ quê lát gạch Bát Tràng đỏ rộng rãi, thảm cỏ nắng tươi tách rõ, bến bùn nâu
        if (dLay < 1.55) C.setHex(0x755c3e);
        else if (dDinh < 2.45) {
          const gach = ((Math.floor(wx * 1.45) + Math.floor(wz * 1.45)) & 1);
          C.setHex(gach ? 0xd9734a : 0xc25834); // sân đình & chợ quê lát gạch Bát Tràng đỏ nâu nổi bật!
        } else if (Math.hypot(x - 7.9, z - 0.4) < 1.75) C.setHex(0xebd08c);
        else C.setHex(h > 0.85 ? 0x62b042 : 0x7bc44c);
      }
      const n = Math.sin(x * 2.2 + z * 1.8) * 0.032;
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

    // Mặt nước Ao Làng, Đầm Sen & dòng Sông Làng uốn lượn trong xanh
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
      { px: -1.8, pz: 1.4, rx: 1.42 * DAO_W, rz: 1.18 * DAO_W, mat: nuocAo },
      { px: 3.8,  pz: 2.4, rx: 1.54 * DAO_W, rz: 1.24 * DAO_W, mat: nuocSen },
    ];
    for (const p of ponds) {
      const y0 = daoWY(p.px, p.pz) + 0.34;
      const m = new THREE.Mesh(this._g(new THREE.CylinderGeometry(1, 1, 0.08, 22)), p.mat);
      m.scale.set(p.rx, 1, p.rz);
      m.position.set(daoWX(p.px), y0, daoWZ(p.pz));
      this.s.add(m);
      const rMat = this._m(new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
      const ring = new THREE.Mesh(this._g(new THREE.RingGeometry(0.75, 0.88, 22)), rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(daoWX(p.px), y0 + 0.06, daoWZ(p.pz));
      this.s.add(ring);
      this.songBo.push({ mesh: ring, mat: rMat, base: 1.0, ph: p.px, loai: 'ao' });
    }

    // Dải Sông Làng uốn lượn nối từ thác khe núi phía bắc chảy ra cửa vịnh phía nam
    const gSong = this._g(new THREE.PlaneGeometry(1.45, 1.35));
    gSong.rotateX(-Math.PI / 2);
    for (let k = 0; k < 18; k++) {
      const sz = -2.1 + k * 0.46, sx = daoSuoiX(sz), sy = daoWY(sx, sz) + 0.16;
      if (sy < 0.0) continue;
      const seg = new THREE.Mesh(gSong, nuocAo);
      seg.position.set(daoWX(sx), sy, daoWZ(sz));
      seg.rotation.y = -Math.cos(sz * 0.56 + 0.35) * 0.32;
      this.s.add(seg);
    }

    // Cầu gỗ vòm đỏ son bắc qua Sông Làng nối đường chính từ Bãi Sương sang Vịnh Nồm (gộp chắc vào đất nặn + đôi đèn cầu)
    const czC = 3.25, cxC = daoSuoiX(czC), wxC = daoWX(cxC), wzC = daoWZ(czC), wyC = Math.max(0.28, daoWY(cxC, czC));
    // Mố đá hai đầu cầu + mặt cầu cong nhẹ + lan can sơn son
    gop.them(M.box, 0x7d7670, wxC - 1.35, wyC + 0.18, wzC, 0, 0, 0, 0.55, 0.5, 1.25, 0.1);
    gop.them(M.box, 0x7d7670, wxC + 1.35, wyC + 0.18, wzC, 0, 0, 0, 0.55, 0.5, 1.25, 0.1);
    for (let k = -2; k <= 2; k++) {
      const arch = (1 - (k * k) / 6.5) * 0.35;
      gop.them(M.box, 0x9c5b2e, wxC + k * 0.52, wyC + 0.25 + arch, wzC, 0, 0, -k * 0.09, 0.56, 0.14, 1.15, 0.1);
      for (const dz of [-0.54, 0.54]) {
        gop.them(M.box, 0xc93b26, wxC + k * 0.52, wyC + 0.52 + arch, wzC + dz, 0, 0, -k * 0.09, 0.56, 0.14, 0.09, 0.1);
        gop.them(M.cyl6, 0x6b2816, wxC + k * 0.52, wyC + 0.4 + arch, wzC + dz, 0, 0, 0, 0.09, 0.36, 0.09, 0.1);
      }
    }
    for (const dx of [-1.18, 1.18]) {
      const denC = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.14, 7, 6)), this._matClay(0xffb838, 0.3, 0xff9a1c, 1.0));
      denC.position.set(wxC + dx, wyC + 0.78, wzC + 0.54);
      this.s.add(denC);
      this._themQuang(wxC + dx, wyC + 0.82, wzC + 0.54, 2.2, 0xffa832, 0.82, dx * 3, false);
    }
    this._themQuang(wxC, wyC + 0.35, wzC, 4.2, 0xffaa38, 0.46, 3.1, true);

    // Đèn hoa đăng trôi trên Ao Làng & Đầm Sen ban đêm
    const gHoaDang = this._g(new THREE.ConeGeometry(0.19, 0.18, 6));
    for (const [cx, cz, rad, n, col] of [[-1.8, 1.4, 1.35, 5, 0xffd258], [3.8, 2.4, 1.55, 6, 0xff9ec8]]) {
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
        this.hoaDang.push({ grp, cx: daoWX(cx), cz: daoWZ(cz), y0, rad: rad * (0.65 + (k % 3) * 0.2), ang: k * Math.PI * 2 / n, spd: (k % 2 ? 1 : -1) * (0.28 + (k % 3) * 0.08) });
      }
    }
  }

  // Bờ biển bọt sóng vỗ, quần đảo núi đá vôi ngoài khơi và thuyền buồm nâu dong buồm
  _dungBoBien(gop, M) {
    const gSong = this._g(new THREE.PlaneGeometry(3.1, 1.05));
    gSong.rotateX(-Math.PI / 2);
    const botMat = this._m(new THREE.MeshBasicMaterial({
      map: this.hatTex, color: 0xf4fbfc, transparent: true, opacity: 0.44, depthWrite: false,
    }));
    this.botMat = botMat;
    for (let k = 0; k < 42; k++) {
      const a = k * Math.PI * 2 / 42;
      let r = 6.5;
      for (let st = 0; st < 24; st++) {
        const x = Math.cos(a) * r * 1.16, z = Math.sin(a) * r * 0.94;
        if (daoCao(x, z) < 0.0) break;
        r += 0.36;
      }
      const fx = daoWX(Math.cos(a) * r * 1.16), fz = daoWZ(Math.sin(a) * r * 0.94);
      const m = new THREE.Mesh(gSong, botMat);
      m.position.set(fx, 0.02, fz);
      m.rotation.y = -a + Math.PI / 2;
      this.s.add(m);
      this.songBo.push({ mesh: m, mat: botMat, base: 1.05, ph: k * 0.55, loai: 'bo' });
    }

    // Núi đá vôi ngoài vịnh (đậm chất vịnh biển Việt Nam)
    const KARSTS = [
      [12.2, 4.2, 2.2, 4.4, 0], [11.6, -2.6, 1.9, 3.8, 0], [8.5, 8.6, 2.1, 3.4, 0],
      [-12.6, 1.6, 2.0, 3.3, 0], [-10.2, -6.6, 2.4, 4.8, 1], [7.8, -8.8, 2.6, 5.2, 1],
      [-3.4, 9.2, 1.7, 2.8, 0], [13.5, 0.8, 1.8, 3.6, 0],
    ];
    for (const [kx, kz, kw, kh, bac] of KARSTS) {
      const wx = daoWX(kx), wz = daoWZ(kz);
      gop.them(M.cone6, bac ? 0x575266 : 0x507d76, wx, kh * 0.42 - 0.2, wz, 0, kx, 0, kw * 2.1, kh, kw * 1.8, 0.14);
      if (!bac) {
        gop.them(M.ico1, 0x428f46, wx, kh * 0.78, wz, 0, kz, 0, kw * 1.25, kh * 0.34, kw * 1.2, 0.14);
      }
      const foam = new THREE.Mesh(this._g(new THREE.PlaneGeometry(kw * 2.8, kw * 2.8)), botMat);
      foam.rotation.x = -Math.PI / 2;
      foam.position.set(wx, 0.04, wz);
      this.s.add(foam);
      this.songBo.push({ mesh: foam, mat: botMat, base: 1.0, ph: kx, loai: 'bo' });
    }

    // 3 thuyền buồm nâu dong buồm quanh vịnh biển (ban đêm thắp đèn lồng mũi thuyền)
    const mThanT = this._matClay(0x6e4124), mBuom = this._matClay(0xcf4a28, 0.78), mCot = this._matClay(0x4c2e1b);
    const THUYEN = [
      { cx: daoWX(10.6), cz: daoWZ(5.0), rx: 3.2, rz: 2.6, spd: 0.22, ph: 0.3, sc: 1.35 },
      { cx: daoWX(3.2),  cz: daoWZ(8.8), rx: 4.4, rz: 2.0, spd: -0.18, ph: 2.6, sc: 1.22 },
      { cx: daoWX(-10.8),cz: daoWZ(5.6), rx: 2.8, rz: 2.2, spd: 0.19, ph: 4.5, sc: 1.15 },
    ];
    for (const info of THUYEN) {
      const grp = new THREE.Group();
      const than = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.1, 0.26, 0.44)), mThanT);
      than.position.y = 0.08; than.castShadow = true;
      const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.035, 0.045, 1.25, 5)), mCot);
      cot.position.set(0.04, 0.7, 0);
      const buom = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.07, 0.86, 0.62)), mBuom);
      buom.position.set(0.12, 0.78, 0); buom.rotation.y = 0.28; buom.castShadow = true;
      const den = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.11, 7, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffd966 })));
      den.position.set(0.54, 0.32, 0);
      const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffa638, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      })));
      hal.scale.set(1.85, 1.85, 1); hal.position.set(0.54, 0.34, 0);
      grp.add(than, cot, buom, den, hal);
      grp.scale.setScalar(info.sc);
      this.s.add(grp);
      this.thuyen.push(Object.assign({ grp, den, hal }, info));
    }
  }

  // Hệ thống đường làng, phố gạch & đường đá uốn lượn bám sát địa hình (nghiêng theo độ dốc, không hở bậc!), nối liền 12 cửa ải!
  _dungDuong(gop, M) {
    this._duongPts = [];
    const veTuyen = (pts, rong, cMat, cVien) => {
      for (let seg = 0; seg < pts.length - 1; seg++) {
        const [ax, az] = pts[seg], [bx, bz] = pts[seg + 1];
        const dist = Math.hypot(bx - ax, bz - az);
        const steps = Math.max(6, Math.round(dist * 4.2));
        const dx0 = (bx - ax) / Math.max(0.001, dist), dz0 = (bz - az) / Math.max(0.001, dist);
        const nx = -dz0, nz = dx0;
        const samp = [];
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const bend = Math.sin(t * Math.PI) * 0.24 * (seg % 2 ? 1 : -1);
          const lx = ax + (bx - ax) * t + nx * bend, lz = az + (bz - az) * t + nz * bend;
          samp.push([lx, lz, daoWX(lx), Math.max(0.08, daoWY(lx, lz)), daoWZ(lz)]);
          this._duongPts.push([lx, lz]);
        }
        for (let k = 0; k < steps; k++) {
          const p0 = samp[k], p1 = samp[k + 1];
          const mx = (p0[2] + p1[2]) * 0.5, my = (p0[3] + p1[3]) * 0.5, mz = (p0[4] + p1[4]) * 0.5;
          const sdx = p1[2] - p0[2], sdy = p1[3] - p0[3], sdz = p1[4] - p0[4];
          const hDist = Math.hypot(sdx, sdz);
          const segLen = Math.hypot(hDist, sdy) + 0.28;
          const yaw = Math.atan2(sdx, sdz);
          const pitch = -Math.atan2(sdy, Math.max(0.01, hDist));
          const isNui = (p0[1] + p1[1]) * 0.5 < -1.15;
          const c = isNui ? 0x878398 : cMat;
          const v = isNui ? 0x4e4a5c : cVien;
          // Nền đường cắm sâu xuống lòng đất (h=0.36) bám kín địa hình dốc, mặt gạch/đá nổi rõ viền hai bên!
          gop.them(M.box, v, mx, my - 0.08, mz, pitch, yaw, 0, rong + 0.34, 0.34, segLen, 0.08);
          gop.them(M.box, c, mx, my - 0.04, mz, pitch, yaw, 0, rong, 0.33, segLen, 0.06);
        }
      }
    };
    const chinh = [
      [DAO_AI[0].x, DAO_AI[0].z], [DAO_AI[1].x, DAO_AI[1].z], [DAO_AI[2].x, DAO_AI[2].z],
      [DAO_AI[3].x, DAO_AI[3].z], [daoSuoiX(3.25) - 0.5, 3.25], [daoSuoiX(3.25) + 0.5, 3.25],
      [DAO_AI[4].x, DAO_AI[4].z], [DAO_AI[5].x, DAO_AI[5].z], [DAO_AI[6].x, DAO_AI[6].z],
      [DAO_AI[7].x, DAO_AI[7].z], [DAO_AI[8].x, DAO_AI[8].z], [DAO_AI[9].x, DAO_AI[9].z],
      [DAO_AI[10].x, DAO_AI[10].z], [DAO_AI[11].x, DAO_AI[11].z],
    ];
    veTuyen(chinh, 0.94, 0xeed49e, 0x965e3a);
    veTuyen([[DAO_AI[1].x, DAO_AI[1].z], [DAO_DAC.da.x, DAO_DAC.da.z]], 0.78, 0xe6cb94, 0x8c5938);
    veTuyen([[DAO_AI[2].x, DAO_AI[2].z], [DAO_DAC.bat.x, DAO_DAC.bat.z], [DAO_AI[4].x, DAO_AI[4].z]], 0.78, 0xe6cb94, 0x8c5938);
    veTuyen([[DAO_AI[5].x, DAO_AI[5].z], [DAO_AI[7].x, DAO_AI[7].z]], 0.76, 0xebd09a, 0x965a38);
  }

  // 12 cửa vào ải biến hóa thành 12 công trình kiến trúc truyền thống quy mô lớn, khớp chặt tên & chủ đề, có hoành phi & câu đối lớn!
  _dungCacMoc(gop, gopSon, M) {
    const mDo = this._matClay(0xd93628), mVang = this._matClay(0xe8b948), mGo = this._matClay(0x6e3d20),
      mLa = this._matClay(0x45a342), mMay = this._matClay(0xf3f7fc, 0.95),
      mSuong = this._m(new THREE.MeshLambertMaterial({ color: 0xe3eef4, transparent: true, opacity: 0.86 }));
    const gDen = this._g(new THREE.SphereGeometry(0.18, 8, 6));
    const gFog = this._g(new THREE.IcosahedronGeometry(0.82, 1));

    DAO_AI.forEach((m, i) => {
      const wx = daoWX(m.x), wz = daoWZ(m.z), wy = Math.max(0.18, daoWY(m.x, m.z));
      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      // Nền sân gạch / thềm đá rộng cho từng công trình cửa ải
      const cNen = m.boss ? 0xd99b38 : m.a === 2 ? 0x7a7488 : m.a === 1 ? 0xd2764e : 0xcfa574;
      gop.them(M.cyl10, cNen, wx, wy + 0.08, wz, 0, 0, 0, m.boss ? 3.2 : 2.7, 0.22, m.boss ? 3.2 : 2.7, 0.1);
      if (m.boss) {
        gopSon.them(M.cyl10, 0xf2c849, wx, wy + 0.12, wz, 0, 0, 0, 3.45, 0.12, 3.45, 0.08);
      }

      const prop = new THREE.Group();
      if (m.loai === 'co') {
        // Ải 0 — BỜ CỎ: Cổng tre đầu làng mái lá + quán nước chè xanh + diều giấy đỏ bay lượn!
        for (const sx of [-0.95, 0.95]) {
          gop.them(M.cyl6, 0x6b9c42, wx + sx, wy + 1.05, wz + 0.45, 0, 0, 0, 0.18, 2.0, 0.18, 0.1);
        }
        gop.maiCong(wx, wy + 1.92, wz + 0.45, 2.7, 1.05, 0.72, 0xdca840, 0x8f6424, 0, false);
        veNhaDan(gop, M, wx - 1.5, wy, wz - 0.85, 0.35, 'tranh', 0.88, (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry));
        veDunRom(gop, M, wx + 1.55, wy, wz - 0.65, 0.95);
        // Cánh diều đỏ vàng bay trên cao ban ngày
        const dieuG = new THREE.Group();
        dieuG.position.set(-0.35, 3.1, -0.35);
        const canh = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.58, 0.16, 4)), mDo);
        canh.rotation.set(0.55, 0.4, 0.2); canh.scale.set(1.3, 1, 0.85);
        const duoi = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.11, 0.85, 0.05)), mVang);
        duoi.position.set(0, -0.52, 0.14); duoi.rotation.z = 0.25;
        dieuG.add(canh, duoi);
        this.hoatVat.push({ k: 'dieu', obj: dieuG, y0: 3.1, ph: 0.4 });
        prop.add(dieuG);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.72, hz: 1.28, cdX: 1.02, cdY: 0.92, cdZ: 1.2, nen: '#2f5c28' });
        this._themQuang(wx, wy + 0.24, wz, 4.2, 0xffbe4a, 0.46, i, true);
      } else if (m.loai === 'ruong') {
        // Ải 1 — RUỘNG CẠN: Nhà tranh ba gian rộng rãi, sân phơi thóc vàng, đôi đụn rơm & giếng gạch cổ
        veNhaDan(gop, M, wx, wy + 0.06, wz - 0.45, 0, 'tranh', 1.35, (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry));
        veDunRom(gop, M, wx + 1.65, wy, wz + 0.15, 1.15);
        veDunRom(gop, M, wx - 1.65, wy, wz + 0.25, 0.88);
        // Mẹt phơi thóc vàng giữa sân
        gop.them(M.cyl10, 0xf2cb44, wx, wy + 0.16, wz + 0.88, 0, 0, 0, 1.15, 0.08, 1.15, 0.06);
        // Giếng gạch nhỏ bên hiên
        gop.them(M.cyl10, 0xb8593c, wx - 1.35, wy + 0.28, wz - 0.85, 0, 0, 0, 0.72, 0.46, 0.72, 0.1);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.78, hz: 0.92, cdX: 1.18, cdY: 0.92, cdZ: 0.84 });
        this._themQuang(wx, wy + 0.24, wz + 0.4, 4.4, 0xffb83c, 0.55, i, true);
      } else if (m.loai === 'cong') {
        // Ải 2 — CỔNG GẠCH: Cổng Tam Quan làng quê hai tầng mái đao cong gạch đỏ cực uy nghi + đôi đèn lồng + cờ hội
        // 4 trụ gạch đỏ tạo 3 lối đi (lối giữa cao rộng, 2 lối bên nhỏ)
        for (const [tx, th] of [[-1.35, 1.65], [-0.58, 2.15], [0.58, 2.15], [1.35, 1.65]]) {
          gop.them(M.box, 0xc74e32, wx + tx, wy + th * 0.5 + 0.08, wz, 0, 0, 0, 0.36, th, 0.42, 0.1);
          gop.them(M.box, 0x8f341f, wx + tx, wy + 0.2, wz, 0, 0, 0, 0.48, 0.26, 0.54, 0.1);
        }
        // Hai mái cánh bên + mái chính 2 tầng uốn cong
        gop.maiCong(wx - 0.98, wy + 1.66, wz, 1.35, 1.15, 0.58, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx + 0.98, wy + 1.66, wz, 1.35, 1.15, 0.58, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.16, wz, 2.15, 1.35, 0.88, 0xd44528, 0xf2c646, 0, true);
        gop.maiCong(wx, wy + 2.84, wz, 1.35, 0.92, 0.58, 0xd44528, 0xf2c646, 0, true);
        // Đôi đèn lồng đỏ đung đưa + cờ hội trên nóc
        for (const dx of [-0.96, 0.96]) {
          const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 8, 6)), this._matClay(0xff4a24, 0.35, 0xff7a1c, 0.9));
          dl.position.set(dx, 1.42, 0.36); dl.scale.set(0.9, 1.25, 0.9);
          this.hoatVat.push({ k: 'den', obj: dl, ph: dx * 3 });
          prop.add(dl);
          this._themQuang(wx + dx, wy + 1.45, wz + 0.38, 2.4, 0xff9a2e, 0.88, i + dx, false);
        }
        const co = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.55, 0.28, 0.04)), mDo);
        co.position.set(0.28, 3.55, 0);
        this.hoatVat.push({ k: 'co', obj: co, ph: 1.2 });
        prop.add(co);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.06, hy: 1.95, hz: 1.02, cdX: 0.98, cdY: 1.02, cdZ: 0.94 });
        this._themQuang(wx, wy + 0.24, wz + 0.3, 6.2, 0xff9e32, 0.68, i, true);
      } else if (m.loai === 'ao') {
        // Ải 3 (TRÙM) — AO LÀNG: Thủy Đình 2 tầng mái đao cong vút dựng giữa hồ + cầu gỗ son + bến đá!
        gop.them(M.cyl8, 0x87807a, wx, wy + 0.35, wz, 0, 0, 0, 2.35, 0.52, 2.35, 0.1);
        for (let k = 0; k < 6; k++) {
          const ag = k * Math.PI / 3 + 0.25;
          gopSon.them(M.cyl6, 0xb82b1e, wx + Math.cos(ag) * 0.86, wy + 1.18, wz + Math.sin(ag) * 0.86, 0, 0, 0, 0.15, 1.35, 0.15, 0.1);
        }
        gop.maiCong(wx, wy + 1.78, wz, 2.75, 2.55, 0.92, 0xd6482b, 0xf5cb48, 0, true);
        gop.maiCong(wx, wy + 2.52, wz, 1.75, 1.65, 0.78, 0xd6482b, 0xf5cb48, 0, true);
        gopSon.them(M.ico0, 0xf7ce4c, wx, wy + 3.42, wz, 0, 0, 0, 0.28, 0.42, 0.28, 0.08);
        // Cầu gỗ đỏ dẫn từ Thủy Đình ra bờ bến đá
        gop.them(M.box, 0x8c4e28, wx, wy + 0.46, wz + 1.65, 0, 0, 0, 0.95, 0.14, 1.65, 0.1);
        for (const dx of [-0.46, 0.46]) gopSon.them(M.box, 0xc93b26, wx + dx, wy + 0.68, wz + 1.65, 0, 0, 0, 0.08, 0.26, 1.65, 0.1);
        this._themCuaSo(wx, wy + 1.12, wz, 0.82, 0.68, 0.82, 0, 0xffd65c);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.08, hy: 1.82, hz: 1.66, cdX: 1.04, cdY: 0.96, cdZ: 1.56 });
        this._themQuang(wx, wy + 1.35, wz, 3.8, 0xffc64a, 0.85, i, false);
        this._themQuang(wx, wy + 0.38, wz, 6.2, 0xffb236, 0.58, i, true);
      } else if (m.loai === 'lay') {
        // Ải 4 — BÃI LẦY: Bến nước mái ngói ven sông + guồng nước tre khổng lồ quay tròn + lau sậy đung đưa
        gop.them(M.box, 0x7c4e2a, wx - 0.35, wy + 0.32, wz, 0, 0.2, 0, 2.2, 0.18, 1.45, 0.1);
        for (const sx of [-1.1, 0.35]) for (const sz of [-0.55, 0.55]) {
          gop.them(M.cyl6, 0x5c361d, wx + sx, wy + 0.92, wz + sz, 0, 0, 0, 0.13, 1.35, 0.13, 0.1);
        }
        gop.maiCong(wx - 0.35, wy + 1.54, wz, 2.15, 1.65, 0.72, 0xc45430, 0x8f341c, 0.2, true);
        // Guồng nước tre lớn quay tròn bên bến!
        const guong = new THREE.Group();
        guong.position.set(1.18, 0.95, 0.08);
        guong.add(new THREE.Mesh(this._g(new THREE.TorusGeometry(0.76, 0.07, 6, 14)), mGo));
        for (let k = 0; k < 6; k++) {
          const nan = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.52, 0.07, 0.12)), mGo);
          nan.rotation.z = k * Math.PI / 6;
          guong.add(nan);
        }
        this.hoatVat.push({ k: 'guong', obj: guong, ph: 0 });
        prop.add(guong);
        for (let k = 0; k < 5; k++) {
          const lau = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.04, 0.06, 1.15, 5)), mLa);
          lau.position.set(-1.35 + k * 0.22, 0.56, (k % 2 ? 0.65 : -0.6));
          lau.rotation.z = (k - 2) * 0.14;
          this.hoatVat.push({ k: 'tre', obj: lau, ph: k * 1.1 });
          prop.add(lau);
        }
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.64, hz: 1.22, cdX: 1.06, cdY: 0.88, cdZ: 1.14, nen: '#265c52' });
        this._themQuang(wx, wy + 0.3, wz, 4.2, 0x62e8d4, 0.45, i, true);
      } else if (m.loai === 'sen') {
        // Ải 5 — ĐẦM SEN: Chùa Một Cột / Thủy Tạ cổ kính mái cong nổi trên đầm sen rực nở + cầu đá cong!
        gop.them(M.cyl10, 0x8a827c, wx, wy + 0.55, wz, 0, 0, 0, 0.85, 1.15, 0.85, 0.1);
        gop.them(M.box, 0x6b3a1e, wx, wy + 1.18, wz, 0, 0, 0, 1.75, 0.22, 1.75, 0.1);
        gop.them(M.box, 0x9c281c, wx, wy + 1.68, wz, 0, 0, 0, 1.38, 0.82, 1.38, 0.1);
        gop.maiCong(wx, wy + 2.08, wz, 2.55, 2.55, 0.95, 0xcf4228, 0xf2ca48, 0, true);
        gopSon.them(M.ico0, 0xf7ce4c, wx, wy + 3.12, wz, 0, 0, 0, 0.28, 0.42, 0.28, 0.08);
        // Cầu đá bậc thang dẫn lên chùa
        gop.them(M.box, 0x9a948e, wx, wy + 0.68, wz + 1.48, 0.35, 0, 0, 0.82, 0.18, 1.55, 0.1);
        // Đầm lá sen & hoa sen hồng phát quang ban đêm
        for (const [lx, lz, sc0] of [[-1.55, 0.68, 1.35], [1.62, -0.45, 1.25], [0.95, 1.25, 1.1], [-1.15, -1.15, 1.15], [1.35, 0.72, 0.98], [-0.4, -1.45, 1.05]]) {
          const la = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.45 * sc0, 0.45 * sc0, 0.07, 10)), mLa);
          la.position.set(lx, 0.36, lz);
          const hoaMat = this._m(new THREE.MeshStandardMaterial({
            color: 0xff8ab8, emissive: 0xff6ad2, emissiveIntensity: 0.08, roughness: 0.42, flatShading: true,
          }));
          const hoa = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.24 * sc0, 0.36 * sc0, 6)), hoaMat);
          hoa.position.set(lx, 0.56, lz);
          this.hoaSenDem.push(hoaMat);
          prop.add(la, hoa);
        }
        this._themCuaSo(wx, wy + 1.66, wz + 0.7, 0.56, 0.46, 0.06, 0, 0xffd268);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.9, hz: 1.68, cdX: 1.06, cdY: 1.08, cdZ: 1.58 });
        this._themQuang(wx, wy + 0.4, wz, 6.8, 0x52f2dc, 0.64, i, true);
        this._themQuang(wx, wy + 1.35, wz, 3.6, 0xff82cf, 0.74, i + 1, false);
      } else if (m.loai === 'dinh') {
        // Ải 6 — SÂN ĐÌNH: Đại Đình Làng 5 gian mái đao cong cực hoành tráng + sân gạch rộng + Phố Chợ Quê sầm uất 4 gian lều hàng!
        // Bậc tam cấp đá & bệ đại đình
        gop.them(M.box, 0x91887c, wx, wy + 0.14, wz - 0.85, 0, 0, 0, 4.35, 0.28, 2.55, 0.1);
        gop.them(M.box, 0x7c746a, wx, wy + 0.26, wz - 0.85, 0, 0, 0, 3.95, 0.22, 2.25, 0.1);
        // Thân đại đình gỗ lim + 6 cột sơn son hiên trước
        gop.them(M.box, 0x6b3a1c, wx, wy + 0.98, wz - 0.98, 0, 0, 0, 3.45, 1.25, 1.65, 0.1);
        for (let c = -2; c <= 2; c++) {
          gopSon.them(M.cyl6, 0xb82b1e, wx + c * 0.76, wy + 0.98, wz + 0.08, 0, 0, 0, 0.16, 1.32, 0.16, 0.1);
        }
        // Mái đao cong 2 tầng rộng uy nghi + lưỡng long chầu nguyệt trên bờ nóc
        gop.maiCong(wx, wy + 1.6, wz - 0.78, 4.75, 2.95, 1.28, 0xd44026, 0xf2c846, 0, true);
        gop.maiCong(wx, wy + 2.58, wz - 0.78, 2.65, 1.55, 0.68, 0xd44026, 0xf2c846, 0, true);
        gopSon.them(M.ico0, 0xffd24a, wx, wy + 3.38, wz - 0.78, 0, 0, 0, 0.34, 0.34, 0.34, 0.08);
        this._themCuaSo(wx, wy + 0.92, wz - 0.14, 1.25, 0.72, 0.08, 0, 0xffc642);
        // Phố Chợ Quê sầm uất hai bên sân đình lát gạch Bát Tràng đỏ rộng rãi (4 gian lều hàng đầy thúng mẹt nông sản + bảng "CHỢ QUÊ"!)
        veLeuCho(gop, M, wx - 2.38, wy, wz + 1.25, 0.35, 0.96, [0xe84830, 0xf2c238, 0x52b046], 0xe2b148);
        veLeuCho(gop, M, wx - 1.68, wy, wz + 2.48, 0.18, 0.92, [0xff8c2b, 0xffe488, 0xd63e52], 0xd9663c);
        veLeuCho(gop, M, wx + 2.38, wy, wz + 1.25, -0.35, 0.96, [0x4cb548, 0xf7b838, 0xc85236], 0x3b789c);
        veLeuCho(gop, M, wx + 1.68, wy, wz + 2.48, -0.18, 0.92, [0xef6c48, 0x72c852, 0xf2d04c], 0xe2b148);
        this._themBien(wx - 2.15, wy, wz + 2.75, 'CHỢ QUÊ', null, { sc: 0.78, hy: 1.38, hz: 0.35, rotY: 0.18, khongCD: 1, nen: '#6b2814' });
        // Đôi cờ phướn lễ hội hai bên sân đình + đống lửa hội bập bùng
        for (const dx of [-1.75, 1.75]) {
          gop.them(M.cyl6, 0x6b3a1e, wx + dx, wy + 1.18, wz + 0.65, 0, 0, 0, 0.08, 2.35, 0.08, 0.1);
          const laC = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.36, 0.85, 0.05)), dx < 0 ? mDo : mVang);
          laC.position.set(dx + 0.2, 1.78, 0.65);
          this.hoatVat.push({ k: 'co', obj: laC, ph: dx * 2 });
          prop.add(laC);
        }
        const lua = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.28, 0.58, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffa62b })));
        lua.position.set(0, 0.42, 1.55);
        this.hoatVat.push({ k: 'lua', obj: lua, ph: 0.7 });
        prop.add(lua);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.16, hy: 1.88, hz: 1.15, cdX: 1.48, cdY: 1.0, cdZ: 1.06 });
        this._themQuang(wx, wy + 0.75, wz + 1.15, 3.8, 0xff8424, 0.92, i, false, 0.18);
        this._themQuang(wx, wy + 0.26, wz + 0.4, 7.8, 0xff8c28, 0.74, i, true);
      } else if (m.loai === 'cau') {
        // Ải 7 (TRÙM) — CẦU GIÓ: Cầu Ngói cổ thượng gia hạ kiều 5 nhịp mái cong đỏ rực + cổng hai đầu!
        for (let k = -2; k <= 2; k++) {
          const arch = (1 - (k * k) / 6.5) * 0.42;
          gop.them(M.box, 0x8a522c, wx + k * 0.78, wy + 0.42 + arch, wz, 0, 0, -k * 0.08, 0.84, 0.22, 1.45, 0.1);
          for (const dz of [-0.66, 0.66]) {
            gopSon.them(M.cyl6, 0xb82b1e, wx + k * 0.78, wy + 0.98 + arch, wz + dz, 0, 0, 0, 0.12, 1.12, 0.12, 0.1);
          }
          if (Math.abs(k) === 1 || Math.abs(k) === 2) {
            gop.them(M.cyl6, 0x6b645c, wx + k * 0.78, wy + 0.12, wz, 0, 0, 0, 0.28, 0.75, 0.28, 0.1);
          }
        }
        gop.maiCong(wx, wy + 1.66, wz, 4.35, 1.95, 1.02, 0xd44026, 0xf2c846, 0, true);
        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.08, hy: 1.82, hz: 1.38, cdX: 1.38, cdY: 0.96, cdZ: 1.28 });
        this._themQuang(wx, wy + 1.15, wz, 3.6, 0xffc64a, 0.84, i, false);
        this._themQuang(wx, wy + 0.28, wz, 5.8, 0xffb438, 0.56, i, true);
      } else if (m.loai === 'vach') {
        // Ải 8 — VÁCH DÊ: Sơn Môn cổng đá mái ngói rêu phong tựa vách núi đá bazan dựng đứng + bậc thang đá!
        gop.them(M.ico0, 0x565066, wx - 1.35, wy + 1.25, wz - 0.65, 0.2, 0.6, 0, 1.9, 2.8, 1.6, 0.16);
        gop.them(M.ico0, 0x645d74, wx + 1.45, wy + 0.95, wz - 0.55, -0.1, 1.5, 0, 1.6, 2.2, 1.4, 0.16);
        for (const sx of [-0.78, 0.78]) {
          gop.them(M.box, 0x767082, wx + sx, wy + 0.98, wz + 0.15, 0, 0, 0, 0.44, 1.85, 0.52, 0.12);
        }
        gop.maiCong(wx, wy + 1.9, wz + 0.15, 2.65, 1.38, 0.82, 0x4f685a, 0x9aa490, 0, true);
        // Bậc thang đá lên cổng
        for (let b = 0; b < 3; b++) gop.them(M.box, 0x8a8496, wx, wy + 0.08 + b * 0.12, wz + 0.75 + (2 - b) * 0.34, 0, 0, 0, 1.55, 0.16, 0.38, 0.1);
        const duoc = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.18, 0.42, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xff8828 })));
        duoc.position.set(1.15, 1.25, 0.58);
        this.hoatVat.push({ k: 'lua', obj: duoc, ph: 2.1 });
        prop.add(duoc);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.82, hz: 1.16, cdX: 0.96, cdY: 0.95, cdZ: 1.08, nen: '#363b4a' });
        this._themQuang(wx + 1.15, wy + 1.3, wz + 0.58, 2.6, 0xff7b22, 0.82, i, false, 0.15);
      } else if (m.loai === 'than') {
        // Ải 9 — RỪNG THAN: Cổ Miếu Lò Rèn giữa rừng cây cháy đen & khe dung nham rực lửa!
        gop.them(M.box, 0x3f363c, wx, wy + 0.82, wz - 0.35, 0, 0, 0, 2.05, 1.35, 1.55, 0.12);
        gop.maiCong(wx, wy + 1.52, wz - 0.35, 2.85, 2.25, 0.88, 0x542c24, 0xd45a28, 0, true);
        for (const [tx, tz, h0] of [[-1.65, 0.35, 1.85], [1.65, -0.45, 1.55], [-1.15, -1.15, 1.45]]) {
          gop.doan(wx + tx, wy, wz + tz, wx + tx * 1.1, wy + h0, wz + tz, 0.22, 0.08, 0x2c242a, 6);
        }
        const mLava = this._m(new THREE.MeshStandardMaterial({
          color: 0xff5a1a, emissive: 0xff3b08, emissiveIntensity: 1.15, roughness: 0.38, flatShading: true,
        }));
        const than = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.46, 0)), mLava);
        than.position.set(0.08, 0.38, 0.72); than.scale.set(1.35, 0.72, 1.2);
        const khe1 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.85, 0.08, 0.2)), mLava);
        khe1.position.set(0, 0.18, 0.65); khe1.rotation.y = 0.55;
        const khe2 = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.45, 0.07, 0.16)), mLava);
        khe2.position.set(-0.45, 0.16, 0.12); khe2.rotation.y = -0.82;
        this.dungNham.push(mLava);
        prop.add(than, khe1, khe2);
        this._themCuaSo(wx, wy + 0.82, wz + 0.44, 0.68, 0.52, 0.06, 0, 0xff6a1c);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.72, hz: 1.16, cdX: 1.14, cdY: 0.92, cdZ: 1.08, nen: '#52150c' });
        this._themQuang(wx, wy + 0.28, wz + 0.5, 7.6, 0xff4c12, 0.88, i, true, 0.32);
        this._themQuang(wx + 0.08, wy + 0.68, wz + 0.72, 3.8, 0xff621c, 0.94, i, false, 0.35);
      } else if (m.loai === 'may') {
        // Ải 10 — ĐƯỜNG MÂY: Chùa cổ 3 tầng mái cong vút vờn mây trắng trên sườn núi cao + chuông đồng!
        gop.them(M.box, 0x91899c, wx, wy + 0.22, wz - 0.2, 0, 0, 0, 2.55, 0.38, 2.25, 0.1);
        gop.them(M.box, 0xf0dfbc, wx, wy + 0.88, wz - 0.2, 0, 0, 0, 1.85, 0.95, 1.55, 0.08);
        gop.maiCong(wx, wy + 1.36, wz - 0.2, 2.85, 2.45, 0.78, 0xcf462c, 0xf2c848, 0, true);
        gop.them(M.box, 0xefe0c0, wx, wy + 2.02, wz - 0.2, 0, 0, 0, 1.28, 0.65, 1.12, 0.08);
        gop.maiCong(wx, wy + 2.34, wz - 0.2, 2.08, 1.85, 0.68, 0xcf462c, 0xf2c848, 0, true);
        gop.maiCong(wx, wy + 2.94, wz - 0.2, 1.28, 1.18, 0.56, 0xcf462c, 0xf2c848, 0, true);
        gopSon.them(M.ico0, 0xffd64e, wx, wy + 3.62, wz - 0.2, 0, 0, 0, 0.26, 0.44, 0.26, 0.08);
        // Cụm mây bồng bềnh ôm chân chùa
        for (const [cx, cy, cz, r0] of [[-1.35, 0.48, 0.55, 0.48], [1.35, 0.56, 0.35, 0.52], [-0.4, 0.42, 1.15, 0.42]]) {
          const cu = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), mMay);
          cu.position.set(cx, cy, cz);
          prop.add(cu);
        }
        this._themCuaSo(wx, wy + 0.88, wz + 0.59, 0.56, 0.48, 0.06, 0, 0xffe07a);
        this._themBien(wx, wy, wz, m.ten, m.cd, { hy: 1.56, hz: 1.46, cdX: 1.06, cdY: 0.88, cdZ: 1.38, nen: '#263f66' });
        this._themQuang(wx, wy + 1.0, wz, 4.8, 0x8cc8ff, 0.68, i, false);
      } else if (m.loai === 'sam') {
        // Ải 11 (TRÙM) — ĐỈNH SẤM: Đền Thượng 2 tầng mái đao rồng chầu nguyệt trên đỉnh núi cao + tinh thể sấm & tia sét 3D thật!
        gop.them(M.cyl8, 0x726a84, wx, wy + 0.24, wz, 0, 0, 0, 3.65, 0.48, 3.65, 0.12);
        for (const sx of [-1.25, 1.25]) {
          gop.them(M.cyl8, 0x5c556e, wx + sx, wy + 1.48, wz - 0.15, 0, 0, 0, 0.38, 2.35, 0.38, 0.12);
          gopSon.them(M.ico0, 0xffd64e, wx + sx, wy + 2.75, wz - 0.15, 0, 0, 0, 0.32, 0.48, 0.32, 0.08);
        }
        gop.them(M.box, 0x4f485e, wx, wy + 1.18, wz - 0.55, 0, 0, 0, 2.45, 1.45, 1.55, 0.12);
        gop.maiCong(wx, wy + 1.92, wz - 0.55, 3.65, 2.55, 1.05, 0x4a3b68, 0xf5cc4a, 0, true);
        gop.maiCong(wx, wy + 2.82, wz - 0.55, 2.15, 1.65, 0.78, 0x4a3b68, 0xf5cc4a, 0, true);
        // Tinh thể sấm & vòng phù chú xoay giữa điện thờ
        const set = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.45, 0)), this._matClay(0xffe45c, 0.22, 0xffcf22, 1.35));
        set.scale.set(0.82, 1.55, 0.82);
        set.position.set(0, 1.55, 0.65);
        const vongS = new THREE.Mesh(
          this._g(new THREE.TorusGeometry(0.88, 0.055, 6, 22)),
          this._m(new THREE.MeshBasicMaterial({ color: 0x7ce2ff, transparent: true, opacity: 0.82 }))
        );
        vongS.position.set(0, 1.55, 0.65);
        this.hoatVat.push({ k: 'sam', obj: set, ring: vongS, y0: 1.55, ph: 0 });
        prop.add(set, vongS);

        // Tia sét 3D thật giật từ trời xuống Đền Thượng Đỉnh Sấm
        const boltCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.55, 7.5, -0.25),
          new THREE.Vector3(0.42, 5.4, 0.22),
          new THREE.Vector3(-0.35, 3.6, -0.1),
          new THREE.Vector3(0.18, 2.1, 0.52),
        ]);
        const boltGeo = this._g(new THREE.TubeGeometry(boltCurve, 10, 0.085, 5, false));
        const boltMat = this._m(new THREE.MeshBasicMaterial({ color: 0xdcf6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
        this.setTia = new THREE.Mesh(boltGeo, boltMat);
        grp.add(this.setTia);

        this._themBien(wx, wy, wz, m.ten, m.cd, { sc: 1.16, hy: 1.98, hz: 1.24, cdX: 1.34, cdY: 1.08, cdZ: 1.14, nen: '#2a1d4f' });
        this._themQuang(wx, wy + 1.65, wz + 0.5, 5.8, 0x7cd8ff, 0.9, i, false, 0.22);
        this._themQuang(wx, wy + 0.35, wz, 7.4, 0x64b8ff, 0.68, i, true, 0.12);
      }

      prop.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      grp.add(prop);

      // Đèn lồng mốc ải + quầng ấm ban đêm
      const denMat = this._m(new THREE.MeshBasicMaterial({ color: 0xffe07d }));
      const den = new THREE.Mesh(gDen, denMat);
      den.position.set(-1.12, 0.95, 0.95);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffc648, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(1.85, 1.85, 1);
      hal.position.copy(den.position);
      grp.add(den, hal);
      this.denMoc.push({ mesh: den, mat: denMat, hal, halMat });

      // Cụm sương mù che ải chưa mở (bọc kín công trình quy mô mới)
      const fogG = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const ag = k * Math.PI * 0.4 + i * 0.6;
        const puff = new THREE.Mesh(gFog, mSuong);
        puff.position.set(Math.cos(ag) * 0.95, 1.18 + (k % 2) * 0.42, Math.sin(ag) * 0.95);
        puff.scale.set(1.32, 0.78, 1.32);
        fogG.add(puff);
      }
      grp.add(fogG);
      this.suong.push(fogG);

      this.s.add(grp);
      this.moc.push({ i, x: m.x, z: m.z, wx, wy, wz, grp, prop, boss: !!m.boss });
    });
  }

  // Hai địa danh đặc biệt: Cây Đa Cổ Thụ khổng lồ (rễ bạnh, rễ phụ, miếu mái cong) & Sân Trốn Tìm Gốc Đề
  _dungDacBiet(gop, gopSon, M) {
    // 1) Cây Đa cổ thụ linh thiêng
    const da = DAO_DAC.da, wdx = daoWX(da.x), wdz = daoWZ(da.z), wdy = Math.max(0.28, daoWY(da.x, da.z));
    veCayDa(gop, M, wdx, wdy, wdz, 1.55, 11);
    // Miếu Thành Hoàng mái cong dưới gốc đa + 4 đèn lồng đung đưa
    gop.them(M.box, 0xc93b26, wdx + 1.25, wdy + 0.42, wdz + 1.15, 0, -0.35, 0, 0.85, 0.72, 0.75, 0.1);
    gop.maiCong(wdx + 1.25, wdy + 0.78, wdz + 1.15, 1.28, 1.15, 0.52, 0xe8b944, 0x9c3218, -0.35, true);
    this._themBien(wdx, wdy, wdz, da.ten, ['GỐC ĐA BỀN RỄ', 'ĐẢO LÁ XANH CÂY'], { sc: 0.98, hy: 1.85, hz: 2.58, cdX: 1.25, cdY: 0.96, cdZ: 2.48, nen: '#215428' });

    const gDa = new THREE.Group();
    gDa.position.set(wdx, wdy, wdz);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.6, lx = Math.cos(a) * 1.95, lz = Math.sin(a) * 1.95;
      const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.16, 7, 6)), this._matClay(0xffb838, 0.3, 0xff9e1c, 1.0));
      dl.position.set(lx, 2.35, lz);
      this.hoatVat.push({ k: 'den', obj: dl, ph: k * 1.5 });
      gDa.add(dl);
      this._themQuang(wdx + lx, wdy + 2.35, wdz + lz, 2.4, 0xffbe42, 0.85, k, false);
    }
    const vMat = this._m(new THREE.MeshBasicMaterial({ color: 0x7effb2, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.daVongDem = new THREE.Mesh(this._g(new THREE.RingGeometry(2.1, 2.65, 28)), vMat);
    this.daVongDem.rotation.x = -Math.PI / 2;
    this.daVongDem.position.y = 0.16;
    gDa.add(this.daVongDem);
    this._themQuang(wdx, wdy + 0.25, wdz, 7.6, 0x7effa8, 0.64, 5, true);

    this.daDen = new THREE.Mesh(
      this._g(new THREE.SphereGeometry(0.28, 8, 8)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffd95c }))
    );
    this.daDen.position.set(0, 2.1, 1.35);
    gDa.add(this.daDen);
    this.s.add(gDa);
    this.daPos = { x: da.x, z: da.z, wx: wdx, wy: wdy, wz: wdz, grp: gDa };

    // 2) Sân Trốn Tìm Gốc Đề: Cây Đề cổ thụ + bụi rậm + chum vại + 2 lều quê + nón lá nhấp nhô
    const bt = DAO_DAC.bat, wbx = daoWX(bt.x), wbz = daoWZ(bt.z), wby = Math.max(0.2, daoWY(bt.x, bt.z));
    veCayDe(gop, M, wbx - 0.85, wby, wbz - 0.65, 0.96, 17);
    veLeuCho(gop, M, wbx + 1.25, wby, wbz - 0.35, -0.45, 0.86, [0xf2c846, 0x52b046, 0xe84830]);
    veBuiCay(gop, M, wbx - 0.95, wby, wbz + 0.65, 1.1, 0x2e7e38, 0x4db546, 0xffe45c);
    veBuiCay(gop, M, wbx + 0.72, wby, wbz + 0.78, 0.95, 0x35883e, 0x58c24c, 0xff82a8);
    veChumNuoc(gop, M, wbx + 0.48, wby, wbz + 0.25, 1.15);
    veDunRom(gop, M, wbx - 0.22, wby, wbz - 0.85, 0.82);
    this._themBien(wbx, wby, wbz, bt.ten, null, { sc: 0.9, hy: 1.55, hz: 0.95, khongCD: 1, nen: '#5c3416' });

    const gBat = new THREE.Group();
    gBat.position.set(wbx, wby, wbz);
    const non = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.55, 0.38, 10)), this._matClay(0xf2d98c));
    non.position.set(-0.12, 0.65, 0.42); non.rotation.z = -0.18; non.castShadow = true;
    gBat.add(non);
    this._themQuang(wbx, wby + 0.35, wbz + 0.1, 3.8, 0xc8ff7a, 0.56, 9, true);
    this.s.add(gBat);
    this.batPos = { x: bt.x, z: bt.z, wx: wbx, wy: wby, wz: wbz, grp: gBat, non };
  }

  // Khu dân cư nhà tranh/nhà ngói, hệ thống Cây Đa/Cây Đề/Bụi Tre Làng/Dừa Biển, vách núi đá bazan & thảm cỏ + bụi cây phủ khắp đảo!
  _dungLangVaThucVat(gop, M) {
    const onWin = (fx, fy, fz, w0, h0, d0, ry) => this._themCuaSo(fx, fy, fz, w0, h0, d0, ry);

    // 1) Khu dân cư làng quê (Nhà tranh Bãi Sương & Nhà ngói Vịnh Nồm gần Sân Đình, kết nối với đường làng)
    const NHA = [
      [-6.8, 3.5, 0.42, 'tranh', 1.05], [-4.5, 3.1, -0.45, 'tranh', 0.98], [-3.2, 0.4, 0.22, 'ngoi', 1.02],
      [-7.4, 1.3, 0.65, 'tranh', 0.95], [-4.8, 5.5, -0.25, 'ngoi', 0.96],
      [2.6,  4.2, -0.35, 'ngoi', 1.05], [4.9,  3.8, 0.32, 'ngoi', 1.08], [7.2,  3.4, -0.58, 'ngoi', 1.02],
      [5.2,  1.2, 0.48, 'tranh', 0.95], [2.4,  1.1, -0.28, 'ngoi', 0.96],
    ];
    for (const [nx, nz, ry, kieu, sc] of NHA) {
      const y = daoCao(nx, nz); if (y < 0.22) continue;
      const wx = daoWX(nx), wy = y * DAO_H, wz = daoWZ(nz);
      veNhaDan(gop, M, wx, wy, wz, ry, kieu, sc, onWin);
      veChumNuoc(gop, M, wx + 0.95 * sc, wy, wz + 0.45 * sc, 0.85);
      if (kieu === 'tranh') veDunRom(gop, M, wx - 1.1 * sc, wy, wz - 0.35 * sc, 0.78);
      this._themQuang(wx, wy + 0.22, wz, 3.4, 0xffb83c, 0.45, nx, true);
    }

    // Hành lang tầm nhìn phía nam của 12 cửa ải, Cây Đa & Chợ Quê: không trồng cây cao chắn mặt tiền công trình & chữ hoành phi!
    const cheTamNhin = (x, z) => {
      for (const a of DAO_AI) {
        const dx = Math.abs(x - a.x), dz = z - a.z;
        if (dx < (a.loai === 'dinh' ? 2.15 : 1.45) && dz > -0.35 && dz < (a.loai === 'dinh' ? 2.65 : 2.05)) return true;
      }
      if (Math.abs(x - DAO_DAC.da.x) < 1.8 && z > DAO_DAC.da.z - 0.3 && z < DAO_DAC.da.z + 2.4) return true;
      if (Math.abs(x - DAO_DAC.bat.x) < 1.35 && z > DAO_DAC.bat.z - 0.3 && z < DAO_DAC.bat.z + 1.6) return true;
      return false;
    };

    // 2) Cây Đa & Cây Đề cổ thụ rải ở đầu làng, bên cạnh cổng, sân chùa và sườn đồi (tránh chắn mặt tiền công trình!)
    const CAY_DA_PHU = [
      [-8.9, 3.1, 0.9, 1], [-4.3, 0.6, 0.85, 2], [3.5, 4.9, 0.84, 3], [7.8, 2.3, 0.84, 4], [-7.6, -1.6, 0.92, 5],
    ];
    for (const [x, z, sc, sd] of CAY_DA_PHU) {
      const y = daoCao(x, z); if (y < 0.2 || cheTamNhin(x, z)) continue;
      veCayDa(gop, M, daoWX(x), y * DAO_H, daoWZ(z), sc, sd * 13);
    }
    const CAY_DE = [
      [2.1, 2.5, 0.88, 2], [5.4, 1.5, 0.84, 3], [-3.1, -2.9, 0.86, 4], [-4.0, -4.5, 0.82, 5], [3.3, -1.6, 0.84, 6], [-2.9, 2.9, 0.82, 7],
    ];
    for (const [x, z, sc, sd] of CAY_DE) {
      const y = daoCao(x, z); if (y < 0.22 || cheTamNhin(x, z)) continue;
      veCayDe(gop, M, daoWX(x), y * DAO_H, daoWZ(z), sc, sd * 19);
    }

    // 3) 18 Bụi Tre Làng chi tiết cao (gốc rễ bám đất, thân đốt cong, tán lá xếp lớp) ôm quanh làng quê & bờ sông
    const TRE = [
      [-9.3, 2.0, 1.04], [-8.6, 5.2, 0.96], [-7.3, 0.2, 1.06], [-5.4, 5.6, 0.96], [-4.4, -0.3, 1.02],
      [-2.4, 5.2, 0.94], [-0.9, 2.7, 0.92], [-3.3, -0.8, 0.98], [-6.6, 4.9, 1.02], [-8.4, 3.8, 0.94],
      [-4.9, -0.6, 1.02], [-0.7, 0.3, 0.96], [0.5, 3.6, 0.94], [2.2, 3.3, 0.92], [3.2, 5.7, 0.96],
      [8.1, 4.2, 0.94], [-7.1, -3.1, 0.92], [-4.2, -2.9, 0.88],
    ];
    TRE.forEach(([x, z, sc], idx) => {
      const y = daoCao(x, z); if (y < 0.18 || cheTamNhin(x, z)) return;
      veBuiTre(gop, M, daoWX(x), y * DAO_H, daoWZ(z), sc, idx + 11);
    });

    // 4) 14 Dừa biển uốn cong đón gió nồm dọc bờ vịnh phía đông nam
    const DUA = [
      [1.8, 5.8], [3.6, 5.9], [7.9, 4.9], [8.7, 2.8], [8.9, 1.4], [8.3, -0.9],
      [6.9, 1.3], [5.8, 0.2], [4.1, 0.5], [2.4, 0.4], [0.8, 1.7], [8.3, 3.7], [4.4, 5.8], [2.8, 5.7],
    ];
    DUA.forEach(([x, z], idx) => {
      const y = daoCao(x, z); if (y < 0.16 || cheTamNhin(x, z)) return;
      veCayDua(gop, M, daoWX(x), y * DAO_H, daoWZ(z), 0.92 + (idx % 3) * 0.08, (x > 4.5 ? 0.4 : -2.6) + idx * 0.3);
    });

    // 5) Dãy núi đá trập trùng nhiều tầng quanh Đỉnh Sấm Khan (đỉnh nhọn xếp tầng cắm chắc vào đồi!)
    const DA_NUI = [
      [-4.6, -1.6, 1.15, 0], [-2.5, -1.5, 1.1, 0], [-0.6, -1.6, 1.15, 0], [1.6, -1.35, 1.05, 0], [3.4, -1.5, 1.1, 0], [6.1, -1.6, 1.25, 0],
      [-5.4, -6.1, 1.95, 1], [-1.5, -7.6, 2.15, 1], [4.9, -6.5, 2.05, 1], [7.4, -4.1, 1.75, 1], [-8.0, -3.7, 1.65, 1],
      [-4.0, -3.7, 1.25, 0], [3.6, -4.8, 1.45, 1], [6.4, -3.0, 1.35, 0], [-0.1, -5.6, 1.4, 1], [3.1, -5.9, 1.55, 1], [-0.8, -6.4, 1.65, 1],
    ];
    DA_NUI.forEach(([x, z, sc, cao], idx) => {
      const y = daoCao(x, z); if (y < 0.2) return;
      veNuiDa(gop, M, daoWX(x), y * DAO_H - 0.15, daoWZ(z), sc, idx + 3, !!cao);
    });
    // Cây than cháy rải quanh Rừng Than
    for (const [x, z] of [[0.3, -3.8], [3.1, -3.1], [1.1, -2.3], [2.6, -4.4], [0.5, -4.6]]) {
      const y = daoCao(x, z); if (y < 0.25) continue;
      gop.doan(daoWX(x), y * DAO_H, daoWZ(z), daoWX(x) + Math.sin(x * 3) * 0.32, y * DAO_H + 1.35, daoWZ(z), 0.15, 0.06, 0x2e262c, 5);
    }

    // 6) Phủ thảm cỏ 3D tự nhiên (~320 khóm cỏ + hoa dại) & ~80 bụi cây phân lớp đan xen khắp các vùng đồng bằng và sườn đồi (tránh đường đi & sân gạch!)
    let sd = 202607;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    const tranhCongTrinh = (x, z) => {
      for (const a of DAO_AI) if (Math.hypot(x - a.x, z - a.z) < (a.loai === 'dinh' ? 2.15 : 1.4)) return true;
      if (Math.hypot(x - DAO_DAC.da.x, z - DAO_DAC.da.z) < 1.75) return true;
      if (Math.hypot(x - DAO_DAC.bat.x, z - DAO_DAC.bat.z) < 1.35) return true;
      if (Math.hypot(x + 1.8, z - 1.4) < 1.55 || Math.hypot(x - 3.8, z - 2.4) < 1.65) return true;
      if (z > -2.1 && z < 6.4 && Math.abs(x - daoSuoiX(z)) < 0.72) return true;
      if (this._duongPts) {
        for (let i = 0; i < this._duongPts.length; i += 2) {
          const dp = this._duongPts[i];
          if (Math.abs(x - dp[0]) < 0.62 && Math.abs(z - dp[1]) < 0.62) return true;
        }
      }
      return false;
    };
    const HOA = [0xffe048, 0xff769c, 0xfff8dc, 0xff9838];
    let nCo = 0, nBui = 0;
    for (let tr = 0; tr < 950 && (nCo < 340 || nBui < 85); tr++) {
      const x = -9.6 + R() * 19.2, z = -6.2 + R() * 12.6;
      const h = daoCao(x, z);
      if (h < 0.25 || h > 2.35 || tranhCongTrinh(x, z)) continue;
      if (z < -1.6 && Math.hypot(x - 1.7, z + 3.3) < 2.3) continue; // không mọc cỏ trên hố dung nham Rừng Than
      const wx = daoWX(x), wy = h * DAO_H, wz = daoWZ(z);
      const isBac = z < -1.2;
      if (nBui < 85 && R() < 0.24) {
        const c1 = isBac ? 0x355c3c : x < 0 ? 0x2a7a36 : 0x3d8e3e;
        const c2 = isBac ? 0x4b784c : x < 0 ? 0x4cb044 : 0x62bd4a;
        veBuiCay(gop, M, wx, wy, wz, 0.72 + R() * 0.58, c1, c2, (!isBac && R() < 0.38) ? HOA[(R() * HOA.length) | 0] : 0);
        nBui++;
      } else if (nCo < 340) {
        const cCo = isBac ? 0x4e7a48 : x < 0 ? (R() < 0.5 ? 0x48b242 : 0x62c44c) : (R() < 0.5 ? 0x6cc048 : 0x8ad054);
        veKhomCo(gop, M, wx, wy, wz, 0.8 + R() * 0.65, cCo, (!isBac && R() < 0.22) ? HOA[(R() * HOA.length) | 0] : 0);
        nCo++;
      }
    }
  }

  _dungGoiY() {
    const g = new THREE.Group();
    const vong = new THREE.Mesh(
      this._g(new THREE.RingGeometry(1.45, 1.88, 28)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }))
    );
    vong.rotation.x = -Math.PI / 2;
    vong.position.y = 0.28;
    const sao = new THREE.Mesh(
      this._g(new THREE.IcosahedronGeometry(0.45, 0)),
      this._m(new THREE.MeshStandardMaterial({ color: 0xffe46b, emissive: 0xffb300, emissiveIntensity: 0.9, roughness: 0.25 }))
    );
    sao.position.y = 3.6;
    g.add(vong, sao);
    this.goi = { g, vong, sao };
    this.s.add(g);
  }

  // 110 sao lấp lánh trên bầu trời đêm + sao băng
  _dungSao() {
    const N = 110, pos = new Float32Array(N * 3), ph = new Float32Array(N), col = new Float32Array(N * 3);
    let sd = 1337;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const a = R() * Math.PI * 2, rad = 28 + R() * 48;
      pos[i * 3] = Math.cos(a) * rad;
      pos[i * 3 + 1] = 13 + R() * 24;
      pos[i * 3 + 2] = Math.sin(a) * rad - 14;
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
      vertexShader: 'attribute float aPh;attribute vec3 color;uniform float uT;varying vec3 vC;varying float vTw;void main(){vC=color;vTw=.45+.55*sin(uT*2.8+aPh);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((220.+95.*vTw)/max(1.,-mv.z),2.2,8.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vTw;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.06,d)*uOp*vTw;gl_FragColor=vec4(vC,a);}',
    }));
    this.sao = new THREE.Points(geo, this.saoMat);
    this.s.add(this.sao);

    const sbGeo = this._g(new THREE.CylinderGeometry(0.025, 0.1, 4.6, 5));
    sbGeo.rotateZ(1.18);
    this.sbMat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff6d2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.saoBang = new THREE.Mesh(sbGeo, this.sbMat);
    this.s.add(this.saoBang);
  }

  _dungTrang() {
    const g = new THREE.Group();
    g.position.set(22, 18, -32);
    const mat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff3c8, transparent: true, opacity: 0 }));
    const dia = new THREE.Mesh(this._g(new THREE.SphereGeometry(2.6, 16, 12)), mat);
    const halMat = this._m(new THREE.SpriteMaterial({
      map: this.quangTex, color: 0xa6ccff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const hal = new THREE.Sprite(halMat);
    hal.scale.set(16.5, 16.5, 1);
    g.add(dia, hal);
    g.visible = false;
    this.s.add(g);
    this.trang = { g, mat, halMat };
  }

  _dungTiaSang() {
    const gTia = this._g(new THREE.PlaneGeometry(5.2, 16.5));
    const DIEM = [
      [-6.0, 2.8, 1.0], [-1.8, 1.4, 0.9], [-5.6, -2.1, 1.05],
      [3.8, 2.4, 1.0],  [6.0, 4.5, 0.95], [1.3, -6.0, 1.1],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z, sc] = DIEM[i], wx = daoWX(x), wz = daoWZ(z), wy = Math.max(0.3, daoWY(x, z));
      const mat = this._m(new THREE.MeshBasicMaterial({
        map: this.tiaTex, color: 0xfff2ba, transparent: true, opacity: 0.24,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const grp = new THREE.Group();
      grp.position.set(wx, wy + 6.2, wz);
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
    const gPuff = this._g(new THREE.IcosahedronGeometry(1.1, 1));
    const mat = this._m(new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 }));
    this.mayMat = mat;
    // Mây trôi cao ở chân trời phía bắc sau dãy núi, KHÔNG bao giờ trôi chắn qua ống kính trên làng quê!
    const MAY = [
      [-24, 15.2, -19, 1.15, 0.38], [-10, 16.8, -24, 1.3, 0.32], [8, 16.2, -23, 1.25, 0.44],
      [24, 14.8, -18, 1.1, 0.36],   [-18, 14.4, -27, 1.0, 0.4],  [16, 15.4, -26, 1.05, 0.38],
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
    gCanhT.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.18, -0.62, 0, -0.12, 0, 0, -0.14]), 3));
    const gCanhP = this._g(new THREE.BufferGeometry());
    gCanhP.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.18, 0, 0, -0.14, 0.62, 0, -0.12]), 3));
    const gThanC = this._g(new THREE.ConeGeometry(0.065, 0.42, 4));
    gThanC.rotateX(Math.PI / 2);
    const CHIM = [
      { cx: daoWX(-4.8), cz: daoWZ(2.6),  rx: 6.8, rz: 4.5, y: 6.5, spd: 0.44, ph: 0.0 },
      { cx: daoWX(-4.4), cz: daoWZ(2.9),  rx: 6.2, rz: 4.1, y: 6.9, spd: 0.44, ph: 0.35 },
      { cx: daoWX(4.8),  cz: daoWZ(3.0),  rx: 7.4, rz: 4.8, y: 7.1, spd: -0.4, ph: 1.5 },
      { cx: daoWX(5.2),  cz: daoWZ(2.6),  rx: 6.9, rz: 4.4, y: 7.4, spd: -0.4, ph: 1.85 },
      { cx: daoWX(0.2),  cz: daoWZ(0.5),  rx: 10.5,rz: 6.5, y: 8.2, spd: 0.32, ph: 3.2 },
      { cx: daoWX(1.4),  cz: daoWZ(-4.2), rx: 6.5, rz: 4.0, y: 9.2, spd: -0.36, ph: 4.7 },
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
    const gDen = this._g(new THREE.CylinderGeometry(0.22, 0.16, 0.38, 7));
    const mDen = this._m(new THREE.MeshBasicMaterial({ color: 0xffc648 }));
    const DIEM = [
      [-6.5, 3.2], [-3.5, 4.6], [-2.5, 2.2], [-5.2, 0.2], [-3.8, 4.8], [-1.8, 1.4], [-5.6, -1.6],
      [6.0, 4.5],  [4.4, 3.2],  [7.4, 1.2],  [5.4, 4.8],  [2.5, 3.8],  [6.8, 2.6],  [3.6, 1.9],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z] = DIEM[i], wx = daoWX(x), wz = daoWZ(z), yBase = Math.max(0.6, daoWY(x, z)) + 1.5;
      const grp = new THREE.Group();
      const body = new THREE.Mesh(gDen, mDen);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xff9a28, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(2.1, 2.1, 1);
      grp.add(body, hal);
      grp.visible = false;
      this.s.add(grp);
      this.denTroi.push({ grp, halMat, x0: wx, z0: wz, yBase, ph: i / DIEM.length, spd: 0.085 + (i % 4) * 0.018 });
    }
  }

  // Giữ đúng 120 hạt thời tiết trong ttInfo (tương thích phép thử bando3d.cjs), nhưng chỉ bật vào ban đêm để ban ngày trong trẻo sắc nét, KHÔNG hạt bụi trôi nổi!
  _dungThoiTiet() {
    const N = 120, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    this.ttInfo = [];
    let sd = 4242;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const v = i < 40 ? 0 : i < 80 ? 1 : 2;
      const b = DAO_BAI[v];
      const x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      const y = Math.max(0.3, daoWY(x, z)) + 0.6 + R() * 3.2;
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
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(155./max(1.,-mv.z),2.8,10.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.1,d)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    this.ttMesh = new THREE.Points(geo, this.ttMat);
    this.ttMesh.visible = false; // tắt hẳn ban ngày cho không gian trong trẻo
    this.s.add(this.ttMesh);
  }

  // Đom đóm, linh khí & tàn lửa lung linh CHỈ hiện vào ban đêm (loại bỏ hoàn toàn hạt bụi thừa ban ngày!)
  _dungDomDomDem() {
    let sd = 7777;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    const NN = 120, pN = new Float32Array(NN * 3), cN = new Float32Array(NN * 3), phN = new Float32Array(NN);
    this.domInfo = [];
    for (let i = 0; i < NN; i++) {
      const v = i < 46 ? 0 : i < 82 ? 1 : 2, b = DAO_BAI[v];
      let x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      if (v === 0 && i < 14) { x = -5.6 + (R() - 0.5) * 3.2; z = -2.1 + (R() - 0.5) * 2.8; }
      const y = Math.max(0.35, daoWY(x, z)) + 0.55 + R() * 3.5;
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
      vertexShader: 'attribute vec3 color;attribute float aPh;uniform float uT;varying vec3 vC;varying float vA;void main(){vC=color;vA=.22+.78*pow(.5+.5*sin(uT*3.8+aPh),2.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((155.+115.*vA)/max(1.,-mv.z),2.8,11.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float core=smoothstep(.22,.02,d);float glow=smoothstep(.5,.06,d)*.62;vec3 c=mix(vC,vec3(1.),core*.62);gl_FragColor=vec4(c,(glow+core*.7)*uOp*vA);}',
    }));
    this.domMesh = new THREE.Points(gN, this.domMat);
    this.domMesh.visible = false;
    this.s.add(this.domMesh);
  }

  // Tạo khối linh thú đất nặn 3D tạm đặt chân tại y=0 (chỉ hiện trong tích tắc lúc chờ tải lưới 3D thật hoặc trong môi trường thử không có file luoi)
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

  // Gắn mô hình 3D đất nặn hoàn chỉnh (class Con) đặt chân chuẩn tại y=0 khi lưới LUOI[k] đã sẵn sàng!
  _ganCon3D(p, idx) {
    const k = p.id + (p.evo || '');
    if (p.con || typeof Con === 'undefined' || typeof LUOI === 'undefined' || !LUOI[k]) return false;
    try {
      if (p.tam) { p.holder.remove(p.tam); p.tam = null; }
      const con = new Con({ id: p.id, evo: p.evo, side: 0, i: idx % 3, lv: 1 }, p.holder, 3);
      con.g.position.set(0, 0, 0); // mặt phẳng đặt chân cố định y = 0, khớp hoàn toàn với địa hình!
      con.yaw = p.yaw;
      con.apTu();
      p.con = con;
      p.holder.scale.setScalar(1.06);
      return true;
    } catch (e) {
      console.warn('thu3d map', k, e);
      return false;
    }
  }

  nangCapThu3D() {
    if (!this.mo_) return;
    this.thuDi.forEach((p, idx) => {
      if (!p.con) this._ganCon3D(p, idx);
    });
  }

  // Đồng bộ tối đa 8 linh thú người chơi đang có bằng mô hình 3D hoàn chỉnh di chuyển trên mặt đảo tại y=0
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

    chon.forEach((p, idx) => {
      const q = p.que == null ? 0 : p.que;
      const b = DAO_BAI[q] || DAO_BAI[0];
      const ang = idx * 2.1 + 0.5;
      const cx = (b.x0 + b.x1) * 0.5, cz = (b.z0 + b.z1) * 0.5;
      const x = Math.min(b.x1 - 0.5, Math.max(b.x0 + 0.5, cx + Math.cos(ang) * 1.9));
      const z = Math.min(b.z1 - 0.5, Math.max(b.z0 + 0.5, cz + Math.sin(ang) * 1.5));
      const wx = daoWX(x), wz = daoWZ(z), wy = Math.max(0.18, daoWY(x, z));

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      // Bóng mềm chạm đất ngay dưới chân y = 0.03
      const bong = new THREE.Mesh(
        this._g(new THREE.PlaneGeometry(1.18, 1.18)),
        this._m(new THREE.MeshBasicMaterial({ map: this.bongTex, transparent: true, depthWrite: false }))
      );
      bong.rotation.x = -Math.PI / 2;
      bong.position.y = 0.04;
      grp.add(bong);

      const holder = new THREE.Group();
      holder.position.y = 0; // luôn đặt chân ở y = 0
      grp.add(holder);
      this.s.add(grp);

      const rec = {
        id: p.id, evo: p.evo || 0, que: q,
        x, z, wx, wz, wy, gx: x, gz: z,
        cho: 0.4 + (idx % 4) * 0.5,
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
    if (!this.s.fog) this.s.fog = new THREE.Fog(tr.fog, 48, 128);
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
    for (const ts of this.tiaSang) {
      lerpCol(ts.mat.color, tr.rayCol || 0xfff2ba);
    }
    for (const bm of this._bienMats) {
      bm.emissiveIntensity += ((tgtN > 0.5 ? 0.78 : 0.1) - bm.emissiveIntensity) * k;
    }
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

  phong(he) {
    this.c.gDist = Math.min(24.5, Math.max(10.2, this.c.gDist * he));
  }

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
    const camD = this.c.dist * 1.48;
    this.cam.position.set(
      txW,
      tyW + Math.sin(pitch) * camD,
      tzW + Math.cos(pitch) * camD
    );
    this.cam.lookAt(txW, tyW, tzW);
    this.cam.updateMatrixWorld();

    // Bầu trời & ánh sáng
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

    // Trăng & sao băng ban đêm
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
        this.saoBang.position.set(14 + Math.random() * 14, 19 + Math.random() * 6, -24 - Math.random() * 10);
      }
      if (this.sbP > 0 && nf > 0.3) {
        this.sbP = Math.max(0, this.sbP - s * 1.8);
        this.saoBang.position.x -= s * 28;
        this.saoBang.position.y -= s * 11;
        this.sbMat.opacity = Math.sin(this.sbP * Math.PI) * nf;
      } else {
        this.sbMat.opacity = 0;
      }
    }

    const rayBase = tr.rayOp != null ? tr.rayOp : 0.24;
    for (const ts of this.tiaSang) {
      ts.mat.opacity = rayBase * (0.72 + 0.28 * Math.sin(this.t * 1.2 + ts.ph));
      ts.grp.position.x = ts.x0 + Math.sin(this.t * 0.35 + ts.ph) * 0.55;
      ts.grp.rotation.z = nf > 0.5 ? 0.26 : -0.34;
    }

    for (const m of this.mayBay) {
      m.grp.position.x += s * m.spd;
      if (m.grp.position.x > 30) m.grp.position.x = -30;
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
        dt0.yBase + p * 11.2,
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
      bp.setY(i, this.bienY0[i] + Math.sin(this.t * 1.5 + bx * 0.16 + bz * 0.14) * 0.11);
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

    // Sương mù che ải chưa mở & đèn mốc ải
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

    // Mốc sáng vàng trên ải nên đánh tiếp
    const curI = st.cur != null ? st.cur : 0;
    const mc = this.moc[curI];
    if (mc && this.goi) {
      this.goi.g.visible = true;
      this.goi.g.position.set(mc.wx, mc.wy, mc.wz);
      const sc = 0.92 + 0.16 * Math.sin(this.t * 4.2);
      this.goi.vong.scale.setScalar(sc);
      this.goi.sao.position.y = 3.55 + Math.sin(this.t * 3.4) * 0.26;
      this.goi.sao.rotation.y = this.t * 2.1;
    }

    if (this.daDen) {
      this.daDen.visible = !!st.daMo;
      this.daDen.scale.setScalar(0.9 + 0.18 * Math.sin(this.t * 2.8));
    }
    if (this.batPos && this.batPos.non) {
      this.batPos.non.position.y = 0.65 + Math.abs(Math.sin(this.t * 2.2)) * 0.1;
    }

    // 120 hạt thời tiết & 120 đom đóm/tàn lửa: TẮT HẲN ban ngày để khung cảnh trong trẻo, sắc nét tuyệt đối!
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
        if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 4.4 || y < gnd + 0.25) {
          x = b.x0 + ((i * 73 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 41 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.3, daoWY(x, z)) + (info.v === 1 ? 3.5 : 0.4);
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
          if (Math.hypot(x + 5.6, z + 2.1) > 2.4 || y < gnd + 0.3 || y > gnd + 4.4) {
            x = -5.6 + Math.cos(this.t + i) * 1.4; z = -2.1 + Math.sin(this.t + i) * 1.4; y = gnd + 0.8 + (i % 5) * 0.5;
          }
        } else if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 4.5 || y < gnd + 0.3) {
          x = b.x0 + ((i * 67 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 43 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.3, daoWY(x, z)) + 0.6 + (i % 5) * 0.5;
        }
        dp0.setXYZ(i, daoWX(x), y, daoWZ(z));
      }
      dp0.needsUpdate = true;
    }

    // Sấm sét + tia sét 3D thật nổ trên Đền Thượng Đỉnh Sấm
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

    // Linh thú 3D hoàn chỉnh tự do đi dạo trên địa hình (chân giữ chuẩn y=0, xoay mượt hướng đi, thở & chớp mắt, nhảy vui khi chạm!)
    this.nangCapThu3D();
    for (const p of this.thuDi) {
      if (p.nhay > 0) p.nhay = Math.max(0, p.nhay - s * 2.1);
      const dx = p.gx - p.x, dz = p.gz - p.z, d = Math.hypot(dx, dz);
      let hop = 0, nghieng = 0;
      if (d > 0.08) {
        const sp = 0.68 * s;
        const k = Math.min(1, sp / d);
        p.x += dx * k; p.z += dz * k;
        const tgtYaw = Math.atan2(dx, dz) * (180 / Math.PI);
        let diff = ((tgtYaw - p.yaw + 540) % 360) - 180;
        p.yaw += diff * Math.min(1, s * 6.5);
        p.buoc += s * 8.2;
        hop = Math.abs(Math.sin(p.buoc)) * 0.14;
        nghieng = Math.sin(p.buoc) * 4.5;
      } else {
        p.cho -= s;
        if (p.cho <= 0) {
          const b = DAO_BAI[p.que] || DAO_BAI[0];
          for (let tr0 = 0; tr0 < 6; tr0++) {
            const nx = b.x0 + 0.5 + Math.random() * (b.x1 - b.x0 - 1.0);
            const nz = b.z0 + 0.5 + Math.random() * (b.z1 - b.z0 - 1.0);
            if (daoCao(nx, nz) > 0.25 && Math.hypot(nx + 1.8, nz - 1.4) > 1.45 && Math.hypot(nx - 3.8, nz - 2.4) > 1.55) {
              p.gx = nx; p.gz = nz; break;
            }
          }
          p.cho = 1.4 + Math.random() * 2.4;
        }
      }
      const nhayH = p.nhay > 0 ? Math.sin(p.nhay * Math.PI) * 0.95 : 0;
      p.wx = daoWX(p.x); p.wz = daoWZ(p.z); p.wy = Math.max(0.18, daoWY(p.x, p.z));
      p.grp.position.set(p.wx, p.wy, p.wz);
      p.holder.position.y = hop + nhayH; // khi đứng yên hop=0, nhayH=0 -> chân đặt đúng y=0 trên mặt đất!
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
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.wx, m.wy + 2.3, m.wz, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.wx, this.daPos.wy + 3.4, this.daPos.wz, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.wx, this.batPos.wy + 1.45, this.batPos.wz, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.wx, p.wy + 1.1, p.wz, vw, vh)));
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
    this._bienMats = [];
  }
}
