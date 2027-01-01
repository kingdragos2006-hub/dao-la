// Phép thử Đợt 1 (v2.5): Nhạc Đông Ấm (1.7), 3D mức 2 không vòng sàn / 12 hệ / 16 trạng thái / Luật nước / 49 đạo cụ đất sét (1.1-1.6).
const env = require('./env.cjs'), fs = require('fs'), path = require('path'), vm = require('vm');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };

const ROOT = path.join(__dirname, '../..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

(async () => {
  // 1. Kiểm tra mã nguồn 3D Đợt 1: không vòng tròn bẹt trên sàn, đủ 12 hệ, 16 trạng thái, 49 đạo cụ
  const san3 = read('dao-la-3d/src/san3.js');
  const sang = read('dao-la-3d/src/sang.js');
  const hieu2 = read('dao-la-3d/src/hieu2.js');
  const tt = read('dao-la-3d/src/trangthai.js');
  const dcSrc = read('dao-la-3d/src/dien_chung.js');
  const maJs = read('dao-la/3d/ma.js');
  const dcTep = fs.readdirSync(path.join(ROOT, 'dao-la/3d/dc')), dcDoc = dcTep.map(f => read('dao-la/3d/dc/' + f)); // đạo cụ chia gói theo chủ

  T('san3.js không còn vòng chân bẹt vongChan / TorusGeometry', !/\bvongChan\b/.test(san3) && !/TorusGeometry/.test(san3));
  T('san3.js căn tâm từng sân (TAM_SAN: da, suong, sam, nom, xem) và xếp cân đội 2 con (CHO2)', /\bTAM_SAN\b/.test(san3) && /\bCHO2\b/.test(san3) && /da:\s*\[0,\s*1\.35\]/.test(san3));
  T('sang.js không vẽ vòng/đĩa tròn bẹt SK.tron hay SK.den', !/SK\.tron\b/.test(sang) && !/SK\.den\b/.test(sang));
  T('ma.js hợp lệ cú pháp JS', (() => { try { new vm.Script(maJs); return true; } catch (e) { console.log(e); return false; } })());
  T('mọi gói dc/*.js hợp lệ cú pháp JS', (() => { try { dcDoc.forEach(x => new vm.Script(x)); return true; } catch (e) { console.log(e); return false; } })());

  const HE12 = ['lua', 'nuoc', 'co', 'dat', 'dien', 'gio', 'bang', 'sat', 'doc', 'vo', 'via', 'dem'];
  for (const h of HE12) {
    T('hieu2.js có hệ ' + h, new RegExp(`\\b${h}\\s*:`).test(hieu2));
    T('dien_chung.js có hệ ' + h, new RegExp(`\\b${h}\\s*:`).test(dcSrc));
  }
  const TT16 = ['bong', 'cham', 'khien', 'hang', 'uot', 'te', 'ngu', 'nut', 'nhanh', 'gong', 'ne', 'hoi', 'gai', 'nghen', 'cay', 'doc'];
  for (const k of TT16) {
    T('trangthai.js có trạng thái ' + k, new RegExp(`\\b${k}\\s*\\(`).test(tt));
  }
  for (const v of ['da', 'suong', 'nom', 'sam']) {
    const f = v === 'da' ? 'dao-la-3d/src/canh.js' : `dao-la-3d/src/canh_${v}.js`;
    T(`${f} khai báo thoiTiet`, /\bthoiTiet\b/.test(read(f)));
  }

  // Giải các gói 3d/dc/*.js qua Tran3D giả lập để kiểm tra đủ 49 đạo cụ và mọi dc được VAT tham chiếu đều tồn tại
  const pack = {};
  const gDc = { Tran3D: { nhan: () => true, them: fn => fn({ LUOI: pack, VA: {}, a: 0, b: 0, h: 0, n: 0, p: 0, q: 0, y: 0, z: 0 }) } };
  for (const x of dcDoc) vm.runInNewContext(x, gDc);
  const dcNames = Object.keys(pack).filter(k => k.startsWith('dc_'));
  T('3d/dc/ chứa đủ 78 đạo cụ đất sét (49 cũ + 29 mới)', dcNames.length >= 78, 'có ' + dcNames.length);
  T('trangthai.js có trạng thái đổi dạng dang2', /\bdang2\s*\(/.test(tt));

  // Đối chiếu mọi dc_... trong VAT và mọi dien_*.js đều nằm trong 3d/dc/
  const allDien = fs.readdirSync(path.join(ROOT, 'dao-la-3d/src')).filter(f => f.startsWith('dien_')).map(f => read('dao-la-3d/src/' + f)).join('\n');
  const vatRefs = [...new Set((allDien.match(/dc_[a-z0-9_]+/g) || []))];
  const thieu = vatRefs.filter(k => !pack[k]);
  T('mọi đạo cụ VAT & dien_*.js tham chiếu đều có trong 3d/dc/', thieu.length === 0, 'thiếu: ' + thieu.join(','));
  T('VAT.chintrau có đàn 3 bò + 9 trâu = 12 con', /chintrau\s*:\s*\{[^}]*dan:\s*\[\['dc_bo',\s*3\],\s*\['dc_trau',\s*9\]\]/.test(dcSrc));

  // 2. Kiểm tra trong game chạy thật: Nhạc Đông Ấm mặc định, đổi 20 lần trong Cài đặt, đủ 8 bài _dg, CAP_NHAT v2.5
  const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 0, seed: 7, save: JSON.parse(JSON.stringify(sv)) }), X = e.X;
  await e.tick(300, 32);
  await e.tap('go'); await e.tick(1200, 32);
  e.daXem(); X.modals.length = 0;

  T('CAP_NHAT có mục v2.5 — Cả Đảo Thức Giấc', X._ev("CAP_NHAT.some(b => b.ten === 'v2.5 — Cả Đảo Thức Giấc')"));
  T('Mặc định chọn bộ nhạc Hòa Tấu (thu)', X._ev('Nhac.boNhac()') === 'thu', X._ev('Nhac.boNhac()'));

  const BAI8 = ['nha_dg', 'suong_dg', 'suong_d_dg', 'nom_dg', 'nom_d_dg', 'sam_dg', 'sam_d_dg', 'trum_dg'];
  for (const b of BAI8) {
    const okBai = X._ev(`!!BAI['${b}'] && Nhac.dich('${b}').doan.length > 0`);
    T('BAI có bài ' + b + ' và Nhac.dich dịch được', okBai);
  }
  // Kiểm tra đủ 15 tệp nhạc nền CC0 + 4 tệp tiếng thiên nhiên trong nhac/
  const nhacFiles = X._ev('[...Object.values(NHAC_THU).map(x => x.f), ...Object.values(AMB_THU)]');
  const thieuNhac = nhacFiles.filter(f => !fs.existsSync(path.join(__dirname, '..', 'nhac', f)));
  T('đủ 19 tệp CC0 trong dao-la/nhac/ (15 nhạc nền + 4 tiếng thiên nhiên)', nhacFiles.length === 19 && thieuNhac.length === 0, thieuNhac.join(','));

  // Mở Cài đặt và bấm đổi bộ nhạc 21 lần liên tiếp (3 bộ xoay vòng: thu -> dg -> goc -> thu)
  X.settings();
  await e.tick(120, 32);
  const coNut = X._ev('!!modals[modals.length-1] && zones.some(z => z.id === "ambn")');
  T('Cài đặt có nút đổi bộ nhạc ambn (tròn 44px)', coNut);
  const bn0 = X._ev('Nhac.boNhac()');
  for (let i = 0; i < 21; i++) {
    await e.tap('ambn');
    await e.tick(40, 20);
  }
  T('Bấm đổi bộ nhạc 21 lần liên tiếp không lỗi và trở về đúng bộ cũ', X._ev('Nhac.boNhac()') === bn0, `${bn0} -> ${X._ev('Nhac.boNhac()')}`);
  await e.tap('ambn');
  await e.tick(40, 20);
  T('Bấm 1 lần đổi sang Đông Ấm (dg)', X.S.opt.bn === 'dg' && X._ev('Nhac.boNhac()') === 'dg', X.S.opt.bn);
  await e.tap('ambn');
  await e.tick(40, 20);
  T('Bấm thêm 1 lần đổi sang Gió Đảo (goc)', X.S.opt.bn === 'goc' && X._ev('Nhac.boNhac()') === 'goc', X.S.opt.bn);

  console.log(`dot1: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})();
