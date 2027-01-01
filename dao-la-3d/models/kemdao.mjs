// ===== Thùng Kem Dạo (0), Thùng Kem Mút Chiều (1), Xe Kem Ống Đá Muối (2) =====
// Thùng xốp kem dạo bọc băng dính xanh có hai bánh xe nhỏ, kèn cao su đỏ và làn hơi lạnh;
// nhánh 1 hé nắp khoe 3 que kem đủ vị; nhánh 2 xe thùng tôn thiếc 3 bánh phủ đá muối cắm 4 ống kem inox.
// Chạy: node models/kemdao.mjs [kemdao kemdao1 kemdao2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day } from '../tools/nan.mjs';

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

// ---- dáng gốc (0) và nhánh 1 Thùng Kem Mút Chiều (1) ----
function lamKemThung(id, s1) {
  const m = new Mo(id, {
    non: .005, sai: .0055, o: .036,
    mau: {
      xop: '#f4fbff', xopDam: '#cde6f2', bang: '#56bce2', do: '#e24438', dong: '#e0ad3c',
      lop: '#3d4652', vanh: '#d8e4ec', com: '#68c456', dau: '#ff7d96', vang: '#f5d25c',
      que: '#d9a45c', muc: '#2a7da8', suong: '#ccf2ff', trang: '#ffffff',
    },
  });
  const W = s1 ? .52 : .47, H = .42, D = s1 ? .46 : .43, CY = .74, topY = CY + H;
  const MY = CY - .02, MZ = D + .01;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .28, 0])
    .khop('dau', 'than', [0, CY, .12])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [W - .03, CY - .04, D * .55])
    .khop('tayP', 'than', [-(W - .03), CY - .04, D * .55])
    .khop('chanT', 'goc', [.34, .18, 0])
    .khop('chanP', 'goc', [-.34, .18, 0])
    .khop('nap', 'than', [0, topY, -.12])
    .khop('hoi', 'nap', [0, topY + .16, 0])
    .khop('ken', 'than', [W + .08, topY - .16, -.06]);

  // trục và 2 bánh xe đạp mini dưới đáy
  m.mieng('goc', 'lop', [que([-.38, .18, 0], [.38, .18, 0], .032)], { o: .022, non: .002 });
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const ch = 'chan' + S;
    m.mieng(ch, 'lop', [
      vong([sx * .34, .18, 0], .145, .044, { xoay: [0, 0, 90] }),
    ], { o: .026, non: .003, bong: .35 });
    m.mieng(ch, 'vanh', [
      tru([sx * .34, .18, 0], .105, .036, .01, { xoay: [0, 0, 90] }),
    ], { o: .024, non: .002, bong: .65 });
  }

  // thân thùng xốp trắng bọc 2 vòng băng dính xanh
  m.mieng('than', 'xop', [
    hop([0, CY, 0], [W, H, D], .085),
  ], { o: .038, non: .005, bong: .24 });
  m.mieng('than', 'bang', [
    hop([0, CY + H - .14, 0], [W + .024, s1 ? .068 : .052, D + .024], .02),
    hop([0, CY - H + .12, 0], [W + .024, .05, D + .024], .02),
  ], { o: .028, non: .002, bong: .55 });

  // nắp thùng bật nhẹ lên phía sau + làn hơi lạnh
  m.mieng('nap', 'xop', [
    hop([0, topY + (s1 ? .08 : .04), s1 ? -.06 : 0], [W + .04, .072, D + .04], .035, { xoay: [s1 ? -14 : -4, 0, 0] }),
  ], { o: .034, non: .004, bong: .24 });
  m.mieng('hoi', 'suong', [
    cau([-.34, topY + .16, .06], [.15, .11, .14]),
    cau([.34, topY + .16, .06], [.15, .11, .14]),
    cau([0, topY + .18, -.20], [.22, .12, .16]),
    cau([-.22, topY + .14, -.26], [.14, .10, .14]),
    cau([.22, topY + .14, -.26], [.14, .10, .14]),
  ], { o: .032, k: .06, non: .005, sang: .35, vet: 0 });

  // nhánh 1 hé 3 que kem cốm, dâu, đậu xanh nhô lên từ miệng thùng
  if (s1) {
    const kems = [
      [-.24, 'com', 14],
      [0, 'dau', 0],
      [.24, 'vang', -14],
    ];
    for (const [kx, mc, rz] of kems) {
      m.mieng('nap', mc, [
        hop([kx, topY + .34, .12], [.105, .17, .055], .042, { xoay: [0, 0, rz] }),
      ], { o: .024, non: .003, bong: .42 });
      m.mieng('nap', 'que', [
        hop([kx * .86, topY + .14, .12], [.026, .10, .016], .006, { xoay: [0, 0, rz] }),
      ], { o: .018, non: .002 });
    }
  }

  // kèn bóp treo bên hông: bóng cao su phía sau, loa đồng loe ra phía trước
  m.mieng('ken', 'dong', [que([W + .08, topY - .16, -.12], [W + .08, topY - .16, .12], .03, .036), tien([W + .08, topY - .16, .1], [[0, 0], [.036, 0], [.055 * (s1 ? 1.15 : 1), .1 * (s1 ? 1.15 : 1)], [.125 * (s1 ? 1.15 : 1), .2 * (s1 ? 1.15 : 1)], [.09 * (s1 ? 1.15 : 1), .2 * (s1 ? 1.15 : 1)], [0, .1 * (s1 ? 1.15 : 1)]], .01, { xoay: [90, 0, 0] }), day([[W + .08 - .1, topY - .16 - .02, -.02], [W + .08, topY - .16 - .01, -.02]], .03)], { o: .02, non: .002, bong: .82 });
  m.mieng('ken', 'do', [cau([W + .08, topY - .16, -.2], [.095, .095, .12])], { o: .022, non: .003, bong: .5 });
  // hai cánh tay ngắn đeo găng len: bóp kèn, mở nắp, cầm xẻng, rung chuông
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const X = sx * (W - .03), Y = CY - .04, Z = D * .55;
    m.mieng('tay' + S, 'bang', [day([[X - sx * .05, Y + .01, Z - .05], [X + sx * .1, Y - .05, Z + .08], [X + sx * .17, Y - .11, Z + .17]], [.085, .078, .072])], { o: .026, k: .03, non: .004, bong: .3 });
    m.mieng('tay' + S, 'do', [cau([X + sx * .2, Y - .14, Z + .23], [.108, .09, .112]), cau([X + sx * .12, Y - .07, Z + .27], [.048, .058, .048])], { o: .024, k: .03, non: .006, bong: .2 });
  }

  // mặt vẽ bút lông xanh + má ửng băng tuyết
  const ex = .18, er = .088;
  m.mieng('mat', 'muc', [
    cau([ex, MY, MZ], [er, er, .042]),
    cau([-ex, MY, MZ], [er, er, .042]),
  ], { o: .018, k: 0, non: 0, bong: .9, vet: 0 });
  m.mieng('mat', 'trang', [
    cau([ex - .028, MY + .028, MZ + .036], .024),
    cau([-ex - .028, MY + .028, MZ + .036], .024),
  ], { o: .012, k: 0, non: 0, sang: .5, vet: 0 });
  m.mieng('nham', 'xop', [
    cau([ex, MY, MZ + .008], [er + .012, er + .012, .052]),
    cau([-ex, MY, MZ + .008], [er + .012, er + .012, .052]),
  ], { o: .02, k: 0, non: .002 });
  m.mieng('nham', 'muc', [
    day([[ex - .06, MY, MZ + .055], [ex, MY - .022, MZ + .062], [ex + .06, MY, MZ + .055]], .016),
    day([[-ex - .06, MY, MZ + .055], [-ex, MY - .022, MZ + .062], [-ex + .06, MY, MZ + .055]], .016),
  ], { o: .014, k: 0, non: 0, vet: 0 });
  m.mieng('dau', 'muc', [
    day([[-.09, MY - .13, MZ + .01], [0, MY - .18, MZ + .02], [.09, MY - .13, MZ + .01]], .018),
  ], { o: .014, non: 0, vet: 0 });
  m.mieng('dau', 'suong', [
    cau([.31, MY - .10, MZ - .01], [.076, .052, .026]),
    cau([-.31, MY - .10, MZ - .01], [.076, .052, .026]),
  ], { o: .018, k: 0, non: .002, sang: .25 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'hoi' || a === 'hoi');
  m.diem = { cao: s1 ? 1.84 : 1.56, tam: [0, CY, 0], mieng: [0, MY - .14, D + .08], tay: [W + .36, CY + .05, .08], beo: s1 ? .74 : .66 };
  return xuat(m, THU);
}

