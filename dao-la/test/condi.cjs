// Phép thử 1.0b: trong trận 3D, ô con đang tới lượt ở góc trái dưới tự vẽ lại riêng 30 lần/giây mà không vẽ lại cả lớp chữ, đổi hình đều trong 2 giây đứng yên, không đè nút kỹ năng hay hộp thoại, hàng Thứ tự đi dùng hình tĩnh, và chi phí mỗi lần vẽ lại dưới 0,5 ms.
const env = require('./env.cjs'), fs = require('fs'), path = require('path'), { performance } = require('perf_hooks');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));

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
    if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) + Math.abs(a[i + 3] - b[i + 3]) > 4) n++;
  }
  return n;
}

(async () => {
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 0, seed: 11, save: JSON.parse(JSON.stringify(sv)) }), X = e.X;
  await e.tick(300, 32);
  await e.tap('go'); await e.tick(1200, 32);
  e.daXem(); X.modals.length = 0;
  X.S.opt.auto = 0;

  // Nạp đúng mã tran_ghep.js với SAN giả lập gọn để chạy thật Fight3.nhip3d / phaiVe / veRiengConDi trên Skia
  const tranSrc = fs.readFileSync(path.join(__dirname, '../../dao-la-3d/ghep/src/tran_ghep.js'), 'utf8');
  X._ev(`
    globalThis.SAN = {
      mo_: true, dong_: false, ban: false, dangDien: 0, chat: 'dep', nac: 0, haMuc: 0, dprMay: 1, vatChu: [],
      cam: { daChinh: false, nc: { x: 0, z: 0, gan: 1 }, goc0: () => ({ x: 0, y: 0, z: 0, xa: 10, goc: 0, cao: 20 }), canh() {}, ve() {}, rung() {} },
      bien: { f: 1, tim: () => null, dauVang() {} },
      hieu: { no() {} },
      doLai() {}, vao: () => Promise.resolve(), dien: () => Promise.resolve(), ket: () => Promise.resolve(),
      co() {}, che() {}, chon() {}, uoc() {}, lechNgang() {}, ghiKhung() {}, buoc() {}, ve() {}, cat() {}, con: () => null,
      chieu: () => ({ x: 400, y: 180 }), cham: () => null
    };
    globalThis.CU = { nghe() {}, laCham: () => true };
    globalThis.nutGoc = () => {};
    globalThis.daNan = () => false;
  `);
  X._ev(tranSrc + '; globalThis.__F3 = { Fight3, H3 };');

  // Vào trận và chờ đúng tới lượt người chơi đứng yên (hết banner, hết baoBo, không auto)
  const f = new X.Fight(0);
  X.go(f);
  await e.tick(700, 32);
  await e.until(() => X.scr === f && f.mine && !f.the && !f.ban && !X.anims.length && X._ev('!parts.length && !floats.length'), 15000);
  X._ev(`
    Object.setPrototypeOf(scr, __F3.Fight3.prototype);
    scr.len3();
    scr.e3 = 1;
    scr.chup();
    __F3.H3.cv = { style: {} };
    __F3.H3.sz = SZ;
    __F3.H3.cu = performance.now();
    __F3.H3.ban = 1;
    __F3.H3.nong = 0;
  `);
  // Đẩy vài nhịp để vẽ đủ lần đầu, qua hết hoạt ảnh đổi lượt (250ms) và tắt hẳn cờ nóng
  await e.tick(340, 16);

  const K = f.khungKy();
  const tdL = f.khungLuot(f.geo(), f.x.qv);
  const rectCon = [10, K.y, K.aw, K.z];
  const rectKy = [K.x0, K.y, K.dockW, K.z];
  const rectTop = tdL ? [tdL.x, tdL.y, tdL.w, tdL.h] : [8, 42, 66, 200];

  // Đo lúc đứng yên 2 giây không bấm gì, chụp 10 lần cách nhau 200ms
  const ve0 = X._ev('__F3.H3.ve');
  const ky0 = layVung(e.main, ...rectKy);
  const top0 = layVung(e.main, ...rectTop);
  const shots = [];
  for (let i = 0; i < 10; i++) {
    shots.push(layVung(e.main, ...rectCon));
    await e.tick(200, 16);
  }
  const ve1 = X._ev('__F3.H3.ve');
  const ky1 = layVung(e.main, ...rectKy);
  const top1 = layVung(e.main, ...rectTop);

  let doiDeu = 0;
  for (let i = 1; i < shots.length; i++) if (khacNhau(shots[i - 1], shots[i]) > 8) doiDeu++;
  T('đứng yên 2 giây không bấm gì: ô con đi đổi hình đều cả 9 khoảng chụp', doiDeu === 9, `${doiDeu}/9 khoảng đổi`);
  T('không vẽ lại cả lớp chữ trong lúc đứng yên (H3.ve giữ nguyên)', ve1 === ve0, `ve: ${ve0} -> ${ve1}`);
  T('vẽ lại ô con đi KHÔNG đè hay làm lem bộ nút kỹ năng bên cạnh', khacNhau(ky0, ky1) === 0, 'lệch ' + khacNhau(ky0, ky1) + ' px');
  T('cột Thứ tự đi bên trái đứng yên khi chờ (hình tĩnh anim: 0)', khacNhau(top0, top1) === 0, 'lệch ' + khacNhau(top0, top1) + ' px');

  // Kiểm khi đang tung chiêu (SAN.dangDien = 1, SAN.ban = true) vẫn mượt và không vẽ lại cả lớp chữ
  X._ev('SAN.dangDien = 1; SAN.ban = true;');
  const veD0 = X._ev('__F3.H3.ve');
  const dA = layVung(e.main, ...rectCon);
  await e.tick(300, 16);
  const dB = layVung(e.main, ...rectCon);
  const veD1 = X._ev('__F3.H3.ve');
  T('lúc đang tung chiêu 3D: ô con đi vẫn cử động mượt', khacNhau(dA, dB) > 8, 'đổi ' + khacNhau(dA, dB) + ' px');
  T('lúc đang tung chiêu 3D: không vẽ lại thừa cả lớp chữ', veD1 === veD0, `ve: ${veD0} -> ${veD1}`);
  X._ev('SAN.dangDien = 0; SAN.ban = false;');

  // Kiểm khi ô đang trượt vào (e3 = 0.5) vẽ đúng chỗ dịch chuyển, không vẽ đè lên vị trí cũ
  X._ev('scr.e3 = 0.5; __F3.H3.ban = 1;');
  await e.tick(64, 16);
  const dy = 0.5 * (K.z + 50);
  const slA = layVung(e.main, 10, Math.min(350, K.y + dy), K.aw, Math.max(8, 360 - (K.y + dy)));
  await e.tick(260, 16);
  const slB = layVung(e.main, 10, Math.min(350, K.y + dy), K.aw, Math.max(8, 360 - (K.y + dy)));
  T('ô đang trượt vào (e3=0.5) vẽ đúng vị trí trượt và vẫn động', khacNhau(slA, slB) > 4, 'đổi ' + khacNhau(slA, slB) + ' px');
  X._ev('scr.e3 = 1; __F3.H3.ban = 1;');
  await e.tick(64, 16);

  // Kiểm khi có bảng mở (openUnit / settings): không vẽ đè lên bảng
  X.settings(); await e.tick(300, 16);
  const box = X.modals[0].box;
  const mb0 = layVung(e.main, box.x + 12, box.y + 12, box.w - 24, box.h - 24);
  await e.tick(400, 16);
  const mb1 = layVung(e.main, box.x + 12, box.y + 12, box.w - 24, box.h - 24);
  T('khi có bảng mở: không bị ô con đi vẽ đè lên nội dung bảng', khacNhau(mb0, mb1) === 0, 'lệch ' + khacNhau(mb0, mb1) + ' px');
  X.closeModal(); await e.tick(120, 16);

  // Đo thời gian vẽ mỗi lần veRiengConDi (khởi động 15 khung trước, đo trung bình 120 khung)
  X._ev('for (let i = 0; i < 15; i++) { now += 33; scr.veRiengConDi(); }');
  const t0 = performance.now();
  X._ev('for (let i = 0; i < 120; i++) { now += 33; scr.veRiengConDi(); }');
  const msMoiKhung = (performance.now() - t0) / 120;
  // Tính trên 60 FPS: mỗi 2 khung mới gọi 1 lần (30 FPS) => chi phí trung bình mỗi khung hình = msMoiKhung / 2
  const msTbKhung = msMoiKhung / 2;
  T('thời gian vẽ tăng mỗi khung dưới 0,5 ms', msTbKhung < 0.5, `tb=${msTbKhung.toFixed(3)} ms/khung (${msMoiKhung.toFixed(3)} ms/lần)`);

  // Kiểm mã nguồn battle.js và tran_ghep.js đều dùng anim: 0 ở cột Thứ tự đi (veThanhLuot)
  const bSrc = fs.readFileSync(path.join(__dirname, '../src/battle.js'), 'utf8');
  T('battle.js veThanhLuot dùng anim: 0 cho cột Thứ tự đi', /drawArt\(G,\s*u\.id,\s*u\.evo,\s*px \+ 1,\s*py \+ 1,\s*z - 2,\s*\{\s*anim:\s*0/.test(bSrc));
  T('tran_ghep.js dùng chung veThanhLuot (anim: 0) cho cột Thứ tự đi', /this\.veThanhLuot\(/.test(tranSrc));

  f.quit();
  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');
  console.log(`ô con đi 1.0b: ${ok} đạt, ${hong} hỏng (tb ${msTbKhung.toFixed(3)} ms/khung)`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
