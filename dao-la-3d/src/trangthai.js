// ===== Trạng thái kéo dài (v2.5.39: 15 hiệu ứng 3D độc nhất, rõ nét, không trùng lặp) & Nước Dâng có lý =====
// Kho hình học & chất liệu dùng chung (khởi tạo 1 lần, tái sử dụng cho mọi thú -> 0 rò bộ nhớ GPU)
const TT3 = {
  g: null, m: null,
  // tạo khối lăng trụ 3D phẳng từ đa giác 2D (tự dựng bằng BufferGeometry, không cần THREE.Shape/ExtrudeGeometry)
  prism(pts, depth = .05, tris = null) {
    const n = pts.length, hz = depth / 2, P = [];
    const tri = (a, b, c) => { P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
    const F = tris || [...Array(n - 2)].map((_, i) => [0, i + 1, i + 2]);
    for (const [i0, i1, i2] of F) {
      const a = pts[i0], b = pts[i1], c = pts[i2];
      tri([a[0], a[1], hz], [b[0], b[1], hz], [c[0], c[1], hz]);
      tri([a[0], a[1], -hz], [c[0], c[1], -hz], [b[0], b[1], -hz]);
    }
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      tri([a[0], a[1], hz], [a[0], a[1], -hz], [b[0], b[1], -hz]);
      tri([a[0], a[1], hz], [b[0], b[1], -hz], [b[0], b[1], hz]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.computeVertexNormals();
    return g;
  },
  khoi() {
    if (this.g) return this;
    const g = this.g = {};
    // 1. Lộng gió (nhanh): dải gió xoắn + cánh gió
    g.daiGio = new THREE.TorusGeometry(1, .062, 8, 28, Math.PI * 1.52);
    g.canhGio = new THREE.ConeGeometry(.18, .58, 4); g.canhGio.scale(.35, 1, 1); g.canhGio.rotateZ(-Math.PI * .38);
    // 2. Chắn đòn (gong): khiên ngũ giác dày dặn + hồng tâm hút đòn
    g.khien5 = this.prism([[0, .3], [-.24, .2], [-.22, -.07], [0, -.3], [.22, -.07], [.24, .2]], .065);
    g.tamKhien = new THREE.CylinderGeometry(.105, .105, .038, 14); g.tamKhien.rotateX(Math.PI / 2);
    g.vongKhien = new THREE.TorusGeometry(.135, .02, 6, 16);
    // 3. Niêm Phong (nghen): ổ khoá đỏ + thanh gạch chéo X + vòng niêm phong
    g.thanKhoa = new THREE.BoxGeometry(.3, .26, .095);
    g.gongKhoa = new THREE.TorusGeometry(.105, .03, 8, 16, Math.PI);
    g.loKhoa = new THREE.CylinderGeometry(.035, .035, .032, 10); g.loKhoa.rotateX(Math.PI / 2);
    g.kheKhoa = new THREE.BoxGeometry(.028, .08, .032);
    g.thanhX = new THREE.BoxGeometry(.54, .064, .045);
    g.vongNiem = new THREE.TorusGeometry(1, .048, 8, 28);
    g.nutNiem = new THREE.IcosahedronGeometry(.072, 0);
    // 4. Né (ne): vòng bóng ảnh lướt ngang + vệt lướt tốc độ
    g.vongNe = new THREE.TorusGeometry(.46, .052, 8, 24);
    g.bongNe = new THREE.SphereGeometry(.42, 12, 10); g.bongNe.scale(.78, 1.15, .52);
    g.vetNe = new THREE.BoxGeometry(.42, .055, .045);
    // 5. Cay mắt (cay): vòng xoáy cay cam + giọt nước mắt xanh 3D lớn + gai cay
    g.vongCay = new THREE.TorusGeometry(.56, .048, 8, 24, Math.PI * 1.68);
    g.giotMat = new THREE.ConeGeometry(.105, .3, 10);
    g.hatMat = new THREE.SphereGeometry(.105, 10, 8);
    g.gaiCay = new THREE.IcosahedronGeometry(.088, 0);
    // 6. Ngủ gật (ngu): thanh dựng chữ Z 3D đậm nét + bóng ngủ
    g.zNgang = new THREE.BoxGeometry(.26, .072, .065);
    g.zCheo = new THREE.BoxGeometry(.33, .068, .065);
    g.bongNgu = new THREE.SphereGeometry(.17, 12, 10);
    // 7. Chậm (cham): cùm sắt + quả tạ xích + mũi tên chúc xuống
    g.cumSat = new THREE.TorusGeometry(1, .056, 8, 24);
    g.taSat = new THREE.SphereGeometry(.19, 12, 10);
    g.matXich = new THREE.TorusGeometry(.058, .02, 6, 12);
    g.thanhMui = new THREE.BoxGeometry(.22, .062, .058);
    // 8. Nứt giáp (nut): nửa khiên trái/phải tách đôi + khe nứt phát sáng + mảnh giáp
    g.nutL = this.prism([[-.01, .28], [-.25, .19], [-.22, -.09], [-.02, -.29], [-.07, -.05], [-.01, .08]], .062);
    g.nutR = this.prism([[.01, .28], [.01, .08], [.07, -.05], [.02, -.29], [.22, -.09], [.25, .19]], .062);
    g.kheNut = new THREE.BoxGeometry(.078, .5, .048);
    g.manhGiap = new THREE.ConeGeometry(.095, .16, 4);
    // 9. Hăng (hang): mũi tên chiến hướng lên + tia lửa chiến
    g.canhHang = new THREE.BoxGeometry(.24, .068, .062);
    // 10. Hồi (hoi): dấu cộng y tế 3D lớn + vòng hồi sinh mảnh
    g.congDoc = new THREE.BoxGeometry(.115, .38, .08);
    g.congNgang = new THREE.BoxGeometry(.38, .115, .08);
    g.vongHoi = new THREE.TorusGeometry(1, .044, 8, 28);
    // 11. Dội đòn (gai): vòng đai giữa thân + 8 gai nhọn lớn chĩa ra ngoài
    g.vongGai = new THREE.TorusGeometry(1, .052, 8, 28);
    g.muiGai = new THREE.ConeGeometry(.118, .52, 6); g.muiGai.rotateX(Math.PI / 2);
    // 12. Bỏng (bong): hòn than hồng + lưỡi lửa 3D
    g.thanHong = new THREE.IcosahedronGeometry(.125, 0);
    g.lua3 = new THREE.ConeGeometry(.12, .42, 6);
    // 13. Ướt (uot): đám mây mưa 3D + giọt mưa rơi lớn
    g.mayCau = new THREE.SphereGeometry(.22, 10, 8);
    g.muaGiot = new THREE.ConeGeometry(.062, .24, 6);
    // 14. Tê (te): tia sét zigzag 3D lớn sắc nét
    g.tiaSet = this.prism([[.1, .42], [-.18, .03], [.02, .03], [-.11, -.42], [.2, -.02], [0, -.02]], .06, [[0, 1, 2], [0, 2, 5], [2, 3, 4], [2, 4, 5]]);
    // 15. Độc (doc): bong bóng độc bóng bẩy lớn
    g.bongDoc = new THREE.SphereGeometry(.17, 12, 10);

    const mk = (color, emissive, ei = .42, rough = .32, metal = .15, extra = {}) =>
      new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: ei, roughness: rough, metalness: metal, ...extra });
    this.m = {
      gio: mk('#22f0cc', '#0ec4a4', .75, .22, .1, { transparent: true, opacity: .92, side: THREE.DoubleSide }),
      gioSang: mk('#e0fff9', '#72ffe8', .85, .18, .1, { transparent: true, opacity: .95, side: THREE.DoubleSide }),
      vang: mk('#ffd23f', '#e88b00', .52, .26, .55, { side: THREE.DoubleSide }),
      vangDam: mk('#c97214', '#8f3f00', .35, .34, .5),
      doTam: mk('#ff3024', '#d91414', .75, .28, .15),
      doKhoa: mk('#e8233a', '#b80c24', .62, .28, .25),
      doX: mk('#ff2842', '#ff1228', .9, .2, .1),
      satSang: mk('#dce8f2', '#667a8a', .28, .24, .75),
      satToi: mk('#362c44', '#1d1628', .22, .45, .65),
      neVien: mk('#52eeff', '#18d4f5', .88, .18, .1, { transparent: true, opacity: .9, depthWrite: false }),
      neBong: mk('#80f4ff', '#32deff', .68, .18, .05, { transparent: true, opacity: .48, depthWrite: false }),
      cayCam: mk('#ff5a10', '#e63400', .85, .25, .1),
      nuocMat: mk('#22beff', '#0c92f0', .78, .14, .1, { transparent: true, opacity: .95 }),
      chuZ: mk('#5c96ff', '#2864f0', .92, .2, .1),
      bongNgu: mk('#cce6ff', '#6cb2ff', .72, .12, .05, { transparent: true, opacity: .76, depthWrite: false }),
      timCham: mk('#8a5cf6', '#5b28cc', .78, .26, .2),
      giapThep: mk('#9ab0c2', '#465868', .28, .3, .68, { side: THREE.DoubleSide }),
      kheCam: mk('#ff6e12', '#ff4200', 1.0, .18, .05),
      hangDo: mk('#ff241e', '#e00c0c', .85, .24, .15),
      hangVang: mk('#ffe448', '#ffa200', .9, .2, .2),
      hoiXanh: mk('#18f06c', '#0cc450', .9, .2, .1),
      hoiTrang: mk('#eafff2', '#70ffa8', .8, .2, .1, { transparent: true, opacity: .85 }),
      gaiVang: mk('#ffd044', '#d88208', .6, .22, .68),
      gaiDong: mk('#a86e24', '#5c340c', .34, .36, .6),
      thanDen: mk('#2b1916', '#d82e08', .72, .72, .1),
      luaCam: mk('#ff520e', '#ff2400', .96, .18, .05, { transparent: true, opacity: .92 }),
      mayXanh: mk('#4c7cb0', '#204472', .42, .68, .05),
      maySang: mk('#8ec2f2', '#3c72aa', .48, .62, .05),
      muaXanh: mk('#1eb4ff', '#0882f0', .88, .14, .1),
      setVang: mk('#ffee1c', '#ffc800', 1.0, .16, .1, { side: THREE.DoubleSide }),
      docTim: mk('#a228f0', '#700ec0', .75, .14, .1, { transparent: true, opacity: .92 }),
      docLa: mk('#b0ff2e', '#70e800', .88, .14, .1, { transparent: true, opacity: .94 }),
    };
    return this;
  },
  them(gr, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz);
    m.castShadow = m.receiveShadow = false; m.frustumCulled = false;
    gr.add(m); return m;
  },
};

