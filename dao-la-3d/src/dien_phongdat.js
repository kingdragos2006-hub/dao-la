// ===== Phỗng Đất, Phỗng Đất Làng Hồ, Phỗng Sành Đứng Thế: 5 chiêu thức 3D võ công + tường đất + quyền đất nung =====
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
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .2);
  };

  DIEN.phongdat = {
    // 1. Vỗ Vai Đỡ Đòn: lướt sát mục tiêu vỗ chưởng võ khí đỏ rực tạo sóng chấn động rồi rút về dựng giáp đất
    async phongdat_vovai(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const b = a.truoc(q, 1.2);
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.dong({ goc: bep(.82), than: { r: [10, -28, 0] }, tayT: { r: [-45, 0, 52] } }, 130);
        await wait(110); if (S.lanDien !== lan) return;
        await a.di(b, 240, { cao: .35, ease: 'in' });
        if (S.lanDien !== lan) return;
        // cú vỗ chưởng nặng tay tung sóng đỏ Võ + vụn đất sét
        a.dong({ goc: bep(1.12), than: { r: [22, 34, 0] }, tayT: { r: [54, -40, 12], s: 1.45 } }, 70, 'in');
        await wait(65); if (S.lanDien !== lan) return;
        const pQ = q.noi('tam');
        H.no(pQ, 'vo', { n: 20, luc: 3.0, len: 2.5 });
        H.vet(pQ, [a.s, -.2, 0], '#d62839', { to: 1.25 });
        H.vong(pQ.toArray(), '#d62839', 1.35, { dung: 1, ms: 260, gan: .25 });
        S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, .7);
        cam.rung(.11);
        const tr = c.trung();
        await wait(160); if (S.lanDien !== lan) return;
        await a.veNha(260, .28);
        if (S.lanDien !== lan) return;
        H.khien(a.noi('chan'), '#eb4d5a', { beo: a.diem.beo * .9, cao: a.diem.cao * .8 });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Đứng Tấn Vững: Phỗng giậm mạnh xuống tấn trung bình làm rạn đất võ khí đỏ-vàng, dựng lớp khiên bảo hộ vững chãi cho cả đội
    async phongdat_dungtan(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);
        await a.di({ x: a.nha.x, z: a.nha.z, y: .42 }, 150, { ease: 'out' });
        if (S.lanDien !== lan) return;
        a.dong({ goc: bep(1.16), tayT: { r: [-35, 0, 74] }, tayP: { r: [-35, 0, -74] } }, 90);
        await a.di({ x: a.nha.x, z: a.nha.z, y: 0 }, 95, { ease: 'in' });
        if (S.lanDien !== lan) return;
        // giậm chân xuống tấn -> sóng đất võ đỏ lan tới từng đồng đội + trụ khiên đất
        a.dong({ goc: { s: [1.24, .76, 1.24] }, than: { r: [8, 0, 0] }, tayT: { r: [14, -40, 26] }, tayP: { r: [14, 40, -26] } }, 80);
        const pA = a.noi('chan').toArray();
        H.bui(pA, 10); S.canh.gach && S.canh.gach(pA[0], pA[2], 1.1);
        H.no(a.noi('tam'), 'vo', { n: 16, luc: 2.4, len: 2.0 });
        cam.rung(.13);
        const cucs = ds.map(q => ({ q, m: tao(S, 'dc_tuongdat', ms) }));
        await H._chay(300, (t, k) => {
          const e = hiBat(k);
          for (const { q, m } of cucs) {
            if (!m) continue;
            m.position.set(q.nha.x + a.s * .72, hiL(-.7, 0, e), q.nha.z);
            m.rotation.y = a.nha.yaw * RAD;
            m.scale.setScalar(Math.max(.001, .56 * e));
          }
        });
        if (S.lanDien !== lan) return;
        for (const q of ds) H.khien(q.noi('chan'), '#eb4d5a', { beo: q.diem.beo * .92, cao: q.diem.cao * .8 });
        const tr = c.trung();
        await wait(280);
        if (S.lanDien !== lan) return;
        await H._chay(200, (t, k) => { for (const { m } of cucs) if (m) m.scale.setScalar(Math.max(.001, .56 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Đắp Thêm Đất: nặn tung những cục đất sét gai (dc_cucdat) bay theo đường cong đắp lên từng đồng đội, bọc giáp gai Dội đòn!
    async phongdat_daptay(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.12 }, 320);
        a.dong({ goc: bep(.84), than: { r: [16, 0, 0] }, tayT: { r: [24, -40, 20] }, tayP: { r: [24, 40, -20] } }, 160);
        await wait(160); if (S.lanDien !== lan) return;
        a.dong({ goc: bep(1.12), than: { r: [-12, 0, 0] }, tayT: { r: [-40, 0, 72] }, tayP: { r: [-40, 0, -72] } }, 120, 'back');
        const A = a.noi('tam').toArray();
        await Promise.all(ds.map((q, i) => wait(i * 95).then(async () => {
          if (S.lanDien !== lan) return;
          const m = tao(S, 'dc_cucdat', ms);
          const B = q.noi('tam').toArray();
          await H._chay(340, (t, k) => {
            if (!m || S.lanDien !== lan) return;
            const y = hiL(A[1], B[1], k) + 4 * 1.15 * k * (1 - k);
            m.position.set(hiL(A[0], B[0], k), y, hiL(A[2], B[2], k));
            m.rotation.set(k * 7, k * 5, 0);
            m.scale.setScalar(.88 * Math.min(1, hiBat(k / .25)));
          });
          if (S.lanDien !== lan) return;
          H.no(B, 'dat', { n: 12, luc: 2.0, len: 2.0 });
          H.gai(q.noi('chan'), '#f2d0a0', { beo: q.diem.beo + .15 });
          H.hoiMau(q.noi('chan'), { beo: q.diem.beo, mau: '#d62839' });
          await H._chay(140, (t, k) => { if (m) m.scale.setScalar(Math.max(.001, .88 * (1 - k))); });
        })));
        if (S.lanDien !== lan) return;
        const tr = c.trung();
        await Promise.all([tr, wait(220)]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Bức Tường Phỗng Đất (ULT đội): ấn tay xuống đất gọi BỨC TƯỜNG PHỖNG ĐẤT khổng lồ (dc_tuongdat) có hoa văn mây đỏ-vàng trồi lên chắn trọn đội hình!
    async phongdat_tuongdat(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        S.toi(.74, 300);
        cam.canh({ con: a, xa: 6.4, goc: a.side ? -68 : 26, cao: 12, y: .25 }, 360);
        a.dong({ goc: bep(.78), than: { r: [16, 0, 0] }, tayT: { r: [-45, 0, 70] }, tayP: { r: [-45, 0, -70] } }, 280);
        H.tan(a.noi('tam').toArray(), HM.vo, 16, { r: 1.2, v: .4, len: 2.2, cuon: 5 });
        await wait(380); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x + a.s * .4, 1.0, g.z], bo: ds, xa: 9.4, goc: a.side ? -44 : -26, cao: 18 }, 420);
        // Phỗng ấn hai bàn tay xuống sân làm mặt đất rung chuyển
        a.dong({ goc: { s: [1.22, .78, 1.22] }, than: { r: [24, 0, 0] }, tayT: { r: [68, 0, 12] }, tayP: { r: [68, 0, -12] } }, 110, 'in');
        await wait(90); if (S.lanDien !== lan) return;
        const wx = g.x + a.s * 1.15;
        const wall = tao(S, 'dc_tuongdat', ms);
        const wYaw = a.side ? -Math.PI / 2 : Math.PI / 2;
        cam.rung(.18);
        S.canh.gach && S.canh.gach(wx, g.z, 1.4);
        H.bui([wx, 0, g.z], 14);
        await H._chay(380, (t, k) => {
          if (!wall || S.lanDien !== lan) return;
          const e = hiBat(k);
          wall.position.set(wx, hiL(-1.3, 0, e), g.z);
          wall.rotation.y = wYaw;
          wall.scale.set(2.05 * e, 1.85 * e, 1.55 * e);
        });
        if (S.lanDien !== lan) return;
        // luồng võ khí đỏ-vàng quét sạch hiệu ứng xấu & dựng khiên cho cả đội
        H.vong([wx, .95, g.z], '#d62839', 2.4, { dung: 1, ms: 420, gan: .2 });
        for (const q of ds) {
          H.no(q.noi('tam'), 'vo', { n: 12, luc: 2.2, len: 2.2 });
          H.khien(q.noi('chan'), '#eb4d5a', { beo: q.diem.beo * 1.05, cao: q.diem.cao * .9 });
        }
        const tr = c.trung();
        await wait(440);
        if (S.lanDien !== lan) return;
        await H._chay(280, (t, k) => {
          if (!wall) return;
          wall.position.y = hiL(0, -1.2, k);
          wall.scale.setScalar(Math.max(.001, 1.85 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Quyền Đất Nung (ULT 1 mục tiêu): tụ võ khí đỏ rực nặn thành NẮM ĐẤM ĐẤT NUNG KHỔNG LỒ (dc_quyen) phóng thẳng vỡ nát giáp địch!
    async phongdat_quyenphap(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pQ = q.noi('tam').toArray();
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.78), than: { r: [14, -36, 0] }, tayP: { r: [-40, 0, -50] }, tayT: { r: [24, 0, 50] } }, 280);
        // Nắm đấm đất nung khổng lồ dần tụ hình ngay sau vai Phỗng
        const fist = tao(S, 'dc_quyen', ms);
        const startP = [a.nha.x + Math.sin(f) * .8, 1.25, a.nha.z + Math.cos(f) * .8];
        await H._chay(420, (t, k) => {
          if (!fist || S.lanDien !== lan) return;
          const e = hiBat(k);
          fist.position.set(startP[0], startP[1] + .15 * Math.sin(k * 9), startP[2]);
          fist.rotation.set(0, f, 0);
          fist.scale.setScalar(Math.max(.001, 1.85 * e));
          if (Math.random() < .45) H.tia(startP, HM.vo, 2, { v: 4.5, g: 1 });
        });
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [pQ[0], .95, pQ[2]], bo: [a, q], xa: 7.4, goc: a.side ? -34 : -24, cao: 14 }, 360);
        // Phỗng đấm ra + nắm đấm đất nung khổng lồ lao như tên lửa đục thẳng vào mục tiêu!
        a.dong({ goc: bep(1.16), than: { r: [26, 40, 0] }, tayP: { r: [80, 0, -10], s: 1.35 } }, 100, 'in');
        await H._chay(280, (t, k) => {
          if (!fist || S.lanDien !== lan) return;
          const e = k * k;
          const px = hiL(startP[0], pQ[0], e), py = hiL(startP[1], pQ[1], e), pz = hiL(startP[2], pQ[2], e);
          fist.position.set(px, py, pz);
          fist.rotation.set(0, f, k * 4.5);
          fist.scale.setScalar(1.85 + .35 * e);
          H.tia([px, py, pz], HM.vo, 2, { v: 5.5, g: 1 });
        });
        if (S.lanDien !== lan) return;
        S.chamLai(.22, 110);
        H.no(pQ, 'vo', { n: 28, luc: 4.0, len: 3.4 });
        H.no(pQ, 'dat', { n: 16, luc: 3.2, len: 3.0 });
        H.vong(pQ, '#d62839', 2.2, { dung: 1, ms: 340, gan: .25 });
        H.vet(pQ, [a.s, 0, 0], '#ffd452', { to: 1.5 });
        S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, 1.35);
        cam.rung(.2);
        const tr = c.trung();
        await H._chay(220, (t, k) => {
          if (fist) fist.scale.setScalar(Math.max(.001, 2.2 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
