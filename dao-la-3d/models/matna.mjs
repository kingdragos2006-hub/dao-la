// ===== Mặt Nạ Giấy Bồi (0), Mặt Nạ Ông Địa (1), Mặt Nạ Tuồng Đêm (2) =====
// Mặt nạ giấy bồi Việt Nam có khối vòm dày nổi, mặt sau lót gỗ sơn son cột dây lụa lơ lửng;
// nhánh 1 Ông Địa phúng phính đội khăn xanh cầm quạt giấy; nhánh 2 mặt nạ Tuồng chia mảng trắng-đêm đội mũ vàng cắm lông trĩ.
// Chạy: node models/matna.mjs [matna matna1 matna2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, day, la } from '../tools/nan.mjs';

const THU = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const LAM = process.argv.slice(2), lam = k => !LAM.length || LAM.includes(k);

function boAO(m, bo) {
  let nay = null;
  const het = m.mieng_, ten = p => m.xuong_[p.kh].ten, chungGoc = m.chung;
  het.forEach(p => { const c = p.c; Object.defineProperty(p, 'c', { get() { nay = p; return c; } }); });
  m.chung = function (x, y, z) {
    const a = nay ? ten(nay) : '';
    this.mieng_ = het.filter(q => !bo(a, ten(q)));
    const d = chungGoc.call(this, x, y, z);
    this.mieng_ = het;
    return d;
  };
}

