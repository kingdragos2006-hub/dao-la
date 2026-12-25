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

  // 4) Trang chi tiết thú: ẩn bảng khắc hệ khỏi cột phải (chỉ hiện khi chạm ô hệ), chạm thú thả chiêu ngẫu nhiên, mở khung xem thú mở rộng & xem trước tiến hoá
  const petId = X.SP_IDS.find(id => !X.SPECIES[id].mot && X.S.own[id]);
  X.go(new X.Detail(petId, () => new X.ThuScr()));
  await e.tick(700);
  T('trang chi tiết thú không hiện khung khắc hệ sẵn ở cột phải', !e.zone('bhe'));
  T('trang chi tiết thú có nút hệ (he) và nút mở rộng (phongto)', !!e.zone('he') && !!e.zone('phongto'));
  await e.tap('he'); await e.tick(260);
  T('chạm vào ô thuộc tính mới hiện Bảng khắc hệ (12 hệ)', X.modals.length === 1 && X.modals[0].title === 'Bảng khắc hệ (12 hệ)');
  await e.tap('mx'); await e.tick(200);

  // chạm thú để thả chiêu ngẫu nhiên (cả lúc nhỏ lẫn nhánh tiến hoá)
  const zThu = e.zone('xemthu') || e.zone('xoay');
  T('có vùng chạm lên thú để thả chiêu', !!zThu);
  await e.tap(zThu.id); await e.tick(200);
  const c1 = X.scr.chieu;
  T('chạm thú kích hoạt xem trước kỹ năng ngẫu nhiên', !!c1 && !!X.KN[c1.k], c1 && c1.k);
  await e.tap('f2'); await e.tick(120);
  await e.tap((e.zone('xemthu') || e.zone('xoay')).id); await e.tick(200);
  const c2 = X.scr.chieu;
  T('xem trước nhánh tiến hoá 2 vẫn thả được kỹ năng của nhánh đó', !!c2 && c2.f === 2 && X.knOf(petId, 2).includes(c2.k));

  // mở màn Xem thú mở rộng (XemThu) và chuyển qua lại 3 dạng + thả từng chiêu
  await e.tap('phongto'); await e.tick(700);
  T('bấm phóng to mở được màn Xem thú mở rộng', X.scr.name === 'xemthu');
  T('màn Xem thú mở rộng có đủ 3 nút dạng tiến hoá, 4 ô kỹ năng và nút Thả chiêu', !!e.zone('xf0') && !!e.zone('xf1') && !!e.zone('xf2') && !!e.zone('xsk3') && !!e.zone('ngauchieu'));
  await e.tap('xf1'); await e.tick(120);
  await e.tap('xsk3'); await e.tick(200);
  T('xem trước chiêu cuối nhánh 1 trên màn mở rộng chạy đúng chiêu cuối nhánh 1', !!X.scr.chieu && X.scr.chieu.k === X.ultOf(petId, 1));
  await e.tap('xf2'); await e.tick(120);
  await e.tap('xsk3'); await e.tick(200);
  T('xem trước chiêu cuối nhánh 2 trên màn mở rộng chạy đúng chiêu cuối nhánh 2', !!X.scr.chieu && X.scr.chieu.k === X.ultOf(petId, 2));
  await e.tap('ngauchieu'); await e.tick(200);
  T('nút Thả chiêu trên màn mở rộng thả được chiêu ngẫu nhiên', !!X.scr.chieu && X.scr.chieu.f === 2);

  // từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh
  X.go(new X.Nhanh(petId)); await e.tick(700);
  await e.tap('nx2'); await e.tick(700);
  T('từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh đó', X.scr.name === 'xemthu' && X.scr.f === 2);

  // 5) Không có lỗi chạy mã
  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');

  console.log(`thẻ bài & đông ấm: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
