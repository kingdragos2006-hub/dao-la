// ===== Diễn hoạt 3D hoành tráng trên sân đấu cho toàn bộ 13 vật phẩm Hành Trang (8 Quà Quê + 5 Bảo Vật Làng) =====
// Tận dụng các đạo cụ 3D mới (dc_khoai, dc_che, dc_omai, dc_banhda, dc_nuocvoi, dc_machnha, dc_ongbong, dc_hatbong,
// dc_chaohanh, dc_moca, dc_duigo, dc_amche, dc_boduoc, dc_khanhda, dc_kieuruoc + 3 mô hình GLB CC0 dc_chentra, dc_chieng, dc_saovang)
// kết hợp cùng kho đạo cụ dân gian có sẵn (dc_bepthan, dc_than, dc_dabao, dc_denlong, dc_trongdong, dc_tronglan, dc_notnhac, dc_dongxu).

const dienHanhTrang = (() => {
  const { sin, cos, PI, atan2, hypot, min, max } = Math;

  // Dựng một đạo cụ 3D từ kho LUOI và tự đăng ký vào SAN.themVat để luôn thu dọn sạch nếu bị ngắt trận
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

  // Đường cong cung tròn từ A tới B
  const cung = (a, b, k, cao = 1.2) => [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k + 4 * cao * k * (1 - k),
    a[2] + (b[2] - a[2]) * k,
  ];

  // Hiệu ứng phụ chung cho từng kiểu hạt bay lấp lánh
  const banTia = (H, p, mau, n = 14, v = 4.6) => {
    if (H.tia) H.tia(pArr(p), mau, n, { v, to: 1.15 });
    else H.no(p, 'trang', { n: Math.min(10, n), luc: .9, len: 1.3 });
  };
  const banTan = (H, p, mau, n = 14, r = .7, len = 1.5) => {
    if (H.tan) H.tan(pArr(p), mau, n, { r, len, to: 1.15 });
  };

  // =========================================================================
  // 8 QUÀ QUÊ (QUA): mỗi món một màn diễn 3D đúng mô tả & giàu cảm xúc
  // =========================================================================

  // 1. Khoai Lùi Tro — "Bới từ bếp ra, vừa thổi vừa ăn." (hồi 28% máu)
  async function q_khoai(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const bepPos = v3(pC.x + t.s * 1.15, 0, pC.z + .35);
    const bep = datVat('dc_bepthan', .001), khoai = datVat('dc_khoai', .001);
    const thans = [0, 1, 2].map(() => datVat('dc_than', .001));
    vat.push(bep, khoai, ...thans);
    if (bep) bep.position.copy(bepPos);
    if (khoai) khoai.position.set(bepPos.x, .35, bepPos.z);

    // Bếp than trồi lên, than đỏ ửng sáng và khoai lùi bới từ tro bếp bật lên
    S.cam.nhich({ ve: t, gan: 1.14, k: .32 }, 260);
    await tw(220, k => {
      const e = EASE.back(k);
      if (bep) bep.scale.setScalar(max(.001, .95 * e));
      thans.forEach((m, i) => {
        if (!m) return;
        const a = i * 2.1 + k * 2.4;
        m.position.set(bepPos.x + cos(a) * .42 * k, .24 + sin(k * PI) * .42, bepPos.z + sin(a) * .42 * k);
        m.rotation.set(k * 4, a, k * 3);
        m.scale.setScalar(max(.001, .42 * e));
      });
      if (khoai) {
        khoai.position.set(bepPos.x, .38 + k * .92, bepPos.z);
        khoai.scale.setScalar(max(.001, 1.05 * e));
        khoai.rotation.y = k * 3.2;
      }
    });
    if (H.khoi2) H.khoi2([bepPos.x, .55, bepPos.z], 7, { mau: '#d9cfc2', mau2: '#fff5e0', r: .38, to: .95 });
    banTan(H, [bepPos.x, .7, bepPos.z], ['#ff8a2a', '#ffe88a'], 16, .55, 1.6);

    // Củ khoai nóng hổi bay vòng cung tỏa khói thơm về phía đồng đội
    const a0 = [bepPos.x, 1.3, bepPos.z], b0 = [pT.x, pT.y + .2, pT.z];
    await tw(320, k => {
      const p = cung(a0, b0, k, .85);
      if (khoai) {
        khoai.position.set(p[0], p[1], p[2]);
        khoai.rotation.set(k * 3, k * 6.5, sin(k * PI) * .4);
        khoai.scale.setScalar(max(.001, 1.05 * (1 - k * .35)));
      }
      if (bep) bep.scale.setScalar(max(.001, .95 * (1 - k)));
      thans.forEach(m => m && m.scale.setScalar(max(.001, .42 * (1 - k))));
    }, 'io');

    // Đồng đội đón khoai nhảy vui, bùng hào quang hồi phục ấm áp
    S.am('heal');
    H.hoiMau(pC, { beo: t.diem.beo * t.to * 1.15, mau: '#ffad38' });
    if (H.loa) H.loa(pArr(pT), ['#ff9c38', '#fff4c4'], 1.25, 300);
    banTan(H, pT, ['#ff9c38', '#ffe994'], 18, .7, 1.8);
    if (t.song) t.nhay(.34, 300);
    boDS(vat);
    await wait(160);
  }

  // 2. Chè Đậu Ván — "Sánh tới mức cắm thìa đứng được." (khiên 22% máu)
  async function q_che(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), pD = t.noi('dinh'), vat = [];
    const che = datVat('dc_che', .001);
    const saos = [0, 1, 2].map(() => datVat('dc_saovang', .001));
    vat.push(che, ...saos);

    S.cam.nhich({ ve: t, gan: 1.15, k: .34 }, 260);
    // Bát chè đậu ván cắm thìa đứng thẳng hạ xuống xoay vòng trên đầu đồng đội
    await tw(280, k => {
      const e = EASE.back(k);
      if (che) {
        che.position.set(pD.x, pD.y + 1.35 - k * .65, pD.z);
        che.scale.setScalar(max(.001, 1.05 * e));
        che.rotation.y = k * 4.5;
      }
    });
    // Rót luồng chè vàng sóng sánh + 3 ngôi sao vàng xoay thành lớp khiên óng ánh
    await tw(360, k => {
      if (che) {
        che.position.set(pD.x, pD.y + .70 + sin(k * PI) * .18, pD.z);
        che.rotation.set(sin(k * PI) * .35, 4.5 + k * 5.2, sin(k * PI) * .25);
        che.scale.setScalar(max(.001, 1.05 * (k > .75 ? (1 - k) / .25 : 1)));
      }
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * 2 / 3 + k * PI * 3.2, r = (t.diem.beo * t.to + .58) * (1 - k * .15);
        m.position.set(pT.x + cos(a) * r, pT.y - .1 + sin(k * PI + i) * .45, pT.z + sin(a) * r);
        m.rotation.set(k * 5, a, k * 4);
        m.scale.setScalar(max(.001, .45 * sin(k * PI)));
      });
    }, 'io');

    S.am('shield');
    H.khien(pC, '#f2c144', { beo: t.diem.beo * .95 * t.to, cao: Math.min(1.85, t.diem.cao) * .84 * t.to });
    if (H.loa) H.loa(pArr(pT), ['#f7c644', '#fff8d4'], 1.35, 320);
    banTan(H, pT, ['#ffd94a', '#a8f0c8'], 20, .8, 1.6);
    if (t.song) t.nhun(1.1, 140).then(() => t.nhun(1, 200, 'back'));
    boDS(vat);
    await wait(160);
  }

  // 3. Ô Mai Gừng — "Cay lên tới mũi, tỉnh cả buổi chiều." (+35 nộ)
  async function q_omai(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pT = t.noi('tam'), pD = t.noi('dinh'), vat = [];
    const hu = datVat('dc_omai', .001);
    const saos = [0, 1, 2, 3].map(() => datVat('dc_saovang', .001));
    vat.push(hu, ...saos);

    S.cam.nhich({ ve: t, gan: 1.16, k: .34 }, 240);
    const st = [pT.x + t.s * .95, pT.y + .35, pT.z + .35];
    await tw(260, k => {
      const e = EASE.back(k);
      if (hu) {
        hu.position.set(st[0], st[1] + sin(k * PI * 3) * .08, st[2]);
        hu.scale.setScalar(max(.001, 1.05 * e));
        hu.rotation.set(sin(k * 18) * .15, k * 3.8, cos(k * 18) * .12);
      }
    });
    // Hũ ô mai gừng bật tung vị cay nồng, bùng xoáy sao vàng & cột nộ rực lửa
    S.am('up');
    if (H.vong) H.vong(pArr(pT), '#ffaa22', 1.45, { dung: 1, ms: 340 });
    banTia(H, pT, ['#ff6824', '#ffe878'], 22, 5.4);
    if (H.loa) H.loa(pArr(pT), ['#ff8a24', '#fff5b8'], 1.45, 320);
    S.cam.rung(.08);
    if (t.song) t.loe(.45, 220);

    await tw(320, k => {
      if (hu) {
        hu.position.set(st[0] + (pT.x - st[0]) * k * .6, st[1] + k * .5, st[2] + (pT.z - st[2]) * k * .6);
        hu.scale.setScalar(max(.001, 1.05 * (1 - k)));
      }
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * .5 + k * PI * 4, r = .3 + k * .85;
        m.position.set(pT.x + cos(a) * r, pT.y - .3 + k * 1.45, pT.z + sin(a) * r);
        m.rotation.set(k * 7, a, k * 6);
        m.scale.setScalar(max(.001, .52 * sin(k * PI)));
      });
    });
    banTan(H, pD, ['#ff5e28', '#ffe46b'], 18, .65, 2.0);
    if (t.song) t.nhay(.38, 280);
    boDS(vat);
    await wait(140);
  }

  // 4. Bánh Đa Ớt — "Cắn một miếng cả xóm nghe thấy." (Hăng 2 lượt, +30% ST)
  async function q_ot(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const banh = datVat('dc_banhda', .001);
    vat.push(banh);

    S.cam.nhich({ ve: t, gan: 1.18, k: .36 }, 250);
    const dir = atan2(S.cam.c.position.x - pT.x, S.cam.c.position.z - pT.z);
    // Chiếc bánh đa ớt xoay tròn phóng tới ngay trước mặt đồng đội
    await tw(260, k => {
      if (banh) {
        banh.position.set(pT.x + t.s * 1.2 * (1 - k), pT.y + .25 + sin(k * PI) * .45, pT.z + .35 * (1 - k));
        banh.rotation.set(0, dir + k * PI * 2, sin(k * PI) * .25);
        banh.scale.setScalar(max(.001, 1.15 * EASE.back(k)));
      }
    });
    // CẮN RỘP! Vỡ giòn bùng lửa ớt đỏ rực + cột khí thế Hăng xung quanh
    S.am('big');
    S.cam.rung(.12);
    if (H.vong) H.vong(pArr(pT), '#ff4620', 1.65, { dung: 1, ms: 380 });
    H.no(pT, 'lua', { n: 22, luc: 1.4, len: 1.5 });
    if (H.luaLen) H.luaLen(pArr(pC), 14, { r: .85, to: 1.2, len: 1.65, mau: '#ff3818', mau2: '#ffe052' });
    banTia(H, pT, ['#ff4418', '#ffd94a'], 22, 5.8);
    if (t.song) { t.nhuom('#ff6628', .32, 160).then(() => t.nhuom('#ff6628', 0, 320)); t.nhay(.42, 300); }
    boDS(vat);
    await wait(240);
  }

  // 5. Nước Vối Đá — "Một ca to, chuyền tay nhau uống." (Cả đội gỡ xấu + hồi 6% máu)
  async function q_voi(S, H, ds) {
    if (!ds.length) return;
    const vat = [];
    const ca = datVat('dc_nuocvoi', .001);
    const das = [0, 1, 2, 3].map(() => datVat('dc_dabao', .001));
    vat.push(ca, ...das);

    S.cam.nhich({ ve: tamDoi(ds), gan: 1.08, k: .25 }, 260);
    // Ca nước vối to bay chuyền lần lượt qua từng đồng đội trong đội!
    let prev = [ds[0].noi('dinh').x - .6, ds[0].noi('dinh').y + 1.3, ds[0].noi('dinh').z];
    for (let idx = 0; idx < ds.length; idx++) {
      const c = ds[idx], pD = c.noi('dinh'), pT = c.noi('tam'), pC = c.noi('chan');
      const dst = [pD.x, pD.y + .75, pD.z];
      await tw(idx === 0 ? 220 : 190, k => {
        const p = cung(prev, dst, k, .45);
        if (ca) {
          ca.position.set(p[0], p[1], p[2]);
          ca.scale.setScalar(max(.001, 1.05 * (idx === 0 ? EASE.back(k) : 1)));
          ca.rotation.set(0, k * 2.4, sin(k * PI) * .55);
        }
      }, 'io');
      prev = dst;
      // Nghiêng ca dội nước vối đá mát rượi, rửa sạch hiệu ứng xấu!
      H.no(pT, 'nuoc', { n: 12, luc: 1.0, len: 1.3 });
      H.hoiMau(pC, { beo: c.diem.beo * c.to, mau: '#48d6a8' });
      if (H.loa) H.loa(pArr(pT), ['#5ce6d8', '#e8fff9'], 1.15, 240);
      banTan(H, pT, ['#68e8d8', '#d4ffef'], 12, .65, 1.6);
      das.forEach((m, i) => {
        if (!m) return;
        const a = i * 1.57 + idx;
        m.position.set(pT.x + cos(a) * .65, pT.y + .35, pT.z + sin(a) * .65);
        m.scale.setScalar(.32);
        m.rotation.set(a, idx, a * 2);
      });
      if (c.song) c.nhun(1.08, 100).then(() => c.nhun(1, 160, 'back'));
    }
    await tw(160, k => {
      if (ca) ca.scale.setScalar(max(.001, 1.05 * (1 - k)));
      das.forEach(m => m && m.scale.setScalar(max(.001, .32 * (1 - k))));
    });
    boDS(vat);
  }

  // 6. Kẹo Mạch Nha — "Dính răng, dính tay, dính luôn cả ý định." (1 địch Chậm + Nứt giáp + Đẩy cuối hàng chờ)
  async function q_nha(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pT = t.noi('tam'), pC = t.noi('chan'), vat = [];
    const hu = datVat('dc_machnha', .001);
    vat.push(hu);

    // Điểm ném từ phía đội mình băng ngang sân tới mục tiêu địch
    const [tx0, tz0] = tamSan();
    const startP = [tx0 - 1.6, 1.4, tz0];
    S.cam.nhich({ ve: t, gan: 1.15, k: .34 }, 260);

    // Hũ mạch nha nổi lên rồi phóng dải kẹo dẻo vàng óng dính chặt vào địch
    await tw(200, k => {
      if (hu) {
        hu.position.set(startP[0], startP[1], startP[2]);
        hu.scale.setScalar(max(.001, 1.05 * EASE.back(k)));
        hu.rotation.y = k * 4;
      }
    });
    const soi = [...Array(7)].map(() => H._m('vien', '#ffc838', 1.35));
    await tw(300, k => {
      const p = cung(startP, [pT.x, pT.y, pT.z], k, 1.05);
      if (hu) {
        hu.position.set(p[0], p[1], p[2]);
        hu.rotation.set(k * 7, k * 5, k * 4);
      }
      soi.forEach((m, i) => {
        const u = max(0, k - i * .06);
        const q = cung(startP, [pT.x, pT.y, pT.z], u, 1.05);
        m.x = q[0]; m.y = q[1]; m.z = q[2];
        const sz = .26 * (1 - i * .09) * (u > 0 ? 1 : 0);
        m.a = m.b = m.c = sz;
      });
    }, 'in');
    H._bo(soi);

    // Dính chặt bẹp xuống + vòng mạch nha vàng quấn quanh chân + giật lùi nứt giáp
    S.cam.rung(.11);
    H.no(pT, 'dat', { n: 18, luc: 1.25, len: 1.3 });
    if (H.vong) H.vong(pArr(pC), '#ffbe2e', 1.35, { ms: 420 });
    banTan(H, pT, ['#ffc636', '#fff098'], 18, .75, 1.1);
    if (t.song) { t.nhuom('#f0a824', .38, 120).then(() => t.nhuom('#f0a824', 0, 380)); t.trungDon(1.3); }
    await tw(180, k => { if (hu) hu.scale.setScalar(max(.001, 1.05 * (1 - k))); });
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
    const hats = [...Array(14)].map(() => datVat('dc_hatbong', .001));
    vat.push(ong, ...hats);

    S.cam.nhich({ ve: dichTam, gan: 1.1, k: .28 }, 260);
    // Ống gang nổ bỏng gạo rơi bịch xuống giữa sân, chĩa thẳng sang đội địch và rung bần bật nén áp suất!
    if (ong) { ong.position.copy(ongPos); ong.rotation.y = yaw; }
    await tw(320, k => {
      if (ong) {
        const sc = 1.25 * min(1, EASE.back(min(1, k * 2.2)));
        const rung = k > .45 ? (k - .45) * .22 : 0;
        ong.position.set(ongPos.x + sin(k * 90) * rung, ongPos.y + (1 - min(1, k * 2.5)) * 1.4, ongPos.z + cos(k * 85) * rung);
        ong.scale.set(sc * (1 + rung * .7), sc * (1 - rung * .4), sc * (1 + rung * .7));
      }
    });
    if (H.khoi2) H.khoi2([ongPos.x, .75, ongPos.z], 8, { mau: '#d9d4cc', mau2: '#fff9ec', r: .45, to: 1.0 });

    // BÙM!! Nắp bật tung, luồng khói lửa & 14 khúc bỏng gạo 3D bắn xối xả khắp đội địch!
    S.am('big');
    S.cam.rung(.18);
    const mieng = [ongPos.x + sin(yaw) * .85, .65, ongPos.z + cos(yaw) * .85];
    if (H.vong) H.vong(mieng, '#ffe268', 1.9, { dung: 1, ms: 420 });
    if (H.loa) H.loa(mieng, ['#ff7a24', '#fff8d4'], 1.7, 340);
    H.no(v3(...mieng), 'lua', { n: 24, luc: 1.5, len: 1.5 });

    const targets = hats.map((_, i) => {
      const c = ds[i % ds.length], p = c.noi('tam');
      return [p.x + (Math.random() - .5) * .9, p.y + (Math.random() - .5) * .6, p.z + (Math.random() - .5) * .9];
    });
    await tw(340, k => {
      if (ong) ong.scale.setScalar(max(.001, 1.25 * (1 - k * .8)));
      hats.forEach((m, i) => {
        if (!m) return;
        const p = cung(mieng, targets[i], k, .65 + (i % 3) * .32);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * (8 + i), k * (6 + i), k * 9);
        m.scale.setScalar(max(.001, (.78 + (i % 3) * .16) * (k > .8 ? (1 - k) / .2 : 1)));
      });
    }, 'out');

    for (const c of ds) {
      H.no(c.noi('tam'), 'lua', { n: 12, luc: 1.0, len: 1.2 });
      banTia(H, c.noi('tam'), ['#ffe88a', '#ffffff'], 12, 4.5);
      if (c.song) c.trungDon(1.05);
    }
    boDS(vat);
    await wait(160);
  }

  // 8. Cháo Hành — "Bát cháo làm người ta muốn đứng dậy sống tiếp." (Hồi sinh đồng đội đã gục với 25% máu)
  async function q_chao(S, H, ds) {
    const t = ds[0]; if (!t) return;
    const pC = t.noi('chan'), pT = t.noi('tam'), vat = [];
    const bat = datVat('dc_chaohanh', .001);
    const saos = [0, 1, 2, 3].map(() => datVat('dc_saovang', .001));
    vat.push(bat, ...saos);

    S.toi(.42, 220);
    if (H.D) H.D.roi(t, '#ffe99e');
    S.cam.nhich({ ve: t, gan: 1.22, k: .45 }, 340);

    // Bát cháo hành hoa lam tỏa hơi ấm dịu dàng từ trên cao hạ xuống trong cột nắng sớm
    await tw(460, k => {
      const e = EASE.out(k);
      if (bat) {
        bat.position.set(pC.x, 2.6 - e * 1.35 + sin(k * PI * 2) * .08, pC.z);
        bat.scale.setScalar(max(.001, 1.18 * min(1, EASE.back(min(1, k * 2)))));
        bat.rotation.y = k * 3.2;
      }
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * .5 + k * PI * 2.8, r = .95 * (1 - k * .35);
        m.position.set(pC.x + cos(a) * r, .3 + k * 1.65, pC.z + sin(a) * r);
        m.rotation.set(k * 4, a, k * 5);
        m.scale.setScalar(max(.001, .45 * sin(k * PI)));
      });
    });

    // Luồng sinh khí xanh hành & vàng ấm tuôn tràn hồi sinh đồng đội
    S.am('up');
    if (H.khoi2) H.khoi2([pC.x, .65, pC.z], 10, { mau: '#d9f7c4', mau2: '#fffce8', r: .65, to: 1.15, op: .55 });
    H.hoiMau(pC, { beo: t.diem.beo * t.to * 1.35, mau: '#7ae884' });
    if (H.loa) H.loa(pArr(pT), ['#9cf588', '#fff8d0'], 1.6, 380);
    banTan(H, pC, ['#8ef28a', '#ffe88a'], 24, .95, 2.1);

    await tw(200, k => { if (bat) bat.scale.setScalar(max(.001, 1.18 * (1 - k))); });
    boDS(vat);
    if (H.D) H.D.roi(null);
    S.toi(0, 320);
  }

  // =========================================================================
  // 5 BẢO VẬT LÀNG (BAU): đại cảnh 3D điện ảnh với camera, ánh sáng & đạo cụ lễ hội!
  // =========================================================================

  // 9. Mõ Cá Gỗ — "Treo ở đầu đình, bụng rỗng nên kêu to." (Cả đội mình +25 nộ)
  async function b_mo(S, H, ds) {
    const [tx0, tz0] = tamSan(), cen = v3(tx0, 1.7, tz0), vat = [];
    const mo = datVat('dc_moca', .001), dui = datVat('dc_duigo', .001);
    const dens = [-1.45, 1.45].map(() => datVat('dc_denlong', .001));
    const nots = [...Array(8)].map(() => datVat('dc_notnhac', .001));
    vat.push(mo, dui, ...dens, ...nots);

    S.toi(.52, 220);
    if (!calm()) S.cam.canh({ nhin: [cen.x, 1.25, cen.z], xa: 9.8, goc: -42, cao: 18, tranh: 0 }, 360);

    // Mõ cá gỗ sơn son thếp vàng hiện uy nghi giữa sân kèm 2 đèn lồng đầu đình
    await tw(300, k => {
      const e = EASE.back(k);
      if (mo) { mo.position.set(cen.x, cen.y + .45 * (1 - e), cen.z); mo.scale.setScalar(max(.001, 1.45 * e)); mo.rotation.y = -PI * .35; }
      if (dui) { dui.position.set(cen.x + .95, cen.y + .75, cen.z + .45); dui.scale.setScalar(max(.001, 1.25 * e)); dui.rotation.set(0, 0, -1.1); }
      dens.forEach((d, i) => {
        if (!d) return;
        d.position.set(cen.x + (i ? 1.55 : -1.55), 2.15 + sin(k * PI) * .15, cen.z - .4);
        d.scale.setScalar(max(.001, .95 * e));
      });
    });

    // HAI NHỊP GÕ MÕ RỀN VANG: mỗi nhịp bật sóng âm vàng kim & đàn nốt nhạc 3D lan khắp đội mình!
    for (let hit = 0; hit < 2; hit++) {
      await tw(110, k => { if (dui) dui.rotation.z = -1.1 - k * .65; }, 'out');
      await tw(90, k => { if (dui) dui.rotation.z = -1.75 + k * 1.45; }, 'in');
      S.am(hit ? 'big' : 'card');
      S.cam.rung(hit ? .16 : .1);
      if (H.vong) H.vong(pArr(cen), '#ffd84a', hit ? 3.2 : 2.3, { dung: 1, ms: 440 });
      if (H.loa) H.loa(pArr(cen), ['#ffae28', '#fff8cc'], hit ? 1.9 : 1.35, 320);
      banTia(H, cen, ['#ffca28', '#fff5b8'], 24, 6.2);
      if (mo) tw(180, k => { const s = 1.45 * (1 + .18 * sin(k * PI)); mo.scale.set(s * 1.08, s * .92, s * 1.08); });
      await wait(hit ? 80 : 120);
    }

    // Nốt nhạc 3D tỏa từ mõ cá bay thẳng về từng đồng đội nạp đầy nộ
    await tw(380, k => {
      nots.forEach((m, i) => {
        if (!m || !ds.length) return;
        const c = ds[i % ds.length], dst = pArr(c.noi('tam'));
        const p = cung(pArr(cen), dst, k, .8 + (i % 3) * .35);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 4, k * 6 + i, sin(k * PI) * .5);
        m.scale.setScalar(max(.001, .68 * sin(k * PI)));
      });
      if (mo) mo.scale.setScalar(max(.001, 1.45 * (1 - k)));
      if (dui) dui.scale.setScalar(max(.001, 1.25 * (1 - k)));
      dens.forEach(d => d && d.scale.setScalar(max(.001, .95 * (1 - k))));
    });

    for (const c of ds) {
      if (H.loa) H.loa(pArr(c.noi('tam')), ['#ffbb28', '#fff7cc'], 1.25, 280);
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff7b28'], 16, .7, 1.9);
      if (c.song) c.nhay(.38, 280);
    }
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(360);
  }

  // 10. Ấm Chè Đầu Đình — "Ai đi qua cũng được mời một chén, không cần quen." (Cả đội hồi 10% máu + gỡ xấu)
  async function b_am(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), vat = [];
    const am = datVat('dc_amche', .001);
    // Dùng đúng mô hình chén trà 3D chuyển từ GLB CC0 Kenney (dc_chentra)!
    const chens = ds.map(() => datVat('dc_chentra', .001));
    vat.push(am, ...chens);

    S.toi(.44, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.15, tam.z], xa: 9.2, goc: -52, cao: 20, tranh: 0 }, 360);

    // Ấm chè lớn hạ xuống giữa đội mình + 3 chén trà nâng lên trước mặt từng đồng đội
    const amP = [tam.x + .25, 2.35, tam.z];
    await tw(320, k => {
      const e = EASE.back(k);
      if (am) { am.position.set(amP[0], amP[1] + .5 * (1 - e), amP[2]); am.scale.setScalar(max(.001, 1.35 * e)); am.rotation.y = k * 2.5; }
      chens.forEach((m, i) => {
        if (!m) return;
        const p = ds[i].noi('tam');
        m.position.set(p.x + ds[i].s * .68, p.y + .25, p.z + .25);
        m.scale.setScalar(max(.001, 1.15 * e));
      });
    });

    // Ấm nghiêng rót 3 dòng trà ngọc vàng óng ả đồng thời vào 3 chén trà!
    const giots = [...Array(18)].map(() => H._m('giot', '#6ee09c', 1.3));
    await tw(460, k => {
      if (am) {
        am.rotation.set(0, 2.5 + k * 2.2, -sin(k * PI) * .52);
        am.position.set(amP[0], amP[1] + sin(k * PI * 2) * .08, amP[2]);
      }
      giots.forEach((g, i) => {
        const c = ds[i % ds.length], dst = c.noi('tam');
        const u = (k * 2.2 + (i / 6) * .33) % 1;
        const p = cung([amP[0], amP[1] + .15, amP[2]], [dst.x + c.s * .68, dst.y + .4, dst.z + .25], u, .35);
        g.x = p[0]; g.y = p[1]; g.z = p[2];
        const sz = .2 * sin(u * PI);
        g.a = g.c = sz; g.b = sz * 1.65;
      });
      chens.forEach((m, i) => {
        if (!m) return;
        const c = ds[i], p = c.noi('tam'), a = k * PI * 2.5 + i * 2.1;
        m.position.set(p.x + cos(a) * .72, p.y + .2 + k * .35, p.z + sin(a) * .72);
        m.rotation.y = -a;
      });
    });
    H._bo(giots);

    // Hương trà ngọc bích bùng lên thanh tẩy mọi hiệu ứng xấu & hồi máu cho cả đội
    S.am('heal');
    for (const c of ds) {
      H.hoiMau(c.noi('chan'), { beo: c.diem.beo * c.to * 1.25, mau: '#5ce098' });
      if (H.loa) H.loa(pArr(c.noi('tam')), ['#68e8a8', '#fff8d4'], 1.35, 320);
      banTan(H, c.noi('tam'), ['#6ee8a8', '#ffe994'], 18, .8, 1.9);
      if (c.song) c.nhay(.32, 280);
    }
    await tw(200, k => {
      if (am) am.scale.setScalar(max(.001, 1.35 * (1 - k)));
      chens.forEach(m => m && m.scale.setScalar(max(.001, 1.15 * (1 - k))));
    });
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(360);
  }

  // 11. Bó Đuốc Rước Đêm — "Rước một vòng quanh đảo, tới sáng mới tàn." (Cả phe địch mất 8% máu + Cay mắt 2 lượt)
  async function b_duoc(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const duocs = [0, 1, 2].map(() => datVat('dc_boduoc', .001));
    vat.push(...duocs);

    S.toi(.64, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.0, tam.z], xa: 9.8, goc: -55, cao: 24, tranh: 0 }, 340);

    // 3 bó đuốc rực lửa quay thành vòng rước đêm tốc độ cao quanh toàn bộ phe địch, kéo theo tường lửa & khói cay!
    let tickFx = 0;
    await tw(620, k => {
      const r = 2.6 - k * 1.45, sc = 1.25 * min(1, EASE.back(min(1, k * 3)));
      duocs.forEach((m, i) => {
        if (!m) return;
        const a = i * PI * 2 / 3 + k * PI * 3.8;
        const x = chan.x + cos(a) * r, z = chan.z + sin(a) * r;
        m.position.set(x, .45 + sin(k * PI * 3 + i) * .22, z);
        m.rotation.set(.28, -a, .22);
        m.scale.setScalar(max(.001, sc));
        if (k * 16 > tickFx) {
          tickFx++;
          if (H.luaLen) H.luaLen([x, .2, z], 3, { r: .3, to: .95, len: 1.35 });
          if (H.khoi2) H.khoi2([x, 1.15, z], 2, { mau: '#4a3538', mau2: '#c9a68a', r: .35, to: .85, op: .55 });
        }
      });
    }, 'io');

    // Khép vòng rước thành đại hỏa cầu & màn khói cay mắt bùng nổ giữa đội địch!
    S.am('big');
    S.cam.rung(.18);
    if (H.vong) H.vong([chan.x, .95, chan.z], '#ff581c', 3.1, { dung: 1, ms: 460 });
    if (H.loa) H.loa([chan.x, 1.1, chan.z], ['#ff5218', '#fff0a8'], 2.0, 380);
    if (H.luaLen) H.luaLen([chan.x, .1, chan.z], 18, { r: 1.65, to: 1.35, len: 1.8 });
    if (H.khoi2) H.khoi2([chan.x, .95, chan.z], 12, { mau: '#382a30', mau2: '#b8947a', r: 1.5, to: 1.3, op: .68 });
    for (const c of ds) {
      H.no(c.noi('tam'), 'lua', { n: 16, luc: 1.35, len: 1.4 });
      banTia(H, c.noi('tam'), ['#ff581c', '#ffe262'], 16, 5.4);
      if (c.song) c.trungDon(1.3);
    }
    await tw(200, k => duocs.forEach(m => m && m.scale.setScalar(max(.001, 1.25 * (1 - k)))));
    boDS(vat);
    S.toi(0, 420);
    if (!calm()) await S.cam.ve(380);
  }

  // 12. Khánh Đá — "Đá mà biết hát, gõ nhẹ thôi là đủ." (Cả đội mình khiên 12% máu)
  async function b_khanh(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const khanh = datVat('dc_khanhda', .001), dui = datVat('dc_duigo', .001);
    const saos = [...Array(6)].map(() => datVat('dc_saovang', .001));
    const nots = [...Array(6)].map(() => datVat('dc_notnhac', .001));
    vat.push(khanh, dui, ...saos, ...nots);

    S.toi(.46, 220);
    const khP = [chan.x - .6, .1, chan.z - .3];
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.15, tam.z], xa: 9.6, goc: -46, cao: 18, tranh: 0 }, 360);

    // Giá khánh đá ngọc bích vươn lên sau lưng đội mình
    await tw(320, k => {
      const e = EASE.back(k);
      if (khanh) { khanh.position.set(khP[0], khP[1] - .4 * (1 - e), khP[2]); khanh.scale.setScalar(max(.001, 1.45 * e)); khanh.rotation.y = PI * .34; }
      if (dui) { dui.position.set(khP[0] + .7, 1.5, khP[2] + .55); dui.scale.setScalar(max(.001, 1.1 * e)); dui.rotation.set(.4, 0, -1.0); }
    });

    // Gõ nhẹ một tiếng thanh tao: 3 tầng sóng ngọc bích + ánh sao lan tỏa dựng khiên cho cả đội!
    await tw(140, k => { if (dui) dui.rotation.z = -1.0 + k * 1.15; }, 'io');
    S.am('shield');
    S.cam.rung(.08);
    const tamKh = [khP[0], 1.25, khP[2]];
    for (let w = 0; w < 3; w++) {
      if (H.vong) H.vong(tamKh, w % 2 ? '#a8fff0' : '#42d8c4', 2.2 + w * .95, { dung: 1, ms: 440 + w * 110 });
    }
    if (H.loa) H.loa(tamKh, ['#52ebd6', '#ffffff'], 1.75, 360);
    banTia(H, tamKh, ['#52ebd6', '#ffe994'], 24, 5.4);

    await tw(400, k => {
      nots.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = cung(tamKh, pArr(c.noi('tam')), k, .75);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(k * 3, k * 5 + i, 0);
        m.scale.setScalar(max(.001, .58 * sin(k * PI)));
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const c = ds[i % ds.length], p = c.noi('tam'), a = i * 1.05 + k * PI * 3;
        m.position.set(p.x + cos(a) * .9, p.y + sin(k * PI + i) * .4, p.z + sin(a) * .9);
        m.rotation.set(k * 5, a, k * 5);
        m.scale.setScalar(max(.001, .45 * sin(k * PI)));
      });
    });

    for (const c of ds) {
      H.khien(c.noi('chan'), '#4ae6d0', { beo: c.diem.beo * .92 * c.to, cao: Math.min(1.85, c.diem.cao) * .85 * c.to });
      banTan(H, c.noi('tam'), ['#62f2df', '#fff8d4'], 16, .8, 1.7);
      if (c.song) c.nhun(1.1, 120).then(() => c.nhun(1, 180, 'back'));
    }
    await tw(200, k => {
      if (khanh) khanh.scale.setScalar(max(.001, 1.45 * (1 - k)));
      if (dui) dui.scale.setScalar(max(.001, 1.1 * (1 - k)));
    });
    boDS(vat);
    S.toi(0, 380);
    if (!calm()) await S.cam.ve(360);
  }

  // 13. Kiệu Rước Làng — "Tám người khiêng, cả làng đi theo hò." (Cả đội Hăng 2 lượt + +15 nộ)
  async function b_kieu(S, H, ds) {
    if (!ds.length) return;
    const tam = tamDoi(ds), chan = chanDoi(ds), vat = [];
    const kieu = datVat('dc_kieuruoc', .001);
    // Kết hợp đạo cụ lễ hội dân gian + chiêng đồng GLB CC0 Asia3D + sao vàng GLB CC0 PolyPizza!
    const chieng = datVat('dc_chieng', .001);
    const trong = datVat('dc_tronglan', .001) || datVat('dc_trongdong', .001);
    const dens = [0, 1].map(() => datVat('dc_denlong', .001));
    const saos = [...Array(6)].map(() => datVat('dc_saovang', .001));
    const xus = [...Array(8)].map(() => datVat('dc_dongxu', .001));
    vat.push(kieu, chieng, trong, ...dens, ...saos, ...xus);

    S.toi(.48, 220);
    if (!calm()) S.cam.canh({ nhin: [tam.x, 1.15, tam.z], xa: 10.2, goc: -44, cao: 20, tranh: 0 }, 360);

    // Kiệu Rước Làng rước rộn ràng nhịp "kiệu bay" dọc theo đội hình cùng chiêng, trống lân, đèn lồng & mưa sao vàng!
    const z0 = chan.z - 3.0, z1 = chan.z + 2.6, kx = chan.x + .55;
    let tickFx = 0;
    await tw(760, k => {
      const z = z0 + (z1 - z0) * k;
      const nhun = Math.abs(sin(k * PI * 4)) * .36;
      const sc = 1.25 * min(1, k * 4) * (k > .85 ? (1 - k) / .15 : 1);
      if (kieu) {
        kieu.position.set(kx, .28 + nhun, z);
        kieu.rotation.set(sin(k * PI * 4) * .08, sin(k * PI * 2) * .12, cos(k * PI * 4) * .1);
        kieu.scale.setScalar(max(.001, sc));
      }
      if (chieng) {
        chieng.position.set(kx - 1.45, .3 + nhun * .6, z - .65);
        chieng.rotation.y = PI * .35 + sin(k * PI * 4) * .25;
        chieng.scale.setScalar(max(.001, .95 * sc));
      }
      if (trong) {
        trong.position.set(kx + 1.35, .25 + nhun * .6, z - .65);
        trong.rotation.y = -PI * .3 + k * 2;
        trong.scale.setScalar(max(.001, .95 * sc));
      }
      dens.forEach((d, i) => {
        if (!d) return;
        d.position.set(kx + (i ? 1.1 : -1.1), 1.95 + sin(k * PI * 4 + i) * .2, z + .85);
        d.scale.setScalar(max(.001, .88 * sc));
      });
      saos.forEach((m, i) => {
        if (!m) return;
        const a = i * 1.05 + k * PI * 4, r = 1.45 + sin(k * PI + i) * .4;
        m.position.set(kx + cos(a) * r, 1.3 + sin(k * PI * 2 + i) * .75, z + sin(a) * r);
        m.rotation.set(k * 6, a, k * 5);
        m.scale.setScalar(max(.001, .48 * sin(k * PI)));
      });
      xus.forEach((m, i) => {
        if (!m) return;
        const a = i * .785 + k * 5, r = .7 + k * 1.5;
        m.position.set(kx + cos(a) * r, 2.5 - k * 2.1 + (i % 3) * .35, z + sin(a) * r);
        m.rotation.set(k * 9, a, k * 7);
        m.scale.setScalar(max(.001, .35 * sin(k * PI)));
      });
      if (k * 8 > tickFx) {
        tickFx++;
        S.cam.rung(.07);
        banTia(H, [kx, 1.2, z], ['#ff4228', '#ffe45e'], 12, 5.2);
      }
    }, 'io');

    // Cao trào: trống chiêng vang dội, cả đội nhảy bừng hào quang Hăng + Nộ rực rỡ!
    S.am('big');
    S.cam.rung(.16);
    if (H.vong) H.vong(pArr(tam), '#ffd84a', 3.4, { dung: 1, ms: 480 });
    if (H.loa) H.loa(pArr(tam), ['#ff4824', '#fff5b0'], 2.1, 400);
    for (const c of ds) {
      if (H.luaLen) H.luaLen(pArr(c.noi('chan')), 10, { r: .75, to: 1.1, len: 1.55, mau: '#ff4222', mau2: '#ffe45e' });
      banTan(H, c.noi('tam'), ['#ffd84a', '#ff5430'], 18, .85, 2.0);
      if (c.song) c.nhay(.46, 320);
    }
    boDS(vat);
    S.toi(0, 420);
    if (!calm()) await S.cam.ve(380);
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
      ds = fight.b.live(phe).map(u => S.con(u)).filter(Boolean);
    }
    // Gắn nhãn tên vật phẩm gọn ở phía trên sân (không che đạo cụ 3D ở giữa)
    fight.hien = { k: e.k, ten: e.ten, e: 0, x: W / 2, y: 74, z: lon ? 56 : 50, a: 1, tren3d: 1 };
    if (e.n != null) fight.bn = e.n;
    H3.ban = 1;
    tw(180, k => { if (fight.hien) fight.hien.e = k; }, 'back');
    try {
      await fn(S, H, ds, e, fight);
    } catch (err) {
      console.error('dienHanhTrang', e.k, err);
    } finally {
      S.donVat();
      if (H && H.D) H.D.roi(null);
      if (S.toi_ > .01) S.toi(0, 260);
      if (!S.cam.toanCanh) S.cam.ve(260);
      const n = fight.hien;
      if (n) tw(160, k => { n.a = 1 - k; }, 'out').then(() => { if (fight.hien === n) fight.hien = null; H3.ban = 1; });
    }
    return true;
  };
})();