class TrangThai {
  constructor(S) {
    this.S = S; this.m = new Map(); this.t = 0;
    this.G = new THREE.Group(); this.G.frustumCulled = false; S.s.add(this.G);
  }
  co(c, k) { return !!(this.m.get(c) || {})[k]; }
  bat(c, k, on) {
    const o = this.m.get(c) || {};
    if (on) {
      if (!o[k]) o[k] = { t: 0, k: 0, M: null, G: null, P: null, tat: 0 };
      else o[k].tat = 0;
    } else if (o[k]) {
      o[k].tat = 1; // mờ dần khi hết hiệu lực
    }
    c.ttCham = o.cham && !o.cham.tat ? 1 : 0;
    this.m.set(c, o);
  }
  dongBo(c) {
    if (!c || !c.u) return;
    const fx = c.u.fx || {}, keys = ['bong', 'cham', 'hang', 'uot', 'te', 'ngu', 'nut', 'nhanh', 'gong', 'ne', 'hoi', 'gai', 'nghen', 'cay', 'doc', 'khoa', 'hen', 'che'];
    for (const k of keys) this.bat(c, k, !!(c.song && fx[k] > 0));
    this.bat(c, 'khien', !!(c.song && c.u.shield > 0));
    this.bat(c, 'dang2', !!(c.song && c.dang === 2));
  }
  bo(x) {
    if (x.M) for (const m of x.M) m.chet = 1;
    x.M = null;
    if (x.G) {
      if (x.G.parent) x.G.parent.remove(x.G);
      x.G = null; x.P = null;
    }
  }
  boHet() { for (const o of this.m.values()) for (const k in o) this.bo(o[k]); this.m.clear(); }
  nhom(x, tao) {
    if (!x.G || x.G.parent !== this.G) {
      const T = TT3.khoi(), G = new THREE.Group();
      G.frustumCulled = false;
      x.P = tao(T, G);
      x.G = G;
      this.G.add(G);
    }
    return x.G;
  }
  huongCam(p) {
    const cam = this.S.cam && this.S.cam.c ? this.S.cam.c.position : null;
    if (!cam) return 0;
    return Math.atan2(cam.x - p.x, cam.z - p.z);
  }
  buoc(L, dt) {
    this.t += dt;
    const t = this.t, H = this.S.hieu, S = L.sang;
    for (const [c, o] of this.m) {
      if (!c.song || !c.g.parent) { for (const k in o) { this.bo(o[k]); delete o[k]; } continue; }
      const p = c.g.position, r = c.diem.beo * c.to + .2, cao = c.diem.cao * c.to;
      let nh = null; const NH = [];
      for (const k in o) {
        const x = o[k];
        if (x.tat) {
          x.k = Math.max(0, x.k - dt * 1.15);
          if (x.k <= .01) { this.bo(x); delete o[k]; continue; }
        } else {
          x.t += dt; x.k = Math.min(1, x.t / .3);
        }
        if (this[k]) { if (this.veGon) this.veGon(k, L, H, c, o, x, p, r, cao, t, dt, S * x.k); else this[k](L, H, c, x, p, r, cao, t, dt, S * x.k); }
        const mk = {
          bong: ['#ff4a10', .17 + .06 * Math.sin(t * 7)],
          cham: ['#5b4a86', .24],
          hang: ['#ff2f2f', .14 + .07 * Math.max(0, Math.sin(t * 8))],
          uot: ['#2a94e8', .16],
          doc: ['#8c2ec4', .2 + .06 * Math.sin(t * 5)],
          te: ['#ffe236', .18 * Math.max(0, Math.sin(t * 18))],
          nut: ['#9a6e4a', .15],
          gong: ['#f5c23b', .14],
          nhanh: ['#28dec0', .1],
          nghen: ['#c82238', .12],
          hoi: ['#28d868', .1],
          dang2: c.id === 'ngheo' ? ['#e6501c', .18 + .05 * Math.sin(t * 7)] : c.id === 'thung' ? ['#29a4e0', .14] : ['#7e2ec4', .16 + .05 * Math.sin(t * 6)],
          khoa: ['#c9a24a', .12], hen: ['#ff7a2a', .1 + .08 * Math.max(0, Math.sin(t * 6))], che: ['#f0d8a0', .08], ngu: ['#8f9ce8', .12], cay: ['#ff6a3a', .1], gai: ['#b88a3a', .08],
        }[k]; if (mk && !x.tat && !(x.ro < .5) && !(typeof TT26 === 'function' && TT26.BO_NHUOM.includes(k))) NH.push([mk[0], mk[1], k]);
      }
      // dính nhiều thứ cùng lúc vẫn chỉ một màu phủ: cái đáng để ý nhất, và đã có lớp da riêng (bỏng, độc...) thì không phủ thêm. Không nháy qua lại
      if (NH.length) { const hon = typeof TT_GON === 'object' ? NH.sort((u, v) => (TT_GON[v[2]] || [0, 0])[1] - (TT_GON[u[2]] || [0, 0])[1])[0] : NH[0]; const bot = c.ttDa && TT26.BO_NHUOM.includes(c.ttDa) ? 0 : Object.keys(o).length > 2 ? .6 : 1; nh = [hon[0], hon[1] * bot]; }
      if (!Object.keys(o).length) {
        if (!(c.loeN && c.un.chop.value > .05)) c.un.nhuomK.value = 0;
        c.lat.scale.setScalar(c.to);
      } else if (nh && !(c.loeN && c.un.chop.value > .05)) {
        c.un.nhuom.value.set(nh[0]); c.un.nhuomK.value = nh[1];
      }
    }
  }
  mieng(H, x, n, f) {
    if (!x.M || x.M.some(m => m.chet) || !H.mi.includes(x.M[0])) x.M = [...Array(n)].map((_, i) => f(i));
    return x.M;
  }

  // 1. BỎNG: lửa cháy rực nhiều lưỡi ôm thân + hòn than đỏ rực 3D + mặt đất cháy sém
  bong(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .048, p.z, 2, c.ph, 0, 0, r * 1.65, r * 1.55, .22 + .06 * Math.sin(t * 5 + c.ph), .31, sM('#ff4208'), sM('#ffe47a'), Math.min(1, S * 1.08), 2.8);
    const G = this.nhom(x, (T, gr) => {
      const than = [], lua = [];
      for (let i = 0; i < 4; i++) than.push(T.them(gr, T.g.thanHong, T.m.thanDen));
      for (let i = 0; i < 3; i++) lua.push(T.them(gr, T.g.lua3, T.m.luaCam));
      return { than, lua };
    });
    G.position.set(p.x, p.y, p.z);
    x.P.than.forEach((m, i) => {
      const a = i * 1.57 + c.ph + .4, q = r * (.84 + .16 * (i % 2));
      m.position.set(Math.cos(a) * q, .07, Math.sin(a) * q);
      m.rotation.set(i, a, i * .7);
      const sc = x.k * (.95 + .15 * Math.sin(t * 6 + i * 1.5));
      m.scale.set(sc * 1.15, sc * .75, sc * 1.05);
    });
    x.P.lua.forEach((m, i) => {
      const a = t * 2.2 + i * 2.094 + c.ph, q = r * .76, pulse = .85 + .3 * Math.sin(t * 11 + i * 2);
      m.position.set(Math.cos(a) * q, cao * (.26 + .16 * (i % 2)), Math.sin(a) * q);
      m.rotation.set(.12 * Math.sin(t * 8 + i), -a, .12 * Math.cos(t * 9 + i));
      m.scale.set(x.k * .9, x.k * 1.15 * pulse, x.k * .9);
    });
    const B = [[.62, .52, .3], [-.58, .72, .2], [.24, .95, -.42], [-.3, .38, .64], [0, 1.04, .18]];
    B.forEach(([a, b, d], i) => {
      const v = c.noi([a * c.diem.beo * 1.08, b * c.diem.cao, d * c.diem.beo * 1.05]);
      const s = .86 + .3 * Math.sin(t * 8 + i * 1.6);
      L.o(SK.lua, v.x, v.y + .15 * s, v.z, 0, .14 * Math.sin(t * 3.5 + i), 0, 0, .2, .38 * s, 0, .4 + i * .21, sM('#ff420a'), sM('#ffd238'), Math.min(1, S * 1.05), .48);
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .16) {
      x.n = 0;
      H.tan([p.x, cao * .52, p.z], HM.lua, 1, { r: r * .88, v: .32, len: 1.6 });
      if (Math.random() < .5) H.khoi2([p.x, cao * .95, p.z], 1, { r: .2, to: .45, op: .34, len: 1.2 });
    }
  }