// ---- dáng gốc (0) và nhánh 1 Mặt Nạ Ông Địa (1) ----
function lamMatNa(id, s1) {
  const m = new Mo(id, {
    non: .005, sai: .0055, o: .036,
    mau: {
      giay: '#f7efe0', lot: '#7a2c24', do: '#d93e2e', xanh: '#2c8c64',
      vang: '#f5c63a', quat: '#f7e6a8', trang: '#ffffff', den: '#22161c', bong: '#44335e',
    },
  });
  const CY = .94, RX = s1 ? .58 : .50, RY = s1 ? .54 : .55, RZ = .32;
  const MY = CY + .05, MZ = RZ + .01;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .42, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [RX, CY - .02, -.04])
    .khop('tayP', 'than', [-RX, CY - .02, -.04])
    .khop('chanT', 'goc', [.22, .20, 0])
    .khop('chanP', 'goc', [-.22, .20, 0]);

  // hai tua bóng đêm / lụa lơ lửng nâng mặt nạ trên mặt sân
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'bong', [
      day([[sx * .22, .38, -.02], [sx * .26, .22, .04], [sx * .18, .08, -.02]], [.068, .052, .028]),
    ], { o: .024, non: .004, sang: .25 });
  }

  // khối mặt nạ giấy bồi vòm tròn dày + mặt sau lót gỗ sơn son cột nút dây đỏ (đẹp đủ 360°)
  m.mieng('dau', 'giay', [
    cau([0, CY, .04], [RX, RY, RZ]),
    cau([.34, CY - .12, .14], [.18, .15, .14]),
    cau([-.34, CY - .12, .14], [.18, .15, .14]),
    cau([0, CY - .04, RZ - .01], [.095, .085, .085]),
  ], { o: .036, k: .05, non: .005, bong: .36 });
  m.mieng('dau', 'lot', [
    cau([0, CY, -.09], [RX * .93, RY * .92, .22]),
  ], { o: .034, non: .005, bong: .5 });
  m.mieng('dau', 'do', [
    vong([0, CY, -.25], .16, .032, { xoay: [90, 0, 0] }),
    cau([0, CY, -.29], .065),
  ], { o: .022, non: .003 });

  // khăn vấn xanh viền vàng (nhánh 1) hoặc dấu ấn trán đỏ (dáng 0)
  if (s1) {
    m.mieng('dau', 'xanh', [
      vong([0, CY + RY * .56, -.02], RX * .94, .12, { xoay: [-14, 0, 0] }),
      cau([0, CY + RY * .78, -.04], [RX * .74, .22, .30]),
    ], { o: .03, k: .04, non: .004, bong: .34 });
    m.mieng('dau', 'vang', [
      vong([0, CY + RY * .46, .01], RX * 1.03, .042, { xoay: [-14, 0, 0] }),
    ], { o: .022, non: .002, bong: .75 });
  } else {
    m.mieng('dau', 'do', [
      cau([0, CY + RY * .72, .14], [.20, .11, .14]),
      cau([0, CY + RY * .84, .10], [.11, .09, .10]),
    ], { o: .024, k: .04, non: .003, bong: .48 });
  }

  // hai dải dây lụa đỏ bay mềm hai bên + quạt giấy nhỏ (nhánh 1 bên +X)
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'do', [
      day([[sx * (RX - .04), CY, -.06], [sx * (RX + .24), CY - .06, -.10], [sx * (RX + .34), CY - .34, -.02], [sx * (RX + .22), CY - .58, .08]], [.058, .054, .048, .032]),
    ], { o: .026, non: .004, bong: .4 });
  }
  if (s1) {
    const fx = RX + .18, fy = CY - .32, fz = .12;
    m.mieng('tayT', 'quat', [
      la([fx, fy, fz], [fx + .36, fy + .30, fz + .08], .26, .024, { phap: [0, .2, 1], cong: .02 }),
    ], { o: .026, non: .003, bong: .32 });
    m.mieng('tayT', 'do', [
      que([fx, fy, fz + .02], [fx + .34, fy + .30, fz + .12], .018),
      que([fx, fy, fz + .02], [fx + .38, fy + .14, fz + .12], .018),
      que([fx, fy, fz + .02], [fx + .24, fy + .36, fz + .12], .018),
    ], { o: .018, k: 0, non: 0 });
  }

  // lông mày nét bút lông + mắt tròn vui vẻ + đôi má tròn đỏ chót + miệng cười ngoác rộng
  const ex = .21, er = .092;
  m.mieng('dau', 'den', [
    day([[ex - .10, MY + .13, MZ - .05], [ex, MY + .18, MZ - .02], [ex + .10, MY + .12, MZ - .09]], .024),
    day([[-ex - .10, MY + .12, MZ - .09], [-ex, MY + .18, MZ - .02], [-ex + .10, MY + .13, MZ - .05]], .024),
  ], { o: .016, k: 0, non: 0, vet: 0 });
  m.mieng('mat', 'trang', [cau([ex, MY, MZ - .03], [er, er, .048]), cau([-ex, MY, MZ - .03], [er, er, .048])], { o: .018, k: 0, non: 0, bong: .95, vet: 0 });
  m.mieng('mat', 'den', [cau([ex, MY, MZ + .014], [.054, .058, .02]), cau([-ex, MY, MZ + .014], [.054, .058, .02])], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('mat', 'trang', [cau([ex - .022, MY + .025, MZ + .03], .02), cau([-ex - .022, MY + .025, MZ + .03], .02)], { o: .012, k: 0, non: 0, sang: .45, vet: 0 });
  m.mieng('nham', 'giay', [cau([ex, MY, MZ - .02], [er + .012, er + .012, .06]), cau([-ex, MY, MZ - .02], [er + .012, er + .012, .06])], { o: .02, k: 0, non: .002 });
  m.mieng('nham', 'den', [
    day([[ex - .06, MY, MZ + .04], [ex, MY + .025, MZ + .048], [ex + .06, MY, MZ + .04]], .016),
    day([[-ex - .06, MY, MZ + .04], [-ex, MY + .025, MZ + .048], [-ex + .06, MY, MZ + .04]], .016),
  ], { o: .014, k: 0, non: 0, vet: 0 });
  m.mieng('dau', 'do', [
    cau([.35, CY - .11, MZ - .01], [.108, .096, .048], { xoay: [0, 28, 0] }),
    cau([-.35, CY - .11, MZ - .01], [.108, .096, .048], { xoay: [0, -28, 0] }),
  ], { o: .02, k: 0, non: .002, bong: .55 });
  if (s1) {
    m.mieng('dau', 'do', [
      day([[-.22, CY - .18, MZ - .06], [-.10, CY - .32, MZ - .01], [0, CY - .34, MZ], [.10, CY - .32, MZ - .01], [.22, CY - .18, MZ - .06]], [.03, .055, .06, .055, .03]),
    ], { o: .02, non: .002, bong: .55 });
    m.mieng('dau', 'trang', [
      hop([0, CY - .23, MZ - .01], [.14, .042, .04], .014),
    ], { o: .016, non: 0, vet: 0 });
  } else {
    m.mieng('dau', 'do', [
      day([[-.17, CY - .18, MZ - .06], [0, CY - .28, MZ - .01], [.17, CY - .18, MZ - .06]], [.024, .042, .024]),
    ], { o: .018, non: .002, bong: .55 });
  }

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat'));
  m.diem = { cao: s1 ? 1.80 : 1.72, tam: [0, CY, 0], mieng: [0, CY - .24, MZ + .04], tay: [RX + .34, CY - .10, .14], beo: s1 ? .74 : .64 };
  return xuat(m, THU);
}

