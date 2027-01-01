// ===== Mặt Nạ Giấy Bồi (0), Mặt Nạ Ông Địa (1), Mặt Nạ Tuồng Đêm (2) =====
// Hỗ trợ đổi dạng 3D thật: Dáng 1 (Mặt Cười: khớp matCuoi + mat) <-> Dáng 2 (Mặt Dữ: khớp matDu sơn tuồng dữ, mắt rực, mày xếch, nanh sắc, sừng/lông trĩ dữ).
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
    non: .005, sai: .0062, o: .036,
    mau: {
      giay: '#f7efe0', lot: '#7a2c24', do: '#d93e2e', xanh: '#2c8c64',
      vang: '#f5c63a', quat: '#f7e6a8', trang: '#ffffff', den: '#22161c', bong: '#44335e',
      duNen: '#2a183b', duDo: '#e32626', duVang: '#ffda44', duTim: '#cc78ff',
    },
  });
  const CY = .94, RX = s1 ? .58 : .50, RY = s1 ? .54 : .55, RZ = .32;
  const MY = CY + .05, MZ = RZ + .01;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .42, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('matCuoi', 'dau', [0, CY, 0])
    .khop('matDu', 'dau', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [RX, CY - .02, -.04])
    .khop('tayP', 'than', [-RX, CY - .02, -.04])
    .khop('chanT', 'goc', [.22, .20, 0])
    .khop('chanP', 'goc', [-.22, .20, 0]);
  if (s1) m.khop('quat', 'tayT', [RX + .22, CY - .58, .08]);

  // hai tua bóng đêm / lụa lơ lửng nâng mặt nạ trên mặt sân
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'bong', [
      day([[sx * .22, .38, -.02], [sx * .26, .22, .04], [sx * .18, .08, -.02]], [.068, .052, .028]),
    ], { o: .024, non: .004, sang: .25 });
  }

  // khối mặt nạ sau lót gỗ sơn son cột nút dây đỏ (chung cả 2 dáng)
  m.mieng('dau', 'lot', [
    cau([0, CY, -.09], [RX * .93, RY * .92, .22]),
  ], { o: .034, non: .005, bong: .5 });
  m.mieng('dau', 'do', [
    vong([0, CY, -.25], .16, .032, { xoay: [90, 0, 0] }),
    cau([0, CY, -.29], .065),
  ], { o: .022, non: .003 });

  // ==== DÁNG 1: MẶT CƯỜI (matCuoi + mat/nham) ====
  m.mieng('matCuoi', 'giay', [
    cau([0, CY, .04], [RX, RY, RZ]),
    cau([.34, CY - .12, .14], [.18, .15, .14]),
    cau([-.34, CY - .12, .14], [.18, .15, .14]),
    cau([0, CY - .04, RZ - .01], [.095, .085, .085]),
  ], { o: .036, k: .05, non: .005, bong: .36 });

  if (s1) {
    m.mieng('matCuoi', 'xanh', [
      vong([0, CY + RY * .56, -.02], RX * .94, .12, { xoay: [-14, 0, 0] }),
      cau([0, CY + RY * .78, -.04], [RX * .74, .22, .30]),
    ], { o: .03, k: .04, non: .004, bong: .34 });
    m.mieng('matCuoi', 'vang', [
      vong([0, CY + RY * .46, .01], RX * 1.03, .042, { xoay: [-14, 0, 0] }),
    ], { o: .022, non: .002, bong: .75 });
  } else {
    m.mieng('matCuoi', 'do', [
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
  // găng trắng ở đầu dải lụa: có bàn tay thật để cầm quạt, cầm dùi, nâng đầu lân
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'giay', [cau([sx * (RX + .22), CY - .58, .08], [.105, .1, .1]), cau([sx * (RX + .13), CY - .55, .14], [.045, .055, .045])], { o: .024, k: .03, non: .004, bong: .35 });
  }
  // ông Địa nắm cán quạt nan trong tay trái
  if (s1) {
    const hx = RX + .22, hy = CY - .58, hz = .1;
    m.mieng('quat', 'duDo', [que([hx - .05, hy - .12, hz], [hx + .12, hy + .26, hz + .03], .026)], { o: .02, non: .002 });
    m.mieng('quat', 'quat', [cau([hx + .24, hy + .5, hz + .05], [.25, .28, .03], { xoay: [0, 0, -24] })], { o: .026, non: .004, bong: .32 });
    m.mieng('quat', 'vang', [day(Array.from({ length: 15 }, (_, i) => { const g = i / 14 * 6.283, x = Math.sin(g) * .25, y = -Math.cos(g) * .28, c = Math.cos(-.419), n = Math.sin(-.419); return [hx + .24 + x * c - y * n, hy + .5 + x * n + y * c, hz + .05]; }), .03), ...[-.12, 0, .12].map(x => day([[hx + .13 + x * .2, hy + .3, hz + .078], [hx + .22 + x, hy + .5 - x * .3, hz + .086], [hx + .33 + x * 1.1, hy + .7 - x * .4, hz + .078]], .013))], { o: .02, k: 0, non: .002, bong: .45 });
  }

  // lông mày vui + mắt cười + má đỏ + miệng cười
  const ex = .21, er = .092;
  m.mieng('matCuoi', 'den', [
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
  m.mieng('matCuoi', 'do', [
    cau([.35, CY - .11, MZ - .01], [.108, .096, .048], { xoay: [0, 28, 0] }),
    cau([-.35, CY - .11, MZ - .01], [.108, .096, .048], { xoay: [0, -28, 0] }),
  ], { o: .02, k: 0, non: .002, bong: .55 });
  if (s1) {
    m.mieng('matCuoi', 'do', [
      day([[-.22, CY - .18, MZ - .06], [-.10, CY - .32, MZ - .01], [0, CY - .34, MZ], [.10, CY - .32, MZ - .01], [.22, CY - .18, MZ - .06]], [.03, .055, .06, .055, .03]),
    ], { o: .02, non: .002, bong: .55 });
    m.mieng('matCuoi', 'trang', [
      hop([0, CY - .23, MZ - .01], [.14, .042, .04], .014),
    ], { o: .016, non: 0, vet: 0 });
  } else {
    m.mieng('matCuoi', 'do', [
      day([[-.17, CY - .18, MZ - .06], [0, CY - .28, MZ - .01], [.17, CY - .18, MZ - .06]], [.024, .042, .024]),
    ], { o: .018, non: .002, bong: .55 });
  }

  // ==== DÁNG 2: MẶT DỮ (matDu — mặt nạ sơn đêm đỏ dữ dằn, mày xếch vàng rực, mắt trợn phát sáng, nanh nhọn, sừng mũ tuồng) ====
  m.mieng('matDu', 'duNen', [
    cau([0, CY, .05], [RX * 1.04, RY * 1.05, RZ * 1.06]),
    cau([0, CY - .26, .08], [RX * .68, .28, .26]),
  ], { o: .038, k: .05, non: .005, bong: .62, sai: .0075 });
  // vệt sơn mặt tuồng đỏ rực chữ W ngang má & dấu lửa trán
  m.mieng('matDu', 'duDo', [
    day([[-RX * .88, CY - .04, .16], [-.22, CY - .18, MZ + .04], [0, CY - .06, MZ + .06], [.22, CY - .18, MZ + .04], [RX * .88, CY - .04, .16]], [.055, .072, .06, .072, .055]),
    cau([0, CY + RY * .72, .18], [.16, .14, .12]),
  ], { o: .026, non: .003, bong: .6, sang: .22, sai: .0075 });
  // cặp sừng lửa vàng vút hai bên trán + mày xếch chữ V dữ tợn
  m.mieng('matDu', 'duVang', [
    day([[.24, CY + RY * .66, .04], [.48, CY + RY * 1.12, -.04], [.62, CY + RY * 1.32, .04]], [.078, .056, .02]),
    day([[-.24, CY + RY * .66, .04], [-.48, CY + RY * 1.12, -.04], [-.62, CY + RY * 1.32, .04]], [.078, .056, .02]),
    que([.05, MY + .07, MZ + .09], [.34, MY + .21, MZ + .01], .038),
    que([-.05, MY + .07, MZ + .09], [-.34, MY + .21, MZ + .01], .038),
  ], { o: .024, non: .002, bong: .88, sang: .45, sai: .0075 });
  // đôi mắt trợn rực sáng tím-vàng + miệng gầm nhe hai nanh trắng sắc
  m.mieng('matDu', 'duTim', [cau([ex, MY, MZ + .01], [.102, .086, .055])], { o: .02, k: 0, non: 0, sang: .95, vet: 0 });
  m.mieng('matDu', 'duVang', [cau([-ex, MY, MZ + .01], [.102, .086, .055])], { o: .02, k: 0, non: 0, sang: .95, vet: 0 });
  m.mieng('matDu', 'den', [
    cau([ex - .015, MY, MZ + .055], [.038, .056, .02]),
    cau([-ex + .015, MY, MZ + .055], [.038, .056, .02]),
    hop([0, CY - .26, MZ + .01], [.22, .078, .05], .024),
  ], { o: .018, k: 0, non: 0, vet: 0 });
  m.mieng('matDu', 'trang', [
    que([-.12, CY - .21, MZ + .05], [-.12, CY - .34, MZ + .05], .034, .012),
    que([.12, CY - .21, MZ + .05], [.12, CY - .34, MZ + .05], .034, .012),
    que([-.04, CY - .31, MZ + .05], [-.04, CY - .24, MZ + .05], .024, .01),
    que([.04, CY - .31, MZ + .05], [.04, CY - .24, MZ + .05], .024, .01),
  ], { o: .016, k: 0, non: 0, vet: 0 });

  boAO(m, (a, b) =>
    (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') ||
    (b === 'matDu' && a !== 'matDu') || (a === 'matDu' && (b === 'matCuoi' || b === 'mat' || b === 'nham'))
  );
  m.diem = { cao: s1 ? 1.80 : 1.72, tam: [0, CY, 0], mieng: [0, CY - .24, MZ + .04], tay: [RX + .34, CY - .10, .14], beo: s1 ? .74 : .64 };
  return xuat(m, THU);
}

// ---- nhánh 2: Mặt Nạ Tuồng Đêm ----
function lamTuong() {
  const m = new Mo('matna2', {
    non: .005, sai: .0065, o: .036,
    mau: {
      dem: '#231d33', trang: '#f5f0e2', do: '#df3228', vang: '#f7ca3e',
      tim: '#b482ff', vangSang: '#fff5b8', den: '#120e1c',
      duDo: '#cf1822', duTim: '#d87aff', duVang: '#ffe252',
    },
  });
  const CY = .92, RX = .48, RY = .58, RZ = .30, MY = CY + .06, MZ = RZ + .065;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .42, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('matCuoi', 'dau', [0, CY, 0])
    .khop('matDu', 'dau', [0, CY, 0])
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

  // mặt sau + mũ tuồng chung + lông trĩ
  m.mieng('dau', 'dem', [cau([0, CY, -.10], [RX * .95, RY * .92, .22])], { o: .034, non: .004, bong: .6 });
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

  // hai dải lụa đêm ánh tím bay hai bên
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'dem', [
      day([[sx * (RX - .02), CY + .02, -.06], [sx * (RX + .26), CY + .04, -.12], [sx * (RX + .38), CY - .26, -.02], [sx * (RX + .24), CY - .54, .10]], [.06, .055, .048, .03]),
    ], { o: .026, non: .004, bong: .55 });
    m.mieng('tay' + S, 'tim', [
      day([[sx * (RX + .14), CY + .04, -.06], [sx * (RX + .34), CY - .22, .02], [sx * (RX + .26), CY - .50, .14]], [.024, .028, .016]),
    ], { o: .018, non: 0, sang: .75, vet: 0 });
  }

  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'trang', [cau([sx * (RX + .24), CY - .55, .11], [.105, .1, .1]), cau([sx * (RX + .15), CY - .52, .17], [.045, .055, .045])], { o: .024, k: .03, non: .004, bong: .4 });
  }

  // ==== DÁNG 1: MẶT CƯỜI TUỒNG (trắng-đêm hài hoà, miệng cười lém) ====
  m.mieng('matCuoi', 'trang', [
    cau([-.16, CY, .04], [.36, RY, RZ]),
    cau([-.08, CY - .32, .06], [.22, .26, .22]),
  ], { o: .034, k: .04, non: .004, bong: .46 });
  m.mieng('matCuoi', 'dem', [
    cau([.16, CY, .04], [.36, RY, RZ]),
    cau([.08, CY - .32, .06], [.22, .26, .22]),
  ], { o: .034, k: .04, non: .004, bong: .6 });
  m.mieng('matCuoi', 'do', [
    day([[-.44, CY - .08, .14], [-.22, CY - .22, MZ - .01], [0, CY - .12, MZ + .01], [.22, CY - .22, MZ - .01], [.44, CY - .08, .14]], [.052, .068, .058, .068, .052]),
  ], { o: .024, non: .003, bong: .58 });
  const ex = .21, er = .098;
  m.mieng('matCuoi', 'vang', [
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
  m.mieng('matCuoi', 'do', [
    day([[-.18, CY - .26, MZ - .04], [0, CY - .34, MZ + .01], [.18, CY - .26, MZ - .04]], [.025, .042, .025]),
  ], { o: .018, non: 0, vet: 0 });

  // ==== DÁNG 2: MẶT DỮ TUỒNG ĐÊM (đỏ rực rằn đen, mắt trợn lửa vàng-tím chói, 4 nanh dài + râu lửa + vầng sừng rồng!) ====
  m.mieng('matDu', 'duDo', [
    cau([0, CY, .05], [RX * 1.06, RY * 1.04, RZ * 1.06]),
    cau([0, CY - .30, .08], [.34, .28, .26]),
  ], { o: .038, k: .04, non: .004, bong: .65, sai: .0075 });
  m.mieng('matDu', 'den', [
    day([[-.44, CY + .16, .16], [-.18, CY + .02, MZ + .02], [0, CY + .14, MZ + .03], [.18, CY + .02, MZ + .02], [.44, CY + .16, .16]], [.055, .072, .06, .072, .055]),
    hop([0, CY - .28, MZ - .025], [.22, .085, .048], .03),
  ], { o: .024, non: 0, bong: .7, sai: .0075 });
  // cặp sừng lửa vàng chói + mày lửa bốc ngược
  m.mieng('matDu', 'duVang', [
    day([[.22, CY + RY * .64, .06], [.52, CY + RY * 1.02, .02], [.68, CY + RY * 1.24, .08]], [.075, .055, .02]),
    day([[-.22, CY + RY * .64, .06], [-.52, CY + RY * 1.02, .02], [-.68, CY + RY * 1.24, .08]], [.075, .055, .02]),
    que([.04, MY + .06, MZ + .05], [.36, MY + .24, MZ - .06], .04),
    que([-.04, MY + .06, MZ + .05], [-.36, MY + .24, MZ - .06], .04),
  ], { o: .024, non: 0, sang: .55, bong: .9, sai: .0075 });
  // mắt trợn siêu rực tím & vàng + râu quỷ đen bay sang hai bên + 4 nanh trắng
  m.mieng('matDu', 'duTim', [cau([ex, MY, MZ + .01], [.115, .095, .06])], { o: .02, k: 0, non: 0, sang: 1.0, vet: 0 });
  m.mieng('matDu', 'duVang', [cau([-ex, MY, MZ + .01], [.115, .095, .06])], { o: .02, k: 0, non: 0, sang: 1.0, vet: 0 });
  m.mieng('matDu', 'trang', [
    que([-.14, CY - .22, MZ + .05], [-.14, CY - .38, MZ + .05], .038, .012),
    que([.14, CY - .22, MZ + .05], [.14, CY - .38, MZ + .05], .038, .012),
    que([-.05, CY - .35, MZ + .05], [-.05, CY - .24, MZ + .05], .026, .01),
    que([.05, CY - .35, MZ + .05], [.05, CY - .24, MZ + .05], .026, .01),
  ], { o: .016, k: 0, non: 0, vet: 0 });

  boAO(m, (a, b) =>
    (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'long' ||
    (b === 'matDu' && a !== 'matDu') || (a === 'matDu' && (b === 'matCuoi' || b === 'mat' || b === 'nham'))
  );
  m.diem = { cao: 2.04, tam: [0, CY, 0], mieng: [0, CY - .30, MZ + .06], tay: [RX + .38, CY - .12, .12], beo: .72 };
  return xuat(m, THU);
}

if (lam('matna')) await lamMatNa('matna', 0);
if (lam('matna1')) await lamMatNa('matna1', 1);
if (lam('matna2')) await lamTuong();
