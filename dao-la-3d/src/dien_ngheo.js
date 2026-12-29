// ===== Nghé Đầm, Trâu Đầm, Trâu Cày: màn diễn 3D riêng phân biệt rõ Dáng Đằm (D1) và Dáng Cày (D2) =====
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
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .16);
  };

  DIEN.ngheo = {
    // 1. Húc Nhẹ: D1 (Đằm) húc bùn bắn nước mát; D2 (Cày) cúi sừng rực đỏ lao húc nứt đất tung bụi nóng!
    async hucnhe(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], cay = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const b = a.truoc(q, 1.18), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.dong({ goc: bep(.82), dau: { r: [cay ? 36 : 16, 0, 0] }, than: { r: [cay ? 14 : 6, 0, 0] } }, 140);
        if (cay) H.bui(a.noi('chan').toArray(), 8);
        await wait(120); if (S.lanDien !== lan) return;
        await a.di(b, cay ? 200 : 260, { cao: cay ? .18 : .35, ease: 'in' });
        if (S.lanDien !== lan) return;
        a.dong({ goc: bep(1.12), dau: { r: [-24, 0, 0] }, than: { r: [-8, 0, 0] } }, 80, 'back');
        if (cay) {
          H.no(pQ, 'dat', { n: 22, luc: 3.2, len: 2.8 });
          H.tia(pQ, ['#ff6a24', '#fff2a6'], 10, { v: 7, g: 3 });
          H.vet(pQ, [a.s, .35, 0], '#ff7a2c', { to: 1.35 });
          S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, 1.0);
        } else {
          H.nuocVo(pQ, 1.15, 1);
          H.no(pQ, 'dat', { n: 12, luc: 2.0, len: 2.0 });
        }
        cam.rung(cay ? .14 : .08);
        const tr = c.trung();
        await wait(160);
        await a.veNha(280, .25);
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Đằm Bùn: giậm mạnh đổi giữa Dáng Đằm (tắm nước bùn mát bọc khiên) <-> Dáng Cày (cúi sừng rực khí đất nóng cào nứt sân)!
    async dambun(c) {
      const { a, H, S, cam } = c, lan = S.lanDien, ms = [], sangCay = a.dang !== 2; c.va = false;
      try {
        cam.nhich({ ve: a, k: .46, gan: 1.28 }, 320);
        a.dong({ goc: bep(.78), dau: { r: [-18, 0, 0] }, tayP: { r: [-45, 0, 0] } }, 160);
        await wait(160); if (S.lanDien !== lan) return;
        // Giậm chân cực mạnh xuống sân -> kích hoạt e.t === 'dang' biến đổi dáng ngay tức thì!
        a.dong({ goc: { s: [1.24, .76, 1.24] }, dau: { r: [sangCay ? 34 : 6, 0, 0] }, tayP: { r: [24, 0, 0] } }, 90, 'in');
        await wait(70); if (S.lanDien !== lan) return;
        const g = a.noi('chan').toArray();
        if (sangCay) {
          H.no(a.noi('tam').toArray(), 'dat', { n: 22, luc: 3.2, len: 2.8 });
          H.tia(a.noi('tam').toArray(), ['#ff6a24', '#fff2a6'], 12, { v: 6.5, g: 2 });
          H.vong(a.noi('tam').toArray(), '#e85a24', 1.65, { dung: 1, ms: 320, gan: .25 });
          S.canh.gach && S.canh.gach(g[0], g[2], 1.2);
        } else {
          H.nuocVo(g, 1.5, 1);
          H.khien(g, '#48b2f0', { beo: a.diem.beo * .95, cao: a.diem.cao * .85 });
        }
        cam.rung(.14);
        const tr = c.trung();
        await Promise.all([tr, wait(240)]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Nước Mát:
    // - D1 (Đằm — hồi cả đội): lắc lá sen rải làn mưa nước mát thanh lọc hồi sức cho cả đội!
    // - D2 (Cày — quét cả đội địch): giậm lưỡi cày đất (dc_luoicay) cào tung sóng đất đá nóng rực qua toàn bộ đội địch!
    async nuocmat(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], cay = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);
        if (!cay) {
          a.dong({ goc: bep(1.12), dau: { r: [-20, 0, 0] }, lasen: { r: [-20, 0, 22] } }, 180, 'back');
          await wait(160); if (S.lanDien !== lan) return;
          for (const q of ds) {
            const p = q.noi('dinh').toArray();
            for (let i = 0; i < 8; i++) H.L.h('giot', [p[0] + h2R(-.5, .5), p[1] + h2R(.4, 1.0), p[2] + h2R(-.5, .5)], [0, -1.8, 0], { w: .09, h: .18, g: 8, l: .52, mau: '#38b4f0', mau2: '#ffffff' });
            H.hoiMau(q.noi('chan'), { beo: q.diem.beo, mau: '#248ae0' });
            if (q !== a) q.nhay(.32, 280);
          }
          const tr = c.trung();
          await Promise.all([tr, wait(280)]);
        } else {
          // DÁNG CÀY: đẩy lưỡi cày đất lướt ầm ầm xới tung đất đá quét qua cả đội địch!
          const w = a.huongToi(g), f = w * RAD;
          a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
          const cayM = tao(S, 'dc_luoicay', ms);
          const A = [a.nha.x + Math.sin(f) * .8, .08, a.nha.z + Math.cos(f) * .8];
          const tr = [], da = new Set();
          await H._chay(480, (t, k) => {
            if (S.lanDien !== lan) return;
            const px = hiL(A[0], g.x + Math.sin(f) * 1.4, k), pz = hiL(A[2], g.z + Math.cos(f) * 1.4, k);
            if (cayM) { cayM.position.set(px, .06, pz); cayM.rotation.set(0, f, 0); cayM.scale.setScalar(1.45 * Math.min(1, hiBat(k / .2))); }
            if (Math.random() < .75) H.bui([px, .05, pz], 2);
            ds.forEach((q, i) => {
              if (da.has(q) || k < .32 + i * .14) return;
              da.add(q);
              H.no(q.noi('tam').toArray(), 'dat', { n: 18, luc: 3.0, len: 2.6 });
              S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, .9);
              cam.rung(.11);
              tr.push(c.trung(i));
            });
          });
          if (S.lanDien !== lan) return;
          for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
          await H._chay(160, (t, k) => { if (cayM) cayM.scale.setScalar(Math.max(.001, 1.45 * (1 - k))); });
          await Promise.all(tr);
        }
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
