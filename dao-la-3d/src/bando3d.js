// ===== Bản đồ sống 3D (v2.5.4): hòn đảo đất nặn nhìn từ trên chéo xuống, kéo & phóng to, 12 ải + Cây Đa + Trốn Tìm, thú đi quanh quê, trời đổi theo giờ máy và thời tiết từng vùng =====
const DAO_AI = [
  // Vùng 0: Bãi Sương (tây nam)
  { i: 0, a: 0, x: -8.2, z: 4.5, loai: 'co' },
  { i: 1, a: 0, x: -6.4, z: 1.7, loai: 'ruong' },
  { i: 2, a: 0, x: -4.1, z: 3.9, loai: 'cong' },
  { i: 3, a: 0, x: -1.9, z: 1.3, loai: 'ao', boss: 1 },
  // Vùng 1: Vịnh Nồm (đông nam)
  { i: 4, a: 1, x: 1.4, z: 4.5, loai: 'lay' },
  { i: 5, a: 1, x: 4.0, z: 2.9, loai: 'sen' },
  { i: 6, a: 1, x: 6.3, z: 4.2, loai: 'dinh' },
  { i: 7, a: 1, x: 8.1, z: 0.5, loai: 'cau', boss: 1 },
  // Vùng 2: Đỉnh Sấm Khan (phía bắc, cao dần lên đỉnh)
  { i: 8, a: 2, x: 4.5, z: -2.4, loai: 'vach' },
  { i: 9, a: 2, x: 1.5, z: -3.4, loai: 'than' },
  { i: 10, a: 2, x: -2.1, z: -4.7, loai: 'may' },
  { i: 11, a: 2, x: 1.2, z: -6.4, loai: 'sam', boss: 1 },
];
const DAO_DAC = {
  da:  { id: 'da',  x: -5.5, z: -2.1, a: 0 }, // Cây Đa cổ thụ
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
  // Nâng cao dần lên núi Đỉnh Sấm ở phía bắc
  const nui = g(0.9, -5.2, 5.4, 3.4);
  h += nui * 2.15 + g(1.2, -6.4, 2.3, 2.0) * 0.95;
  // Gợn đất nặn tự nhiên
  h += Math.sin(x * 0.62 + z * 0.45) * 0.08 + Math.cos(x * 0.38 - z * 0.72) * 0.06;
  // Hạ nhẹ mặt ao làng và đầm sen để thấy mặt nước lung linh
  h -= g(-1.9, 1.3, 1.25, 1.05) * 0.55;
  h -= g(4.0, 2.9, 1.3, 1.05) * 0.5;
  return Math.max(-0.85, h);
}

// Bầu trời & ánh sáng theo giờ máy (sáng, trưa, chiều, tối) và chế độ Đảo Đêm
function daoTroi(gio, dem) {
  if (dem) {
    return {
      sky: 0x131936, fog: 0x171d3d, sea: 0x102242, foam: 0x5c7eb8,
      hSky: 0x6c88d8, hGnd: 0x261d3a, hI: 1.05,
      sCol: 0xb9ccff, sI: 1.45, sPos: [10, 15, -7],
      stars: 1.0, lantern: 1.45, fogA: 0.82,
    };
  }
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) {
    // Sáng sớm: ánh nắng ấm dịu, sương nhẹ
    return {
      sky: 0x9cd6eb, fog: 0xc2e6f0, sea: 0x2f8fa8, foam: 0xeaf6f4,
      hSky: 0xdff2ff, hGnd: 0xb59164, hI: 1.55,
      sCol: 0xffd7a0, sI: 2.35, sPos: [15, 11, 8],
      stars: 0.0, lantern: 0.2, fogA: 0.88,
    };
  }
  if (g >= 9 && g < 16) {
    // Trưa nắng trong trẻo
    return {
      sky: 0x72c5e8, fog: 0xaadbf0, sea: 0x2689a6, foam: 0xf4faf8,
      hSky: 0xe4f3ff, hGnd: 0xc49a68, hI: 1.75,
      sCol: 0xfff1d0, sI: 2.65, sPos: [-8, 18, 10],
      stars: 0.0, lantern: 0.0, fogA: 0.85,
    };
  }
  if (g >= 16 && g < 19) {
    // Chiều hoàng hôn cam mật ong
    return {
      sky: 0xdc8b63, fog: 0xe3a782, sea: 0x355c78, foam: 0xf7d6ba,
      hSky: 0xffc79e, hGnd: 0x7c5048, hI: 1.35,
      sCol: 0xff9d5c, sI: 2.45, sPos: [-16, 8, 9],
      stars: 0.25, lantern: 0.75, fogA: 0.84,
    };
  }
  // Tối thường theo giờ máy
  return {
    sky: 0x1b2645, fog: 0x233054, sea: 0x152c4a, foam: 0x6f94bd,
    hSky: 0x85a3e0, hGnd: 0x332944, hI: 1.15,
    sCol: 0xc8daff, sI: 1.6, sPos: [11, 14, -6],
    stars: 0.82, lantern: 1.15, fogA: 0.82,
  };
}

