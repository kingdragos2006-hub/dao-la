// ===== Diễn hoạt 3D hoành tráng trên sân đấu cho toàn bộ 13 vật phẩm Hành Trang (8 Quà Quê + 5 Bảo Vật Làng) =====
// Tận dụng trọn bộ 23 đạo cụ 3D Hành Trang (15 đạo cụ đất nặn + 8 mô hình GLB chuyển đổi từ tai-nguyen/3d/:
// dc_chentra, dc_chieng, dc_saovang, dc_vuongnuoc, dc_trongle, dc_daulua, dc_dencot, dc_banchu)
// kết hợp hiệu ứng điện ảnh 3D: cột lửa (cotLua), vòng sóng (vong), lưới cổ ngữ sàn (luoiSan), vũng nước (vung),
// tia năng lượng nối mục tiêu (set2), đèn rọi/chớp sáng (D.roi / D.chop) và bọt nước vương miện (nuocVo).

const dienHanhTrang = (() => {
  const { sin, cos, PI, atan2, hypot, min, max } = Math;

  const datVat = (id, sc = 1) => {
    if (!LUOI[id]) return null;
    const m = vatDat(id);
    m.scale.setScalar(sc);
    SAN.themVat(m);
    return m;
  };
  const boDS = ds => { for (const m of ds) if (m) SAN.boVat(m); };
  const tamDoi = ds => {
    if (!ds.length) return v3(0, .8, 0);
    const p = v3(); for (const c of ds) p.add(c.noi('tam'));
    return p.multiplyScalar(1 / ds.length);
  };
  const chanDoi = ds => {
    if (!ds.length) return v3(0, 0, 0);
    const p = v3(); for (const c of ds) p.add(c.noi('chan'));
    return p.multiplyScalar(1 / ds.length);
  };
  const pArr = v => v && v.isVector3 ? [v.x, v.y, v.z] : v;
  const cung = (a, b, k, cao = 1.2) => [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k + 4 * cao * k * (1 - k),
    a[2] + (b[2] - a[2]) * k,
  ];
  const chopD = (H, p, col, luc = 16, ms = 320) => { if (H.D && H.D.chop) H.D.chop(pArr(p), col, luc, ms); };
  const banTia = (H, p, mau, n = 16, v = 5.0) => {
    if (H.tia) H.tia(pArr(p), mau, n, { v, to: 1.2 });
    else H.no(p, 'trang', { n: Math.min(10, n), luc: .95, len: 1.35 });
  };
  const banTan = (H, p, mau, n = 16, r = .8, len = 1.7) => {
    if (H.tan) H.tan(pArr(p), mau, n, { r, len, to: 1.2 });
  };

  // =========================================================================
  // 8 QUÀ QUÊ (QUA): dàn dựng hoành tráng hơn với ánh sáng, sàn phát sáng & đạo cụ 3D
  // =========================================================================

  // 1. Khoai Lùi Tro — "Bới từ bếp ra, vừa thổi vừa ăn." (hồi 28% máu)
  async function q_khoai(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const bepPos = v3(pC.x + t.s * 1.18, 0, pC.z + .38);
    const daLua = datVat('dc_daulua', .001), bep = datVat('dc_bepthan', .001), khoai = datVat('dc_khoai', .001);
    const thans = [0, 1, 2, 3].map(() => datVat('dc_than', .001));
    vat.push(daLua, bep, khoai, ...thans);
    if (daLua) daLua.position.set(bepPos.x, 0, bepPos.z);
    if (bep) bep.position.copy(bepPos);
    if (khoai) khoai.position.set(bepPos.x, .35, bepPos.z);

    S.cam.nhich({ ve: t, gan: 1.16, k: .34 }, 260);
    if (H.luoiSan) H.luoiSan([bepPos.x, .03, bepPos.z], 1.45, .95, { mau: '#ff8a24', mau2: '#fff2b0' });
    chopD(H, [bepPos.x, .7, bepPos.z], '#ff9c38', 15, 360);
    if (H.luaLen) H.luaLen([bepPos.x, .25, bepPos.z], 10, { r: .5, to: 1.05, len: 1.3, mau: '#ff701e', mau2: '#ffe98a' });

    await tw(260, k => {
      const e = EASE.back(k);
      if (daLua) daLua.scale.setScalar(max(.001, 1.35 * e));
      if (bep) bep.scale.setScalar(max(.001, 1.05 * e));
      thans.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * .5 + k * 3.1;
        m.position.set(bepPos.x + cos(a) * .56 * k, .26 + sin(k * PI) * .52, bepPos.z + sin(a) * .56 * k);
        m.rotation.set(k * 5, a, k * 4);
        m.scale.setScalar(max(.001, .46 * e));
      });
      if (khoai) {
        khoai.position.set(bepPos.x, .42 + k * 1.05, bepPos.z);
        khoai.scale.setScalar(max(.001, 1.2 * e));
        khoai.rotation.y = k * 3.8;
      }
    });
    if (H.khoi2) H.khoi2([bepPos.x, .65, bepPos.z], 10, { mau: '#d9cfc2', mau2: '#fff7e6', r: .46, to: 1.05 });
    banTan(H, [bepPos.x, .85, bepPos.z], ['#ff8a2a', '#ffe88a'], 20, .65, 1.8);

    const a0 = [bepPos.x, 1.45, bepPos.z], b0 = [pT.x, pT.y + .22, pT.z];
    await tw(320, k => {
      const p = cung(a0, b0, k, .95);
      if (khoai) {
        khoai.position.set(p[0], p[1], p[2]);
        khoai.rotation.set(k * 3.5, k * 7, sin(k * PI) * .45);
        khoai.scale.setScalar(max(.001, 1.2 * (1 - k * .35)));
      }
      if (bep) bep.scale.setScalar(max(.001, 1.05 * (1 - k)));
      if (daLua) daLua.scale.setScalar(max(.001, 1.35 * (1 - k)));
      thans.forEach(m => m && m.scale.setScalar(max(.001, .46 * (1 - k))));
    }, 'io');

    S.am('heal');
    chopD(H, pT, '#ffbe44', 18, 340);
    if (H.vong) H.vong(pArr(pC), '#ffb838', 1.65, { ms: 420 });
    H.hoiMau(pC, { beo: t.diem.beo * t.to * 1.25, mau: '#ffad38' });
    if (H.loa) H.loa(pArr(pT), ['#ff9c38', '#fff6cc'], 1.55, 340);
    banTan(H, pT, ['#ff9c38', '#ffe994'], 24, .85, 2.0);
    if (t.song) t.nhay(.38, 300);
    boDS(vat);
    await wait(160);
  }

  // 2. Chè Đậu Ván — "Sánh tới mức cắm thìa đứng được." (khiên 22% máu)
  async function q_che(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), pD = t.noi('dinh'), vat = [];
    const che = datVat('dc_che', .001);
    const saos = [0, 1, 2, 3].map(() => datVat('dc_saovang', .001));
    vat.push(che, ...saos);

    if (H.D) H.D.roi(t, '#ffe484');
    S.cam.nhich({ ve: t, gan: 1.16, k: .36 }, 260);
    if (H.luoiSan) H.luoiSan(pArr(pC), 1.55, 1.0, { mau: '#f7c644', mau2: '#fffbe0' });
    await tw(280, k => {
      const e = EASE.back(k);
      if (che) {
        che.position.set(pD.x, pD.y + 1.55 - k * .75, pD.z);
        che.scale.setScalar(max(.001, 1.22 * e));
        che.rotation.y = k * 4.8;
      }
    });
    // Rót dòng chè mật óng ánh cùng 4 ngôi sao vàng xoắn thành vòm khiên vàng rực
    const giots = [...Array(10)].map(() => H._m('giot', '#ffd248', 1.45));
    await tw(380, k => {
      if (che) {
        che.position.set(pD.x, pD.y + .80 + sin(k * PI) * .2, pD.z);
        che.rotation.set(sin(k * PI) * .42, 4.8 + k * 5.6, sin(k * PI) * .28);
        che.scale.setScalar(max(.001, 1.22 * (k > .75 ? (1 - k) / .25 : 1)));
      }
      giots.forEach((g, i) => {
        const u = (k * 2.4 + i * .1) % 1;
        g.x = pD.x + cos(i * 1.3 + k * 6) * .22;
        g.y = pD.y + .75 - u * (pD.y - pC.y + .4);
        g.z = pD.z + sin(i * 1.3 + k * 6) * .22;
        const sz = .18 * sin(u * PI);
        g.a = g.c = sz; g.b = sz * 1.8;
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * .5 + k * PI * 3.6, r = (t.diem.beo * t.to + .68) * (1 - k * .15);
        m.position.set(pT.x + cos(a) * r, pT.y - .15 + sin(k * PI + i) * .52, pT.z + sin(a) * r);
        m.rotation.set(k * 5, a, k * 4);
        m.scale.setScalar(max(.001, .52 * sin(k * PI)));
      });
    }, 'io');
    H._bo(giots);

    S.am('shield');
    chopD(H, pT, '#ffe066', 20, 360);
    if (H.vong) {
      H.vong(pArr(pC), '#f7c644', 1.85, { ms: 440 });
      H.vong(pArr(pT), '#fff2a6', 1.4, { dung: 1, ms: 380 });
    }
    H.khien(pC, '#f2c144', { beo: t.diem.beo * 1.02 * t.to, cao: Math.min(1.9, t.diem.cao) * .9 * t.to });
    if (H.loa) H.loa(pArr(pT), ['#f7c644', '#fff9dc'], 1.6, 360);
    banTan(H, pT, ['#ffd94a', '#a8f0c8'], 26, .9, 1.8);
    if (t.song) t.nhun(1.12, 140).then(() => t.nhun(1, 200, 'back'));
    boDS(vat);
    if (H.D) H.D.roi(null);
    await wait(160);
  }

  // 3. Ô Mai Gừng — "Cay lên tới mũi, tỉnh cả buổi chiều." (+35 nộ)
  async function q_omai(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), pD = t.noi('dinh'), vat = [];
    const hu = datVat('dc_omai', .001);
    const saos = [0, 1, 2, 3, 4, 5].map(() => datVat('dc_saovang', .001));
    vat.push(hu, ...saos);

    S.cam.nhich({ ve: t, gan: 1.18, k: .36 }, 240);
    const st = [pT.x + t.s * 1.02, pT.y + .42, pT.z + .38];
    if (H.luoiSan) H.luoiSan(pArr(pC), 1.5, .95, { mau: '#ff6820', mau2: '#fff08a' });
    await tw(260, k => {
      const e = EASE.back(k);
      if (hu) {
        hu.position.set(st[0], st[1] + sin(k * PI * 4) * .1, st[2]);
        hu.scale.setScalar(max(.001, 1.2 * e));
        hu.rotation.set(sin(k * 24) * .18, k * 4.2, cos(k * 24) * .15);
      }
    });
    // Bùng tia cay nồng rực lửa + cột năng lượng nộ xoay vòng!
    S.am('up');
    chopD(H, pT, '#ff8e24', 22, 380);
    if (H.set2) H.set2(st, pArr(pT), { ms: 260, day: .18, mau: ['#ff7a20', '#fff7b2'] });
    if (H.vong) {
      H.vong(pArr(pT), '#ffaa22', 1.75, { dung: 1, ms: 380 });
      H.vong(pArr(pC), '#ff6820', 2.0, { ms: 440 });
    }
    if (H.cotLua) H.cotLua(pArr(pC), { to: .85 });
    banTia(H, pT, ['#ff6824', '#ffe878'], 28, 6.0);
    if (H.loa) H.loa(pArr(pT), ['#ff8a24', '#fff5b8'], 1.7, 360);
    S.cam.rung(.11);
    if (t.song) t.loe(.52, 240);

    await tw(340, k => {
      if (hu) {
        hu.position.set(st[0] + (pT.x - st[0]) * k * .65, st[1] + k * .55, st[2] + (pT.z - st[2]) * k * .65);
        hu.scale.setScalar(max(.001, 1.2 * (1 - k)));
      }
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI / 3 + k * PI * 4.5, r = .32 + k * .95;
        m.position.set(pT.x + cos(a) * r, pT.y - .35 + k * 1.65, pT.z + sin(a) * r);
        m.rotation.set(k * 7, a, k * 6);
        m.scale.setScalar(max(.001, .56 * sin(k * PI)));
      });
    });
    banTan(H, pD, ['#ff5e28', '#ffe46b'], 24, .75, 2.2);
    if (t.song) t.nhay(.42, 280);
    boDS(vat);
    await wait(140);
  }

  // 4. Bánh Đa Ớt — "Cắn một miếng cả xóm nghe thấy." (Hăng 2 lượt, +30% ST)
  async function q_ot(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const banh = datVat('dc_banhda', .001);
    const saos = [0, 1, 2].map(() => datVat('dc_saovang', .001));
    vat.push(banh, ...saos);

    S.cam.nhich({ ve: t, gan: 1.2, k: .38 }, 250);
    const dir = atan2(S.cam.c.position.x - pT.x, S.cam.c.position.z - pT.z);
    await tw(260, k => {
      if (banh) {
        banh.position.set(pT.x + t.s * 1.35 * (1 - k), pT.y + .28 + sin(k * PI) * .52, pT.z + .38 * (1 - k));
        banh.rotation.set(0, dir + k * PI * 2.5, sin(k * PI) * .28);
        banh.scale.setScalar(max(.001, 1.3 * EASE.back(k)));
      }
    });
    // CẮN RỘP! Đại cột lửa ớt + vòng địa chấn đỏ rực + bùng khí thế Hăng!
    S.am('big');
    S.cam.rung(.16);
    chopD(H, pT, '#ff481c', 24, 420);
    if (H.luoiSan) H.luoiSan(pArr(pC), 1.9, 1.1, { mau: '#ff3414', mau2: '#ffe252' });
    if (H.cotLua) H.cotLua(pArr(pC), { to: 1.05 });
    if (H.vong) {
      H.vong(pArr(pT), '#ff4620', 2.0, { dung: 1, ms: 420 });
      H.vong(pArr(pC), '#ffaa28', 2.2, { ms: 460 });
    }
    H.no(pT, 'lua', { n: 28, luc: 1.55, len: 1.6 });
    if (H.luaLen) H.luaLen(pArr(pC), 18, { r: .95, to: 1.3, len: 1.85, mau: '#ff3818', mau2: '#ffe052' });
    banTia(H, pT, ['#ff4418', '#ffd94a'], 28, 6.4);
    if (t.song) { t.nhuom('#ff6628', .38, 160).then(() => t.nhuom('#ff6628', 0, 340)); t.nhay(.46, 300); }
    await tw(260, k => {
      if (banh) banh.scale.setScalar(max(.001, 1.3 * (1 - k * 1.4)));
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * 2 / 3 + k * PI * 4, r = .7 + k * .65;
        m.position.set(pT.x + cos(a) * r, pT.y + k * 1.1, pT.z + sin(a) * r);
        m.scale.setScalar(max(.001, .48 * sin(k * PI)));
      });
    });
    boDS(vat);
    await wait(140);
  }

  // 5. Nước Vối Đá — "Một ca to, chuyền tay nhau uống." (Cả đội gỡ xấu + hồi 6% máu)
  async function q_voi(S, H, ds) {
    if (!ds.length) return;
    const vat = [];
    const ca = datVat('dc_nuocvoi', .001);
    const vuong = datVat('dc_vuongnuoc', .001);
    const das = [0, 1, 2, 3, 4].map(() => datVat('dc_dabao', .001));
    vat.push(ca, vuong, ...das);

    S.cam.nhich({ ve: tamDoi(ds), gan: 1.08, k: .28 }, 260);
    let prev = [ds[0].noi('dinh').x - .65, ds[0].noi('dinh').y + 1.45, ds[0].noi('dinh').z];
    for (let idx = 0; idx < ds.length; idx++) {
      const c = ds[idx], pD = c.noi('dinh'), pT = c.noi('tam'), pC = c.noi('chan');
      const dst = [pD.x, pD.y + .82, pD.z];
      await tw(idx === 0 ? 220 : 185, k => {
        const p = cung(prev, dst, k, .52);
        if (ca) {
          ca.position.set(p[0], p[1], p[2]);
          ca.scale.setScalar(max(.001, 1.2 * (idx === 0 ? EASE.back(k) : 1)));
          ca.rotation.set(0, k * 2.8, sin(k * PI) * .6);
        }
      }, 'io');
      prev = dst;
      // Bùng vương miện nước 3D + vũng nước ngọc mát lạnh rửa sạch hiệu ứng xấu!
      S.am('heal');
      chopD(H, pT, '#5ce6d8', 16, 300);
      if (H.vung) H.vung(pArr(pC), 1.35, 1.2, { mau: '#28a898', mau2: '#d4fff8' });
      if (H.nuocVo) H.nuocVo(pArr(pC), 1.15, 1);
      H.no(pT, 'nuoc', { n: 15, luc: 1.15, len: 1.35 });
      H.hoiMau(pC, { beo: c.diem.beo * c.to * 1.15, mau: '#48d6a8' });
      if (H.loa) H.loa(pArr(pT), ['#5ce6d8', '#e8fff9'], 1.35, 260);
      banTan(H, pT, ['#68e8d8', '#d4ffef'], 16, .75, 1.7);
      if (vuong) {
        vuong.position.set(pC.x, .05, pC.z);
        tw(240, k => {
          vuong.scale.setScalar(max(.001, 1.15 * sin(k * PI)));
          vuong.rotation.y = k * 3.5;
        });
      }
      das.forEach((m, i) => {
        if (!m) return;
        const a = i * 1.25 + idx;
        m.position.set(pT.x + cos(a) * .72, pT.y + .38, pT.z + sin(a) * .72);
        m.scale.setScalar(.36);
        m.rotation.set(a, idx, a * 2);
      });
      if (c.song) c.nhun(1.1, 100).then(() => c.nhun(1, 160, 'back'));
    }
    await tw(180, k => {
      if (ca) ca.scale.setScalar(max(.001, 1.2 * (1 - k)));
      das.forEach(m => m && m.scale.setScalar(max(.001, .36 * (1 - k))));
    });
    boDS(vat);
  }

  // 6. Kẹo Mạch Nha — "Dính răng, dính tay, dính luôn cả ý định." (1 địch Chậm + Nứt giáp + Đẩy cuối hàng chờ)
  async function q_nha(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pT = t.noi('tam'), pC = t.noi('chan'), vat = [];
    const hu = datVat('dc_machnha', .001);
    vat.push(hu);

    const [tx0, tz0] = tamSan();
    const startP = [tx0 - 1.65, 1.5, tz0];
    S.cam.nhich({ ve: t, gan: 1.18, k: .36 }, 260);

    await tw(200, k => {
      if (hu) {
        hu.position.set(startP[0], startP[1], startP[2]);
        hu.scale.setScalar(max(.001, 1.2 * EASE.back(k)));
        hu.rotation.y = k * 4.2;
      }
    });
    const soi = [...Array(12)].map(() => H._m('vien', '#ffc838', 1.45));
    await tw(300, k => {
      const p = cung(startP, [pT.x, pT.y, pT.z], k, 1.15);
      if (hu) {
        hu.position.set(p[0], p[1], p[2]);
        hu.rotation.set(k * 7, k * 5, k * 4);
      }
      soi.forEach((m, i) => {
        const u = max(0, k - i * .045);
        const q = cung(startP, [pT.x, pT.y, pT.z], u, 1.15);
        m.x = q[0]; m.y = q[1]; m.z = q[2];
        const sz = .3 * (1 - i * .06) * (u > 0 ? 1 : 0);
        m.a = m.b = m.c = sz;
      });
    }, 'in');
    H._bo(soi);

    // Dính chặt + vũng mạch nha vàng óng trói chân + xung đẩy giật lùi!
    S.am('big');
    S.cam.rung(.14);
    chopD(H, pT, '#ffc228', 18, 340);
    if (H.vung) H.vung(pArr(pC), 1.65, 1.5, { mau: '#d98a16', mau2: '#ffe980' });
    if (H.set2) H.set2([pT.x - .8, pT.y + .7, pT.z], pArr(pT), { ms: 240, day: .16, mau: ['#ffb820', '#fff8c8'] });
    H.no(pT, 'dat', { n: 22, luc: 1.4, len: 1.4 });
    if (H.vong) {
      H.vong(pArr(pC), '#ffbe2e', 1.75, { ms: 460 });
      H.vong(pArr(pT), '#ffe680', 1.35, { dung: 1, ms: 380 });
    }
    banTan(H, pT, ['#ffc636', '#fff098'], 24, .85, 1.25);
    if (t.song) { t.nhuom('#f0a824', .44, 120).then(() => t.nhuom('#f0a824', 0, 420)); t.trungDon(1.45); }
    await tw(180, k => { if (hu) hu.scale.setScalar(max(.001, 1.2 * (1 - k))); });
    boDS(vat);
    await wait(140);
  }

  // 7. Bỏng Gạo Nổ — "Bịt tai lại rồi hẵng mở nắp." (Cả phe địch mất 7% máu)
  async function q_bong(S, H, ds) {
    if (!ds.length) return;
    const vat = [];
    const [tx0, tz0] = tamSan(), dichTam = tamDoi(ds);
    const ongPos = v3(tx0 - .55, .15, tz0);
    const yaw = atan2(dichTam.x - ongPos.x, dichTam.z - ongPos.z);
    const ong = datVat('dc_ongbong', .001);
    const daLua = datVat('dc_daulua', .001);
    const hats = [...Array(18)].map(() => datVat('dc_hatbong', .001));
    vat.push(ong, daLua, ...hats);

    S.cam.nhich({ ve: dichTam, gan: 1.12, k: .3 }, 260);
    if (ong) { ong.position.copy(ongPos); ong.rotation.y = yaw; }
    if (daLua) daLua.position.set(ongPos.x, 0, ongPos.z);
    if (H.luoiSan) H.luoiSan([ongPos.x, .03, ongPos.z], 1.6, 1.0, { mau: '#ff701e', mau2: '#fff2a0' });
    await tw(340, k => {
      if (daLua) daLua.scale.setScalar(max(.001, 1.3 * min(1, EASE.back(min(1, k * 2.4)))));
      if (ong) {
        const sc = 1.4 * min(1, EASE.back(min(1, k * 2.2)));
        const rung = k > .4 ? (k - .4) * .26 : 0;
        ong.position.set(ongPos.x + sin(k * 95) * rung, ongPos.y + (1 - min(1, k * 2.5)) * 1.6, ongPos.z + cos(k * 90) * rung);
        ong.scale.set(sc * (1 + rung * .85), sc * (1 - rung * .45), sc * (1 + rung * .85));
      }
    });
    if (H.khoi2) H.khoi2([ongPos.x, .8, ongPos.z], 10, { mau: '#d9d4cc', mau2: '#fff9ec', r: .5, to: 1.15 });

    // BÙM!! Pháo bỏng gạo nổ long trời + cột lửa + mưa 18 khúc bỏng gạo 3D bắn xối xả!
    S.am('big');
    S.cam.rung(.22);
    const mieng = [ongPos.x + sin(yaw) * .95, .68, ongPos.z + cos(yaw) * .95];
    chopD(H, mieng, '#ffae2e', 26, 420);
    if (H.cotLua) H.cotLua([ongPos.x, .05, ongPos.z], { to: .9 });
    if (H.vong) {
      H.vong(mieng, '#ffe268', 2.3, { dung: 1, ms: 460 });
      H.vong([ongPos.x, .08, ongPos.z], '#ff6820', 2.6, { ms: 480 });
    }
    if (H.loa) H.loa(mieng, ['#ff7a24', '#fff8d4'], 2.1, 380);
    H.no(v3(...mieng), 'lua', { n: 28, luc: 1.65, len: 1.6 });

    const targets = hats.map((_, i) => {
      const c = ds[i % ds.length], p = c.noi('tam');
      return [p.x + (Math.random() - .5) * .95, p.y + (Math.random() - .5) * .65, p.z + (Math.random() - .5) * .95];
    });
    await tw(360, k => {
      if (ong) ong.scale.setScalar(max(.001, 1.4 * (1 - k * .85)));
      if (daLua) daLua.scale.setScalar(max(.001, 1.3 * (1 - k)));
      hats.forEach((m, i) => {
        if (!m) return;
        const p = cung(mieng, targets[i], k, .72 + (i % 3) * .35);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * (8 + i), k * (6 + i), k * 9);
        m.scale.setScalar(max(.001, (.84 + (i % 3) * .18) * (k > .8 ? (1 - k) / .2 : 1)));
      });
    }, 'out');

    for (const c of ds) {
      chopD(H, c.noi('tam'), '#ffd84a', 14, 240);
      H.no(c.noi('tam'), 'lua', { n: 15, luc: 1.15, len: 1.3 });
      banTia(H, c.noi('tam'), ['#ffe88a', '#ffffff'], 16, 5.2);
      if (c.song) c.trungDon(1.2);
    }
    boDS(vat);
    await wait(160);
  }

  // 8. Cháo Hành — "Bát cháo làm người ta muốn đứng dậy sống tiếp." (Hồi sinh đồng đội đã gục với 25% máu)
  async function q_chao(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const ban = datVat('dc_banchu', .001), bat = datVat('dc_chaohanh', .001);
    const saos = [0, 1, 2, 3, 4, 5].map(() => datVat('dc_saovang', .001));
    vat.push(ban, bat, ...saos);
    if (ban) ban.position.set(pC.x, -.4, pC.z);

    S.toi(.48, 220);
    if (H.D) H.D.roi(t, '#b8ffa8');
    S.cam.nhich({ ve: t, gan: 1.24, k: .48 }, 340);
    if (H.luoiSan) H.luoiSan(pArr(pC), 2.1, 1.35, { mau: '#5ce88a', mau2: '#fffce0' });

    await tw(480, k => {
      const e = EASE.out(k);
      if (ban) {
        ban.position.set(pC.x, -.35 + e * .38, pC.z);
        ban.scale.setScalar(max(.001, 1.15 * min(1, k * 2.5)));
      }
      if (bat) {
        bat.position.set(pC.x, 2.8 - e * 1.45 + sin(k * PI * 2) * .08, pC.z);
        bat.scale.setScalar(max(.001, 1.32 * min(1, EASE.back(min(1, k * 2)))));
        bat.rotation.y = k * 3.6;
      }
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI / 3 + k * PI * 3.2, r = 1.15 * (1 - k * .38);
        m.position.set(pC.x + cos(a) * r, .3 + k * 1.85, pC.z + sin(a) * r);
        m.rotation.set(k * 4, a, k * 5);
        m.scale.setScalar(max(.001, .52 * sin(k * PI)));
      });
    });

    S.am('up');
    chopD(H, pT, '#8ef898', 24, 460);
    if (H.set2) {
      H.set2([pC.x, 2.5, pC.z], pArr(pT), { ms: 340, day: .22, mau: ['#7ef294', '#fffde0'] });
    }
    if (H.vong) {
      H.vong(pArr(pC), '#7ae884', 2.4, { ms: 520 });
      H.vong(pArr(pT), '#fff5b0', 1.8, { dung: 1, ms: 440 });
    }
    if (H.khoi2) H.khoi2([pC.x, .7, pC.z], 14, { mau: '#d9f7c4', mau2: '#fffce8', r: .75, to: 1.3, op: .62 });
    H.hoiMau(pC, { beo: t.diem.beo * t.to * 1.5, mau: '#7ae884' });
    if (H.loa) H.loa(pArr(pT), ['#9cf588', '#fff8d0'], 1.95, 420);
    banTan(H, pC, ['#8ef28a', '#ffe88a'], 30, 1.1, 2.4);

    await tw(220, k => {
      if (bat) bat.scale.setScalar(max(.001, 1.32 * (1 - k)));
      if (ban) ban.scale.setScalar(max(.001, 1.15 * (1 - k)));
    });
    boDS(vat);
    if (H.D) H.D.roi(null);
    S.toi(0, 320);
  }

  // =========================================================================
  // 5 BẢO VẬT LÀNG (BAU): ĐẠI CẢNH 3D ĐIỆN ẢNH HOÀNH TRÁNG!
  // =========================================================================

  // 9. Mõ Cá Gỗ — "Treo ở đầu đình, bụng rỗng nên kêu to." (Cả đội mình +25 nộ)
  async function b_mo(S, H, ds) {
    const [tx0, tz0] = tamSan(), cen = v3(tx0, 1.78, tz0), vat = [];
    const mo = datVat('dc_moca', .001), dui = datVat('dc_duigo', .001);
    const dencots = [-1.95, 1.95].map(() => datVat('dc_dencot', .001));
    const dens = [-1.45, 1.45].map(() => datVat('dc_denlong', .001));
    const trong = datVat('dc_trongle', .001);
    const nots = [...Array(12)].map(() => datVat('dc_notnhac', .001));
    vat.push(mo, dui, trong, ...dencots, ...dens, ...nots);

    S.toi(.58, 220);
    if (!calm()) S.cam.canh({ nhin: [cen.x, 1.3, cen.z], xa: 9.6, goc: -42, cao: 18, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([cen.x, .04, cen.z], 2.9, 1.6, { mau: '#ffd238', mau2: '#fffbe0' });

    await tw(300, k => {
      const e = EASE.back(k);
      if (mo) { mo.position.set(cen.x, cen.y + .5 * (1 - e), cen.z); mo.scale.setScalar(max(.001, 1.62 * e)); mo.rotation.y = -PI * .35; }
      if (dui) { dui.position.set(cen.x + 1.05, cen.y + .82, cen.z + .5); dui.scale.setScalar(max(.001, 1.35 * e)); dui.rotation.set(0, 0, -1.1); }
      if (trong) { trong.position.set(cen.x, .32, cen.z - 1.15); trong.scale.setScalar(max(.001, 1.15 * e)); trong.rotation.y = PI * .2; }
      dencots.forEach((d, i) => {
        if (!d) return;
        d.position.set(cen.x + (i ? 2.05 : -2.05), 0, cen.z - .65);
        d.scale.setScalar(max(.001, 1.15 * e));
      });
      dens.forEach((d, i) => {
        if (!d) return;
        d.position.set(cen.x + (i ? 1.55 : -1.55), 2.35 + sin(k * PI) * .18, cen.z - .35);
        d.scale.setScalar(max(.001, 1.05 * e));
      });
    });

    // BA NHỊP GÕ MÕ DỒN DẬP TĂNG TỐC — mỗi nhịp bùng sóng âm vàng kim & chớp sáng cả sân đình!
    for (let hit = 0; hit < 3; hit++) {
      const spd = hit === 2 ? .8 : 1;
      await tw(Math.round(95 * spd), k => { if (dui) dui.rotation.z = -1.1 - k * .72; }, 'out');
      await tw(Math.round(80 * spd), k => { if (dui) dui.rotation.z = -1.82 + k * 1.55; }, 'in');
      S.am(hit === 2 ? 'big' : 'card');
      S.cam.rung(hit === 2 ? .2 : .11);
      chopD(H, cen, '#ffd84a', hit === 2 ? 28 : 18, 340);
      if (H.vong) {
        H.vong(pArr(cen), hit === 2 ? '#fff08a' : '#ffd84a', 2.2 + hit * .85, { dung: 1, ms: 460 });
        H.vong([cen.x, .08, cen.z], '#ff9c28', 2.4 + hit * .95, { ms: 480 });
      }
      if (H.loa) H.loa(pArr(cen), ['#ffae28', '#fff8cc'], 1.4 + hit * .38, 340);
      banTia(H, cen, ['#ffca28', '#fff5b8'], 22 + hit * 6, 6.4);
      if (mo) tw(160, k => { const s = 1.62 * (1 + .22 * sin(k * PI)); mo.scale.set(s * 1.1, s * .9, s * 1.1); });
      await wait(hit === 2 ? 60 : 95);
    }

    // Sóng nốt nhạc 3D + tia năng lượng vàng kim bắn thẳng truyền nộ cho từng đồng đội!
    for (const c of ds) {
      if (H.set2) H.set2(pArr(cen), pArr(c.noi('tam')), { ms: 320, day: .18, mau: ['#ffd238', '#fffce0'] });
    }
    await tw(380, k => {
      nots.forEach((m, i) => {
        if (!m || !ds.length) return;
        const c = ds[i % ds.length], dst = pArr(c.noi('tam'));
        const p = cung(pArr(cen), dst, k, .85 + (i % 3) * .38);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 4, k * 6 + i, sin(k * PI) * .5);
        m.scale.setScalar(max(.001, .76 * sin(k * PI)));
      });
      const shrink = max(.001, 1 - k);
      if (mo) mo.scale.setScalar(1.62 * shrink);
      if (dui) dui.scale.setScalar(1.35 * shrink);
      if (trong) trong.scale.setScalar(1.15 * shrink);
      dencots.forEach(d => d && d.scale.setScalar(1.15 * shrink));
      dens.forEach(d => d && d.scale.setScalar(1.05 * shrink));
    });

    for (const c of ds) {
      chopD(H, c.noi('tam'), '#ffd84a', 18, 280);
      if (H.loa) H.loa(pArr(c.noi('tam')), ['#ffbb28', '#fff7cc'], 1.5, 320);
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff7b28'], 22, .8, 2.1);
      if (c.song) c.nhay(.42, 280);
    }
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(340);
  }

  // 10. Ấm Chè Đầu Đình — "Ai đi qua cũng được mời một chén, không cần quen." (Cả đội hồi 10% máu + gỡ xấu)
  async function b_am(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const am = datVat('dc_amche', .001);
    const chens = ds.map(() => datVat('dc_chentra', .001));
    const vuongs = ds.map(() => datVat('dc_vuongnuoc', .001));
    vat.push(am, ...chens, ...vuongs);

    S.toi(.48, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.2, tam.z], xa: 9.2, goc: -52, cao: 20, tranh: 0 }, 340);
    if (H.vung) H.vung([chan.x, .03, chan.z], 3.1, 1.65, { mau: '#28a878', mau2: '#d8fff0' });

    const amP = [tam.x + .25, 2.48, tam.z];
    await tw(320, k => {
      const e = EASE.back(k);
      if (am) { am.position.set(amP[0], amP[1] + .55 * (1 - e), amP[2]); am.scale.setScalar(max(.001, 1.52 * e)); am.rotation.y = k * 2.6; }
      chens.forEach((m, i) => {
        if (!m) return;
        const p = ds[i].noi('tam');
        m.position.set(p.x + ds[i].s * .72, p.y + .28, p.z + .28);
        m.scale.setScalar(max(.001, 1.28 * e));
      });
    });

    // Rót 3 dòng trà ngọc óng ả đồng thời vào 3 chén trà CC0 cùng cột hơi thơm thanh tẩy!
    const giots = [...Array(24)].map(() => H._m('giot', '#6ee8a4', 1.45));
    await tw(480, k => {
      if (am) {
        am.rotation.set(0, 2.6 + k * 2.5, -sin(k * PI) * .56);
        am.position.set(amP[0], amP[1] + sin(k * PI * 2) * .09, amP[2]);
      }
      giots.forEach((g, i) => {
        const c = ds[i % ds.length], dst = c.noi('tam');
        const u = (k * 2.4 + (i / 8) * .33) % 1;
        const p = cung([amP[0], amP[1] + .18, amP[2]], [dst.x + c.s * .72, dst.y + .42, dst.z + .28], u, .38);
        g.x = p[0]; g.y = p[1]; g.z = p[2];
        const sz = .22 * sin(u * PI);
        g.a = g.c = sz; g.b = sz * 1.75;
      });
      chens.forEach((m, i) => {
        if (!m) return;
        const c = ds[i], p = c.noi('tam'), a = k * PI * 2.8 + i * 2.1;
        m.position.set(p.x + cos(a) * .76, p.y + .22 + k * .38, p.z + sin(a) * .76);
        m.rotation.y = -a;
      });
    });
    H._bo(giots);

    // Hương trà ngọc bích bùng vương miện nước 3D + sóng thanh tẩy rực rỡ quanh từng đồng đội!
    S.am('heal');
    chopD(H, tam, '#62f2b0', 24, 420);
    if (H.vong) H.vong([chan.x, .08, chan.z], '#5ce8a8', 3.4, { ms: 500 });
    for (let i = 0; i < ds.length; i++) {
      const c = ds[i], pC = c.noi('chan'), pT = c.noi('tam');
      if (H.nuocVo) H.nuocVo(pArr(pC), 1.25, 1);
      H.hoiMau(pC, { beo: c.diem.beo * c.to * 1.38, mau: '#5ce098' });
      if (H.loa) H.loa(pArr(pT), ['#68e8a8', '#fff8d4'], 1.55, 340);
      banTan(H, pT, ['#6ee8a8', '#ffe994'], 24, .9, 2.1);
      if (vuongs[i]) {
        vuongs[i].position.set(pC.x, .05, pC.z);
        tw(320, k => {
          vuongs[i].scale.setScalar(max(.001, 1.3 * sin(k * PI)));
          vuongs[i].rotation.y = k * 3.8;
        });
      }
      if (c.song) c.nhay(.38, 280);
    }
    await tw(240, k => {
      if (am) am.scale.setScalar(max(.001, 1.52 * (1 - k)));
      chens.forEach(m => m && m.scale.setScalar(max(.001, 1.28 * (1 - k))));
    });
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(340);
  }

  // 11. Bó Đuốc Rước Đêm — "Rước một vòng quanh đảo, tới sáng mới tàn." (Cả phe địch mất 8% máu + Cay mắt 2 lượt)
  async function b_duoc(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const duocs = [0, 1, 2, 3, 4].map(() => datVat('dc_boduoc', .001));
    const daLua = datVat('dc_daulua', .001);
    const dencots = [0, 1].map(() => datVat('dc_dencot', .001));
    vat.push(daLua, ...duocs, ...dencots);

    S.toi(.68, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.05, tam.z], xa: 9.8, goc: -55, cao: 24, tranh: 0 }, 340);
    if (daLua) daLua.position.set(chan.x, 0, chan.z);
    if (H.luoiSan) H.luoiSan([chan.x, .04, chan.z], 3.1, 1.55, { mau: '#ff4214', mau2: '#ffe478' });

    // 5 bó đuốc rước đêm quay cuồng tạo lốc lửa & khói cay mắt bao vây cả phe địch!
    let tickFx = 0;
    await tw(640, k => {
      const r = 2.9 - k * 1.65, sc = 1.38 * min(1, EASE.back(min(1, k * 3)));
      if (daLua) daLua.scale.setScalar(max(.001, 1.65 * min(1, k * 2.5)));
      dencots.forEach((d, i) => {
        if (!d) return;
        d.position.set(chan.x + (i ? 2.1 : -2.1), 0, chan.z - 1.2);
        d.scale.setScalar(max(.001, 1.1 * min(1, k * 3)));
      });
      duocs.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * 2 / 5 + k * PI * 4.2;
        const x = chan.x + cos(a) * r, z = chan.z + sin(a) * r;
        m.position.set(x, .48 + sin(k * PI * 3 + i) * .26, z);
        m.rotation.set(.3, -a, .24);
        m.scale.setScalar(max(.001, sc));
        if (k * 20 > tickFx) {
          tickFx++;
          if (H.luaLen) H.luaLen([x, .2, z], 4, { r: .35, to: 1.05, len: 1.5 });
          if (H.khoi2) H.khoi2([x, 1.2, z], 2, { mau: '#4a3538', mau2: '#c9a68a', r: .4, to: .95, op: .58 });
        }
      });
    }, 'io');

    // CAO TRÀO: ĐẠI CỘT LỬA + CHỚP HỎA NGỤC + MÀN KHÓI CAY MẮT BÙNG NỔ!
    S.am('big');
    S.cam.rung(.22);
    chopD(H, [chan.x, 1.2, chan.z], '#ff4818', 30, 480);
    if (H.cotLua) H.cotLua([chan.x, .05, chan.z], { to: 1.45 });
    if (H.vong) {
      H.vong([chan.x, 1.0, chan.z], '#ff581c', 3.4, { dung: 1, ms: 480 });
      H.vong([chan.x, .08, chan.z], '#ffaa28', 3.8, { ms: 520 });
    }
    if (H.loa) H.loa([chan.x, 1.15, chan.z], ['#ff5218', '#fff0a8'], 2.4, 420);
    if (H.luaLen) H.luaLen([chan.x, .1, chan.z], 24, { r: 1.9, to: 1.45, len: 2.0 });
    if (H.khoi2) H.khoi2([chan.x, 1.0, chan.z], 16, { mau: '#382a30', mau2: '#b8947a', r: 1.75, to: 1.4, op: .72 });
    for (const c of ds) {
      H.no(c.noi('tam'), 'lua', { n: 20, luc: 1.5, len: 1.5 });
      banTia(H, c.noi('tam'), ['#ff581c', '#ffe262'], 20, 5.8);
      if (c.song) c.trungDon(1.45);
    }
    await tw(220, k => {
      const sh = max(.001, 1 - k);
      duocs.forEach(m => m && m.scale.setScalar(1.38 * sh));
      if (daLua) daLua.scale.setScalar(1.65 * sh);
      dencots.forEach(d => d && d.scale.setScalar(1.1 * sh));
    });
    boDS(vat);
    S.toi(0, 420);
    if (!calm()) await S.cam.ve(360);
  }

  // 12. Khánh Đá — "Đá mà biết hát, gõ nhẹ thôi là đủ." (Cả đội mình khiên 12% máu)
  async function b_khanh(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const ban = datVat('dc_banchu', .001), khanh = datVat('dc_khanhda', .001), dui = datVat('dc_duigo', .001);
    const saos = [...Array(8)].map(() => datVat('dc_saovang', .001));
    const nots = [...Array(8)].map(() => datVat('dc_notnhac', .001));
    vat.push(ban, khanh, dui, ...saos, ...nots);

    S.toi(.52, 220);
    const khP = [chan.x - .65, .36, chan.z - .35];
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.2, tam.z], xa: 9.6, goc: -46, cao: 18, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([khP[0], .04, khP[2]], 3.2, 1.65, { mau: '#36e0cc', mau2: '#e8fffc' });

    await tw(320, k => {
      const e = EASE.back(k);
      if (ban) { ban.position.set(khP[0], -.35 + e * .38, khP[2]); ban.scale.setScalar(max(.001, 1.35 * e)); }
      if (khanh) { khanh.position.set(khP[0], khP[1] - .4 * (1 - e), khP[2]); khanh.scale.setScalar(max(.001, 1.6 * e)); khanh.rotation.y = PI * .34; }
      if (dui) { dui.position.set(khP[0] + .75, 1.85, khP[2] + .58); dui.scale.setScalar(max(.001, 1.2 * e)); dui.rotation.set(.4, 0, -1.05); }
    });

    // Gõ thanh tao một tiếng: 4 tầng sóng ngọc bích + tia cộng hưởng nối thẳng từng đồng đội!
    await tw(140, k => { if (dui) dui.rotation.z = -1.05 + k * 1.25; }, 'io');
    S.am('shield');
    S.cam.rung(.12);
    const tamKh = [khP[0], 1.55, khP[2]];
    chopD(H, tamKh, '#52f5e0', 26, 460);
    for (let w = 0; w < 4; w++) {
      if (H.vong) H.vong(tamKh, w % 2 ? '#b8fff6' : '#3ee0cc', 2.0 + w * .95, { dung: 1, ms: 440 + w * 110 });
    }
    if (H.vong) H.vong([khP[0], .08, khP[2]], '#4ae8d4', 3.6, { ms: 540 });
    if (H.loa) H.loa(tamKh, ['#52ebd6', '#ffffff'], 2.1, 400);
    banTia(H, tamKh, ['#52ebd6', '#ffe994'], 30, 6.0);
    for (const c of ds) {
      if (H.set2) H.set2(tamKh, pArr(c.noi('tam')), { ms: 340, day: .17, mau: ['#48ead6', '#ffffff'] });
    }

    await tw(420, k => {
      nots.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = cung(tamKh, pArr(c.noi('tam')), k, .85);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 3.5, k * 5.5 + i, 0);
        m.scale.setScalar(max(.001, .66 * sin(k * PI)));
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = c.noi('tam'), a = i * .785 + k * PI * 3.4;
        m.position.set(p.x + cos(a) * .98, p.y + sin(k * PI + i) * .48, p.z + sin(a) * .98);
        m.rotation.set(k * 5, a, k * 5);
        m.scale.setScalar(max(.001, .52 * sin(k * PI)));
      });
    });

    for (const c of ds) {
      chopD(H, c.noi('tam'), '#52f5e0', 14, 280);
      H.khien(c.noi('chan'), '#4ae6d0', { beo: c.diem.beo * 1.0 * c.to, cao: Math.min(1.9, c.diem.cao) * .9 * c.to });
      banTan(H, c.noi('tam'), ['#62f2df', '#fff8d4'], 22, .9, 1.9);
      if (c.song) c.nhun(1.12, 120).then(() => c.nhun(1, 180, 'back'));
    }
    await tw(220, k => {
      const sh = max(.001, 1 - k);
      if (ban) ban.scale.setScalar(1.35 * sh);
      if (khanh) khanh.scale.setScalar(1.6 * sh);
      if (dui) dui.scale.setScalar(1.2 * sh);
    });
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(340);
  }

  // 13. Kiệu Rước Làng — "Tám người khiêng, cả làng đi theo hò." (Cả đội Hăng 2 lượt + +15 nộ)
  async function b_kieu(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const kieu = datVat('dc_kieuruoc', .001);
    const chieng = datVat('dc_chieng', .001);
    const trongLe = datVat('dc_trongle', .001);
    const trong = datVat('dc_tronglan', .001) || datVat('dc_trongdong', .001);
    const dencots = [0, 1].map(() => datVat('dc_dencot', .001));
    const dens = [0, 1].map(() => datVat('dc_denlong', .001));
    const saos = [...Array(8)].map(() => datVat('dc_saovang', .001));
    const xus = [...Array(12)].map(() => datVat('dc_dongxu', .001));
    vat.push(kieu, chieng, trongLe, trong, ...dencots, ...dens, ...saos, ...xus);

    S.toi(.54, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.2, tam.z], xa: 10.2, goc: -44, cao: 20, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([chan.x, .04, chan.z], 3.5, 1.75, { mau: '#ff4220', mau2: '#ffe96e' });

    const z0 = chan.z - 3.2, z1 = chan.z + 2.8, kx = chan.x + .55;
    let tickFx = 0;
    await tw(780, k => {
      const z = z0 + (z1 - z0) * k;
      const nhun = Math.abs(sin(k * PI * 4.5)) * .42;
      const sc = 1.38 * min(1, k * 4) * (k > .86 ? (1 - k) / .14 : 1);
      if (kieu) {
        kieu.position.set(kx, .3 + nhun, z);
        kieu.rotation.set(sin(k * PI * 4.5) * .09, sin(k * PI * 2) * .14, cos(k * PI * 4.5) * .12);
        kieu.scale.setScalar(max(.001, sc));
      }
      if (chieng) {
        chieng.position.set(kx - 1.55, .32 + nhun * .65, z - .65);
        chieng.rotation.y = PI * .35 + sin(k * PI * 4.5) * .28;
        chieng.scale.setScalar(max(.001, 1.08 * sc));
      }
      if (trongLe) {
        trongLe.position.set(kx + 1.48, .28 + nhun * .65, z - .55);
        trongLe.rotation.y = -PI * .3 + k * 2.5;
        trongLe.scale.setScalar(max(.001, 1.05 * sc));
      }
      if (trong) {
        trong.position.set(kx, .24 + nhun * .5, z - 1.55);
        trong.rotation.y = k * 2.4;
        trong.scale.setScalar(max(.001, .95 * sc));
      }
      dencots.forEach((d, i) => {
        if (!d) return;
        d.position.set(kx + (i ? 1.8 : -1.8), 0, chan.z + (i ? 1.1 : -1.1));
        d.scale.setScalar(max(.001, 1.05 * sc));
      });
      dens.forEach((d, i) => {
        if (!d) return;
        d.position.set(kx + (i ? 1.18 : -1.18), 2.1 + sin(k * PI * 4.5 + i) * .22, z + .9);
        d.scale.setScalar(max(.001, .95 * sc));
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * .785 + k * PI * 4.4, r = 1.65 + sin(k * PI + i) * .45;
        m.position.set(kx + cos(a) * r, 1.4 + sin(k * PI * 2 + i) * .8, z + sin(a) * r);
        m.rotation.set(k * 6, a, k * 5);
        m.scale.setScalar(max(.001, .54 * sin(k * PI)));
      });
      xus.forEach((m, i) => {
        if (!m) return;
        const a = i * .52 + k * 5.4, r = .75 + k * 1.7;
        m.position.set(kx + cos(a) * r, 2.7 - k * 2.25 + (i % 3) * .38, z + sin(a) * r);
        m.rotation.set(k * 9, a, k * 7);
        m.scale.setScalar(max(.001, .4 * sin(k * PI)));
      });
      if (k * 9 > tickFx) {
        tickFx++;
        S.cam.rung(.085);
        chopD(H, [kx, 1.35, z], '#ffaa28', 16, 220);
        banTia(H, [kx, 1.3, z], ['#ff4228', '#ffe45e'], 16, 5.8);
      }
    }, 'io');

    // CAO TRÀO LỄ HỘI: song cột lửa vàng đỏ + chiêng trống vang dội + cả đội bùng khí thế Hăng & Nộ!
    S.am('big');
    S.cam.rung(.2);
    chopD(H, tam, '#ffd84a', 30, 480);
    if (H.cotLua) {
      H.cotLua([chan.x, .05, chan.z - 1.35], { to: .95 });
      H.cotLua([chan.x, .05, chan.z + 1.35], { to: .95 });
    }
    if (H.vong) {
      H.vong(pArr(tam), '#ffd84a', 3.8, { dung: 1, ms: 520 });
      H.vong([chan.x, .08, chan.z], '#ff4824', 4.1, { ms: 540 });
    }
    if (H.loa) H.loa(pArr(tam), ['#ff4824', '#fff5b0'], 2.4, 440);
    for (const c of ds) {
      if (H.luaLen) H.luaLen(pArr(c.noi('chan')), 14, { r: .85, to: 1.25, len: 1.75, mau: '#ff4222', mau2: '#ffe45e' });
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff5430'], 24, .95, 2.2);
      if (c.song) c.nhay(.5, 320);
    }
    boDS(vat);
    S.toi(0, 420);
    if (!calm()) await S.cam.ve(360);
  }

  const BAN_DO = {
    q_khoai, q_che, q_omai, q_ot, q_voi, q_nha, q_bong, q_chao,
    b_mo, b_am, b_duoc, b_khanh, b_kieu,
  };

  return async function dienHanhTrang(e, fight) {
    const fn = BAN_DO[e.k];
    if (!fn || !SAN.mo_ || SAN.dong_) return false;
    const S = SAN, H = S.hieu, lon = !!BAU[e.k];
    const d = BAU[e.k] || QUA[e.k];
    let ds = [];
    if (e.v) {
      const c = S.con(e.v); if (c) ds = [c];
    } else if (d) {
      const phe = d.to === 'E' || d.to === 'e' ? 1 : 0;
      ds = fight && fight.b ? fight.b.live(phe).map(u => S.con(u)).filter(Boolean) : S.cons.filter(c => c.side === phe && c.song);
    }
    if (fight) {
      fight.hien = { k: e.k, ten: e.ten, e: 0, x: W / 2, y: 74, z: lon ? 56 : 50, a: 1, tren3d: 1 };
      if (e.n != null) fight.bn = e.n;
      if (typeof H3 === 'object') H3.ban = 1;
      tw(180, k => { if (fight.hien) fight.hien.e = k; }, 'back');
    }
    try {
      await fn(S, H, ds, e, fight);
    } catch (err) {
      console.error('dienHanhTrang', e.k, err);
    } finally {
      S.donVat();
      if (H && H.D) H.D.roi(null);
      if (S.toi_ > .01) S.toi(0, 260);
      if (!S.cam.toanCanh) S.cam.ve(260);
      const n = fight && fight.hien;
      if (n) tw(160, k => { n.a = 1 - k; }, 'out').then(() => { if (fight.hien === n) fight.hien = null; if (typeof H3 === 'object') H3.ban = 1; });
    }
    return true;
  };
})();
