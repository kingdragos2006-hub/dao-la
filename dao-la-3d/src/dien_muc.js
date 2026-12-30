// ===== Mực Nghiên, Mực Ông Đồ, Mực Một Nắng: 5 kỹ năng × 3 hình thái (vật thể 3D khối thật, không tấm 2D, liền mạch 100%) =====
// - chammuc  (K1 - chấm ngòi bút mực 3D vào mặt địch + hút nộ): ngòi bút lông 3D nhúng mực rồi dí thẳng vào trán/mặt địch để lại giọt mực 3D bóng rồi kéo sợi nộ về
// - xinchu   (K2 - mở cuộn giấy 3D khối thật vẽ nét ngoằn ngoèo 3D rồi ném xoay 3D vào mặt địch + hút 20 nộ): không dùng mặt phẳng 2D!
// - vaymuc   (K3 - nghiên mực đá 3D hất cả chậu nước mực đen-xanh vô mặt 3 địch gây Cay mắt): tuyệt đối không hẩy bút, hất mực từ nghiên 3D!
// - muabut   (Chiêu cuối Mực Nghiên & Ông Đồ - "Họa Long Điểm Tình"): MỘT cây Đại Bút 3D duy nhất bay liên tục không đứt đoạn, lượn vòng xoắn vẽ sống con Rồng Mực 3D quấn quanh địch, rồi hạ bút điểm mắt kích Rồng Mực siết nổ + đóng khối ấn đá 3D!
// - nuongmuc (Chiêu cuối Mực Một Nắng - AoE + giữ 20 nộ): phồng mặt trời, dựng bếp than & vỉ nướng 3D, quạt sóng khói thơm biển-vàng rồi hút 20 nộ về mặt trời.
(() => {
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tam = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / Math.max(1, ds.length));
  const gan = (y, w) => y + (((w - y) % 360) + 540) % 360 - 180;
  // 0 = Mực Nghiên, 1 = Mực Ông Đồ (có but2), 2 = Mực Một Nắng (có gian)
  const dangMuc = a => a.co('but2') ? 1 : a.co('gian') ? 2 : 0;

  // ---- Bộ nhớ đệm hình khối 3D & vật liệu (tạo 1 lần duy nhất, an toàn tuyệt đối khi spam chiêu) ----
  let CACHE = null;
  const layCache = () => {
    if (CACHE) return CACHE;
    const M_DC = matDat({ vai: .75, luc: .48 });

    // -- 1. Bút lông 3D (đầu ngòi mực nằm ĐÚNG tại gốc toạ độ (0,0,0), cán vươn lên +Y) --
    const gButTip = new THREE.ConeGeometry(.105, .30, 12); gButTip.rotateX(Math.PI); gButTip.translate(0, .15, 0);
    const gButBelly = new THREE.SphereGeometry(.108, 12, 10); gButBelly.scale(1, 1.18, 1); gButBelly.translate(0, .33, 0);
    const gButCollar = new THREE.CylinderGeometry(.082, .098, .14, 12); gButCollar.translate(0, .48, 0);
    const gButShaft = new THREE.CylinderGeometry(.052, .078, 1.02, 12); gButShaft.translate(0, 1.06, 0);
    const gButCap = new THREE.SphereGeometry(.062, 10, 8); gButCap.translate(0, 1.58, 0);
    const gButRing = new THREE.TorusGeometry(.078, .016, 7, 14); gButRing.rotateX(Math.PI / 2); gButRing.translate(0, .56, 0);

    // -- 2. Vết mực 3D bóng nổi trên mặt địch (Chấm Mực) --
    const gBlob = new THREE.SphereGeometry(.20, 12, 10); gBlob.scale(1.15, 1.15, .52);
    const gBead = new THREE.SphereGeometry(.058, 8, 6);

    // -- 3. Cuộn giấy 3D khối thật + nét mực ngoằn ngoèo đắp nổi 3D (Xin Chữ - KHÔNG dùng PlaneGeometry!) --
    const gScrollSlab = new THREE.BoxGeometry(1.06, 1.18, .085);
    const gScrollEdgeH = new THREE.BoxGeometry(1.10, .06, .105);
    const gScrollEdgeV = new THREE.BoxGeometry(.06, 1.20, .105);
    const gScrollRoll = new THREE.CylinderGeometry(.115, .115, 1.16, 14); gScrollRoll.rotateZ(Math.PI / 2);
    const gScrollCore = new THREE.CylinderGeometry(.056, .056, 1.44, 10); gScrollCore.rotateZ(Math.PI / 2);
    const gScrollKnob = new THREE.SphereGeometry(.082, 10, 8);
    const gSealCube = new THREE.BoxGeometry(.18, .18, .055);
    const mkTube = (pts, r = .038, seg = 20) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, 7, false);
    // 3 bộ nét ngoằn ngoèo 3D đắp nổi hai mặt cuộn giấy (mỗi hình thái 1 kiểu dáng riêng)
    const gNgoan3D = [
      // Mực Nghiên (0): 2 dòng mực thảo ngoằn ngoèo nghịch ngợm + vệt gạch ngang
      [
        mkTube([[-.24, .42, 0], [.02, .30, .01], [-.28, .12, 0], [.06, -.04, .01], [-.22, -.24, 0], [.04, -.40, .01]], .042, 22),
        mkTube([[.22, .38, 0], [.38, .22, .01], [.16, .02, 0], [.36, -.16, .01], [.18, -.34, 0]], .036, 18),
        mkTube([[-.34, -.46, 0], [-.06, -.40, .01], [.22, -.48, 0], [.38, -.42, 0]], .032, 14),
      ],
      // Mực Ông Đồ (1): 3 cột nét thảo ngoằn ngoèo rồng bay phượng múa vàng rực trên giấy điều đỏ
      [
        mkTube([[.28, .44, 0], [.40, .28, .01], [.20, .10, 0], [.38, -.08, .01], [.22, -.28, 0], [.34, -.42, 0]], .038, 20),
        mkTube([[-.04, .46, 0], [.10, .28, .01], [-.12, .08, 0], [.10, -.12, .01], [-.10, -.32, 0], [.04, -.46, 0]], .044, 22),
        mkTube([[-.32, .40, 0], [-.20, .22, .01], [-.38, .02, 0], [-.22, -.18, .01], [-.36, -.36, 0]], .036, 18),
      ],
      // Mực Một Nắng (2): 3 dòng sóng ngoằn ngoèo lượn gió biển + thanh tre nổi
      [
        mkTube([[-.38, .32, 0], [-.18, .44, .01], [.02, .26, 0], [.22, .42, .01], [.38, .30, 0]], .040, 18),
        mkTube([[-.40, .02, 0], [-.18, .16, .01], [.02, -.06, 0], [.22, .14, .01], [.40, -.02, 0]], .044, 18),
        mkTube([[-.36, -.28, 0], [-.14, -.16, .01], [.06, -.34, 0], [.26, -.20, .01], [.38, -.28, 0]], .038, 18),
      ],
    ];

    // -- 4. Nghiên mực đá 3D khối thật (lòng sâu rỗng thấy rõ bể mực sóng sánh, viền hở 4 cạnh, không đậy kín!) --
    const gNghienBase = new THREE.BoxGeometry(.96, .16, 1.18); gNghienBase.translate(0, .08, 0);
    const gNghienWallLR = new THREE.BoxGeometry(.12, .22, 1.18);
    const gNghienWallFB = new THREE.BoxGeometry(.96, .22, .14);
    const gNghienTrimLR = new THREE.BoxGeometry(.14, .05, 1.22);
    const gNghienTrimFB = new THREE.BoxGeometry(1.00, .05, .16);
    const gNghienPool = new THREE.BoxGeometry(.74, .12, .92); gNghienPool.translate(0, .20, .02);
    const gNghienWave = new THREE.SphereGeometry(.38, 14, 10); gNghienWave.scale(.98, .34, 1.16); gNghienWave.translate(0, .24, .06);
    // Dải sóng nước mực 3D uốn vòng cung hất vọt ra từ lòng nghiên sang mặt 3 địch!
    const gInkSplash = [
      mkTube([[0, .25, .1], [0, .82, .95], [0, 1.05, 1.95], [0, .65, 2.95], [0, .15, 3.65]], .11, 20),
      mkTube([[0, .25, .1], [-.25, .75, .9], [-.55, .95, 1.85], [-.82, .58, 2.8], [-1.05, .12, 3.45]], .095, 18),
      mkTube([[0, .25, .1], [.25, .75, .9], [.55, .95, 1.85], [.82, .58, 2.8], [1.05, .12, 3.45]], .095, 18),
      mkTube([[0, .28, .1], [-.45, .62, .85], [-1.05, .82, 1.75], [-1.58, .50, 2.65], [-1.95, .14, 3.25]], .082, 18),
      mkTube([[0, .28, .1], [.45, .62, .85], [1.05, .82, 1.75], [1.58, .50, 2.65], [1.95, .14, 3.25]], .082, 18),
    ];

    // -- 5. Rồng Mực 3D liền mạch (24 đốt gối khít + đầu rồng có mõm, bờm, sừng, râu rồng) & Ấn đá 3D --
    const gRongSeg = new THREE.SphereGeometry(.175, 12, 10); gRongSeg.scale(.92, .84, 2.15);
    const gRongFin = new THREE.ConeGeometry(.085, .30, 6); gRongFin.rotateX(-.38); gRongFin.translate(0, .20, -.04);
    const gRongHead = new THREE.SphereGeometry(.30, 12, 10); gRongHead.scale(.96, .82, 1.25);
    const gRongSnout = new THREE.BoxGeometry(.34, .22, .42); gRongSnout.translate(0, -.03, .30);
    const gRongJaw = new THREE.BoxGeometry(.28, .12, .34); gRongJaw.rotateX(.26); gRongJaw.translate(0, -.16, .24);
    const gRongHorn = new THREE.ConeGeometry(.065, .48, 7); gRongHorn.translate(0, .24, 0);
    const gRongEye = new THREE.SphereGeometry(.072, 8, 6);
    const gRongWhisker = mkTube([[0, 0, 0], [.18, -.06, .16], [.36, .08, .08], [.52, -.05, -.08]], .026, 12);
    // Khối ấn đá đỏ-vàng 3D khối thật đóng xuống mặt sân (không dùng Plane 2D)
    const gAnBase = new THREE.BoxGeometry(1.75, .24, 1.75); gAnBase.translate(0, .12, 0);
    const gAnRim = new THREE.BoxGeometry(1.88, .09, 1.88); gAnRim.translate(0, .045, 0);
    const gAnKnob = new THREE.CylinderGeometry(.32, .46, .34, 12); gAnKnob.translate(0, .38, 0);
    const gAnTop = new THREE.SphereGeometry(.26, 10, 8); gAnTop.translate(0, .58, 0);
    const gAnRing = new THREE.TorusGeometry(1.38, .085, 8, 28); gAnRing.rotateX(Math.PI / 2);

    // -- 6. Vòng nắng / nước & cầu nộ (dùng chung cho hút nộ & Nướng Thơm Lừng) --
    const gVongNang = new THREE.TorusGeometry(1.05, .07, 8, 26); gVongNang.rotateX(Math.PI / 2);
    const gOrb = new THREE.SphereGeometry(.14, 10, 8);

    // ---- Vật liệu 3D đất nặn + mực bóng + phát sáng hệ Nước ----
    const mShaft = [
      new THREE.MeshStandardMaterial({ color: '#c88c42', roughness: .52, metalness: .08 }),
      new THREE.MeshStandardMaterial({ color: '#9e1c18', roughness: .38, metalness: .18 }),
      new THREE.MeshStandardMaterial({ color: '#e2ae54', roughness: .48, metalness: .12 }),
    ];
    const mCollar = new THREE.MeshStandardMaterial({ color: '#f4e4bc', roughness: .42, metalness: .12 });
    const mGold = new THREE.MeshStandardMaterial({ color: '#f5c23c', emissive: '#94620a', emissiveIntensity: .35, roughness: .32, metalness: .42 });
    const mInkTip = [
      new THREE.MeshStandardMaterial({ color: '#0b1628', emissive: '#1e88e5', emissiveIntensity: .62, roughness: .18, metalness: .12 }),
      new THREE.MeshStandardMaterial({ color: '#8a1414', emissive: '#ff492e', emissiveIntensity: .65, roughness: .22, metalness: .10 }),
      new THREE.MeshStandardMaterial({ color: '#144c80', emissive: '#38c8ff', emissiveIntensity: .72, roughness: .18, metalness: .14 }),
    ];
    const mScrollBody = [
      new THREE.MeshStandardMaterial({ color: '#dcf2ff', emissive: '#1b64a8', emissiveIntensity: .16, roughness: .62 }),
      new THREE.MeshStandardMaterial({ color: '#b81d18', emissive: '#6e0c0a', emissiveIntensity: .22, roughness: .52 }),
      new THREE.MeshStandardMaterial({ color: '#f7dc96', emissive: '#9e6a14', emissiveIntensity: .18, roughness: .58 }),
    ];
    const mScrollFrame = [
      new THREE.MeshStandardMaterial({ color: '#1c6dc4', roughness: .42, metalness: .16 }),
      mGold,
      new THREE.MeshStandardMaterial({ color: '#c4802a', roughness: .48, metalness: .15 }),
    ];
    const mScrollWood = [
      new THREE.MeshStandardMaterial({ color: '#18365c', roughness: .46 }),
      new THREE.MeshStandardMaterial({ color: '#5c1412', roughness: .42 }),
      new THREE.MeshStandardMaterial({ color: '#7a4a1e', roughness: .52 }),
    ];
    const mNgoanMat = [
      new THREE.MeshStandardMaterial({ color: '#0c182c', emissive: '#2292f0', emissiveIntensity: .48, roughness: .22 }),
      new THREE.MeshStandardMaterial({ color: '#ffe066', emissive: '#ffaa1c', emissiveIntensity: .55, roughness: .26, metalness: .3 }),
      new THREE.MeshStandardMaterial({ color: '#125496', emissive: '#38b8ff', emissiveIntensity: .52, roughness: .24 }),
    ];
    const mRedSeal = new THREE.MeshStandardMaterial({ color: '#d4221a', emissive: '#8f120c', emissiveIntensity: .38, roughness: .38 });
    const mStone = [
      new THREE.MeshStandardMaterial({ color: '#323c4c', roughness: .78, metalness: .08 }),
      new THREE.MeshStandardMaterial({ color: '#242b38', roughness: .65, metalness: .18 }),
      new THREE.MeshStandardMaterial({ color: '#5a6674', roughness: .82, metalness: .05 }),
    ];
    const mInkLiquid = [
      new THREE.MeshStandardMaterial({ color: '#091529', emissive: '#1e88e5', emissiveIntensity: .68, roughness: .12, metalness: .18 }),
      new THREE.MeshStandardMaterial({ color: '#0b1830', emissive: '#28a0f8', emissiveIntensity: .78, roughness: .10, metalness: .22 }),
      new THREE.MeshStandardMaterial({ color: '#103e6e', emissive: '#42ccff', emissiveIntensity: .74, roughness: .12, metalness: .18 }),
    ];
    const mRongBody = [
      new THREE.MeshStandardMaterial({ color: '#0c1e3c', emissive: '#2498eb', emissiveIntensity: .85, roughness: .16 }),
      new THREE.MeshStandardMaterial({ color: '#152442', emissive: '#32b8ff', emissiveIntensity: .92, roughness: .14 }),
      new THREE.MeshStandardMaterial({ color: '#9c1a16', emissive: '#ff4e2e', emissiveIntensity: .88, roughness: .18 }),
    ];
    const mEyeGlow = new THREE.MeshBasicMaterial({ color: '#fff4a8', toneMapped: false });
    const mAnRing = new THREE.MeshBasicMaterial({ color: '#38c0ff', transparent: true, opacity: .88, depthWrite: false, toneMapped: false });
    const mAnRingRed = new THREE.MeshBasicMaterial({ color: '#ff4b30', transparent: true, opacity: .9, depthWrite: false, toneMapped: false });
    const mVongNang = new THREE.MeshBasicMaterial({ color: '#ffb838', transparent: true, opacity: .82, depthWrite: false, toneMapped: false });
    const mVongNuoc = new THREE.MeshBasicMaterial({ color: '#42c4ff', transparent: true, opacity: .85, depthWrite: false, toneMapped: false });
    const mOrb = new THREE.MeshBasicMaterial({ color: '#ffe478', transparent: true, opacity: .95, toneMapped: false });
    const mOrbBlue = new THREE.MeshBasicMaterial({ color: '#48c8ff', transparent: true, opacity: .95, toneMapped: false });

    return CACHE = {
      M_DC,
      gButTip, gButBelly, gButCollar, gButShaft, gButCap, gButRing,
      gBlob, gBead,
      gScrollSlab, gScrollEdgeH, gScrollEdgeV, gScrollRoll, gScrollCore, gScrollKnob, gSealCube, gNgoan3D,
      gNghienBase, gNghienWallLR, gNghienWallFB, gNghienTrimLR, gNghienTrimFB, gNghienPool, gNghienWave, gInkSplash,
      gRongSeg, gRongFin, gRongHead, gRongSnout, gRongJaw, gRongHorn, gRongEye, gRongWhisker, gAnBase, gAnRim, gAnKnob, gAnTop, gAnRing,
      gVongNang, gOrb,
      mShaft, mCollar, mGold, mInkTip, mScrollBody, mScrollFrame, mScrollWood, mNgoanMat, mRedSeal,
      mStone, mInkLiquid, mRongBody, mEyeGlow, mAnRing, mAnRingRed, mVongNang, mVongNuoc, mOrb, mOrbBlue,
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

  // 1. Dựng cây Bút Lông 3D thật (gốc toạ độ (0,0,0) ở ngay đầu ngòi mực!)
  const taoBut3D = (S, kieu, ds, tipIdx = null) => {
    const C = layCache(), g = new THREE.Group();
    const ti = tipIdx != null ? tipIdx : kieu;
    const tip = new THREE.Mesh(C.gButTip, C.mInkTip[ti]);
    const belly = new THREE.Mesh(C.gButBelly, C.mInkTip[ti]);
    const collar = new THREE.Mesh(C.gButCollar, kieu === 1 ? C.mGold : C.mCollar);
    const shaft = new THREE.Mesh(C.gButShaft, C.mShaft[kieu]);
    const cap = new THREE.Mesh(C.gButCap, C.mGold);
    const ring = new THREE.Mesh(C.gButRing, C.mGold);
    for (const m of [tip, belly, collar, shaft, cap, ring]) { m.castShadow = true; g.add(m); }
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // 2. Dựng Vết Chấm Mực 3D bóng đắp nổi lên trán/mặt địch
  const taoVetCham3D = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const main = new THREE.Mesh(C.gBlob, C.mInkTip[kieu]); g.add(main);
    for (let i = 0; i < 6; i++) {
      const ang = i * 1.047 + .25, r = .25 + (i % 2) * .07;
      const b = new THREE.Mesh(C.gBead, i % 2 ? C.mInkLiquid[kieu] : C.mInkTip[kieu]);
      b.position.set(Math.cos(ang) * r, Math.sin(ang) * r, .03);
      b.scale.setScalar(.8 + (i % 3) * .25);
      g.add(b);
    }
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // 3. Dựng Cuộn Giấy Thư Pháp 3D KHỐI THẬT (dày dặn, cuộn mở động được, nét ngoằn ngoèo 3D nổi 2 mặt!)
  const taoCuon3D = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    // Phần thân giấy dày + viền khuôn + nét ngoằn ngoèo 3D nổi + dấu triện 3D (gắn chung vào nhóm body để cuộn mở mượt!)
    const body = new THREE.Group();
    const slab = new THREE.Mesh(C.gScrollSlab, C.mScrollBody[kieu]); slab.castShadow = true; body.add(slab);
    const eTop = new THREE.Mesh(C.gScrollEdgeH, C.mScrollFrame[kieu]); eTop.position.y = .58;
    const eBot = new THREE.Mesh(C.gScrollEdgeH, C.mScrollFrame[kieu]); eBot.position.y = -.58;
    const eL = new THREE.Mesh(C.gScrollEdgeV, C.mScrollFrame[kieu]); eL.position.x = -.52;
    const eR = new THREE.Mesh(C.gScrollEdgeV, C.mScrollFrame[kieu]); eR.position.x = .52;
    body.add(eTop, eBot, eL, eR);

    // Các dòng nét mực ngoằn ngoèo 3D nổi cả mặt trước lẫn mặt sau
    const strokes = [];
    C.gNgoan3D[kieu].forEach((geo, idx) => {
      const mat = (kieu === 2 && idx === 2) ? C.mGold : C.mNgoanMat[kieu];
      const fMesh = new THREE.Mesh(geo, mat); fMesh.position.z = .052;
      const bMesh = new THREE.Mesh(geo, mat); bMesh.position.z = -.052;
      body.add(fMesh, bMesh);
      strokes.push([fMesh, bMesh]);
    });
    // Khối dấu triện đỏ 3D góc dưới phải
    const sealF = new THREE.Mesh(C.gSealCube, C.mRedSeal); sealF.position.set(.34, -.38, .052);
    const sealB = new THREE.Mesh(C.gSealCube, C.mRedSeal); sealB.position.set(-.34, -.38, -.052);
    body.add(sealF, sealB);

    // Hai trục cuộn giấy 3D dày có chốt đầu gỗ/vàng ở hai đầu trên dưới
    const mkRoller = () => {
      const rG = new THREE.Group();
      const roll = new THREE.Mesh(C.gScrollRoll, C.mScrollBody[kieu]); roll.castShadow = true;
      const core = new THREE.Mesh(C.gScrollCore, C.mScrollWood[kieu]);
      const kL = new THREE.Mesh(C.gScrollKnob, kieu === 1 ? C.mGold : C.mScrollFrame[kieu]); kL.position.x = -.73;
      const kR = new THREE.Mesh(C.gScrollKnob, kieu === 1 ? C.mGold : C.mScrollFrame[kieu]); kR.position.x = .73;
      rG.add(roll, core, kL, kR);
      return rG;
    };
    const rTop = mkRoller(), rBot = mkRoller();
    g.add(body, rTop, rBot);
    g.userData = {
      body, rTop, rBot, strokes,
      // mo: 0 (cuộn tròn khép kín) -> 1 (trải phẳng khối 3D đầy đủ); ve: 0..1 hiện lần lượt từng dòng nét 3D!
      setOpen(mo, ve = 1) {
        const m = Math.max(.06, Math.min(1, mo));
        body.scale.set(1, m, 1);
        rTop.position.y = .06 + .59 * m; rTop.rotation.x = (1 - m) * 4.5;
        rBot.position.y = -(.06 + .59 * m); rBot.rotation.x = -(1 - m) * 4.5;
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

  // 4. Dựng Nghiên Mực Đá 3D khối thật lòng rỗng + mặt mực nước sóng sánh (cho Vẩy Mực)
  const taoNghien3D = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const base = new THREE.Mesh(C.gNghienBase, C.mStone[kieu]); base.castShadow = base.receiveShadow = true;
    const wL = new THREE.Mesh(C.gNghienWallLR, C.mStone[kieu]); wL.position.set(-.42, .25, 0);
    const wR = new THREE.Mesh(C.gNghienWallLR, C.mStone[kieu]); wR.position.set(.42, .25, 0);
    const wB = new THREE.Mesh(C.gNghienWallFB, C.mStone[kieu]); wB.position.set(0, .27, -.52);
    const wF = new THREE.Mesh(C.gNghienWallFB, C.mStone[kieu]); wF.position.set(0, .22, .52);
    const pool = new THREE.Mesh(C.gNghienPool, C.mInkLiquid[kieu]);
    const wave = new THREE.Mesh(C.gNghienWave, C.mInkLiquid[kieu]);
    g.add(base, wL, wR, wB, wF, pool, wave);
    if (kieu === 1) {
      // Mực Ông Đồ: viền nẹp vàng 4 cạnh rỗng lòng (để lộ rõ bể mực đen-xanh sóng sánh bên trong!)
      const tL = new THREE.Mesh(C.gNghienTrimLR, C.mGold); tL.position.set(-.43, .37, 0);
      const tR = new THREE.Mesh(C.gNghienTrimLR, C.mGold); tR.position.set(.43, .37, 0);
      const tB = new THREE.Mesh(C.gNghienTrimFB, C.mGold); tB.position.set(0, .38, -.53);
      const tF = new THREE.Mesh(C.gNghienTrimFB, C.mGold); tF.position.set(0, .34, .53);
      g.add(tL, tR, tB, tF);
    }
    g.userData = { pool, wave };
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // 5. Dựng Đầu Rồng Mực 3D (mõm, hàm, bờm, cặp sừng vàng, râu rồng uốn lượn) & Khối Ấn Đá Triện 3D
  const taoDauRong3D = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const bm = C.mRongBody[kieu === 1 ? 2 : 0];
    const skull = new THREE.Mesh(C.gRongHead, bm);
    const snout = new THREE.Mesh(C.gRongSnout, bm);
    const jaw = new THREE.Mesh(C.gRongJaw, C.mRongBody[1]);
    const hL = new THREE.Mesh(C.gRongHorn, C.mGold); hL.position.set(-.18, .18, -.16); hL.rotation.set(-.62, 0, .42);
    const hR = new THREE.Mesh(C.gRongHorn, C.mGold); hR.position.set(.18, .18, -.16); hR.rotation.set(-.62, 0, -.42);
    const crest = new THREE.Mesh(C.gRongFin, C.mGold); crest.position.set(0, .14, -.12); crest.scale.setScalar(1.35);
    const eL = new THREE.Mesh(C.gRongEye, C.mEyeGlow); eL.position.set(-.17, .08, .22);
    const eR = new THREE.Mesh(C.gRongEye, C.mEyeGlow); eR.position.set(.17, .08, .22);
    const wR = new THREE.Mesh(C.gRongWhisker, C.mGold); wR.position.set(.16, -.02, .36);
    const wL = new THREE.Mesh(C.gRongWhisker, C.mGold); wL.position.set(-.16, -.02, .36); wL.scale.x = -1;
    g.add(skull, snout, jaw, hL, hR, crest, eL, eR, wL, wR);
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };
  const taoAnDa3D = (S, ketLieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const base = new THREE.Mesh(C.gAnBase, C.mRedSeal); base.castShadow = true;
    const rim = new THREE.Mesh(C.gAnRim, C.mGold);
    const knob = new THREE.Mesh(C.gAnKnob, C.mRedSeal);
    const top = new THREE.Mesh(C.gAnTop, C.mGold);
    const ring = new THREE.Mesh(C.gAnRing, ketLieu ? C.mAnRingRed : C.mAnRing); ring.position.y = .08;
    g.add(base, rim, knob, top, ring);
    g.scale.setScalar(.001);
    return them(S, g, ds);
  };

  // ---- Tiện ích hiệu ứng tương thích cả Hieu2 lẫn Hieu thường ----
  const nuocVo = (H, p, k = 1.2, lon = 1) => { if (H.nuocVo) H.nuocVo(p, k, lon); else H.no(p, 'nuoc', { n: Math.round(14 * k), luc: 2.6 * k, len: 2.8 }); };
  const vungMuc = (H, p, r = 1.5, l = 1.6, mau = '#0d1e38', mau2 = '#3cbdff') => {
    if (H.L) H.L.s('vung', [p[0], 0, p[2]], r, { l, mau, mau2, cong: .12, lon: [.45, 1.05], vao: .06, giu: .7, op: .92 });
    else H.vong([p[0], 0, p[2]], mau2, r, { ms: 380 });
  };
  const giotMuc = (H, p, v, w = .1, mau = '#102442', mau2 = '#42c4ff', l = .48) => {
    if (H.L) H.L.h('giot', p, v, { w, h: w * 2, keo: 1, g: 10, l, mau, mau2, cong: .28 });
    else H._h('giot', p[0], p[1], p[2], v[0], v[1], v[2], w * 2.2, mau2, { keo: 1, l });
  };
  const khoiMuc = (H, p, n = 5, o = {}) => { if (H.khoi2) H.khoi2(p, n, o); else H.khoi(p, n); };
  const chopDen = (H, p, mau, luc = 16, ms = 300) => { if (H.D) H.D.chop(p, mau, luc, ms); };
  const loaSang = (H, p, mau, to = 1, ms = 240) => { if (H.loa) H.loa(p, mau, to, ms); };
  const tanHat = (H, p, mau, n = 10, o = {}) => { if (H.tan) H.tan(p, mau, n, o); };
  const tiaNo = (H, p, mau, n = 8, o = {}) => { if (H.tia) H.tia(p, mau, n, o); };

  // Luồng hút nộ bay xoắn từ mục tiêu về Mực
  const hutNo = (c, lan, tu, den, ms = 360, mau = ['#38c0ff', '#ffe268'], ds) => {
    const { H, S } = c, C = layCache();
    if (H.set2) H.set2(tu, den, { ms: ms * .9, day: .11, lech: .18, mau });
    const o1 = taoVat(S, C.gOrb, C.mOrb, ds);
    const o2 = taoVat(S, C.gOrb, C.mOrbBlue, ds);
    return H._chay(ms, (t, k) => {
      if (S.lanDien !== lan) return;
      const e = k * k * (3 - 2 * k), ang = k * 9.5, r = .42 * Math.sin(k * Math.PI);
      const bx = hiL(tu[0], den[0], e), by = hiL(tu[1], den[1], e) + .35 * Math.sin(k * Math.PI), bz = hiL(tu[2], den[2], e);
      o1.position.set(bx + Math.cos(ang) * r, by + Math.sin(ang) * r * .6, bz + Math.sin(ang) * r);
      o2.position.set(bx - Math.cos(ang) * r, by - Math.sin(ang) * r * .6, bz - Math.sin(ang) * r);
      const sc = Math.max(.001, (1.15 - .4 * k) * Math.sin(Math.min(1, k * 4) * Math.PI * .5));
      o1.scale.setScalar(sc); o2.scale.setScalar(sc * .85);
      if (Math.random() < .65) tanHat(H, [bx, by, bz], mau, 1, { r: .2, v: .4, len: .6 });
    }).then(() => {
      if (S.lanDien === lan) {
        o1.scale.setScalar(.001); o2.scale.setScalar(.001);
        loaSang(H, den, mau, .72, 200);
      }
    });
  };

  // Trả thú & sân về trạng thái nghỉ sạch sẽ
  const ve = async (c, lan) => {
    const { a, S, cam } = c;
    a.nghiK = 1;
    if (S.lanDien !== lan) return;
    if (S.toi_ > .01) S.toi(0, 320);
    a.ng[0] = a.ng[1] = 0; if (a.song) a.ng[2] = 0;
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .18);
  };

  // Đặt hướng cây bút 3D sao cho đầu ngòi (0,0,0) chạm đúng điểm `tip` và cán bút chĩa về hướng `dirBack` (chuẩn hoá)
  const U_Y = new THREE.Vector3(0, 1, 0), U_D = new THREE.Vector3();
  const datBut = (but, tip, backDir, sc = 1) => {
    but.position.set(tip[0], tip[1], tip[2]);
    U_D.set(backDir[0], backDir[1], backDir[2]);
    if (U_D.lengthSq() < 1e-4) U_D.set(0, 1, 0); else U_D.normalize();
    but.quaternion.setFromUnitVectors(U_Y, U_D);
    but.scale.setScalar(Math.max(.001, sc));
  };

  DIEN.muc = {
    // =========================================================================
    // 1. CHẤM MỰC (Đánh 1 mục tiêu + Cướp 8 nộ)
    // Ngòi bút mực 3D thật chọc/dí thẳng vào giữa mặt địch, để lại vết chấm mực 3D nổi bóng rồi kéo dải nộ về!
    //  - Mực Nghiên (0): Thụt xuống nghiên nhúng ngập ngòi bút 3D -> bật vọt sát mặt địch dí thẳng ngòi mực đẫm nước chấm "bụp" lên trán địch!
    //  - Mực Ông Đồ (1): Lướt êm sát sân với 2 ngòi bút 3D (mực xanh + son đỏ) chấm liên hoàn trái-phải vào mặt địch!
    //  - Mực Một Nắng (2): Lướt xéo chớp kính râm, dùng quạt nan bật ngòi bút mực muối 3D cắm xoay lên giữa trán địch rồi giật nộ về!
    // =========================================================================
    async chammuc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a);
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const b = a.truoc(q, 1.32);
        // Tâm mặt/trán địch (hơi nhích về phía con đánh để đầu ngòi chạm đúng mặt, không bị chìm vào trong đầu!)
        const face = [q.nha.x - fx * .32, q.diem.cao * .74 * (q.to || 1), q.nha.z - fz * .32];
        cam.nhich({ ve: q, k: .36, gan: 1.18 }, 300);

        const but1 = taoBut3D(S, kieu, ms);
        const but2 = kieu === 1 ? taoBut3D(S, 1, ms, 0) : null; // Ông Đồ có cặp song bút (son đỏ + mực xanh)!
        const vetCham = taoVetCham3D(S, kieu, ms);

        // --- PHA 1: NHÚNG MỰC & LAO TỚI SÁT MẶT ĐỊCH ---
        if (kieu === 0) {
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);
          a.dong({ goc: bep(.82), than: { p: [0, -.22, 0], r: [10, 0, 0] }, tayT: { r: [24, -14, 38] }, tayP: { r: [0, 0, -36] } }, 150, 'io');
          // Nhúng thẳng đầu ngòi bút 3D xuống lòng nghiên mực!
          await H._chay(165, (t, k) => {
            if (S.lanDien !== lan) return;
            const dip = Math.sin(k * Math.PI);
            const tx = a.nha.x + fx * .35, ty = .38 - dip * .24, tz = a.nha.z + fz * .35;
            datBut(but1, [tx, ty, tz], [-fx * .2, 1, -fz * .2], 1.15 * Math.min(1, hiBat(k * 2.5)));
            if (k > .35 && Math.random() < .65) giotMuc(H, [tx, .36, tz], [h2R(-1.4, 1.4), h2R(1.6, 2.8), h2R(-1.4, 1.4)], .075);
          });
          if (S.lanDien !== lan) return;
          vungMuc(H, a.noi('chan').toArray(), 1.1, .9);
          // Bật vọt lên khỏi nghiên lao thẳng tới trước mặt địch, cầm ngòi bút 3D chĩa sẵn ra trước!
          a.dong({ goc: bep(1.16), than: { p: [0, .12, 0], r: [-12, 0, 0] }, tayT: { r: [-46, -16, 48] }, tayP: { r: [18, 0, -40] } }, 150, 'back');
          await H._chay(250, (t, k) => {
            if (S.lanDien !== lan) return;
            const e = hiMem(k);
            a.g.position.set(hiL(a.nha.x, b.x, e), Math.sin(k * Math.PI) * .68, hiL(a.nha.z, b.z, e));
            a.yaw = wd;
            const p = a.noi('tam');
            datBut(but1, [p.x + fx * .62, p.y + .26, p.z + fz * .62], [-fx, .42, -fz], 1.2);
          });
        } else if (kieu === 1) {
          // Mực Ông Đồ vuốt râu, song bút 3D song song 2 bên lướt êm tới sát mặt địch
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);
          a.dong({
            goc: bep(.92), than: { r: [-8, -14, 0] }, rau: { r: [14, 0, 12] },
            tayT: { r: [-36, -24, 48] }, tayP: { r: [-36, 24, -48] },
            lienT: { r: [24, -14, 16] }, lienP: { r: [24, 14, -16] }
          }, 150, 'io');
          await wait(140); if (S.lanDien !== lan) return;
          a.dong({ goc: bep(1.06), than: { r: [14, 16, 0] }, lienT: { r: [38, -10, 20] }, lienP: { r: [38, 10, -20] } }, 150);
          await H._chay(240, (t, k) => {
            if (S.lanDien !== lan) return;
            const e = hiMem(k);
            a.g.position.set(hiL(a.nha.x, b.x, e), Math.sin(k * Math.PI) * .18, hiL(a.nha.z, b.z, e));
            a.yaw = wd;
            const p = a.noi('tam');
            datBut(but1, [p.x + fx * .55 - sx * .42, p.y + .30, p.z + fz * .55 - sz * .42], [-fx, .35, -fz], 1.12 * Math.min(1, hiBat(k * 3)));
            datBut(but2, [p.x + fx * .55 + sx * .42, p.y + .30, p.z + fz * .55 + sz * .42], [-fx, .35, -fz], 1.12 * Math.min(1, hiBat(k * 3)));
          });
        } else {
          // Mực Một Nắng chớp kính râm lướt xéo vòng cung, vung quạt nan phóng kèm ngòi bút mực muối 3D!
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);
          a.dong({ goc: bep(.88), than: { r: [-10, -32, -8] }, tayT: { r: [-26, -36, 62] }, quat: { r: [-20, -28, 32], s: 1.25 }, nang: { r: [0, 0, -220], s: 1.4 } }, 140);
          loaSang(H, a.noi('dinh').toArray(), ['#ffe268', '#ffffff'], .62, 180);
          await wait(140); if (S.lanDien !== lan) return;
          const mx = (a.nha.x + b.x) / 2 - sx * .72, mz = (a.nha.z + b.z) / 2 - sz * .72;
          await H._chay(240, (t, k) => {
            if (S.lanDien !== lan) return;
            const u = 1 - k;
            a.g.position.set(u * u * a.nha.x + 2 * u * k * mx + k * k * b.x, Math.sin(k * Math.PI) * .30, u * u * a.nha.z + 2 * u * k * mz + k * k * b.z);
            a.yaw = wd + Math.sin(k * Math.PI) * 24;
            const p = a.noi('tam');
            datBut(but1, [p.x + fx * .58, p.y + .28, p.z + fz * .58], [-fx, .25, -fz], 1.15 * Math.min(1, hiBat(k * 3)));
          });
        }
        if (S.lanDien !== lan) return;

        // --- PHA 2: DÍ THẲNG NGÒI MỰC 3D VÀO MẶT ĐỊCH ("BỤP" + DỪNG NHỊP DÍNH MỰC!) ---
        const startTip = [but1.position.x, but1.position.y, but1.position.z];
        a.dong({
          goc: { s: [1.1, .86, 1.1] },
          than: { p: [0, .04, .16], r: [24, kieu === 2 ? 32 : -14, 0] },
          tayT: { r: [42, 34, 14] }, tayP: { r: kieu === 1 ? [42, -34, -14] : [-20, 0, -52] },
          ...(kieu === 2 ? { quat: { r: [28, 52, -22], s: 1.38 } } : {})
        }, 90, 'in');

        // Ngòi bút lao thẳng tới dí sát mặt địch (95ms) rồi nhấn dính trên mặt (85ms) để người xem thấy rõ ngòi mực!
        await H._chay(180, (t, k) => {
          if (S.lanDien !== lan) return;
          const p = Math.min(1, k / .52), e = p * p;
          const tx = hiL(startTip[0], face[0], e), ty = hiL(startTip[1], face[1], e), tz = hiL(startTip[2], face[2], e);
          // khi đã chạm mặt (k > .52): đầu ngòi hơi bẹp và rung nhẹ khi chấm mực vào trán!
          const press = k > .52 ? Math.sin((k - .52) / .48 * Math.PI) : 0;
          datBut(but1, [tx + fx * press * .08, ty, tz + fz * press * .08], [-fx, .18 + press * .15, -fz], 1.25);
          if (but1 && press > 0) but1.scale.set(1.25 * (1 + press * .18), 1.25 * (1 - press * .14), 1.25 * (1 + press * .18));
          if (but2) {
            const p2 = hiK((k - .15) / .45);
            datBut(but2, [hiL(b.x + sx * .45, face[0] + sx * .14, p2), hiL(face[1] + .16, face[1] - .06, p2), hiL(b.z + sz * .45, face[2] + sz * .14, p2)], [-fx, .3, -fz], 1.15);
          }
        });
        if (S.lanDien !== lan) return;

        // Đúng khoảnh khắc chấm ngòi: vết mực 3D bóng nổi đọng ngay trên mặt địch + bùng giọt mực nước!
        vetCham.position.set(face[0], face[1], face[2]);
        vetCham.rotation.set(0, f + Math.PI, 0);
        nuocVo(H, face, 1.18, 1);
        for (let i = 0; i < 8; i++) giotMuc(H, face, [h2R(-2.2, 2.2), h2R(1.0, 2.8), h2R(-2.2, 2.2)], .09, kieu === 1 ? '#b81d18' : '#0c1c36', kieu === 2 ? '#ffe268' : '#42c4ff', .46);
        H.vong(face, kieu === 1 ? '#ff4e32' : '#2498eb', 1.05, { dung: 1, ms: 250, gan: .2 });
        chopDen(H, face, kieu === 1 ? '#ff7048' : '#4ecaff', 14, 240);
        cam.rung(.1);
        const tr = c.trung();

        // Rút ngòi bút về mượt mà + vết mực 3D đọng trên mặt rồi tan + kéo dải nộ về nghiên!
        const rutBut = H._chay(280, (t, k) => {
          if (S.lanDien !== lan) return;
          const sc = Math.max(.001, 1.25 * (1 - k));
          datBut(but1, [face[0] - fx * k * .75, face[1] + k * .25, face[2] - fz * k * .75], [-fx, .35 + k * .4, -fz], sc);
          if (but2) datBut(but2, [face[0] - fx * k * .7 + sx * .2, face[1] + k * .2, face[2] - fz * k * .7 + sz * .2], [-fx, .4, -fz], sc * .92);
          const vs = k < .38 ? hiBat(k / .38) * 1.15 : 1.15 * (1 - (k - .38) / .62);
          vetCham.scale.setScalar(Math.max(.001, vs));
        });
        const siphon = hutNo(c, lan, face, [a.nha.x, a.diem.cao * .55, a.nha.z], 360,
          kieu === 1 ? ['#ff5538', '#ffe474'] : kieu === 2 ? ['#34c4ff', '#ffe268'] : ['#2498eb', '#ffe474'], ms);
        a.ve(220, 'back');
        await Promise.all([a.veNha(300, kieu === 1 ? .22 : .5), rutBut, siphon, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 2. XIN CHỮ (Tầm xa: Mở CUỘN GIẤY 3D KHỐI THẬT + viết nét mực ngoằn ngoèo 3D nổi -> ném xoay 3D đập thẳng vào mặt địch, hút 20 nộ!)
    //  - 100% vật thể 3D khối dày (trục gỗ tròn có chốt đầu, thân giấy dày có viền nổi, dòng nét ngoằn ngoèo TubeGeometry 3D nổi 2 mặt, dấu triện lập phương 3D)
    //  - Mực Nghiên (0): Cuộn giấy xanh-ngà mở bung trong lúc Mực quơ bút vẽ nét ngoằn ngoèo 3D -> ném xoay lộn 3D vào mặt địch!
    //  - Mực Ông Đồ (1): Mở cuộn giấy điều đỏ trục vàng 3D vẽ 3 cột nét thảo vàng 3D -> đẩy chưởng phóng bay xoay nghiêng uy nghi!
    //  - Mực Một Nắng (2): Mở cuộn giấy tre vàng 3D vẽ 3 dòng sóng ngoằn ngoèo -> vung quạt nan 160° thổi bay xoắn ốc 3D!
    // =========================================================================
    async xinchu(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a);
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        const front = [a.nha.x + fx * 1.18, a.diem.cao * .72, a.nha.z + fz * 1.18];
        cam.nhich({ ve: q, k: .3, gan: 1.14 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 130);

        // Cuộn giấy 3D khối thật + 1 cây bút 3D nhỏ vẽ nét ngoằn ngoèo trực tiếp lên mặt cuộn giấy!
        const cuon = taoCuon3D(S, kieu, ms);
        const butVe = kieu !== 2 ? taoBut3D(S, kieu, ms) : null;

        // --- PHA 1: MỞ CUỘN GIẤY 3D TỪ ỐNG TRÒN -> VẼ LẦN LƯỢT CÁC DÒNG NGOẰN NGOÈO 3D (380ms) ---
        await H._chay(380, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 3.5), sw2 = Math.cos(k * Math.PI * 2.5);
          if (kieu === 0) {
            a.dat({
              goc: bep(1 + .09 * Math.abs(sw)), than: { r: [-6, sw * 20, sw2 * 8] },
              tayT: { r: [-44 + sw * 28, sw2 * 26, 48] }, but: { r: [sw * 34, sw2 * 24, 14], s: 1.28 },
              tayP: { r: [-14, 0, -40 - sw * 16] }
            });
          } else if (kieu === 1) {
            a.dat({
              goc: bep(.96 + .05 * Math.sin(k * Math.PI)), than: { r: [-6, sw * 22, 0] }, rau: { r: [10, 0, -sw * 14] },
              tayT: { r: [-42 + sw * 24, -22 + sw2 * 18, 54] }, but: { r: [sw * 28, 0, -20], s: 1.25 },
              tayP: { r: [-42 - sw * 24, 22 - sw2 * 18, -54] }, but2: { r: [-sw * 28, 0, 20], s: 1.25 },
              lienT: { r: [18, -26, 22 + sw * 10] }, lienP: { r: [18, 26, -22 - sw * 10] }
            });
          } else {
            a.dat({
              goc: bep(.92 + .1 * k), than: { r: [-10, -28 + k * 14, -8] },
              tayT: { r: [-34, -40 + sw * 20, 66] }, quat: { r: [-18, -26 + sw * 24, 28], s: 1.32 },
              tayP: { r: [-24, 18, -46] }, nang: { r: [0, 0, -k * 520], s: 1 + .6 * k }
            });
          }
          // Cuộn giấy 3D hiện ra, từ từ mở bung hai trục tròn trên-dưới và nổi dần 3 dòng ngoằn ngoèo 3D!
          const pop = Math.min(1, hiBat(k * 2.2));
          const openK = hiMem(hiK(k / .55));
          const drawK = hiK((k - .18) / .75);
          cuon.userData.setOpen(openK, drawK);
          cuon.position.set(front[0], front[1] + Math.sin(k * Math.PI) * .14, front[2]);
          // Quay nghiêng 3/4 về máy quay để thấy rõ cả độ dày 3D trục cuộn lẫn các dòng nét ngoằn ngoèo 3D!
          cuon.rotation.set(.12 * Math.sin(k * 6), f - .88 + Math.sin(k * Math.PI) * .25, .06 * sw);
          cuon.scale.setScalar(Math.max(.001, 1.05 * pop));

          // Bút lông 3D viết ngoằn ngoèo trực tiếp trên bề mặt cuộn giấy 3D rồi thu lại gọn trước khi phóng!
          if (butVe) {
            const bFade = k > .78 ? Math.max(.001, 1 - (k - .78) / .22) : Math.min(1, k * 4);
            const wx = front[0] + sx * sw * .28 - fx * .14, wy = front[1] + (.34 - k * .65), wz = front[2] + sz * sw * .28 - fz * .14;
            datBut(butVe, [wx, wy, wz], [-fx * .6 + sx * .35, .75, -fz * .6 + sz * .35], .92 * bFade);
          }
          if (Math.random() < .55) giotMuc(H, front, [h2R(-1.4, 1.4), h2R(.6, 1.8), h2R(-1.4, 1.4)], .075, kieu === 1 ? '#b81d18' : '#102442', kieu === 2 ? '#ffe268' : '#42c4ff', .36);
        });
        if (S.lanDien !== lan) return;
        if (butVe) butVe.scale.setScalar(.001);
        cuon.userData.setOpen(1, 1);

        // --- PHA 2: NÉM CUỘN GIẤY 3D XOAY TRONG KHÔNG GIAN 3 CHIỀU ĐẬP THẲNG VÀO MẶT ĐỊCH (340ms) ---
        if (kieu === 0) {
          a.dong({ goc: bep(1.14), than: { r: [24, 0, 0] }, tayT: { r: [38, 34, 12] }, tayP: { r: [38, -34, -12] } }, 100, 'back');
        } else if (kieu === 1) {
          a.dong({ goc: bep(1.12), than: { r: [18, 0, 0] }, tayT: { r: [34, 42, 18] }, tayP: { r: [34, -42, -18] }, lienT: { r: [-20, 26, -24] }, lienP: { r: [-20, -26, 24] } }, 100, 'back');
        } else {
          a.dong({ goc: bep(1.12), than: { r: [16, 48, 10] }, tayT: { r: [24, 58, -16] }, quat: { r: [24, 68, -28], s: 1.4 }, nang: { r: [0, 0, -780], s: 1.7 } }, 100, 'back');
          H.vong(front, '#42c4ff', 1.25, { dung: 1, ms: 240, gan: .2 });
        }

        await H._chay(340, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * k * .42 + k * .58;
          const arc = kieu === 0 ? .68 : kieu === 2 ? .38 : .26;
          const px = hiL(front[0], pQ[0], e), py = hiL(front[1], pQ[1] + .16, e) + 4 * arc * k * (1 - k), pz = hiL(front[2], pQ[2], e);
          if (kieu === 0) {
            // Mực Nghiên ném cuộn giấy 3D xoay lộn vòng 3 chiều (thấy rõ 2 mặt + 2 trục cuộn gỗ 3D!)
            cuon.position.set(px, py, pz);
            cuon.rotation.set(k * 6.28 * 1.2, f - .7 + k * 6.28 * 1.5, k * 2.4);
          } else if (kieu === 1) {
            // Ông Đồ phóng cuộn giấy điều 3D xoay trục dọc lấp lánh nét vàng 3D lao thẳng vào mặt địch!
            cuon.position.set(px, py, pz);
            cuon.rotation.set(.18 * Math.sin(k * Math.PI), f - .85 + k * 6.28, -.16 * Math.sin(k * Math.PI));
          } else {
            // Một Nắng quạt cuộn giấy tre 3D bay xoắn ốc nghiêng lượn trên luồng gió biển!
            const sp = .36 * Math.sin(k * Math.PI);
            cuon.position.set(px + sx * Math.cos(k * 10) * sp, py + Math.sin(k * 10) * sp * .55, pz + sz * Math.cos(k * 10) * sp);
            cuon.rotation.set(.45 * Math.sin(k * 8), f - .6 + k * 9.4, .35);
          }
          cuon.scale.setScalar(1.05 + .25 * k);
          if (Math.random() < .75) {
            giotMuc(H, [px, py, pz], [h2R(-1.4, 1.4), h2R(.4, 1.8), h2R(-1.4, 1.4)], .09, kieu === 1 ? '#b81d18' : '#1d8ef0', kieu === 2 ? '#ffe268' : '#d8f6ff', .38);
            if (kieu === 2) tanHat(H, [px, py, pz], ['#ffd452', '#42c4ff'], 2, { r: .35, v: .8, len: 1.0 });
          }
        });
        if (S.lanDien !== lan) return;

        // --- PHA 3: CUỘN GIẤY 3D ĐẬP THẲNG MẶT ĐỊCH -> NỔ MỰC NƯỚC + CUỘN LẠI & HÚT 20 NỘ! ---
        nuocVo(H, pQ, 1.45, 1);
        H.vong(pQ, kieu === 1 ? '#ff4d36' : kieu === 2 ? '#ffd24c' : '#248ae0', 1.65, { dung: 1, ms: 320, gan: .25 });
        H.vet(pQ, [a.s, -.3, 0], kieu === 1 ? '#ffe474' : '#42c4ff', { to: 1.32 });
        loaSang(H, pQ, kieu === 1 ? ['#ff5538', '#ffe474'] : ['#2498eb', '#ffffff'], 1.02, 260);
        chopDen(H, pQ, kieu === 1 ? '#ff7048' : '#58d0ff', 18, 300);
        cam.rung(.12);
        const tr = c.trung();

        // Cuộn giấy 3D nảy bật lên xoay cuộn tròn lại rồi biến mất tự nhiên khi hút 20 nộ về!
        const bounceOut = H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          cuon.position.set(pQ[0] - fx * k * .45, pQ[1] + .18 + Math.sin(k * Math.PI) * .65, pQ[2] - fz * k * .45);
          cuon.rotation.x += .22; cuon.rotation.y += .28;
          cuon.userData.setOpen(Math.max(.08, 1 - k * 1.15), 1 - k);
          cuon.scale.setScalar(Math.max(.001, 1.28 * (1 - k * k)));
        });
        const siphon = hutNo(c, lan, pQ, pA, 380,
          kieu === 1 ? ['#ff5538', '#ffe474'] : kieu === 2 ? ['#ffd24c', '#42c4ff'] : ['#2498eb', '#ffe474'], ms);
        await Promise.all([bounceOut, siphon, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 3. VẨY MỰC (AoE cả 3 địch + gây Cay mắt)
    // NGHIÊN MỰC ĐÁ 3D HẤT CẢ CHẬU NƯỚC MỰC ĐEN-XANH VÔ MẶT CẢ 3 ĐỊCH (tuyệt đối không hẩy bút!)
    //  - Mực Nghiên (0): Nhảy tiến tới giữa sân, nghiêng hẳn Nghiên Mực 3D đầy ắp nước mực ra sau lấy đà rồi HẤT MẠNH cả làn sóng mực đen-xanh vô thẳng mặt 3 địch!
    //  - Mực Ông Đồ (1): Hai tay bưng ĐẠI NGHIÊN ĐÁ VIỀN VÀNG 3D giơ cao rồi đổ hất quét ngang từ trái sang phải tưới mực ướt sũng mặt cả 3 địch!
    //  - Mực Một Nắng (2): Đặt nghiên mực muối biển 3D nghiêng về đội địch, vung quạt nan ĐẬP MẠNH xuống lòng nghiên bắn sóng mực pha muối cay xè thẳng vào mặt 3 địch!
    // =========================================================================
    async vaymuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const sx = Math.cos(f), sz = -Math.sin(f);
        const castPos = { x: hiL(a.nha.x, g.x, .32), z: hiL(a.nha.z, g.z, .32), yaw: wd };
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);

        // Nghiên mực đá 3D khối thật + 5 dải sóng mực 3D uốn cong hất vọt ra từ lòng nghiên!
        const nghien = taoNghien3D(S, kieu, ms);
        const splashes = C.gInkSplash.map((geo, i) => taoVat(S, geo, i % 2 === 0 ? C.mInkLiquid[kieu] : C.mRongBody[0], ms));

        // --- PHA 1: BƯNG NGHIÊN MỰC ĐÁ 3D & NGẢ RA SAU LẤY ĐÀ HẤT (320ms) ---
        a.di({ x: castPos.x, z: castPos.z, y: 0, yaw: wd }, 220, { cao: .32, ease: 'out' });
        if (kieu === 0) {
          a.dong({ goc: bep(.84), than: { r: [-26, 0, 0] }, tayT: { r: [-48, 12, 34] }, tayP: { r: [-48, -12, -34] } }, 240, 'io');
        } else if (kieu === 1) {
          // Ông Đồ hai tay nâng đại nghiên đá viền vàng lên cao quá đầu!
          a.dong({ goc: bep(.86), than: { r: [-24, 0, 0] }, dau: { r: [-12, 0, 0] }, tayT: { r: [-76, 16, 26] }, tayP: { r: [-76, -16, -26] }, lienT: { r: [24, -18, 22] }, lienP: { r: [24, 18, -22] } }, 240, 'io');
        } else {
          // Một Nắng đặt nghiên mực biển ngay trước mặt, giơ cao quạt nan chuẩn bị đập hất sóng mực!
          a.dong({ goc: bep(.84), than: { r: [-16, -34, 0] }, tayT: { r: [-72, -26, 68] }, quat: { r: [-30, -24, 38], s: 1.4 }, nang: { r: [0, 0, -260], s: 1.45 } }, 240, 'io');
        }

        const nScale = kieu === 1 ? 1.16 : 1.02;
        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k);
          const p = a.g.position;
          const nx = p.x + fx * 1.02, nz = p.z + fz * 1.02;
          const ny = kieu === 1 ? hiL(.15, 1.05, e) : kieu === 2 ? .04 : hiL(.05, .36, e);
          nghien.position.set(nx, ny, nz);
          // Nghiêng nghiên ra sau lấy đà để mực dâng cao sát mép!
          nghien.rotation.set(kieu === 2 ? .14 * e : -.40 * e, f, 0);
          nghien.scale.setScalar(Math.max(.001, nScale * e));
          // Mặt mực bên trong nghiên dâng phồng sóng sánh!
          nghien.userData.wave.scale.set(.98, .34 + .52 * k, 1.16);
          if (Math.random() < .5) giotMuc(H, [nx, ny + .38, nz], [h2R(-1.2, 1.2), h2R(1.4, 2.5), h2R(-1.2, 1.2)], .08, '#0b1830', '#3cbdff', .38);
        });
        if (S.lanDien !== lan) return;

        // --- PHA 2: HẤT MẠNH NGHIÊN MỰC ĐỔ CẢ LÀN SÓNG MỰC ĐEN-XANH VÀO MẶT CẢ 3 ĐỊCH (460ms) ---
        if (kieu === 0) {
          a.dong({ goc: bep(1.16), than: { r: [38, 0, 0] }, tayT: { r: [46, 22, 18] }, tayP: { r: [46, -22, -18] } }, 130, 'back');
        } else if (kieu === 1) {
          a.dong({ goc: bep(1.12), than: { r: [32, 0, 0] }, tayT: { r: [42, 24, 16] }, tayP: { r: [42, -24, -16] }, lienT: { r: [-20, 22, -22] }, lienP: { r: [-20, -22, 22] } }, 130, 'back');
        } else {
          // Một Nắng đập mạnh quạt nan thẳng xuống lòng nghiên mực bắn vọt nước mực pha muối!
          a.dong({ goc: bep(1.14), than: { r: [28, 42, 8] }, tayT: { r: [44, 48, -14] }, quat: { r: [38, 56, -28], s: 1.52 }, nang: { r: [0, 0, -680], s: 1.65 } }, 120, 'in');
        }

        const nx0 = nghien.position.x, ny0 = nghien.position.y, nz0 = nghien.position.z;
        const dist = Math.hypot(g.x - nx0, g.z - nz0);
        const zStretch = Math.max(.85, dist / 3.45);
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));
        const tr = [], da = new Set();

        await H._chay(460, (t, k) => {
          if (S.lanDien !== lan) return;
          // Nghiên mực hất mạnh ngả vừa đủ (+46°) để vẫn thấy rõ lòng nghiên đen-xanh đang rót sóng mực ra ngoài!
          const fling = hiMem(hiK(k / .32));
          const sweepYaw = kieu === 1 ? (k - .5) * .65 : 0;
          nghien.rotation.set(hiL(kieu === 2 ? .14 : -.40, kieu === 2 ? .32 : .78, fling), f + sweepYaw, kieu === 1 ? Math.sin(k * Math.PI) * .22 : 0);
          nghien.position.set(nx0 + fx * fling * .32, ny0 + Math.sin(fling * Math.PI) * .22, nz0 + fz * fling * .32);
          // Nước mực trong nghiên cạn dần khi đã hất vọt ra ngoài
          nghien.userData.wave.scale.set(.98, Math.max(.06, .86 * (1 - fling)), 1.16);
          nghien.userData.pool.scale.set(1, Math.max(.18, 1 - fling * .75), 1);

          // 5 dải sóng mực 3D khối đặc vút ra từ miệng nghiên vòm thẳng vào mặt cả 3 địch!
          const wEnv = Math.sin(Math.min(1, hiK((k - .08) / .78)) * Math.PI);
          const prog = hiK((k - .06) / .52);
          splashes.forEach((sm, i) => {
            sm.position.set(nghien.position.x + fx * .28, nghien.position.y + .15, nghien.position.z + fz * .28);
            sm.rotation.set(0, f + sweepYaw * .55, 0);
            sm.scale.set(Math.max(.001, (1.05 + .25 * prog) * wEnv), Math.max(.001, (1.0 + .2 * prog) * wEnv), Math.max(.001, zStretch * (.22 + .88 * prog) * wEnv));
          });

          // Mưa giọt mực đen-xanh bắn tung toé suốt đường bay từ nghiên tới mặt địch!
          if (k > .08 && k < .78) {
            for (let j = 0; j < 2; j++) {
              const tgt = ds[(Math.random() * ds.length) | 0], pT = tgt.noi('tam').toArray();
              giotMuc(H, [nghien.position.x + fx * .4, nghien.position.y + .55, nghien.position.z + fz * .4],
                [(pT[0] - nghien.position.x) * 2.1 + h2R(-.8, .8), h2R(1.6, 3.2), (pT[2] - nghien.position.z) * 2.1 + h2R(-.8, .8)],
                .115, '#091529', kieu === 2 ? '#fff4d4' : '#3cbdff', .48);
            }
          }

          // Nước mực tạt thẳng vào mặt từng địch (gây sát thương + đám mây mực đen-xanh làm Cay mắt!)
          tt.forEach((q, idx) => {
            if (da.has(q) || k < .34 + idx * .14) return;
            da.add(q);
            const pQ = q.noi('tam').toArray();
            const faceQ = [pQ[0], q.diem.cao * .72 * (q.to || 1), pQ[2]];
            nuocVo(H, faceQ, 1.38, 1);
            vungMuc(H, pQ, 1.5, 1.9, '#091529', '#2ea8f8');
            khoiMuc(H, faceQ, 6, {
              mau: '#0a1426', mau2: kieu === 2 ? '#dcf6ff' : '#2a8ee0', r: .72, to: .98, op: .82, len: .62, l: 1.05
            });
            if (kieu === 2 && H.L) {
              for (let j = 0; j < 6; j++) H.L.h('tinh', faceQ, [h2R(-2.2, 2.2), h2R(1.2, 2.8), h2R(-2.2, 2.2)], { w: .09, h: .14, g: 8, l: .52, mau: '#d8f6ff', mau2: '#ffffff', xoay: h2R(-10, 10) });
            }
            chopDen(H, faceQ, '#32a8f5', 14, 240);
            cam.rung(.11);
            const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
            tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
          });
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
        for (const sm of splashes) sm.scale.setScalar(.001);

        // Thu nghiên mực gọn gàng êm ái khi Mực nhảy về chỗ
        const thuNghien = H._chay(220, (t, k) => {
          if (S.lanDien !== lan) return;
          nghien.scale.setScalar(Math.max(.001, nScale * (1 - k)));
          nghien.position.y = Math.max(-.3, nghien.position.y - k * .25);
        });
        a.ve(220, 'back');
        await Promise.all([a.veNha(300, .38), thuNghien, ...tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 4. MÚA BÚT (CHIÊU CUỐI của Mực Nghiên & Mực Ông Đồ — "HỌA LONG ĐIỂM TÌNH"!)
    // Kịch bản liền mạch 100%, MỘT CÂY ĐẠI BÚT 3D DUY NHẤT bay mượt xuyên suốt 3 hồi (KHÔNG BAO GIỜ biến mất hay dịch chuyển giật cục!):
    //  - Hồi 1 (Khai Bút Nhúng Mực): Vòng xoáy mực nước nổi dưới chân -> ĐÚNG 1 cây Đại Bút 3D trồi êm từ nghiên mực lên tay Mực (Mực Nghiên leo bám vào thân bút; Ông Đồ múa song bút điều khiển Đại Bút bay lơ lửng phía trước).
    //  - Hồi 2 (Họa Long Quấn Địch): Chính cây Đại Bút 3D đó bay lượn 1 vòng xoắn ốc 360° liên tục từ dưới chân leo lên đỉnh đầu địch — ĐẦU NGÒI BÚT ĐI TỚI ĐÂU, 18 ĐỐT THÂN RỒNG MỰC 3D PHÁT SÁNG HIỆN RA NGAY TẠI ĐẦU NGÒI TỚI ĐÓ, kết thúc bằng ĐẦU RỒNG MỰC 3D sừng sững trên đỉnh!
    //  - Hồi 3 (Điểm Nhãn Hạ Bút): Chính cây Đại Bút đó dựng thẳng trên đỉnh đầu địch, dừng 1 nhịp loé sáng rồi GIÁNG THẲNG XUỐNG ĐIỂM MẮT RỒNG -> cả thân Rồng Mực 3D vừa vẽ siết mạnh nổ tung thành cột sóng mực nước + Đóng Khối Ấn Đá Đỏ-Vàng 3D thật xuống sân (chớp đỏ-vàng kết liễu khi địch < 50% máu), rồi cây bút mới tan êm thành giọt nước mực!
    // =========================================================================
    async muabut(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      const ketLieu = q && q.u && q.u.max > 0 && (q.u.hp / q.u.max) < .52;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD, fx = Math.sin(f), fz = Math.cos(f);
        const pQ = q.noi('tam').toArray(), qNha = [q.nha.x, 0, q.nha.z];

        // ---- MỘT CÂY ĐẠI BÚT 3D DUY NHẤT XUYÊN SUỐT TỪ ĐẦU ĐẾN CUỐI CHIÊU ----
        const daiBut = taoBut3D(S, kieu, ms, kieu === 1 ? 1 : 0);
        const vongTu = taoVat(S, C.gVongNang, C.mVongNuoc, ms);

        // --- HỒI 1: KHAI BÚT NHÚNG MỰC (480ms — Cận cảnh Mực triệu hồi & cầm lấy cây Đại Bút 3D) ---
        S.toi(.80, 300);
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .22 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 160);
        vungMuc(H, a.noi('chan').toArray(), 2.0, 2.2, '#0c1c36', '#42c4ff');

        if (kieu === 0) {
          a.dong({ goc: bep(.78), than: { p: [0, -.20, 0] }, tayT: { r: [-64, 0, 56] }, tayP: { r: [-64, 0, -56] } }, 220);
        } else {
          a.dong({
            goc: bep(.88), than: { r: [-12, 0, 0] }, dau: { r: [-8, 0, 0] }, rau: { r: [-14, 0, 0] },
            tayT: { r: [-58, -22, 54] }, but: { r: [-20, 0, -24], s: 1.35 },
            tayP: { r: [-58, 22, -54] }, but2: { r: [-20, 0, 24], s: 1.35 },
            lienT: { r: [22, -26, 28], s: 1.2 }, lienP: { r: [22, 26, -28], s: 1.2 }
          }, 220, 'back');
        }

        // Vị trí đầu ngòi của cây Đại Bút ở cuối Hồi 1 (sẽ nối liền mạch sang Hồi 2!)
        const tipHoi1 = [a.nha.x + fx * .88, .92, a.nha.z + fz * .88];
        await H._chay(460, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k);
          const tx = hiL(a.nha.x + fx * .35, tipHoi1[0], hiMem(k));
          const ty = hiL(.08, tipHoi1[1], e);
          const tz = hiL(a.nha.z + fz * .35, tipHoi1[2], hiMem(k));
          // Đầu ngòi nhúng từ mặt nước mực vươn lên rồi nghiêng chĩa về phía địch!
          const tilt = hiMem(hiK((k - .35) / .65));
          datBut(daiBut, [tx, ty, tz], [-fx * (.2 + .7 * tilt), 1 - .35 * tilt, -fz * (.2 + .7 * tilt)], 1.65 * Math.min(1, hiBat(k * 2.2)));
          vongTu.position.set(a.nha.x, .16 + k * .65, a.nha.z);
          vongTu.rotation.set(0, k * 8, 0);
          vongTu.scale.setScalar(Math.max(.001, 1.35 * (1 - k * .4)));
          if (Math.random() < .7) tanHat(H, [tx, ty, tz], kieu === 1 ? ['#2498eb', '#ff5538'] : ['#2498eb', '#d8f6ff'], 2, { r: .8, v: .4, len: 1.8, cuon: 5 });
        });
        if (S.lanDien !== lan) return;
        vongTu.scale.setScalar(.001);
        chopDen(H, tipHoi1, '#48c6ff', 18, 280);

        // --- HỒI 2: HỌA LONG QUẤN ĐỊCH — ĐẦU NGÒI BÚT VẼ SỐNG 18 ĐỐT RỒNG MỰC 3D QUANH ĐỊCH (980ms, 100% LIỀN MẠCH!) ---
        cam.canh({ nhin: [q.nha.x, 1.25, q.nha.z], bo: [a, q], xa: 8.6, goc: a.side ? -34 : -24, cao: 17 }, 420);

        // Hàm quỹ đạo xoắn ốc quanh mục tiêu q (u = 0..1: quấn 1.5 vòng từ chân leo lên đỉnh đầu địch!)
        const ang0 = Math.atan2(a.nha.z - q.nha.z, a.nha.x - q.nha.x);
        const diemXoan = u => {
          const ang = ang0 + u * Math.PI * 3.0;
          const r = hiL(1.75, .95, u);
          const y = hiL(.38, 2.38, u);
          return [q.nha.x + Math.cos(ang) * r, y, q.nha.z + Math.sin(ang) * r];
        };
        const pStartXoan = diemXoan(0);

        // Tạo trước 24 đốt thân Rồng Mực 3D gối khít liên tục + Đầu Rồng 3D (ẩn cỡ 0.001, chỉ hiện ĐÚNG LÚC ĐẦU NGÒI BÚT QUÉT QUA!)
        const NSEG = 24;
        const rongSegs = [];
        const rongPts = [];
        for (let i = 0; i < NSEG; i++) {
          const u = i / (NSEG - 1), p = diemXoan(u), pNext = diemXoan(Math.min(1, u + .03));
          const seg = new THREE.Group();
          const bodyMat = C.mRongBody[kieu === 1 ? (i % 4 === 0 ? 2 : i % 2) : (i % 2)];
          const core = new THREE.Mesh(C.gRongSeg, bodyMat);
          seg.add(core);
          if (i % 2 === 0 && i > 1) {
            const fin = new THREE.Mesh(C.gRongFin, kieu === 1 ? C.mGold : C.mInkTip[2]);
            seg.add(fin);
          }
          seg.position.set(p[0], p[1], p[2]);
          seg.lookAt(pNext[0], pNext[1], pNext[2]);
          seg.scale.setScalar(.001);
          them(S, seg, ms);
          rongSegs.push(seg);
          rongPts.push(p);
        }
        const dauRong = taoDauRong3D(S, kieu, ms);
        const pTopRong = diemXoan(1);

        // Giai đoạn 2a (220ms): Cây Đại Bút & Mực lướt liền mạch từ vị trí cuối Hồi 1 tới điểm khởi đầu vòng xoắn (KHÔNG nhảy cóc!)
        const posM0 = [a.g.position.x, a.g.position.y, a.g.position.z];
        const posM_start = [hiL(a.nha.x, q.nha.x, .52), .48, hiL(a.nha.z, q.nha.z, .52)];
        a.dong({ goc: bep(1.12), than: { r: [14, 0, 0] }, tayT: { r: [-26, 22, 54] }, tayP: { r: [-26, -22, -54] } }, 180);
        await H._chay(220, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiMem(k);
          const tx = hiL(tipHoi1[0], pStartXoan[0], e), ty = hiL(tipHoi1[1], pStartXoan[1], e), tz = hiL(tipHoi1[2], pStartXoan[2], e);
          datBut(daiBut, [tx, ty, tz], [hiL(-fx, -.4, e), .85, hiL(-fz, .3, e)], 1.68);
          if (kieu === 0) {
            // Mực Nghiên bám ngay thân cây Đại Bút bay theo!
            a.g.position.set(tx - fx * .35, Math.max(.08, ty + .12), tz - fz * .35);
          } else {
            // Mực Ông Đồ lướt êm tới vị trí điều khiển giữa sân
            a.g.position.set(hiL(posM0[0], posM_start[0], e), hiL(posM0[1], posM_start[1], e), hiL(posM0[2], posM_start[2], e));
          }
          a.yaw = a.huongToi(q);
          if (Math.random() < .65) giotMuc(H, [tx, ty, tz], [h2R(-1, 1), h2R(.4, 1.4), h2R(-1, 1)], .085);
        });
        if (S.lanDien !== lan) return;

        // Giai đoạn 2b (760ms): Cây Đại Bút lướt trọn vẹn đường xoắn ốc vẽ từng đốt Rồng Mực 3D liên tục!
        let painted = 0;
        await H._chay(760, (t, k) => {
          if (S.lanDien !== lan) return;
          const p = diemXoan(k), pPrev = diemXoan(Math.max(0, k - .03));
          // Cán bút hơi nghiêng ngược chiều di chuyển như tay thư pháp đang kéo nét vẽ thật!
          const vx = p[0] - pPrev[0], vy = p[1] - pPrev[1], vz = p[2] - pPrev[2];
          datBut(daiBut, p, [-vx * 8, .92 - vy * 2, -vz * 8], 1.72);

          if (kieu === 0) {
            // Mực Nghiên cưỡi/bám thân bút lượn tròn quanh địch cùng cây Đại Bút!
            const backX = p[0] - vx * 6, backZ = p[2] - vz * 6;
            a.g.position.set(hiL(p[0], backX, .5), Math.max(.12, p[1] + .35), hiL(p[2], backZ, .5));
            a.yaw = a.huongToi(q);
            a.ng[2] = -18 * Math.sin(k * Math.PI);
          } else {
            // Mực Ông Đồ lơ lửng giữa sân vung song bút chỉ huy cây Đại Bút vẽ rồng!
            const sw = Math.sin(k * Math.PI * 5);
            a.g.position.set(posM_start[0], .52 + Math.sin(k * Math.PI * 2) * .14, posM_start[2]);
            a.yaw = a.huongToi(q);
            a.dat({
              than: { r: [-6 + sw * 8, sw * 26, 0] },
              tayT: { r: [-36 + sw * 34, -20 + sw * 24, 58] }, tayP: { r: [-36 - sw * 34, 20 - sw * 24, -58] },
              lienT: { r: [22, -26 + sw * 18, 28] }, lienP: { r: [22, 26 - sw * 18, -28] }
            });
          }

          // Thắp sáng từng đốt Rồng Mực 3D ĐÚNG KHI ĐẦU NGÒI BÚT ĐI QUA!
          const targetIdx = Math.floor(k * (NSEG - 1));
          while (painted <= targetIdx) {
            const idx = painted++;
            const sz = (.75 + .55 * Math.sin((idx / (NSEG - 1)) * Math.PI)) * 1.15;
            rongSegs[idx].scale.setScalar(sz);
            giotMuc(H, rongPts[idx], [h2R(-1.6, 1.6), h2R(.5, 1.8), h2R(-1.6, 1.6)], .095, kieu === 1 && idx % 3 === 0 ? '#d4221a' : '#0c1c38', '#42c4ff', .42);
            if (idx === 6 || idx === 12) {
              q.loe(.22, 110);
              cam.rung(.05);
            }
          }
          // Các đốt đã vẽ nhẹ nhàng uốn lượn như rồng mực đang sống!
          for (let i = 0; i < painted; i++) {
            const wob = Math.sin(k * 16 - i * .55) * .06;
            rongSegs[i].position.y = rongPts[i][1] + wob;
          }
          // Khi gần hết vòng (k > .82): Đầu Rồng Mực 3D hiện lên uy nghi ngay đỉnh ngòi bút, quay nhìn chằm chằm xuống địch!
          if (k > .82) {
            const hk = hiBat((k - .82) / .18);
            dauRong.position.set(pTopRong[0], pTopRong[1] + .18, pTopRong[2]);
            dauRong.lookAt(pQ[0], pQ[1], pQ[2]);
            dauRong.scale.setScalar(Math.max(.001, 1.45 * hk));
          }
        });
        a.ng[2] = 0;
        if (S.lanDien !== lan) return;

        // --- HỒI 3: ĐIỂM NHÃN HẠ BÚT — RỒNG MỰC SIẾT NỔ + ĐÓNG KHỐI ẤN ĐÁ 3D! ---
        // Cây Đại Bút trượt êm từ đỉnh Rồng sang ngay chính giữa đỉnh đầu địch (190ms) rồi dừng chớp sáng chuẩn bị hạ bút!
        const apexTip = [q.nha.x, 2.75, q.nha.z];
        const mPos2 = [a.g.position.x, a.g.position.y, a.g.position.z];
        const mApex = [q.nha.x - fx * 1.15, kieu === 0 ? 2.35 : .62, q.nha.z - fz * 1.15];
        a.dong({ goc: bep(1.18), than: { r: [-18, 0, 0] }, tayT: { r: [-82, 0, 42] }, tayP: { r: [-82, 0, -42] } }, 170, 'back');

        await H._chay(210, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiMem(k);
          const tx = hiL(pTopRong[0], apexTip[0], e), ty = hiL(pTopRong[1], apexTip[1], e), tz = hiL(pTopRong[2], apexTip[2], e);
          datBut(daiBut, [tx, ty, tz], [0, 1, 0], 1.72 + .38 * e);
          a.g.position.set(hiL(mPos2[0], mApex[0], e), hiL(mPos2[1], mApex[1], e), hiL(mPos2[2], mApex[2], e));
          a.yaw = a.huongToi(q);
          dauRong.position.set(hiL(pTopRong[0], q.nha.x, e * .45), pTopRong[1] + .22, hiL(pTopRong[2], q.nha.z, e * .45));
          dauRong.lookAt(pQ[0], pQ[1], pQ[2]);
        });
        if (S.lanDien !== lan) return;
        loaSang(H, apexTip, ketLieu ? ['#ff4526', '#ffe474'] : ['#42c4ff', '#ffffff'], 1.25, 220);

        // HẠ BÚT ĐIỂM NHÃN! Chính cây Đại Bút đó cắm thẳng xuống người địch đồng thời 18 đốt Rồng Mực + Đầu Rồng lao siết sầm vào mục tiêu!
        a.dong({ goc: bep(.84), than: { r: [36, 0, 0] }, tayT: { r: [52, 0, 14] }, tayP: { r: [52, 0, -14] } }, 130, 'in');
        const headStart = [dauRong.position.x, dauRong.position.y, dauRong.position.z];
        await H._chay(165, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * k;
          const ty = hiL(apexTip[1], pQ[1] + .1, e);
          datBut(daiBut, [q.nha.x, ty, q.nha.z], [0, 1, 0], 2.1);
          if (kieu === 0) a.g.position.set(mApex[0], hiL(mApex[1], .12, e), mApex[2]);
          // Rồng Mực siết co chặt lại hướng thẳng vào tâm địch!
          dauRong.position.set(hiL(headStart[0], pQ[0], e), hiL(headStart[1], pQ[1] + .15, e), hiL(headStart[2], pQ[2], e));
          dauRong.lookAt(pQ[0], pQ[1], pQ[2]);
          for (let i = 0; i < NSEG; i++) {
            const rp = rongPts[i];
            rongSegs[i].position.set(hiL(rp[0], pQ[0], e * .78), hiL(rp[1], pQ[1], e * .72), hiL(rp[2], pQ[2], e * .78));
          }
        });
        if (S.lanDien !== lan) return;

        // KHOẢNH KHẮC ĐIỂM NHÃN BÙNG NỔ! Khựng hình + Đóng Khối Ấn Đá Đỏ-Vàng 3D + Sóng Mực Rồng Nổ!
        S.chamLai(.18, 130);
        cam.rung(ketLieu ? .24 : .2);
        if (S.canh && S.canh.gach) S.canh.gach(q.nha.x, q.nha.z, 1.4);

        const anDa = taoAnDa3D(S, ketLieu, ms);
        anDa.position.set(q.nha.x, .02, q.nha.z);
        anDa.rotation.y = f;

        nuocVo(H, pQ, ketLieu ? 2.1 : 1.8, 1);
        vungMuc(H, qNha, 2.45, 2.6, '#0b172e', '#3cbdff');
        H.vong(pQ, '#2498eb', 2.45, { dung: 1, ms: 420, gan: .22 });
        H.vong([q.nha.x, pQ[1] + .32, q.nha.z], ketLieu ? '#ff3a24' : '#ffe268', 1.9, { dung: 1, ms: 340, gan: .28 });
        loaSang(H, pQ, ketLieu ? ['#ff3a24', '#ffe474'] : ['#38c0ff', '#ffffff'], ketLieu ? 1.75 : 1.4, 340);
        chopDen(H, pQ, ketLieu ? '#ff5538' : '#4ecaff', ketLieu ? 28 : 22, 420);
        tiaNo(H, pQ, ketLieu ? ['#ff4526', '#ffe474'] : ['#2498eb', '#ffffff'], ketLieu ? 16 : 12, { v: 7.8, g: 3, to: 1.25 });
        khoiMuc(H, [q.nha.x, .45, q.nha.z], 7, { mau: '#0c182e', mau2: '#42c4ff', r: 1.3, to: 1.25, op: .7, len: 1.15 });

        const tr = c.trung();

        // Cây Đại Bút, thân Rồng Mực và Khối Ấn Đá 3D tan êm thành giọt mực nước sau va chạm (KHÔNG mất đột ngột!)
        await H._chay(500, (t, k) => {
          if (S.lanDien !== lan) return;
          const pop = hiBat(Math.min(1, k * 3.0));
          const fade = k > .58 ? Math.max(0, 1 - (k - .58) / .42) : 1;
          anDa.scale.set(Math.max(.001, (ketLieu ? 1.22 : 1.06) * pop * fade), Math.max(.001, .95 * pop * fade), Math.max(.001, (ketLieu ? 1.22 : 1.06) * pop * fade));
          // Cây Đại Bút nâng nhẹ lên và mờ thu gọn thành giọt nước mực
          const bSc = Math.max(.001, 2.1 * (1 - k));
          datBut(daiBut, [q.nha.x, pQ[1] + .1 + k * .9, q.nha.z], [0, 1, 0], bSc);
          // Rồng Mực bung tản ra ngoài rồi tiêu tan
          const rFade = Math.max(.001, 1 - k * 1.35);
          dauRong.scale.setScalar(Math.max(.001, 1.55 * rFade));
          dauRong.position.y = pQ[1] + .15 + k * 1.45;
          for (let i = 0; i < NSEG; i++) {
            rongSegs[i].scale.setScalar(Math.max(.001, 1.0 * rFade));
            rongSegs[i].position.y += .025;
          }
        });
        if (S.lanDien !== lan) return;

        S.toi(0, 380);
        const vc = cam.ve(480);
        a.ve(240, 'back');
        await Promise.all([a.veNha(380, .58), tr, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 5. NƯỚNG THƠM LỪNG (CHIÊU CUỐI ĐỘC NHẤT của Mực Một Nắng — AoE cả 3 địch + giữ 20 nộ)
    // =========================================================================
    async nuongmuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD;
        const sx = Math.cos(f), sz = -Math.sin(f);
        const grill = [hiL(a.nha.x, g.x, .58), 0, hiL(a.nha.z, g.z, .58)];
        const fanPos = { x: hiL(a.nha.x, g.x, .24), z: hiL(a.nha.z, g.z, .24), yaw: wd };

        // --- HỒI 1: CẬN CẢNH "BẬT NẮNG MỘT NẮNG" (460ms) ---
        S.toi(.76, 300);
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

        await H._chay(460, (t, k) => {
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
        const vc = cam.ve(480);
        a.ve(240, 'back');
        await Promise.all([a.veNha(340, .48), ...tr, giuNo, donDaoCu, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
