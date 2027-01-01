// Phép thử 1.0c: kiểm dọn giao diện trên bản lưu chơi lâu (save_het.json) ở 800x360, 926x340 và pad (1357x870):
// tên nút không biến mất, đủ tên các chỗ từng thiếu, bảng Trốn Tìm đọc được bằng chữ, hết trùng Cho ăn & Sưu tập,
// nút Trong đội thành Đổi chỗ làm đúng việc, bỏ hết chữ hướng dẫn thừa, 4 ô kỹ năng trong trận hiện tên chiêu.
const env = require('./env.cjs'), fs = require('fs'), path = require('path');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const sv0 = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));
const SHOTS = process.env.SHOTS ? path.resolve(process.env.SHOTS) : '';
if (SHOTS && !fs.existsSync(SHOTS)) fs.mkdirSync(SHOTS, { recursive: true });

const V = [['phone', 800, 360], ['x7', 926, 340], ['pad', 1357, 870]];

(async () => {
  for (const [co, w, h] of V) {
    const sv = JSON.parse(JSON.stringify(sv0));
    sv.opt = Object.assign({}, sv.opt, { ten: 0, auto: 0 });
    sv.tut = Object.assign({}, sv.tut, { bt: { v0: 99, v1: 99, v2: 99, dem: 99, ngay: 99, danh: 99, lai: 99, fab: 99, nv_map: 99, nv_thu: 99, nv_do: 99, tt_dat_: 99, tt_thu: 99, tot: 99, loc: 99, cs: 99, xepcho: 99 } });
    const e = env({ w, h, dpr: 1, nhe: SHOTS && co !== 'pad' ? 0 : 1, seed: 3, save: sv }), X = e.X;
    const chup = n => { if (SHOTS && co !== 'pad') e.shot(path.join(SHOTS, `${co}_${n}.png`)); };
    let chu = [], nho = [];
    X.audit((s, z, x, ww, al) => {
      const t = String(s).trim();
      chu.push(t);
      if (z * X.U < 11.4 && /\p{L}/u.test(t) && !X.trans) nho.push(`${t}=${(z * X.U).toFixed(1)}`);
    });
    const doc = async () => { chu = []; nho = []; X._ev('nudge(300)'); await e.tick(80, 40); return { chu: chu.slice(), nho: nho.slice() }; };

    await e.tick(350, 40);
    await e.tap('go'); await e.tick(1800, 40);
    e.daXem(); X.modals.length = 0;

    // 1) Bản đồ ngày & đêm
    X.go(new X.MapScr(0, 0)); await e.tick(650, 40);
    let r = await doc(); chup('01_map_ngay');
    for (const t of ['Bãi Sương', 'Vịnh Nồm', 'Đỉnh Sấm', 'Đêm', 'Hành trang', 'Nên mang']) {
      T(`${co} bản đồ ngày có nhãn "${t}"`, r.chu.some(s => s.includes(t)), r.chu.slice(0, 20).join(' | '));
    }
    T(`${co} bản đồ ngày không có chữ dưới 11.4px`, !r.nho.length, r.nho.join(', '));

    X.go(new X.MapScr(0, 1)); await e.tick(650, 40);
    r = await doc(); chup('02_map_dem');
    T(`${co} bản đồ đêm có "Ngày", "Hành trang", "Nên mang"`, r.chu.some(s => s.includes('Ngày')) && r.chu.some(s => s.includes('Hành trang')) && r.chu.some(s => s.includes('Nên mang')));

    // 2) Cài đặt: bỏ st7, các công tắc còn lại vẫn có tên
    X.settings(); await e.tick(300, 40);
    r = await doc(); chup('03_caidat');
    T(`${co} Cài đặt đã bỏ nút "Hiện tên cạnh hình" (st7)`, !e.zone('st7') && !r.chu.some(s => s.includes('Hiện tên')));
    T(`${co} Cài đặt hiện tên công tắc dù đã chơi lâu`, r.chu.some(s => s.includes('Tốc độ: Vừa')) && r.chu.some(s => s.includes('Tự đánh')));
    await e.tap('mx'); await e.tick(200, 40);

    // 3) Trốn Tìm: nút Luật chơi + bảng bên phải viết thành vế ngắn dễ đọc
    X.go(new X.BatScr(0)); await e.tick(650, 40);
    r = await doc(); chup('04_trontim');
    T(`${co} Trốn Tìm có nút "Luật chơi" và tên 3 vùng`, r.chu.includes('Luật chơi') && r.chu.includes('Bãi Sương') && r.chu.includes('Vịnh Nồm') && r.chu.includes('Đỉnh Sấm'));
    T(`${co} bảng bên phải Trốn Tìm có lời dễ đọc`, r.chu.some(s => s.includes('Úp 1 con:')) && r.chu.some(s => s.includes('Úp trùng:')) && r.chu.some(s => s.includes('Úp đủ 3:')), r.chu.filter(s => s.includes('Úp')).join(' | '));

    // 4) Mục Thú: hai nút đầu màn có tên Đổi chỗ & Khắc hệ; tờ choSheet không có chữ hướng dẫn thừa
    X.go(new X.ThuScr()); await e.tick(650, 40);
    r = await doc(); chup('05_thu');
    T(`${co} mục Thú có tên nút "Đổi chỗ" và "Khắc hệ"`, r.chu.includes('Đổi chỗ') && r.chu.includes('Khắc hệ'));
    await e.tap('xc'); await e.tick(300, 40);
    r = await doc();
    T(`${co} tờ xếp chỗ bỏ dòng hướng dẫn thừa`, !r.chu.some(s => s.includes('Chạm hai con hoặc kéo thả để đổi')));
    await e.tap('mx'); await e.tick(200, 40);

    // 5) Trang thú (Detail): không trùng Cho ăn, không trùng Sưu tập, nút Đổi chỗ làm đúng việc, bỏ hướng dẫn thừa, nút Duyên có tên
    const id0 = X.S.team[0];
    X.go(new X.Detail(id0)); await e.tick(650, 40);
    r = await doc(); chup('06_detail_kn');
    T(`${co} trang thú hiện đủ tên 3 tab + Duyên`, r.chu.includes('Kỹ năng') && r.chu.includes('Bồi dưỡng') && r.chu.includes('Trang bị') && r.chu.includes('Duyên'));
    T(`${co} trang thú bỏ dòng hướng dẫn chạm thả chiêu`, !r.chu.some(s => s.includes('Chạm vào thú') || s.includes('Chạm thả chiêu')));
    T(`${co} khi bảng phải mở thì KHÔNG hiện nút than trùng bên trái`, !e.zone('than'));
    T(`${co} nút đội hình cho con trong đội ghi "Đổi chỗ" và mở tờ xếp chỗ`, r.chu.includes('Đổi chỗ') && !r.chu.includes('Trong đội'));
    await e.tap('tm'); await e.tick(300, 40);
    T(`${co} bấm Đổi chỗ mở được tờ xếp chỗ`, X.modals.length === 1 && !!e.zone('cho0'));
    await e.tap('mx'); await e.tick(200, 40);

    // Tab Bồi dưỡng: chỉ còn nút Cho ăn than2 và 1 dòng tổng Sưu tập bấm được (không còn thẻ Sưu tập trùng trong danh sách)
    await e.tap('dt1'); await e.tick(120, 40);
    r = await doc(); chup('07_detail_bd');
    T(`${co} tab Bồi dưỡng có nút Cho ăn (than2) và không trùng ô Sưu tập`, !!e.zone('than2') && !!e.zone('suc2') && !r.chu.some(s => s.startsWith('Sưu tập (')));

    // Ẩn bảng phải: chỉ còn 4 ô chiêu, tốc độ, 2D/3D, lực chiến
    await e.tap('anphai'); await e.tick(360, 40);
    r = await doc(); chup('08_detail_an');
    T(`${co} khi ẩn bảng phải chỉ còn 4 ô chiêu, tốc độ, 2D/3D và lực chiến`, !e.zone('than') && !e.zone('ngauchieu') && ['pk0', 'pk1', 'pk2', 'pk3', 'xemt', 'xem2d', 'xem3d', 'dluc', 'anphai'].every(k => e.zone(k)) && !r.chu.includes('Hiện bảng'));

    // 6) Hành trang -> Đổi thú trong kho: bỏ chữ hướng dẫn thừa
    X.go(new X.HanhScr(() => new X.MapScr(), 0)); await e.tick(650, 40);
    await e.tap('khothu'); await e.tick(300, 40);
    r = await doc();
    T(`${co} Đổi thú trong kho bỏ dòng hướng dẫn thừa`, !r.chu.some(s => s.includes('Chạm / kéo thú bên phải để thay')));
    await e.tap('mx'); await e.tick(200, 40);

    // 7) Trận đấu: 4 ô kỹ năng hiện tên chiêu ở mép dưới (cả lúc chiêu cuối đủ nộ)
    X.go(new X.Fight(0)); await e.tick(700, 40);
    await e.until(() => X.scr.name === 'battle' && X.scr.mine && !X.scr.the && !X.scr.ban, 15000);
    const f = X.scr, u = f.b.cur;
    u.no = f.b.canNo(u); f.v.get(u).no = u.no;
    r = await doc(); chup('09_battle');
    for (let i = 0; i < 4; i++) {
      const ten = X.KN[u.kn[i]].ten;
      const khop = r.chu.some(s => s === ten || (s.endsWith('…') && ten.startsWith(s.slice(0, -1))));
      T(`${co} ô kỹ năng ${i + 1} (${ten}) hiện tên trên nút`, khop, r.chu.slice(-10).join(' | '));
    }
    f.quit();

    T(`${co} không phát sinh lỗi chạy mã`, !e.errs.length, e.errs[0] || '');
  }
  console.log(`gọn giao diện 1.0c: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