// ---- nhánh 2: Xe Kem Ống Đá Muối ----
function lamXeKem() {
  const m = new Mo('kemdao2', {
    non: .005, sai: .0055, o: .036,
    mau: {
      ton: '#9ab8cc', tonDam: '#6a8aa0', bang: '#82e4ff', tuyet: '#f2fbff',
      do: '#e24438', dong: '#e0ad3c', lop: '#3b4554', vanh: '#d8ebf5',
      ong: '#d8ecf6', den: '#182432',
    },
  });
  const R = .49, CY = .78, topY = 1.24, MY = .84, MZ = R + .055;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .28, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [R * .84, CY - .1, R * .5])
    .khop('tayP', 'than', [-R * .84, CY - .1, R * .5])
    .khop('chanT', 'goc', [.42, .16, .12])
    .khop('chanP', 'goc', [-.42, .16, .12])
    .khop('nap', 'than', [0, topY, 0])
    .khop('hoi', 'nap', [0, topY + .28, 0])
    .khop('ken', 'than', [R + .1, topY - .2, -.06]);

  // khung 3 bánh thấp
  m.mieng('goc', 'lop', [
    hop([0, .20, 0], [.44, .045, .36], .02),
    vong([0, .16, -.36], .13, .042, { xoay: [0, 0, 90] }),
  ], { o: .028, non: .003 });
  m.mieng('goc', 'vanh', [tru([0, .16, -.36], .09, .036, .01, { xoay: [0, 0, 90] })], { o: .022, non: .002, bong: .65 });
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const ch = 'chan' + S;
    m.mieng(ch, 'lop', [vong([sx * .42, .16, .16], .135, .044, { xoay: [0, 0, 90] })], { o: .026, non: .003, bong: .35 });
    m.mieng(ch, 'vanh', [tru([sx * .42, .16, .16], .092, .036, .01, { xoay: [0, 0, 90] })], { o: .022, non: .002, bong: .65 });
  }

  // thân thùng trụ tròn bọc tôn thiếc lạnh + đai băng sáng
  m.mieng('than', 'ton', [
    tien([0, .24, 0], [[0, 0], [.44, .02], [.50, .48], [.51, .96], [.48, 1.00], [0, 1.00]], .035),
  ], { o: .038, non: .005, bong: .72 });
  m.mieng('than', 'bang', [
    vong([0, .64, 0], .52, .042, { det: 1.2 }),
    vong([0, 1.14, 0], .525, .038, { det: 1.1 }),
  ], { o: .026, non: .002, sang: .45, vet: 0 });

  // lớp đá muối tuyết phủ miệng thùng + 4 ống kem inox cắm dựng có nắp băng sáng
  m.mieng('nap', 'tuyet', [
    cau([0, topY + .02, 0], [.54, .14, .54]),
    cau([.34, topY - .02, .30], [.18, .12, .18]),
    cau([-.34, topY - .02, .30], [.18, .12, .18]),
    cau([.28, topY - .02, -.34], [.18, .12, .18]),
    cau([-.28, topY - .02, -.34], [.18, .12, .18]),
    cau([0, topY - .04, .44], [.20, .14, .14]),
  ], { o: .034, k: .06, non: .005, bong: .38 });
  const ongs = [[-.22, .12], [.22, .12], [-.14, -.16], [.14, -.16]];
  m.mieng('hoi', 'ong', ongs.map(([ox, oz]) => tru([ox, topY + .28, oz], .075, .20, .014)), { o: .024, k: 0, non: .002, bong: .85 });
  m.mieng('hoi', 'bang', ongs.map(([ox, oz]) => cau([ox, topY + .48, oz], [.082, .052, .082])), { o: .02, k: 0, non: 0, bong: .95, sang: .55, vet: 0 });

  // kèn bóp treo bên hông: bóng cao su phía sau, loa đồng loe ra phía trước
  m.mieng('ken', 'dong', [que([R + .1, topY - .2, -.12], [R + .1, topY - .2, .12], .03, .036), tien([R + .1, topY - .2, .1], [[0, 0], [.036, 0], [.055 * 1, .1 * 1], [.125 * 1, .2 * 1], [.09 * 1, .2 * 1], [0, .1 * 1]], .01, { xoay: [90, 0, 0] }), day([[R + .1 - .1, topY - .2 - .02, -.02], [R + .1, topY - .2 - .01, -.02]], .03)], { o: .02, non: .002, bong: .82 });
  m.mieng('ken', 'do', [cau([R + .1, topY - .2, -.2], [.095, .095, .12])], { o: .022, non: .003, bong: .5 });
  // hai cánh tay ngắn đeo găng len: bóp kèn, mở nắp, cầm xẻng, rung chuông
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const X = sx * R * .84, Y = CY - .1, Z = R * .5;
    m.mieng('tay' + S, 'tonDam', [day([[X - sx * .05, Y + .01, Z - .05], [X + sx * .1, Y - .05, Z + .08], [X + sx * .17, Y - .11, Z + .17]], [.085, .078, .072])], { o: .026, k: .03, non: .004, bong: .3 });
    m.mieng('tay' + S, 'do', [cau([X + sx * .2, Y - .14, Z + .23], [.108, .09, .112]), cau([X + sx * .12, Y - .07, Z + .27], [.048, .058, .048])], { o: .024, k: .03, non: .006, bong: .2 });
  }

  // mắt băng sắc + mí kim loại + miệng nhếch lạnh lùng
  const ex = .19, er = .095;
  m.mieng('mat', 'bang', [
    cau([ex, MY, MZ - .03], [er, er, .052]),
    cau([-ex, MY, MZ - .03], [er, er, .052]),
  ], { o: .018, k: 0, non: 0, bong: .95, sang: .7, vet: 0 });
  m.mieng('mat', 'den', [
    cau([ex - .015, MY, MZ + .018], [.045, .052, .02]),
    cau([-ex + .015, MY, MZ + .018], [.045, .052, .02]),
  ], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('dau', 'ton', [
    hop([ex, MY + er * .64, MZ + .01], [er * 1.15, .046, .05], .014, { xoay: [0, 0, 18] }),
    hop([-ex, MY + er * .64, MZ + .01], [er * 1.15, .046, .05], .014, { xoay: [0, 0, -18] }),
  ], { o: .018, k: 0, non: .002, bong: .75 });
  m.mieng('dau', 'den', [
    day([[-.09, MY - .15, MZ - .01], [0, MY - .185, MZ + .01], [.09, MY - .15, MZ - .01]], .018),
  ], { o: .014, non: 0, vet: 0 });
  m.mieng('nham', 'ton', [
    cau([ex, MY, MZ - .02], [er + .014, er + .014, .065]),
    cau([-ex, MY, MZ - .02], [er + .014, er + .014, .065]),
  ], { o: .02, k: 0, non: .002, bong: .72 });
  m.mieng('nham', 'bang', [
    day([[ex - .06, MY, MZ + .046], [ex + .06, MY, MZ + .046]], .015),
    day([[-ex - .06, MY, MZ + .046], [-ex + .06, MY, MZ + .046]], .015),
  ], { o: .014, k: 0, non: 0, sang: .55, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'hoi' || a === 'hoi');
  m.diem = { cao: 1.88, tam: [0, CY, 0], mieng: [0, MY - .16, R + .10], tay: [R + .34, CY + .05, .06], beo: .72 };
  return xuat(m, THU);
}

if (lam('kemdao')) await lamKemThung('kemdao', 0);
if (lam('kemdao1')) await lamKemThung('kemdao1', 1);
if (lam('kemdao2')) await lamXeKem();
