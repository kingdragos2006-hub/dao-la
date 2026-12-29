// ===== Bản đồ sống 3D (v2.5.8): hòn đảo đất nặn chia 3 vùng tách bạch, ngày/đêm biến đổi hoành tráng với ánh sáng, tia nắng/trăng, mây, chim, thuyền, đèn trời, đom đóm, dung nham và sét =====
const DAO_AI = [
  // Vùng 0: Bãi Sương (tây nam — làng lúa, tre xanh, cổng gạch, ao làng)
  { i: 0, a: 0, x: -8.2, z: 4.5, loai: 'co' },
  { i: 1, a: 0, x: -6.4, z: 1.7, loai: 'ruong' },
  { i: 2, a: 0, x: -4.1, z: 3.9, loai: 'cong' },
  { i: 3, a: 0, x: -1.9, z: 1.3, loai: 'ao', boss: 1 },
  // Vùng 1: Vịnh Nồm (đông nam — vịnh cát biển, đầm sen, sân đình lễ hội, cầu ngói)
  { i: 4, a: 1, x: 1.4, z: 4.5, loai: 'lay' },
  { i: 5, a: 1, x: 4.0, z: 2.9, loai: 'sen' },
  { i: 6, a: 1, x: 6.3, z: 4.2, loai: 'dinh' },
  { i: 7, a: 1, x: 8.1, z: 0.5, loai: 'cau', boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan (phía bắc — vách đá bazan, rừng than dung nham, đường mây, đàn sấm)
  { i: 8, a: 2, x: 4.5, z: -2.4, loai: 'vach' },
  { i: 9, a: 2, x: 1.5, z: -3.4, loai: 'than' },
  { i: 10, a: 2, x: -2.1, z: -4.7, loai: 'may' },
  { i: 11, a: 2, x: 1.2, z: -6.4, loai: 'sam', boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -5.5, z: -2.1, a: 0 }, // Cây Đa cổ thụ linh thiêng
  bat: { id: 'bat', x: -1.3, z: 5.1,  a: 0 }, // Bãi Trốn Tìm
};
const DAO_VUNG = [
  { x: -5.0, z: 2.8, dist: 16.5 }, // Bãi Sương
  { x: 4.8,  z: 2.8, dist: 16.5 }, // Vịnh Nồm
  { x: 1.2,  z: -4.3, dist: 16.5 }, // Đỉnh Sấm Khan
];
const DAO_BAI = [
  { x0: -8.8, x1: -1.6, z0: 0.8, z1: 5.2 },
  { x0: 1.2,  x1: 7.4,  z0: 0.4, z1: 5.0 },
  { x0: -3.6, x1: 5.2,  z0: -6.4, z1: -1.8 },
];

// Suối nhỏ uốn lượn ngăn ranh tự nhiên giữa Bãi Sương (tây) và Vịnh Nồm (đông)
function daoSuoiX(z) {
  return -0.25 + Math.sin(z * 0.72 + 0.4) * 0.42;
}

// Địa hình hòn đảo hình chiếc lá chia 3 vùng (hàm giải tích nhanh, dùng chung cho đất, công trình, sương và thú đi bộ)
function daoCao(x, z) {
  const g = (cx, cz, rx, rz) => {
    const dx = (x - cx) / rx, dz = (z - cz) / rz;
    return Math.exp(-(dx * dx + dz * dz));
  };
  let m =
    g(-5.4, 2.7, 5.4, 4.3) * 1.18 +
    g(4.8, 2.4, 5.5, 4.3) * 1.12 +
    g(0.6, -4.4, 6.4, 4.1) * 1.38 +
    g(0.0, 0.8, 4.8, 3.6) * 0.72 +
    g(-5.5, -2.1, 3.2, 2.8) * 0.92 +
    g(8.1, 0.5, 2.5, 2.2) * 0.62;
  if (m < 0.36) return -0.85 + (m / 0.36) * 0.8;
  let h = (m - 0.36) * 1.28;
  // Nâng cao dần thành dãy núi Đỉnh Sấm hùng vĩ ở phía bắc (tách hẳn bậc độ cao với 2 vùng đồng bằng)
  const nui = g(0.9, -5.2, 5.4, 3.4);
  h += nui * 2.25 + g(1.2, -6.4, 2.3, 2.0) * 1.05;
  // Gợn đất nặn tự nhiên
  h += Math.sin(x * 0.62 + z * 0.45) * 0.08 + Math.cos(x * 0.38 - z * 0.72) * 0.06;
  // Hạ nhẹ mặt ao làng, đầm sen và dòng suối phân vùng
  h -= g(-1.9, 1.3, 1.25, 1.05) * 0.55;
  h -= g(4.0, 2.9, 1.3, 1.05) * 0.5;
  if (z > -0.6 && z < 5.6) {
    const ds = Math.abs(x - daoSuoiX(z));
    if (ds < 0.65) h -= (1 - ds / 0.65) * 0.24;
  }
  return Math.max(-0.85, h);
}

// Bầu trời & ánh sáng: chế độ Ban Ngày (dem=0) LUÔN rực nắng ấm theo 4 buổi sáng/trưa/chiều/xế để tách bạch tuyệt đối với Đảo Đêm (dem=1)
function daoTroi(gio, dem) {
  if (dem) {
    return {
      sky: 0x060b1f, fog: 0x0a1230, sea: 0x071330, foam: 0x4f78bf,
      hSky: 0x4b6cc4, hGnd: 0x150c2b, hI: 0.56,
      sCol: 0x8cb8ff, sI: 0.98, sPos: [11, 15, -8],
      rimCol: 0x6280e8, rimI: 0.62,
      stars: 1.0, lantern: 1.85, night: 1.0, fogA: 0.84,
      rayCol: 0x7db2ff, rayOp: 0.22,
    };
  }
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) {
    // Sáng sớm: nắng mai vàng hồng trong trẻo, sương sớm ấm áp
    return {
      sky: 0x9ce2f7, fog: 0xc9effa, sea: 0x229dc2, foam: 0xf2faf8,
      hSky: 0xe6f8ff, hGnd: 0xc9a068, hI: 1.75,
      sCol: 0xffe0a0, sI: 2.8, sPos: [16, 13, 9],
      rimCol: 0xfff0c8, rimI: 0.55,
      stars: 0.0, lantern: 0.1, night: 0.0, fogA: 0.86,
      rayCol: 0xffe49c, rayOp: 0.34,
    };
  }
  if (g >= 9 && g < 16) {
    // Trưa nắng rực rỡ: trời xanh ngọc, biển sáng lấp lánh, bóng rõ sắc nét
    return {
      sky: 0x5ecbf2, fog: 0xa4e2f7, sea: 0x1890ba, foam: 0xf8fdfc,
      hSky: 0xeffaff, hGnd: 0xd4a46a, hI: 1.95,
      sCol: 0xfff4d4, sI: 3.05, sPos: [-9, 19, 11],
      rimCol: 0xc8f0ff, rimI: 0.55,
      stars: 0.0, lantern: 0.0, night: 0.0, fogA: 0.85,
      rayCol: 0xfff2ba, rayOp: 0.38,
    };
  }
  if (g >= 16 && g < 19) {
    // Nắng chiều mật ong: ánh vàng cam rực rỡ phủ xuống cả hòn đảo
    return {
      sky: 0xf0aa66, fog: 0xf7caa0, sea: 0x2c84a6, foam: 0xffe2c4,
      hSky: 0xffe2bc, hGnd: 0xab764e, hI: 1.65,
      sCol: 0xffb868, sI: 2.9, sPos: [-17, 11, 10],
      rimCol: 0xffd08a, rimI: 0.65,
      stars: 0.0, lantern: 0.28, night: 0.04, fogA: 0.84,
      rayCol: 0xffc876, rayOp: 0.42,
    };
  }
  // Xế chiều nắng ấm (khi giờ máy đã tối nhưng người chơi vẫn đang mở bản đồ Ban Ngày): vẫn sáng rực nắng vàng dịu để phân biệt rõ 100% với Đảo Đêm
  return {
    sky: 0x86c7e8, fog: 0xc4e2f2, sea: 0x2186ad, foam: 0xf0f8fa,
    hSky: 0xdef2ff, hGnd: 0xb89060, hI: 1.72,
    sCol: 0xffda94, sI: 2.75, sPos: [14, 15, 9],
    rimCol: 0xffe8ba, rimI: 0.55,
    stars: 0.0, lantern: 0.18, night: 0.0, fogA: 0.85,
    rayCol: 0xffe296, rayOp: 0.32,
  };
}

