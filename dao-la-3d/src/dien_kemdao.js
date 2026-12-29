// ===== Thùng Kem Dạo, Thùng Kem Mút Chiều, Xe Kem Ống Đá Muối: 5 chiêu thức 3D kèn bóp, hơi đá, que kem, núi đá bào, ống kem đá muối =====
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

  DIEN.kemdao = {
    // 1. Bóp Kèn Te Te: chiếc kèn bóp đồng bóng đỏ (dc_kenkem) phồng to trước mũi, bóp 2 nhịp "te te!" bắn sóng băng xanh lam vào địch!
    async kemdao_bopken(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        const ken = tao(S, 'dc_kenkem', ms);
        const kx = pA[0] + Math.sin(f) * 1.05, kz = pA[2] + Math.cos(f) * 1.05;
        a.dong({ goc: bep(.88), tayT: { s: [.72, 1.25, 1.25] } }, 120);
        await H._chay(280, (t, k) => {
          if (!ken || S.lanDien !== lan) return;
          const sq = 1 + .22 * Math.sin(k * Math.PI * 4);
          ken.position.set(kx, pA[1] + .15, kz);
          ken.rotation.set(0, f, 0);
          ken.scale.set(1.25 * sq, 1.25 * sq, 1.25 / sq);
        });
        if (S.lanDien !== lan) return;
        // 3 vòng sóng lạnh xanh băng + tia tinh thể phóng từ loa kèn thẳng tới địch!
        for (let i = 0; i < 3; i++) {
          H._cho(i * 68).then(() => {
            if (S.lanDien !== lan) return;
            const u = .18 + i * .34;
            const px = hiL(kx, pQ[0], u), py = hiL(pA[1] + .15, pQ[1], u), pz = hiL(kz, pQ[2], u);
            H.vong([px, py, pz], '#4ad4fa', .62 + i * .26, { dung: 1, ms: 260, gan: .2 });
            H.tan([px, py, pz], HM.bang, 4, { r: .3, v: 1.0, len: 1.0 });
          });
        }
        await wait(230); if (S.lanDien !== lan) return;
        H.no(pQ, 'bang', { n: 18, luc: 2.6, len: 2.5 });
        cam.rung(.08);
        const tr = c.trung();
        await H._chay(150, (t, k) => { if (ken) ken.scale.setScalar(Math.max(.001, 1.25 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Mở Nắp Hơi Đá: bật tung nắp thùng kem phả luồng sương băng giá đặc quánh đóng băng chân địch kèm chùm que kem lạnh!
    async kemdao_phahoi(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pA = a.noi('dinh').toArray(), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        // bật tung nắp thùng + hơi lạnh phồng cực đại
        a.dong({ goc: bep(.84), nap: { r: [-68, 0, 0], p: [0, .16, -.08] }, hoi: { s: 2.2 } }, 180, 'back');
        H.khoi2(pA, 7, { mau: '#4ad4fa', mau2: '#f2feff', r: .65, op: .62, len: .8 });
        await wait(160); if (S.lanDien !== lan) return;
        // luồng hơi đá + tinh thể băng bay cuộn từ miệng thùng bọc kín mục tiêu
        const que = tao(S, 'dc_quekem', ms);
        await H._chay(340, (t, k) => {
          if (S.lanDien !== lan) return;
          const px = hiL(pA[0], pQ[0], k), py = hiL(pA[1] - .15, pQ[1], k) + Math.sin(k * Math.PI) * .35, pz = hiL(pA[2], pQ[2], k);
          if (que) { que.position.set(px, py, pz); que.rotation.set(k * 7, f, k * 5); que.scale.setScalar(1.05 * Math.min(1, hiBat(k / .25))); }
          H.L.h('khoi', [px, py, pz], [h2R(-.5, .5), h2R(-.2, .6), h2R(-.5, .5)], { w: .48, lon: [.5, 1.4], l: .48, mau: '#4ad4fa', mau2: '#f4feff', cong: .25, op: .56 });
          if (Math.random() < .6) H.L.h('tinh', [px, py, pz], [h2R(-1.5, 1.5), h2R(.5, 2), h2R(-1.5, 1.5)], { w: .12, h: .28, g: 7, l: .4, mau: '#4ad4fa', mau2: '#ffffff', cong: .5 });
        });
        if (S.lanDien !== lan) return;
        H.no(pQ, 'bang', { n: 22, luc: 3.0, len: 2.6 });
        H.vong(pQ, '#4ad4fa', 1.45, { dung: 1, ms: 300, gan: .25 });
        cam.rung(.1);
        const tr = c.trung();
        await H._chay(150, (t, k) => { if (que) que.scale.setScalar(Math.max(.001, 1.05 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Gió Kem Lùa Ngõ: cơn gió lạnh xanh băng thổi lùa qua cả đội địch cuốn theo chùm que kem cốm-dâu-đậu (dc_quekem) xoay tít!
    async kemdao_giolanh(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g), f = w * RAD;
        cam.nhich({ ve: g, k: .34, gan: 1.08 }, 340);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        a.dong({ goc: bep(1.12), nap: { r: [-58, 0, 0], p: [0, .14, -.06] }, hoi: { s: 2.0 } }, 180, 'back');
        const ques = [0, 1, 2, 3].map(() => tao(S, 'dc_quekem', ms));
        const A = a.noi('tam').toArray();
        const tr = [], da = new Set();
        await H._chay(560, (t, k) => {
          if (S.lanDien !== lan) return;
          ques.forEach((m, i) => {
            if (!m) return;
            const u = clamp((k - i * .08) / .76, 0, 1);
            const px = hiL(A[0], g.x + Math.sin(f) * 1.4, u) + Math.cos(u * 11 + i * 1.6) * .85;
            const py = .65 + Math.sin(u * 9 + i * 1.4) * .55 + u * .3;
            const pz = hiL(A[2], g.z + Math.cos(f) * 1.4, u) + Math.sin(u * 11 + i * 1.6) * .85;
            m.position.set(px, py, pz);
            m.rotation.set(u * 11, u * 8 + i, u * 6);
            m.scale.setScalar(Math.max(.001, 1.05 * Math.sin(u * Math.PI)));
            if (Math.random() < .55) H.L.h('khoi', [px, py, pz], [Math.sin(f) * 2.2, .3, Math.cos(f) * 2.2], { w: .4, lon: [.5, 1.3], l: .42, mau: i % 2 ? '#4ad4fa' : '#4cccb5', mau2: '#f2feff', op: .48 });
          });
          ds.forEach((q, i) => {
            if (da.has(q) || k < .38 + i * .12) return;
            da.add(q);
            H.no(q.noi('tam').toArray(), 'bang', { n: 16, luc: 2.6, len: 2.4 });
            cam.rung(.08);
            tr.push(c.trung(i));
          });
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Đổ Thùng Đá Bào (ULT cả đội địch): bật tung nắp hất cả NGỌN NÚI ĐÁ BÀO khổng lồ (dc_dabao) đổ ập đè bẹp & đẩy lùi cả đội địch!
    async kemdao_dongthung(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g);
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.78), nap: { r: [-76, 0, 0], p: [0, .24, -.12] }, hoi: { s: 2.6 } }, 320);
        H.khoi2(a.noi('dinh').toArray(), 9, { mau: '#4ad4fa', mau2: '#f4feff', r: .9, op: .68, len: 1.5 });
        await wait(420); if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, .9, g.z], bo: [a, ...ds], xa: 9.8, goc: a.side ? -38 : -30, cao: 20 }, 400);
        // 3 ngọn núi đá bào + tinh thể băng rơi ầm ầm từ trên trời xuống từng địch!
        const tr = [];
        await Promise.all(ds.map((q, i) => wait(i * 105).then(async () => {
          if (S.lanDien !== lan) return;
          const m = tao(S, 'dc_dabao', ms);
          await H._chay(340, (t, k) => {
            if (!m || S.lanDien !== lan) return;
            const e = k * k;
            m.position.set(q.nha.x, hiL(5.2, .02, e), q.nha.z);
            m.rotation.y = i * 1.3 + k * 2.2;
            m.scale.setScalar(1.38 * Math.min(1, hiBat(k / .25)));
          });
          if (S.lanDien !== lan) return;
          H.no(q.noi('tam').toArray(), 'bang', { n: 24, luc: 3.6, len: 3.2 });
          H.vong([q.nha.x, .8, q.nha.z], '#4ad4fa', 1.85, { dung: 1, ms: 340, gan: .25 });
          S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, 1.1);
          cam.rung(.16);
          tr.push(c.trung(i));
          await H._chay(300, (t, k) => { if (m) m.scale.setScalar(Math.max(.001, 1.38 * (k > .5 ? 1 - (k - .5) / .5 : 1))); });
        })));
        if (S.lanDien !== lan) return;
        S.chamLai(.28, 100);
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Kem Ống Đập Đá (ULT 1 mục tiêu): xoay tụ băng muối rồi phóng ỐNG KEM INOX KHỔNG LỒ (dc_ongkem) lao như tên lửa băng xuyên tan mục tiêu!
    async kemdao_kemong(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pQ = q.noi('tam').toArray();
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.82), nap: { r: [-66, 0, 0], p: [0, .2, -.1] }, hoi: { s: 2.3 } }, 280);
        const ong = tao(S, 'dc_ongkem', ms);
        const sP = [a.nha.x + Math.sin(f) * .6, 1.75, a.nha.z + Math.cos(f) * .6];
        await H._chay(420, (t, k) => {
          if (!ong || S.lanDien !== lan) return;
          const e = hiBat(k);
          ong.position.set(sP[0], sP[1] + Math.sin(k * 10) * .12, sP[2]);
          ong.rotation.set(.12, f, k * 8);
          ong.scale.setScalar(Math.max(.001, 1.85 * e));
          if (Math.random() < .5) H.tan(sP, HM.bang, 2, { r: .65, v: .4, len: 1.6, cuon: 5 });
        });
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [pQ[0], .95, pQ[2]], bo: [a, q], xa: 7.4, goc: a.side ? -34 : -24, cao: 14 }, 360);
        // Phóng ống kem inox xoáy tít thẳng vào tim mục tiêu!
        await H._chay(270, (t, k) => {
          if (!ong || S.lanDien !== lan) return;
          const e = k * k;
          const px = hiL(sP[0], pQ[0], e), py = hiL(sP[1], pQ[1], e), pz = hiL(sP[2], pQ[2], e);
          ong.position.set(px, py, pz);
          ong.rotation.set(.15, f, k * 14);
          H.L.h('tinh', [px, py, pz], [h2R(-1.5, 1.5), h2R(.5, 2), h2R(-1.5, 1.5)], { w: .12, h: .28, g: 6, l: .36, mau: '#4ad4fa', mau2: '#ffffff', cong: .5 });
        });
        if (S.lanDien !== lan) return;
        S.chamLai(.22, 110);
        H.no(pQ, 'bang', { n: 28, luc: 4.0, len: 3.5 });
        H.vong(pQ, '#4ad4fa', 2.2, { dung: 1, ms: 340, gan: .25 });
        H.vet(pQ, [a.s, -.2, 0], '#f2feff', { to: 1.45 });
        S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, 1.3);
        cam.rung(.2);
        const tr = c.trung();
        await H._chay(200, (t, k) => { if (ong) ong.scale.setScalar(Math.max(.001, 1.85 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
