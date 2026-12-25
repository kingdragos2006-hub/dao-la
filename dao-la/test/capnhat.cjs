// Kiểm thông báo cập nhật (capnhat.js): đúng khuôn, tự hiện 1 lần cho bản lưu cũ, đóng rồi không lặp, người mới không bị bật
const env = require('./env.cjs'), fs = require('fs');
let hong = 0;
const kt = (d, t, x = '') => { if (!d) hong++; console.log(d ? 'đạt ' : 'HỎNG', t, x); };
const sv0 = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json'));

(async () => {
  // 1) Kiểm khuôn CAP_NHAT
  {
    const e = env({ w: 926, h: 412, dpr: 1, nhe: 1, save: JSON.parse(JSON.stringify(sv0)) });
    const L = e.X._ev('CAP_NHAT');
    kt(Array.isArray(L) && L.length >= 1, 'CAP_NHAT có ít nhất 1 mục');
    const seen = new Set(); let ok = true;
    for (const b of L) {
      if (!b || !b.ma || seen.has(b.ma) || !b.ngay || !b.ten || !Array.isArray(b.muc) || !b.muc.length || b.muc.some(s => !String(s).trim())) ok = false;
      seen.add(b && b.ma);
    }
    kt(ok, 'mỗi mục có ma không trùng, ngay, ten, muc không rỗng');
  }

  // 2) Người chơi cũ (đã qua v8, chưa xem bản cập nhật mới) -> tự bật popup đúng 1 lần
  {
    const sv = JSON.parse(JSON.stringify(sv0));
    sv.tut = Object.assign({}, sv.tut, { v2: 1, v3: 1, v4: 1, v5: 1, v6: 1, v7: 1, v8: 1, v9: 1 });
    delete sv.tut.cn;
    const e = env({ w: 926, h: 412, dpr: 1, nhe: 1, save: sv }), X = e.X;
    let chu = '';
    e.moiChu(s => { chu += ' ' + s; });
    await e.tick(300);
    X.go(new X.MapScr());
    await e.tick(1500);
    const maMoi = X._ev('CAP_NHAT[0].ma');
    const tenMoi = X._ev('CAP_NHAT[0].ten');
    kt(X.modals.length === 1 && X.modals[0].title === 'Có gì mới', 'người chơi cũ vào bản đồ tự mở hộp thoại Có gì mới', 'modals=' + X.modals.length);
    kt(chu.includes(tenMoi), 'hiển thị đúng tiêu đề bản mới', tenMoi);
    kt(X.S.tut.cn === maMoi, 'đã lưu mã bản cập nhật vào S.tut.cn', X.S.tut.cn);
    await e.tap('cnok');
    await e.tick(300);
    kt(X.modals.length === 0, 'bấm Đã hiểu đóng hộp thoại');

    // 3) Vào lại bản đồ -> không mở nữa
    X.go(new X.MapScr());
    await e.tick(1500);
    kt(X.modals.length === 0, 'vào lại bản đồ không hiện lặp');

    // 4) Có bản cập nhật mới hơn (S.tut.cn là bản cũ) -> hiện lại đúng 1 lần
    X.S.tut.cn = 'ban-cu-nao-do';
    X.go(new X.MapScr());
    await e.tick(1500);
    kt(X.modals.length === 1 && X.modals[0].title === 'Có gì mới' && X.S.tut.cn === maMoi, 'khi có mã mới hơn thì hiện lại đúng 1 lần');
    await e.tap('cnok');
    await e.tick(200);
    // 4b) Bỏ lỡ nhiều bản -> một tờ kể đủ các bản chưa xem
    if (X._ev('CAP_NHAT.length') > 2) {
      X.S.tut.cn = X._ev('CAP_NHAT[2].ma'); let chu2 = ''; e.moiChu(s => { chu2 += ' ' + s; });
      X.go(new X.MapScr()); await e.tick(1500);
      kt(X.modals.length === 1 && chu2.includes(X._ev('CAP_NHAT[0].ten')) && X._ev('CAP_NHAT[1].ten') !== '' , 'bỏ lỡ hai bản thì gộp vào một tờ'); await e.tap('cnok'); await e.tick(200);
    }
    kt(!e.errs.length, 'không có lỗi', e.errs[0] || '');
  }

  // 5) Người mới tạo đội (wins = 0, chưa có v2) -> không bị bật popup cũ
  {
    const e = env({ w: 926, h: 412, dpr: 1, nhe: 1 }), X = e.X;
    await e.tick(300);
    X.S = X.newSave();
    X.S.team = ['cualo', 'mang', 'dieu'];
    for (const id of X.S.team) X.addThu(X.S, id, 1);
    X.go(new X.MapScr());
    await e.tick(1500);
    const maMoi = X._ev('CAP_NHAT[0].ma');
    kt(X.modals.every(m => m.title !== 'Có gì mới') && X.modals.length <= 1 && X.S.tut.cn === maMoi, 'người chơi mới không bị bật popup cũ và được đánh dấu sẵn');
  }

  console.log(hong ? hong + ' HỎNG' : 'đạt hết');
  process.exit(hong ? 1 : 0);
})().catch(x => { console.error(x); process.exit(1); });
