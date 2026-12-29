// ===== Siêu Thuốc, Siêu Sắc Thuốc Bắc, Siêu Bã Đắng: 5 chiêu thức 3D chén thuốc, bếp than, thang thuốc bắc, bã thuốc độc =====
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
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .14);
  };

  DIEN.sieuthuoc = {
    // 1. Rót Chén Đắng: Siêu nghiêng vòi rót đầy chén thuốc đắng (dc_chenthuoc), hất bay chén thuốc tím độc nổ tung trên người địch!
    async sieuthuoc_rotnuoc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        a.dong({ goc: bep(.88), than: { r: [24, 0, 0] }, nap: { r: [0, 0, 18], p: [0, .08, 0] }, hoi: { s: 1.45 } }, 170);
        const chen = tao(S, 'dc_chenthuoc', ms);
        const sP = [pA[0] + Math.sin(f) * .85, pA[1] + .1, pA[2] + Math.cos(f) * .85];
        await H._chay(160, (t, k) => {
          if (!chen || S.lanDien !== lan) return;
          chen.position.set(sP[0], sP[1], sP[2]);
          chen.scale.setScalar(Math.max(.001, 1.05 * hiBat(k)));
        });
        if (S.lanDien !== lan) return;
        // Chén thuốc bay vòng cung nghiêng rót nước tím-lục sền sệt thẳng vào mục tiêu
        a.dong({ goc: bep(1.08), than: { r: [-12, 0, 0] } }, 100);
        await H._chay(310, (t, k) => {
          if (!chen || S.lanDien !== lan) return;
          const px = hiL(sP[0], pQ[0], k), py = hiL(sP[1], pQ[1] + .15, k) + 4 * .95 * k * (1 - k), pz = hiL(sP[2], pQ[2], k);
          chen.position.set(px, py, pz);
          chen.rotation.set(k * 2.4, f, k * 1.4);
          if (Math.random() < .65) H.L.h('bong', [px, py, pz], [h2R(-.6, .6), h2R(.4, 1.4), h2R(-.6, .6)], { w: .13, l: .42, mau: '#9634cc', mau2: '#b8ff5e', op: .85 });
        });
        if (S.lanDien !== lan) return;
        H.no(pQ, 'doc', { n: 20, luc: 2.8, len: 2.6 });
        H.vong(pQ, '#9634cc', 1.35, { dung: 1, ms: 280, gan: .25 });
        cam.rung(.09);
        const tr = c.trung();
        await H._chay(140, (t, k) => { if (chen) chen.scale.setScalar(Math.max(.001, 1.05 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Hầm Thêm Lửa: bếp than hồng (dc_bepthan) trồi dưới chân đồng đội kèm chén thuốc nóng bốc hơi xanh-vàng gỡ sạch độc & hồi máu!
    async sieuthuoc_hamthuoc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const tgt = q || a, pT = tgt.noi('chan').toArray();
        cam.nhich({ ve: tgt, k: .38, gan: 1.2 }, 340);
        a.dong({ goc: bep(.84), nap: { p: [0, .14, 0], r: [0, 0, -20] }, hoi: { s: 1.6 } }, 180);
        const bepT = tao(S, 'dc_bepthan', ms), chen = tao(S, 'dc_chenthuoc', ms);
        const bx = pT[0] + a.s * .72, bz = pT[2] + .32;
        await H._chay(300, (t, k) => {
          const e = hiBat(k);
          if (bepT) { bepT.position.set(bx, hiL(-.6, 0, e), bz); bepT.scale.setScalar(Math.max(.001, 1.1 * e)); }
          if (chen) { chen.position.set(bx, .72 + .08 * Math.sin(k * 12), bz); chen.rotation.y = k * 3; chen.scale.setScalar(Math.max(.001, .95 * e)); }
        });
        if (S.lanDien !== lan) return;
        // Hơi thuốc ấm bốc từ chén sang bao bọc đồng đội
        H.luaLen([bx, .55, bz], 6, { r: .3, to: .65, len: 1.2 });
        H.khoi2([pT[0], .6, pT[2]], 7, { mau: '#9634cc', mau2: '#c8ff8c', r: .8, op: .55, len: 1.3 });
        H.hoiMau(pT, { beo: tgt.diem.beo, mau: '#9634cc' });
        if (tgt !== a) tgt.nhay(.32, 280);
        const tr = c.trung();
        await wait(340);
        if (S.lanDien !== lan) return;
        await H._chay(180, (t, k) => {
          if (bepT) bepT.scale.setScalar(Math.max(.001, 1.1 * (1 - k)));
          if (chen) chen.scale.setScalar(Math.max(.001, .95 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Xông Hơi Thảo Mộc: gói thang thuốc bắc (dc_thuocbac) bay lơ lửng trên đội xoay tròn toả làn khói thảo mộc tím-xanh mát dịu!
    async sieuthuoc_xonghoi(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);
        a.dong({ goc: bep(1.12), nap: { p: [0, .18, 0], r: [0, 0, 26] }, hoi: { s: 1.8 } }, 200, 'back');
        const goi = tao(S, 'dc_thuocbac', ms);
        await H._chay(520, (t, k) => {
          if (!goi || S.lanDien !== lan) return;
          const e = Math.min(1, hiBat(k / .35));
          goi.position.set(g.x, 1.95 + Math.sin(k * Math.PI * 2) * .25, g.z);
          goi.rotation.set(.15 * Math.sin(k * 9), k * 7.5, .15 * Math.cos(k * 9));
          goi.scale.setScalar(Math.max(.001, 1.35 * e));
          if (Math.random() < .55) {
            const ang = Math.random() * 6.28, r = Math.random() * 1.8;
            H.L.h('khoi', [g.x + Math.cos(ang) * r, .35 + Math.random() * 1.4, g.z + Math.sin(ang) * r], [0, .9, 0], { w: .42, lon: [.5, 1.4], l: .65, mau: Math.random() < .5 ? '#9634cc' : '#8ae85a', mau2: '#f2ffd8', cong: .18, op: .52 });
          }
        });
        if (S.lanDien !== lan) return;
        for (const q of ds) {
          H.hoiMau(q.noi('chan'), { beo: q.diem.beo, mau: '#9634cc' });
          H.tan([q.nha.x, .35, q.nha.z], HM.doc, 10, { r: .85, v: .25, len: 1.8 });
        }
        const tr = c.trung();
        await H._chay(220, (t, k) => { if (goi) goi.scale.setScalar(Math.max(.001, 1.35 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Sắc Ba Bát Còn Một (ULT hồi cả đội): 3 chén thuốc xoay tròn phía trên bếp than rồi nhập thành 1 chén tinh chất rực sáng tưới mát cả đội!
    async sieuthuoc_sacba(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        S.toi(.72, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 12, y: .25 }, 360);
        a.dong({ goc: bep(.84), nap: { p: [0, .24, 0], r: [0, 0, -28] }, hoi: { s: 2.1 } }, 280);
        H.tan(a.noi('tam').toArray(), HM.doc, 14, { r: 1.1, v: .3, len: 2.0, cuon: 5 });
        await wait(360); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, 1.0, g.z], bo: ds, xa: 9.2, goc: a.side ? -40 : -28, cao: 18 }, 400);
        // 3 chén thuốc quay tròn thu dần về tâm nhập làm 1 chén lớn rực rỡ trên bếp than hồng!
        const chens = [0, 1, 2].map(() => tao(S, 'dc_chenthuoc', ms));
        const bepT = tao(S, 'dc_bepthan', ms);
        await H._chay(640, (t, k) => {
          if (S.lanDien !== lan) return;
          if (bepT) { bepT.position.set(g.x, hiL(-.6, 0, Math.min(1, k * 3)), g.z); bepT.scale.setScalar(Math.max(.001, 1.25 * Math.min(1, hiBat(k * 2.5)))); }
          const r = 1.65 * (1 - Math.pow(k, 1.6));
          chens.forEach((m, i) => {
            if (!m) return;
            const ang = k * 9.5 + i * 2.094;
            m.position.set(g.x + Math.cos(ang) * r, 1.15 + .55 * Math.sin(k * Math.PI), g.z + Math.sin(ang) * r);
            m.rotation.y = ang;
            const sc = i === 0 ? 1.0 + .85 * Math.pow(k, 2) : 1.0 * (1 - Math.pow(k, 2.2));
            m.scale.setScalar(Math.max(.001, sc));
          });
          if (Math.random() < .6) H.tan([g.x, 1.2, g.z], HM.doc, 2, { r: r + .3, v: .3, len: 1.8 });
        });
        if (S.lanDien !== lan) return;
        // Chén tinh chất bừng sáng toả luồng hồi phục vàng-lục-tím xuống từng đồng đội!
        H.loa([g.x, 1.4, g.z], ['#b8ff5e', '#ffffff'], 1.4, 340);
        H.vong([g.x, 1.2, g.z], '#9634cc', 2.4, { dung: 1, ms: 420, gan: .2 });
        for (const q of ds) {
          H.hoiMau(q.noi('chan'), { beo: q.diem.beo * 1.1, mau: '#9634cc' });
          H.tan([q.nha.x, .3, q.nha.z], ['#b8ff5e', '#ffffff'], 12, { r: .9, v: .3, len: 2.4 });
          if (q !== a) q.nhay(.38, 320);
        }
        const tr = c.trung();
        await wait(340);
        await H._chay(220, (t, k) => {
          for (const m of chens) if (m) m.scale.setScalar(Math.max(.001, 1.6 * (1 - k)));
          if (bepT) bepT.scale.setScalar(Math.max(.001, 1.25 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Đổ Bã Thuốc (ULT cả đội địch): nắp siêu bật tung, hất 3 đống bã thuốc độc khổng lồ (dc_bathuoc) ụp xuống phủ kín sân địch sủi bọt tím-lục!
    async sieuthuoc_doba(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g);
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.78), than: { r: [-18, 0, 0] }, nap: { p: [0, .38, 0], r: [25, 0, 38] }, hoi: { s: 2.3 } }, 320);
        H.khoi2(a.noi('dinh').toArray(), 8, { mau: '#521875', mau2: '#b8ff5e', r: .8, op: .72, len: 1.4 });
        await wait(400); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, .85, g.z], bo: [a, ...ds], xa: 9.6, goc: a.side ? -38 : -30, cao: 19 }, 400);
        // Siêu rướn người hất mạnh bã thuốc bay vồng lên rồi rơi ụp xuống từng địch!
        a.dong({ goc: bep(1.16), than: { r: [32, 0, 0] } }, 120, 'in');
        const A = a.noi('dinh').toArray();
        const tr = [];
        await Promise.all(ds.map((q, i) => wait(i * 115).then(async () => {
          if (S.lanDien !== lan) return;
          const m = tao(S, 'dc_bathuoc', ms);
          const B = [q.nha.x, .05, q.nha.z];
          await H._chay(420, (t, k) => {
            if (!m || S.lanDien !== lan) return;
            const y = hiL(A[1], B[1], k) + 4 * 2.1 * k * (1 - k);
            m.position.set(hiL(A[0], B[0], k), y, hiL(A[2], B[2], k));
            m.rotation.set(k * 5.2, i * 1.4, k * 3.1);
            m.scale.setScalar((1.05 + .55 * k) * Math.min(1, hiBat(k / .2)));
          });
          if (S.lanDien !== lan) return;
          H.no(q.noi('tam').toArray(), 'doc', { n: 24, luc: 3.4, len: 3.0 });
          H.L.s('vung', B, 1.85, { l: 2.2, mau: '#521875', mau2: '#b8ff5e', cong: .12, op: .88 });
          cam.rung(.14);
          tr.push(c.trung(i));
          await H._chay(320, (t, k) => {
            if (!m) return;
            const s = 1.6 * (k > .55 ? 1 - (k - .55) / .45 : 1);
            m.scale.set(Math.max(.001, s * 1.25), Math.max(.001, s * .72), Math.max(.001, s * 1.25));
          });
        })));
        if (S.lanDien !== lan) return;
        S.chamLai(.3, 90);
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
