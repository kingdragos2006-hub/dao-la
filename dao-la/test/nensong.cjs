// Phép thử 1.0: mở dải menu tròn (fab) và các bảng thông tin ở Bản đồ, Thú và trong trận -> cảnh nền phía sau vẫn chuyển động (chụp cách nhau 1 giây phải khác nhau), vùng bấm phía dưới vẫn bị che và lượt đánh trong trận tạm chờ tới khi đóng bảng.
const env = require('./env.cjs'), fs = require('fs');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));

// Đọc vùng chữ nhật trên ảnh Skia và đếm số điểm ảnh khác nhau giữa 2 lần chụp
function layVung(cv, x, y, w, h) {
  const g = cv.getContext('2d');
  const ix = Math.max(0, Math.round(x)), iy = Math.max(0, Math.round(y));
  const iw = Math.max(1, Math.min(cv.width - ix, Math.round(w)));
  const ih = Math.max(1, Math.min(cv.height - iy, Math.round(h)));
  return new Uint8Array(g.getImageData(ix, iy, iw, ih).data);
}
function khacNhau(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i += 4) {
    if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 4) n++;
  }
  return n;
}

(async () => {
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 0, seed: 7, save: JSON.parse(JSON.stringify(sv)) }), X = e.X;
  await e.tick(400, 32);
  await e.tap('go'); await e.tick(1800, 32);
  e.daXem(); X.modals.length = 0; await e.tick(120, 32);

  // Kiểm hàm Thu3D.cheKin: chỉ ngừng khi modal che kín khung thú
  const cheKin = X._ev('Thu3D.cheKin.bind(Thu3D)');
  X._ev(`openModal(sheet(400, 200, 'Nhỏ', () => {}))`);
  await e.tick(300, 32);
  T('bảng nhỏ (400x200) KHÔNG che kín khung thú nửa trái', !cheKin(0, 0, 380, 360));
  X.closeModal(); await e.tick(100, 32);
  X._ev(`openModal(sheet(784, 348, 'Rộng', () => {}))`);
  await e.tick(300, 32);
  T('bảng phủ kín khung con bên trong trả về che kín', cheKin(40, 40, 200, 200));
  X.closeModal(); await e.tick(100, 32);

  // Helper chụp 2 lần cách nhau 1000ms tại vùng nền
  const kiemDong = async (ten, rect) => {
    await e.tick(420, 33); // để mọi hoạt ảnh mở/khép xong hẳn (kiểm nền thật lúc đứng yên)
    const a = layVung(e.main, ...rect);
    await e.tick(1000, 33);
    const b = layVung(e.main, ...rect);
    const d = khacNhau(a, b);
    T(ten, d > 25, 'đổi ' + d + ' px');
  };

  // 1) Bản đồ: mở dải menu tròn (fab) -> nền phía trên dải menu vẫn chuyển động
  X.go(new X.MapScr(0, 0)); await e.tick(650, 32);
  const nd0 = e.zone('nd0');
  await e.moHang();
  const zChe = nd0 && X.zoneAt(nd0.x + nd0.w / 2, nd0.y + nd0.h / 2);
  T('bản đồ mở fab: vùng bấm bên dưới bị che', zChe && zChe.id === 'fabx', zChe ? zChe.id : 'null');
  await kiemDong('bản đồ + dải menu tròn: nền sống sau 1 giây', [0, 44, 430, 240]);
  await e.tapXY(200, 120); await e.tick(300, 32);
  T('bấm ra ngoài khép dải menu tròn', !X.fab.mo && X.fab.k === 0);

  // Bản đồ + Cài đặt (620x300 -> lề trái 0..85 nhìn thấy nền bản đồ + tuyết rơi)
  X.settings(); await e.tick(300, 32);
  await kiemDong('bản đồ + bảng Cài đặt: nền sống sau 1 giây', [0, 0, 86, 360]);
  await e.tap('mx'); await e.tick(200, 32);

  // Bản đồ + hộp hỏi (420x160 -> phần rộng hai bên nhìn thấy rõ bản đồ)
  X._ev(`ask('Thử', 'Kiểm tra nền phía sau hộp hỏi.', 'Được', () => {})`); await e.tick(300, 32);
  await kiemDong('bản đồ + hộp hỏi: nền sống sau 1 giây', [0, 40, 180, 260]);
  await e.tap('no'); await e.tick(200, 32);

  // 2) Mục Thú: mở dải menu tròn + mở Cài đặt
  X.go(new X.ThuScr()); await e.tick(650, 32);
  await e.moHang();
  await kiemDong('mục Thú + dải menu tròn: nền sống sau 1 giây', [10, 54, 780, 220]);
  await e.tap('fab'); await e.tick(300, 32);
  X.settings(); await e.tick(300, 32);
  await kiemDong('mục Thú + bảng Cài đặt: nền sống sau 1 giây', [0, 0, 86, 360]);
  await e.tap('mx'); await e.tick(200, 32);

  // 3) Trong trận: mở bảng thông tin thú (openUnit) và hộp hỏi thoát trận -> nền vẫn sống, lượt đánh tạm dừng
  X.S.opt.auto = 1;
  X.go(new X.Fight(0)); await e.tick(700, 32);
  await e.until(() => X.scr.name === 'battle' && X.scr.b && X.scr.b.luotSo >= 1 && !X.scr.the, 10000);
  const f = X.scr;
  const luot0 = f.b.log.length;
  // Mở hộp hỏi thoát trận (nhỏ hơn màn, để hở rõ sân trận hai bên)
  await e.tap('bq'); await e.tick(300, 32); await e.tap('thoat'); await e.tick(300, 32);
  T('trong trận mở hộp hỏi thoát', X.modals.length === 1);
  await kiemDong('trong trận + hộp hỏi: cảnh vẫn sống sau 1 giây', [0, 44, 185, 240]);
  const luot1 = f.b.log.length;
  T('trong trận mở bảng thì lượt đánh tạm chờ (không tự chạy tiếp)', luot1 === luot0, `${luot0} -> ${luot1}`);
  await e.tap('no'); await e.tick(200, 32);
  // Mở bảng soi thú (openUnit)
  X.openUnit(f, f.b.units[0]); await e.tick(300, 32);
  await kiemDong('trong trận + bảng soi thú: rìa cảnh vẫn sống sau 1 giây', [0, 0, 800, 26]);
  await e.tap('mx'); await e.tick(1200, 32);
  T('đóng bảng xong trận tự đánh chạy tiếp bình thường', f.b.log.length > luot1, `${luot1} -> ${f.b.log.length}`);
  f.quit(); await e.tick(200, 32);

  // 4) Máy yếu (c3 = 'nhe'): nền phía sau vẫn chạy ~30 FPS, không dừng hẳn
  X.S.opt.c3 = 'nhe';
  X.go(new X.MapScr(0, 0)); await e.tick(650, 32);
  await e.moHang();
  await kiemDong('máy yếu (c3=nhe) + menu mở: nền vẫn sống ở 30 FPS', [0, 44, 430, 240]);

  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');
  console.log(`nền sống 1.0: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