// ---- nhánh 2: Mặt Nạ Tuồng Đêm ----
function lamTuong() {
  const m = new Mo('matna2', {
    non: .005, sai: .0055, o: .036,
    mau: {
      dem: '#231d33', trang: '#f5f0e2', do: '#df3228', vang: '#f7ca3e',
      tim: '#b482ff', vangSang: '#fff5b8', den: '#120e1c',
    },
  });
  const CY = .92, RX = .48, RY = .58, RZ = .30, MY = CY + .06, MZ = RZ + .065;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .42, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [RX, CY, -.04])
    .khop('tayP', 'than', [-RX, CY, -.04])
    .khop('chanT', 'goc', [.20, .20, 0])
    .khop('chanP', 'goc', [-.20, .20, 0])
    .khop('long', 'dau', [0, CY + RY + .22, -.04]);

  // hai tua đêm ánh tím lơ lửng nâng mặt nạ
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'dem', [
      day([[sx * .20, .36, -.02], [sx * .26, .20, .04], [sx * .14, .06, -.02]], [.068, .052, .028]),
    ], { o: .024, non: .004, bong: .5 });
    m.mieng('chan' + S, 'tim', [cau([sx * .18, .18, .06], .042)], { o: .018, non: 0, sang: .75, vet: 0 });
  }

  // dáng mặt nạ dài góc cạnh chia đôi mảng TRẮNG (-X) và ĐÊM (+X) + vệt sơn đỏ tuồng cổ
  m.mieng('dau', 'trang', [
    cau([-.16, CY, .04], [.36, RY, RZ]),
    cau([-.08, CY - .32, .06], [.22, .26, .22]),
  ], { o: .034, k: .04, non: .004, bong: .46 });
  m.mieng('dau', 'dem', [
    cau([.16, CY, .04], [.36, RY, RZ]),
    cau([.08, CY - .32, .06], [.22, .26, .22]),
    cau([0, CY, -.10], [RX * .95, RY * .92, .22]),
  ], { o: .034, k: .04, non: .004, bong: .6 });
  // mảng sơn đỏ uốn ngang gò má
  m.mieng('dau', 'do', [
    day([[-.44, CY - .08, .14], [-.22, CY - .22, MZ - .01], [0, CY - .12, MZ + .01], [.22, CY - .22, MZ - .01], [.44, CY - .08, .14]], [.052, .068, .058, .068, .052]),
  ], { o: .024, non: .003, bong: .58 });

  // mũ tuồng vàng đỉnh đầu + ngọc đỏ + hai cọng lông trĩ cong vút
  m.mieng('dau', 'vang', [
    hop([0, CY + RY + .08, 0], [.30, .14, .22], .05),
    cau([0, CY + RY + .24, 0], [.18, .16, .16]),
    vong([0, CY + RY - .02, 0], .38, .04, { det: 1.2 }),
  ], { o: .028, k: .03, non: .003, bong: .82 });
  m.mieng('dau', 'do', [cau([0, CY + RY + .14, .20], .082)], { o: .02, non: 0, bong: .9, sang: .35 });
  m.mieng('long', 'vang', [
    day([[.14, CY + RY + .22, -.02], [.48, CY + RY + .54, -.10], [.82, CY + RY + .32, -.06]], [.036, .028, .018]),
    day([[-.14, CY + RY + .22, -.02], [-.48, CY + RY + .54, -.10], [-.82, CY + RY + .32, -.06]], [.036, .028, .018]),
  ], { o: .022, non: .002, bong: .82 });
  m.mieng('long', 'do', [
    la([.76, CY + RY + .36, -.06], [.92, CY + RY + .24, -.04], .085, .02, { phap: [0, 0, 1] }),
    la([-.76, CY + RY + .36, -.06], [-.92, CY + RY + .24, -.04], .085, .02, { phap: [0, 0, 1] }),
  ], { o: .02, k: 0, non: .002, bong: .6 });

  // hai dải lụa đêm ánh tím bay hai bên (tayT, tayP)
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'dem', [
      day([[sx * (RX - .02), CY + .02, -.06], [sx * (RX + .26), CY + .04, -.12], [sx * (RX + .38), CY - .26, -.02], [sx * (RX + .24), CY - .54, .10]], [.06, .055, .048, .03]),
    ], { o: .026, non: .004, bong: .55 });
    m.mieng('tay' + S, 'tim', [
      day([[sx * (RX + .14), CY + .04, -.06], [sx * (RX + .34), CY - .22, .02], [sx * (RX + .26), CY - .50, .14]], [.024, .028, .016]),
    ], { o: .018, non: 0, sang: .75, vet: 0 });
  }

  // lông mày vàng xếch sắc + mắt trợn sáng vàng/tím bất đối xứng + miệng nanh tuồng
  const ex = .21, er = .098;
  m.mieng('dau', 'vang', [
    que([ex - .11, MY + .08, MZ + .01], [ex + .14, MY + .18, MZ - .06], .026),
    que([-(ex - .11), MY + .08, MZ + .01], [-(ex + .14), MY + .18, MZ - .06], .026),
  ], { o: .018, k: 0, non: 0, bong: .82 });
  m.mieng('mat', 'tim', [cau([ex, MY, MZ - .02], [er, er, .052])], { o: .018, k: 0, non: 0, bong: .95, sang: .75, vet: 0 });
  m.mieng('mat', 'vangSang', [cau([-ex, MY, MZ - .02], [er, er, .052])], { o: .018, k: 0, non: 0, bong: .95, sang: .75, vet: 0 });
  m.mieng('mat', 'den', [
    cau([ex - .015, MY, MZ + .026], [.048, .056, .02]),
    cau([-ex + .015, MY, MZ + .026], [.048, .056, .02]),
  ], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('nham', 'dem', [cau([ex, MY, MZ - .01], [er + .014, er + .014, .064])], { o: .02, k: 0, non: .002 });
  m.mieng('nham', 'trang', [cau([-ex, MY, MZ - .01], [er + .014, er + .014, .064])], { o: .02, k: 0, non: .002 });
  m.mieng('nham', 'vang', [
    day([[ex - .06, MY, MZ + .055], [ex + .06, MY, MZ + .055]], .015),
    day([[-ex - .06, MY, MZ + .055], [-ex + .06, MY, MZ + .055]], .015),
  ], { o: .014, k: 0, non: 0, sang: .5, vet: 0 });
  m.mieng('dau', 'den', [hop([0, CY - .30, MZ - .04], [.14, .058, .04], .024)], { o: .018, non: 0, vet: 0 });
  m.mieng('dau', 'trang', [
    cau([-.075, CY - .28, MZ], [.024, .042, .02]),
    cau([.075, CY - .28, MZ], [.024, .042, .02]),
  ], { o: .014, k: 0, non: 0, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'long');
  m.diem = { cao: 2.04, tam: [0, CY, 0], mieng: [0, CY - .30, MZ + .06], tay: [RX + .38, CY - .12, .12], beo: .72 };
  return xuat(m, THU);
}

if (lam('matna')) await lamMatNa('matna', 0);
if (lam('matna1')) await lamMatNa('matna1', 1);
if (lam('matna2')) await lamTuong();