  // 2. CHẬM: cùm sắt cổ chân + 2 quả tạ xích nặng nề + 3 mũi tên tím chúc xuống
  cham(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const cum = T.them(gr, T.g.cumSat, T.m.satToi, 0, .14, 0, Math.PI / 2, 0, 0);
      const vienTim = T.them(gr, T.g.vongNiem, T.m.timCham, 0, .16, 0, Math.PI / 2, 0, 0);
      const ta = [], xich = [], mui = [];
      for (let i = 0; i < 2; i++) {
        ta.push(T.them(gr, T.g.taSat, T.m.satToi));
        for (let j = 0; j < 3; j++) xich.push(T.them(gr, T.g.matXich, T.m.satSang));
      }
      for (let i = 0; i < 3; i++) {
        const mv = new THREE.Group();
        T.them(mv, T.g.thanhMui, T.m.timCham, -.065, .04, 0, 0, 0, -.68);
        T.them(mv, T.g.thanhMui, T.m.timCham, .065, .04, 0, 0, 0, .68);
        gr.add(mv); mui.push(mv);
      }
      return { cum, vienTim, ta, xich, mui };
    });
    const yawCam = this.huongCam(p);
    G.position.set(p.x, p.y, p.z);
    x.P.cum.scale.set(r * .78 * x.k, r * .78 * x.k, x.k);
    x.P.vienTim.scale.set(r * .82 * x.k, r * .82 * x.k, x.k * .9);
    x.P.ta.forEach((m, i) => {
      const a = yawCam + (i ? 1.05 : -1.05);
      const qx = Math.cos(a) * r * 1.12, qz = Math.sin(a) * r * 1.12;
      m.position.set(qx, .16 * x.k, qz);
      m.scale.setScalar(x.k * 1.05);
      for (let j = 0; j < 3; j++) {
        const lk = x.P.xich[i * 3 + j], u = (j + 1) / 4;
        lk.position.set(qx * (.68 + .32 * u), .14, qz * (.68 + .32 * u));
        lk.rotation.set(j % 2 ? Math.PI / 2 : 0, -a, 0);
        lk.scale.setScalar(x.k);
      }
    });
    x.P.mui.forEach((mv, i) => {
      const k = (t * .36 + i / 3) % 1, a = yawCam + (i - 1) * 1.25;
      const sc = x.k * Math.sin(k * Math.PI) * 1.15;
      mv.position.set(Math.sin(a) * r * .92, cao * (.98 - .76 * k) + .18, Math.cos(a) * r * .92);
      mv.rotation.set(0, yawCam, 0);
      mv.scale.setScalar(Math.max(1e-4, sc));
    });
    for (let i = 0; i < 3; i++) {
      const k = (t * .34 + i / 3) % 1, a = i * 2.1 + .5;
      L.o(SK.mui, p.x + Math.cos(a) * r * 1.02, cao * .95 * (1 - k) + .24, p.z + Math.sin(a) * r * 1.02, 0, Math.PI, 0, 0, .21, .21, 0, 0, sM('#8a5cf6'), sM('#efe8ff'), S * Math.sin(k * Math.PI), .25);
    }
  }

  // KHIÊN: vỏ cầu quang theo màu hệ
  khien(L, H, c, x, p, r, cao, t, dt, S) {
    const mau = (typeof KHIEN === 'object' && KHIEN[c.u.el]) || '#46d6c0', R = Math.max(r * 1.25, cao * .6);
    L.o(SK.bong, p.x, cao * .5 + p.y, p.z, 0, 0, 0, 0, R, cao * .66, 0, .37, sM(mau), sM('#ffffff'), .88 * S, .55);
    x.n = (x.n || 0) + dt;
    if (x.n > .55) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('sao', [p.x + Math.cos(a) * R * .72, cao * h2R(.3, .95), p.z + Math.sin(a) * R * .72], [0, .12, 0], { w: .18, l: .48, r: 0, mau, mau2: '#ffffff', lon: [.3, 1] });
    }
  }

  // 3. HĂNG: 4 mũi tên chiến 3D đỏ-vàng rực cháy vút mạnh lên trời + hào quang rực lửa
  hang(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const mui = [];
      for (let i = 0; i < 4; i++) {
        const mv = new THREE.Group();
        T.them(mv, T.g.canhHang, T.m.hangDo, -.075, -.04, 0, 0, 0, .68);
        T.them(mv, T.g.canhHang, T.m.hangDo, .075, -.04, 0, 0, 0, -.68);
        T.them(mv, T.g.canhHang, T.m.hangVang, -.06, .06, .01, 0, 0, .68, .78, .75, .8);
        T.them(mv, T.g.canhHang, T.m.hangVang, .06, .06, .01, 0, 0, -.68, .78, .75, .8);
        gr.add(mv); mui.push(mv);
      }
      return { mui };
    });
    const yawCam = this.huongCam(p);
    G.position.set(p.x, p.y, p.z);
    x.P.mui.forEach((mv, i) => {
      const k = (t * .88 + i / 4) % 1, a = yawCam + (i - 1.5) * 1.15;
      const sc = x.k * Math.min(1.25, Math.sin(k * Math.PI) * 1.6);
      mv.position.set(Math.sin(a) * r * .98, .16 + cao * 1.08 * k, Math.cos(a) * r * .98);
      mv.rotation.set(0, yawCam, 0);
      mv.scale.setScalar(Math.max(1e-4, sc));
    });
    for (let i = 0; i < 4; i++) {
      const k = (t * 1.05 + i / 4) % 1, a = i * 1.57 + c.ph + .4, q = r * 1.02;
      L.o(SK.mui, p.x + Math.cos(a) * q, .22 + cao * 1.06 * k, p.z + Math.sin(a) * q, 0, 0, 0, 0, .23, .27, 0, 0, sM('#ff2820'), sM('#ffe45c'), S * Math.min(1, Math.sin(k * Math.PI) * 1.5), .5);
    }
    c.lat.scale.setScalar(c.to * (1 + .035 * Math.max(0, Math.sin(t * 9)) + .02 * x.k));
    x.n = (x.n || 0) + dt;
    if (x.n > .2) {
      x.n = 0;
      H.tan([p.x, cao * .35, p.z], HM.lua, 1, { r: r * .88, v: .25, len: 2.0 });
    }
  }

  // 4. ƯỚT: đám mây mưa 3D bồng bềnh bên hông đầu (tránh che thanh máu) + mưa rào rơi xuống vũng nước gợn sóng
  uot(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vung, p.x, .046, p.z, 2, t * .35 + c.ph, 0, 0, r * 1.65, r * 1.55, .14, .19, sM('#146ec2'), sM('#96ecff'), S * .86, .18);
    const G = this.nhom(x, (T, gr) => {
      const may = new THREE.Group();
      T.them(may, T.g.mayCau, T.m.maySang, 0, .06, 0, 0, 0, 0, 1.32, .88, 1.08);
      T.them(may, T.g.mayCau, T.m.mayXanh, -.22, .01, .04, 0, 0, 0, 1.0, .74, .88);
      T.them(may, T.g.mayCau, T.m.mayXanh, .24, .02, -.02, 0, 0, 0, .96, .76, .9);
      T.them(may, T.g.mayCau, T.m.mayXanh, .05, -.05, .12, 0, 0, 0, .88, .6, .8);
      T.them(may, T.g.mayCau, T.m.maySang, -.08, .1, -.08, 0, 0, 0, .84, .68, .8);
      gr.add(may);
      const giot = [];
      for (let i = 0; i < 8; i++) giot.push(T.them(gr, T.g.muaGiot, T.m.muaXanh));
      return { may, giot };
    });
    const yawCam = this.huongCam(p), cY = Math.cos(yawCam), sY = Math.sin(yawCam);
    const oxM = -r * .78, yMay = cao * .98 + Math.sin(t * 2.8 + c.ph) * .06;
    G.position.set(p.x, p.y, p.z);
    x.P.may.position.set(oxM * cY, yMay, -oxM * sY);
    x.P.may.rotation.set(0, yawCam, Math.sin(t * 1.9) * .06);
    x.P.may.scale.setScalar(x.k * 1.28);
    x.P.giot.forEach((m, i) => {
      const k = (t * 1.65 + i / 8) % 1, gx = oxM + ((i % 4) - 1.5) * .22 + k * .24, gz = (i < 4 ? -.12 : .14);
      m.position.set(gx * cY + gz * sY, yMay - .12 - k * (yMay - .16), -gx * sY + gz * cY);
      const sc = x.k * Math.sin(k * Math.PI) * 1.35;
      m.scale.setScalar(Math.max(1e-4, sc));
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .09) {
      x.n = 0;
      const a = h2R(0, 6.28), q = r * h2R(.12, .78);
      L.h('giot', [p.x + Math.cos(a) * q, cao * h2R(.72, 1.08), p.z + Math.sin(a) * q], [0, -1.4, 0], { w: .095, h: .23, r: 0, g: 8.5, l: .44, mau: '#1eb2ff', mau2: '#ffffff', cong: .35, giu: .88 });
    }
  }

  // 5. TÊ: lồng sét vàng giật 2-3 tia liên tục quanh thân + 3 tia sét 3D zigzag lớn luôn sáng rực + lưới điện dưới chân
  te(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.luoi, p.x, .048, p.z, 2, c.ph, 0, 0, r * 1.55, r * 1.45, .16, .77, sM('#ffe000'), sM('#ffffff'), S * .98, .95);
    const G = this.nhom(x, (T, gr) => {
      const tia = [
        T.them(gr, T.g.tiaSet, T.m.setVang),
        T.them(gr, T.g.tiaSet, T.m.setVang),
        T.them(gr, T.g.tiaSet, T.m.setVang),
      ];
      return { tia };
    });
    const yawCam = this.huongCam(p);
    G.position.set(p.x, p.y, p.z);
    x.P.tia.forEach((m, i) => {
      const a = yawCam + (i - 1) * 1.25 + Math.sin(t * 9 + i * 2.1) * .18;
      const pul = .92 + .28 * Math.abs(Math.sin(t * 22 + i * 2.3));
      m.position.set(Math.sin(a) * r * 1.08, cao * (.36 + .25 * i) + Math.sin(t * 20 + i) * .06, Math.cos(a) * r * 1.08);
      m.rotation.set(0, yawCam, (i - 1) * .28 + Math.sin(t * 26 + i) * .18);
      m.scale.setScalar(x.k * 1.25 * pul);
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .13) {
      x.n = 0;
      const taoTia = () => {
        const a = h2R(0, 6.28), b = a + h2R(1.1, 2.5);
        return {
          t: 0,
          a: [Math.cos(a) * r * .92, cao * h2R(.2, .95), Math.sin(a) * r * .92],
          b: [Math.cos(b) * r * .92, cao * h2R(.2, .95), Math.sin(b) * r * .92],
          o: [...Array(4)].map(() => [h2R(-.18, .18), h2R(-.18, .18), h2R(-.18, .18)]),
        };
      };
      x.sps = [taoTia(), taoTia()];
    }
    for (const sp of (x.sps || [])) {
      sp.t += dt;
      if (sp.t >= .14) continue;
      const k = sp.t / .14, op = (k < .68 ? 1 : 1 - (k - .68) / .32) * S, w = .092 * (1 + (k < .2 ? 1 - k * 5 : 0)) * 2.5;
      const A = [p.x + sp.a[0], p.y + sp.a[1], p.z + sp.a[2]], B = [p.x + sp.b[0], p.y + sp.b[1], p.z + sp.b[2]];
      let prev = A;
      for (let i = 1; i <= 4; i++) {
        const off = i < 4 ? sp.o[i] : [0, 0, 0];
        const cur = [A[0] + (B[0] - A[0]) * i / 4 + off[0], A[1] + (B[1] - A[1]) * i / 4 + off[1], A[2] + (B[2] - A[2]) * i / 4 + off[2]];
        const vx = cur[0] - prev[0], vy = cur[1] - prev[1], vz = cur[2] - prev[2], m = Math.hypot(vx, vy, vz) || 1e-3;
        L.o(9, (prev[0] + cur[0]) / 2, (prev[1] + cur[1]) / 2, (prev[2] + cur[2]) / 2, 1, vx / m, vy / m, vz / m, w, m * .56, i === 4 ? 1 : 0, 0, sM('#ffe620'), sM('#ffffff'), op, .7);
        prev = cur;
      }
    }
  }

  // 6. NGỦ GẬT: 3 chữ Z 3D lớn rõ nét trôi bên hông đầu (tránh che thanh máu) + bong bóng mũi to phập phồng + nhắm mắt ngủ
  ngu(L, H, c, x, p, r, cao, t, dt, S) {
    if (!x.tat) c.nhamT = Math.max(c.nhamT, 120);
    const G = this.nhom(x, (T, gr) => {
      const zs = [];
      for (let i = 0; i < 3; i++) {
        const zg = new THREE.Group();
        T.them(zg, T.g.zNgang, T.m.chuZ, 0, .11, 0);
        T.them(zg, T.g.zCheo, T.m.chuZ, 0, 0, 0, 0, 0, .74);
        T.them(zg, T.g.zNgang, T.m.chuZ, 0, -.11, 0);
        gr.add(zg); zs.push(zg);
      }
      const bong = T.them(gr, T.g.bongNgu, T.m.bongNgu);
      return { zs, bong };
    });
    const yawCam = this.huongCam(p), cY = Math.cos(yawCam), sY = Math.sin(yawCam);
    G.position.set(p.x, p.y, p.z);
    x.P.zs.forEach((zg, i) => {
      const k = (t * .36 + i / 3) % 1;
      const sx = r * .76 + k * .56 + Math.sin(t * 2.4 + i * 2) * .08, sy = cao * .64 + k * .78;
      const sc = x.k * (.85 + .65 * k) * Math.min(1, Math.sin(k * Math.PI) * 1.4) * 1.38;
      zg.position.set(sx * cY, sy, -sx * sY);
      zg.rotation.set(0, yawCam, Math.sin(t * 2 + i) * .12);
      zg.scale.setScalar(Math.max(1e-4, sc));
    });
    const mg = c.noi('mieng');
    const br = .78 + .48 * Math.sin(t * 2.4 + c.ph);
    x.P.bong.position.set(mg.x - p.x + Math.sin(c.yaw * RAD) * .2, mg.y - p.y, mg.z - p.z + Math.cos(c.yaw * RAD) * .2);
    x.P.bong.scale.setScalar(Math.max(1e-4, x.k * br * 1.25));
    x.n = (x.n || 0) + dt;
    if (x.n > .42) {
      x.n = 0;
      L.h('sao', [p.x + r * .8 * cY + h2R(-.2, .2), cao * .85 + h2R(-.1, .4), p.z - r * .8 * sY + h2R(-.2, .2)], [0, .28, 0], { w: .18, l: .65, mau: '#70a8ff', mau2: '#ffffff', cong: .7 });
    }
  }

  // 7. NỨT GIÁP: chiếc khiên thép vỡ tách rộng lộ khe nứt cam rực + mảnh giáp xoay quanh
  nut(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .047, p.z, 2, c.ph + 1.2, 0, 0, r * 1.38, r * 1.25, .35, .14, sM('#7a4822'), sM('#ffb868'), S * .65, 2.2);
    const G = this.nhom(x, (T, gr) => {
      const bo = new THREE.Group();
      const trai = T.them(bo, T.g.nutL, T.m.giapThep);
      const phai = T.them(bo, T.g.nutR, T.m.giapThep);
      const khe = T.them(bo, T.g.kheNut, T.m.kheCam, 0, 0, -.01);
      gr.add(bo);
      const manh = [];
      for (let i = 0; i < 4; i++) manh.push(T.them(gr, T.g.manhGiap, i % 2 ? T.m.giapThep : T.m.kheCam));
      return { bo, trai, phai, khe, manh };
    });
    const yawCam = this.huongCam(p), tach = .068 + .048 * Math.sin(t * 5.2 + c.ph);
    G.position.set(p.x, p.y, p.z);
    x.P.bo.position.set(Math.sin(yawCam) * r * .95, cao * .62 + Math.sin(t * 3) * .04, Math.cos(yawCam) * r * .95);
    x.P.bo.rotation.set(0, yawCam, 0);
    x.P.bo.scale.setScalar(x.k * 1.44);
    x.P.trai.position.set(-tach, 0, 0); x.P.trai.rotation.set(0, 0, tach * 1.6);
    x.P.phai.position.set(tach, 0, 0); x.P.phai.rotation.set(0, 0, -tach * 1.6);
    x.P.khe.scale.set(.85 + tach * 6, 1, 1);
    x.P.manh.forEach((m, i) => {
      const a = t * 1.4 + i * 1.57 + c.ph;
      m.position.set(Math.cos(a) * r * .98, cao * (.28 + .18 * (i % 2)) + Math.sin(t * 4 + i) * .08, Math.sin(a) * r * .98);
      m.rotation.set(t * 2 + i, a, t * 1.5);
      m.scale.setScalar(x.k * 1.2);
    });
  }

  // 8. LỘNG GIÓ (nhanh): 2 dải gió xoắn ngọc bích quay tốc độ cao + đôi cánh gió lớn vỗ hai bên hông + vệt gió vút
  nhanh(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const d1 = T.them(gr, T.g.daiGio, T.m.gio, 0, 0, 0, Math.PI / 2 + .38, 0, 0);
      const d2 = T.them(gr, T.g.daiGio, T.m.gioSang, 0, 0, 0, Math.PI / 2 - .36, 0, 0);
      const canhT = new THREE.Group(), canhP = new THREE.Group();
      T.them(canhT, T.g.canhGio, T.m.gioSang, 0, .08, 0, 0, 0, .18, 1.25, 1.35, 1.25);
      T.them(canhT, T.g.canhGio, T.m.gio, -.05, -.11, -.04, 0, 0, .48, 1.0, 1.05, 1.0);
      T.them(canhP, T.g.canhGio, T.m.gioSang, 0, .08, 0, 0, Math.PI, .18, 1.25, 1.35, 1.25);
      T.them(canhP, T.g.canhGio, T.m.gio, .05, -.11, -.04, 0, Math.PI, .48, 1.0, 1.05, 1.0);
      gr.add(canhT, canhP);
      return { d1, d2, canhT, canhP };
    });
    const yawCam = this.huongCam(p), cY = Math.cos(yawCam), sY = Math.sin(yawCam);
    G.position.set(p.x, p.y, p.z);
    x.P.d1.position.set(0, cao * .34, 0);
    x.P.d1.rotation.set(Math.PI / 2 + .36, .18 * Math.sin(t * 3), t * 6.5);
    x.P.d1.scale.set(r * 1.12 * x.k, r * 1.12 * x.k, x.k * 1.22);
    x.P.d2.position.set(0, cao * .68, 0);
    x.P.d2.rotation.set(Math.PI / 2 - .34, -.16 * Math.cos(t * 3), -t * 5.4);
    x.P.d2.scale.set(r * .98 * x.k, r * .98 * x.k, x.k * 1.22);
    const vo = Math.sin(t * 14 + c.ph) * .3;
    const wR = r * 1.12;
    x.P.canhT.position.set(-wR * cY, cao * .58 + Math.sin(t * 7) * .06, wR * sY);
    x.P.canhT.rotation.set(0, yawCam, vo);
    x.P.canhT.scale.setScalar(x.k * 1.32);
    x.P.canhP.position.set(wR * cY, cao * .58 + Math.sin(t * 7) * .06, -wR * sY);
    x.P.canhP.rotation.set(0, yawCam, -vo);
    x.P.canhP.scale.setScalar(x.k * 1.32);
    x.n = (x.n || 0) + dt;
    if (x.n > .09) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('tia', [p.x + Math.cos(a) * r * .98, h2R(.16, cao * .95), p.z + Math.sin(a) * r * .98], [-Math.sin(a) * 3.3, 1.0, Math.cos(a) * 3.3], { w: .085, h: .5, keo: 1, cuon: 6.5, tam: [p.x, 0, p.z], l: .44, mau: '#1ef0c8', mau2: '#ffffff', cong: .85 });
    }
  }

  // 9. CHẮN ĐÒN (gong): 3 chiếc khiên vàng ngũ giác có hồng tâm đỏ xoay hộ vệ + tia hút đòn lao từ ngoài vào trong
  gong(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const khien = [];
      for (let i = 0; i < 3; i++) {
        const kg = new THREE.Group();
        T.them(kg, T.g.khien5, T.m.vang, 0, 0, 0, 0, 0, 0, 1.24, 1.24, 1.12);
        T.them(kg, T.g.vongKhien, T.m.vangDam, 0, .01, .042);
        T.them(kg, T.g.tamKhien, T.m.doTam, 0, .01, .042);
        gr.add(kg); khien.push(kg);
      }
      return { khien };
    });
    G.position.set(p.x, p.y, p.z);
    x.P.khien.forEach((kg, i) => {
      const a = t * 1.45 + i * 2.094 + c.ph, q = r * 1.18;
      kg.position.set(Math.sin(a) * q, cao * .52 + Math.sin(t * 3.5 + i * 2) * .05, Math.cos(a) * q);
      kg.rotation.set(0, a, 0);
      kg.scale.setScalar(x.k * 1.24);
    });
    // tia vàng hút từ vòng ngoài lao VÀO thân thú -> thể hiện rõ "hút đòn đơn"!
    for (let i = 0; i < 4; i++) {
      const k = (t * 1.25 + i / 4) % 1, a = i * 1.57 + t * .5 + c.ph;
      const dist = r * (2.15 - 1.3 * k), dx = -Math.cos(a), dz = -Math.sin(a);
      L.o(SK.tia, p.x - dx * dist, cao * .52, p.z - dz * dist, 1, dx, 0, dz, .1, .42, 0, 0, sM('#ffd23f'), sM('#fffbe0'), S * Math.sin(k * Math.PI), .88);
    }
  }

  // 10. NÉ: 2 bóng ảnh xanh băng trong suốt chớp giật trái-phải + thanh vệt lướt tốc độ
  ne(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const b1 = new THREE.Group(), b2 = new THREE.Group();
      T.them(b1, T.g.bongNe, T.m.neBong);
      T.them(b1, T.g.vongNe, T.m.neVien);
      T.them(b1, T.g.vetNe, T.m.neVien, -.28, .12, 0);
      T.them(b1, T.g.vetNe, T.m.neVien, -.34, -.12, 0, 0, 0, 0, .8, 1, 1);
      T.them(b2, T.g.bongNe, T.m.neBong);
      T.them(b2, T.g.vongNe, T.m.neVien);
      T.them(b2, T.g.vetNe, T.m.neVien, .28, .12, 0);
      T.them(b2, T.g.vetNe, T.m.neVien, .34, -.12, 0, 0, 0, 0, .8, 1, 1);
      gr.add(b1, b2);
      return { b1, b2 };
    });
    const yawCam = this.huongCam(p), cY = Math.cos(yawCam), sY = Math.sin(yawCam);
    G.position.set(p.x, p.y, p.z);
    const pha = Math.sin(t * 7.5 + c.ph);
    const d1 = r * (.92 + .28 * Math.abs(pha)), d2 = r * (.92 + .28 * Math.abs(Math.cos(t * 7.5 + c.ph)));
    x.P.b1.position.set(-d1 * cY, cao * .54, d1 * sY);
    x.P.b1.rotation.set(0, yawCam, .12);
    x.P.b1.scale.setScalar(x.k * (.88 + .26 * Math.max(0, pha)));
    x.P.b2.position.set(d2 * cY, cao * .54, -d2 * sY);
    x.P.b2.rotation.set(0, yawCam, -.12);
    x.P.b2.scale.setScalar(x.k * (.88 + .26 * Math.max(0, -pha)));
    x.n = (x.n || 0) + dt;
    if (x.n > .24) {
      x.n = 0;
      const side = Math.random() < .5 ? -1 : 1;
      L.h('liem', [p.x + side * r * .78 * cY, cao * h2R(.35, .75), p.z - side * r * .78 * sY], [side * 1.4 * cY, .1, -side * 1.4 * sY], { w: .46, h: .38, l: .36, mau: '#52eeff', mau2: '#ffffff', cong: .8, op: .88 });
    }
  }

  // 11. HỒI: 3 dấu cộng (+) ngọc lục bảo 3D lớn phát sáng bay lên quanh thân + vòng hồi sinh xanh
  hoi(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const vong = T.them(gr, T.g.vongHoi, T.m.hoiTrang, 0, .07, 0, Math.PI / 2, 0, 0);
      const cong = [];
      for (let i = 0; i < 3; i++) {
        const cg = new THREE.Group();
        T.them(cg, T.g.congDoc, T.m.hoiXanh);
        T.them(cg, T.g.congNgang, T.m.hoiXanh);
        gr.add(cg); cong.push(cg);
      }
      return { vong, cong };
    });
    const yawCam = this.huongCam(p);
    G.position.set(p.x, p.y, p.z);
    const rv = r * (1.02 + .08 * Math.sin(t * 3.2)) * x.k;
    x.P.vong.scale.set(rv, rv, x.k);
    x.P.cong.forEach((cg, i) => {
      const k = (t * .48 + i / 3) % 1, a = yawCam + (i - 1) * 1.35 + t * .75, q = r * 1.08;
      const sc = x.k * Math.min(1, Math.sin(k * Math.PI) * 1.45) * 1.3;
      cg.position.set(Math.sin(a) * q, .22 + cao * 1.02 * k, Math.cos(a) * q);
      cg.rotation.set(0, yawCam, 0);
      cg.scale.setScalar(Math.max(1e-4, sc));
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .18) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('sao', [p.x + Math.cos(a) * r * .92, h2R(.18, cao * .85), p.z + Math.sin(a) * r * .92], [0, 1.25, 0], { w: .22, l: .6, mau: '#24f576', mau2: '#ffffff', cong: .85 });
    }
  }

  // 12. DỘI ĐÒN (gai): vòng vương miện 8 mũi gai kim loại vàng đồng lớn chĩa thẳng RA NGOÀI ở ngang thân
  gai(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const dai = new THREE.Group();
      T.them(dai, T.g.vongGai, T.m.gaiDong, 0, 0, 0, Math.PI / 2, 0, 0);
      const mui = [];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const m = T.them(dai, T.g.muiGai, i % 2 ? T.m.gaiVang : T.m.gaiDong);
        mui.push({ m, a });
      }
      gr.add(dai);
      return { dai, mui };
    });
    G.position.set(p.x, p.y + cao * .48 + Math.sin(t * 3.6 + c.ph) * .04, p.z);
    x.P.dai.rotation.set(0, t * 1.1 + c.ph, 0);
    const rr = r * .98 * x.k;
    x.P.dai.children[0].scale.set(rr, rr, x.k * 1.15);
    x.P.mui.forEach(({ m, a }) => {
      const d = rr + .2 * x.k;
      m.position.set(Math.sin(a) * d, 0, Math.cos(a) * d);
      m.rotation.set(0, a, 0);
      m.scale.setScalar(x.k * 1.22);
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .24) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('sao', [p.x + Math.sin(a) * (r + .36), cao * .48, p.z + Math.cos(a) * (r + .36)], [0, .2, 0], { w: .22, l: .4, mau: '#ffdf66', mau2: '#ffffff', cong: .92 });
    }
  }

  // 13. NGHẸN (Khóa kỹ năng 2 & 3): ổ khoá đỏ rực 3D + dấu gạch chéo X rõ nét trước ngực + đai sắt niêm phong
  // Khoá chiêu: ba ổ khoá nhỏ xoay quanh ngực, xích sáng nối nhau
  khoa(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const o = []; for (let i = 0; i < 3; i++) { const k = new THREE.Group(); T.them(k, T.g.gongKhoa, T.m.satToi, 0, .13, 0); T.them(k, T.g.thanKhoa, T.m.vang, 0, 0, 0); gr.add(k); o.push(k); } return { o };
    });
    G.position.set(p.x, p.y + cao * .42, p.z); const d = r * 1.12 + .08;
    x.P.o.forEach((k, i) => { const a = t * -1.3 + i * 2.094 + c.ph; k.position.set(Math.sin(a) * d, .05 * Math.sin(t * 3 + i), Math.cos(a) * d); k.rotation.set(0, a, 0); k.scale.setScalar(x.k * .78); });
    for (let i = 0; i < 12; i++) { const a = t * -1.3 + i * .5236 + c.ph; if (i % 4) L.o(SK.quang, p.x + Math.sin(a) * d, p.y + cao * .42 - .05, p.z + Math.cos(a) * d, 0, 0, 0, 0, .05 * x.k, .05 * x.k, 0, 0, sM('#c9b26a'), sM('#fff3c4'), .95, .3); }
  }
  // Hẹn nổ: cục than hẹn giờ lơ lửng trên lưng, ngòi cháy, càng sắp nổ càng chớp nhanh
  hen(L, H, c, x, p, r, cao, t, dt, S) {
    const con = Math.max(1, c.u.fx.hen || 1), nh = con > 1 ? 4 : 10, pul = .5 + .5 * Math.sin(t * nh), yaw = this.huongCam(p), X = p.x - Math.cos(yaw) * r * .7, Z = p.z + Math.sin(yaw) * r * .7, Y = p.y + cao * .95 + Math.sin(t * 2.2 + c.ph) * .05;
    L.o(SK.quang, X, Y, Z, 0, 0, 0, 0, (.34 + .12 * pul) * x.k, (.34 + .12 * pul) * x.k, 0, 0, sM('#ff5a14'), sM('#ffd94a'), .55 + .35 * pul, 1);
    L.o(SK.nut, X, Y, Z, 0, 0, 0, 0, .17 * x.k, .17 * x.k, 0, .3, sM('#3a1f1a'), sM('#ff8a3a'), 1, 0);
    L.o(SK.lua, X, Y + .24 * x.k, Z, 1, 0, 1, 0, .1 * x.k, .17 * x.k, 0, .6, sM('#ff4a14'), sM('#ffe27a'), 1, .45);
    x.n = (x.n || 0) + dt; if (x.n > .12) { x.n = 0; L.h('tia', [X, Y + .2, Z], [(Math.random() - .5) * 1.6, 1.4, (Math.random() - .5) * 1.6], { w: .025, h: .1, keo: 1, g: 5, l: .4, mau: '#ffb52a', mau2: '#fff3c4', op: .95 }); }
  }
  // Được che: chiếc nón lá xoay chậm che trên đầu
  che(L, H, c, x, p, r, cao, t, dt, S) {
    if (typeof LUOI !== 'object' || !LUOI.dc_non) { L.o(SK.sao, p.x, p.y + cao + .2, p.z, 0, 0, 0, 0, .22 * x.k, .22 * x.k, 0, 0, sM('#ffd94a'), sM('#ffffff'), .9, .6); return; }
    const G = this.nhom(x, (T, gr) => { const m = new THREE.Mesh(hinhLuoi('dc_non'), this.chatNon || (this.chatNon = matDat({ vai: .75, luc: .48 }))); m.castShadow = true; gr.add(m); const B = LUOI.dc_non, w = Math.max(B.hi[0] - B.lo[0], B.hi[2] - B.lo[2]) || 1; return { m, w }; });
    G.position.set(p.x, p.y + cao * .66 + .035 * Math.sin(t * 2 + c.ph) + (1 - Math.min(1, x.k)) * .5, p.z); G.rotation.z = .1 * Math.sin(t * 1.3 + c.ph); x.P.m.rotation.y = t * .8; x.P.m.scale.setScalar(Math.max(.01, x.k * (r * 1.55 + .15) / x.P.w));
  }
  nghen(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const khoa = new THREE.Group();
      T.them(khoa, T.g.gongKhoa, T.m.satSang, 0, .13, 0);
      T.them(khoa, T.g.thanKhoa, T.m.doKhoa, 0, 0, 0);
      T.them(khoa, T.g.loKhoa, T.m.vang, 0, .02, .052);
      T.them(khoa, T.g.kheKhoa, T.m.vang, 0, -.035, .052);
      T.them(khoa, T.g.thanhX, T.m.doX, 0, .02, .068, 0, 0, Math.PI / 4);
      T.them(khoa, T.g.thanhX, T.m.doX, 0, .02, .068, 0, 0, -Math.PI / 4);
      gr.add(khoa);
      const dai = T.them(gr, T.g.vongNiem, T.m.satToi, 0, 0, 0, Math.PI / 2, 0, 0);
      const nut = [];
      for (let i = 0; i < 4; i++) nut.push(T.them(gr, T.g.nutNiem, T.m.doX));
      return { khoa, dai, nut };
    });
    const yawCam = this.huongCam(p), pul = 1 + .08 * Math.sin(t * 7 + c.ph);
    G.position.set(p.x, p.y, p.z);
    x.P.khoa.position.set(Math.sin(yawCam) * r * .98, cao * .72 + Math.sin(t * 3.5) * .05, Math.cos(yawCam) * r * .98);
    x.P.khoa.rotation.set(0, yawCam, Math.sin(t * 5) * .05);
    x.P.khoa.scale.setScalar(x.k * 1.24 * pul);
    x.P.dai.position.set(0, cao * .44, 0);
    x.P.dai.scale.set(r * .94 * x.k, r * .94 * x.k, x.k * 1.15);
    x.P.nut.forEach((m, i) => {
      const a = t * 1.2 + i * 1.57;
      m.position.set(Math.cos(a) * r * .96, cao * .44, Math.sin(a) * r * .96);
      m.rotation.set(t * 2, a, 0);
      m.scale.setScalar(x.k * 1.15);
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .3) {
      x.n = 0;
      L.h('sao', [p.x + Math.sin(yawCam) * r * 1.05 + h2R(-.2, .2), cao * .74 + h2R(-.15, .15), p.z + Math.cos(yawCam) * r * 1.05 + h2R(-.2, .2)], [0, .25, 0], { w: .18, l: .42, mau: '#ff2844', mau2: '#ffd0d8', cong: .85 });
    }
  }

  // 14. CAY MẮT: vòng xoáy cam cay rực quay ngang mắt + 4 giọt nước mắt xanh lớn 3D bắn mạnh ra hai bên mặt
  cay(L, H, c, x, p, r, cao, t, dt, S) {
    const G = this.nhom(x, (T, gr) => {
      const xoan = new THREE.Group();
      T.them(xoan, T.g.vongCay, T.m.cayCam, 0, 0, 0, Math.PI / 2, 0, 0);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094;
        T.them(xoan, T.g.gaiCay, T.m.hangVang, Math.cos(a) * .56, 0, Math.sin(a) * .56);
      }
      gr.add(xoan);
      const le = [];
      for (let i = 0; i < 4; i++) {
        const lg = new THREE.Group();
        T.them(lg, T.g.hatMat, T.m.nuocMat, 0, -.07, 0);
        T.them(lg, T.g.giotMat, T.m.nuocMat, 0, .07, 0);
        gr.add(lg); le.push(lg);
      }
      return { xoan, le };
    });
    const yawCam = this.huongCam(p), cY = Math.cos(yawCam), sY = Math.sin(yawCam);
    G.position.set(p.x, p.y, p.z);
    x.P.xoan.position.set(0, cao * .88, 0);
    x.P.xoan.rotation.set(.24 * Math.sin(t * 4), t * 5.2, .24 * Math.cos(t * 4));
    x.P.xoan.scale.setScalar(x.k * 1.24);
    x.P.le.forEach((lg, i) => {
      const side = i % 2 ? 1 : -1, k = (t * 1.15 + Math.floor(i / 2) * .5 + (i % 2) * .22) % 1;
      const dx = side * (.36 + k * .68), dy = cao * .76 + .32 * Math.sin(k * Math.PI) - k * .68;
      const sc = x.k * Math.min(1, Math.sin(k * Math.PI) * 1.45) * 1.48;
      lg.position.set(dx * cY + Math.sin(yawCam) * .18, dy, -dx * sY + Math.cos(yawCam) * .18);
      lg.rotation.set(0, yawCam, -side * (.45 + k * .9));
      lg.scale.setScalar(Math.max(1e-4, sc));
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .22) {
      x.n = 0;
      const d = c.noi('dinh');
      L.h('sao', [d.x + h2R(-.35, .35), d.y - .2 + h2R(-.12, .12), d.z + h2R(-.35, .35)], [h2R(-.5, .5), .5, h2R(-.5, .5)], { w: .2, l: .42, mau: '#ff520c', mau2: '#ffe28a', cong: .88 });
    }
  }

  // 15. ĐỘC: vũng độc tím-xanh axit sủi bọt + 5 bong bóng độc 3D lớn tím/chanh phồng to nổi lên và vỡ
  doc(L, H, c, x, p, r, cao, t, dt, S) {
    const lop = Math.max(1, Math.min(3, (c.u && c.u.docLop) || 1)), toLop = 1 + (lop - 1) * .16;
    L.o(SK.vung, p.x, .046, p.z, 2, t * .3 + c.ph, 0, 0, r * 1.62 * toLop, r * 1.52 * toLop, .16, .55, sM('#6c1ca0'), sM('#b6ff38'), S * .95, .18);
    const G = this.nhom(x, (T, gr) => {
      const bong = [];
      for (let i = 0; i < 5; i++) bong.push(T.them(gr, T.g.bongDoc, i % 2 ? T.m.docLa : T.m.docTim));
      return { bong };
    });
    G.position.set(p.x, p.y, p.z);
    x.P.bong.forEach((m, i) => {
      const k = (t * (.62 + i * .07) + i / 5) % 1, a = i * 1.28 + t * .6 + c.ph;
      const q = r * (.76 + .24 * Math.sin(i * 2.1)), pop = k > .86 ? (1 - (k - .86) / .14) * 1.3 : Math.min(1, k * 3.5);
      const sc = x.k * (.78 + .48 * k) * pop * toLop;
      m.position.set(Math.cos(a) * q + Math.sin(t * 5 + i) * .06, .16 + cao * 1.0 * k, Math.sin(a) * q);
      m.scale.setScalar(Math.max(1e-4, sc));
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .16) {
      x.n = 0;
      const a = h2R(0, 6.28), q = r * h2R(.25, .95);
      L.h('bong', [p.x + Math.cos(a) * q, .14, p.z + Math.sin(a) * q], [0, h2R(.65, 1.35), 0], { w: h2R(.13, .24) * toLop, lon: [.6, 1.25], g: -.2, l: .72, mau: '#982ce0', mau2: '#bcff44', cong: .35, op: .9 });
    }
  }
  // Đổi dạng (Dáng 2): dấu ấn ngoại hình rõ ràng riêng cho 3 loài đổi dạng (Mặt Dữ, Thúng Úp, Nghé Cày)
  dang2(L, H, c, x, p, r, cao, t, dt, S) {
    if (c.id === 'matna') {
      // Mặt Dữ: bóng đêm đỏ-tím dưới chân + 3 ngọn lửa vía tím-vàng xoay quanh mặt nạ
      L.o(SK.vet, p.x, .048, p.z, 2, t * .7 + c.ph, 0, 0, r * 1.7, r * 1.6, .2, .68, sM('#2c1046'), sM('#c458ff'), S * .78, .35);
      for (let i = 0; i < 3; i++) {
        const a = t * 2.4 + i * 2.094 + c.ph, q = r * 1.05, y = cao * .52 + Math.sin(t * 4.2 + i * 2) * .22;
        L.o(SK.lua, p.x + Math.cos(a) * q, y, p.z + Math.sin(a) * q, 0, Math.sin(t * 3 + i) * .2, 0, 0, .2, .38, 0, .3 + i * .27, sM('#a832e8'), sM('#ffd84a'), S * .95, .65);
      }
      x.n = (x.n || 0) + dt;
      if (x.n > .22) {
        x.n = 0;
        const a = h2R(0, 6.28);
        L.h('sao', [p.x + Math.cos(a) * r * .9, cao * h2R(.35, .95), p.z + Math.sin(a) * r * .9], [0, .55, 0], { w: .18, l: .52, mau: '#d46aff', mau2: '#ffe98a', cong: .85 });
      }
    } else if (c.id === 'thung') {
      // Dáng Úp: vầng khiên nước ngọc bích bao bọc mai thúng úp + bọt sóng vờn quanh mép vành
      const R = Math.max(r * 1.25, .95);
      L.o(SK.bong, p.x, cao * .36 + p.y, p.z, 0, 0, 0, 0, R, cao * .52, 0, .42, sM('#34bce8'), sM('#e0fcff'), .72 * S, .5);
      L.o(SK.vung, p.x, .048, p.z, 2, t * .4 + c.ph, 0, 0, r * 1.75, r * 1.7, .15, .31, sM('#1c7ec2'), sM('#a8ecff'), S * .72, .2);
      x.n = (x.n || 0) + dt;
      if (x.n > .25) {
        x.n = 0;
        const a = h2R(0, 6.28);
        L.h('giot', [p.x + Math.cos(a) * r * 1.1, .16, p.z + Math.sin(a) * r * 1.1], [Math.cos(a) * .4, .9, Math.sin(a) * .4], { w: .08, h: .14, g: 5.5, l: .42, mau: '#48c8f5', mau2: '#ffffff', cong: .3 });
      }
    } else if (c.id === 'ngheo') {
      // Dáng Cày: đường cày đất rạn đỏ rực dưới chân + phì khói nóng từ mũi + tia lửa chiến quanh cặp sừng
      L.o(SK.nut, p.x, .049, p.z, 2, c.yaw * RAD, 0, 0, r * 1.75, r * 1.6, .32, .52, sM('#c44018'), sM('#ffd268'), S * .86, 2.8);
      x.n = (x.n || 0) + dt;
      if (x.n > .22) {
        x.n = 0;
        const m = c.noi('mieng'), f = c.yaw * RAD;
        L.h('khoi', [m.x, m.y, m.z], [Math.sin(f) * 1.2 + h2R(-.3, .3), .45, Math.cos(f) * 1.2 + h2R(-.3, .3)], { w: .24, lon: [.45, 1.35], l: .48, mau: '#ffe0b8', mau2: '#ffffff', cong: .2, op: .62 });
        const a = h2R(0, 6.28);
        L.h('tia', [p.x + Math.cos(a) * r * .75, cao * h2R(.45, .85), p.z + Math.sin(a) * r * .75], [0, 1.8, 0], { w: .05, h: .26, keo: 1, l: .34, mau: '#ff6a24', mau2: '#fff2a6', cong: .75 });
      }
    }
  }
}