// Hạt tròn mềm làm texture chung cho sao, thời tiết, bóng thú
function taoHatTex(kieu) {
  const c = mkCanvas(64, 64), g = c.getContext('2d');
  const rg = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (kieu === 'bong') {
    rg.addColorStop(0, 'rgba(14,22,28,0.48)');
    rg.addColorStop(0.65, 'rgba(14,22,28,0.22)');
    rg.addColorStop(1, 'rgba(14,22,28,0)');
  } else {
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.45, 'rgba(255,255,255,0.68)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
  }
  g.fillStyle = rg;
  g.fillRect(0, 0, 64, 64);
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
    this.setT = 3.5;
    this.setLoe = 0;
    this.texs = [];
    this.geos = [];
    this.mats = [];
    this.petTex = new Map();
    this._v = new THREE.Vector3();
    this.dem = 0;
    this.gio = 12;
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
    if (r.shadowMap.enabled) r.shadowMap.type = THREE.PCFSoftShadowMap;

    const s = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(34, cv.width / Math.max(1, cv.height), 0.5, 110);
    this.r = r; this.cv = cv; this.s = s; this.cam = cam; this.w = cv.width; this.h = cv.height;

    this.hatTex = this._tx(taoHatTex('hat'));
    this.bongTex = this._tx(taoHatTex('bong'));

    // Ánh sáng bầu trời + mặt trời/trăng
    this.hemi = new THREE.HemisphereLight(0xe4f3ff, 0xc49a68, 1.65);
    this.sun = new THREE.DirectionalLight(0xfff1d0, 2.5);
    this.sun.position.set(-8, 18, 10);
    if (r.shadowMap.enabled) {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(1024, 1024);
      Object.assign(this.sun.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 2, far: 44 });
      this.sun.shadow.bias = -0.0008;
      this.sun.shadow.normalBias = 0.04;
    }
    this.rim = new THREE.DirectionalLight(0x9ec4ff, 0.55);
    this.rim.position.set(11, 7, -11);
    s.add(this.hemi, this.sun, this.sun.target, this.rim);

    // Ánh chớp sét trên Đỉnh Sấm (khớp luật Sấm khan / Sét tìm người)
    this.setDen = new THREE.PointLight(0x9fd8ff, 0, 12);
    this.setDen.position.set(1.2, daoCao(1.2, -6.4) + 3.2, -6.4);
    s.add(this.setDen);

    // Dựng các lớp cảnh hòn đảo
    this._dungBien();
    this._dungDat();
    this._dungDuong();
    this._dungCacMoc();
    this._dungDacBiet();
    this._dungCayCo();
    this._dungGoiY();
    this._dungSao();
    this._dungThoiTiet();

    this.troiCur = Object.assign({}, daoTroi(12, 0));
    this._apTroi(this.troiCur, 1);

    cv.addEventListener('webglcontextlost', e => {
      if (e.preventDefault) e.preventDefault();
      this.mo_ = 0;
    });

    this.mo_ = 1;
    return true;
  }

  _dungBien() {
    const geo = this._g(new THREE.PlaneGeometry(76, 76, 18, 18));
    geo.rotateX(-Math.PI / 2);
    this.bienMat = this._m(new THREE.MeshStandardMaterial({
      color: 0x2689a6, roughness: 0.28, metalness: 0.12, flatShading: true,
    }));
    this.bien = new THREE.Mesh(geo, this.bienMat);
    this.bien.position.y = -0.08;
    this.bien.receiveShadow = true;
    this.s.add(this.bien);
    // Ghi vị trí gốc đỉnh mặt biển để dập dềnh nhẹ
    const p = geo.attributes.position;
    this.bienY0 = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) this.bienY0[i] = p.getY(i);
  }

  _dungDat() {
    const geo = this._g(new THREE.PlaneGeometry(25, 21, 64, 52));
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
      if (h < -0.02) {
        C.setHex(0x1f6e82);
      } else if (h < 0.22) {
        C.setHex(0xe5cd96); // bờ cát vàng ấm
      } else if (dAo < 1.3 || dSen < 1.35) {
        C.setHex(dAo < 1.3 ? 0x3b9aa6 : 0x3f9e95); // lòng ao/đầm
      } else if (z < -1.1) {
        // Đỉnh Sấm Khan: đá xám ấm, rừng than trầm, đỉnh sáng đá
        if (dThan < 1.8) C.setHex(0x4b4244);
        else if (h > 2.75) C.setHex(0x887d76);
        else if (h > 1.8) C.setHex(0x6e625a);
        else C.setHex(0x6a7852);
      } else if (x < 0.3) {
        // Bãi Sương: cỏ xanh rêu tươi dịu
        C.setHex(h > 0.9 ? 0x5da14e : 0x76b65a);
      } else {
        // Vịnh Nồm: cỏ nắng + đất bùn + sân gạch
        if (dLay < 1.55) C.setHex(0x7c6849);
        else if (Math.hypot(x - 6.3, z - 4.2) < 1.35) C.setHex(0xc99c6b);
        else C.setHex(h > 0.85 ? 0x79aa53 : 0x93ba63);
      }
      // Chút biến thiên tự nhiên như đất nặn bằng tay
      const n = (Math.sin(x * 2.1 + z * 1.7) * 0.04);
      col[i * 3] = Math.min(1, Math.max(0, C.r + n));
      col[i * 3 + 1] = Math.min(1, Math.max(0, C.g + n));
      col[i * 3 + 2] = Math.min(1, Math.max(0, C.b + n));
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mat = this._m(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.9, metalness: 0.02, flatShading: true,
    }));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.s.add(mesh);

    // Mặt nước ao làng & đầm sen lung linh
    const nuocMat = this._m(new THREE.MeshStandardMaterial({
      color: 0x4bc0c8, roughness: 0.18, metalness: 0.15, transparent: true, opacity: 0.88,
    }));
    for (const [px, pz, rx, rz] of [[-1.9, 1.3, 1.15, 0.95], [4.0, 2.9, 1.25, 1.0]]) {
      const g = this._g(new THREE.CylinderGeometry(1, 1, 0.06, 16));
      const m = new THREE.Mesh(g, nuocMat);
      m.scale.set(rx, 1, rz);
      m.position.set(px, daoCao(px, pz) + 0.18, pz);
      this.s.add(m);
    }
  }

  _dungDuong() {
    const daMat = this._m(new THREE.MeshStandardMaterial({ color: 0xe8d5ab, roughness: 0.92, flatShading: true }));
    const gDa = this._g(new THREE.CylinderGeometry(0.18, 0.22, 0.07, 7));
    for (let i = 0; i < DAO_AI.length - 1; i++) {
      const a = DAO_AI[i], b = DAO_AI[i + 1];
      const steps = Math.max(4, Math.round(Math.hypot(b.x - a.x, b.z - a.z) * 1.35));
      for (let k = 1; k < steps; k++) {
        const t = k / steps;
        const x = a.x + (b.x - a.x) * t + Math.sin(t * Math.PI) * (i % 2 ? 0.35 : -0.35);
        const z = a.z + (b.z - a.z) * t;
        const y = Math.max(0.06, daoCao(x, z)) + 0.03;
        const st = new THREE.Mesh(gDa, daMat);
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

  _dungCacMoc() {
    const mGach = this._matClay(0xc7583e), mGo = this._matClay(0x8b5a34), mDa = this._matClay(0x7c7672),
      mLa = this._matClay(0x4c9a46), mVang = this._matClay(0xe8b948), mSen = this._matClay(0xf28db2),
      mThan = this._matClay(0x3a3236), mMay = this._matClay(0xf3f6fa, 0.95),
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

      // Đế đất nặn
      const nen = new THREE.Mesh(gNen, m.boss ? mVong : mDa);
      nen.position.y = 0.06;
      nen.receiveShadow = true;
      nen.castShadow = true;
      grp.add(nen);

      // Công trình biểu trưng riêng từng ải
      const prop = new THREE.Group();
      if (m.loai === 'co') {
        const cot = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.06, 0.07, 0.8, 6)), mGo);
        cot.position.set(0.32, 0.4, 0);
        const bang = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.46, 0.22, 0.08)), mVang);
        bang.position.set(0.32, 0.68, 0);
        prop.add(cot, bang);
      } else if (m.loai === 'ruong') {
        const rom = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.38, 0.65, 8)), mVang);
        rom.position.set(0.18, 0.42, -0.1);
        prop.add(rom);
      } else if (m.loai === 'cong') {
        for (const dx of [-0.32, 0.32]) {
          const tru = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.18, 0.85, 0.18)), mGach);
          tru.position.set(dx, 0.46, 0);
          prop.add(tru);
        }
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.68, 0.36, 4)), mGach);
        mai.rotation.y = Math.PI / 4;
        mai.position.set(0, 1.02, 0);
        prop.add(mai);
      } else if (m.loai === 'ao') {
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.62, 0.42, 6)), mGach);
        mai.position.set(0, 0.92, 0);
        for (let k = 0; k < 4; k++) {
          const ag = k * Math.PI / 2 + 0.4;
          const tru = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.045, 0.055, 0.68, 5)), mGo);
          tru.position.set(Math.cos(ag) * 0.36, 0.42, Math.sin(ag) * 0.36);
          prop.add(tru);
        }
        prop.add(mai);
      } else if (m.loai === 'lay') {
        for (let k = 0; k < 4; k++) {
          const lau = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.03, 0.04, 0.65, 5)), mLa);
          lau.position.set((k - 1.5) * 0.18, 0.36, (k % 2 ? 0.2 : -0.15));
          lau.rotation.z = (k - 1.5) * 0.15;
          prop.add(lau);
        }
      } else if (m.loai === 'sen') {
        for (const [lx, lz, sc] of [[-0.28, 0.18, 1], [0.3, -0.15, 0.85], [0.05, 0.32, 0.72]]) {
          const la = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.28 * sc, 0.28 * sc, 0.05, 10)), mLa);
          la.position.set(lx, 0.26, lz);
          const hoa = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.14 * sc, 0.22 * sc, 6)), mSen);
          hoa.position.set(lx, 0.38, lz);
          prop.add(la, hoa);
        }
      } else if (m.loai === 'dinh') {
        const nha = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.76, 0.45, 0.56)), mGo);
        nha.position.y = 0.34;
        const mai = new THREE.Mesh(this._g(new THREE.ConeGeometry(0.74, 0.45, 4)), mGach);
        mai.rotation.y = Math.PI / 4;
        mai.scale.set(1.18, 1, 0.92);
        mai.position.y = 0.78;
        prop.add(nha, mai);
      } else if (m.loai === 'cau') {
        const mat = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.15, 0.14, 0.48)), mGo);
        mat.position.y = 0.38;
        for (const dz of [-0.22, 0.22]) {
          const lan = new THREE.Mesh(this._g(new THREE.BoxGeometry(1.15, 0.18, 0.05)), mGach);
          lan.position.set(0, 0.54, dz);
          prop.add(lan);
        }
        prop.add(mat);
      } else if (m.loai === 'vach') {
        const da1 = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.42, 0)), mDa);
        da1.position.set(-0.18, 0.45, -0.08);
        da1.scale.set(0.9, 1.35, 0.85);
        const da2 = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.28, 0)), mDa);
        da2.position.set(0.26, 0.3, 0.14);
        prop.add(da1, da2);
      } else if (m.loai === 'than') {
        for (const [tx, tz, h0] of [[-0.24, 0.1, 0.82], [0.22, -0.14, 0.65]]) {
          const cay = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.05, 0.1, h0, 6)), mThan);
          cay.position.set(tx, h0 * 0.5 + 0.08, tz);
          prop.add(cay);
        }
        const than = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.2, 0)), this._matClay(0xff6b2c, 0.6, 0xff5a1f, 0.9));
        than.position.set(0.05, 0.22, 0.18);
        prop.add(than);
      } else if (m.loai === 'may') {
        for (const [cx, cy, cz, r0] of [[-0.32, 0.34, 0.12, 0.24], [0.28, 0.42, -0.15, 0.28], [0, 0.55, 0, 0.22]]) {
          const cu = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), mMay);
          cu.position.set(cx, cy, cz);
          prop.add(cu);
        }
      } else if (m.loai === 'sam') {
        for (const dx of [-0.34, 0.34]) {
          const tru = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.1, 0.14, 1.15, 6)), mDa);
          tru.position.set(dx, 0.62, 0);
          prop.add(tru);
        }
        const xa = new THREE.Mesh(this._g(new THREE.BoxGeometry(0.95, 0.18, 0.22)), mDa);
        xa.position.set(0, 1.24, 0);
        const set = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(0.24, 0)), this._matClay(0xffdf4d, 0.3, 0xffcc22, 1.1));
        set.position.set(0, 0.86, 0);
        prop.add(xa, set);
      }
      prop.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      grp.add(prop);

      // Đèn lồng nhỏ báo ải đã qua (sáng ấm vào chiều/đêm và khi ải mở)
      const denMat = this._m(new THREE.MeshBasicMaterial({ color: 0xffe07d }));
      const den = new THREE.Mesh(gDen, denMat);
      den.position.set(-0.46, 0.48, 0.36);
      grp.add(den);
      this.denMoc.push({ mesh: den, mat: denMat });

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
    // Cây Đa cổ thụ (vào DaScr)
    const da = DAO_DAC.da, yd = Math.max(0.2, daoCao(da.x, da.z));
    const gDa = new THREE.Group();
    gDa.position.set(da.x, yd, da.z);
    const mThan = this._matClay(0x6b4428), mLa1 = this._matClay(0x3a823f), mLa2 = this._matClay(0x56a34a);
    const than = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.32, 0.56, 1.45, 8)), mThan);
    than.position.y = 0.72; than.castShadow = true; than.receiveShadow = true;
    gDa.add(than);
    // Rễ phụ buông xuống đất
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5 + 0.3;
      const re = new THREE.Mesh(this._g(new THREE.CylinderGeometry(0.05, 0.08, 1.25, 5)), mThan);
      re.position.set(Math.cos(a) * 0.52, 0.62, Math.sin(a) * 0.52);
      re.rotation.z = Math.cos(a) * 0.16;
      re.castShadow = true;
      gDa.add(re);
    }
    // Tán lá đa nhiều tầng
    for (const [tx, ty, tz, r0, m0] of [
      [0, 1.85, 0, 1.05, mLa1], [-0.65, 1.55, 0.35, 0.72, mLa2],
      [0.68, 1.6, 0.28, 0.68, mLa2], [0.1, 1.68, -0.62, 0.76, mLa1], [0, 2.3, 0, 0.62, mLa2],
    ]) {
      const tan = new THREE.Mesh(this._g(new THREE.IcosahedronGeometry(r0, 1)), m0);
      tan.position.set(tx, ty, tz);
      tan.scale.set(1.12, 0.72, 1.12);
      tan.castShadow = true;
      gDa.add(tan);
    }
    this.daDen = new THREE.Mesh(
      this._g(new THREE.SphereGeometry(0.18, 8, 8)),
      this._m(new THREE.MeshBasicMaterial({ color: 0xffd95c }))
    );
    this.daDen.position.set(0, 1.1, 0.62);
    gDa.add(this.daDen);
    this.s.add(gDa);
    this.daPos = { x: da.x, y: yd, z: da.z, grp: gDa };

    // Bãi Trốn Tìm (vào BatScr): bụi cỏ, chum đất, nón lá lấp ló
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
    this.s.add(gBat);
    this.batPos = { x: bt.x, y: yb, z: bt.z, grp: gBat, non };
  }

  _dungCayCo() {
    const mThan = this._matClay(0x7c5030), mLa1 = this._matClay(0x4e9947), mLa2 = this._matClay(0x69b055), mDa = this._matClay(0x7d7770);
    const gThan = this._g(new THREE.CylinderGeometry(0.06, 0.09, 0.48, 5));
    const gTan = this._g(new THREE.IcosahedronGeometry(0.3, 0));
    const gDa = this._g(new THREE.IcosahedronGeometry(0.24, 0));
    const DIEM = [
      [-9.2, 2.2, 0], [-7.8, 0.2, 0], [-4.8, 5.2, 0], [-3.2, 2.3, 0], [-6.8, 4.9, 0],
      [2.6, 1.5, 0], [5.8, 1.4, 0], [7.4, 3.3, 0], [3.1, 5.1, 0], [0.5, 2.2, 0],
      [-3.9, -3.5, 1], [3.6, -4.6, 1], [5.8, -1.5, 1], [-0.5, -2.5, 1], [2.8, -5.6, 1],
    ];
    for (const [x, z, laDa] of DIEM) {
      const y = daoCao(x, z);
      if (y < 0.15) continue;
      if (laDa) {
        const d = new THREE.Mesh(gDa, mDa);
        d.position.set(x, y + 0.14, z);
        d.scale.set(1.2, 0.85, 1.0);
        d.rotation.y = x * 1.3;
        d.castShadow = true; d.receiveShadow = true;
        this.s.add(d);
      } else {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        const t = new THREE.Mesh(gThan, mThan); t.position.y = 0.24; t.castShadow = true;
        const l = new THREE.Mesh(gTan, x < 0 ? mLa1 : mLa2); l.position.y = 0.56; l.castShadow = true;
        g.add(t, l);
        this.s.add(g);
      }
    }
  }

  _dungGoiY() {
    // Mốc sáng vàng nảy nhịp trên ải nên đánh tiếp để thấy ngay trong 1 giây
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

  _dungSao() {
    const N = 110, pos = new Float32Array(N * 3);
    let sd = 1337;
    const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < N; i++) {
      const a = R() * Math.PI * 2, rad = 18 + R() * 26;
      pos[i * 3] = Math.cos(a) * rad;
      pos[i * 3 + 1] = 10 + R() * 14;
      pos[i * 3 + 2] = Math.sin(a) * rad - 8;
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.saoMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0 }, uCol: { value: new THREE.Color(0xfff5d6) } },
      transparent: true, depthWrite: false,
      vertexShader: 'void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(120./max(1.,-mv.z),2.,7.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;uniform vec3 uCol;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.08,d)*uOp;gl_FragColor=vec4(uCol,a);}',
    }));
    this.sao = new THREE.Points(geo, this.saoMat);
    this.s.add(this.sao);
  }

  _dungThoiTiet() {
    // 120 hạt thời tiết chia 3 vùng (40 sương Bãi Sương, 40 cánh hoa/gió Vịnh Nồm, 40 tàn lửa/mây Đỉnh Sấm)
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
        // Sương trắng bạc hà (Cỏ đẫm sương)
        col[i * 3] = 0.86; col[i * 3 + 1] = 0.98; col[i * 3 + 2] = 0.94;
      } else if (v === 1) {
        // Cánh hoa sen hồng / gió nồm (Hương sen, Gió giật)
        const hong = i % 2 === 0;
        col[i * 3] = hong ? 1.0 : 0.78; col[i * 3 + 1] = hong ? 0.74 : 0.96; col[i * 3 + 2] = hong ? 0.85 : 0.95;
      } else {
        // Tàn lửa cam vàng / mây sấm (Tàn lửa, Mây quẩn, Sấm khan)
        const lua = i % 3 !== 0;
        col[i * 3] = lua ? 1.0 : 0.88; col[i * 3 + 1] = lua ? 0.56 : 0.92; col[i * 3 + 2] = lua ? 0.22 : 1.0;
      }
      this.ttInfo.push({ v, ph: R() * 6.28, sp: 0.35 + R() * 0.55 });
    }
    const geo = this._g(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.ttGeo = geo;
    this.ttMat = this._m(new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0.78 } },
      transparent: true, depthWrite: false,
      vertexShader: 'attribute vec3 color;varying vec3 vC;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(115./max(1.,-mv.z),3.,11.);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uOp;varying vec3 vC;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=smoothstep(.5,.1,d)*uOp;gl_FragColor=vec4(vC,a);}',
    }));
    this.ttMesh = new THREE.Points(geo, this.ttMat);
    this.s.add(this.ttMesh);
  }

  // Đồng bộ tối đa 8 con thú người chơi đang có đi lại quanh quê nó
  dongBoThu(ds, artFn) {
    if (!this.mo_) return;
    const chon = ds.slice(0, 8);
    const key = chon.map(p => p.id + '_' + (p.evo || 0)).join(',');
    if (key === this.thuKey) return;
    this.thuKey = key;

    // Dọn sprite thú cũ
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
    const k = ngay ? 1 : 0.08;
    const lerpCol = (c, hex) => c.lerp(new THREE.Color(hex), k);
    if (!this.s.background) this.s.background = new THREE.Color(tr.sky);
    else lerpCol(this.s.background, tr.sky);
    if (!this.s.fog) this.s.fog = new THREE.Fog(tr.fog, 26, 68);
    else lerpCol(this.s.fog.color, tr.fog);
    lerpCol(this.bienMat.color, tr.sea);
    lerpCol(this.hemi.color, tr.hSky);
    lerpCol(this.hemi.groundColor, tr.hGnd);
    this.hemi.intensity += (tr.hI - this.hemi.intensity) * k;
    lerpCol(this.sun.color, tr.sCol);
    this.sun.intensity += (tr.sI - this.sun.intensity) * k;
    this.sun.position.x += (tr.sPos[0] - this.sun.position.x) * k;
    this.sun.position.y += (tr.sPos[1] - this.sun.position.y) * k;
    this.sun.position.z += (tr.sPos[2] - this.sun.position.z) * k;
    this.saoMat.uniforms.uOp.value += (tr.stars - this.saoMat.uniforms.uOp.value) * k;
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

  // Kéo bản đồ theo màn hình (đơn vị logic dx, dy trong khung vw x vh)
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

    // Quán tính kéo & làm mượt máy quay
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

    const pitch = 0.82; // ~47 độ nhìn chéo từ trên xuống
    const ty = Math.max(0.2, daoCao(this.c.tx, this.c.tz)) * 0.45;
    this.cam.position.set(
      this.c.tx,
      ty + Math.sin(pitch) * this.c.dist,
      this.c.tz + Math.cos(pitch) * this.c.dist
    );
    this.cam.lookAt(this.c.tx, ty, this.c.tz);
    this.cam.updateMatrixWorld();

    // Bầu trời & ánh sáng theo giờ máy + chế độ đêm
    const tr = daoTroi(this.gio, this.dem);
    this._apTroi(tr, false);

    // Mặt biển dập dềnh nhẹ
    const bp = this.bien.geometry.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i), bz = bp.getZ(i);
      bp.setY(i, this.bienY0[i] + Math.sin(this.t * 1.4 + bx * 0.28 + bz * 0.22) * 0.06);
    }
    bp.needsUpdate = true;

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
      if (dm.mesh.visible) {
        const pulse = 0.85 + 0.15 * Math.sin(this.t * 3.2 + i);
        dm.mesh.scale.setScalar((done ? 1.15 : 0.82) * pulse);
        dm.mat.color.setHex(this.dem ? (done ? 0xffd95e : 0xa58cff) : (done ? 0xffe478 : 0xfff3c2));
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
      const daMo = !!st.daMo;
      this.daDen.visible = daMo;
      this.daDen.scale.setScalar(0.9 + 0.18 * Math.sin(this.t * 2.8));
    }
    if (this.batPos && this.batPos.non) {
      this.batPos.non.position.y = 0.42 + Math.abs(Math.sin(this.t * 2.2)) * 0.07;
    }

    // Thời tiết từng vùng + sét Đỉnh Sấm
    const tp = this.ttGeo.attributes.position;
    for (let i = 0; i < this.ttInfo.length; i++) {
      const info = this.ttInfo[i], b = DAO_BAI[info.v];
      let x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i);
      if (info.v === 0) {
        // Sương bay ngang nhẹ ở Bãi Sương
        x += Math.sin(this.t * 0.7 + info.ph) * s * 0.25;
        y += s * 0.18 * info.sp;
      } else if (info.v === 1) {
        // Gió nồm & cánh hoa sen thổi chéo qua Vịnh Nồm
        x -= s * 0.65 * info.sp;
        z += Math.sin(this.t * 1.4 + info.ph) * s * 0.35;
        y -= s * 0.22 * info.sp;
      } else {
        // Tàn lửa & mây xoáy lên Đỉnh Sấm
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

    this.setT -= s;
    if (this.setT <= 0) {
      this.setT = 3.8 + Math.random() * 3.5;
      this.setLoe = 1;
    }
    if (this.setLoe > 0) {
      this.setLoe = Math.max(0, this.setLoe - s * 5.2);
      this.setDen.intensity = this.setLoe * (this.dem ? 9 : 5.5);
    } else {
      this.setDen.intensity = 0;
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

  // Chiếu toạ độ 3D ra toạ độ 2D trong khung (vw x vh)
  chieu(x, y, z, vw, vh) {
    this._v.set(x, y, z).project(this.cam);
    const sx = (this._v.x * 0.5 + 0.5) * vw;
    const sy = (-this._v.y * 0.5 + 0.5) * vh;
    const ok = this._v.z >= -1 && this._v.z <= 1 && sx >= -40 && sx <= vw + 40 && sy >= -40 && sy <= vh + 40;
    return { x: sx, y: sy, ok };
  }

  // Trả về danh sách vị trí màn hình của 12 ải, Cây Đa, Trốn Tìm và tối đa 8 thú đang đi
  diem(vw, vh) {
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.x, m.y + 0.72, m.z, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.x, this.daPos.y + 1.55, this.daPos.z, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.x, this.batPos.y + 0.65, this.batPos.z, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.x, p.y + 0.58, p.z, vw, vh)));
    return { ai, da, bat, thu };
  }

  // Trả sạch bộ nhớ GPU khi rời màn bản đồ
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
  }
}
