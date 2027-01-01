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
    const dir = atan2(matCD().position.x - pT.x, matCD().position.z - pT.z);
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
  // 5 BẢO VẬT LÀNG (BAU): ĐẠI CẢNH 3D CHUẨN VỊ TRÍ, ĐÚNG KHỚP ĐỒ VẬT & ĐỘNG TÁC!
  // =========================================================================

  // Điểm đặt lễ đài chuẩn phía trước đội hình (không đè lên thú, không lệch khỏi sân dù còn 1 thú!)
  const diemTruocDoi = (ds, dx = 1.45) => {
    const [tx, tz] = tamSan(), ch = chanDoi(ds), s = ds.length ? ds[0].s : 1;
    return v3(
      Math.max(tx - 1.35, Math.min(tx + 1.35, ch.x + s * dx)),
      0,
      Math.max(tz - 1.25, Math.min(tz + 1.25, ch.z))
    );
  };

  // 9. Mõ Cá Gỗ — "Treo ở đầu đình, bụng rỗng nên kêu to." (Cả đội mình +25 nộ)
  // Treo Mõ Cá Gỗ thật dưới vòm Cổng Đình (dc_congnui) đặt ngay trước đội mình, 2 lồng đèn đỏ treo dưới mái cổng, trống lân & chiêng đồng hai bên;
  // dùi gỗ đặt phía trước-phải vung rõ nét đập CHÍNH XÁC vào thân mõ khiến mõ đung đưa rung sóng vàng truyền nộ!
  async function b_mo(S, H, ds) {
    const base = ds.length ? diemTruocDoi(ds, 1.55) : v3(...tamSan(), 0);
    const vat = [];
    const cong = datVat('dc_congnui', .001);
    const mo = datVat('dc_moca', .001);
    const dui = datVat('dc_duigo', .001);
    const dens = [0, 1].map(() => datVat('dc_denlong', .001));
    const trong = datVat('dc_tronglan', .001);
    const chieng = datVat('dc_chieng', .001);
    const nots = [...Array(12)].map(() => datVat('dc_notnhac', .001));
    vat.push(cong, mo, dui, trong, chieng, ...dens, ...nots);

    // Góc quay hướng thẳng về mặt trước giữa đội hình và camera
    const faceY = -PI * .22, cF = cos(faceY), sF = sin(faceY);
    const toW = (lx, ly, lz) => [base.x + lx * cF + lz * sF, ly, base.z - lx * sF + lz * cF];
    const moSc = 1.16, moY = 1.18; // treo gọn ngay dưới xà ngang cổng đình (cổng cao ~2.8m)
    const moTam = toW(.12, moY + .64 * moSc, .18); // điểm chạm thực tế trên bụng mõ

    S.toi(.52, 220);
    if (!calm()) S.cam.canh({ nhin: [base.x - .35, 1.32, base.z], xa: 10.4, goc: -50, cao: 21, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([base.x, .04, base.z], 2.7, 1.55, { mau: '#ffd238', mau2: '#fffbe0' });

    await tw(300, k => {
      const e = EASE.back(k);
      if (cong) {
        cong.position.set(base.x, 0, base.z);
        cong.rotation.y = faceY;
        cong.scale.setScalar(max(.001, 1.06 * e));
      }
      if (mo) {
        mo.position.set(base.x, moY + .24 * (1 - e), base.z);
        mo.rotation.set(0, faceY, 0);
        mo.scale.setScalar(max(.001, moSc * e));
      }
      // Dùi gỗ đặt phía trước-phải mõ (không bị cột cổng che!), khi rotation.z dương (+0.78) & rotation.x (-0.22) đầu dùi đập TRÚNG ĐÍCH vào bụng mõ!
      if (dui) {
        const dp = toW(.94, moY + .12, .68);
        dui.position.set(dp[0], dp[1], dp[2]);
        dui.rotation.set(.12, faceY, -.38);
        dui.scale.setScalar(max(.001, 1.12 * e));
      }
      if (trong) {
        const tp = toW(-1.48, 0, .42);
        trong.position.set(tp[0], 0, tp[2]);
        trong.rotation.y = faceY + .38;
        trong.scale.setScalar(max(.001, .92 * e));
      }
      if (chieng) {
        const cp = toW(1.56, 0, -.32);
        chieng.position.set(cp[0], 0, cp[2]);
        chieng.rotation.y = faceY - .32;
        chieng.scale.setScalar(max(.001, .68 * e));
      }
      dens.forEach((d, i) => {
        if (!d) return;
        // Hai lồng đèn đỏ treo gọn dưới hai đầu mái cổng đình
        const p = toW(i ? 1.32 : -1.32, 1.56, .04);
        d.position.set(p[0], p[1], p[2]);
        d.rotation.y = faceY;
        d.scale.setScalar(max(.001, .46 * e));
      });
    });

    // BA NHỊP GÕ MÕ CHÍNH XÁC: dùi gỗ vung ra sau-phải rồi quất thẳng vào bụng mõ -> mõ đung đưa bật nảy, sóng âm vàng kim bùng tại đúng điểm gõ!
    for (let hit = 0; hit < 3; hit++) {
      const spd = hit === 2 ? .82 : 1;
      await tw(Math.round(95 * spd), k => {
        if (dui) { dui.rotation.x = .12 + k * .1; dui.rotation.z = -.38 - k * .32; }
      }, 'out');
      await tw(Math.round(75 * spd), k => {
        if (dui) { dui.rotation.x = .22 - k * .44; dui.rotation.z = -.70 + k * 1.48; }
      }, 'in');
      S.am(hit === 2 ? 'big' : 'card');
      S.cam.rung(hit === 2 ? .18 : .1);
      chopD(H, moTam, '#ffd84a', hit === 2 ? 22 : 14, 300);
      if (H.vong) {
        H.vong(moTam, hit === 2 ? '#fff08a' : '#ffd84a', 1.85 + hit * .7, { dung: 1, ms: 440 });
        H.vong([base.x, .08, base.z], '#ff9c28', 2.2 + hit * .8, { ms: 460 });
      }
      if (H.loa) H.loa(moTam, ['#ffae28', '#fff8cc'], 1.1 + hit * .26, 300);
      banTia(H, moTam, ['#ffca28', '#fff5b8'], 18 + hit * 6, 5.6);
      // Mõ cá gỗ đung đưa bật nảy + dùi gỗ nảy nhẹ lại sau khi chạm
      if (mo) tw(180, k => {
        const sw = sin(k * PI * 2) * (1 - k) * (.22 + hit * .06);
        mo.rotation.z = sw;
        const s = moSc * (1 + .14 * sin(k * PI));
        mo.scale.set(s * 1.08, s * .94, s * 1.08);
      });
      if (dui) tw(90, k => {
        dui.rotation.x = -.22 + k * .34;
        dui.rotation.z = .78 - k * .56;
      }, 'out');
      await wait(hit === 2 ? 55 : 90);
    }

    // Sóng nốt nhạc 3D + tia năng lượng vàng kim từ tâm mõ bay thẳng sang từng đồng đội!
    for (const c of ds) {
      if (H.set2) H.set2(moTam, pArr(c.noi('tam')), { ms: 320, day: .17, mau: ['#ffd238', '#fffce0'] });
    }
    await tw(380, k => {
      nots.forEach((m, i) => {
        if (!m || !ds.length) return;
        const c = ds[i % ds.length], dst = pArr(c.noi('tam'));
        const p = cung(moTam, dst, k, .8 + (i % 3) * .35);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 3.5, k * 5.5 + i, sin(k * PI) * .4);
        m.scale.setScalar(max(.001, .68 * sin(k * PI)));
      });
      const shrink = max(.001, 1 - k);
      if (cong) cong.scale.setScalar(1.06 * shrink);
      if (mo) mo.scale.setScalar(moSc * shrink);
      if (dui) dui.scale.setScalar(1.12 * shrink);
      if (trong) trong.scale.setScalar(.92 * shrink);
      if (chieng) chieng.scale.setScalar(.68 * shrink);
      dens.forEach(d => d && d.scale.setScalar(.46 * shrink));
    });

    for (const c of ds) {
      chopD(H, c.noi('tam'), '#ffd84a', 18, 280);
      if (H.loa) H.loa(pArr(c.noi('tam')), ['#ffbb28', '#fff7cc'], 1.45, 300);
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff7b28'], 20, .8, 2.0);
      if (c.song) c.nhay(.42, 280);
    }
    boDS(vat);
    S.toi(0, 360);
    if (!calm()) await S.cam.ve(340);
  }

  // 10. Ấm Chè Đầu Đình — "Ai đi qua cũng được mời một chén, không cần quen." (Cả đội hồi 10% máu + gỡ xấu)
  // Dựng bàn trà đầu đình (dc_banchu) + dù giấy (dc_dugiay) che mát, bày ngay hàng các chén trà (dc_chentra) NGAY TRÊN MẶT BÀN;
  // Ấm Chè (vòi hướng +X!) lướt qua từng chén trên mặt bàn, nghiêng rót dòng trà ngọc chuẩn ngay tâm miệng chén rồi mời từng chén nóng bay tới đồng đội!
  async function b_am(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), base = diemTruocDoi(ds, 1.45), vat = [];
    const ban = datVat('dc_banchu', .001);
    const du = datVat('dc_dugiay', .001);
    const am = datVat('dc_amche', .001);
    const chens = ds.map(() => datVat('dc_chentra', .001));
    const vuongs = ds.map(() => datVat('dc_vuongnuoc', .001));
    vat.push(ban, du, am, ...chens, ...vuongs);

    const faceY = -PI * .22, cF = cos(faceY), sF = sin(faceY);
    const toW = (lx, ly, lz) => [base.x + lx * cF + lz * sF, ly, base.z - lx * sF + lz * cF];
    const banSc = 1.14, banTop = .82 * banSc; // mặt bàn đá cao chính xác 0.935m
    const amSc = .98, cupSc = .90;
    const nC = ds.length;
    // Bày toàn bộ chén trà thẳng hàng gọn gàng NGAY TRÊN MẶT BÀN (không lơ lửng, không cắt xuyên thân bàn!)
    const cupLocalX = ds.map((_, i) => nC === 1 ? 0 : (i - (nC - 1) / 2) * .56);
    const cupPos = cupLocalX.map(lx => toW(lx, banTop, .06));

    S.toi(.44, 220);
    if (!calm()) S.cam.canh({ nhin: [base.x - .15, 1.18, base.z], xa: 9.2, goc: -50, cao: 21, tranh: 0 }, 340);
    if (H.vung) H.vung([chan.x, .03, chan.z], 3.0, 1.75, { mau: '#28a878', mau2: '#d8fff0' });

    // 1. Dựng quán nước đầu đình (bàn đá + dù giấy che mát phía sau) & đặt từng chén trà ngay ngắn trên mặt bàn
    await tw(280, k => {
      const e = EASE.back(k);
      if (ban) { ban.position.set(base.x, 0, base.z); ban.scale.setScalar(max(.001, banSc * e)); ban.rotation.y = faceY; }
      if (du) {
        const dp = toW(-.52, 0, -.76);
        du.position.set(dp[0], 0, dp[2]);
        du.rotation.set(.10, faceY + .35, -.08);
        du.scale.setScalar(max(.001, 1.24 * e));
      }
      if (am) {
        const ap = toW(.62, banTop + .02, -.16);
        am.position.set(ap[0], ap[1], ap[2]);
        am.scale.setScalar(max(.001, amSc * e));
        am.rotation.set(0, faceY + PI, 0);
      }
      chens.forEach((m, i) => {
        if (!m) return;
        const cp = cupPos[i];
        m.position.set(cp[0], cp[1] + .18 * (1 - e), cp[2]);
        m.rotation.y = faceY;
        m.scale.setScalar(max(.001, cupSc * e));
      });
    });

    // 2. Ấm chè lướt qua từng chén trên mặt bàn, hướng VÒI (+X) thẳng sang trái (-tableX) ngay trên miệng chén rồi nghiêng rót dòng trà ngọc!
    const giots = [...Array(12)].map(() => H._m('giot', '#5cf0a8', 1.35));
    const anGiot = () => { for (const g of giots) { g.a = g.b = g.c = .001; } };
    anGiot();

    const yawPour = faceY + PI; // trục +X của ấm quay đúng hướng -tableX (hướng thẳng vào chén bên trái ấm!)
    const cY = cos(yawPour), sY = sin(yawPour);
    let cur = toW(.62, banTop + .02, -.16);

    for (let i = 0; i < nC; i++) {
      const lx = cupLocalX[i], cp = cupPos[i];
      // Tâm ấm đặt cách tâm chén 0.90m về bên phải (+tableX) và cao hơn mặt bàn 0.56m -> khi nghiêng 0.52 rad, đầu vòi ấm nằm ĐÚNG CHÍNH GIỮA miệng chén!
      const tgt = toW(lx + .90, banTop + .56, .06);
      const s0 = cur;

      await tw(115, k => {
        if (!am) return;
        am.position.set(s0[0] + (tgt[0] - s0[0]) * k, s0[1] + (tgt[1] - s0[1]) * k + sin(k * PI) * .16, s0[2] + (tgt[2] - s0[2]) * k);
        am.rotation.set(0, yawPour, 0);
      }, 'io');
      cur = tgt;

      await tw(210, k => {
        const tilt = sin(k * PI) * .52;
        if (am) {
          am.position.set(tgt[0], tgt[1], tgt[2]);
          am.rotation.set(0, yawPour, -tilt);
        }
        // Tọa độ chính xác của đầu vòi ấm (+0.78, +0.62, 0)*amSc sau khi nghiêng -tilt quanh Z và xoay yawPour quanh Y
        const slx = .78 * amSc, sly = .62 * amSc;
        const rx = slx * cos(-tilt) - sly * sin(-tilt);
        const ry = slx * sin(-tilt) + sly * cos(-tilt);
        const spX = tgt[0] + rx * cY, spY = tgt[1] + ry, spZ = tgt[2] - rx * sY;
        const rim = [cp[0], banTop + .34 * cupSc, cp[2]];

        giots.forEach((g, j) => {
          const u = (k * 2.4 + j / giots.length) % 1;
          const p = cung([spX, spY, spZ], rim, u, .03);
          g.x = p[0]; g.y = p[1]; g.z = p[2];
          const sz0 = .14 * sin(u * PI) * (tilt > .08 ? 1 : .01);
          g.a = g.c = sz0; g.b = sz0 * 2.1;
        });
      });
      anGiot();
      if (H.khoi2) H.khoi2([cp[0], banTop + .38, cp[2]], 4, { mau: '#c8ffe4', mau2: '#ffffff', r: .22, to: .62, op: .58 });
    }
    H._bo(giots);

    // 3. Các chén trà nóng vừa rót đầy trên bàn đồng loạt bay nhẹ sang mời từng đồng đội -> hương trà thanh tẩy & hồi máu!
    const amRest = toW(.55, banTop + .02, -.16);
    await tw(230, k => {
      chens.forEach((m, i) => {
        if (!m) return;
        const cp = cupPos[i], dst = ds[i].noi('tam');
        const p = cung(cp, [dst.x, dst.y, dst.z], k, .42);
        m.position.set(p[0], p[1], p[2]);
        m.scale.setScalar(max(.001, cupSc * (1 - k * .65)));
      });
      if (am) {
        am.position.set(cur[0] + (amRest[0] - cur[0]) * k, cur[1] + (amRest[1] - cur[1]) * k, cur[2] + (amRest[2] - cur[2]) * k);
        am.rotation.z = 0;
      }
    }, 'in');

    S.am('heal');
    chopD(H, tam, '#62f2b0', 20, 380);
    if (H.vong) H.vong([chan.x, .08, chan.z], '#5ce8a8', 3.2, { ms: 480 });
    for (let i = 0; i < ds.length; i++) {
      const c = ds[i], pC = c.noi('chan'), pT = c.noi('tam');
      if (H.nuocVo) H.nuocVo(pArr(pC), 1.05, 1);
      H.hoiMau(pC, { beo: c.diem.beo * c.to * 1.32, mau: '#5ce098' });
      if (H.loa) H.loa(pArr(pT), ['#68e8a8', '#fff8d4'], 1.35, 300);
      banTan(H, pT, ['#6ee8a8', '#ffe994'], 22, .85, 2.0);
      if (vuongs[i]) {
        vuongs[i].position.set(pC.x, .02, pC.z);
        tw(320, k => {
          vuongs[i].scale.setScalar(max(.001, .88 * sin(k * PI)));
          vuongs[i].rotation.y = k * 3.6;
        });
      }
      if (c.song) c.nhay(.38, 280);
    }
    await tw(220, k => {
      const sh = max(.001, 1 - k);
      if (am) am.scale.setScalar(amSc * sh);
      if (ban) ban.scale.setScalar(banSc * sh);
      if (du) du.scale.setScalar(1.24 * sh);
      chens.forEach(m => m && m.scale.setScalar(.35 * sh));
    });
    boDS(vat);
    S.toi(0, 360);
    if (!calm()) await S.cam.ve(340);
  }

  // 11. Bó Đuốc Rước Đêm — "Rước một vòng quanh đảo, tới sáng mới tàn." (Cả phe địch mất 8% máu + Cay mắt 2 lượt)
  // Vòng đá lửa (dc_daulua) ôm gọn vừa khít đội hình địch; 6 bó đuốc cầm thẳng đứng rước vòng quanh vành ngoài (không kẹt vào đá!),
  // lửa & khói cay mắt phun ra ĐÚNG TỪ ĐẦU NGỌN ĐUỐC trên cao kèm 2 lồng đèn đỏ treo cao rực rỡ đêm hội rồi chụm lại nổ cột lửa!
  async function b_duoc(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const duocs = [0, 1, 2, 3, 4, 5].map(() => datVat('dc_boduoc', .001));
    const daLua = datVat('dc_daulua', .001);
    const dens = [0, 1].map(() => datVat('dc_denlong', .001));
    vat.push(daLua, ...duocs, ...dens);

    const duocSc = .94;
    S.toi(.64, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.05, tam.z], xa: 10.2, goc: -58, cao: 24, tranh: 0 }, 340);
    if (daLua) daLua.position.set(chan.x, 0, chan.z);
    if (H.luoiSan) H.luoiSan([chan.x, .04, chan.z], 2.75, 1.55, { mau: '#ff4214', mau2: '#ffe478' });

    let tickFx = 0;
    await tw(620, k => {
      const r = 2.6 - k * 1.05; // kết thúc ở bán kính 1.55m ôm vừa đẹp quanh vành đá lửa, không cắm xuyên đá!
      const sc = duocSc * min(1, EASE.back(min(1, k * 3)));
      if (daLua) daLua.scale.setScalar(max(.001, .92 * min(1, k * 2.6)));
      dens.forEach((d, i) => {
        if (!d) return;
        // Hai lồng đèn đỏ treo cao trên không phía sau vòng lửa, hòa sắc đêm rước đuốc!
        d.position.set(chan.x + 1.45, 2.25 + sin(k * PI * 3 + i) * .12, chan.z + (i ? 1.75 : -1.75));
        d.rotation.y = k * 1.4;
        d.scale.setScalar(max(.001, .46 * min(1, k * 3)));
      });
      duocs.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * 2 / 6 + k * PI * 3.6;
        const x = chan.x + cos(a) * r, z = chan.z + sin(a) * r;
        const y0 = .14 + Math.abs(sin(k * PI * 4 + i)) * .16;
        const tilt = .20 + k * .24;
        const yawIn = atan2(chan.x - x, chan.z - z);
        m.position.set(x, y0, z);
        m.rotation.set(tilt, yawIn, 0);
        m.scale.setScalar(max(.001, sc));

        // Tọa độ chính xác của NGỌN ĐUỐC đang cháy (đỉnh local y = 1.56 * sc nghiêng vào tâm!)
        const tipL = 1.56 * sc;
        const tipX = x + sin(yawIn) * sin(tilt) * tipL;
        const tipY = y0 + cos(tilt) * tipL;
        const tipZ = z + cos(yawIn) * sin(tilt) * tipL;
        if (k * 22 > tickFx) {
          tickFx++;
          if (H.luaLen) H.luaLen([tipX, tipY - .12, tipZ], 4, { r: .22, to: .90, len: 1.25 });
          if (H.khoi2) H.khoi2([tipX, tipY + .18, tipZ], 2, { mau: '#4a3538', mau2: '#c9a68a', r: .32, to: .84, op: .54 });
        }
      });
    }, 'io');

    // CAO TRÀO: 6 ngọn đuốc chụm tụ bùng cột lửa rực rỡ + khói cay mắt bao trùm từng đối phương!
    S.am('big');
    S.cam.rung(.2);
    chopD(H, [chan.x, 1.2, chan.z], '#ff4818', 26, 440);
    if (H.cotLua) H.cotLua([chan.x, .05, chan.z], { to: 1.32 });
    if (H.vong) {
      H.vong([chan.x, 1.0, chan.z], '#ff581c', 3.1, { dung: 1, ms: 460 });
      H.vong([chan.x, .08, chan.z], '#ffaa28', 3.4, { ms: 500 });
    }
    if (H.loa) H.loa([chan.x, 1.15, chan.z], ['#ff5218', '#fff0a8'], 2.0, 380);
    if (H.luaLen) H.luaLen([chan.x, .1, chan.z], 20, { r: 1.65, to: 1.32, len: 1.85 });
    if (H.khoi2) H.khoi2([chan.x, 1.0, chan.z], 14, { mau: '#382a30', mau2: '#b8947a', r: 1.6, to: 1.3, op: .7 });
    for (const c of ds) {
      H.no(c.noi('tam'), 'lua', { n: 18, luc: 1.4, len: 1.4 });
      banTia(H, c.noi('tam'), ['#ff581c', '#ffe262'], 18, 5.4);
      if (c.song) c.trungDon(1.38);
    }
    await tw(220, k => {
      const sh = max(.001, 1 - k);
      duocs.forEach(m => m && m.scale.setScalar(duocSc * sh));
      if (daLua) daLua.scale.setScalar(.92 * sh);
      dens.forEach(d => d && d.scale.setScalar(.46 * sh));
    });
    boDS(vat);
    S.toi(0, 400);
    if (!calm()) await S.cam.ve(360);
  }

  // 12. Khánh Đá — "Đá mà biết hát, gõ nhẹ thôi là đủ." (Cả đội mình khiên 12% máu)
  // Đặt bệ đá (dc_banchu) NGAY TRƯỚC đội hình, Khánh Đá ngồi khớp khít trên mặt bệ, 2 lồng đèn đỏ dịu hai bên;
  // dùi gỗ vung gõ nhẹ chuẩn giữa mặt đá -> 4 tầng sóng ngọc bích trong trẻo (không lóa trắng) lan tỏa dựng khiên quanh cả đội!
  async function b_khanh(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), base = diemTruocDoi(ds, 1.45), vat = [];
    const ban = datVat('dc_banchu', .001);
    const khanh = datVat('dc_khanhda', .001);
    const dui = datVat('dc_duigo', .001);
    const dens = [0, 1].map(() => datVat('dc_denlong', .001));
    const saos = [...Array(8)].map(() => datVat('dc_saovang', .001));
    const nots = [...Array(8)].map(() => datVat('dc_notnhac', .001));
    vat.push(ban, khanh, dui, ...dens, ...saos, ...nots);

    const faceY = -PI * .22, cF = cos(faceY), sF = sin(faceY);
    const toW = (lx, ly, lz) => [base.x + lx * cF + lz * sF, ly, base.z - lx * sF + lz * cF];
    const banSc = 1.05, banTop = .82 * banSc; // mặt bàn cao đúng 0.86m -> Khánh Đá ngồi khớp lên y = 0.84!
    const khSc = 1.15;
    const tamKh = toW(0, banTop + .82 * khSc, 0); // đúng tâm phiến Khánh Đá

    S.toi(.48, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x + .5, 1.25, tam.z], xa: 10.0, goc: -48, cao: 20, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([base.x, .04, base.z], 2.9, 1.65, { mau: '#36e0cc', mau2: '#e8fffc' });

    await tw(300, k => {
      const e = EASE.back(k);
      if (ban) {
        ban.position.set(base.x, -.25 * (1 - e), base.z);
        ban.rotation.y = faceY;
        ban.scale.setScalar(max(.001, banSc * e));
      }
      if (khanh) {
        khanh.position.set(base.x, banTop - .02 + .22 * (1 - e), base.z);
        khanh.rotation.set(0, faceY, 0);
        khanh.scale.setScalar(max(.001, khSc * e));
      }
      // Dùi gỗ đặt ngay trước mặt phiến đá (+Z cục bộ), khi rotation.x âm (-0.65) đầu dùi gõ thẳng vào đúng mặt Khánh Đá!
      if (dui) {
        const dp = toW(.18, banTop + .38, .86);
        dui.position.set(dp[0], dp[1], dp[2]);
        dui.rotation.set(.32, faceY, 0);
        dui.scale.setScalar(max(.001, .98 * e));
      }
      dens.forEach((d, i) => {
        if (!d) return;
        const p = toW(i ? 1.48 : -1.48, 1.22, -.12);
        d.position.set(p[0], p[1], p[2]);
        d.rotation.y = faceY;
        d.scale.setScalar(max(.001, .42 * e));
      });
    });

    // Một nhịp gõ nhẹ thanh tao: dùi gỗ ngả nhẹ về sau rồi chạm chuẩn giữa mặt Khánh Đá!
    await tw(100, k => { if (dui) dui.rotation.x = .32 + k * .35; }, 'out');
    await tw(95, k => { if (dui) dui.rotation.x = .67 - k * 1.32; }, 'in');
    S.am('shield');
    S.cam.rung(.1);
    chopD(H, tamKh, '#52f5e0', 14, 380);
    if (khanh) tw(260, k => { khanh.rotation.x = sin(k * PI * 3) * (1 - k) * .12; });
    if (dui) tw(120, k => { dui.rotation.x = -.65 + k * .82; }, 'out');

    for (let w = 0; w < 4; w++) {
      if (H.vong) H.vong(tamKh, w % 2 ? '#a8fff2' : '#28d8c2', 1.7 + w * .85, { dung: 1, ms: 440 + w * 105 });
    }
    if (H.vong) H.vong([base.x, .08, base.z], '#4ae8d4', 3.4, { ms: 520 });
    if (H.loa) H.loa(tamKh, ['#40e4ce', '#d8fff8'], 1.3, 320);
    banTia(H, tamKh, ['#52ebd6', '#ffe994'], 24, 5.4);
    for (const c of ds) {
      if (H.set2) H.set2(tamKh, pArr(c.noi('tam')), { ms: 340, day: .16, mau: ['#48ead6', '#ffffff'] });
    }

    await tw(400, k => {
      nots.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = cung(tamKh, pArr(c.noi('tam')), k, .8);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 3.5, k * 5.2 + i, 0);
        m.scale.setScalar(max(.001, .64 * sin(k * PI)));
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = c.noi('tam'), a = i * .785 + k * PI * 3.2;
        m.position.set(p.x + cos(a) * .95, p.y + sin(k * PI + i) * .45, p.z + sin(a) * .95);
        m.rotation.set(k * 5, a, k * 5);
        m.scale.setScalar(max(.001, .48 * sin(k * PI)));
      });
    });

    for (const c of ds) {
      chopD(H, c.noi('tam'), '#52f5e0', 14, 280);
      H.khien(c.noi('chan'), '#4ae6d0', { beo: c.diem.beo * 1.0 * c.to, cao: Math.min(1.9, c.diem.cao) * .9 * c.to });
      banTan(H, c.noi('tam'), ['#62f2df', '#fff8d4'], 20, .85, 1.85);
      if (c.song) c.nhun(1.12, 120).then(() => c.nhun(1, 180, 'back'));
    }
    await tw(220, k => {
      const sh = max(.001, 1 - k);
      if (ban) ban.scale.setScalar(banSc * sh);
      if (khanh) khanh.scale.setScalar(khSc * sh);
      if (dui) dui.scale.setScalar(.98 * sh);
      dens.forEach(d => d && d.scale.setScalar(.42 * sh));
    });
    boDS(vat);
    S.toi(0, 360);
    if (!calm()) await S.cam.ve(340);
  }

  // 13. Kiệu Rước Làng — "Tám người khiêng, cả làng đi theo hò." (Cả đội Hăng 2 lượt + +15 nộ)
  // Đoàn rước đi dọc đại lộ thoáng chính giữa trước đội hình (KHÔNG xuyên qua thú, KHÔNG đâm vào trụ đèn!):
  // Đầu Rồng múa mở đường (z + 2.15) -> Kiệu Rước Làng nhún nhịp 8 người khiêng kèm 2 lọng Dù Giấy hai bên -> Trống Lân & Chiêng Đồng theo sau (z - 2.18), 4 lồng đèn đỏ treo cao dọc đại lộ!
  async function b_kieu(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), [tx, tz] = tamSan(), vat = [];
    const dauRong = datVat('dc_daurong', .001);
    const kieu = datVat('dc_kieuruoc', .001);
    const dus = [0, 1].map(() => datVat('dc_dugiay', .001));
    const trong = datVat('dc_tronglan', .001);
    const chieng = datVat('dc_chieng', .001);
    const dens = [0, 1, 2, 3].map(() => datVat('dc_denlong', .001));
    const saos = [...Array(8)].map(() => datVat('dc_saovang', .001));
    const xus = [...Array(12)].map(() => datVat('dc_dongxu', .001));
    vat.push(dauRong, kieu, trong, chieng, ...dus, ...dens, ...saos, ...xus);

    // Đại lộ rước kiệu đặt gọn ở khoảng trống giữa sân phía trước đội mình (x ≈ -0.42), tuyệt đối không đâm vào đội mình hay phe địch!
    const s = ds[0].s;
    const kx = tx - s * .42;
    const z0 = tz - 2.9, z1 = tz + 2.5;

    S.toi(.48, 220);
    if (!calm()) S.cam.canh({ nhin: [(tam.x + kx) * .5, 1.25, tz], xa: 11.2, goc: -46, cao: 21, tranh: 0 }, 340);
    if (H.luoiSan) H.luoiSan([kx, .04, tz], 3.3, 1.85, { mau: '#ff4220', mau2: '#ffe96e' });

    let tickFx = 0;
    await tw(820, k => {
      const z = z0 + (z1 - z0) * k;
      const nhun = Math.abs(sin(k * PI * 5)) * .30;
      const env = min(1, k * 4.5) * (k > .85 ? (1 - k) / .15 : 1);

      // 1. Đầu Rồng múa lượn dẫn đầu đoàn rước (đi trước kiệu +2.18m theo hướng +Z, thoáng hẳn khỏi đầu đòn khiêng!)
      if (dauRong) {
        const wag = sin(k * PI * 6) * .40;
        dauRong.position.set(kx + wag, .62 + Math.abs(sin(k * PI * 5 + .6)) * .32, z + 2.18);
        dauRong.rotation.set(sin(k * PI * 5) * .12, sin(k * PI * 6) * .32, -wag * .24);
        dauRong.scale.setScalar(max(.001, .96 * env));
      }
      // 2. Kiệu Rước Làng ở giữa đoàn (đòn khiêng dọc theo trục Z đúng hướng di chuyển!)
      if (kieu) {
        kieu.position.set(kx, .18 + nhun, z);
        kieu.rotation.set(sin(k * PI * 5) * .06, 0, cos(k * PI * 5) * .08);
        kieu.scale.setScalar(max(.001, 1.02 * env));
      }
      // 3. Hai lọng Dù Giấy lễ hội nghiêng che hai bên kiệu rước (thoáng rộng kx ± 1.38m, không chạm thân kiệu hay trống lân!)
      dus.forEach((d, i) => {
        if (!d) return;
        const sgn = i ? 1 : -1;
        d.position.set(kx + sgn * 1.38, .16 + nhun * .55, z - .10);
        d.rotation.set(0, k * 1.8 * sgn, -sgn * .16);
        d.scale.setScalar(max(.001, .86 * env));
      });
      // 4. Trống Lân & Chiêng Đồng theo sau cuối đoàn (z - 2.18m, tách gọn hai bên thoáng khỏi đòn sau của kiệu!)
      if (trong) {
        trong.position.set(kx - .78, .05 + nhun * .35, z - 2.18);
        trong.rotation.y = .35 + sin(k * PI * 5) * .18;
        trong.scale.setScalar(max(.001, .88 * env));
      }
      if (chieng) {
        chieng.position.set(kx + .84, .05 + nhun * .35, z - 2.22);
        chieng.rotation.y = -.35 - sin(k * PI * 5) * .2;
        chieng.scale.setScalar(max(.001, .68 * env));
      }
      // 5. Bốn lồng đèn đỏ treo cao hai bên đại lộ rước hội (thoáng mặt đất, không bao giờ cản đầu rồng!)
      dens.forEach((d, i) => {
        if (!d) return;
        const side = i % 2 ? 1 : -1, end = i < 2 ? -1 : 1;
        d.position.set(kx + side * 1.85, 2.25 + sin(k * PI * 3 + i) * .1, tz + end * 1.85);
        d.rotation.y = k * 1.6 * side;
        d.scale.setScalar(max(.001, .44 * env));
      });
      // 6. Sao vàng & xu hội tung bay rộn ràng quanh kiệu rước
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * .785 + k * PI * 4.2, r = 1.45 + sin(k * PI + i) * .35;
        m.position.set(kx + cos(a) * r, 1.35 + sin(k * PI * 2 + i) * .65, z + sin(a) * r);
        m.rotation.set(k * 5.5, a, k * 4.5);
        m.scale.setScalar(max(.001, .48 * sin(k * PI)));
      });
      xus.forEach((m, i) => {
        if (!m) return;
        const a = i * .52 + k * 5.2, r = .7 + k * 1.5;
        m.position.set(kx + cos(a) * r, 2.5 - k * 2.0 + (i % 3) * .32, z + sin(a) * r);
        m.rotation.set(k * 8.5, a, k * 6.5);
        m.scale.setScalar(max(.001, .36 * sin(k * PI)));
      });
      if (k * 9 > tickFx) {
        tickFx++;
        S.cam.rung(.075);
        chopD(H, [kx, 1.35, z], '#ffaa28', 15, 220);
        banTia(H, [kx, 1.3, z], ['#ff4228', '#ffe45e'], 14, 5.2);
      }
    }, 'io');

    // CAO TRÀO LỄ HỘI: song cột lửa vàng đỏ hai đầu đại lộ + chiêng trống vang dội + cả đội hò reo nhận Hăng & Nộ!
    S.am('big');
    S.cam.rung(.18);
    chopD(H, tam, '#ffd84a', 28, 460);
    if (H.cotLua) {
      H.cotLua([kx, .05, tz - 1.45], { to: .9 });
      H.cotLua([kx, .05, tz + 1.45], { to: .9 });
    }
    if (H.vong) {
      H.vong(pArr(tam), '#ffd84a', 3.6, { dung: 1, ms: 500 });
      H.vong([chan.x, .08, chan.z], '#ff4824', 3.8, { ms: 520 });
    }
    if (H.loa) H.loa(pArr(tam), ['#ff4824', '#fff5b0'], 2.2, 420);
    for (const c of ds) {
      if (H.luaLen) H.luaLen(pArr(c.noi('chan')), 14, { r: .8, to: 1.2, len: 1.65, mau: '#ff4222', mau2: '#ffe45e' });
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff5430'], 22, .9, 2.1);
      if (c.song) c.nhay(.5, 320);
    }
    boDS(vat);
    S.toi(0, 400);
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
