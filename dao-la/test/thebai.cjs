// Kiểm tra đợt cập nhật Đông Ấm: 78 hình thái động riêng, 2 nhánh ngang nhau, kho thú trong Hành trang, nút Bắt đầu giữa màn, xem thú mở rộng & thả chiêu ngẫu nhiên
const env = require('./env.cjs'), fs = require('fs');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const svHet = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json'));

(async () => {
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 5, save: JSON.parse(JSON.stringify(svHet)) }), X = e.X;
  await e.tick(400);

  // 1) Màn mở đầu: nút Bắt đầu (go) nằm chính giữa màn hình & có nút Nhật ký cập nhật (cn)
  {
    const zGo = e.zone('go'), zCn = e.zone('cn');
    T('màn mở đầu có nút Bắt đầu và nút Cập nhật', !!zGo && !!zCn);
    if (zGo) {
      const cxGo = zGo.x + zGo.w / 2;
      T('nút Bắt đầu nằm chính giữa màn hình', Math.abs(cxGo - X.W / 2) <= 2, `cx=${cxGo.toFixed(1)} vs W/2=${(X.W / 2).toFixed(1)}`);
    }
    await e.tap('cn'); await e.tick(260);
    T('chạm nút Cập nhật trên màn mở đầu mở được Nhật ký cập nhật', X.modals.length === 1 && X.modals[0].title === 'Nhật ký cập nhật');
    await e.tap('cnok'); await e.tick(200);
  }

  // 2) Đủ 78 hình thái thú có màu sắc, chuyển động và hiệu ứng riêng không trùng lặp + hai nhánh ngang bậc nhau
  {
    const kt78 = X._ev(`(() => {
      const mau = new Set(), mv = new Set(), fx = new Set(), all = new Set();
      let tong = 0, thieu = 0, lechNhanh = 0;
      for (const id of SP_IDS) {
        const fs = SPECIES[id].mot ? [0] : [0, 1, 2];
        for (const f of fs) {
          tong++;
          const p = PET_FX[id + '_' + f];
          if (!p) { thieu++; continue; }
          mau.add(p.c.join(','));
          mv.add(p.m.join(','));
          fx.add(p.fx.join(','));
          all.add(p.c.join(',') + '|' + p.m.join(',') + '|' + p.fx.join(','));
        }
        if (!SPECIES[id].mot) {
          for (const lv of [1, 8, 15, 20, 30]) {
            if (bacThe(id, 1, lv) !== bacThe(id, 2, lv)) lechNhanh++;
          }
        }
      }
      return { tong, thieu, mau: mau.size, mv: mv.size, fx: fx.size, all: all.size, lechNhanh };
    })()`);
    T('đủ 78 hình thái trong PET_FX', kt78.tong === 78 && kt78.thieu === 0, JSON.stringify(kt78));
    T('78 hình thái có bảng màu, chuyển động và hiệu ứng không trùng lặp', kt78.mau === 78 && kt78.mv === 78 && kt78.fx === 78 && kt78.all === 78, JSON.stringify(kt78));
    T('hai nhánh tiến hoá trái và phải luôn ngang bậc nhau', kt78.lechNhanh === 0, 'lech=' + kt78.lechNhanh);
  }

  // 3) Vào bản đồ rồi mở Hành trang -> mở kho thú đổi đội ngay trong Hành trang
  await e.tap('go'); await e.tick(1800);
  X.modals.length = 0;
  X.go(new X.HanhScr(() => new X.MapScr(), 0));
  await e.tick(600);
  T('Hành trang có nút Đổi thú và 3 nút đổi nhanh từng vị trí', !!e.zone('khothu') && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));
  const doiTruoc = X.S.team.slice();
  await e.tap('khothu'); await e.tick(300);
  T('chạm Đổi thú mở hộp thoại Đổi thú trong kho', X.modals.length === 1 && X.modals[0].title === 'Đổi thú trong kho');
  const nutKho = X.zones.find(z => /^sw\d+$/.test(z.id) && z.ten && !doiTruoc.some(id => X.tenThu(id, X.S.own[id].evo) === z.ten));
  T('trong kho có thú ở nhà để đổi vào đội', !!nutKho);
  if (nutKho) {
    await e.tap(nutKho.id); await e.tick(200);
    T('chạm thú trong kho đổi ngay vào đội hình và lưu lại', X.S.team[0] !== doiTruoc[0], `${doiTruoc[0]} -> ${X.S.team[0]}`);
  }
  await e.tap('mx'); await e.tick(200);

  // 4) Trang chi tiết thú mới: thú nằm nửa trái, nửa phải chia 3 tab (Kỹ năng / Bồi dưỡng / Trang bị), ẩn bảng phải đẩy thú ra giữa, và 144 kỹ năng có động tác riêng
  const petId = 'cualo';
  X.go(new X.Detail(petId, () => new X.ThuScr()));
  await e.tick(700);
  T('trang chi tiết thú không hiện khung khắc hệ sẵn ở cột phải', !e.zone('bhe'));
  T('trang chi tiết thú có nút hệ (he), nút ẩn bảng phải (anphai) và 3 tab (dt0/dt1/dt2)', !!e.zone('he') && !!e.zone('anphai') && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));
  const zThuTrai = e.zone('xemthu') || e.zone('xoay');
  T('ở chế độ chia đôi, sân khấu thú nằm ở nửa trái màn hình', !!zThuTrai && (zThuTrai.x + zThuTrai.w / 2) < X.W * .42, zThuTrai && JSON.stringify({ x: zThuTrai.x, w: zThuTrai.w }));

  // chạm các tab nửa phải (Bồi dưỡng & Trang bị) hoạt động gọn gàng
  await e.tap('dt1'); await e.tick(120);
  T('tab Bồi dưỡng hiện đúng nút tổng điểm (diem) và thẻ Cho ăn (than2)', X.scr.tab === 1 && !!e.zone('diem') && !!e.zone('than2'));
  await e.tap('dt2'); await e.tick(120);
  T('tab Trang bị hiện đủ 3 ô Vòng/Áo/Guốc và nút mở Kho đồ', X.scr.tab === 2 && !!e.zone('gvong') && !!e.zone('gao') && !!e.zone('gguoc') && !!e.zone('modo'));
  await e.tap('dt0'); await e.tick(120);
  T('quay về tab Kỹ năng có đủ bị động và 4 kỹ năng', X.scr.tab === 0 && !!e.zone('kb') && !!e.zone('k0') && !!e.zone('k3'));

  // bấm Ẩn bảng phải -> sân khấu thú mở rộng và đẩy thú ra chính giữa màn hình + hiện đủ 4 ô thử chiêu
  await e.tap('anphai'); await e.tick(400);
  const zThuGiua = e.zone('xemthu') || e.zone('xoay');
  T('bấm Ẩn bảng phải đẩy sân khấu thú ra chính giữa màn hình', X.scr.an === 1 && !!zThuGiua && Math.abs((zThuGiua.x + zThuGiua.w / 2) - X.W / 2) <= 4, zThuGiua && JSON.stringify({ cx: zThuGiua.x + zThuGiua.w / 2, W2: X.W / 2 }));
  T('khi ẩn bảng phải vẫn có đủ 4 ô thử kỹ năng (pk0..pk3) và nút Thả chiêu', !!e.zone('pk0') && !!e.zone('pk3') && !!e.zone('ngauchieu'));
  await e.tap('pk3'); await e.tick(180);
  T('bấm ô thử chiêu cuối chạy đúng kỹ năng cuối của hình thái đang xem', !!X.scr.chieu && X.scr.chieu.i === 3);
  await e.tap('anphai'); await e.tick(400);
  T('bấm Hiện bảng đưa lại bảng 3 tab bên phải', X.scr.an === 0 && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));

  // chạm ô hệ mới mở Bảng khắc hệ (12 hệ)
  await e.tap('he'); await e.tick(260);
  T('chạm vào ô thuộc tính mới hiện Bảng khắc hệ (12 hệ)', X.modals.length === 1 && X.modals[0].title === 'Bảng khắc hệ (12 hệ)');
  await e.tap('mx'); await e.tick(200);

  // kiểm tra đủ 144 kỹ năng đều có động tác riêng trong CHIEU_ACT và tạo dáng xương 3D/2D thực sự khác biệt nhau (không còn chỉ 2 động tác giống hệt)
  const ktChieu = X._ev(`(() => {
    const ks = Object.keys(KN), thieu = ks.filter(k => !CHIEU_ACT[k]);
    const acts = new Set(ks.map(k => CHIEU_ACT[k]));
    const poses = new Set();
    for (const k of ['kepthan', 'monaplo', 'nungchay', 'luoidai', 'lanlongloc', 'baove', 'samdau', 'tiengsao', 'luytre', 'nhumam', 'xuban', 'muabut']) {
      const c = { id: 'cualo', k, i: 0, f: 0, el: 'lua', d: KN[k], act: actCua(k), nhat: nhatCua(k), ult: !!KN[k].ult, t: 560, dur: 1200, seed: 1 };
      const d = chieuDong(c, 200);
      poses.add(JSON.stringify([Math.round(d.dx), Math.round(d.dy), Math.round((d.rot || 0) * 100), Object.keys(d.p3.b).sort().join(','), d.p3.ng.map(Math.round).join(',')]));
    }
    return { tong: ks.length, thieu: thieu.length, acts: acts.size, poses: poses.size };
  })()`);
  T('đủ 144 kỹ năng có phân loại động tác riêng', ktChieu.tong === 144 && ktChieu.thieu === 0 && ktChieu.acts >= 18, JSON.stringify(ktChieu));
  T('các kỹ năng khác nhau sinh ra chuyển động xương 3D & 2D khác biệt rõ rệt', ktChieu.poses >= 10, JSON.stringify(ktChieu));

  // chạm thú để thả chiêu ngẫu nhiên & xem trước nhánh tiến hoá 2
  await e.tap('f2'); await e.tick(120);
  await e.tap((e.zone('xemthu') || e.zone('xoay')).id); await e.tick(200);
  const c2 = X.scr.chieu;
  T('xem trước nhánh tiến hoá 2 thả được đúng kỹ năng của nhánh đó', !!c2 && c2.f === 2 && X.knOf(petId, 2).includes(c2.k));

  // kiểm tra đủ 18 hình vẽ riêng cho 6 bộ trang bị × 3 ô (Vòng, Áo, Guốc)
  const ktDo = X._ev(`(() => {
    const thieu = [];
    for (const b of Object.keys(SETS)) for (const o of Object.keys(SLOT)) {
      const n = doIco(o, b);
      if (n !== o + '_' + b || typeof ICON[n] !== 'function') thieu.push(o + '_' + b);
    }
    return { tong: Object.keys(SETS).length * Object.keys(SLOT).length, thieu };
  })()`);
  T('đủ 18 hình trang bị riêng đúng tên cho 6 bộ × 3 ô', ktDo.tong === 18 && ktDo.thieu.length === 0, JSON.stringify(ktDo));

  // từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh
  X.go(new X.Nhanh(petId)); await e.tick(700);
  await e.tap('nx2'); await e.tick(700);
  T('từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh đó', X.scr.name === 'xemthu' && X.scr.f === 2);
  await e.tap('xsk3'); await e.tick(200);
  T('xem trước chiêu cuối nhánh 2 trên màn Xem thú chạy đúng chiêu cuối nhánh 2', !!X.scr.chieu && X.scr.chieu.k === X.ultOf(petId, 2));

  // 5) Không có lỗi chạy mã
  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');

  console.log(`thẻ bài & đông ấm: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
