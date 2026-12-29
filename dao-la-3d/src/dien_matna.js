// ===== Mặt Nạ Giấy Bồi, Mặt Nạ Ông Địa, Mặt Nạ Tuồng Đêm:
// 5 chiêu thức 3D độc nhất — có MÀN DIỄN RIÊNG CHO DÁNG 1 (Mặt Cười) VÀ DÁNG 2 (Mặt Dữ), cùng màn lật mặt 360° biến hình giữa không trung! =====
(() => {
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tam = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / Math.max(1, ds.length));
  let M_DC = null;
  const dcM = () => M_DC || (M_DC = matDat({ vai: .75, luc: .48 }));
  const tao = (S, id, ds) => {
    if (!LUOI[id]) return null;
    const m = new THREE.Mesh(hinhLuoi(id), dcM());
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.scale.setScalar(.001);
    S.themVat(m); ds.push(m); return m;
  };
  const don = (S, ds) => { for (const m of ds) S.boVat(m); ds.length = 0; };
  const ve = async (c, lan) => {
    const { a, S, cam } = c; if (S.lanDien !== lan) return;
    if (S.toi_ > .01) S.toi(0, 320);
    a.ng[0] = a.ng[1] = 0; if (a.song) a.ng[2] = 0;
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .14);
  };

  DIEN.matna = {
    // 1. Cười Mỉm:
    // - Dáng 1 (Mặt Cười): phóng mặt nạ cười giấy bồi (dc_matcuoi) nảy tinh nghịch kèm pháo giấy vàng-tím lấy nộ cho đội!
    // - Dáng 2 (Mặt Dữ): phóng mặt nạ tuồng dữ (dc_matdu) lao vun vút rải khói mực đêm tím đen làm Cay mắt địch!
    async matna_cuoimim(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], du = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        a.dong({ goc: bep(du ? .82 : 1.1), than: { r: [du ? 14 : -10, 0, du ? 0 : 12] }, tayT: { r: [-40, 0, 62] }, tayP: { r: [-40, 0, -62] } }, 150);
        const mask = tao(S, du ? 'dc_matdu' : 'dc_matcuoi', ms);
        await H._chay(340, (t, k) => {
          if (!mask || S.lanDien !== lan) return;
          const arc = du ? .35 : 1.15;
          const px = hiL(pA[0], pQ[0], k), py = hiL(pA[1] + .2, pQ[1], k) + 4 * arc * k * (1 - k), pz = hiL(pA[2], pQ[2], k);
          mask.position.set(px, py, pz);
          mask.rotation.set(du ? .2 : Math.sin(k * 12) * .35, f + (du ? k * 3.14 : k * 9.4), 0);
          mask.scale.setScalar((du ? 1.18 : 1.05) * Math.min(1, hiBat(k / .25)));
          if (Math.random() < .65) {
            if (du) H.khoi2([px, py, pz], 1, { mau: '#1c1030', mau2: '#bc8aff', r: .25, to: .65, op: .68, len: .4 });
            else H.tan([px, py, pz], ['#bc8aff', '#ffe680'], 2, { r: .3, v: .6, len: 1.0 });
          }
        });
        if (S.lanDien !== lan) return;
        H.no(pQ, du ? 'dem' : 'via', { n: du ? 22 : 16, luc: du ? 3.0 : 2.3, len: 2.5 });
        H.vong(pQ, du ? '#3c2668' : '#bc8aff', 1.35, { dung: 1, ms: 280, gan: .25 });
        cam.rung(du ? .11 : .08);
        const tr = c.trung();
        await H._chay(160, (t, k) => { if (mask) mask.scale.setScalar(Math.max(.001, 1.1 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Lật Mặt: nhảy vút lên xoay 360° giữa xoáy lụa đỏ & khói trăng đêm, lật hẳn khuôn mặt giữa Mặt Cười <-> Mặt Dữ!
    async matna_latmat(c) {
      const { a, H, S, cam } = c, lan = S.lanDien, ms = [], sangDu = a.dang !== 2; c.va = false;
      try {
        cam.nhich({ ve: a, k: .48, gan: 1.32, cao: -4 }, 340);
        const p0 = a.noi('tam').toArray();
        // Hai mặt nạ ảo bay vòng xoáy xung quanh trước khi lật mặt!
        const m1 = tao(S, 'dc_matcuoi', ms), m2 = tao(S, 'dc_matdu', ms);
        a.dong({ goc: bep(.78), tayT: { r: [-20, 0, 74] }, tayP: { r: [-20, 0, -74] } }, 140);
        await wait(120); if (S.lanDien !== lan) return;
        a.di({ x: a.nha.x, z: a.nha.z, y: 0 }, 460, { cao: .95, ease: 'io' });
        let daLat = 0;
        const trP = [];
        await H._chay(460, (t, k) => {
          if (S.lanDien !== lan) return;
          a.ng[1] = k * 720; // xoay 2 vòng lật mặt cực nét!
          const r = 1.05 * Math.sin(k * Math.PI), ang = k * 9.5;
          if (m1) { m1.position.set(p0[0] + Math.cos(ang) * r, p0[1] + .3 + .4 * Math.sin(k * Math.PI), p0[2] + Math.sin(ang) * r); m1.rotation.y = ang; m1.scale.setScalar(Math.max(.001, .85 * Math.sin(k * Math.PI))); }
          if (m2) { m2.position.set(p0[0] - Math.cos(ang) * r, p0[1] + .3 + .4 * Math.sin(k * Math.PI), p0[2] - Math.sin(ang) * r); m2.rotation.y = ang + 3.14; m2.scale.setScalar(Math.max(.001, .85 * Math.sin(k * Math.PI))); }
          if (!daLat && k >= .5) {
            daLat = 1;
            // Đúng đỉnh xoay: kích hoạt đổi dạng & bung khói đêm / ánh trăng rực rỡ!
            H.no(a.noi('tam').toArray(), sangDu ? 'dem' : 'via', { n: 24, luc: 3.2, len: 2.8 });
            H.vong(a.noi('tam').toArray(), sangDu ? '#bc8aff' : '#ffd84a', 1.75, { dung: 1, ms: 340, gan: .25 });
            H.D.chop(a.noi('tam').toArray(), sangDu ? '#b85aff' : '#ffe690', 18, 320);
            cam.rung(.12);
            trP.push(c.trung());
          }
        });
        a.ng[1] = 0;
        if (S.lanDien !== lan) return;
        await Promise.all(trP);
        await wait(140);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Múa Đêm Rằm:
    // - Dáng 1 (Mặt Cười — buff đội): trống lân rằm tháng Tám (dc_tronglan) nổi giữa đội đánh nhịp rộn ràng rải ánh trăng tăng tốc & Hăng!
    // - Dáng 2 (Mặt Dữ — AoE cả đội địch): 3 mặt nạ dữ (dc_matdu) xoáy trùm xuống cả đội địch trong cơn bão mực đêm!
    async matna_muadem(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], du = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);
        if (!du) {
          // DÁNG 1: Trống lân hội rằm + múa xoay quanh đội
          const trong = tao(S, 'dc_tronglan', ms);
          a.dong({ goc: bep(1.12), tayT: { r: [-45, 0, 74] }, tayP: { r: [-45, 0, -74] } }, 180, 'back');
          await H._chay(520, (t, k) => {
            if (!trong || S.lanDien !== lan) return;
            const pulse = 1 + .16 * Math.abs(Math.sin(k * Math.PI * 5));
            trong.position.set(g.x, 1.85 + Math.sin(k * Math.PI * 2) * .18, g.z);
            trong.rotation.set(0, a.yaw * RAD + Math.sin(k * 14) * .25, Math.sin(k * 18) * .12);
            trong.scale.setScalar(Math.max(.001, 1.25 * Math.min(1, hiBat(k / .25)) * pulse));
            if (Math.random() < .5) H.tan([g.x, 1.6, g.z], ['#bc8aff', '#ffe678'], 2, { r: 1.6, v: .4, len: 1.6 });
          });
          if (S.lanDien !== lan) return;
          H.vong([g.x, 1.2, g.z], '#bc8aff', 2.2, { dung: 1, ms: 380, gan: .2 });
          for (const q of ds) {
            H.no(q.noi('tam'), 'via', { n: 12, luc: 2.2, len: 2.2 });
            if (q !== a) q.nhay(.38, 300);
          }
          const tr = c.trung();
          await H._chay(180, (t, k) => { if (trong) trong.scale.setScalar(Math.max(.001, 1.25 * (1 - k))); });
          await tr;
        } else {
          // DÁNG 2: Mặt Dữ gọi 3 ảo ảnh Mặt Nạ Tuồng Dữ xoáy ập xuống toàn bộ đội địch!
          const w = a.huongToi(g);
          a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
          a.dong({ goc: bep(.84), than: { r: [16, 0, 0] }, tayT: { r: [-30, 0, 72] }, tayP: { r: [-30, 0, -72] } }, 160);
          const tr = [];
          await Promise.all(ds.map((q, i) => wait(i * 110).then(async () => {
            if (S.lanDien !== lan) return;
            const m = tao(S, 'dc_matdu', ms);
            await H._chay(360, (t, k) => {
              if (!m || S.lanDien !== lan) return;
              const ang = k * 8 + i * 2.1, r = 1.2 * (1 - k);
              m.position.set(q.nha.x + Math.cos(ang) * r, hiL(3.6, q.diem.cao * .55, k * k), q.nha.z + Math.sin(ang) * r);
              m.rotation.set(.15, w * RAD + ang, 0);
              m.scale.setScalar(1.25 * Math.min(1, hiBat(k / .25)));
            });
            if (S.lanDien !== lan) return;
            H.no(q.noi('tam').toArray(), 'dem', { n: 22, luc: 3.1, len: 2.8 });
            H.vong(q.noi('tam').toArray(), '#3c2668', 1.5, { dung: 1, ms: 300, gan: .25 });
            cam.rung(.12);
            tr.push(c.trung(i));
            await H._chay(160, (t, k) => { if (m) m.scale.setScalar(Math.max(.001, 1.25 * (1 - k))); });
          })));
          await Promise.all(tr);
        }
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Ông Địa Mở Hội (ULT cả đội): trống lân + quạt giấy Ông Địa (dc_quatdia + dc_tronglan) xoay rực rỡ mở hội rằm, hồi sức + nạp nộ toàn đội!
    async matna_hoadia(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        S.toi(.72, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 12, y: .25 }, 360);
        a.dong({ goc: bep(.84), tayT: { r: [-45, 0, 78] }, tayP: { r: [-45, 0, -78] } }, 260);
        H.tan(a.noi('tam').toArray(), ['#bc8aff', '#ffe678'], 16, { r: 1.2, v: .4, len: 2.2, cuon: 5 });
        await wait(360); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, 1.0, g.z], bo: ds, xa: 9.2, goc: a.side ? -40 : -28, cao: 18 }, 400);
        const trong = tao(S, 'dc_tronglan', ms), q1 = tao(S, 'dc_quatdia', ms), q2 = tao(S, 'dc_quatdia', ms);
        await H._chay(620, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = Math.min(1, hiBat(k / .3));
          if (trong) { trong.position.set(g.x, 2.0 + Math.sin(k * 12) * .16, g.z); trong.rotation.set(0, a.yaw * RAD, Math.sin(k * 18) * .16); trong.scale.setScalar(Math.max(.001, 1.45 * e)); }
          const ang = k * 7.5;
          if (q1) { q1.position.set(g.x + Math.cos(ang) * 1.45, 1.55 + Math.sin(ang) * .25, g.z + Math.sin(ang) * 1.45); q1.rotation.set(0, ang, .4 * Math.sin(k * 16)); q1.scale.setScalar(Math.max(.001, 1.15 * e)); }
          if (q2) { q2.position.set(g.x - Math.cos(ang) * 1.45, 1.55 - Math.sin(ang) * .25, g.z - Math.sin(ang) * 1.45); q2.rotation.set(0, ang + 3.14, -.4 * Math.sin(k * 16)); q2.scale.setScalar(Math.max(.001, 1.15 * e)); }
          if (Math.random() < .65) H.tan([g.x, 1.7, g.z], ['#ffe678', '#bc8aff'], 3, { r: 1.8, v: .5, len: 1.8 });
        });
        if (S.lanDien !== lan) return;
        H.loa([g.x, 1.6, g.z], ['#ffe678', '#ffffff'], 1.4, 340);
        H.vong([g.x, 1.2, g.z], '#bc8aff', 2.5, { dung: 1, ms: 420, gan: .2 });
        for (const q of ds) {
          H.hoiMau(q.noi('chan'), { beo: q.diem.beo * 1.05, mau: '#bc8aff' });
          H.no(q.noi('tam'), 'via', { n: 12, luc: 2.2, len: 2.2 });
          if (q !== a) q.nhay(.45, 340);
        }
        const tr = c.trung();
        await wait(320);
        await H._chay(220, (t, k) => {
          for (const m of [trong, q1, q2]) if (m) m.scale.setScalar(Math.max(.001, 1.3 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Trợn Mắt Tuồng Cổ (ULT 1 mục tiêu): MẶT NẠ TUỒNG CỔ KHỔNG LỒ (dc_matdu 2.2x) hiện sừng sững sau lưng địch, phóng 2 luồng mắt trợn vàng-tím đóng băng & làm Nghẹn địch!
    async matna_tuongco(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pQ = q.noi('tam').toArray();
        S.toi(.84, 300);
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(1.16), than: { r: [-12, 0, 0] }, tayT: { r: [-40, 0, 82] }, tayP: { r: [-40, 0, -82] }, long: { s: 1.5 } }, 300);
        H.no(a.noi('tam'), 'dem', { n: 16, luc: 2.2, len: 2.2 });
        await wait(380); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [q.nha.x, 1.15, q.nha.z], bo: [a, q], xa: 7.8, goc: a.side ? -32 : -22, cao: 14 }, 400);
        // Mặt nạ tuồng cổ khổng lồ trồi lên phía sau lưng địch, quay thẳng mặt dữ nhìn chằm chằm vào địch và máy quay!
        const tuong = tao(S, 'dc_matdu', ms);
        const mx = q.nha.x + Math.sin(f) * 1.05, mz = q.nha.z + Math.cos(f) * 1.05;
        const mYaw = f + Math.PI;
        await H._chay(420, (t, k) => {
          if (!tuong || S.lanDien !== lan) return;
          const e = hiBat(k);
          tuong.position.set(mx, hiL(.3, 1.35, e), mz);
          tuong.rotation.set(.18, mYaw, Math.sin(k * 16) * .08);
          tuong.scale.setScalar(Math.max(.001, 2.05 * e));
        });
        if (S.lanDien !== lan) return;
        // Hai luồng ánh mắt trợn vàng rực & tím đêm bắn thẳng từ mắt mặt nạ xuống mục tiêu!
        const fx = -Math.sin(f) * .35, fz = -Math.cos(f) * .35;
        const eyeL = [mx + fx + Math.cos(f) * .38, 2.65, mz + fz - Math.sin(f) * .38];
        const eyeR = [mx + fx - Math.cos(f) * .38, 2.65, mz + fz + Math.sin(f) * .38];
        H.set2(eyeL, pQ, { ms: 340, day: .22, lech: .14, mau: ['#bc8aff', '#ffffff'] });
        H.set2(eyeR, pQ, { ms: 340, day: .22, lech: .14, mau: ['#ffd84a', '#ffffff'] });
        await wait(140); if (S.lanDien !== lan) return;
        // Mặt nạ lao sập đè xuống kèm vụ nổ ánh đêm kịch tính!
        await H._chay(160, (t, k) => {
          if (!tuong || S.lanDien !== lan) return;
          tuong.position.set(hiL(mx, pQ[0], k), hiL(1.35, pQ[1] + .1, k), hiL(mz, pQ[2], k));
          tuong.rotation.set(.18, mYaw, 0);
          tuong.scale.setScalar(2.05 + .35 * k);
        });
        if (S.lanDien !== lan) return;
        S.chamLai(.2, 120);
        H.no(pQ, 'dem', { n: 28, luc: 4.0, len: 3.4 });
        H.no(pQ, 'via', { n: 18, luc: 3.2, len: 3.0 });
        H.vong(pQ, '#bc8aff', 2.3, { dung: 1, ms: 360, gan: .25 });
        H.D.chop(pQ, '#c88aff', 24, 380);
        cam.rung(.21);
        const tr = c.trung();
        await H._chay(240, (t, k) => { if (tuong) tuong.scale.setScalar(Math.max(.001, 2.5 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
