// ===== Tàu Leng Keng, Tàu Sắt Bờ Hồ, Tàu Đêm Sáng Đèn: 5 chiêu thức 3D độc nhất dùng chuông tàu, đường ray, biển bến tàu =====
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
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .12);
  };

  DIEN.taudien = {
    // 1. Gõ Chuông Leng Keng: chuông đồng lớn hiện trước mũi tàu, lắc leng keng tung sóng âm ánh thép + tia điện mài ray
    async taudien_chuong(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), pA = a.noi('tam'), pQ = q.noi('tam');
        cam.nhich({ ve: q, k: .32, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        a.dong({ goc: bep(.84), chuong: { r: [0, 0, -32], s: 1.35 }, than: { r: [-10, 0, 0] } }, 140);
        const ch = tao(S, 'dc_chuongtau', ms);
        const f = w * RAD, cx = pA.x + Math.sin(f) * 1.15, cz = pA.z + Math.cos(f) * 1.15;
        await H._chay(220, (t, k) => {
          if (!ch || S.lanDien !== lan) return;
          ch.position.set(cx, 1.35 + .22 * Math.sin(k * Math.PI), cz);
          ch.rotation.set(0, f, Math.sin(k * 18) * .48);
          ch.scale.setScalar(1.2 * Math.min(1, hiBat(k / .4)));
        });
        if (S.lanDien !== lan) return;
        // 3 vòng sóng chuông ánh thép-vàng lao thẳng vào mục tiêu
        a.dong({ goc: bep(1.12), chuong: { r: [0, 0, 36], s: 1.45 }, than: { r: [12, 0, 0] } }, 90, 'back');
        for (let i = 0; i < 3; i++) {
          const t0 = i * 75;
          H._cho(t0).then(() => {
            if (S.lanDien !== lan) return;
            H.vong([hiL(cx, pQ.x, .18 + i * .26), hiL(1.3, pQ.y, .18 + i * .26), hiL(cz, pQ.z, .18 + i * .26)], i === 1 ? '#ffca18' : '#7d99b0', .78 + i * .24, { dung: 1, ms: 260, gan: .2 });
          });
        }
        await H._chay(280, (t, k) => {
          if (!ch || S.lanDien !== lan) return;
          ch.position.set(hiL(cx, pQ.x, k * .45), hiL(1.4, pQ.y + .2, k * .45), hiL(cz, pQ.z, k * .45));
          ch.rotation.set(0, f, Math.sin(t * .055) * .65 * (1 - k * .4));
          ch.scale.setScalar(Math.max(.001, 1.2 * (k > .7 ? 1 - (k - .7) / .3 : 1)));
        });
        if (S.lanDien !== lan) return;
        H.no(pQ, 'sat', { n: 18, luc: 2.8, len: 2.6 });
        H.tia(pQ.toArray(), HM.dien, 8, { v: 7, g: 2 });
        H.vong(pQ.toArray(), '#7d99b0', 1.35, { dung: 1, ms: 280, gan: .25 });
        cam.rung(.09);
        const tr = c.trung();
        await Promise.all([tr, wait(220)]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Xẹt Dây Điện: đường ray sắt mọc dưới chân địch, cần lấy điện tàu phóng hồ quang nhảy chuỗi qua 2 địch
    async taudien_xetdien(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g);
        cam.nhich({ ve: g, k: .34, gan: 1.08 }, 340);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 140);
        a.dong({ goc: bep(.86), can: { r: [-18, 0, 0], s: 1.25 }, tia: { s: 1.8 } }, 180);
        const rays = ds.map(q => ({ q, m: tao(S, 'dc_ray', ms) }));
        await H._chay(240, (t, k) => {
          const e = hiBat(k);
          for (const { q, m } of rays) {
            if (!m) continue;
            m.position.set(q.nha.x, hiL(-.25, .02, e), q.nha.z);
            m.rotation.y = w * RAD;
            m.scale.setScalar(Math.max(.001, 1.08 * e));
          }
        });
        if (S.lanDien !== lan) return;
        // tia hồ quang cao thế từ cần tàu nhảy sang từng địch
        const dinh = a.noi('dinh').toArray(); dinh[1] += .25;
        let truoc = dinh;
        const tr = [];
        for (let i = 0; i < ds.length; i++) {
          if (S.lanDien !== lan) return;
          const q = ds[i], pQ = q.noi('tam').toArray();
          H.set2(truoc, pQ, { ms: 260, day: .2, lech: .28, mau: ['#7d99b0', '#eef6fc'], nhanh: 1 });
          H.set2(truoc, pQ, { ms: 240, day: .13, lech: .42, mau: HM.dien });
          await wait(110);
          if (S.lanDien !== lan) return;
          H.no(pQ, 'sat', { n: 16, luc: 2.6, len: 2.5 });
          H.luoiSan([q.nha.x, 0, q.nha.z], 1.4, .65);
          cam.rung(.1);
          tr.push(c.trung(i));
          truoc = pQ;
          await wait(110);
        }
        await H._chay(200, (t, k) => {
          for (const { m } of rays) if (m) m.scale.setScalar(Math.max(.001, 1.08 * (1 - k)));
        });
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Đón Lên Toa: biển bến tàu Hà Nội + đoạn ray bật lên cạnh đồng đội, tàu lướt đón kéo đồng đội lên đầu hàng chờ
    async taudien_lenben(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const tgt = q || a;
        cam.nhich({ ve: tgt, k: .38, gan: 1.18 }, 340);
        const bien = tao(S, 'dc_bientau', ms), ray = tao(S, 'dc_ray', ms);
        const bx = tgt.nha.x - a.s * .78, bz = tgt.nha.z - .65;
        await H._chay(280, (t, k) => {
          const e = hiBat(k);
          if (bien) { bien.position.set(bx, hiL(-.9, 0, e), bz); bien.rotation.y = a.nha.yaw * RAD; bien.scale.setScalar(Math.max(.001, 1.05 * e)); }
          if (ray) { ray.position.set(tgt.nha.x, .02, tgt.nha.z); ray.rotation.y = a.nha.yaw * RAD; ray.scale.setScalar(Math.max(.001, 1.15 * e)); }
        });
        if (S.lanDien !== lan) return;
        // Tàu rung chuông đón khách: luồng sáng tốc độ xanh-bạc và tia vàng cuộn quanh đồng đội
        a.dong({ goc: bep(1.12), chuong: { r: [0, 0, 28], s: 1.3 }, than: { r: [-8, 0, 0] } }, 140, 'back');
        if (tgt !== a) tgt.nhay(.42, 320);
        H.vong(tgt.noi('tam').toArray(), '#7d99b0', 1.3, { dung: 1, ms: 340, gan: .2 });
        H.tan([tgt.nha.x, .3, tgt.nha.z], HM.sat, 14, { r: .95, v: .4, len: 2.2, cuon: 6 });
        H.tan([tgt.nha.x, .3, tgt.nha.z], HM.dien, 10, { r: .8, v: .3, len: 2.0, cuon: -5 });
        const tr = c.trung();
        await wait(340);
        if (S.lanDien !== lan) return;
        await H._chay(200, (t, k) => {
          if (bien) bien.scale.setScalar(Math.max(.001, 1.05 * (1 - k)));
          if (ray) ray.scale.setScalar(Math.max(.001, 1.15 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Chạy Qua Phố Cổ (ULT đội): trải cả tuyến đường ray + 2 biển bến phố cổ, tàu phóng vút qua cả đội rải ánh đèn & tốc độ!
    async taudien_chayngang(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds);
        S.toi(.72, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 12, y: .25 }, 360);
        a.dong({ goc: bep(.82), chuong: { r: [0, 0, -34], s: 1.45 }, tia: { s: 2.0 } }, 260);
        H.tan(a.noi('tam').toArray(), HM.sat, 16, { r: 1.2, v: .3, len: 2.0, cuon: 5 });
        await wait(340);
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, .9, g.z], bo: ds, xa: 9.2, goc: a.side ? -42 : -28, cao: 19 }, 400);
        // trải 3 đoạn đường ray nối liền trước đội + 2 biển bến phố cổ hai đầu
        const rails = [-2.0, 0, 2.0].map(dz => ({ dz, m: tao(S, 'dc_ray', ms) }));
        const b1 = tao(S, 'dc_bientau', ms), b2 = tao(S, 'dc_bientau', ms);
        const rx = g.x + a.s * .55;
        await H._chay(300, (t, k) => {
          const e = hiBat(k);
          for (const { dz, m } of rails) if (m) { m.position.set(rx, .02, g.z + dz); m.rotation.y = 0; m.scale.setScalar(Math.max(.001, 1.15 * e)); }
          if (b1) { b1.position.set(rx + a.s * .85, hiL(-.9, 0, e), g.z - 2.3); b1.rotation.y = a.nha.yaw * RAD; b1.scale.setScalar(Math.max(.001, 1.05 * e)); }
          if (b2) { b2.position.set(rx + a.s * .85, hiL(-.9, 0, e), g.z + 2.3); b2.rotation.y = a.nha.yaw * RAD; b2.scale.setScalar(Math.max(.001, 1.05 * e)); }
        });
        if (S.lanDien !== lan) return;
        // Tàu phóng dọc theo tuyến ray qua từng đồng đội!
        const z0 = g.z - 3.2, z1 = g.z + 3.2;
        await a.di({ x: rx, z: z0, yaw: 0 }, 200, { cao: .3 });
        if (S.lanDien !== lan) return;
        const da = new Set();
        await H._chay(560, (t, k) => {
          if (S.lanDien !== lan) return;
          const z = hiL(z0, z1, k);
          a.g.position.set(rx, .08 + Math.abs(Math.sin(k * 22)) * .05, z);
          a.yaw = 0;
          if (Math.random() < .65) H.tia([rx, .25, z], HM.sat, 2, { v: 5, g: 4 });
          if (Math.random() < .5) H.tia([rx, 1.1, z], HM.dien, 2, { v: 4, g: 1 });
          for (const q of ds) {
            if (da.has(q) || Math.abs(q.nha.z - z) > .95) continue;
            da.add(q);
            H.vong(q.noi('tam').toArray(), '#7d99b0', 1.35, { dung: 1, ms: 340, gan: .2 });
            H.tan([q.nha.x, .3, q.nha.z], HM.dien, 12, { r: .9, v: .4, len: 2.3, cuon: 5 });
            if (q !== a) q.nhay(.38, 300);
          }
        });
        if (S.lanDien !== lan) return;
        await a.veNha(220, .14);
        if (S.lanDien !== lan) return;
        const tr = c.trung();
        await wait(240);
        await H._chay(200, (t, k) => {
          for (const { m } of rails) if (m) m.scale.setScalar(Math.max(.001, 1.15 * (1 - k)));
          if (b1) b1.scale.setScalar(Math.max(.001, 1.05 * (1 - k)));
          if (b2) b2.scale.setScalar(Math.max(.001, 1.05 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Toàn Tuyến Chập Điện (ULT cả đội địch): trải tuyến đường ray sắt đâm xuyên sân địch, phóng điện cao thế dọc ray nổ toàn tuyến!
    async taudien_luongdien(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g);
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.2, goc: a.side ? -68 : 26, cao: 11, y: .28 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.8), can: { r: [-20, 0, 0], s: 1.38 }, tia: { s: 2.4 }, chuong: { r: [0, 0, -28] } }, 320);
        H.luoiSan(a.noi('chan').toArray(), 1.6, .8);
        H.D.chop(a.noi('dinh').toArray(), '#c8e4ff', 20, 420);
        await wait(440);
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [g.x, .85, g.z], bo: [a, ...ds], xa: 9.8, goc: a.side ? -36 : -32, cao: 20 }, 420);
        // 4 đoạn ray trồi nối liên tiếp dọc đội hình địch + cần tàu phóng hồ quang cực đại xuống đường ray
        const rails = ds.map(q => ({ q, m: tao(S, 'dc_ray', ms) }));
        await H._chay(280, (t, k) => {
          const e = hiBat(k);
          for (const { q, m } of rails) if (m) { m.position.set(q.nha.x, hiL(-.3, .02, e), q.nha.z); m.rotation.y = w * RAD; m.scale.setScalar(Math.max(.001, 1.3 * e)); }
        });
        if (S.lanDien !== lan) return;
        const dinh = a.noi('dinh').toArray(); dinh[1] += .3;
        const tr = [];
        for (let i = 0; i < ds.length; i++) {
          if (S.lanDien !== lan) return;
          const q = ds[i], pQ = q.noi('tam').toArray();
          H.set2(dinh, pQ, { ms: 380, day: .26, lech: .34, mau: ['#7d99b0', '#eef6fc'], nhanh: 1 });
          H.set2(i > 0 ? ds[i - 1].noi('tam').toArray() : dinh, pQ, { ms: 340, day: .18, lech: .36, mau: HM.dien });
          H.set(q.noi('chan').toArray(), { cao: 3.4 });
          await wait(115);
          if (S.lanDien !== lan) return;
          H.no(pQ, 'sat', { n: 22, luc: 3.4, len: 3.0 });
          H.luoiSan([q.nha.x, 0, q.nha.z], 1.85, .95);
          S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, .95);
          cam.rung(.16);
          tr.push(c.trung(i));
        }
        S.chamLai(.28, 100);
        await wait(240);
        await H._chay(220, (t, k) => { for (const { m } of rails) if (m) m.scale.setScalar(Math.max(.001, 1.3 * (1 - k))); });
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
