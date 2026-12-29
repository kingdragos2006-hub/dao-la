// ===== Thúng Chai, Thuyền Mắt, Ghe Chợ Nổi: màn diễn 3D riêng phân biệt rõ Dáng Ngửa (D1) và Dáng Úp (D2), kèm cú lộn vòng 180° khi Úp Thúng! =====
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

  DIEN.thung = {
    // 1. Mái Chèo: Dáng Ngửa vung mái chèo tạt sóng mạnh; Dáng Úp xoay tròn mai thúng bọc khiên nước lao húc!
    async maicheo(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], up = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const b = a.truoc(q, 1.3), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        if (!up) {
          const cheo = tao(S, 'dc_maicheo', ms);
          await a.di(b, 260, { cao: .35, ease: 'in' });
          if (S.lanDien !== lan) return;
          await H._chay(240, (t, k) => {
            if (!cheo || S.lanDien !== lan) return;
            const p = a.noi('tam'), f = a.yaw * RAD;
            cheo.position.set(p.x + Math.sin(f) * .65, p.y + .25, p.z + Math.cos(f) * .65);
            cheo.rotation.set(0, f - 1.1 + k * 2.4, .5);
            cheo.scale.setScalar(1.32 * Math.min(1, hiBat(k / .25)));
          });
          if (S.lanDien !== lan) return;
          H.nuocVo(pQ, 1.35, 1);
          H.vet(pQ, [a.s, -.3, 0], '#48b8f5', { to: 1.25 });
          cam.rung(.1);
          const tr = c.trung();
          await H._chay(140, (t, k) => { if (cheo) cheo.scale.setScalar(Math.max(.001, 1.32 * (1 - k))); });
          await a.veNha(280, .3);
          await tr;
        } else {
          // DÁNG ÚP: xoay tít mai thúng bọc hào quang nước lao tới húc văng địch!
          await Promise.all([
            a.di(b, 280, { cao: .25, ease: 'in' }),
            H._chay(280, (t, k) => { if (S.lanDien === lan) a.ng[1] = k * 720; }),
          ]);
          a.ng[1] = 0;
          if (S.lanDien !== lan) return;
          H.nuocVo(pQ, 1.5, 1);
          H.vong(pQ, '#34bce8', 1.5, { dung: 1, ms: 280, gan: .25 });
          cam.rung(.12);
          const tr = c.trung();
          await wait(140);
          await a.veNha(280, .3);
          await tr;
        }
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Úp Thúng: nhảy vọt lên không, LỘN NGƯỢC 180° lật úp (hoặc lật ngửa lại) rơi đánh ầm xuống mặt sóng, toả vòng khiên nước (D2) hoặc luồng gió tăng tốc (D1) cho cả đội!
    async upthung(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], sangUp = a.dang !== 2; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: a, k: .45, gan: 1.25 }, 320);
        a.nhun(.78, 120); await wait(120); if (S.lanDien !== lan) return;
        a.di({ x: a.nha.x, z: a.nha.z, y: 0 }, 420, { cao: 1.25, ease: 'io' });
        let daLat = 0;
        const trP = [];
        await H._chay(420, (t, k) => {
          if (S.lanDien !== lan) return;
          // cú lộn vòng rõ nét trước khi đóng bộ dáng mới!
          a.ng[2] = k < .5 ? k * 360 : (1 - k) * 360;
          if (!daLat && k >= .5) {
            daLat = 1;
            trP.push(c.trung()); // kích hoạt e.t === 'dang' -> lật thân sang Dáng Úp (hoặc Dáng Ngửa)!
          }
        });
        a.ng[2] = 0;
        if (S.lanDien !== lan) return;
        // Rơi ầm xuống sóng: tung vương miện nước + hiệu ứng đội!
        H.nuocVo(a.noi('chan').toArray(), 1.6, 1);
        cam.rung(.14);
        for (const q of ds) {
          if (sangUp) H.khien(q.noi('chan'), '#48b2f0', { beo: q.diem.beo * .95, cao: q.diem.cao * .85 });
          else H.tan([q.nha.x, .3, q.nha.z], HM.gio, 12, { r: .9, v: .5, len: 2.2, cuon: 6 });
        }
        await Promise.all(trP);
        await wait(160);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Lắc Thúng: D1 (Ngửa) lắc mạnh hất sóng nước tung toé khắp đội địch; D2 (Úp) dựng chiếc thúng lớn che trời hồi máu & bọc khiên cả đội!
    async lacthung(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], up = c.dang === 2 || a.dang === 2; c.va = false;
      try {
        const g = tam(ds);
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);
        if (!up) {
          // DÁNG NGỬA: lao ra giữa sân lắc thúng điên cuồng tạo vòng sóng nước tạt trúng toàn bộ đội địch
          const mid = { x: (a.nha.x + g.x) / 2, z: (a.nha.z + g.z) / 2, yaw: a.huongToi(g) };
          await a.di(mid, 280, { cao: .45, ease: 'io' });
          if (S.lanDien !== lan) return;
          await H._chay(340, (t, k) => {
            if (S.lanDien !== lan) return;
            a.ng[2] = Math.sin(k * Math.PI * 6) * 26;
            if (Math.random() < .65) H.L.h('giot', [mid.x, .6, mid.z], [h2R(-3, 3), h2R(1.5, 3.8), h2R(-3, 3)], { w: .11, h: .22, g: 10, l: .45, mau: '#248ae0', mau2: '#ffffff' });
          });
          a.ng[2] = 0;
          if (S.lanDien !== lan) return;
          const tr = [];
          ds.forEach((q, i) => {
            H.nuocVo(q.noi('tam').toArray(), 1.35, 1);
            tr.push(c.trung(i));
          });
          cam.rung(.12);
          await wait(140);
          await a.veNha(300, .4);
          await Promise.all(tr);
        } else {
          // DÁNG ÚP: úp thúng khổng lồ (dc_thung) lơ lửng che chở trên đầu cả đội rải bọt biển hồi phục!
          const m = tao(S, 'dc_thung', ms);
          await H._chay(420, (t, k) => {
            if (!m || S.lanDien !== lan) return;
            const e = hiBat(Math.min(1, k * 2.2));
            m.position.set(g.x, 2.0 + Math.sin(k * 9) * .15, g.z);
            m.rotation.set(0, k * 5, Math.PI); // thúng úp ngược trên đầu cả đội!
            m.scale.setScalar(Math.max(.001, 1.55 * e));
          });
          if (S.lanDien !== lan) return;
          for (const q of ds) {
            H.hoiMau(q.noi('chan'), { beo: q.diem.beo, mau: '#248ae0' });
            H.khien(q.noi('chan'), '#48b2f0', { beo: q.diem.beo * .95, cao: q.diem.cao * .85 });
          }
          const tr = c.trung();
          await H._chay(200, (t, k) => { if (m) m.scale.setScalar(Math.max(.001, 1.55 * (1 - k))); });
          await tr;
        }
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