// ===== 1.2 Luật ải Nước Dâng có lý: nước chảy từ nguồn hợp từng sân, thấm khe gạch -> vũng -> ngập mắt cá, bọt đứt quãng đúng mép chảy/chân thú, rút về nguồn để lại bóng ướt rồi khô =====
class LuatNuoc {
  constructor(S, L) {
    this.S = S; this.on = 0; this.k = 0; this.uot = 0; this.t = 0; this.nhip = 0;
    const g = new THREE.PlaneGeometry(21, 15, 1, 1); g.rotateX(-Math.PI / 2);
    this.C = [...Array(6)].map(() => new THREE.Vector4(99, 99, 0, 0));
    this.U = {
      C: { value: this.C },
      nguon: { value: new THREE.Vector2(-5.8, -4.6) },
      gio: { value: new THREE.Vector2(.6, .2) },
      kieu: { value: 0 }, // 0: tràn từ nguồn (ao/giếng/bờ), 1: dâng qua khe ván bè (Vịnh Nồm), 2: mưa + chum tràn (Đỉnh Sấm)
      muc: { value: 0 },
      uot: { value: 0 },
      dem: { value: 0 },
    };
    this.m = new THREE.Mesh(g, voMat(L.U,
      `varying vec2 q; varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); q = w.xz; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      `precision highp float; varying vec2 q; varying vec3 vW; uniform sampler2D N; uniform float T, op, kieu, muc, uot, dem; uniform vec2 nguon, gio; uniform vec4 C[6];
void main() {
  // độ trũng tự nhiên + khe gạch để nước thấm khe trước, loang vũng, rồi mới phủ ngập
  float cr = texture2D(N, q * .28 + .13).g;
  float n1 = texture2D(N, q * .085 + .2).r, n2 = texture2D(N, q * .22 - .35).b;
  float distSrc = length((q - nguon) * vec2(.085, .105));
  float san = 1. - smoothstep(5.8, 9.4, length((q - vec2(0., .5)) * vec2(.85, 1.15)));
  float tien = 0.;
  if (kieu < .5) {
    // chảy lan từ ao/giếng/bờ vào sân theo chỗ trũng và khe gạch
    float khe = (1. - cr) * .28 + (n1 - .5) * .32 + (n2 - .5) * .12;
    tien = muc * 1.45 - distSrc * .92 + khe;
  } else if (kieu < 1.5) {
    // Vịnh Nồm: dâng lên từ các khe ván bè theo trục X rồi tràn mặt ván
    float kheVan = smoothstep(.18, .02, abs(fract(q.x * 1.55) - .5));
    tien = muc * 1.25 - .22 + kheVan * .35 + (n1 - .5) * .3;
  } else {
    // Đỉnh Sấm: mưa đọng trong khe đá nứt trước + tràn từ chum bên sân
    float kheDa = (1. - cr) * .42 + (n1 - .5) * .3;
    tien = muc * 1.32 - min(distSrc * .55, .45) + kheDa;
  }
  float sau = clamp(tien, 0., 1.) * san;
  float v = smoothstep(.03, .14, sau);
  // nền ướt sẫm khi nước đang rút (chưa khô hẳn)
  float am = smoothstep(.02, .25, uot * san * (.55 + (1. - cr) * .55 + n1 * .35));
  if (v < .01 && am < .01) discard;
  // gợn nước nghiêng theo hướng gió, nhẹ nhàng không phát sáng
  vec2 gDir = normalize(gio + vec2(.001, .0));
  float w1 = texture2D(N, q * .22 - gDir * T * .045).r;
  float w2 = texture2D(N, q * .36 + vec2(-gDir.y, gDir.x) * T * .032 + .4).b;
  float gon = (w1 - .5) * .5 + (w2 - .5) * .35;
  // bọt mảnh đứt quãng CHỈ ở mép nước đang tràn và chỗ chạm chân thú
  float mep = v * smoothstep(.24, .09, sau) * smoothstep(.42, .76, n2 + w2 * .35);
  float chamChan = 0., songChan = 0.;
  for (int i = 0; i < 6; i++) {
    vec2 d = q - C[i].xy; float l = length(d), rr = C[i].z;
    if (rr < .05) continue;
    float dg = l - rr;
    chamChan = max(chamChan, smoothstep(.16, .01, abs(dg)) * smoothstep(.35, .72, n2 + .18) * step(-.06, dg));
    songChan += sin(dg * 11. - T * 4.2 + dot(d, gDir) * 2.5) * exp(-max(0., dg) * 1.9) * step(0., dg) * .28;
  }
  // độ sâu: nông thì trong thấy màu gạch, sâu thì xanh lam/ngọc đậm hơn
  vec3 viewD = normalize(cameraPosition - vW);
  float fr = pow(1. - clamp(viewD.y, 0., 1.), 3.);
  vec3 mauNong = mix(vec3(.16, .48, .62), vec3(.1, .22, .38), dem);
  vec3 mauSau  = mix(vec3(.06, .32, .5), vec3(.04, .11, .26), dem);
  vec3 troiPh  = mix(vec3(.78, .88, .92), vec3(.22, .32, .56), dem);
  vec3 c = mix(mauNong, mauSau, smoothstep(.12, .75, sau));
  c = mix(c, troiPh, clamp(fr * .58 + gon * .14 + songChan * .12, 0., .65));
  float bot = clamp(mep * .72 + chamChan * .82, 0., .9);
  c = mix(c, mix(vec3(.92, .97, 1.), vec3(.58, .72, .88), dem), bot * .72);
  float aNuoc = v * mix(.28, .66, smoothstep(.08, .78, sau)) + bot * .22;
  // khi nước rút hết để lại mặt gạch sẫm bóng nhẹ rồi khô dần
  vec3 cAm = mix(vec3(.07, .12, .16), troiPh * .45, fr * .55);
  float aAm = am * (1. - v) * .32;
  vec3 outC = mix(cAm, c, v);
  float outA = clamp(max(aNuoc, aAm) * op, 0., .88);
  gl_FragColor = vec4(outC * outA, outA);
}`, this.U));
    this.m.position.set(0, .12, 0);
    this.m.renderOrder = 12; this.m.visible = false; this.m.frustumCulled = false;
    S.s.add(this.m);
    this.sen = [[-.15, 2.75], [.35, -2.9], [3.55, .75], [-3.75, -.35], [.1, .1], [1.9, 2.55]].map(([x, z], i) => ({ x, z, p: i * 1.3, s: [1, .92, .86, .9, .78, .8][i] }));
    this.M = null; this.Lsen = null;
  }
  bat(on) {
    this.on = on ? 1 : 0;
    this.nhip = 1.2;
    if (!on) this._xoaSen();
  }
  _xoaSen() {
    if (this.M) { for (const m of this.M) m.chet = 1; this.M = null; }
    if (this.Lsen) { for (const m of this.Lsen) m.chet = 1; this.Lsen = null; }
  }
  buoc(L, dt) {
    this.k += (this.on - this.k) * Math.min(1, dt * (this.on ? 1.8 : 1.4));
    if (this.on) this.uot = Math.max(this.uot, this.k);
    else this.uot = Math.max(0, this.uot - dt * .35);
    if (this.k < .01 && this.uot < .01 && !this.on) {
      this.k = this.uot = 0; this.m.visible = false; this._xoaSen(); return;
    }
    this.t += dt;
    const t = this.t, S = this.S, H = S.hieu, u = this.m.material.uniforms, k = this.k;
    const tt = S.canh && S.canh.thoiTiet || { gio: [.6, .2], sucGio: .35, dem: S.dem_ || 0, nguonNuoc: [-5.8, -4.6], kieuNuoc: 'ao' };
    this.m.visible = true;
    // mặt nước phẳng ngang, cắt đúng mắt cá chân thú
    this.m.position.y = .04 + .1 * k;
    u.muc.value = k;
    u.uot.value = this.uot;
    u.op.value = Math.max(k, this.uot) * (.85 + .15 * L.sang);
    u.dem.value = tt.dem ? 1 : 0;
    u.kieu.value = tt.kieuNuoc === 'be' ? 1 : tt.kieuNuoc === 'mua' ? 2 : 0;
    if (tt.nguonNuoc) u.nguon.value.set(tt.nguonNuoc[0], tt.nguonNuoc[1]);
    if (tt.gio) u.gio.value.set(tt.gio[0] * (tt.sucGio || .35), tt.gio[1] * (tt.sucGio || .35));

    for (let i = 0; i < 6; i++) {
      const c = S.cons[i];
      if (c && c.song && c.g.position.y < .35) {
        const p = c.g.position;
        this.C[i].set(p.x, p.z, c.diem.beo * c.to * .82, 0);
      } else this.C[i].set(99, 99, 0, 0);
    }

    // hoa sen và lá sen CHỈ nổi trên mặt nước khi có nước thật (k > 0.35), trôi và nghiêng theo sóng, KHÔNG vẽ vòng tròn sàn
    if (k > .35) {
      const sk = clamp((k - .35) / .45, 0, 1);
      if (!this.M || this.M[0].chet || !H.mi.includes(this.M[0])) {
        this.M = this.sen.flatMap(() => [...Array(10)].map((_, i) => H._m('sen', i < 6 ? '#ff9ec0' : '#ffe3ec', 1.04)));
        this.Lsen = this.sen.map(() => H._m('la', '#4b9e46', 1.0));
      }
      const gx = tt.gio ? tt.gio[0] * .08 : .04, gz = tt.gio ? tt.gio[1] * .08 : .01;
      this.sen.forEach((s, j) => {
        const sx = s.x + Math.sin(t * .7 + s.p) * .12 + gx * Math.sin(t * .4 + j);
        const sz = s.z + Math.cos(t * .65 + s.p) * .1 + gz * Math.cos(t * .4 + j);
        const y = .04 + .1 * k + .018 * Math.sin(t * 1.7 + s.p), z = s.s * sk * .56;
        const ng = .08 * Math.sin(t * 1.5 + s.p);
        const la = this.Lsen[j];
        la.x = sx + .22 * s.s; la.z = sz + .16 * s.s; la.y = y + .01;
        H._goc(la, s.p + .4 * Math.sin(t * .5 + j), ng, ng * .7);
        la.a = la.c = .65 * s.s * sk; la.b = .14 * sk;
        for (let i = 0; i < 10; i++) {
          const m = this.M[j * 10 + i], tr = i >= 6, a = (tr ? (i - 6 + .5) / 4 : i / 6) * 6.283 + s.p;
          m.x = sx + Math.sin(a) * (tr ? .06 : .11) * s.s;
          m.z = sz + Math.cos(a) * (tr ? .06 : .11) * s.s;
          m.y = y;
          H._goc(m, a, (tr ? .5 : .95) + ng);
          m.a = z * .8; m.b = z * (tr ? .8 : 1); m.c = z;
        }
      });
    } else if (this.M) {
      this._xoaSen();
    }
  }
}
