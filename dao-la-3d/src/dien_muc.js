// ===== Mực Nghiên, Mực Ông Đồ, Mực Một Nắng: 8 kỹ năng 3D chuyên biệt (không tạo bút ảo, dùng đúng vũ khí trên tay nhân vật) =====
// Bộ Mực Nghiên (0) & Mực Ông Đồ (1):
//  - chammuc  (K1): dùng chính cây bút trên tay (tayT/but, Ông Đồ dùng cả 2 cây but + but2) chấm mực đen-xanh thẳng lên mặt địch + hút nộ
//  - xinchu   (K2): mở cuộn giấy 3D khối thật ngay trước tay, dùng chính bút trên tay viết nét ngoằn ngoèo 3D rồi ném xoay 3D đập mặt địch
//  - vaymuc   (K3): Mực Nghiên nghiêng chính nghiên mực của mình, Ông Đồ bưng đại nghiên đá bo tròn dân gian hất sóng mực tàu đen bóng + bọt xanh lam (shader 3D) tạt mù mắt 3 địch
//  - muabut   (Chiêu cuối - "Thủy Mặc Liên Hoàn"): không rồng bi, không bút ảo! Mực tự lướt chém 3 đường bút mực cong sắc lẹm bằng chính bút trên tay giữa hàng câu đối đỏ đất nặn (dc_giaydo), chốt bằng cột xoáy Thủy Mặc dựng trời (H.V.cot)!
// Bộ Mực Một Nắng (2 — 3 chiêu cơ bản hoàn toàn mới + Nướng Thơm Lừng):
//  - quatnan  (K1 - Phẩy Quạt Nan): vung chính quạt nan trên tay (tayT/quat) tung hai lưỡi gió biển xanh ngọc cong vút + nạp thêm nộ
//  - loakinh  (K2 - Loá Kính Phơi Nắng): mặt trời sau lưng (nang) bùng sáng, tay phải vỗ kính râm (mat) bắn tia nắng biển chói loà gây Cay mắt + nạp nộ
//  - gioman   (K3 - Gió Mặn Phơi Giàn): lắc giàn phơi (gian) rải tinh thể muối biển rồi phất quạt nan tung sóng biển xanh nắng (H.V.song) quét ướt cả 3 địch
//  - nuongmuc (Chiêu cuối - Nướng Thơm Lừng): dựng bếp than & vỉ nướng 3D, quạt sóng khói thơm biển-vàng quét cả 3 địch + giữ 20 nộ
(() => {
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tam = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / Math.max(1, ds.length));
  const gan = (y, w) => y + (((w - y) % 360) + 540) % 360 - 180;
  // 0 = Mực Nghiên, 1 = Mực Ông Đồ (2 bút but + but2), 2 = Mực Một Nắng (quạt + giàn + nắng)
  const dangMuc = a => a.co('but2') ? 1 : a.co('gian') ? 2 : 0;

  // ---- Dựng mặt sóng mực 3D uốn cong (shader nước mực tàu đen bóng + ánh viền xanh lam, KHÔNG pha trắng sữa) ----
  function taoGeoSongMuc() {
    const P = [[-1.65, 0], [-1.05, .24], [-.52, .68], [-.14, 1.08], [.20, 1.28], [.48, 1.24], [.66, 1.02], [.66, .76], [.50, .60]];
    const gs = new THREE.BufferGeometry(), nx = 34, nv = 22, V = [], I = [], Q = [];
    const cr = t => {
      const x = t * (P.length - 1), i = Math.min(P.length - 2, x | 0), f = x - i;
      const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f));
    };
    for (let j = 0; j <= nv; j++) {
      const [z, y] = cr(j / nv);
      for (let i = 0; i <= nx; i++) {
        V.push(i / nx * 2 - 1, y, z); Q.push(i / nx, j / nv);
        if (i < nx && j < nv) { const a = i + j * (nx + 1); I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
      }
    }
    gs.setAttribute('position', new THREE.Float32BufferAttribute(V, 3));
    gs.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2));
    gs.setIndex(I);
    gs.computeVertexNormals();
    return gs;
  }

  // ---- Dựng lưỡi nét bút / lưỡi gió cong 3D thuôn nhọn hai đầu (dày dặn, đẹp ở mọi góc xoay camera!) ----
  function taoGeoLuoiCong(R = 1.65, width = .46, arc = Math.PI * .78, seg = 28) {
    const V = [], Q = [], I = [];
    for (let i = 0; i <= seg; i++) {
      const u = i / seg, ang = (u - .5) * arc;
      const taper = Math.sin(u * Math.PI);
      const w = width * (.12 + .88 * Math.pow(taper, .65));
      const rIn = R - w * .52, rOut = R + w * .48;
      const cs = Math.cos(ang), sn = Math.sin(ang);
      const yBow = Math.sin(u * Math.PI) * .16;
      // 3 đường (mép trong, sống dày ở giữa, mép ngoài) tạo khối vát sắc 3D
      V.push(sn * rIn, yBow, cs * rIn - R * .4); Q.push(u, 0);
      V.push(sn * R, yBow + .08 * taper, cs * R - R * .4); Q.push(u, .5);
      V.push(sn * rOut, yBow, cs * rOut - R * .4); Q.push(u, 1);
      if (i < seg) {
        const b = i * 3;
        I.push(b, b + 1, b + 3, b + 1, b + 4, b + 3);
        I.push(b + 1, b + 2, b + 4, b + 2, b + 5, b + 4);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2));
    g.setIndex(I);
    g.computeVertexNormals();
    return g;
  }

  // ---- Bộ nhớ đệm hình khối 3D & vật liệu (tạo 1 lần duy nhất, an toàn tuyệt đối khi spam chiêu) ----
  let CACHE = null;
  const layCache = () => {
    if (CACHE) return CACHE;
    const M_DC = matDat({ vai: .75, luc: .48 });
    const mkTube = (pts, r = .038, seg = 20) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, 7, false);

    // -- 1. Vết mực tàu 3D đen bóng nổi trên mặt địch (Chấm Mực & Vẩy Mực) --
    const gBlob = new THREE.SphereGeometry(.20, 12, 10); gBlob.scale(1.18, 1.12, .48);
    const gBead = new THREE.SphereGeometry(.058, 8, 6);
    const gDrip = new THREE.ConeGeometry(.042, .22, 8); gDrip.rotateX(Math.PI); gDrip.translate(0, -.12, 0);

    // -- 2. Cuộn giấy thư pháp 3D khối thật + nét mực ngoằn ngoèo đắp nổi 3D (Xin Chữ — không dùng Plane 2D, không chữ nghĩa) --
    const gScrollSlab = new THREE.BoxGeometry(1.02, 1.14, .082);
    const gScrollEdgeH = new THREE.BoxGeometry(1.06, .058, .102);
    const gScrollEdgeV = new THREE.BoxGeometry(.058, 1.16, .102);
    const gScrollRoll = new THREE.CylinderGeometry(.11, .11, 1.12, 14); gScrollRoll.rotateZ(Math.PI / 2);
    const gScrollCore = new THREE.CylinderGeometry(.054, .054, 1.38, 10); gScrollCore.rotateZ(Math.PI / 2);
    const gScrollKnob = new THREE.SphereGeometry(.078, 10, 8);
    const gSealCube = new THREE.BoxGeometry(.16, .16, .052);
    const gNgoan3D = [
      // Mực Nghiên (0): nét mực tàu đen bóng ngoằn ngoèo
      [
        mkTube([[-.24, .40, 0], [.02, .28, .01], [-.26, .10, 0], [.06, -.05, .01], [-.20, -.24, 0], [.04, -.38, .01]], .040, 22),
        mkTube([[.20, .36, 0], [.36, .20, .01], [.16, .00, 0], [.34, -.16, .01], [.18, -.32, 0]], .035, 18),
        mkTube([[-.32, -.44, 0], [-.06, -.38, .01], [.20, -.46, 0], [.36, -.40, 0]], .030, 14),
      ],
      // Mực Ông Đồ (1): 3 cột nét thảo ngoằn ngoèo vàng rực trên giấy điều đỏ
      [
        mkTube([[.26, .42, 0], [.38, .26, .01], [.18, .08, 0], [.36, -.10, .01], [.20, -.28, 0], [.32, -.40, 0]], .036, 20),
        mkTube([[-.04, .44, 0], [.10, .26, .01], [-.12, .06, 0], [.10, -.12, .01], [-.10, -.30, 0], [.04, -.44, 0]], .042, 22),
        mkTube([[-.30, .38, 0], [-.18, .20, .01], [-.36, .02, 0], [-.20, -.18, .01], [-.34, -.34, 0]], .034, 18),
      ],
    ];

    // -- 3. Nghiên Mực Đá Bo Tròn Dân Gian (đúng hình nghiên mực thật: dáng bầu dục thuôn đáy, miệng bo dày rỗng lòng, mặt mài dốc + hố mực đen bóng + vệt mực tràn mép như nghiên của Mực Nghiên!) --
    const gNghienOuter = new THREE.CylinderGeometry(.56, .47, .30, 24); gNghienOuter.scale(.92, 1, 1.24); gNghienOuter.translate(0, .15, 0);
    const gNghienRim = new THREE.TorusGeometry(.54, .068, 10, 28); gNghienRim.rotateX(Math.PI / 2); gNghienRim.scale(.92, 1, 1.24); gNghienRim.translate(0, .30, 0);
    const gNghienDeck = new THREE.CylinderGeometry(.43, .45, .08, 20); gNghienDeck.scale(.90, 1, .56); gNghienDeck.rotateX(.18); gNghienDeck.translate(0, .22, -.24);
    const gNghienPool = new THREE.CylinderGeometry(.44, .42, .09, 22); gNghienPool.scale(.90, 1, .95); gNghienPool.translate(0, .24, .12);
    const gNghienSwell = new THREE.SphereGeometry(.42, 16, 12); gNghienSwell.scale(.86, .34, 1.04); gNghienSwell.translate(0, .28, .12);
    // Vệt mực tràn bóng chảy dọc vành nghiên giống hệt tạo hình đất nặn của Mực Nghiên
    const gNghienSpill = new THREE.SphereGeometry(.12, 10, 8); gNghienSpill.scale(1.25, 1.6, .65);
    // Sóng mực tàu 3D uốn cuộn + dải mực văng 3D mượt mà
    const gSongMuc = taoGeoSongMuc();
    const gInkCrown = [
      mkTube([[0, .24, .12], [-.32, .85, .82], [-.72, 1.02, 1.62], [-1.05, .48, 2.38]], .088, 18),
      mkTube([[0, .24, .12], [.32, .85, .82], [.72, 1.02, 1.62], [1.05, .48, 2.38]], .088, 18),
      mkTube([[0, .26, .12], [0, 1.05, .92], [0, 1.15, 1.85], [0, .52, 2.65]], .105, 18),
    ];

    // -- 4. Lưỡi chém nét bút 3D (Múa Bút — Thủy Mặc Liên Hoàn) & Lưỡi gió biển (Phẩy Quạt Nan) --
    const gSlash = taoGeoLuoiCong(1.75, .54, Math.PI * .82, 28);
    const gSlashEdge = taoGeoLuoiCong(1.92, .16, Math.PI * .86, 28);
    const gWindBlade = taoGeoLuoiCong(.82, .28, Math.PI * .72, 22);

    // -- 5. Chùm tia nắng loá kính 3D (Loá Kính Phơi Nắng của Mực Một Nắng: chụm nhọn tại kính râm z=0, loe rộng loá thẳng mặt địch z=1) --
    const gBeamCore = new THREE.CylinderGeometry(.36, .06, 1, 14, 1, true); gBeamCore.rotateX(Math.PI / 2); gBeamCore.translate(0, 0, .5);
    const gBeamOuter = new THREE.CylinderGeometry(.66, .12, 1, 14, 1, true); gBeamOuter.rotateX(Math.PI / 2); gBeamOuter.translate(0, 0, .5);
    const gGlareRing = new THREE.TorusGeometry(.55, .048, 8, 24);

    // -- 6. Vòng sáng & cầu nộ --
    const gVongNang = new THREE.TorusGeometry(1.05, .07, 8, 26); gVongNang.rotateX(Math.PI / 2);
    const gOrb = new THREE.SphereGeometry(.14, 10, 8);

    // ---- Vật liệu 3D chuẩn màu Mực Tàu đen bóng (có ánh nước xanh lam vừa đủ) & Nắng Biển ----
    // Mực tàu đen bóng thật (obsidian sumi ink: đen sâu, bóng ướt, ánh phản chiếu xanh mực)
    const mSumi = new THREE.MeshStandardMaterial({ color: '#070a12', emissive: '#0c203e', emissiveIntensity: .32, roughness: .10, metalness: .28 });
    const mSumiRim = new THREE.MeshStandardMaterial({ color: '#10284c', emissive: '#287cd0', emissiveIntensity: .55, roughness: .14, metalness: .22 });
    const mSonDo = new THREE.MeshStandardMaterial({ color: '#9e1915', emissive: '#e83e26', emissiveIntensity: .58, roughness: .18, metalness: .16 });
    const mStone = new THREE.MeshStandardMaterial({ color: '#475c78', roughness: .72, metalness: .08 }); // đá xanh xám nổi rõ vành nghiên, tách biệt rõ bể mực tàu đen bóng bên trong
    const mStoneDark = new THREE.MeshStandardMaterial({ color: '#304056', roughness: .64, metalness: .10 });
    const mGold = new THREE.MeshStandardMaterial({ color: '#f5c23c', emissive: '#94620a', emissiveIntensity: .35, roughness: .32, metalness: .42 });

    // Cuộn giấy 3D (Xin Chữ): Mực Nghiên giấy ngà xanh mực, Ông Đồ giấy điều đỏ nét vàng
    const mScrollBody = [
      new THREE.MeshStandardMaterial({ color: '#e8f0f6', emissive: '#163860', emissiveIntensity: .10, roughness: .66 }),
      new THREE.MeshStandardMaterial({ color: '#b81d18', emissive: '#6e0c0a', emissiveIntensity: .22, roughness: .52 }),
    ];
    const mScrollFrame = [
      new THREE.MeshStandardMaterial({ color: '#233b5c', roughness: .46, metalness: .14 }),
      mGold,
    ];
    const mScrollWood = [
      new THREE.MeshStandardMaterial({ color: '#202d42', roughness: .48 }),
      new THREE.MeshStandardMaterial({ color: '#5c1412', roughness: .42 }),
    ];
    const mNgoanMat = [
      mSumi,
      new THREE.MeshStandardMaterial({ color: '#ffe066', emissive: '#ffaa1c', emissiveIntensity: .55, roughness: .26, metalness: .3 }),
    ];
    const mRedSeal = new THREE.MeshStandardMaterial({ color: '#d4221a', emissive: '#8f120c', emissiveIntensity: .38, roughness: .38 });

    // Shader Sóng Mực Tàu Đen Bóng 3D (Vẩy Mực): lõi đen mực tàu thật, gân lượn xanh mực sẫm, viền mép sáng xanh nước trong vừa phải!
    const mSongMuc = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { T: { value: 0 }, k: { value: 0 }, W: { value: 2.2 }, op: { value: .96 } },
      vertexShader: `
        varying vec2 v; varying vec3 q0; uniform float T, W;
        void main() {
          v = uv; vec3 p = position; float x = p.x;
          float n = sin(x * 7.5 + T * 6.5) * .08 + cos(uv.y * 9.0 - T * 8.0) * .06;
          float c = (1. - .46 * x * x) * (1. + n);
          c *= sqrt(max(0., 1. - pow(abs(x), 4.8)));
          p.y *= c; p.z = p.z * mix(1., c, .45) - x * x * .55 + n * .22; p.x = x * W;
          vec4 mv = modelViewMatrix * vec4(p, 1.); q0 = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        precision highp float; varying vec2 v; varying vec3 q0; uniform float T, k, op;
        void main() {
          vec3 n = normalize(cross(dFdx(q0), dFdy(q0)));
          float fr = pow(1. - abs(dot(n, normalize(q0))), 2.2);
          float sw = sin(v.x * 16.0 + v.y * 10.0 - T * 9.0) * .5 + .5;
          float sw2 = cos(v.x * 26.0 - v.y * 14.0 + T * 11.0) * .5 + .5;
          // Lõi mực tàu đen sâu (#06080f) chuyển nhẹ sang xanh chàm mực (#11284a), ánh phản chiếu viền ướt (#3898ea)
          vec3 inkCore = vec3(0.025, 0.032, 0.055);
          vec3 inkDeep = vec3(0.06, 0.14, 0.28);
          vec3 inkGlint = vec3(0.24, 0.62, 0.94);
          vec3 col = mix(inkCore, inkDeep, smoothstep(.25, .85, v.y) * (.45 + .55 * sw));
          col = mix(col, inkGlint, clamp(fr * .72 + smoothstep(.78, .98, v.y + (sw2 - .5) * .22) * .48, 0., .75));
          float edgeX = smoothstep(0., .08, v.x) * smoothstep(1., .92, v.x);
          float edgeY = smoothstep(0., .14, v.y) * smoothstep(1., .86, v.y);
          float fade = smoothstep(0., .18, 1. - k * 1.05 + (sw2 - .5) * .28);
          float a = edgeX * edgeY * fade * op;
          if (a < .01) discard;
          gl_FragColor = vec4(col, a);
        }`
    });

    // Vật liệu lưỡi chém nét bút 3D (Thủy Mặc) & lưỡi gió biển (Quạt Nan) & tia nắng (Loá Kính)
    const mSlashInk = new THREE.MeshBasicMaterial({ color: '#090e1a', transparent: true, opacity: .94, side: THREE.DoubleSide, depthWrite: false });
    const mSlashBlue = new THREE.MeshBasicMaterial({ color: '#38b8ff', transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mSlashRed = new THREE.MeshBasicMaterial({ color: '#ff4b32', transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mSlashGold = new THREE.MeshBasicMaterial({ color: '#ffe478', transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mWindCore = new THREE.MeshBasicMaterial({ color: '#2bb8ee', transparent: true, opacity: .88, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mWindEdge = new THREE.MeshBasicMaterial({ color: '#e6fbff', transparent: true, opacity: .95, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mBeamCore = new THREE.MeshBasicMaterial({ color: '#fff8cf', transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mBeamOuter = new THREE.MeshBasicMaterial({ color: '#ffb838', transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const mVongNang = new THREE.MeshBasicMaterial({ color: '#ffb838', transparent: true, opacity: .84, depthWrite: false, toneMapped: false });
    const mVongNuoc = new THREE.MeshBasicMaterial({ color: '#42c4ff', transparent: true, opacity: .86, depthWrite: false, toneMapped: false });
    const mOrb = new THREE.MeshBasicMaterial({ color: '#ffe478', transparent: true, opacity: .95, toneMapped: false });
    const mOrbBlue = new THREE.MeshBasicMaterial({ color: '#48c8ff', transparent: true, opacity: .95, toneMapped: false });

    return CACHE = {
      M_DC,
      gBlob, gBead, gDrip,
      gScrollSlab, gScrollEdgeH, gScrollEdgeV, gScrollRoll, gScrollCore, gScrollKnob, gSealCube, gNgoan3D,
      gNghienOuter, gNghienRim, gNghienDeck, gNghienPool, gNghienSwell, gNghienSpill, gSongMuc, gInkCrown,
      gSlash, gSlashEdge, gWindBlade, gBeamCore, gBeamOuter, gGlareRing, gVongNang, gOrb,
      mSumi, mSumiRim, mSonDo, mStone, mStoneDark, mGold,
      mScrollBody, mScrollFrame, mScrollWood, mNgoanMat, mRedSeal,
      mSongMuc, mSlashInk, mSlashBlue, mSlashRed, mSlashGold,
      mWindCore, mWindEdge, mBeamCore, mBeamOuter, mVongNang, mVongNuoc, mOrb, mOrbBlue,
    };
  };

  // ---- Tiện ích dựng & thu hồi vật thể 3D an toàn (đăng ký vatTam, chống rò rỉ tuyệt đối khi spam3d) ----
  const them = (S, m, ds) => { m.frustumCulled = false; S.themVat(m); ds.push(m); return m; };
  const taoDC = (S, id, ds) => {
    if (!LUOI[id]) return null;
    const m = new THREE.Mesh(hinhLuoi(id), layCache().M_DC);
    m.castShadow = m.receiveShadow = true; m.scale.setScalar(.001);
    return them(S, m, ds);
  };
  const taoVat = (S, geo, mat, ds) => {
    const m = new THREE.Mesh(geo, mat); m.scale.setScalar(.001);
    return them(S, m, ds);
  };
  const don = (S, ds) => { for (const m of ds) S.boVat(m); ds.length = 0; };

  // Vết chấm/tạt mực tàu 3D đen bóng + giọt rỏ xuống (lấy cảm hứng từ ink_drop)
  const taoVetCham3D = (S, sonDo, ds) => {
    const C = layCache(), g = new THREE.Group();
    const mat = sonDo ? C.mSonDo : C.mSumi;
    const mat2 = sonDo ? C.mGold : C.mSumiRim;
    g.add(new THREE.Mesh(C.gBlob, mat));
    for (let i = 0; i < 6; i++) {
      const ang = i * 1.047 + .25, r = .24 + (i % 2) * .07;
      const b = new THREE.Mesh(C.gBead, i % 3 === 0 ? mat2 : mat);
      b.position.set(Math.cos(ang) * r, Math.sin(ang) * r, .03);
      b.scale.setScalar(.8 + (i % 3) * .25);
      g.add(b);
    }
    // 2 vệt mực nhỏ giọt rỏ dọc xuống dưới mặt
    for (const [dx, dy, sc] of [[-.10, -.18, 1.05], [.11, -.16, .85]]) {
      const d = new THREE.Mesh(C.gDrip, mat); d.position.set(dx, dy, .02); d.scale.setScalar(sc); g.add(d);
    }
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // Cuộn Giấy Thư Pháp 3D KHỐI THẬT (2 trục gỗ tròn có chốt đầu, thân giấy dày có viền nổi, nét mực ngoằn ngoèo 3D đắp nổi 2 mặt)
  const taoCuon3D = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const ki = kieu === 1 ? 1 : 0;
    const body = new THREE.Group();
    const slab = new THREE.Mesh(C.gScrollSlab, C.mScrollBody[ki]); slab.castShadow = true; body.add(slab);
    const eTop = new THREE.Mesh(C.gScrollEdgeH, C.mScrollFrame[ki]); eTop.position.y = .56;
    const eBot = new THREE.Mesh(C.gScrollEdgeH, C.mScrollFrame[ki]); eBot.position.y = -.56;
    const eL = new THREE.Mesh(C.gScrollEdgeV, C.mScrollFrame[ki]); eL.position.x = -.50;
    const eR = new THREE.Mesh(C.gScrollEdgeV, C.mScrollFrame[ki]); eR.position.x = .50;
    body.add(eTop, eBot, eL, eR);

    const strokes = [];
    C.gNgoan3D[ki].forEach(geo => {
      const fMesh = new THREE.Mesh(geo, C.mNgoanMat[ki]); fMesh.position.z = .048;
      const bMesh = new THREE.Mesh(geo, C.mNgoanMat[ki]); bMesh.position.z = -.048;
      body.add(fMesh, bMesh);
      strokes.push([fMesh, bMesh]);
    });
    const sealF = new THREE.Mesh(C.gSealCube, C.mRedSeal); sealF.position.set(.32, -.36, .048);
    const sealB = new THREE.Mesh(C.gSealCube, C.mRedSeal); sealB.position.set(-.32, -.36, -.048);
    body.add(sealF, sealB);

    const mkRoller = () => {
      const rG = new THREE.Group();
      const roll = new THREE.Mesh(C.gScrollRoll, C.mScrollBody[ki]); roll.castShadow = true;
      const core = new THREE.Mesh(C.gScrollCore, C.mScrollWood[ki]);
      const kL = new THREE.Mesh(C.gScrollKnob, ki === 1 ? C.mGold : C.mScrollFrame[ki]); kL.position.x = -.70;
      const kR = new THREE.Mesh(C.gScrollKnob, ki === 1 ? C.mGold : C.mScrollFrame[ki]); kR.position.x = .70;
      rG.add(roll, core, kL, kR);
      return rG;
    };
    const rTop = mkRoller(), rBot = mkRoller();
    g.add(body, rTop, rBot);
    g.userData = {
      body, rTop, rBot, strokes,
      setOpen(mo, ve = 1) {
        const m = Math.max(.06, Math.min(1, mo));
        body.scale.set(1, m, 1);
        rTop.position.y = .06 + .57 * m; rTop.rotation.x = (1 - m) * 4.5;
        rBot.position.y = -(.06 + .57 * m); rBot.rotation.x = -(1 - m) * 4.5;
        strokes.forEach(([fm, bm], i) => {
          const sk = hiK((ve - i * .26) / .38);
          const s = Math.max(.001, sk);
          fm.scale.setScalar(s); bm.scale.setScalar(s);
        });
      }
    };
    g.userData.setOpen(.08, 0);
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // Nghiên Mực Đá Bầu Dục Bo Tròn Dân Gian (cho Mực Ông Đồ — chuẩn dáng nghiên mực Việt: bo bầu dục thuôn đáy, miệng bo dày rỗng, dốc mài + bể mực tàu đen bóng + vệt mực tràn viền)
  const taoNghienTron3D = (S, ds) => {
    const C = layCache(), g = new THREE.Group();
    const outer = new THREE.Mesh(C.gNghienOuter, C.mStone); outer.castShadow = outer.receiveShadow = true;
    const rim = new THREE.Mesh(C.gNghienRim, C.mStoneDark);
    const deck = new THREE.Mesh(C.gNghienDeck, C.mStoneDark);
    const pool = new THREE.Mesh(C.gNghienPool, C.mSumi);
    const swell = new THREE.Mesh(C.gNghienSwell, C.mSumi);
    g.add(outer, rim, deck, pool, swell);
    // 5 giọt mực đen bóng chảy tràn quanh mép nghiên như phong cách đất nặn của Mực Nghiên!
    for (const [x, y, z, s] of [[-.44, .22, .24, .9], [.42, .20, .30, 1.05], [0, .19, .62, 1.15], [-.28, .21, .55, .8], [.30, .22, -.28, .75]]) {
      const sp = new THREE.Mesh(C.gNghienSpill, C.mSumi);
      sp.position.set(x, y, z); sp.scale.setScalar(s);
      g.add(sp);
    }
    g.userData = { pool, swell };
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // Lưỡi chém nét bút 3D cong sắc lẹm (Múa Bút — lõi mực tàu đen bóng + mép ánh xanh/đỏ-vàng)
  const taoNetChem3D = (S, mauVien, ds) => {
    const C = layCache(), g = new THREE.Group();
    g.add(new THREE.Mesh(C.gSlash, C.mSlashInk));
    g.add(new THREE.Mesh(C.gSlashEdge, mauVien === 'red' ? C.mSlashRed : mauVien === 'gold' ? C.mSlashGold : C.mSlashBlue));
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // Lưỡi gió biển cong 3D (Phẩy Quạt Nan của Mực Một Nắng)
  const taoLuoiGio3D = (S, ds) => {
    const C = layCache(), g = new THREE.Group();
    g.add(new THREE.Mesh(C.gWindBlade, C.mWindCore));
    const e = new THREE.Mesh(C.gWindBlade, C.mWindEdge);
    e.scale.set(1.06, .8, 1.06); e.position.z = .04;
    g.add(e);
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // ---- Tiện ích hiệu ứng tương thích cả Hieu2 lẫn Hieu thường ----
  const nuocVo = (H, p, k = 1.2, lon = 1) => { if (H.nuocVo) H.nuocVo(p, k, lon); else H.no(p, 'nuoc', { n: Math.round(14 * k), luc: 2.6 * k, len: 2.8 }); };
  const vungMuc = (H, p, r = 1.5, l = 1.6, mau = '#070a12', mau2 = '#1e5aa8') => {
    if (H.L) H.L.s('vung', [p[0], 0, p[2]], r, { l, mau, mau2, cong: .08, lon: [.45, 1.08], vao: .06, giu: .72, op: .94 });
    else H.vong([p[0], 0, p[2]], mau2, r, { ms: 380 });
  };
  const giotMuc = (H, p, v, w = .1, mau = '#070a12', mau2 = '#2878c8', l = .48) => {
    if (H.L) H.L.h('giot', p, v, { w, h: w * 2.1, keo: 1, g: 10, l, mau, mau2, cong: .12 });
    else H._h('giot', p[0], p[1], p[2], v[0], v[1], v[2], w * 2.2, mau2, { keo: 1, l });
  };
  const chemLiem = (H, p, r, mau = '#090f1c', mau2 = '#38b8ff', w = 1.45, l = .34) => {
    if (H.L) H.L.h('liem', p, [0, 0, 0], { w, h: w, l, r, mau, mau2, cong: .35, op: .95, vao: .06, giu: .45 });
  };
  const khoiMuc = (H, p, n = 5, o = {}) => { if (H.khoi2) H.khoi2(p, n, o); else H.khoi(p, n); };
  const chopDen = (H, p, mau, luc = 16, ms = 300) => { if (H.D) H.D.chop(p, mau, luc, ms); };
  const loaSang = (H, p, mau, to = 1, ms = 240) => { if (H.loa) H.loa(p, mau, to, ms); };
  const tanHat = (H, p, mau, n = 10, o = {}) => { if (H.tan) H.tan(p, mau, n, o); };
  const tiaNo = (H, p, mau, n = 8, o = {}) => { if (H.tia) H.tia(p, mau, n, o); };

  // Bật/tắt sóng nước shader H.V.song (dùng cho Gió Mặn Phơi Giàn của Mực Một Nắng — luôn tắt trong finally!)
  const tatSongV = H => {
    if (H.V && H.V.song) H.V.song.visible = false;
    if (H.songDat) { for (const q of H.songDat) q[0].chet = 1; H.songDat = null; }
  };
  const datSongBien = (H, x, z, w, to, W, k = 0) => {
    if (!H.V || !H.V.song) return;
    const m = H.V.song, u = m.material.uniforms;
    m.visible = to > .01; m.position.set(x, 0, z); m.rotation.y = w; m.scale.set(1, to, to);
    u.W.value = W; u.k.value = k; u.op.value = .94; u.dac.value = .52;
    u.ma.value.set(...sM('#1b9be6')); u.mb.value.set(...sM('#e4fbff'));
  };
  const tatCotV = H => { if (H.V && H.V.cot) for (const c of H.V.cot) c.visible = false; };
  const datCotMuc = (H, idx, x, z, to, cao, k, ma, mb, loe = .2) => {
    if (!H.V || !H.V.cot || !H.V.cot[idx]) return;
    const m = H.V.cot[idx], u = m.material.uniforms;
    m.visible = to > .01; m.position.set(x, 0, z); m.scale.set(to, cao, to);
    u.kieu.value = 1; u.k.value = k; u.op.value = .95; u.loe.value = loe;
    u.ma.value.set(...sM(ma)); u.mb.value.set(...sM(mb));
  };

  // Luồng hút/nạp nộ bay xoắn
  const hutNo = (c, lan, tu, den, ms = 360, mau = ['#38c0ff', '#ffe268'], ds) => {
    const { H, S } = c, C = layCache();
    if (H.set2) H.set2(tu, den, { ms: ms * .9, day: .10, lech: .16, mau });
    const o1 = taoVat(S, C.gOrb, C.mOrb, ds);
    const o2 = taoVat(S, C.gOrb, C.mOrbBlue, ds);
    return H._chay(ms, (t, k) => {
      if (S.lanDien !== lan) return;
      const e = k * k * (3 - 2 * k), ang = k * 9.5, r = .40 * Math.sin(k * Math.PI);
      const bx = hiL(tu[0], den[0], e), by = hiL(tu[1], den[1], e) + .34 * Math.sin(k * Math.PI), bz = hiL(tu[2], den[2], e);
      o1.position.set(bx + Math.cos(ang) * r, by + Math.sin(ang) * r * .6, bz + Math.sin(ang) * r);
      o2.position.set(bx - Math.cos(ang) * r, by - Math.sin(ang) * r * .6, bz - Math.sin(ang) * r);
      const sc = Math.max(.001, (1.12 - .4 * k) * Math.sin(Math.min(1, k * 4) * Math.PI * .5));
      o1.scale.setScalar(sc); o2.scale.setScalar(sc * .85);
      if (Math.random() < .65) tanHat(H, [bx, by, bz], mau, 1, { r: .2, v: .4, len: .6 });
    }).then(() => {
      if (S.lanDien === lan) {
        o1.scale.setScalar(.001); o2.scale.setScalar(.001);
        loaSang(H, den, mau, .70, 200);
      }
    });
  };

  // Trả thú & sân về trạng thái nghỉ sạch sẽ
  const ve = async (c, lan) => {
    const { a, H, S, cam } = c;
    a.nghiK = 1;
    tatSongV(H); tatCotV(H);
    if (H.D && H.D.roi) H.D.roi(null);
    if (S.lanDien !== lan) return;
    if (S.toi_ > .01) S.toi(0, 320);
    a.ng[0] = a.ng[1] = 0; if (a.song) a.ng[2] = 0;
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .18);
  };

  DIEN.muc = {
    // =========================================================================
    // 1. CHẤM MỰC (Mực Nghiên & Mực Ông Đồ — KHÔNG TẠO BÚT ẢO!)
    // Dùng chính cây bút trên tay (tayT/but; Ông Đồ dùng cả 2 cây but + but2) chấm thẳng ngòi mực vào mặt địch!
    // =========================================================================
    async chammuc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a);
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const b = a.truoc(q, kieu === 1 ? 1.06 : 1.04); // áp sát vừa tầm vươn thẳng bút trên tay vào trán địch!
        const face = [q.nha.x - fx * .28, q.diem.cao * .74 * (q.to || 1), q.nha.z - fz * .28];
        cam.nhich({ ve: q, k: .38, gan: 1.22 }, 300);

        const vetCham = taoVetCham3D(S, false, ms);
        const vetSon = kieu === 1 ? taoVetCham3D(S, true, ms) : null;

        if (kieu === 0) {
          // --- MỰC NGHIÊN: nhúng CHÍNH cây bút tay trái xuống nghiên của mình -> nhảy vọt sát mặt địch chấm thẳng ngòi mực! ---
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 110);
          a.dong({
            goc: bep(.82), than: { p: [0, -.18, 0], r: [14, -18, 0] },
            tayT: { r: [42, -36, 26] }, but: { r: [56, 0, 28], s: 1.32 }, tayP: { r: [0, 0, -42] }
          }, 150, 'io');
          await H._chay(160, (t, k) => {
            if (S.lanDien !== lan) return;
            const tip = a.noi('but').toArray();
            if (k > .3 && Math.random() < .75) giotMuc(H, tip, [h2R(-1.3, 1.3), h2R(1.5, 2.7), h2R(-1.3, 1.3)], .082);
          });
          if (S.lanDien !== lan) return;
          vungMuc(H, a.noi('chan').toArray(), 1.05, .9);

          // Nhảy vọt tới sát mặt địch, mở nhẹ thân để giơ rõ cây bút thật trên tay chuẩn bị chấm
          a.dong({
            goc: bep(1.16), than: { p: [0, .12, 0], r: [-12, -36, 0] },
            tayT: { r: [-54, -18, 56] }, but: { r: [-24, 0, -18], s: 1.54 }, tayP: { r: [18, 0, -40] }
          }, 150, 'back');
          await a.di({ x: b.x, z: b.z, y: 0, yaw: wd }, 250, { cao: .65, ease: 'io' });
          if (S.lanDien !== lan) return;

          // CHẤM THẲNG NGÒI BÚT TRÊN TAY LÊN TRÁN ĐỊCH!
          a.dong({
            goc: { s: [1.12, .84, 1.12] },
            than: { p: [0, .06, .20], r: [26, 22, 0] },
            tayT: { r: [58, -42, 16] }, but: { r: [72, 0, -10], s: 1.62 },
            tayP: { r: [-24, 0, -54] }
          }, 95, 'in');
          await wait(95); if (S.lanDien !== lan) return;

          const tipHit = a.noi('but').toArray();
          const hitP = [hiL(tipHit[0], face[0], .55), hiL(tipHit[1], face[1], .55), hiL(tipHit[2], face[2], .55)];
          vetCham.position.set(face[0], face[1], face[2]);
          vetCham.rotation.set(0, f + Math.PI, 0);
          for (let i = 0; i < 10; i++) giotMuc(H, hitP, [h2R(-2.3, 2.3), h2R(.9, 2.8), h2R(-2.3, 2.3)], .092);
          H.vong(face, '#248ae0', 1.0, { dung: 1, ms: 240, gan: .2 });
          chopDen(H, face, '#389ee8', 13, 220);
          cam.rung(.10);
          const tr = c.trung();

          // Giữ nhịp nhấn dí ngòi bút lên trán rồi vết mực đen bóng rỏ xuống & hút nộ về!
          const hold = H._chay(280, (t, k) => {
            if (S.lanDien !== lan) return;
            const vs = k < .35 ? hiBat(k / .35) * 1.18 : 1.18 * (1 - (k - .35) / .65);
            vetCham.scale.setScalar(Math.max(.001, vs));
            vetCham.position.y = face[1] - Math.max(0, k - .35) * .28;
          });
          const siphon = hutNo(c, lan, face, [a.nha.x, a.diem.cao * .55, a.nha.z], 360, ['#2498eb', '#ffe474'], ms);
          await wait(95);
          a.ve(220, 'back');
          await Promise.all([a.veNha(300, .48), hold, siphon, tr]);
        } else {
          // --- MỰC ÔNG ĐỒ: dùng CHÍNH 2 CÂY BÚT TRÊN HAI TAY (but2 tay phải rồi but tay trái) chấm liên hoàn vào mặt địch! ---
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 110);
          a.dong({
            goc: bep(.90), than: { r: [-8, -16, 0] }, rau: { r: [14, 0, 14] },
            tayT: { r: [-32, -26, 48] }, but: { r: [-14, 0, -18], s: 1.38 },
            tayP: { r: [-32, 26, -48] }, but2: { r: [-14, 0, 18], s: 1.38 },
            lienT: { r: [24, -16, 18] }, lienP: { r: [24, 16, -18] }
          }, 140, 'io');
          loaSang(H, a.noi('but').toArray(), ['#2888e0', '#ffffff'], .52, 160);
          loaSang(H, a.noi('but2').toArray(), ['#ff5238', '#ffe474'], .52, 160);
          await wait(135); if (S.lanDien !== lan) return;

          // Lướt êm sát sân áp mặt địch
          a.dong({ goc: bep(1.06), than: { r: [12, 16, 0] }, lienT: { r: [36, -12, 22] }, lienP: { r: [36, 12, -22] } }, 140);
          await a.di({ x: b.x, z: b.z, y: 0, yaw: wd }, 230, { cao: .20, ease: 'io' });
          if (S.lanDien !== lan) return;

          // Nhịp 1: Xoay thân thúc BÚT PHẢI (tayP + but2) chấm 1 chấm mực đen!
          a.dong({
            goc: bep(.92), than: { p: [0, .03, .14], r: [18, -28, 0] },
            tayP: { r: [-56, 48, -12] }, but2: { r: [-76, 0, 12], s: 1.56 },
            tayT: { r: [-34, -26, 56] }, but: { r: [-10, 0, -16], s: 1.42 }
          }, 85, 'in');
          await wait(85); if (S.lanDien !== lan) return;
          vetCham.position.set(face[0] + fz * .14, face[1] + .06, face[2] - fx * .14);
          vetCham.rotation.set(0, f + Math.PI, 0);
          vetCham.scale.setScalar(1.0);
          for (let i = 0; i < 6; i++) giotMuc(H, a.noi('but2').toArray(), [h2R(-1.8, 1.8), h2R(.8, 2.2), h2R(-1.8, 1.8)], .082);
          q.loe(.35, 110); cam.rung(.06);
          await wait(70); if (S.lanDien !== lan) return;

          // Nhịp 2: Lật thân thúc BÚT TRÁI (tayT + but) chấm chốt son đỏ ngay giữa trán!
          a.dong({
            goc: { s: [1.10, .86, 1.10] }, than: { p: [0, .05, .20], r: [24, 30, 0] },
            tayT: { r: [62, -46, 14] }, but: { r: [78, 0, -10], s: 1.62 },
            tayP: { r: [18, -22, -44] }, but2: { r: [12, 0, 16], s: 1.32 },
            lienT: { r: [-18, 26, -24] }, lienP: { r: [-18, -26, 24] }
          }, 90, 'in');
          await wait(90); if (S.lanDien !== lan) return;
          vetSon.position.set(face[0] - fz * .10, face[1] - .02, face[2] + fx * .10);
          vetSon.rotation.set(0, f + Math.PI, 0);
          for (let i = 0; i < 8; i++) giotMuc(H, face, [h2R(-2.2, 2.2), h2R(1.0, 2.6), h2R(-2.2, 2.2)], .09, '#9e1915', '#ff6442', .44);
          H.vong(face, '#ff4e32', 1.12, { dung: 1, ms: 260, gan: .2 });
          chopDen(H, face, '#ff7048', 15, 240);
          cam.rung(.11);
          const tr = c.trung();

          const hold = H._chay(280, (t, k) => {
            if (S.lanDien !== lan) return;
            const vs1 = Math.max(.001, 1.0 * (1 - k));
            const vs2 = k < .32 ? hiBat(k / .32) * 1.15 : 1.15 * (1 - (k - .32) / .68);
            vetCham.scale.setScalar(vs1);
            vetSon.scale.setScalar(Math.max(.001, vs2));
          });
          const siphon = hutNo(c, lan, face, [a.nha.x, a.diem.cao * .58, a.nha.z], 360, ['#ff5538', '#ffe474'], ms);
          await wait(90);
          a.ve(220, 'back');
          await Promise.all([a.veNha(300, .22), hold, siphon, tr]);
        }
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 2. XIN CHỮ (Mực Nghiên & Mực Ông Đồ — KHÔNG TẠO BÚT ẢO!)
    // Mở CUỘN GIẤY 3D KHỐI THẬT ngay trước tầm tay, dùng CHÍNH BÚT TRÊN TAY (1 bút / 2 bút) ngoáy nét ngoằn ngoèo 3D nổi -> ném xoay 3D đập mặt địch!
    // =========================================================================
    async xinchu(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a);
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        // Đặt cuộn giấy 3D sát tầm vươn của chính cây bút trên tay nhân vật!
        const front = [a.nha.x + fx * .96, a.diem.cao * .68, a.nha.z + fz * .96];
        cam.nhich({ ve: q, k: .30, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);

        const cuon = taoCuon3D(S, kieu, ms);

        // --- PHA 1: MỞ CUỘN GIẤY 3D + DÙNG CHÍNH BÚT TRÊN TAY QUƠ NÉT NGOẰN NGOÈO 3D (400ms) ---
        await H._chay(400, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 4.0), sw2 = Math.cos(k * Math.PI * 3.0);
          if (kieu === 0) {
            // Mực Nghiên vươn thẳng tay trái + bút lông của mình viết ngoằn ngoèo trực tiếp lên cuộn giấy 3D!
            a.dat({
              goc: bep(.96 + .08 * Math.abs(sw)), than: { r: [10, sw * 22, sw2 * 8] },
              tayT: { r: [42 + sw * 24, -36 + sw2 * 26, 26] }, but: { r: [56 + sw * 22, sw2 * 20, -10], s: 1.48 },
              tayP: { r: [12, 18, -34 - sw * 14] }
            });
          } else {
            // Mực Ông Đồ dùng SONG BÚT TRÊN HAI TAY (but + but2) phối hợp viết rồng bay phượng múa lên cuộn giấy điều đỏ 3D!
            a.dat({
              goc: bep(.95 + .06 * Math.sin(k * Math.PI)), than: { r: [8, sw * 24, 0] }, rau: { r: [10, 0, -sw * 14] },
              tayT: { r: [44 + sw * 24, -40 + sw2 * 20, 22] }, but: { r: [64 + sw * 20, 0, -16], s: 1.46 },
              tayP: { r: [-46 - sw * 24, 42 - sw2 * 20, -20] }, but2: { r: [-68 - sw * 20, 0, 16], s: 1.46 },
              lienT: { r: [18, -26, 22 + sw * 10] }, lienP: { r: [18, 26, -22 - sw * 10] }
            });
          }
          const pop = Math.min(1, hiBat(k * 2.4));
          const openK = hiMem(hiK(k / .50));
          const drawK = hiK((k - .15) / .78);
          cuon.userData.setOpen(openK, drawK);
          cuon.position.set(front[0], front[1] + Math.sin(k * Math.PI) * .12, front[2]);
          cuon.rotation.set(.10 * Math.sin(k * 6), f - .82 + Math.sin(k * Math.PI) * .22, .05 * sw);
          cuon.scale.setScalar(Math.max(.001, 1.04 * pop));

          // Bắn tia mực ngay tại ĐẦU BÚT THẬT trên tay nhân vật!
          if (Math.random() < .62) {
            const pTip = a.noi(kieu === 1 && Math.random() < .5 ? 'but2' : 'but').toArray();
            giotMuc(H, pTip, [h2R(-1.3, 1.3), h2R(.5, 1.8), h2R(-1.3, 1.3)], .075, kieu === 1 ? '#b81d18' : '#080c16', kieu === 1 ? '#ffe066' : '#3296e8', .34);
          }
        });
        if (S.lanDien !== lan) return;
        cuon.userData.setOpen(1, 1);

        // --- PHA 2: HẤT TAY PHÓNG CUỘN GIẤY 3D XOAY 3 CHIỀU ĐẬP THẲNG MẶT ĐỊCH (340ms) ---
        if (kieu === 0) {
          a.dong({ goc: bep(1.14), than: { r: [24, 0, 0] }, tayT: { r: [44, -22, 16] }, but: { r: [52, 0, 0], s: 1.35 }, tayP: { r: [40, 22, -16] } }, 100, 'back');
        } else {
          a.dong({ goc: bep(1.12), than: { r: [20, 0, 0] }, tayT: { r: [42, -32, 18] }, but: { r: [50, 0, 0], s: 1.35 }, tayP: { r: [-42, 32, -18] }, but2: { r: [-50, 0, 0], s: 1.35 }, lienT: { r: [-20, 26, -24] }, lienP: { r: [-20, -26, 24] } }, 100, 'back');
        }

        await H._chay(340, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * k * .42 + k * .58;
          const arc = kieu === 0 ? .66 : .28;
          const px = hiL(front[0], pQ[0], e), py = hiL(front[1], pQ[1] + .16, e) + 4 * arc * k * (1 - k), pz = hiL(front[2], pQ[2], e);
          cuon.position.set(px, py, pz);
          if (kieu === 0) cuon.rotation.set(k * 6.28 * 1.2, f - .7 + k * 6.28 * 1.5, k * 2.4);
          else cuon.rotation.set(.18 * Math.sin(k * Math.PI), f - .82 + k * 6.28, -.16 * Math.sin(k * Math.PI));
          cuon.scale.setScalar(1.04 + .24 * k);
          if (Math.random() < .72) {
            giotMuc(H, [px, py, pz], [h2R(-1.3, 1.3), h2R(.4, 1.7), h2R(-1.3, 1.3)], .088, kieu === 1 ? '#b81d18' : '#080c16', kieu === 1 ? '#ffe066' : '#3296e8', .38);
          }
        });
        if (S.lanDien !== lan) return;

        // --- PHA 3: ĐẬP MẶT ĐỊCH -> NỔ MỰC ĐEN-XANH / SON VÀNG + CUỘN LẠI & HÚT NỘ ---
        nuocVo(H, pQ, 1.4, 1);
        for (let i = 0; i < 8; i++) giotMuc(H, pQ, [h2R(-2.5, 2.5), h2R(1.0, 3.0), h2R(-2.5, 2.5)], .095, kieu === 1 ? '#9e1915' : '#070a12', kieu === 1 ? '#ffe066' : '#2e8ee0', .46);
        H.vong(pQ, kieu === 1 ? '#ff4d36' : '#248ae0', 1.6, { dung: 1, ms: 320, gan: .25 });
        chemLiem(H, pQ, f + .5, kieu === 1 ? '#a81c16' : '#070b14', kieu === 1 ? '#ffe474' : '#38b8ff', 1.4, .34);
        loaSang(H, pQ, kieu === 1 ? ['#ff5538', '#ffe474'] : ['#248ae0', '#ffffff'], .96, 250);
        chopDen(H, pQ, kieu === 1 ? '#ff7048' : '#40b0f8', 16, 280);
        cam.rung(.12);
        const tr = c.trung();

        const bounceOut = H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          cuon.position.set(pQ[0] - fx * k * .45, pQ[1] + .18 + Math.sin(k * Math.PI) * .62, pQ[2] - fz * k * .45);
          cuon.rotation.x += .22; cuon.rotation.y += .28;
          cuon.userData.setOpen(Math.max(.08, 1 - k * 1.15), 1 - k);
          cuon.scale.setScalar(Math.max(.001, 1.26 * (1 - k * k)));
        });
        const siphon = hutNo(c, lan, pQ, pA, 380, kieu === 1 ? ['#ff5538', '#ffe474'] : ['#2498eb', '#ffe474'], ms);
        await Promise.all([bounceOut, siphon, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 3. VẨY MỰC (Mực Nghiên & Mực Ông Đồ — ĐÚNG HÌNH NGHIÊN MỰC BO TRÒN, ĐÚNG MÀU MỰC TÀU ĐEN BÓNG + SÓNG SHADER 3D ĐẦU TƯ CAO!)
    //  - Mực Nghiên (0): ĐANG NGỒI TRONG CHÍNH NGHIÊN MỰC CỦA MÌNH -> thụt xuống làm mực đen bóng dâng tràn mép nghiên, ngả cả thân + nghiên ra sau rồi HẤT MẠNH cả làn Sóng Mực Tàu Đen Bóng 3D vô mặt 3 địch!
    //  - Mực Ông Đồ (1): Bưng ĐẠI NGHIÊN ĐÁ BẦU DỤC BO TRÒN DÂN GIAN (rỗng lòng, dốc mài + bể mực đen bóng + vệt mực tràn viền) quét ngang đổ cả làn Sóng Mực Tàu 3D vô mặt 3 địch + vệt mực 3D bám mặt rỏ xuống + màn sương mực đen làm Cay mắt!
    // =========================================================================
    async vaymuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const castPos = { x: hiL(a.nha.x, g.x, .30), z: hiL(a.nha.z, g.z, .30), yaw: wd };
        cam.nhich({ ve: g, k: .34, gan: 1.12 }, 340);

        // Mực Ông Đồ dùng Đại Nghiên Bầu Dục Bo Tròn 3D; Mực Nghiên dùng CHÍNH NGHIÊN MỰC ĐANG NGỒI (không đẻ thêm hộp nghiên thừa!)
        const nghien = kieu === 1 ? taoNghienTron3D(S, ms) : null;
        // Mặt sóng mực tàu đen bóng shader 3D + 3 vệt vương miện mực đen 3D vọt ra từ miệng nghiên!
        const songMuc = taoVat(S, C.gSongMuc, C.mSongMuc, ms);
        const crowns = C.gInkCrown.map(geo => taoVat(S, geo, C.mSumi, ms));
        // Vệt mực đen bóng 3D bám lên mặt từng địch rồi chảy rỏ xuống (hiệu ứng Cay mắt cực rõ!)
        const faceBlots = ds.map(() => taoVetCham3D(S, false, ms));

        // --- PHA 1: LẤY ĐÀ NGẢ NGHIÊN & DÂNG MỰC TÀU ĐEN BÓNG ĐẦY MÉP (320ms) ---
        a.di({ x: castPos.x, z: castPos.z, y: 0, yaw: wd }, 220, { cao: .34, ease: 'out' });
        if (kieu === 0) {
          // Mực Nghiên ngả hẳn cả chiếc nghiên của chính mình ra sau lấy đà hất!
          a.dong({
            goc: { r: [-30, 0, 0], s: [1.08, .86, 1.08] },
            than: { p: [0, -.12, 0], r: [-12, 0, 0] },
            tayT: { r: [-44, 0, 44] }, tayP: { r: [-44, 0, -44] }
          }, 260, 'io');
        } else {
          // Ông Đồ hai tay nâng Đại Nghiên Đá Bầu Dục Bo Tròn lên cao, ngả ra sau cho mực đen dâng đầy miệng nghiên!
          a.dong({
            goc: bep(.86), than: { r: [-22, 0, 0] }, dau: { r: [-12, 0, 0] },
            tayT: { r: [-72, -16, 26] }, but: { r: [-20, 0, -34] },
            tayP: { r: [-72, 16, -26] }, but2: { r: [-20, 0, 34] },
            lienT: { r: [24, -18, 22] }, lienP: { r: [24, 18, -22] }
          }, 260, 'io');
        }

        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k), p = a.g.position;
          const rimPos = [p.x + fx * .48, kieu === 1 ? 1.28 : .52, p.z + fz * .48];
          if (nghien) {
            nghien.position.set(p.x + fx * .72, hiL(.14, .88, e), p.z + fz * .72);
            nghien.rotation.set(-.44 * e, f, 0);
            nghien.scale.setScalar(Math.max(.001, .86 * e));
            nghien.userData.swell.scale.set(.86, .34 + .62 * k, 1.04);
          }
          // Giọt mực tàu đen bóng bắn lách tách từ mặt nghiên đang dâng sóng!
          if (Math.random() < .68) giotMuc(H, rimPos, [h2R(-1.3, 1.3), h2R(1.4, 2.8), h2R(-1.3, 1.3)], .088, '#06080f', '#2068b8', .40);
        });
        if (S.lanDien !== lan) return;

        // --- PHA 2: HẤT MẠNH NGHIÊN ĐỔ SÓNG MỰC TÀU ĐEN BÓNG 3D CUỘN TRÀO QUA MẶT CẢ 3 ĐỊCH (560ms) ---
        if (kieu === 0) {
          a.dong({
            goc: { r: [38, 0, 0], s: [.94, 1.12, .94] },
            than: { p: [0, .06, .12], r: [26, 0, 0] },
            tayT: { r: [46, -18, 22] }, tayP: { r: [46, 18, -22] }
          }, 130, 'back');
        } else {
          a.dong({
            goc: bep(1.12), than: { r: [30, 0, 0] },
            tayT: { r: [40, -24, 18] }, tayP: { r: [40, 24, -18] },
            lienT: { r: [-20, 22, -22] }, lienP: { r: [-20, -22, 22] }
          }, 130, 'back');
        }

        const srcX = nghien ? nghien.position.x : a.g.position.x + fx * .35;
        const srcY = nghien ? nghien.position.y : .46;
        const srcZ = nghien ? nghien.position.z : a.g.position.z + fz * .35;
        const dist = Math.hypot(g.x - srcX, g.z - srcZ);
        let spreadW = 1.65;
        for (const q of ds) spreadW = Math.max(spreadW, Math.abs((q.nha.x - g.x) * sx + (q.nha.z - g.z) * sz) + .85);
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));
        const tr = [], da = new Set(), hitTimes = new Map();

        await H._chay(560, (t, k) => {
          if (S.lanDien !== lan) return;
          const fling = hiMem(hiK(k / .28));
          const sweepYaw = kieu === 1 ? (k - .5) * .62 : 0;
          if (nghien) {
            const ret = k > .58 ? hiMem((k - .58) / .42) : 0;
            nghien.rotation.set(hiL(-.44, .76, fling) * (1 - ret * .65), f + sweepYaw, Math.sin(k * Math.PI) * .18);
            nghien.position.set(srcX + fx * fling * .26 * (1 - ret * .5), srcY + Math.sin(fling * Math.PI) * .18 - ret * .34, srcZ + fz * fling * .26 * (1 - ret * .5));
            nghien.scale.setScalar(Math.max(.001, .86 * (1 - ret * .75)));
            nghien.userData.swell.scale.set(.86, Math.max(.06, .96 * (1 - fling)), 1.04);
            nghien.userData.pool.scale.set(1, Math.max(.18, 1 - fling * .72), 1);
          }

          // Sóng Mực Tàu Đen Bóng Shader 3D cuộn tiến thẳng từ miệng nghiên xuyên qua cả 3 địch!
          const wProg = hiK((k - .04) / .78);
          const wx = hiL(srcX + fx * .35, g.x + fx * .75, wProg * (.55 + .45 * wProg));
          const wz = hiL(srcZ + fz * .35, g.z + fz * .75, wProg * (.55 + .45 * wProg));
          const wH = (kieu === 1 ? 1.52 : 1.32) * Math.min(1, hiBat(wProg / .22)) * (wProg > .78 ? 1 - (wProg - .78) / .22 : 1);
          songMuc.position.set(wx, 0, wz);
          songMuc.rotation.set(0, f + sweepYaw * .3, 0);
          songMuc.scale.set(1, Math.max(.001, wH), Math.max(.001, wH));
          C.mSongMuc.uniforms.T.value = t * .001;
          C.mSongMuc.uniforms.W.value = hiL(1.15, spreadW, Math.min(1, wProg * 1.4));
          C.mSongMuc.uniforms.k.value = Math.max(0, (wProg - .72) / .28);

          // 3 vệt vương miện mực tàu đen bóng vọt cung từ miệng nghiên trong nửa đầu chiêu
          const cEnv = Math.sin(Math.min(1, hiK(k / .56)) * Math.PI);
          crowns.forEach(cm => {
            cm.position.set(srcX + fx * .22, srcY + .08, srcZ + fz * .22);
            cm.rotation.set(0, f + sweepYaw * .45, 0);
            cm.scale.set(Math.max(.001, (1.0 + .35 * k) * cEnv), Math.max(.001, 1.05 * cEnv), Math.max(.001, Math.max(.75, dist / 2.6) * cEnv));
          });

          // Mưa giọt mực tàu đen bóng + bọt mực sẫm bay dày theo đỉnh sóng!
          if (k > .06 && k < .82) {
            for (let j = 0; j < 3; j++) {
              const u = h2R(-1, 1);
              giotMuc(H, [wx + sx * u * spreadW * .8, h2R(.5, 1.25 * Math.max(.4, wH)), wz + sz * u * spreadW * .8],
                [fx * h2R(1.8, 3.8) + h2R(-.7, .7), h2R(1.2, 2.8), fz * h2R(1.8, 3.8) + h2R(-.7, .7)],
                .11, '#06080f', j === 0 ? '#2b82d4' : '#11284a', .46);
            }
          }

          // Sóng mực tạt trúng từng địch: nổ giọt mực tàu đen bóng + vệt mực 3D bám mặt + vũng mực đen + màn khói mực đen Cay mắt!
          tt.forEach((q, idx) => {
            const bi = ds.indexOf(q);
            if (!da.has(q) && k >= .28 + idx * .15) {
              da.add(q); hitTimes.set(bi, k);
              const pQ = q.noi('tam').toArray();
              const faceQ = [q.nha.x - fx * .26, q.diem.cao * .72 * (q.to || 1), q.nha.z - fz * .26];
              faceBlots[bi].position.set(faceQ[0], faceQ[1], faceQ[2]);
              faceBlots[bi].rotation.set(0, f + Math.PI, 0);
              for (let j = 0; j < 11; j++) {
                giotMuc(H, faceQ, [h2R(-2.8, 2.8), h2R(1.0, 3.2), h2R(-2.8, 2.8)], .105, '#06080f', j % 3 === 0 ? '#2e86d8' : '#0f2446', .52);
              }
              vungMuc(H, pQ, 1.65, 2.1, '#06080f', '#1c5496');
              khoiMuc(H, faceQ, 7, { mau: '#070a14', mau2: '#1d4474', r: .76, to: 1.08, op: .88, len: .66, l: 1.15 });
              H.vong(faceQ, '#1f6ec2', 1.35, { dung: 1, ms: 280, gan: .22 });
              chopDen(H, faceQ, '#2878c8', 12, 220);
              cam.rung(.12);
              const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : bi;
              tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
            }
            if (hitTimes.has(bi)) {
              const dtK = Math.min(1, (k - hitTimes.get(bi)) / .45);
              const sc = dtK < .28 ? hiBat(dtK / .28) * 1.25 : 1.25 * (1 - (dtK - .28) / .72);
              faceBlots[bi].scale.setScalar(Math.max(.001, sc));
              faceBlots[bi].position.y = q.diem.cao * .72 * (q.to || 1) - Math.max(0, dtK - .22) * .36;
            }
          });
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
        songMuc.scale.setScalar(.001);
        for (const cm of crowns) cm.scale.setScalar(.001);
        for (const fb of faceBlots) fb.scale.setScalar(.001);

        const thuNghien = H._chay(160, (t, k) => {
          if (S.lanDien !== lan) return;
          if (nghien) {
            nghien.scale.setScalar(Math.max(.001, .22 * (1 - k)));
            nghien.position.y = Math.max(-.3, nghien.position.y - k * .22);
          }
        });
        a.ve(220, 'back');
        await Promise.all([a.veNha(300, .38), thuNghien, ...tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 4. MÚA BÚT (CHIÊU CUỐI MỚI HOÀN TOÀN của Mực Nghiên & Mực Ông Đồ — "THỦY MẶC LIÊN HOÀN"!)
    //  - KHÔNG rồng bi, KHÔNG cây bút ảo! Dùng CHÍNH BÚT TRÊN TAY (1 bút / song bút) kết hợp câu đối đỏ đất nặn có sẵn (dc_giaydo) + lưỡi chém mực 3D + cột xoáy Thủy Mặc (H.V.cot)!
    //  - Hồi 1 (Khai Bút Lập Trận): Tối sân thủy mặc + đèn rọi, vũng mực đen loang rộng, câu đối đỏ (dc_giaydo) trồi êm quanh trận, Mực tụ khí mực ngay đầu bút trên tay!
    //  - Hồi 2 (Tam Bút Liên Hoàn): Mực tự lướt chớp qua 3 góc quanh địch (trái -> phải -> trên cao), mỗi nhịp vung CHÍNH BÚT TRÊN TAY chém vệt Lưỡi Mực Tàu 3D cong sắc lẹm (Ông Đồ chém song kiếm mực đen + son đỏ X-slash)!
    //  - Hồi 3 (Lạc Bút Cuốn Sóng): Nhảy bật phía trước địch, vung bút giáng 1 nét sổ quyết định -> CỘT XOÁY THỦY MẶC KÉP (H.V.cot) bùng dựng trời nhấn chìm địch (bùng đỏ son-vàng kết liễu nếu địch < 50% máu)!
    // =========================================================================
    async muabut(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a);
      c.va = false; a.nghiK = 0;
      const ketLieu = q && q.u && q.u.max > 0 && (q.u.hp / q.u.max) < .52;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const pQ = q.noi('tam').toArray(), qNha = [q.nha.x, 0, q.nha.z];

        // Câu đối đỏ dân gian CÓ SẴN (dc_giaydo) dựng vòng cung quanh mục tiêu làm không gian thư pháp thủy mặc!
        const scrollAngs = kieu === 1 ? [-1.95, -.78, .78, 1.95] : [-1.45, 1.45];
        const scrolls = scrollAngs.map(ang => {
          const m = taoDC(S, 'dc_giaydo', ms);
          return { m, ang: f + ang };
        });

        // --- HỒI 1: KHAI BÚT TỤ MẶC (430ms — Cận cảnh Mực vung chính bút trên tay tụ mực) ---
        S.toi(.80, 280);
        if (H.D && H.D.roi) H.D.roi(a, '#9ed6ff');
        cam.canh({ con: a, xa: 5.8, goc: a.side ? -68 : 26, cao: 11, y: .22 }, 340);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 150);
        vungMuc(H, a.noi('chan').toArray(), 2.1, 2.5, '#060912', '#2680d4');
        vungMuc(H, qNha, 2.2, 2.8, '#060912', '#2680d4');

        if (kieu === 0) {
          a.dong({
            goc: bep(.80), than: { p: [0, -.16, 0], r: [-12, -24, 0] },
            tayT: { r: [-56, -24, 54] }, but: { r: [-26, 0, -20], s: 1.55 }, tayP: { r: [-26, 14, -48] }
          }, 220, 'back');
        } else {
          // Ông Đồ vung song bút bắt chéo trước ngực đầy uy phong!
          a.dong({
            goc: bep(.88), than: { r: [-12, 0, 0] }, dau: { r: [-8, 0, 0] }, rau: { r: [-14, 0, 0] },
            tayT: { r: [-38, -44, 48] }, but: { r: [24, 0, -34], s: 1.52 },
            tayP: { r: [-38, 44, -48] }, but2: { r: [-24, 0, 34], s: 1.52 },
            lienT: { r: [24, -28, 28], s: 1.18 }, lienP: { r: [24, 28, -28], s: 1.18 }
          }, 220, 'back');
        }

        await H._chay(420, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k);
          scrolls.forEach(({ m, ang }, i) => {
            if (!m) return;
            const r = 1.95;
            m.position.set(q.nha.x + Math.sin(ang) * r, hiL(-1.1, .18 + (i % 2) * .12, e), q.nha.z + Math.cos(ang) * r);
            m.rotation.set(0, ang + Math.PI, Math.sin(k * 6 + i) * .06);
            m.scale.setScalar(Math.max(.001, (kieu === 1 ? 1.28 : 1.15) * e));
          });
          const pBut = a.noi('but').toArray();
          if (Math.random() < .75) giotMuc(H, pBut, [h2R(-1.4, 1.4), h2R(.8, 2.2), h2R(-1.4, 1.4)], .082, '#060912', '#349cf0', .38);
          if (kieu === 1 && Math.random() < .75) {
            giotMuc(H, a.noi('but2').toArray(), [h2R(-1.4, 1.4), h2R(.8, 2.2), h2R(-1.4, 1.4)], .082, '#9e1915', '#ff6a42', .38);
          }
        });
        if (S.lanDien !== lan) return;
        loaSang(H, a.noi('but').toArray(), ['#34a8ff', '#ffffff'], .95, 220);
        if (kieu === 1) loaSang(H, a.noi('but2').toArray(), ['#ff5538', '#ffe474'], .95, 220);

        // --- HỒI 2: TAM BÚT THỦY MẶC LIÊN HOÀN (690ms — 3 nhịp lướt chém sắc lẹm bằng CHÍNH BÚT TRÊN TAY!) ---
        cam.canh({ nhin: [q.nha.x, 1.15, q.nha.z], bo: [a, q], xa: 8.2, goc: a.side ? -34 : -24, cao: 16 }, 380);
        const slashes = [
          taoNetChem3D(S, 'blue', ms),
          taoNetChem3D(S, kieu === 1 ? 'red' : 'blue', ms),
          taoNetChem3D(S, ketLieu ? 'red' : 'gold', ms),
        ];
        const slash2 = kieu === 1 ? taoNetChem3D(S, 'blue', ms) : null;

        // 3 vị trí áp sát 3 góc quanh mục tiêu: hông trái -> hông phải -> nhảy cao chính diện
        const pts = [
          { x: q.nha.x - fx * 1.15 - sx * 1.15, y: .12, z: q.nha.z - fz * 1.15 - sz * 1.15, tilt: .45 },
          { x: q.nha.x - fx * 1.15 + sx * 1.15, y: .22, z: q.nha.z - fz * 1.15 + sz * 1.15, tilt: -.48 },
          { x: q.nha.x - fx * 1.38, y: 1.05, z: q.nha.z - fz * 1.38, tilt: .08 },
        ];

        for (let si = 0; si < 3; si++) {
          const P0 = [a.g.position.x, a.g.position.y, a.g.position.z];
          const P1 = pts[si];
          const sl = slashes[si];
          const dirSign = si === 1 ? -1 : 1;
          // Lướt nhanh tạo vệt mực bay theo bước chân
          a.dong({
            goc: bep(1.14), than: { r: [16, -34 * dirSign, -12 * dirSign] },
            tayT: { r: [-48, -32 * dirSign, 56] }, but: { r: [30, 0, -20], s: 1.6 },
            ...(kieu === 1 ? { tayP: { r: [-48, 32 * dirSign, -56] }, but2: { r: [-30, 0, 20], s: 1.6 } } : {})
          }, 90);
          await H._chay(125, (t, k) => {
            if (S.lanDien !== lan) return;
            const e = hiMem(k);
            a.g.position.set(hiL(P0[0], P1.x, e), hiL(P0[1], P1.y, e) + Math.sin(k * Math.PI) * .28, hiL(P0[2], P1.z, e));
            a.yaw = a.huongToi(q);
            if (Math.random() < .8) giotMuc(H, a.noi('tam').toArray(), [h2R(-1.2, 1.2), h2R(.4, 1.5), h2R(-1.2, 1.2)], .085, '#060912', '#2d8ae0', .32);
          });
          if (S.lanDien !== lan) return;

          // VUNG CHÍNH BÚT TRÊN TAY QUÉT NGANG CẮT 1 ĐƯỜNG LƯỠI MỰC CONG 3D SẮC LẸM!
          a.dong({
            goc: bep(.88), than: { r: [22, 42 * dirSign, 10 * dirSign] },
            tayT: { r: [56, 48 * dirSign, 10] }, but: { r: [72, 24 * dirSign, 0], s: 1.68 },
            ...(kieu === 1 ? {
              tayP: { r: [-56, -48 * dirSign, -10] }, but2: { r: [-72, -24 * dirSign, 0], s: 1.68 },
              lienT: { r: [-20, 32, -26] }, lienP: { r: [-20, -32, 26] }
            } : {})
          }, 85, 'in');

          const yawSl = a.huongToi(q) * RAD;
          q.loe(.42, 130);
          cam.rung(.085);
          chemLiem(H, pQ, P1.tilt * 1.5, '#060912', si === 1 && kieu === 1 ? '#ff5538' : '#38b8ff', 1.75, .36);
          for (let j = 0; j < 7; j++) giotMuc(H, pQ, [h2R(-2.8, 2.8), h2R(.8, 2.6), h2R(-2.8, 2.8)], .092, si === 1 && kieu === 1 ? '#9e1915' : '#060912', '#38b8ff', .42);
          chopDen(H, pQ, si === 1 && kieu === 1 ? '#ff6442' : '#40b8ff', 16, 180);

          await H._chay(145, (t, k) => {
            if (S.lanDien !== lan) return;
            const sc = Math.sin(Math.min(1, k * 1.12) * Math.PI * .82);
            sl.position.set(pQ[0], pQ[1] + .08 + (si === 2 ? .22 : 0), pQ[2]);
            sl.rotation.set(P1.tilt, yawSl + (k - .4) * 1.35 * dirSign, P1.tilt * .75);
            sl.scale.setScalar(Math.max(.001, (1.28 + si * .12) * sc));
            if (slash2 && si === 1) {
              // Nhịp 2 Ông Đồ chém chữ X bằng cả 2 cây bút!
              slash2.position.set(pQ[0], pQ[1] + .08, pQ[2]);
              slash2.rotation.set(-P1.tilt, yawSl - (k - .4) * 1.35, -P1.tilt * .75);
              slash2.scale.setScalar(Math.max(.001, 1.34 * sc));
            }
          });
        }
        if (S.lanDien !== lan) return;
        for (const sl of slashes) sl.scale.setScalar(.001);
        if (slash2) slash2.scale.setScalar(.001);

        // --- HỒI 3: LẠC BÚT PHÁ SÓNG — GIÁNG NÉT CHỐT BÙNG CỘT XOÁY THỦY MẶC KÉP (H.V.cot) ---
        a.dong({
          goc: bep(1.22), than: { r: [-26, 0, 0] },
          tayT: { r: [-86, -12, 34] }, but: { r: [-24, 0, 0], s: 1.72 },
          ...(kieu === 1 ? { tayP: { r: [-86, 12, -34] }, but2: { r: [-24, 0, 0], s: 1.72 } } : {})
        }, 140, 'back');
        loaSang(H, a.noi('but').toArray(), ketLieu ? ['#ff4526', '#ffe474'] : ['#38b8ff', '#ffffff'], 1.3, 210);
        await wait(145); if (S.lanDien !== lan) return;

        // Giáng nét bút sổ thẳng xuống + đáp nhẹ trên sân!
        a.dong({
          goc: bep(.82), than: { r: [38, 0, 0] },
          tayT: { r: [68, -28, 12] }, but: { r: [82, 0, 0], s: 1.78 },
          ...(kieu === 1 ? { tayP: { r: [-68, 28, -12] }, but2: { r: [-82, 0, 0], s: 1.78 } } : {})
        }, 105, 'in');
        await a.di({ x: q.nha.x - fx * 1.48, y: 0, z: q.nha.z - fz * 1.48, yaw: wd }, 115, { ease: 'in' });
        if (S.lanDien !== lan) return;

        // BÙNG NỔ THỦY MẶC! Khựng hình + Cột Xoáy Mực Tàu & Nước Kép dựng thẳng lên trời!
        S.chamLai(.18, 125);
        cam.rung(ketLieu ? .24 : .20);
        if (S.canh && S.canh.gach) S.canh.gach(q.nha.x, q.nha.z, 1.45);
        if (H.D && H.D.roi) H.D.roi(q, ketLieu ? '#ff8866' : '#7fd0ff');

        nuocVo(H, pQ, ketLieu ? 2.1 : 1.75, 1);
        vungMuc(H, qNha, 2.75, 2.8, '#050810', ketLieu ? '#ff4e32' : '#2e92e8');
        if (H.L) H.L.s('vet', qNha, 2.4, { l: 2.2, mau: '#060912', mau2: ketLieu ? '#ff5538' : '#36a8f5', cong: .15, op: .92 });
        chemLiem(H, pQ, 1.57, '#060912', ketLieu ? '#ff4526' : '#38b8ff', 2.2, .42);
        H.vong(pQ, ketLieu ? '#ff4526' : '#2498eb', 2.55, { dung: 1, ms: 420, gan: .22 });
        loaSang(H, pQ, ketLieu ? ['#ff3a24', '#ffe474'] : ['#38c0ff', '#ffffff'], ketLieu ? 1.75 : 1.45, 340);
        chopDen(H, pQ, ketLieu ? '#ff5538' : '#40b8ff', ketLieu ? 28 : 22, 420);
        tiaNo(H, pQ, ketLieu ? ['#ff4526', '#ffe474'] : ['#0a1628', '#42c4ff'], ketLieu ? 16 : 14, { v: 7.6, g: 3, to: 1.25 });
        khoiMuc(H, [q.nha.x, .45, q.nha.z], 7, { mau: '#070b14', mau2: ketLieu ? '#ff6a42' : '#2d88d8', r: 1.35, to: 1.25, op: .76, len: 1.2 });

        const tr = c.trung();
        const colMa0 = '#04070f', colMb0 = ketLieu ? '#ff4526' : '#1b72cc';
        const colMa1 = ketLieu ? '#8c1814' : '#091b38', colMb1 = ketLieu ? '#ffe474' : '#58c4ff';

        // Cột xoáy Thủy Mặc kép vút lên trời + câu đối đỏ tản rộng rồi chìm êm xuống vũng mực!
        await H._chay(560, (t, k) => {
          if (S.lanDien !== lan) return;
          const up = hiBat(Math.min(1, k * 2.8));
          const fade = k > .55 ? (k - .55) / .45 : 0;
          datCotMuc(H, 0, q.nha.x, q.nha.z, (1.15 + .35 * k) * up, (3.4 + .9 * k) * up, fade, colMa0, colMb0, .35);
          datCotMuc(H, 1, q.nha.x, q.nha.z, (.72 + .45 * k) * up, (4.0 + .8 * k) * up, fade, colMa1, colMb1, .52);
          if (k < .65 && Math.random() < .75) {
            giotMuc(H, [q.nha.x + h2R(-1.1, 1.1), h2R(.5, 3.0), q.nha.z + h2R(-1.1, 1.1)], [h2R(-2.2, 2.2), h2R(1.6, 3.8), h2R(-2.2, 2.2)], .10, '#060912', ketLieu ? '#ffe474' : '#38b8ff', .48);
          }
          scrolls.forEach(({ m, ang }, i) => {
            if (!m) return;
            const r = 1.95 + k * .95;
            m.position.set(q.nha.x + Math.sin(ang) * r, hiL(.18 + (i % 2) * .12, -.95, k * k), q.nha.z + Math.cos(ang) * r);
            m.scale.setScalar(Math.max(.001, (kieu === 1 ? 1.28 : 1.15) * (1 - k)));
          });
        });
        tatCotV(H);
        if (S.lanDien !== lan) return;

        // Mực Ông Đồ vuốt râu nhẹ thu bút trước khi về chỗ
        if (kieu === 1) a.dong({ rau: { r: [16, 0, 14] }, than: { r: [-6, 0, 0] } }, 160);
        S.toi(0, 380);
        if (H.D && H.D.roi) H.D.roi(null);
        const vc = cam.ve(460);
        a.ve(240, 'back');
        await Promise.all([a.veNha(360, .52), tr, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 5. PHẨY QUẠT NAN (K1 MỚI của Mực Một Nắng — dùng CHÍNH QUẠT NAN trên tay tayT/quat!)
    // Lướt nhẹ đầy phong thái bãi biển, vung chiếc quạt nan 2 nhịp tung 2 lưỡi gió biển xanh ngọc cong vút vào 1 địch + thu nộ về mặt trời!
    // =========================================================================
    async quatnan(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [];
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.16 }, 300);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);

        const b1 = taoLuoiGio3D(S, ms), b2 = taoLuoiGio3D(S, ms);

        // Lấy đà vung quạt nan sang phải, mặt trời sau lưng quay nhanh lóe sáng
        a.dong({
          goc: bep(.88), than: { r: [-8, -36, -8] }, dau: { r: [-6, 20, 0] },
          tayT: { r: [-28, -42, 62] }, quat: { r: [-22, -32, 34], s: 1.42 },
          nang: { r: [0, 0, -280], s: 1.38 }
        }, 160, 'io');
        await wait(155); if (S.lanDien !== lan) return;

        // Phẩy quạt nan 160° cực dứt khoát phóng 2 lưỡi gió biển cong song song lao xoáy tới địch!
        a.dong({
          goc: bep(1.12), than: { r: [14, 46, 10] },
          tayT: { r: [24, 54, -14] }, quat: { r: [32, 62, -26], s: 1.54 },
          tayP: { r: [-20, -18, -48] }, nang: { r: [0, 0, -640], s: 1.55 }
        }, 110, 'back');
        const pQuat = a.noi('quat').toArray();
        chemLiem(H, pQuat, f, '#1c9ae6', '#e6fbff', 1.25, .28);
        loaSang(H, pQuat, ['#38c4ff', '#ffe478'], .68, 180);

        await H._chay(320, (t, k) => {
          if (S.lanDien !== lan) return;
          const e1 = k * k * .35 + k * .65;
          const e2 = hiK((k - .14) / .86);
          const curve1 = .58 * Math.sin(e1 * Math.PI);
          b1.position.set(hiL(pQuat[0], pQ[0], e1) - sx * curve1, hiL(pQuat[1], pQ[1] + .10, e1) + .22 * Math.sin(e1 * Math.PI), hiL(pQuat[2], pQ[2], e1) - sz * curve1);
          b1.rotation.set(.24, f + .35 - e1 * .7, .42);
          b1.scale.setScalar(Math.max(.001, (1.05 + .22 * e1) * Math.min(1, hiBat(e1 * 3.5))));
          if (e2 > .01) {
            const curve2 = .58 * Math.sin(e2 * Math.PI);
            b2.position.set(hiL(pQuat[0], pQ[0], e2) + sx * curve2, hiL(pQuat[1], pQ[1] - .06, e2) + .16 * Math.sin(e2 * Math.PI), hiL(pQuat[2], pQ[2], e2) + sz * curve2);
            b2.rotation.set(-.22, f - .35 + e2 * .7, -.42);
            b2.scale.setScalar(Math.max(.001, (.96 + .24 * e2) * Math.min(1, hiBat(e2 * 3.5))));
          }
          if (Math.random() < .72) {
            giotMuc(H, [b1.position.x, b1.position.y, b1.position.z], [h2R(-1.2, 1.2), h2R(.4, 1.6), h2R(-1.2, 1.2)], .075, '#1ea2ee', '#e8fbff', .32);
          }
        });
        if (S.lanDien !== lan) return;
        b1.scale.setScalar(.001); b2.scale.setScalar(.001);

        nuocVo(H, pQ, 1.25, 1);
        chemLiem(H, pQ, .55, '#1e9ae6', '#e6fbff', 1.45, .32);
        chemLiem(H, pQ, -.55, '#38c8ff', '#ffe478', 1.35, .32);
        H.vong(pQ, '#38c4ff', 1.35, { dung: 1, ms: 260, gan: .22 });
        chopDen(H, pQ, '#4cd0ff', 15, 220);
        cam.rung(.10);
        const tr = c.trung();

        // Nạp nhẹ dòng nộ nắng về mặt trời sau lưng
        const napNo = hutNo(c, lan, pQ, a.noi('nang').toArray(), 300, ['#ffe268', '#42c4ff'], ms);
        a.ve(220, 'back');
        await Promise.all([napNo, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 6. LOÁ KÍNH PHƠI NẮNG (K2 MỚI của Mực Một Nắng — dùng MẶT TRỜI nang + KÍNH RÂM mat!)
    // Ngả lưng phơi nắng để mặt trời sau lưng bùng rực, vỗ tay vào cặp kính râm bắn thẳng chùm tia nắng loá mắt vào mặt địch gây Cay mắt + nạp 10 nộ!
    // =========================================================================
    async loakinh(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const face = [q.nha.x - fx * .18, q.diem.cao * .74 * (q.to || 1), q.nha.z - fz * .18];
        cam.nhich({ ve: q, k: .34, gan: 1.18 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);

        const matTroi = taoDC(S, 'dc_mattroi', ms);
        const beamCore = taoVat(S, C.gBeamCore, C.mBeamCore, ms);
        const beamOuter = taoVat(S, C.gBeamOuter, C.mBeamOuter, ms);
        const glareRing = taoVat(S, C.gGlareRing, C.mVongNang, ms);

        // --- PHA 1: NGẢ LƯNG ĐÓN NẮNG, MẶT TRỜI SAU LƯNG BÙNG TO + VỖ TAY CHỈNH KÍNH RÂM (300ms) ---
        a.dong({
          goc: bep(.88), than: { r: [-18, -10, 0] }, dau: { r: [-16, 10, 0] },
          tayP: { r: [-64, 42, -26] }, tayT: { r: [-18, -24, 46] }, quat: { r: [-12, -20, 26], s: 1.2 },
          gian: { r: [-10, 0, 0], s: 1.12 }
        }, 200, 'back');
        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k), pNang = a.noi('nang').toArray();
          a.dat({ nang: { r: [0, 0, -k * 640], s: 1 + .95 * e } });
          if (matTroi) {
            matTroi.position.set(pNang[0], pNang[1] + .12, pNang[2]);
            matTroi.rotation.set(0, f, -k * 7.5);
            matTroi.scale.setScalar(Math.max(.001, 1.55 * e));
          }
          if (Math.random() < .65) tanHat(H, pNang, ['#ffe268', '#ffffff'], 2, { r: .45, v: .6, len: 1.2 });
        });
        if (S.lanDien !== lan) return;

        // Kính râm loé sáng chói + dồn tia nắng từ mặt trời vào mắt kính!
        const pMat = a.noi('mat').toArray();
        const pEye = [pMat[0] + fx * .14, pMat[1] + .02, pMat[2] + fz * .14];
        if (H.set2) H.set2(a.noi('nang').toArray(), pEye, { ms: 200, day: .09, lech: .08, mau: ['#ffd24c', '#ffffff'] });
        loaSang(H, pEye, ['#fff8c4', '#ffb838'], 1.15, 220);
        chopDen(H, pEye, '#ffe066', 18, 260);
        await wait(70); if (S.lanDien !== lan) return;

        // --- PHA 2: BẮN CHÙM TIA NẮNG LOÁ KÍNH 3D THẲNG VÀO MẮT ĐỊCH (360ms) ---
        a.dong({
          goc: bep(1.10), than: { r: [16, 0, 0] }, dau: { r: [8, 0, 0] },
          tayP: { r: [12, -22, -52] }, tayT: { r: [12, 22, 52] }
        }, 100, 'back');

        const dLen = Math.hypot(face[0] - pEye[0], face[1] - pEye[1], face[2] - pEye[2]);
        beamCore.position.set(pEye[0], pEye[1], pEye[2]); beamCore.lookAt(face[0], face[1], face[2]);
        beamOuter.position.set(pEye[0], pEye[1], pEye[2]); beamOuter.lookAt(face[0], face[1], face[2]);
        glareRing.position.set(pEye[0] + fx * .35, pEye[1], pEye[2] + fz * .35); glareRing.lookAt(face[0], face[1], face[2]);
        if (H.set2) H.set2(pEye, face, { ms: 340, day: .12, lech: .14, mau: ['#ffe478', '#42c4ff'] });

        let daTrung = 0, tr = null;
        await H._chay(360, (t, k) => {
          if (S.lanDien !== lan) return;
          const shoot = hiK(k / .28);
          const fade = k > .62 ? 1 - (k - .62) / .38 : 1;
          const pulse = 1 + .18 * Math.sin(k * 28);
          beamCore.scale.set(Math.max(.001, pulse * fade), Math.max(.001, pulse * fade), Math.max(.001, dLen * shoot));
          beamOuter.scale.set(Math.max(.001, (1.05 + .22 * pulse) * fade), Math.max(.001, (1.05 + .22 * pulse) * fade), Math.max(.001, dLen * shoot));
          glareRing.scale.setScalar(Math.max(.001, (.8 + .85 * k) * fade));
          glareRing.rotation.z += .22;
          if (matTroi) { matTroi.rotation.z -= .24; matTroi.scale.setScalar(Math.max(.001, 1.55 * fade)); }

          if (!daTrung && k >= .32) {
            daTrung = 1;
            loaSang(H, face, ['#fff6b8', '#ffae28'], 1.45, 320);
            chopDen(H, face, '#ffd858', 22, 300);
            tiaNo(H, face, ['#ffe478', '#48c8ff'], 12, { v: 6.4, g: 2, to: 1.15 });
            H.vong(face, '#ffd24c', 1.65, { dung: 1, ms: 320, gan: .22 });
            H.vong(face, '#42c4ff', 1.18, { dung: 1, ms: 260, gan: .28 });
            if (H.L) {
              for (let i = 0; i < 6; i++) H.L.h('sao', [face[0] + h2R(-.35, .35), face[1] + h2R(-.25, .35), face[2] + h2R(-.35, .35)], [h2R(-1.2, 1.2), h2R(.5, 1.8), h2R(-1.2, 1.2)], { w: .28, l: .52, mau: '#fff8c8', mau2: '#ffb838', xoay: h2R(-6, 6) });
            }
            cam.rung(.13);
            tr = c.trung();
          }
        });
        beamCore.scale.setScalar(.001); beamOuter.scale.setScalar(.001); glareRing.scale.setScalar(.001);
        if (matTroi) matTroi.scale.setScalar(.001);
        if (S.lanDien !== lan) return;

        // Hồi dòng nắng vàng-xanh nạp thêm 10 nộ cho Mực Một Nắng
        const napNo = hutNo(c, lan, face, a.noi('nang').toArray(), 320, ['#ffe478', '#42c4ff'], ms);
        a.ve(220, 'back');
        await Promise.all([napNo, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 7. GIÓ MẶN PHƠI GIÀN (K3 MỚI của Mực Một Nắng — dùng GIÀN PHƠI gian + QUẠT NAN quat + SÓNG BIỂN SHADER H.V.song!)
    // Nhảy tiến lên lắc giàn phơi rải mưa tinh thể muối biển lấp lánh, rồi vung quạt nan 160° đẩy Cơn Sóng Biển Xanh Nắng (H.V.song) quét ướt cả 3 địch!
    // =========================================================================
    async gioman(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [];
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const castPos = { x: hiL(a.nha.x, g.x, .26), z: hiL(a.nha.z, g.z, .26), yaw: wd };
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);

        // --- PHA 1: BẬT TỚI LẮC GIÀN PHƠI TRE (gian) RẢI MUỐI BIỂN & TỤ SÓNG XANH NẮNG (300ms) ---
        a.di({ x: castPos.x, z: castPos.z, y: 0, yaw: wd }, 200, { cao: .38, ease: 'out' });
        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 5);
          a.dat({
            goc: bep(.86 + .08 * Math.abs(sw)), than: { r: [-12, -26 + sw * 14, sw * 8] },
            gian: { r: [10, sw * 22, sw * 16], s: 1.14 },
            nang: { r: [0, 0, -k * 720], s: 1 + .65 * k },
            tayT: { r: [-46, -42, 68] }, quat: { r: [-26, -30, 38], s: 1.48 }
          });
          // Tinh thể muối biển lấp lánh rụng ra từ giàn phơi!
          if (H.L && Math.random() < .85) {
            const pG = a.noi('gian').toArray();
            H.L.h('tinh', [pG[0] + fx * .55 + h2R(-.5, .5), pG[1] + h2R(.1, .7), pG[2] + fz * .55 + h2R(-.5, .5)],
              [fx * h2R(.8, 2.2) + h2R(-.9, .9), h2R(.6, 2.0), fz * h2R(.8, 2.2) + h2R(-.9, .9)],
              { w: .10, h: .16, g: 7, l: .52, mau: '#d8f8ff', mau2: '#ffffff', xoay: h2R(-10, 10) });
          }
        });
        if (S.lanDien !== lan) return;

        // --- PHA 2: PHẤT QUẠT NAN 160° ĐẨY SÓNG BIỂN XANH SÁNG (H.V.song) QUÉT ƯỚT CẢ 3 ĐỊCH (540ms) ---
        a.dong({
          goc: bep(1.16), than: { r: [22, 48, 10] },
          tayT: { r: [32, 58, -16] }, quat: { r: [36, 66, -28], s: 1.62 },
          gian: { r: [-12, 16, -8], s: 1.08 }, nang: { r: [0, 0, -1100], s: 1.75 }
        }, 120, 'back');
        loaSang(H, a.noi('quat').toArray(), ['#42d0ff', '#ffe478'], .95, 220);

        const x0 = castPos.x + fx * .55, z0 = castPos.z + fz * .55;
        let W = 1.75;
        for (const q of ds) W = Math.max(W, Math.abs((q.nha.x - g.x) * sx + (q.nha.z - g.z) * sz) + .9);
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));
        const tr = [], da = new Set();

        await H._chay(540, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * (.52 + .48 * k);
          const wx = hiL(x0, g.x + fx * .95, e), wz = hiL(z0, g.z + fz * .95, e);
          const wTo = 1.48 * Math.min(1, hiBat(k / .20)) * (k > .76 ? 1 - (k - .76) / .24 : 1);
          datSongBien(H, wx, wz, f, wTo, hiL(1.2, W, Math.min(1, k * 1.4)), Math.max(0, (k - .74) / .26));

          // Hạt tinh thể muối trắng + bọt nước xanh ngọc bay rào rạt theo đỉnh sóng!
          if (H.L && k < .84) {
            for (let j = 0; j < 2; j++) {
              const u = h2R(-1, 1);
              const px = wx + sx * u * W * .85, pz = wz + sz * u * W * .85;
              H.L.h('tinh', [px, h2R(.4, 1.35), pz], [fx * h2R(1.6, 3.2), h2R(1.2, 2.6), fz * h2R(1.6, 3.2)],
                { w: .09, h: .15, g: 8, l: .48, mau: '#e6fbff', mau2: '#fff4c8', xoay: h2R(-12, 12) });
              H.L.h('giot', [px, h2R(.3, 1.1), pz], [fx * h2R(1.4, 3.0), h2R(.8, 2.2), fz * h2R(1.4, 3.0)],
                { w: .085, h: .18, keo: 1, g: 9, l: .44, mau: '#26a8f2', mau2: '#ffffff', cong: .28 });
            }
          }

          tt.forEach((q, idx) => {
            if (da.has(q) || k < .30 + idx * .15) return;
            da.add(q);
            const pQ = q.noi('tam').toArray();
            nuocVo(H, pQ, 1.45, 1);
            vungMuc(H, pQ, 1.65, 1.9, '#1c86d4', '#ccf6ff');
            if (H.L) {
              for (let j = 0; j < 7; j++) H.L.h('tinh', pQ, [h2R(-2.4, 2.4), h2R(1.2, 3.0), h2R(-2.4, 2.4)], { w: .10, h: .16, g: 8, l: .54, mau: '#d8f6ff', mau2: '#ffffff', xoay: h2R(-10, 10) });
            }
            H.vong(pQ, '#38c4ff', 1.45, { dung: 1, ms: 280, gan: .22 });
            chopDen(H, pQ, '#52d2ff', 16, 240);
            cam.rung(.12);
            const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
            tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
          });
        });
        tatSongV(H);
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));

        a.ve(220, 'back');
        await Promise.all([a.veNha(300, .38), ...tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 8. NƯỚNG THƠM LỪNG (CHIÊU CUỐI của Mực Một Nắng — AoE cả 3 địch + giữ 20 nộ)
    // =========================================================================
    async nuongmuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD;
        const sx = Math.cos(f), sz = -Math.sin(f);
        const grill = [hiL(a.nha.x, g.x, .58), 0, hiL(a.nha.z, g.z, .58)];
        const fanPos = { x: hiL(a.nha.x, g.x, .24), z: hiL(a.nha.z, g.z, .24), yaw: wd };

        // --- HỒI 1: CẬN CẢNH "BẬT NẮNG MỘT NẮNG" (450ms) ---
        S.toi(.76, 300);
        if (H.D && H.D.roi) H.D.roi(a, '#ffe494');
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 160);
        a.dong({
          goc: bep(.86), than: { r: [-14, -18, 0] }, dau: { r: [-16, 16, 0] },
          tayT: { r: [-38, -28, 66] }, quat: { r: [-18, -24, 34], s: 1.38 },
          tayP: { r: [-28, 18, -62] }, gian: { r: [-12, 0, 0], s: 1.15 }
        }, 220, 'back');

        const matTroi = taoDC(S, 'dc_mattroi', ms);
        const vongNang = taoVat(S, C.gVongNang, C.mVongNang, ms);
        const vongNuoc = taoVat(S, C.gVongNang, C.mVongNuoc, ms);

        await H._chay(450, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k), p = a.noi('dinh').toArray();
          a.dat({ nang: { r: [0, 0, -k * 900], s: 1 + 1.05 * e } });
          if (matTroi) {
            matTroi.position.set(p[0], hiL(p[1], p[1] + 1.05, e), p[2]);
            matTroi.rotation.set(0, f, -k * 8.5);
            matTroi.scale.setScalar(Math.max(.001, 2.55 * e));
          }
          vongNang.position.set(a.nha.x, .35 + k * .9, a.nha.z);
          vongNang.rotation.set(0, k * 6, 0);
          vongNang.scale.setScalar(Math.max(.001, 1.15 + .55 * k));
          vongNuoc.position.set(a.nha.x, .16 + k * .45, a.nha.z);
          vongNuoc.rotation.set(0, -k * 7, 0);
          vongNuoc.scale.setScalar(Math.max(.001, 1.45 * e));
          if (Math.random() < .65) tanHat(H, [a.nha.x, .9, a.nha.z], ['#2498eb', '#ffd24c'], 2, { r: 1.0, v: .5, len: 2.0, cuon: 5 });
        });
        if (S.lanDien !== lan) return;
        loaSang(H, [a.nha.x, a.diem.cao + 1.0, a.nha.z], ['#ffd24c', '#ffffff'], 1.25, 280);
        chopDen(H, [a.nha.x, 2.2, a.nha.z], '#ffbe48', 22, 360);

        // --- HỒI 2: DỰNG BẾP THAN & VỈ NƯỚNG GIỮA SÂN + QUẠT BÃO KHÓI THƠM! ---
        cam.canh({ nhin: [(a.nha.x + g.x) / 2, 1.05, (a.nha.z + g.z) / 2], bo: [a, ...ds], xa: 10.6, goc: a.side ? -38 : -30, cao: 18 }, 420);
        const bepThan = taoDC(S, 'dc_bepthan', ms);
        const viNuong = taoDC(S, 'dc_vinuong', ms);
        a.di({ x: fanPos.x, z: fanPos.z, y: 0, yaw: wd }, 240, { cao: .45, ease: 'out' });

        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k);
          if (bepThan) { bepThan.position.set(grill[0], hiL(-.7, .02, e), grill[2]); bepThan.rotation.y = f; bepThan.scale.setScalar(Math.max(.001, 1.48 * e)); }
          if (viNuong) { viNuong.position.set(grill[0] + Math.sin(f) * .12, hiL(-.9, .02, e), grill[2] + Math.cos(f) * .12); viNuong.rotation.set(0, f, 0); viNuong.scale.setScalar(Math.max(.001, 1.18 * e)); }
          if (matTroi) { matTroi.position.set(hiL(a.nha.x, grill[0], k), hiL(2.7, 3.0, k), hiL(a.nha.z, grill[2], k)); matTroi.rotation.z -= .18; }
          vongNang.scale.setScalar(Math.max(.001, 1.7 * (1 - k)));
          vongNuoc.scale.setScalar(Math.max(.001, 1.45 * (1 - k)));
        });
        if (S.lanDien !== lan) return;
        if (H.luaLen) H.luaLen([grill[0], .52, grill[2]], 8, { r: .55, to: .85, len: 1.4, mau: '#ff7e22', mau2: '#ffe678' });
        vungMuc(H, grill, 1.9, 2.2, '#1a68b8', '#ffd86a');

        // --- HỒI 3: QUẠT NAN 6 NHỊP THỔI SÓNG KHÓI THƠM BIỂN-VÀNG QUÉT CẢ 3 ĐỊCH (680ms) ---
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));
        const tr = [], da = new Set();

        await H._chay(680, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 6);
          a.dat({
            goc: bep(.92 + .12 * Math.abs(sw)), than: { r: [10 + 10 * Math.abs(sw), sw * 34, sw * 10] },
            dau: { r: [-6, -sw * 18, 0] },
            tayT: { r: [10 + sw * 34, 14 + sw * 46, 36 - sw * 28] },
            quat: { r: [sw * 42, sw * 52, 18 - sw * 34], s: 1.55 },
            tayP: { r: [-20, -sw * 24, -52] }, gian: { r: [0, 0, -sw * 10] },
            nang: { r: [0, 0, -900 - k * 1400], s: 2.0 }
          });
          if (matTroi) { matTroi.rotation.set(0, f, -k * 14); matTroi.scale.setScalar(2.55 + .22 * Math.sin(k * 18)); }
          if (viNuong) { viNuong.position.y = .02 + Math.abs(Math.sin(k * 24)) * .05; viNuong.rotation.z = Math.sin(k * 24) * .04; }

          const curX = hiL(grill[0], g.x, k), curZ = hiL(grill[2], g.z, k);
          vongNuoc.position.set(curX, .85 + Math.sin(k * 12) * .15, curZ);
          vongNuoc.rotation.set(.32, f, k * 8);
          vongNuoc.scale.setScalar(Math.max(.001, (1.1 + 1.8 * k) * (1 - k * .35)));
          vongNang.position.set(curX, 1.15, curZ);
          vongNang.rotation.set(-.28, f, -k * 9);
          vongNang.scale.setScalar(Math.max(.001, (.85 + 1.65 * k) * (1 - k * .35)));

          if (Math.random() < .88 && H.L) {
            const tgt = ds[(Math.random() * ds.length) | 0], pT = tgt.noi('tam').toArray();
            H.L.h('khoi', [grill[0] + h2R(-.5, .5), .85 + h2R(0, .4), grill[2] + h2R(-.5, .5)],
              [(pT[0] - grill[0]) * 1.9 + h2R(-.7, .7), h2R(.7, 1.8), (pT[2] - grill[2]) * 1.9 + h2R(-.7, .7)],
              { w: h2R(.45, .75), lon: [.55, 1.5], l: .65, mau: Math.random() < .45 ? '#38b2f0' : '#ffcf70', mau2: '#fff8e2', cong: .22, op: .68 });
            H.L.h('giot', [grill[0], .95, grill[2]],
              [(pT[0] - grill[0]) * 2.2 + h2R(-1, 1), h2R(1.2, 2.8), (pT[2] - grill[2]) * 2.2 + h2R(-1, 1)],
              { w: .1, h: .22, keo: 1, g: 8, l: .45, mau: Math.random() < .6 ? '#2498eb' : '#ff9826', mau2: '#fff8d6', cong: .35 });
          }

          tt.forEach((q, idx) => {
            if (da.has(q) || k < .34 + idx * .19) return;
            da.add(q);
            const pQ = q.noi('tam').toArray();
            nuocVo(H, pQ, 1.48, 1);
            khoiMuc(H, [pQ[0], pQ[1] + .2, pQ[2]], 6, { mau: '#e8a846', mau2: '#fff6da', r: .85, to: 1.1, op: .72, len: 1.2, l: 1.0 });
            tiaNo(H, pQ, ['#ffd24c', '#42c4ff'], 9, { v: 6.2, g: 3, to: 1.1 });
            H.vong(pQ, '#42c4ff', 1.65, { dung: 1, ms: 320, gan: .22 });
            chopDen(H, pQ, '#ffd068', 18, 280);
            cam.rung(.13);
            const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
            tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
          });
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));

        S.chamLai(.28, 95);
        const giuNo = hutNo(c, lan, [grill[0], 1.1, grill[2]], [a.nha.x, a.diem.cao * .85, a.nha.z], 360, ['#ffd24c', '#48c6ff'], ms);
        const donDaoCu = H._chay(240, (t, k) => {
          if (S.lanDien !== lan) return;
          const sc = Math.max(.001, 1 - k);
          if (bepThan) bepThan.scale.setScalar(1.48 * sc);
          if (viNuong) viNuong.scale.setScalar(1.18 * sc);
          if (matTroi) matTroi.scale.setScalar(2.55 * sc);
          vongNang.scale.setScalar(.001);
          vongNuoc.scale.setScalar(.001);
        });

        S.toi(0, 380);
        if (H.D && H.D.roi) H.D.roi(null);
        const vc = cam.ve(480);
        a.ve(240, 'back');
        await Promise.all([a.veNha(340, .48), ...tr, giuNo, donDaoCu, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