// Hạt / vầng sáng mềm làm texture dùng chung (tối ưu bộ nhớ GPU)
function taoHatTex(kieu) {
  const sz = kieu === 'tia' ? 64 : 64;
  const c = mkCanvas(sz, sz), g = c.getContext('2d');
  if (kieu === 'tia') {
    const lg = g.createLinearGradient(0, 0, 0, sz);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.22, 'rgba(255,255,255,0.72)');
    lg.addColorStop(0.75, 'rgba(255,255,255,0.28)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg;
    g.fillRect(0, 0, sz, sz);
    // Làm mềm hai cạnh ngang để tia nắng/trăng mượt không có viền cứng
    g.globalCompositeOperation = 'destination-in';
    const hg = g.createLinearGradient(0, 0, sz, 0);
    hg.addColorStop(0, 'rgba(255,255,255,0)');
    hg.addColorStop(0.32, 'rgba(255,255,255,1)');
    hg.addColorStop(0.68, 'rgba(255,255,255,1)');
    hg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = hg;
    g.fillRect(0, 0, sz, sz);
  } else {
    const rg = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    if (kieu === 'bong') {
      rg.addColorStop(0, 'rgba(14,22,28,0.48)');
      rg.addColorStop(0.65, 'rgba(14,22,28,0.22)');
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
    g.fillStyle = rg;
    g.fillRect(0, 0, 64, 64);
  }
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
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
    this.c = { tx: -5.0, tz: 2.8, gx: -5.0, gz: 2.8, dist: 15.5, gDist: 15.5, vx: 0, vz: 0, keo: 0 };
    this.moc = [];
    this.suong = [];
    this.denMoc = [];
    this.danMoc = [];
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
    this.petTex = new Map();
    this._v = new THREE.Vector3();
    this.dem = 0;
    this.gio = 12;
    this.nightF = 0;
    // Các nhóm hiệu ứng & vật thể sống tách ngày/đêm và tách vùng
    this.denVung = [];     // 6 đèn điểm tô sáng từng vùng ban đêm
    this.quangDem = [];    // vầng sáng mặt đất + quầng đèn lồng ban đêm
    this.cuaSoDem = [];    // cửa sổ nhà / đình phát sáng ấm ban đêm
    this.hoaSenDem = [];   // hoa sen phát quang ban đêm
    this.dungNham = [];    // khe dung nham / than rực cháy trên Rừng Than
    this.hoatVat = [];     // guồng nước, diều, cờ hội, lửa trại, đèn lắc, tinh thể sấm, tre dừa đung đưa
    this.thuyen = [];      // thuyền buồm nâu chạy quanh Vịnh Nồm (có đèn mũi ban đêm)
    this.hoaDang = [];     // đèn hoa đăng trôi trên Ao Làng & Đầm Sen ban đêm
    this.mayBay = [];      // mây 3D trôi trên đảo
    this.chimBay = [];     // đàn cò/hải âu bay lượn ban ngày
    this.denTroi = [];     // đèn trời thả lên bầu trời đêm
    this.tiaSang = [];     // cột tia nắng xiên (ngày) / cột ánh trăng (đêm)
    this.songBo = [];      // vòng bọt sóng vỗ quanh bờ biển & mặt ao
    this.nuocMats = [];    // mặt nước ao/đầm/suối đổi màu theo ngày/đêm
    this.trang = null;     // vầng trăng & quầng trăng trên trời đêm
    this.saoBang = null;   // sao băng vụt ngang trời đêm
    this.sbT = 2.8;
    this.sbP = 0;
    this.daVongDem = null; // vòng hào quang linh thiêng dưới gốc Cây Đa ban đêm
  }

  _g(geo) { this.geos.push(geo); return geo; }
  _m(mat) { this.mats.push(mat); return mat; }
  _tx(tex) { this.texs.push(tex); return tex; }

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
    r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = chat !== 'nhe';
    if (r.shadowMap.enabled) r.shadowMap.type = THREE.PCFShadowMap;

    const s = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(34, cv.width / Math.max(1, cv.height), 0.5, 115);
    this.r = r; this.cv = cv; this.s = s; this.cam = cam; this.w = cv.width; this.h = cv.height;

    this.hatTex = this._tx(taoHatTex('hat'));
    this.bongTex = this._tx(taoHatTex('bong'));
    this.quangTex = this._tx(taoHatTex('quang'));
    this.tiaTex = this._tx(taoHatTex('tia'));

    // Ánh sáng bầu trời + mặt trời / ánh trăng
    this.hemi = new THREE.HemisphereLight(0xeefaff, 0xd4a46a, 1.85);
    this.sun = new THREE.DirectionalLight(0xfff4d4, 2.95);
    this.sun.position.set(-9, 19, 11);
    if (r.shadowMap.enabled) {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(1024, 1024);
      Object.assign(this.sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 2, far: 48 });
      this.sun.shadow.bias = -0.0008;
      this.sun.shadow.normalBias = 0.04;
    }
    this.rim = new THREE.DirectionalLight(0xc8f0ff, 0.55);
    this.rim.position.set(12, 8, -12);
    s.add(this.hemi, this.sun, this.sun.target, this.rim);

    // 6 nguồn sáng điểm đặc trưng từng vùng (bừng lên rực rỡ vào ban đêm, tách bạch không khí 3 vùng đất)
    const DEN_VUNG = [
      // Bãi Sương: ánh đèn lồng làng ấm vàng cam ở Cổng Gạch & Ao Làng
      { x: -4.1, z: 3.9, dy: 1.5, col: 0xffa634, dist: 7.5, dayI: 0.0, nightI: 5.8, spd: 3.1, amp: 0.14 },
      { x: -1.9, z: 1.3, dy: 1.3, col: 0xffbd48, dist: 6.8, dayI: 0.0, nightI: 4.6, spd: 2.5, amp: 0.12 },
      // Vịnh Nồm: lễ hội lửa ấm ở Sân Đình & ánh sen phát quang xanh ngọc-hồng ở Đầm Sen
      { x: 6.3,  z: 4.2, dy: 1.6, col: 0xff7e26, dist: 8.2, dayI: 0.0, nightI: 6.5, spd: 4.6, amp: 0.18 },
      { x: 4.0,  z: 2.9, dy: 1.1, col: 0x52f2dc, dist: 6.8, dayI: 0.0, nightI: 4.8, spd: 2.2, amp: 0.16 },
      // Đỉnh Sấm Khan: ánh dung nham cam đỏ rực Rừng Than & năng lượng sấm xanh tím Đỉnh Sấm
      { x: 1.5,  z: -3.4, dy: 1.3, col: 0xff4614, dist: 8.2, dayI: 1.6, nightI: 7.2, spd: 5.2, amp: 0.22 },
      // Cây Đa cổ thụ: ánh linh khí lục-vàng huyền ảo dưới tán đa
      { x: -5.5, z: -2.1, dy: 1.9, col: 0x7effa2, dist: 7.2, dayI: 0.0, nightI: 5.2, spd: 2.4, amp: 0.16 },
    ];
    for (const d of DEN_VUNG) {
      const l = new THREE.PointLight(d.col, d.dayI, d.dist, 1.5);
      l.position.set(d.x, Math.max(0.2, daoCao(d.x, d.z)) + d.dy, d.z);
      s.add(l);
      this.denVung.push(Object.assign({ light: l, ph: d.x * 0.7 + d.z }, d));
    }

    // Ánh chớp sét trên Đỉnh Sấm (khớp luật Sấm khan / Sét tìm người)
    this.setDen = new THREE.PointLight(0x8fd8ff, 0, 15);
    this.setDen.position.set(1.2, daoCao(1.2, -6.4) + 3.4, -6.4);
    s.add(this.setDen);

    // Dựng các lớp cảnh hòn đảo phong phú
    this._dungBien();
    this._dungDat();
    this._dungBoBien();
    this._dungDuong();
    this._dungCacMoc();
    this._dungDacBiet();
    this._dungCayCo();
    this._dungGoiY();
    this._dungSao();
    this._dungTrang();
    this._dungTiaSang();
    this._dungMay();
    this._dungChim();
    this._dungDenTroi();
    this._dungThoiTiet();
    this._dungBuiVaDomDom();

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

  // Thêm quầng sáng cộng sáng (trên mặt đất hoặc quanh đèn lồng) bừng lên vào ban đêm
  _themQuang(x, y, z, sz, colHex, opNight, ph = 0, flat = false, opDay = 0) {
    let mesh;
    if (flat) {
      const mat = this._m(new THREE.MeshBasicMaterial({
        map: this.quangTex, color: colHex, transparent: true, opacity: opDay,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      mesh = new THREE.Mesh(this._g(new THREE.PlaneGeometry(sz, sz)), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
    } else {
      const mat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: colHex, transparent: true, opacity: opDay,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      mesh = new THREE.Sprite(mat);
      mesh.scale.set(sz, sz, 1);
      mesh.position.set(x, y, z);
    }
    this.s.add(mesh);
    this.quangDem.push({ mesh, mat: mesh.material, sz, opNight, opDay, ph, flat });
    return mesh;
  }

  _dungBien() {
    const geo = this._g(new THREE.PlaneGeometry(80, 80, 24, 24));
    geo.rotateX(-Math.PI / 2);
    this.bienMat = this._m(new THREE.MeshStandardMaterial({
      color: 0x1890ba, roughness: 0.24, metalness: 0.16, flatShading: true,
    }));
    this.bien = new THREE.Mesh(geo, this.bienMat);
    this.bien.position.y = -0.08;
    this.bien.receiveShadow = true;
    this.s.add(this.bien);
    const p = geo.attributes.position;
    this.bienY0 = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) this.bienY0[i] = p.getY(i);

    // 56 hạt ánh sáng lấp lánh trên mặt biển (nắng vàng khắp biển ban ngày -> dải ánh trăng bạc lấp lánh ban đêm)
    const N = 56, pos = new Float32Array(N * 3), phs = new Float32Array(N);
    let sd = 9001;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    this.bienLapInfo = [];
    for (let i = 0; i < N; i++) {
      let x = 0, z = 0;
      for (let tr = 0; tr < 12; tr++) {
        const a = R() * Math.PI * 2, rad = 9.5 + R() * 14.5;
        x = Math.cos(a) * rad * 1.15;
        z = Math.sin(a) * rad * 0.92;
        if (daoCao(x, z) < -0.18) break;
      }
      pos[i * 3] = x; pos[i * 3 + 1] = 0.04; pos[i * 3 + 2] = z;
      phs[i] = R() * 6.28;
      this.bienLapInfo.push({ x, z, ph: phs[i], moonPath: Math.abs(x - 6.5 - z * 0.35) < 5.5 });
    }
    const gL = this._g(new THREE.BufferGeometry());
    gL.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    gL.setAttribute('aPh', new THREE.BufferAttribute(phs, 1));
    this.bienLapMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(0xfff7d6) }, uOp: { value: 0.72 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aPh;uniform float uT;varying float vA;void main(){vA=.25+.75*pow(.5+.5*sin(uT*3.2+aPh),3.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((120.+90.*vA)/max(1.,-mv.z),3.,12.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform vec3 uCol;uniform float uOp;varying float vA;void main(){vec2 p=gl_PointCoord-vec2(.5);float r=length(p);if(r>.5)discard;float st=max(exp(-abs(p.x)*14.)*exp(-abs(p.y)*3.2),exp(-abs(p.y)*14.)*exp(-abs(p.x)*3.2));float a=(smoothstep(.5,.05,r)*.45+st*.85)*vA*uOp;gl_FragColor=vec4(uCol,a);}',
    }));
    this.bienLap = new THREE.Points(gL, this.bienLapMat);
    this.s.add(this.bienLap);
  }

  _dungDat() {
    const geo = this._g(new THREE.PlaneGeometry(25, 21, 72, 60));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const C = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = daoCao(x, z);
      pos.setY(i, h);
      const dAo = Math.hypot(x + 1.9, z - 1.3);
      const dSen = Math.hypot(x - 4.0, z - 2.9);
      const dLay = Math.hypot(x - 1.4, z - 4.5);
      const dThan = Math.hypot(x - 1.5, z + 3.4);
      const dRuong = Math.hypot(x + 6.4, z - 1.7);
      const dCong = Math.hypot(x + 4.1, z - 3.9);
      const dDinh = Math.hypot(x - 6.3, z - 4.2);
      const dDa = Math.hypot(x + 5.5, z + 2.1);
      const dMay = Math.hypot(x + 2.1, z + 4.7);
      const dSam = Math.hypot(x - 1.2, z + 6.4);
      const dSuoi = (z > -0.6 && z < 5.6) ? Math.abs(x - daoSuoiX(z)) : 9;

      if (h < -0.02) {
        C.setHex(0x186a82);
      } else if (h < 0.23) {
        // Bờ cát vàng sáng rực tách rõ bờ biển; riêng chân núi bắc là bờ đá xám sẫm
        C.setHex(z < -1.8 ? 0x6b6770 : x > 0.2 ? 0xf2d994 : 0xe4cd90);
      } else if (dAo < 1.35 || dSen < 1.4 || dSuoi < 0.42) {
        C.setHex(dSen < 1.4 ? 0x2caea8 : 0x39a4b8); // ao làng, đầm sen & suối phân vùng
      } else if (z < -1.15 - Math.sin(x * 0.45) * 0.38) {
        // ===== VÙNG 2: ĐỈNH SẤM KHAN — đá bazan tím-xám, rừng than dung nham cháy, đỉnh sấm sáng =====
        if (dThan < 1.95) {
          const khe = Math.sin(x * 4.5 + z * 3.8) > 0.72 && dThan < 1.25;
          C.setHex(khe ? 0xc84b1e : 0x2f282e);
        } else if (dSam < 1.65) {
          C.setHex(0x6d6882);
        } else if (dMay < 1.75) {
          C.setHex(0x8893a6);
        } else if (h > 2.65) {
          C.setHex(0x7c7585);
        } else if (h > 1.65) {
          C.setHex(0x5b5260);
        } else {
          C.setHex(0x4d4a54);
        }
      } else if (x < daoSuoiX(z)) {
        // ===== VÙNG 0: BÃI SƯƠNG — cỏ xanh mướt, ruộng lúa vàng ươm, sân gạch đỏ, rêu cổ Cây Đa =====
        if (dDa < 2.2) C.setHex(0x3b7d42);
        else if (dRuong < 1.65) C.setHex(((Math.floor((x + z) * 2.2) & 1) ? 0xd9b84a : 0xc7a038)); // thửa ruộng lúa vàng kẻ sọc
        else if (dCong < 1.25) C.setHex(0xc8895c); // sân gạch đỏ trước cổng làng
        else C.setHex(h > 0.9 ? 0x4b9944 : 0x62b450);
      } else {
        // ===== VÙNG 1: VỊNH NỒM — cát nắng ấm, bãi lầy bùn nâu, sân đình ngói gạch rực =====
        if (dLay < 1.65) C.setHex(0x725d42);
        else if (dDinh < 1.6) C.setHex(0xd4965b); // sân đình gạch bát tràng rộng
        else if (Math.hypot(x - 8.1, z - 0.5) < 1.7) C.setHex(0xe2c482); // mũi cát Cầu Gió
        else C.setHex(h > 0.85 ? 0x99b854 : 0xb3ca68); // cỏ nắng pha vàng cát, tách rõ khỏi xanh mướt của Bãi Sương!
      }
      const n = Math.sin(x * 2.1 + z * 1.7) * 0.036;
      col[i * 3] = Math.min(1, Math.max(0, C.r + n));
      col[i * 3 + 1] = Math.min(1, Math.max(0, C.g + n));
      col[i * 3 + 2] = Math.min(1, Math.max(0, C.b + n));
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mat = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.88, metalness: 0.03, flatShading: true,
    }));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.s.add(mesh);

    // Mặt nước Ao Làng, Đầm Sen và dòng suối phân vùng (đổi sắc lung linh giữa ngày nắng và đêm trăng)
    const nuocAo = this._m(new THREE.MeshStandardMaterial({
      color: 0x3ec8d4, emissive: 0x104458, emissiveIntensity: 0.08, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.9,
    }));
    const nuocSen = this._m(new THREE.MeshStandardMaterial({
      color: 0x34c4b2, emissive: 0x186e68, emissiveIntensity: 0.1, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.9,
    }));
    this.nuocMats.push(
      { mat: nuocAo, dayC: 0x3ec8d4, nightC: 0x164468, dayE: 0.05, nightE: 0.55 },
      { mat: nuocSen, dayC: 0x34c4b2, nightC: 0x1a5a6e, dayE: 0.06, nightE: 0.72 }
    );
    const ponds = [
      { px: -1.9, pz: 1.3, rx: 1.22, rz: 1.0, mat: nuocAo },
      { px: 4.0,  pz: 2.9, rx: 1.32, rz: 1.06, mat: nuocSen },
    ];
    for (const p of ponds) {
      const y0 = daoCao(p.px, p.pz) + 0.19;
      const m = new THREE.Mesh(this._g(new THREE.CylinderGeometry(1, 1, 0.06, 18)), p.mat);
      m.scale.set(p.rx, 1, p.rz);
      m.position.set(p.px, y0, p.pz);
      this.s.add(m);
      // Gợn sóng lan trên mặt ao/đầm
      const rMat = this._m(new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
      const ring = new THREE.Mesh(this._g(new THREE.RingGeometry(0.45, 0.53, 20)), rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(p.px, y0 + 0.04, p.pz);
      this.s.add(ring);
      this.songBo.push({ mesh: ring, mat: rMat, base: 1.0, ph: p.px, loai: 'ao' });
    }

    // Dải suối trong vắt & cầu gỗ cong nối Bãi Sương sang Vịnh Nồm
    const gSuoi = this._g(new THREE.PlaneGeometry(0.46, 0.58));
    gSuoi.rotateX(-Math.PI / 2);
    for (let k = 0; k < 11; k++) {
      const sz = -0.3 + k * 0.52, sx = daoSuoiX(sz), sy = daoCao(sx, sz) + 0.05;
      if (sy < 0.02) continue;
      const seg = new THREE.Mesh(gSuoi, nuocAo);
      seg.position.set(sx, sy, sz);
      seg.rotation.y = -Math.cos(sz * 0.72 + 0.4) * 0.3;
      this.s.add(seg);
    }
    // Cầu gỗ vòm đỏ son bắc qua suối ngăn ranh 2 vùng (kèm đôi đèn đầu cầu sáng ấm ban đêm)
    const czC = 3.1, cxC = daoSuoiX(czC), cyC = Math.max(0.18, daoCao(cxC, czC));
    const cauRan = new THREE.Group();
    cauRan.position.set(cxC, cyC, czC);
    const mGoCau = this._matClay(0x9a5b32), mSonCau = this._matClay(0xc83e2b);
    const san = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.15, 0.12, 0.52)), mGoCau);
    san.position.y = 0.2; san.castShadow = true; san.receiveShadow = true;
    cauRan.add(san);
    for (const dz of [-0.24, 0.24]) {
      const tay = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.15, 0.14, 0.05)), mSonCau);
      tay.position.set(0, 0.34, dz); tay.castShadow = true;
      cauRan.add(tay);
    }
    for (const dx of [-0.52, 0.52]) {
      const denC = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.075, 6, 5)), this._matClay(0xffb838, 0.3, 0xff9a1c, 1.0));
      denC.position.set(dx, 0.48, 0.22);
      cauRan.add(denC);
      this._themQuang(cxC + dx, cyC + 0.5, czC + 0.22, 1.25, 0xffa832, 0.82, dx * 4, false);
    }
    this._themQuang(cxC, cyC + 0.22, czC, 2.4, 0xffaa38, 0.45, 3.1, true);
    this.s.add(cauRan);
    // Đèn hoa đăng trôi trên Ao Làng & Đầm Sen vào ban đêm
    const gHoaDang = this._g(new THREE.ConeGeometry(0.12, 0.11, 6));
    for (const [cx, cz, rad, n, col] of [[-1.9, 1.3, 0.65, 4, 0xffd258], [4.0, 2.9, 0.76, 5, 0xff9ec8]]) {
      const y0 = daoCao(cx, cz) + 0.26;
      for (let k = 0; k < n; k++) {
        const grp = new THREE.Group();
        const mL = this._m(new THREE.MeshBasicMaterial({ color: col }));
        const canh = new THREE.Mesh(gHoaDang, mL);
        canh.rotation.x = Math.PI;
        const loi = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.055, 6, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xfff8d6 })));
        loi.position.y = 0.04;
        const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
          map: this.quangTex, color: col, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false,
        })));
        hal.scale.set(0.68, 0.68, 1); hal.position.y = 0.05;
        grp.add(canh, loi, hal);
        grp.position.set(cx, y0, cz);
        grp.visible = false;
        this.s.add(grp);
        this.hoaDang.push({ grp, cx, cz, y0, rad: rad * (0.65 + (k % 3) * 0.2), ang: k * Math.PI * 2 / n, spd: (k % 2 ? 1 : -1) * (0.28 + (k % 3) * 0.08) });
      }
    }
  }

  // Bờ biển sống động: dải sóng bạc vỗ mềm quanh bờ, núi đá vôi Vịnh Nồm (kiểu Hạ Long) & thuyền buồm nâu dong buồm
  _dungBoBien() {
    // 1) Dải bọt sóng mềm vỗ đều dọc viền bờ biển (dùng cung mềm thay cho hình tròn rời rạc)
    const gSong = this._g(new THREE.PlaneGeometry(1.75, 0.62));
    gSong.rotateX(-Math.PI / 2);
    const botMat = this._m(new THREE.MeshBasicMaterial({
      map: this.hatTex, color: 0xf4fbfc, transparent: true, opacity: 0.44, depthWrite: false,
    }));
    this.botMat = botMat;
    for (let k = 0; k < 34; k++) {
      const a = k * Math.PI * 2 / 34;
      let r = 6.0;
      for (let st = 0; st < 20; st++) {
        const x = Math.cos(a) * r * 1.16, z = Math.sin(a) * r * 0.92;
        if (daoCao(x, z) < 0.0) break;
        r += 0.35;
      }
      const fx = Math.cos(a) * r * 1.16, fz = Math.sin(a) * r * 0.92;
      const m = new THREE.Mesh(gSong, botMat);
      m.position.set(fx, 0.015, fz);
      m.rotation.y = -a + Math.PI / 2;
      this.s.add(m);
      this.songBo.push({ mesh: m, mat: botMat, base: 1.05, ph: k * 0.65, loai: 'bo' });
    }
    const gBotDa = this._g(new THREE.PlaneGeometry(1.4, 1.4));
    gBotDa.rotateX(-Math.PI / 2);

    // 2) Núi đá vôi ngoài vịnh (đậm chất Vịnh Nồm, tạo chiều sâu hoành tráng ngoài khơi)
    const mKarst = this._matClay(0x527a74), mKarstTop = this._matClay(0x46884c), mKarstBac = this._matClay(0x555260);
    const KARSTS = [
      [11.4, 3.8, 1.2, 2.3, 0], [10.6, -2.5, 1.0, 1.9, 0], [7.8, 7.6, 1.15, 1.8, 0],
      [-11.8, 1.4, 1.1, 1.75, 0], [-9.2, -5.8, 1.25, 2.4, 1], [6.8, -7.8, 1.35, 2.7, 1],
    ];
    for (const [kx, kz, kw, kh, bac] of KARSTS) {
      const g = new THREE.Group();
      g.position.set(kx, -0.1, kz);
      const rock = new THREE.Mesh(this._g(new THREE.ConeGeometry(kw, kh, 7)), bac ? mKarstBac : mKarst);
      rock.position.y = kh * 0.45;
      rock.scale.set(1.0, 1.0, 0.85);
      rock.rotation.y = kx;
      rock.castShadow = true; rock.receiveShadow = true;
      g.add(rock);
      if (!bac) {
        const cap = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(kw * 0.52, 0)), mKarstTop);
        cap.position.y = kh * 0.82; cap.scale.set(1.1, 0.6, 1.1);
        g.add(cap);
      }
      const foam = new THREE.Mesh(gBotDa, botMat);
      foam.position.y = 0.12; foam.scale.setScalar(kw * 2.1);
      g.add(foam);
      this.songBo.push({ mesh: foam, mat: botMat, base: kw * 2.1, ph: kx, loai: 'bo' });
      this.s.add(g);
    }

    // 3) Hai chiếc thuyền buồm nâu dong buồm quanh Vịnh Nồm (ban đêm bật đèn lồng mũi thuyền vàng ấm!)
    const mThanT = this._matClay(0x6e4124), mBuom = this._matClay(0xc84e2c, 0.78), mCot = this._matClay(0x4c2e1b);
    const THUYEN = [
      { cx: 10.2, cz: 4.8, rx: 1.7, rz: 1.5, spd: 0.24, ph: 0.3, sc: 1.05 },
      { cx: 3.4,  cz: 8.2, rx: 2.4, rz: 1.1, spd: -0.2, ph: 2.6, sc: 0.9 },
    ];
    for (const info of THUYEN) {
      const grp = new THREE.Group();
      const than = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.95, 0.22, 0.38)), mThanT);
      than.position.y = 0.08; than.castShadow = true;
      const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.03, 0.04, 1.05, 5)), mCot);
      cot.position.set(0.04, 0.6, 0);
      const buom = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.06, 0.72, 0.52)), mBuom);
      buom.position.set(0.1, 0.66, 0); buom.rotation.y = 0.28; buom.castShadow = true;
      // Đèn mũi thuyền phát sáng rực ban đêm
      const denM = this._m(new THREE.MeshBasicMaterial({ color: 0xffd966 }));
      const den = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.09, 7, 6)), denM);
      den.position.set(0.46, 0.28, 0);
      const hal = new THREE.Sprite(this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffa638, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      })));
      hal.scale.set(1.45, 1.45, 1); hal.position.set(0.46, 0.3, 0);
      grp.add(than, cot, buom, den, hal);
      grp.scale.setScalar(info.sc);
      this.s.add(grp);
      this.thuyen.push(Object.assign({ grp, den, hal }, info));
    }
  }

  _dungDuong() {
    const daVung0 = this._matClay(0xe8d5ab, 0.92), daVung1 = this._matClay(0xecc692, 0.9), daVung2 = this._matClay(0x887f8e, 0.9);
    const gDa = this._g(new THREE.CylinderGeometry(0.18, 0.22, 0.07, 7));
    for (let i = 0; i < DAO_AI.length - 1; i++) {
      const a = DAO_AI[i], b = DAO_AI[i + 1];
      const steps = Math.max(4, Math.round(Math.hypot(b.x - a.x, b.z - a.z) * 1.35));
      for (let k = 1; k < steps; k++) {
        const t = k / steps;
        const x = a.x + (b.x - a.x) * t + Math.sin(t * Math.PI) * (i % 2 ? 0.35 : -0.35);
        const z = a.z + (b.z - a.z) * t;
        const y = Math.max(0.06, daoCao(x, z)) + 0.03;
        const st = new THREE.Mesh(gDa, z < -1.2 ? daVung2 : x > 0 ? daVung1 : daVung0);
        st.position.set(x, y, z);
        st.scale.set(0.9 + (k % 3) * 0.12, 1, 0.85);
        st.rotation.y = k * 1.1;
        st.receiveShadow = true;
        this.s.add(st);
      }
    }
  }

  _matClay(hex, rough = 0.85, em = 0x000000, emI = 0) {
    return this._m(new THREE.MeshStandardMaterial({
      color: hex, roughness: rough, metalness: 0.04, flatShading: true,
      emissive: em, emissiveIntensity: emI,
    }));
  }

  // Tạo cửa sổ phát sáng ấm (ban ngày tối gỗ, ban đêm bừng sáng vàng rực!)
  _cuaSo(w, h, d, col = 0xffcf5c) {
    const mat = this._m(new THREE.MeshStandardMaterial({
      color: 0x3b2c24, emissive: col, emissiveIntensity: 0, roughness: 0.5,
    }));
    const m = new THREE.Mesh(this._g(new THREE.BoxGeometry(w, h, d)), mat);
    this.cuaSoDem.push({ mat, col });
    return m;
  }

  _dungCacMoc() {
    const mGach = this._matClay(0xc75438), mGo = this._matClay(0x8b5a34), mDa = this._matClay(0x7c7672),
      mLa = this._matClay(0x4c9a46), mVang = this._matClay(0xe8b948), mSen = this._matClay(0xf28db2),
      mThan = this._matClay(0x322b30), mMay = this._matClay(0xf3f6fa, 0.95), mDo = this._matClay(0xd93628),
      mSuong = this._m(new THREE.MeshLambertMaterial({ color: 0xe3eef2, transparent: true, opacity: 0.86 }));
    const mVong = this._m(new THREE.MeshStandardMaterial({
      color: 0xffd85e, emissive: 0xffb830, emissiveIntensity: 0.55, roughness: 0.45,
    }));

    const gNen = this._g(new THREE.CylinderGeometry(0.62, 0.72, 0.14, 12));
    const gDen = this._g(new THREE.SphereGeometry(0.14, 8, 6));
    const gFog = this._g(new THREE.IcosahedronGeometry(0.42, 1));

    DAO_AI.forEach((m, i) => {
      const y = Math.max(0.12, daoCao(m.x, m.z));
      const grp = new THREE.Group();
      grp.position.set(m.x, y, m.z);

      const nen = new THREE.Mesh(gNen, m.boss ? mVong : mDa);
      nen.position.y = 0.06;
      nen.receiveShadow = true;
      nen.castShadow = true;
      grp.add(nen);

      const prop = new THREE.Group();
      if (m.loai === 'co') {
        // Bờ Cỏ: biển gỗ + cánh diều đỏ vàng bay lắc lư trên cao ban ngày
        const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.06, 0.07, 0.8, 6)), mGo);
        cot.position.set(0.32, 0.4, 0);
        const bang = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.46, 0.22, 0.08)), mVang);
        bang.position.set(0.32, 0.68, 0);
        const dieuG = new THREE.Group();
        dieuG.position.set(-0.22, 1.45, -0.18);
        const canh = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.36, 0.12, 4)), mDo);
        canh.rotation.set(0.55, 0.4, 0.2); canh.scale.set(1.3, 1, 0.85);
        const duoi = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.08, 0.55, 0.04)), mVang);
        duoi.position.set(0, -0.35, 0.1); duoi.rotation.z = 0.25;
        dieuG.add(canh, duoi);
        this.hoatVat.push({ k: 'dieu', obj: dieuG, y0: 1.45, ph: 0.4 });
        prop.add(cot, bang, dieuG);
        this._themQuang(m.x, y + 0.16, m.z, 2.2, 0xffbe4a, 0.42, i, true);
      } else if (m.loai === 'ruong') {
        // Ruộng Cạn: đôi đụn rơm vàng + mái nhà tranh có cửa sổ phát sáng ấm áp ban đêm
        const rom = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.36, 0.62, 8)), mVang);
        rom.position.set(0.32, 0.38, -0.14);
        const nha = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.52, 0.34, 0.42)), this._matClay(0xe2cca0));
        nha.position.set(-0.24, 0.26, 0.06);
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.48, 0.3, 4)), mVang);
        mai.rotation.y = Math.PI / 4; mai.position.set(-0.24, 0.56, 0.06);
        const win = this._cuaSo(0.16, 0.14, 0.05, 0xffca48);
        win.position.set(-0.24, 0.27, 0.27);
        prop.add(rom, nha, mai, win);
        this._themQuang(m.x - 0.24, y + 0.16, m.z + 0.25, 2.4, 0xffb83c, 0.52, i, true);
      } else if (m.loai === 'cong') {
        // Cổng Gạch: cổng tam quan có đôi đèn lồng đung đưa + cờ hội bay phấp phới
        for (const dx of [-0.36, 0.36]) {
          const tru = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.18, 0.9, 0.18)), mGach);
          tru.position.set(dx, 0.48, 0);
          prop.add(tru);
          // Đèn lồng đỏ treo hai bên cổng
          const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.11, 8, 6)), this._matClay(0xff5228, 0.4, 0xff7a1c, 0.9));
          dl.position.set(dx * 0.72, 0.72, 0.16);
          dl.scale.set(0.9, 1.2, 0.9);
          this.hoatVat.push({ k: 'den', obj: dl, ph: dx * 3 });
          prop.add(dl);
          this._themQuang(m.x + dx * 0.72, y + 0.75, m.z + 0.18, 1.4, 0xff9a2e, 0.85, i + dx, false);
        }
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.74, 0.38, 4)), mGach);
        mai.rotation.y = Math.PI / 4; mai.position.set(0, 1.06, 0);
        // Cờ hội đỏ phấp phới trên đỉnh mái
        const co = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.32, 0.16, 0.03)), mDo);
        co.position.set(0.16, 1.32, 0);
        this.hoatVat.push({ k: 'co', obj: co, ph: 1.2 });
        prop.add(mai, co);
        this._themQuang(m.x, y + 0.16, m.z + 0.2, 3.6, 0xff9e32, 0.65, i, true);
      } else if (m.loai === 'ao') {
        // Ao Làng: Thủy Đình 2 tầng có đèn lồng sáng rực mặt nước
        const mai1 = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.66, 0.36, 6)), mGach);
        mai1.position.set(0, 0.86, 0);
        const mai2 = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.42, 0.28, 6)), mGach);
        mai2.position.set(0, 1.16, 0);
        for (let k = 0; k < 4; k++) {
          const ag = k * Math.PI / 2 + 0.4;
          const tru = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.045, 0.055, 0.68, 5)), mGo);
          tru.position.set(Math.cos(ag) * 0.36, 0.42, Math.sin(ag) * 0.36);
          prop.add(tru);
        }
        const winAo = this._cuaSo(0.28, 0.22, 0.28, 0xffd45c);
        winAo.position.set(0, 0.48, 0);
        prop.add(mai1, mai2, winAo);
        this._themQuang(m.x, y + 0.68, m.z, 2.2, 0xffc64a, 0.82, i, false);
        this._themQuang(m.x, y + 0.2, m.z, 3.5, 0xffb236, 0.55, i, true);
      } else if (m.loai === 'lay') {
        // Bãi Lầy: khóm lau sậy đung đưa + guồng nước tre quay liên tục!
        for (let k = 0; k < 4; k++) {
          const lau = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.03, 0.04, 0.68, 5)), mLa);
          lau.position.set(-0.34 + k * 0.14, 0.36, (k % 2 ? 0.22 : -0.18));
          lau.rotation.z = (k - 1.5) * 0.15;
          this.hoatVat.push({ k: 'tre', obj: lau, ph: k * 1.1 });
          prop.add(lau);
        }
        const guong = new THREE.Group();
        guong.position.set(0.32, 0.48, 0);
        const vanh = new THREE.Mesh(this._g(new THREE.TorusGeometry(0.34, 0.04, 6, 12)), mGo);
        guong.add(vanh);
        for (let k = 0; k < 4; k++) {
          const nan = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.68, 0.04, 0.06)), mGo);
          nan.rotation.z = k * Math.PI / 4;
          guong.add(nan);
        }
        this.hoatVat.push({ k: 'guong', obj: guong, ph: 0 });
        prop.add(guong);
        this._themQuang(m.x, y + 0.18, m.z, 2.4, 0x62e8d4, 0.42, i, true);
      } else if (m.loai === 'sen') {
        // Đầm Sen: lá sen rộng + đóa sen hồng phát quang lung linh vào ban đêm!
        for (const [lx, lz, sc] of [[-0.3, 0.18, 1.1], [0.32, -0.16, 0.92], [0.04, 0.34, 0.8], [-0.14, -0.28, 0.78]]) {
          const la = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.3 * sc, 0.3 * sc, 0.05, 10)), mLa);
          la.position.set(lx, 0.26, lz);
          const hoaMat = this._m(new THREE.MeshStandardMaterial({
            color: 0xf78fb8, emissive: 0xff6ad2, emissiveIntensity: 0.06, roughness: 0.45, flatShading: true,
          }));
          const hoa = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.16 * sc, 0.24 * sc, 6)), hoaMat);
          hoa.position.set(lx, 0.4, lz);
          this.hoaSenDem.push(hoaMat);
          prop.add(la, hoa);
        }
        this._themQuang(m.x, y + 0.26, m.z, 3.8, 0x52f2dc, 0.62, i, true);
        this._themQuang(m.x, y + 0.62, m.z, 2.1, 0xff82cf, 0.72, i + 1, false);
      } else if (m.loai === 'dinh') {
        // Sân Đình: đình làng mái cong hoành tráng + cửa sáng ấm + đôi cờ phướn + đống lửa lễ hội bập bùng!
        const nha = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.84, 0.48, 0.6)), mGo);
        nha.position.y = 0.34;
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.82, 0.48, 4)), mGach);
        mai.rotation.y = Math.PI / 4; mai.scale.set(1.22, 1, 0.94); mai.position.y = 0.82;
        const cua = this._cuaSo(0.34, 0.28, 0.06, 0xffbf40);
        cua.position.set(0, 0.3, 0.31);
        prop.add(nha, mai, cua);
        // Đôi cờ phướn lễ hội hai bên sân
        for (const dx of [-0.56, 0.56]) {
          const cotC = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.03, 0.04, 1.05, 5)), mGo);
          cotC.position.set(dx, 0.56, 0.22);
          const laC = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.18, 0.44, 0.03)), dx < 0 ? mDo : mVang);
          laC.position.set(dx + 0.1, 0.82, 0.22);
          this.hoatVat.push({ k: 'co', obj: laC, ph: dx * 2 });
          prop.add(cotC, laC);
        }
        // Đống lửa lễ hội bập bùng trước sân đình
        const lua = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.16, 0.34, 6)), this._m(new THREE.MeshBasicMaterial({ color: 0xffa62b })));
        lua.position.set(0, 0.28, 0.54);
        this.hoatVat.push({ k: 'lua', obj: lua, ph: 0.7 });
        prop.add(lua);
        this._themQuang(m.x, y + 0.48, m.z + 0.52, 2.2, 0xff8424, 0.92, i, false, 0.18);
        this._themQuang(m.x, y + 0.18, m.z + 0.2, 4.4, 0xff8c28, 0.74, i, true);
      } else if (m.loai === 'cau') {
        // Cầu Gió: Cầu Ngói mái đỏ cong vòm + đèn lồng treo đầu cầu
        const mat = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.22, 0.14, 0.52)), mGo);
        mat.position.y = 0.36;
        const maiC = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.68, 0.34, 4)), mGach);
        maiC.rotation.y = Math.PI / 4; maiC.scale.set(1.35, 1, 0.72); maiC.position.y = 0.88;
        for (const dz of [-0.24, 0.24]) {
          const lan = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.22, 0.18, 0.05)), mGach);
          lan.position.set(0, 0.52, dz);
          prop.add(lan);
        }
        prop.add(mat, maiC);
        this._themQuang(m.x, y + 0.62, m.z, 2.0, 0xffc64a, 0.82, i, false);
        this._themQuang(m.x, y + 0.16, m.z, 3.2, 0xffb438, 0.54, i, true);
      } else if (m.loai === 'vach') {
        // Vách Dê: mỏm đá bazan sắc nhọn + đèn lửa đỉnh vách
        const da1 = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.46, 0)), mDa);
        da1.position.set(-0.2, 0.48, -0.08); da1.scale.set(0.9, 1.48, 0.85);
        const da2 = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.32, 0)), mDa);
        da2.position.set(0.28, 0.34, 0.14);
        const duoc = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.11, 0.24, 5)), this._m(new THREE.MeshBasicMaterial({ color: 0xff8828 })));
        duoc.position.set(0.28, 0.68, 0.14);
        this.hoatVat.push({ k: 'lua', obj: duoc, ph: 2.1 });
        prop.add(da1, da2, duoc);
        this._themQuang(m.x + 0.28, y + 0.72, m.z + 0.14, 1.6, 0xff7b22, 0.8, i, false, 0.15);
      } else if (m.loai === 'than') {
        // Rừng Than: thân cây cháy đen + hố dung nham và khe than đỏ rực bừng cháy!
        for (const [tx, tz, h0] of [[-0.3, 0.12, 0.92], [0.28, -0.16, 0.76], [-0.08, -0.32, 0.68]]) {
          const cay = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.05, 0.11, h0, 6)), mThan);
          cay.position.set(tx, h0 * 0.5 + 0.08, tz); cay.rotation.z = tx * 0.35;
          prop.add(cay);
        }
        const mLava = this._m(new THREE.MeshStandardMaterial({
          color: 0xff5a1a, emissive: 0xff3b08, emissiveIntensity: 1.15, roughness: 0.4, flatShading: true,
        }));
        const than = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.28, 0)), mLava);
        than.position.set(0.04, 0.24, 0.14); than.scale.set(1.25, 0.68, 1.15);
        const khe1 = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.95, 0.06, 0.11)), mLava);
        khe1.position.set(0, 0.15, 0.05); khe1.rotation.y = 0.6;
        const khe2 = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.75, 0.05, 0.09)), mLava);
        khe2.position.set(-0.22, 0.14, -0.18); khe2.rotation.y = -0.85;
        this.dungNham.push(mLava);
        prop.add(than, khe1, khe2);
        this._themQuang(m.x, y + 0.2, m.z, 4.6, 0xff4c12, 0.86, i, true, 0.32);
        this._themQuang(m.x + 0.04, y + 0.42, m.z + 0.14, 2.3, 0xff621c, 0.92, i, false, 0.35);
      } else if (m.loai === 'may') {
        // Đường Mây: bệ mây bồng bềnh + đôi trụ đèn đá phát sáng xanh-vàng huyền ảo
        for (const [cx, cy, cz, r0] of [[-0.36, 0.34, 0.12, 0.26], [0.32, 0.44, -0.15, 0.3], [0, 0.56, 0, 0.24]]) {
          const cu = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), mMay);
          cu.position.set(cx, cy, cz);
          prop.add(cu);
        }
        this._themQuang(m.x, y + 0.55, m.z, 2.8, 0x8cc8ff, 0.66, i, false);
      } else if (m.loai === 'sam') {
        // Đỉnh Sấm: Đàn Tế Sấm hoành tráng với trụ đá, tinh thể sấm xoay lơ lửng, vòng phù chú & tia sét 3D thật!
        for (const dx of [-0.4, 0.4]) {
          const tru = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.11, 0.16, 1.3, 6)), mDa);
          tru.position.set(dx, 0.68, 0);
          prop.add(tru);
        }
        const xa = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.06, 0.2, 0.24)), mDa);
        xa.position.set(0, 1.38, 0);
        const set = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.28, 0)), this._matClay(0xffe45c, 0.25, 0xffcf22, 1.3));
        set.scale.set(0.82, 1.45, 0.82);
        set.position.set(0, 0.94, 0);
        const vongS = new THREE.Mesh(
          this._g(new THREE.TorusGeometry(0.56, 0.035, 6, 20)),
          this._m(new THREE.MeshBasicMaterial({ color: 0x7ce2ff, transparent: true, opacity: 0.78 }))
        );
        vongS.position.set(0, 0.94, 0);
        this.hoatVat.push({ k: 'sam', obj: set, ring: vongS, y0: 0.94, ph: 0 });
        prop.add(xa, set, vongS);

        // Tia sét 3D dày sáng rực giật từ mây xuống Đỉnh Sấm khi sấm nổ (dùng TubeGeometry phát sáng rực)
        const boltCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.35, 4.6, -0.2),
          new THREE.Vector3(0.24, 3.3, 0.12),
          new THREE.Vector3(-0.22, 2.25, -0.06),
          new THREE.Vector3(0.14, 1.42, 0.04),
        ]);
        const boltGeo = this._g(new THREE.TubeGeometry(boltCurve, 10, 0.055, 5, false));
        const boltMat = this._m(new THREE.MeshBasicMaterial({ color: 0xdcf6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
        this.setTia = new THREE.Mesh(boltGeo, boltMat);
        grp.add(this.setTia);

        this._themQuang(m.x, y + 1.0, m.z, 3.6, 0x7cd8ff, 0.88, i, false, 0.22);
        this._themQuang(m.x, y + 0.24, m.z, 4.2, 0x64b8ff, 0.65, i, true, 0.12);
      }
      prop.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      grp.add(prop);

      // Đèn lồng nhỏ báo ải đã mở/qua + quầng sáng ấm khi trời tối
      const denMat = this._m(new THREE.MeshBasicMaterial({ color: 0xffe07d }));
      const den = new THREE.Mesh(gDen, denMat);
      den.position.set(-0.48, 0.52, 0.38);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xffc648, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(1.15, 1.15, 1);
      hal.position.copy(den.position);
      grp.add(den, hal);
      this.denMoc.push({ mesh: den, mat: denMat, hal, halMat });

      // Cụm sương mù che ải chưa mở
      const fogG = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const ag = k * Math.PI * 0.5 + i * 0.6;
        const puff = new THREE.Mesh(gFog, mSuong);
        puff.position.set(Math.cos(ag) * 0.48, 0.62 + (k % 2) * 0.22, Math.sin(ag) * 0.48);
        puff.scale.set(1.15, 0.72, 1.15);
        fogG.add(puff);
      }
      grp.add(fogG);
      this.suong.push(fogG);

      this.s.add(grp);
      this.moc.push({ i, x: m.x, y, z: m.z, grp, prop, boss: !!m.boss });
    });
  }

  _dungDacBiet() {
    // Cây Đa cổ thụ: gốc to, rễ buông, miếu đỏ nhỏ, 4 đèn lồng đung đưa & vòng linh khí phát quang ban đêm!
    const da = DAO_DAC.da, yd = Math.max(0.2, daoCao(da.x, da.z));
    const gDa = new THREE.Group();
    gDa.position.set(da.x, yd, da.z);
    const mThan = this._matClay(0x6b4428), mLa1 = this._matClay(0x36803e), mLa2 = this._matClay(0x52a648), mMieu = this._matClay(0xc83e2b);
    const than = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.36, 0.62, 1.55, 8)), mThan);
    than.position.y = 0.76; than.castShadow = true; than.receiveShadow = true;
    gDa.add(than);
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI * 2 / 6 + 0.3;
      const re = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.05, 0.08, 1.32, 5)), mThan);
      re.position.set(Math.cos(a) * 0.56, 0.65, Math.sin(a) * 0.56);
      re.rotation.z = Math.cos(a) * 0.16;
      re.castShadow = true;
      gDa.add(re);
    }
    for (const [tx, ty, tz, r0, m0] of [
      [0, 1.98, 0, 1.15, mLa1], [-0.72, 1.65, 0.38, 0.78, mLa2],
      [0.74, 1.7, 0.3, 0.74, mLa2], [0.1, 1.78, -0.68, 0.82, mLa1], [0, 2.48, 0, 0.68, mLa2],
    ]) {
      const tan = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), m0);
      tan.position.set(tx, ty, tz); tan.scale.set(1.14, 0.72, 1.14); tan.castShadow = true;
      gDa.add(tan);
    }
    // Miếu nhỏ dưới gốc đa + 4 đèn lồng treo tán cây
    const mieu = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.34, 0.34, 0.28)), mMieu);
    mieu.position.set(0.45, 0.2, 0.52);
    const mieuMai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.32, 0.22, 4)), this._matClay(0xe8b948));
    mieuMai.rotation.y = Math.PI / 4; mieuMai.position.set(0.45, 0.48, 0.52);
    gDa.add(mieu, mieuMai);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.6, lx = Math.cos(a) * 0.92, lz = Math.sin(a) * 0.92;
      const dl = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.1, 7, 6)), this._matClay(0xffb838, 0.3, 0xff9e1c, 1.0));
      dl.position.set(lx, 1.28, lz);
      this.hoatVat.push({ k: 'den', obj: dl, ph: k * 1.5 });
      gDa.add(dl);
      this._themQuang(da.x + lx, yd + 1.28, da.z + lz, 1.35, 0xffbe42, 0.85, k, false);
    }
    // Vòng linh khí lục-vàng phát sáng dưới gốc Cây Đa ban đêm
    const vMat = this._m(new THREE.MeshBasicMaterial({ color: 0x7effb2, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.daVongDem = new THREE.Mesh(this._g(new THREE.RingGeometry(1.15, 1.48, 28)), vMat);
    this.daVongDem.rotation.x = -Math.PI / 2;
    this.daVongDem.position.y = 0.14;
    gDa.add(this.daVongDem);
    this._themQuang(da.x, yd + 0.2, da.z, 4.4, 0x7effa8, 0.62, 5, true);

    this.daDen = new THREE.Mesh(
      this._g(new THREE.SphereGeometry(0.18, 8, 8)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffd95c }))
    );
    this.daDen.position.set(0, 1.15, 0.66);
    gDa.add(this.daDen);
    this.s.add(gDa);
    this.daPos = { x: da.x, y: yd, z: da.z, grp: gDa };

    // Bãi Trốn Tìm: bụi cỏ, chum đất, nón lá nhấp nhô & đèn đom đóm đêm
    const bt = DAO_DAC.bat, yb = Math.max(0.15, daoCao(bt.x, bt.z));
    const gBat = new THREE.Group();
    gBat.position.set(bt.x, yb, bt.z);
    const mBui = this._matClay(0x4b9944), mChum = this._matClay(0xa65f38), mNon = this._matClay(0xf0d58a);
    for (const [bx, bz, br] of [[-0.42, 0.12, 0.36], [0.38, -0.18, 0.32], [0.02, -0.34, 0.38]]) {
      const bui = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(br, 1)), mBui);
      bui.position.set(bx, br * 0.75, bz); bui.castShadow = true;
      gBat.add(bui);
    }
    const chum = new THREE.Mesh(this._g(new THREE.SphereGeometry(0.28, 8, 7)), mChum);
    chum.position.set(0.32, 0.26, 0.25); chum.scale.set(1, 1.15, 1); chum.castShadow = true;
    const non = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.36, 0.26, 10)), mNon);
    non.position.set(-0.08, 0.42, 0.22); non.rotation.z = -0.18; non.castShadow = true;
    gBat.add(chum, non);
    this._themQuang(bt.x, yb + 0.32, bt.z + 0.1, 2.2, 0xc8ff7a, 0.55, 9, true);
    this.s.add(gBat);
    this.batPos = { x: bt.x, y: yb, z: bt.z, grp: gBat, non };
  }

  // Cây cối, lũy tre, rặng dừa, nhà nhỏ và ranh đá tách bạch rõ 3 vùng đất!
  _dungCayCo() {
    const mTre = this._matClay(0x52a64c), mLaTre = this._matClay(0x3f8f42),
      mDuaThan = this._matClay(0x8e623a), mDuaLa = this._matClay(0x5cb34d),
      mDaBazan = this._matClay(0x544d5c), mDaSang = this._matClay(0x746d7a),
      mNha = this._matClay(0xe5cfa2), mMai = this._matClay(0xc8543a), mThan = this._matClay(0x342c30);
    const gTre = this._g(new THREE.CylinderGeometry(0.035, 0.05, 0.85, 5));
    const gTanTre = this._g(new THREE.IcosahedronGeometry(0.24, 0));
    const gDuaThan = this._g(new THREE.CylinderGeometry(0.055, 0.085, 0.9, 6));
    const gDuaLa = this._g(new THREE.BoxGeometry(0.56, 0.04, 0.14));
    const gDa = this._g(new THREE.IcosahedronGeometry(0.32, 0));

    // 1) Vùng 0 (Bãi Sương): Lũy tre xanh đung đưa + vài mái nhà tranh làng quê phát sáng cửa sổ ban đêm
    const TRE = [
      [-9.2, 2.2], [-7.8, 0.2], [-4.8, 5.3], [-3.1, 2.4], [-6.9, 4.9],
      [-5.1, 0.4], [-8.5, 3.2], [-2.8, 4.8], [-1.3, 2.6], [-3.6, -0.4],
    ];
    for (const [x, z] of TRE) {
      const y = daoCao(x, z); if (y < 0.15) continue;
      const g = new THREE.Group(); g.position.set(x, y, z);
      for (let k = 0; k < 3; k++) {
        const a = k * 2.1, c = new THREE.Mesh(gTre, mTre);
        c.position.set(Math.cos(a) * 0.11, 0.42 + (k % 2) * 0.12, Math.sin(a) * 0.11);
        c.rotation.z = Math.cos(a) * 0.14; c.castShadow = true;
        const l = new THREE.Mesh(gTanTre, mLaTre);
        l.position.set(Math.cos(a) * 0.16, 0.82 + (k % 2) * 0.12, Math.sin(a) * 0.16);
        l.scale.set(1.15, 0.72, 1.15); l.castShadow = true;
        g.add(c, l);
      }
      this.hoatVat.push({ k: 'tre', obj: g, ph: x * 0.8 + z });
      this.s.add(g);
    }
    // 3 mái nhà tranh làng quê rải quanh Bãi Sương (tối lên đèn cửa sổ ấm áp!)
    for (const [nx, nz, ry] of [[-7.2, 3.1, 0.4], [-5.2, 2.7, -0.5], [-3.0, 0.4, 0.2]]) {
      const y = daoCao(nx, nz); if (y < 0.18) continue;
      const g = new THREE.Group(); g.position.set(nx, y, nz); g.rotation.y = ry;
      const b = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.46, 0.3, 0.36)), mNha); b.position.y = 0.16; b.castShadow = true;
      const r = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.42, 0.28, 4)), mMai); r.rotation.y = Math.PI / 4; r.position.y = 0.42; r.castShadow = true;
      const w = this._cuaSo(0.14, 0.12, 0.04, 0xffcc52); w.position.set(0, 0.18, 0.18);
      g.add(b, r, w);
      this.s.add(g);
      this._themQuang(nx, y + 0.14, nz, 1.8, 0xffb83c, 0.42, nx, true);
    }

    // 2) Vùng 1 (Vịnh Nồm): Rặng dừa biển nghiêng đón gió nồm (đung đưa tán lá!)
    const DUA = [
      [2.6, 1.4], [5.8, 1.3], [7.5, 3.2], [3.1, 5.2], [0.8, 2.1],
      [7.1, 1.9], [4.9, 5.3], [2.4, 3.2], [8.5, 2.0], [5.3, 0.3],
    ];
    for (const [x, z] of DUA) {
      const y = daoCao(x, z); if (y < 0.15) continue;
      const g = new THREE.Group(); g.position.set(x, y, z);
      const t = new THREE.Mesh(gDuaThan, mDuaThan);
      t.position.y = 0.42; t.rotation.z = 0.18 * (x > 4.5 ? -1 : 1); t.castShadow = true;
      const crown = new THREE.Group(); crown.position.set(x > 4.5 ? -0.14 : 0.14, 0.86, 0);
      for (let k = 0; k < 5; k++) {
        const la = new THREE.Mesh(gDuaLa, mDuaLa);
        const ag = k * Math.PI * 2 / 5;
        la.rotation.y = ag; la.rotation.z = -0.32;
        la.position.set(Math.cos(ag) * 0.24, 0, -Math.sin(ag) * 0.24);
        la.castShadow = true;
        crown.add(la);
      }
      this.hoatVat.push({ k: 'tre', obj: crown, ph: x * 0.6 + z * 1.1 });
      g.add(t, crown);
      this.s.add(g);
    }

    // 3) Vùng 2 (Đỉnh Sấm Khan): Ranh núi đá bazan dựng vách (tách biệt hẳn dải núi phía bắc!) + cây cháy & mạch đá
    const DA_NUI = [
      [-4.2, -1.6, 1.3], [-2.5, -1.4, 1.2], [-0.8, -1.3, 1.4], [1.1, -1.2, 1.25], [2.9, -1.3, 1.35], [5.4, -1.4, 1.3],
      [-3.9, -3.5, 1.1], [3.6, -4.6, 1.2], [5.8, -1.5, 1.15], [-0.5, -2.5, 1.0], [2.8, -5.6, 1.25], [-0.7, -5.8, 1.3],
    ];
    for (const [x, z, sc] of DA_NUI) {
      const y = daoCao(x, z); if (y < 0.15) continue;
      const d = new THREE.Mesh(gDa, z < -4.2 ? mDaSang : mDaBazan);
      d.position.set(x, y + 0.18 * sc, z);
      d.scale.set(1.25 * sc, 1.1 * sc, 0.95 * sc);
      d.rotation.set(0.15, x * 1.3, 0.1);
      d.castShadow = true; d.receiveShadow = true;
      this.s.add(d);
    }
    // Cây than cháy rải quanh Rừng Than
    for (const [x, z] of [[0.2, -3.9], [2.8, -3.2], [0.9, -2.4], [2.4, -4.4]]) {
      const y = daoCao(x, z); if (y < 0.2) continue;
      const c = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.04, 0.08, 0.72, 5)), mThan);
      c.position.set(x, y + 0.36, z); c.rotation.z = Math.sin(x * 3) * 0.22; c.castShadow = true;
      this.s.add(c);
    }
  }

  _dungGoiY() {
    const g = new THREE.Group();
    const vong = new THREE.Mesh(
      this._g(new THREE.RingGeometry(0.68, 0.92, 24)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }))
    );
    vong.rotation.x = -Math.PI / 2;
    vong.position.y = 0.22;
    const sao = new THREE.Mesh(
      this._g(new THREE.IcosahedronGeometry(0.28, 0)),
      this._m(new THREE.MeshStandardMaterial({ color: 0xffe46b, emissive: 0xffb300, emissiveIntensity: 0.9, roughness: 0.25 }))
    );
    sao.position.y = 1.65;
    g.add(vong, sao);
    this.goi = { g, vong, sao };
    this.s.add(g);
  }

  // Bầu trời sao lấp lánh (giữ đúng 110 sao + màu vàng/lam tự nhiên & sao băng vụt ngang ban đêm)
  _dungSao() {
    const N = 110, pos = new Float32Array(N * 3), ph = new Float32Array(N), col = new Float32Array(N * 3);
    let sd = 1337;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const a = R() * Math.PI * 2, rad = 16 + R() * 28;
      pos[i * 3] = Math.cos(a) * rad;
      pos[i * 3 + 1] = 7.5 + R() * 14;
      pos[i * 3 + 2] = Math.sin(a) * rad - 8;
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
      vertexShader: 'attribute float aPh;attribute vec3 color;uniform float uT;varying vec3 vC;varying float vTw;void main(){vC=color;vTw=.45+.55*sin(uT*2.8+aPh);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((135.+65.*vTw)/max(1.,-mv.z),2.2,8.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vTw;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.06,d)*uOp*vTw;gl_FragColor=vec4(vC,a);}',
    }));
    this.sao = new THREE.Points(geo, this.saoMat);
    this.s.add(this.sao);

    // Sao băng vụt ngang trên nền trời đêm (dạng vệt mảnh phát sáng)
    const sbGeo = this._g(new THREE.CylinderGeometry(0.015, 0.06, 2.8, 5));
    sbGeo.rotateZ(1.18);
    this.sbMat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff6d2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.saoBang = new THREE.Mesh(sbGeo, this.sbMat);
    this.s.add(this.saoBang);
  }

  // Vầng trăng tròn phát hào quang trên nền trời đêm
  _dungTrang() {
    const g = new THREE.Group();
    g.position.set(11.5, 9.2, -16.5);
    const mat = this._m(new THREE.MeshBasicMaterial({ color: 0xfff3c8, transparent: true, opacity: 0 }));
    const dia = new THREE.Mesh(this._g(new THREE.SphereGeometry(1.45, 16, 12)), mat);
    const halMat = this._m(new THREE.SpriteMaterial({
      map: this.quangTex, color: 0xa6ccff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const hal = new THREE.Sprite(halMat);
    hal.scale.set(9.2, 9.2, 1);
    g.add(dia, hal);
    g.visible = false;
    this.s.add(g);
    this.trang = { g, mat, halMat };
  }

  // 6 cột tia nắng xiên (ban ngày) chuyển thành cột ánh trăng bạc dịu (ban đêm) rọi thẳng xuống từng vùng trọng điểm!
  _dungTiaSang() {
    const gTia = this._g(new THREE.PlaneGeometry(3.2, 9.8));
    const DIEM = [
      [-6.0, 2.8, 1.05], // Bãi Sương
      [-1.9, 1.3, 0.92], // Ao Làng
      [-5.5, -2.1, 1.1], // Cây Đa
      [4.2,  3.1, 1.08], // Đầm Sen
      [6.6,  3.9, 0.95], // Sân Đình
      [1.2, -5.8, 1.15], // Đỉnh Sấm
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z, sc] = DIEM[i], y = Math.max(0.2, daoCao(x, z));
      const mat = this._m(new THREE.MeshBasicMaterial({
        map: this.tiaTex, color: 0xfff2ba, transparent: true, opacity: 0.34,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const grp = new THREE.Group();
      grp.position.set(x, y + 3.6, z);
      grp.rotation.z = -0.34;
      grp.rotation.x = 0.14;
      const p1 = new THREE.Mesh(gTia, mat); p1.scale.setScalar(sc);
      const p2 = new THREE.Mesh(gTia, mat); p2.scale.setScalar(sc); p2.rotation.y = Math.PI / 2;
      grp.add(p1, p2);
      this.s.add(grp);
      this.tiaSang.push({ grp, mat, ph: i * 1.15, x0: x });
    }
  }

  // 7 đám mây 3D bồng bềnh viền quanh mép đảo và đỉnh núi (mềm nhẹ để không che khuất công trình ở trung tâm)
  _dungMay() {
    const gPuff = this._g(new THREE.IcosahedronGeometry(0.62, 1));
    const mat = this._m(new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.46 }));
    this.mayMat = mat;
    const MAY = [
      [-11.5, 5.2, -4.5, 1.05, 0.28], [-4.5, 6.4, -8.2, 1.2, 0.22], [4.8, 6.0, -7.2, 1.15, 0.34],
      [11.2, 4.9, -1.8, 0.98, 0.25],  [-10.2, 4.6, 6.4, 0.9, 0.3],  [3.5, 5.0, 8.2, 1.0, 0.26],
      [-2.4, 4.6, -5.6, 0.78, 0.2],   // mây mảnh lượn quanh Đường Mây
    ];
    for (const [x, y, z, sc, spd] of MAY) {
      const grp = new THREE.Group();
      for (const [dx, dy, dz, r] of [[-0.65, -0.08, 0, 0.72], [0, 0.14, 0.08, 0.95], [0.68, -0.05, -0.05, 0.76], [0.22, -0.1, 0.4, 0.6]]) {
        const m = new THREE.Mesh(gPuff, mat);
        m.position.set(dx, dy, dz); m.scale.set(r * 1.25, r * 0.56, r);
        grp.add(m);
      }
      grp.position.set(x, y, z);
      grp.scale.setScalar(sc);
      this.s.add(grp);
      this.mayBay.push({ grp, y0: y, spd, ph: x * 0.5 });
    }
  }

  // 6 cánh cò trắng / chim biển tạo hình cánh tam giác vút nhọn bay vòng lượn trên đảo vào ban ngày
  _dungChim() {
    const mChim = this._m(new THREE.MeshBasicMaterial({ color: 0xfffef8, side: THREE.DoubleSide }));
    const gCanhT = this._g(new THREE.BufferGeometry());
    gCanhT.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.12, -0.42, 0, -0.08, 0, 0, -0.1]), 3));
    const gCanhP = this._g(new THREE.BufferGeometry());
    gCanhP.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.12, 0, 0, -0.1, 0.42, 0, -0.08]), 3));
    const gThanC = this._g(new THREE.ConeGeometry(0.045, 0.3, 4));
    gThanC.rotateX(Math.PI / 2);
    const CHIM = [
      { cx: -4.8, cz: 2.6, rx: 3.6, rz: 2.4, y: 3.5, spd: 0.46, ph: 0.0 },
      { cx: -4.4, cz: 2.9, rx: 3.3, rz: 2.2, y: 3.7, spd: 0.46, ph: 0.35 },
      { cx: 4.8,  cz: 3.0, rx: 4.0, rz: 2.5, y: 3.8, spd: -0.42, ph: 1.5 },
      { cx: 5.2,  cz: 2.6, rx: 3.7, rz: 2.3, y: 4.0, spd: -0.42, ph: 1.85 },
      { cx: 0.2,  cz: 0.5, rx: 5.6, rz: 3.4, y: 4.5, spd: 0.34, ph: 3.2 },
      { cx: 1.4,  cz: -4.2, rx: 3.4, rz: 2.1, y: 5.1, spd: -0.38, ph: 4.7 },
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

  // 14 đèn trời vàng cam thả bay lên trời đêm từ làng Bãi Sương & Sân Đình Vịnh Nồm!
  _dungDenTroi() {
    const gDen = this._g(new THREE.CylinderGeometry(0.14, 0.1, 0.24, 7));
    const mDen = this._m(new THREE.MeshBasicMaterial({ color: 0xffc648 }));
    const DIEM = [
      [-6.5, 3.2], [-4.1, 3.9], [-2.5, 2.2], [-5.2, 0.2], [-3.8, 4.8], [-1.9, 1.3], [-5.5, -1.6],
      [6.3, 4.2],  [4.4, 3.2],  [7.4, 1.2],  [5.4, 4.8],  [2.5, 3.8],  [6.8, 2.6],  [3.6, 1.9],
    ];
    for (let i = 0; i < DIEM.length; i++) {
      const [x, z] = DIEM[i], yBase = Math.max(0.4, daoCao(x, z)) + 0.9;
      const grp = new THREE.Group();
      const body = new THREE.Mesh(gDen, mDen);
      const halMat = this._m(new THREE.SpriteMaterial({
        map: this.quangTex, color: 0xff9a28, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      const hal = new THREE.Sprite(halMat);
      hal.scale.set(1.25, 1.25, 1);
      grp.add(body, hal);
      grp.visible = false;
      this.s.add(grp);
      this.denTroi.push({ grp, halMat, x0: x, z0: z, yBase, ph: i / DIEM.length, spd: 0.085 + (i % 4) * 0.018 });
    }
  }

  _dungThoiTiet() {
    // Giữ đúng 120 hạt thời tiết chia 3 vùng (tương thích phép thử bando3d.cjs)
    const N = 120, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    this.ttInfo = [];
    let sd = 4242;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const v = i < 40 ? 0 : i < 80 ? 1 : 2;
      const b = DAO_BAI[v];
      const x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      const y = Math.max(0.2, daoCao(x, z)) + 0.35 + R() * 2.2;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      if (v === 0) {
        col[i * 3] = 0.88; col[i * 3 + 1] = 0.99; col[i * 3 + 2] = 0.92;
      } else if (v === 1) {
        const hong = i % 2 === 0;
        col[i * 3] = hong ? 1.0 : 0.74; col[i * 3 + 1] = hong ? 0.72 : 0.98; col[i * 3 + 2] = hong ? 0.86 : 0.96;
      } else {
        const lua = i % 3 !== 0;
        col[i * 3] = lua ? 1.0 : 0.82; col[i * 3 + 1] = lua ? 0.52 : 0.92; col[i * 3 + 2] = lua ? 0.16 : 1.0;
      }
      this.ttInfo.push({ v, ph: R() * 6.28, sp: 0.35 + R() * 0.55 });
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.ttGeo = geo;
    this.ttMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0.82 } },
      transparent: true, depthWrite: false,
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(120./max(1.,-mv.z),3.,11.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.1,d)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    this.ttMesh = new THREE.Points(geo, this.ttMat);
    this.s.add(this.ttMesh);
  }

  // Hai hệ hạt hoành tráng riêng biệt: 90 bụi nắng/phấn hoa ban ngày & 120 đom đóm/linh khí/tàn lửa rực rỡ ban đêm
  _dungBuiVaDomDom() {
    let sd = 7777;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };

    // 1) Bụi nắng vàng, phấn hoa & hạt sương nắng ban ngày
    const ND = 90, pD = new Float32Array(ND * 3), cD = new Float32Array(ND * 3), phD = new Float32Array(ND);
    this.buiInfo = [];
    for (let i = 0; i < ND; i++) {
      const v = i < 34 ? 0 : i < 66 ? 1 : 2, b = DAO_BAI[v];
      const x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      const y = Math.max(0.2, daoCao(x, z)) + 0.4 + R() * 2.8;
      pD[i * 3] = x; pD[i * 3 + 1] = y; pD[i * 3 + 2] = z; phD[i] = R() * 6.28;
      if (v === 0) { cD[i * 3] = 1.0; cD[i * 3 + 1] = 0.96; cD[i * 3 + 2] = 0.65; }      // bụi nắng vàng mật Bãi Sương
      else if (v === 1) { cD[i * 3] = 1.0; cD[i * 3 + 1] = 0.84; cD[i * 3 + 2] = 0.9; }  // cánh sen & bụi biển Vịnh Nồm
      else { cD[i * 3] = 1.0; cD[i * 3 + 1] = 0.72; cD[i * 3 + 2] = 0.42; }              // tro bụi ấm Đỉnh Sấm
      this.buiInfo.push({ v, ph: phD[i], sp: 0.3 + R() * 0.5 });
    }
    const gD = this._g(new THREE.BufferGeometry());
    gD.setAttribute('position', new THREE.BufferAttribute(pD, 3));
    gD.setAttribute('color', new THREE.BufferAttribute(cD, 3));
    gD.setAttribute('aPh', new THREE.BufferAttribute(phD, 1));
    this.buiGeo = gD;
    this.buiMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uOp: { value: 0.84 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 color;attribute float aPh;uniform float uT;varying vec3 vC;varying float vA;void main(){vC=color;vA=.42+.58*sin(uT*2.6+aPh);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((82.+42.*vA)/max(1.,-mv.z),2.,8.5);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.06,d)*uOp*vA;gl_FragColor=vec4(vC,a);}',
    }));
    this.buiMesh = new THREE.Points(gD, this.buiMat);
    this.s.add(this.buiMesh);

    // 2) 120 đom đóm vàng-lục (Bãi Sương & Cây Đa), linh khí ngọc-hồng (Đầm Sen) & tàn dung nham + tia điện (Đỉnh Sấm) vào ban đêm!
    const NN = 120, pN = new Float32Array(NN * 3), cN = new Float32Array(NN * 3), phN = new Float32Array(NN);
    this.domInfo = [];
    for (let i = 0; i < NN; i++) {
      const v = i < 46 ? 0 : i < 82 ? 1 : 2, b = DAO_BAI[v];
      let x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0);
      if (v === 0 && i < 14) { x = -5.5 + (R() - 0.5) * 3.4; z = -2.1 + (R() - 0.5) * 3.0; } // đàn đom đóm quanh Cây Đa
      const y = Math.max(0.25, daoCao(x, z)) + 0.35 + R() * 2.5;
      pN[i * 3] = x; pN[i * 3 + 1] = y; pN[i * 3 + 2] = z; phN[i] = R() * 6.28;
      if (v === 0) {
        // Đom đóm vàng chanh / lục bảo lấp lánh
        const luc = i < 14;
        cN[i * 3] = luc ? 0.58 : 0.96; cN[i * 3 + 1] = 1.0; cN[i * 3 + 2] = luc ? 0.68 : 0.44;
      } else if (v === 1) {
        // Đom đóm ngọc bích & ánh hồng hoa đăng Vịnh Nồm
        const ngoc = i % 2 === 0;
        cN[i * 3] = ngoc ? 0.35 : 1.0; cN[i * 3 + 1] = ngoc ? 1.0 : 0.65; cN[i * 3 + 2] = ngoc ? 0.9 : 0.85;
      } else {
        // Tàn lửa dung nham cam đỏ & hạt điện xanh lam Đỉnh Sấm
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
      vertexShader: 'attribute vec3 color;attribute float aPh;uniform float uT;varying vec3 vC;varying float vA;void main(){vC=color;vA=.22+.78*pow(.5+.5*sin(uT*3.8+aPh),2.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((105.+82.*vA)/max(1.,-mv.z),3.,11.8);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float core=smoothstep(.22,.02,d);float glow=smoothstep(.5,.06,d)*.62;vec3 c=mix(vC,vec3(1.),core*.62);gl_FragColor=vec4(c,(glow+core*.7)*uOp*vA);}',
    }));
    this.domMesh = new THREE.Points(gN, this.domMat);
    this.s.add(this.domMesh);
  }

  // Đồng bộ tối đa 8 con thú người chơi đang có đi lại quanh quê nó
  dongBoThu(ds, artFn) {
    if (!this.mo_) return;
    const chon = ds.slice(0, 8);
    const key = chon.map(p => p.id + '_' + (p.evo || 0)).join(',');
    if (key === this.thuKey) return;
    this.thuKey = key;

    for (const p of this.thuDi) {
      this.s.remove(p.grp);
      if (p.mat) p.mat.dispose();
    }
    this.thuDi = [];

    chon.forEach((p, idx) => {
      const q = p.que == null ? 0 : p.que;
      const b = DAO_BAI[q] || DAO_BAI[0];
      const ang = idx * 2.1 + 0.5;
      const cx = (b.x0 + b.x1) * 0.5, cz = (b.z0 + b.z1) * 0.5;
      const x = Math.min(b.x1 - 0.5, Math.max(b.x0 + 0.5, cx + Math.cos(ang) * 1.9));
      const z = Math.min(b.z1 - 0.5, Math.max(b.z0 + 0.5, cz + Math.sin(ang) * 1.5));
      const y = Math.max(0.12, daoCao(x, z));

      const pk = p.id + '_' + (p.evo || 0);
      let tex = this.petTex.get(pk);
      if (!tex && artFn) {
        const cv = artFn(p.id, p.evo || 0);
        if (cv) {
          tex = new THREE.CanvasTexture(cv);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.needsUpdate = true;
          this.petTex.set(pk, tex);
        }
      }
      const grp = new THREE.Group();
      grp.position.set(x, y, z);

      const bong = new THREE.Mesh(
        this._g(new THREE.PlaneGeometry(0.85, 0.85)),
        this._m(new THREE.MeshBasicMaterial({ map: this.bongTex, transparent: true, depthWrite: false }))
      );
      bong.rotation.x = -Math.PI / 2;
      bong.position.y = 0.05;
      grp.add(bong);

      const mat = new THREE.SpriteMaterial({ map: tex || this.hatTex, transparent: true });
      const sp = new THREE.Sprite(mat);
      sp.scale.set(1.12, 1.12, 1);
      sp.position.y = 0.58;
      grp.add(sp);

      this.s.add(grp);
      this.thuDi.push({
        id: p.id, evo: p.evo || 0, que: q,
        x, z, y, gx: x, gz: z,
        cho: 0.4 + (idx % 4) * 0.5,
        buoc: idx * 1.3,
        nhay: 0,
        huong: 1,
        grp, sp, mat,
      });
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
    if (!this.s.fog) this.s.fog = new THREE.Fog(tr.fog, 24, 66);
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

    // Đổi màu mây, tia nắng/trăng, mặt nước ao & lấp lánh mặt biển mượt theo ngày/đêm
    if (this.mayMat) {
      lerpCol(this.mayMat.color, tgtN > 0.5 ? 0x3b4e86 : 0xfffdf8);
      this.mayMat.opacity += ((tgtN > 0.5 ? 0.22 : 0.48) - this.mayMat.opacity) * k;
    }
    if (this.bienLapMat) {
      lerpCol(this.bienLapMat.uniforms.uCol.value, tgtN > 0.5 ? 0xaad4ff : 0xfff6cf);
      this.bienLapMat.uniforms.uOp.value += ((tgtN > 0.5 ? 0.85 : 0.7) - this.bienLapMat.uniforms.uOp.value) * k;
    }
    for (const nm of this.nuocMats) {
      lerpCol(nm.mat.color, tgtN > 0.5 ? nm.nightC : nm.dayC);
      nm.mat.emissiveIntensity += ((tgtN > 0.5 ? nm.nightE : nm.dayE) - nm.mat.emissiveIntensity) * k;
    }
    for (const ts of this.tiaSang) {
      lerpCol(ts.mat.color, tr.rayCol || 0xfff2ba);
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

  thaKeo() {
    this.c.keo = 0;
  }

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
    const s = Math.min(dt, 50) * 0.001;
    this.t += s;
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

    const pitch = 0.82;
    const ty = Math.max(0.2, daoCao(this.c.tx, this.c.tz)) * 0.45;
    this.cam.position.set(
      this.c.tx,
      ty + Math.sin(pitch) * this.c.dist,
      this.c.tz + Math.cos(pitch) * this.c.dist
    );
    this.cam.lookAt(this.c.tx, ty, this.c.tz);
    this.cam.updateMatrixWorld();

    // Bầu trời & ánh sáng ngày/đêm
    const tr = daoTroi(this.gio, this.dem);
    this._apTroi(tr, false);
    const nf = this.nightF, df = 1 - nf;

    // 6 nguồn sáng điểm từng vùng (bập bùng sống động vào ban đêm)
    for (const d of this.denVung) {
      const flk = 1 + Math.sin(this.t * d.spd + d.ph) * d.amp + Math.sin(this.t * d.spd * 1.9 + d.ph) * (d.amp * 0.45);
      d.light.intensity = (d.dayI * df + d.nightI * nf) * flk;
    }
    // Vầng sáng mặt đất & quầng đèn lồng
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
    // Cửa sổ nhà & đình sáng ấm ban đêm, hoa sen phát quang & dung nham rực cháy
    for (const w of this.cuaSoDem) w.mat.emissiveIntensity = nf * (1.35 + 0.18 * Math.sin(this.t * 3.1));
    for (const hs of this.hoaSenDem) hs.emissiveIntensity = 0.06 + nf * (1.25 + 0.25 * Math.sin(this.t * 2.4));
    for (const lv of this.dungNham) lv.emissiveIntensity = (0.85 + nf * 1.55) * (0.88 + 0.18 * Math.sin(this.t * 5.2));
    if (this.daVongDem) {
      this.daVongDem.visible = nf > 0.05;
      if (this.daVongDem.visible) {
        this.daVongDem.material.opacity = nf * (0.45 + 0.25 * Math.sin(this.t * 2.5));
        this.daVongDem.scale.setScalar(0.94 + 0.08 * Math.sin(this.t * 2.0));
      }
    }

    // Vầng trăng & sao băng trên trời đêm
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
        this.saoBang.position.set(8 + Math.random() * 8, 11 + Math.random() * 4, -14 - Math.random() * 6);
      }
      if (this.sbP > 0 && nf > 0.3) {
        this.sbP = Math.max(0, this.sbP - s * 1.8);
        this.saoBang.position.x -= s * 16;
        this.saoBang.position.y -= s * 6.5;
        this.sbMat.opacity = Math.sin(this.sbP * Math.PI) * nf;
      } else {
        this.sbMat.opacity = 0;
      }
    }

    // Cột tia nắng / ánh trăng nhịp thở mềm mại
    const rayBase = tr.rayOp != null ? tr.rayOp : 0.3;
    for (const ts of this.tiaSang) {
      ts.mat.opacity = rayBase * (0.72 + 0.28 * Math.sin(this.t * 1.2 + ts.ph));
      ts.grp.position.x = ts.x0 + Math.sin(this.t * 0.35 + ts.ph) * 0.35;
      ts.grp.rotation.z = nf > 0.5 ? 0.26 : -0.34;
    }

    // Mây 3D trôi ngang đảo
    for (const m of this.mayBay) {
      m.grp.position.x += s * m.spd;
      if (m.grp.position.x > 16) m.grp.position.x = -16;
      m.grp.position.y = m.y0 + Math.sin(this.t * 0.7 + m.ph) * 0.14;
    }

    // Đàn chim vỗ cánh bay vòng ban ngày
    for (const c of this.chimBay) {
      c.grp.visible = df > 0.18;
      if (!c.grp.visible) continue;
      const a = this.t * c.spd + c.ph;
      const x = c.cx + Math.cos(a) * c.rx, z = c.cz + Math.sin(a) * c.rz;
      const nx = -Math.sin(a) * c.rx * c.spd, nz = Math.cos(a) * c.rz * c.spd;
      c.grp.position.set(x, c.y + Math.sin(this.t * 2.2 + c.ph) * 0.22, z);
      c.grp.rotation.y = Math.atan2(nx, nz);
      const fl = Math.sin(this.t * 9.5 + c.ph * 3) * 0.55;
      c.lW.rotation.z = fl; c.rW.rotation.z = -fl;
      c.grp.scale.setScalar(0.85 + 0.15 * df);
    }

    // Đèn trời bay lên bầu trời đêm
    for (const dt0 of this.denTroi) {
      dt0.grp.visible = nf > 0.12;
      if (!dt0.grp.visible) continue;
      const p = (this.t * dt0.spd + dt0.ph) % 1;
      const al = Math.sin(p * Math.PI) * nf;
      dt0.grp.position.set(
        dt0.x0 + Math.sin(this.t * 0.9 + dt0.ph * 12) * 0.55,
        dt0.yBase + p * 6.4,
        dt0.z0 + Math.cos(this.t * 0.7 + dt0.ph * 9) * 0.42
      );
      dt0.grp.scale.setScalar(Math.max(0.05, al * 1.05));
      dt0.halMat.opacity = al * 0.92;
    }

    // Thuyền buồm nâu lướt trên sóng Vịnh Nồm (ban đêm thắp đèn mũi thuyền!)
    for (const th of this.thuyen) {
      const a = this.t * th.spd + th.ph;
      const x = th.cx + Math.cos(a) * th.rx, z = th.cz + Math.sin(a) * th.rz;
      const vx = -Math.sin(a) * th.rx * th.spd, vz = Math.cos(a) * th.rz * th.spd;
      th.grp.position.set(x, -0.02 + Math.sin(this.t * 2.1 + th.ph) * 0.05, z);
      th.grp.rotation.y = Math.atan2(-vz, vx);
      th.grp.rotation.z = Math.sin(this.t * 1.8 + th.ph) * 0.07;
      th.den.visible = nf > 0.15;
      th.hal.visible = nf > 0.15;
      if (th.hal.visible) th.hal.material.opacity = nf * (0.78 + 0.18 * Math.sin(this.t * 4.2 + th.ph));
    }

    // Đèn hoa đăng trôi trên Ao Làng & Đầm Sen ban đêm
    for (const hd of this.hoaDang) {
      hd.grp.visible = nf > 0.15;
      if (!hd.grp.visible) continue;
      const a = this.t * hd.spd + hd.ang;
      hd.grp.position.set(hd.cx + Math.cos(a) * hd.rad, hd.y0 + Math.sin(this.t * 2.5 + hd.ang) * 0.02, hd.cz + Math.sin(a) * hd.rad * 0.78);
      hd.grp.scale.setScalar(0.85 + 0.25 * nf);
    }

    // Các vật thể sống động trên từng vùng đất (guồng nước, diều, cờ hội, lửa trại, đèn lồng, tre dừa, tinh thể sấm)
    for (const h of this.hoatVat) {
      if (h.k === 'guong') h.obj.rotation.z -= s * 1.8;
      else if (h.k === 'dieu') {
        h.obj.visible = df > 0.2;
        h.obj.position.y = h.y0 + Math.sin(this.t * 2.4 + h.ph) * 0.18;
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
        h.obj.rotation.z = Math.sin(this.t * 1.7 + h.ph) * 0.08;
      } else if (h.k === 'sam') {
        h.obj.rotation.y = this.t * 1.9;
        h.obj.position.y = h.y0 + Math.sin(this.t * 3.1) * 0.1;
        h.ring.rotation.x = Math.PI / 2 + Math.sin(this.t * 1.4) * 0.35;
        h.ring.rotation.z = -this.t * 1.4;
      }
    }

    // Mặt biển dập dềnh & lấp lánh + bọt sóng vỗ bờ
    const bp = this.bien.geometry.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i), bz = bp.getZ(i);
      bp.setY(i, this.bienY0[i] + Math.sin(this.t * 1.5 + bx * 0.28 + bz * 0.22) * 0.075);
    }
    bp.needsUpdate = true;
    this.bienLapMat.uniforms.uT.value = this.t;
    for (const sb of this.songBo) {
      if (sb.loai === 'ao') {
        const p = (this.t * 0.45 + sb.ph) % 1;
        sb.mesh.scale.setScalar(0.35 + p * 1.65);
        sb.mat.opacity = (1 - p) * (0.42 + 0.18 * nf);
      } else {
        sb.mesh.scale.setScalar(sb.base * (0.9 + 0.16 * Math.sin(this.t * 2.0 + sb.ph)));
      }
    }

    // Sương mù che ải chưa mở, đèn sáng ở ải đã mở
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
        fg.position.y = Math.sin(this.t * 1.5 + i) * 0.07;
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
      this.goi.g.position.set(mc.x, mc.y, mc.z);
      const sc = 0.92 + 0.16 * Math.sin(this.t * 4.2);
      this.goi.vong.scale.setScalar(sc);
      this.goi.sao.position.y = 1.62 + Math.sin(this.t * 3.4) * 0.18;
      this.goi.sao.rotation.y = this.t * 2.1;
    }

    // Cây Đa & Trốn Tìm chuyển động sống nhẹ
    if (this.daDen) {
      this.daDen.visible = !!st.daMo;
      this.daDen.scale.setScalar(0.9 + 0.18 * Math.sin(this.t * 2.8));
    }
    if (this.batPos && this.batPos.non) {
      this.batPos.non.position.y = 0.42 + Math.abs(Math.sin(this.t * 2.2)) * 0.07;
    }

    // Thời tiết 3 vùng (120 hạt chuẩn)
    const tp = this.ttGeo.attributes.position;
    for (let i = 0; i < this.ttInfo.length; i++) {
      const info = this.ttInfo[i], b = DAO_BAI[info.v];
      let x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i);
      if (info.v === 0) {
        x += Math.sin(this.t * 0.7 + info.ph) * s * 0.25;
        y += s * 0.18 * info.sp;
      } else if (info.v === 1) {
        x -= s * 0.65 * info.sp;
        z += Math.sin(this.t * 1.4 + info.ph) * s * 0.35;
        y -= s * 0.22 * info.sp;
      } else {
        x += Math.cos(this.t * 1.1 + info.ph) * s * 0.4;
        y += s * 0.45 * info.sp;
      }
      const gnd = Math.max(0.15, daoCao(x, z));
      if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 2.8 || y < gnd + 0.15) {
        x = b.x0 + ((i * 73 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
        z = b.z0 + ((i * 41 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
        y = Math.max(0.2, daoCao(x, z)) + (info.v === 1 ? 2.2 : 0.25);
      }
      tp.setXYZ(i, x, y, z);
    }
    tp.needsUpdate = true;

    // Bụi nắng & phấn hoa ban ngày
    this.buiMat.uniforms.uT.value = this.t;
    this.buiMat.uniforms.uOp.value = df * 0.88;
    this.buiMesh.visible = df > 0.05;
    if (this.buiMesh.visible) {
      const bp0 = this.buiGeo.attributes.position;
      for (let i = 0; i < this.buiInfo.length; i++) {
        const info = this.buiInfo[i], b = DAO_BAI[info.v];
        let x = bp0.getX(i) + Math.sin(this.t * 0.8 + info.ph) * s * 0.3;
        let y = bp0.getY(i) + s * (info.v === 1 ? -0.18 : 0.22) * info.sp;
        let z = bp0.getZ(i) + Math.cos(this.t * 0.6 + info.ph) * s * 0.2;
        const gnd = Math.max(0.2, daoCao(x, z));
        if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 3.2 || y < gnd + 0.2) {
          x = b.x0 + ((i * 59 + this.t * 9) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 37 + this.t * 13) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.2, daoCao(x, z)) + (info.v === 1 ? 2.6 : 0.35);
        }
        bp0.setXYZ(i, x, y, z);
      }
      bp0.needsUpdate = true;
    }

    // Đom đóm, linh khí & tàn dung nham rực sáng ban đêm
    this.domMat.uniforms.uT.value = this.t;
    this.domMat.uniforms.uOp.value = nf * 0.96;
    this.domMesh.visible = nf > 0.05;
    if (this.domMesh.visible) {
      const dp0 = this.domGeo.attributes.position;
      for (let i = 0; i < this.domInfo.length; i++) {
        const info = this.domInfo[i], b = DAO_BAI[info.v];
        let x = dp0.getX(i), y = dp0.getY(i), z = dp0.getZ(i);
        if (info.v === 2) {
          x += Math.cos(this.t * 1.4 + info.ph) * s * 0.45;
          y += s * 0.68 * info.sp;
        } else {
          x += Math.sin(this.t * 1.1 + info.ph) * s * 0.42;
          z += Math.cos(this.t * 0.9 + info.ph * 1.3) * s * 0.42;
          y += Math.sin(this.t * 1.8 + info.ph) * s * 0.26;
        }
        const gnd = Math.max(0.2, daoCao(x, z));
        if (info.cayDa) {
          if (Math.hypot(x + 5.5, z + 2.1) > 2.4 || y < gnd + 0.2 || y > gnd + 2.8) {
            x = -5.5 + Math.cos(this.t + i) * 1.4; z = -2.1 + Math.sin(this.t + i) * 1.4; y = gnd + 0.6 + (i % 5) * 0.35;
          }
        } else if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > gnd + 3.0 || y < gnd + 0.2) {
          x = b.x0 + ((i * 67 + this.t * 11) % 100) / 100 * (b.x1 - b.x0);
          z = b.z0 + ((i * 43 + this.t * 7) % 100) / 100 * (b.z1 - b.z0);
          y = Math.max(0.2, daoCao(x, z)) + 0.4 + (i % 5) * 0.35;
        }
        dp0.setXYZ(i, x, y, z);
      }
      dp0.needsUpdate = true;
    }

    // Sấm sét + tia sét 3D thật nổ trên Đỉnh Sấm
    this.setT -= s;
    if (this.setT <= 0) {
      this.setT = (this.dem ? 2.4 : 4.2) + Math.random() * 2.8;
      this.setLoe = 1;
      if (this.setTia) this.setTia.rotation.y = Math.random() * Math.PI * 2;
    }
    if (this.setLoe > 0) {
      this.setLoe = Math.max(0, this.setLoe - s * 4.8);
      this.setDen.intensity = this.setLoe * (this.dem ? 14 : 6.5);
      if (this.setTia) this.setTia.material.opacity = Math.min(1, this.setLoe * 1.35);
    } else {
      this.setDen.intensity = 0;
      if (this.setTia) this.setTia.material.opacity = 0;
    }

    // Thú người chơi đi lại quanh quê
    for (const p of this.thuDi) {
      if (p.nhay > 0) p.nhay = Math.max(0, p.nhay - s * 2.1);
      const dx = p.gx - p.x, dz = p.gz - p.z, d = Math.hypot(dx, dz);
      let hop = 0;
      if (d > 0.08) {
        const sp = 0.72 * s;
        const k = Math.min(1, sp / d);
        p.x += dx * k; p.z += dz * k;
        p.huong = dx >= 0 ? 1 : -1;
        p.buoc += s * 8.5;
        hop = Math.abs(Math.sin(p.buoc)) * 0.16;
      } else {
        p.cho -= s;
        if (p.cho <= 0) {
          const b = DAO_BAI[p.que] || DAO_BAI[0];
          p.gx = b.x0 + 0.5 + Math.random() * (b.x1 - b.x0 - 1.0);
          p.gz = b.z0 + 0.5 + Math.random() * (b.z1 - b.z0 - 1.0);
          p.cho = 1.4 + Math.random() * 2.2;
        }
      }
      const nhayH = p.nhay > 0 ? Math.sin(p.nhay * Math.PI) * 0.65 : 0;
      p.y = Math.max(0.12, daoCao(p.x, p.z));
      p.grp.position.set(p.x, p.y, p.z);
      p.sp.position.y = 0.58 + hop + nhayH;
      const sx = p.huong * (1.12 + nhayH * 0.2);
      p.sp.scale.set(sx, 1.12 + nhayH * 0.25, 1);
    }
  }

  ve() {
    if (!this.mo_) return;
    this.r.render(this.s, this.cam);
  }

  chieu(x, y, z, vw, vh) {
    this._v.set(x, y, z).project(this.cam);
    const sx = (this._v.x * 0.5 + 0.5) * vw;
    const sy = (-this._v.y * 0.5 + 0.5) * vh;
    const ok = this._v.z >= -1 && this._v.z <= 1 && sx >= -40 && sx <= vw + 40 && sy >= -40 && sy <= vh + 40;
    return { x: sx, y: sy, ok };
  }

  diem(vw, vh) {
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.x, m.y + 0.72, m.z, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.x, this.daPos.y + 1.55, this.daPos.z, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.x, this.batPos.y + 0.65, this.batPos.z, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.x, p.y + 0.58, p.z, vw, vh)));
    return { ai, da, bat, thu };
  }

  dong() {
    if (!this.mo_ && !this.r) return;
    this.mo_ = 0;
    try {
      for (const p of this.thuDi) {
        if (p.mat) p.mat.dispose();
      }
      this.thuDi = [];
      this.thuKey = '';
      for (const t of this.petTex.values()) t.dispose();
      this.petTex.clear();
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
  }
}
