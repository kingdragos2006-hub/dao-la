// ===== Siêu Thuốc (0), Siêu Sắc Thuốc Bắc (1), Siêu Bã Đắng (2) =====
// Ấm siêu đất nung nấu thuốc dân gian có vòi rót, tay cầm ngang, lá thuốc và làn hơi thảo mộc;
// nhánh 1 đặt trên bếp than hồng buộc gói thang thuốc đỏ; nhánh 2 siêu sẫm ám khói nắp kênh phun khói độc tím-xanh.
// Chạy: node models/sieuthuoc.mjs [sieuthuoc sieuthuoc1 sieuthuoc2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, la, khoet } from '../tools/nan.mjs';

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

// ---- dáng gốc (0) và nhánh 1 Siêu Sắc Thuốc Bắc (1) ----
function lamSieu(id, s1) {
  const m = new Mo(id, {
    non: .006, sai: .0055, o: .036,
    mau: {
      dat: '#b5633c', datDam: '#823f24', la: '#5aa846', laDam: '#39752e',
      hoi: s1 ? '#f7d88a' : '#a65ec8', hoiSang: '#d8f2d0',
      bep: '#7a523c', bepDam: '#523426', than: '#3b1818', lua: '#f5922b', luaSang: '#ffe27a',
      lat: '#ecd094', do: '#d63e2e', vang: '#ffe49c', den: '#2a1814', ma: '#e37062',
    },
  });
  const baseY = s1 ? .46 : .06, sc = s1 ? 1.02 : 1.0;
  const CY = baseY + .48 * sc, R = .56 * sc, topY = baseY + .92 * sc;
  const MY = CY + .02, MZ = R + .065;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, baseY + .18, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [R * .74, CY - .1, R * .62])
    .khop('tayP', 'than', [-R * .74, CY - .1, R * .62])
    .khop('chanT', 'goc', [.26, .10, .06])
    .khop('chanP', 'goc', [-.26, .10, .06])
    .khop('nap', 'than', [0, topY, 0])
    .khop('hoi', 'nap', [0, topY + .18, 0])
    .khop('quai', 'than', [-(R - .04), CY + .04, 0])
    .khop('voi', 'than', [R - .04, CY + .04, 0]);

  // chân đế nhỏ hoặc bếp than hồng bên dưới (nhánh 1)
  if (s1) {
    m.mieng('goc', 'bep', [
      tien([0, 0, 0], [[0, .01], [.46, .02], [.50, .44], [.44, .48], [0, .46]], .03),
      khoet(hop([0, .18, .44], [.20, .16, .22], .05)),
    ], { o: .038, non: .007, bong: .24 });
    m.mieng('goc', 'than', [
      cau([0, .14, .28], [.19, .14, .18]),
    ], { o: .03, non: .004 });
    m.mieng('goc', 'lua', [
      cau([0, .16, .37], [.15, .11, .09]),
      cau([-.07, .22, .38], [.07, .09, .06]),
      cau([.07, .21, .38], [.07, .08, .06]),
    ], { o: .024, k: .03, non: .003, sang: .85, vet: 0 });
    m.mieng('goc', 'luaSang', [
      cau([0, .18, .42], [.08, .07, .05]),
    ], { o: .02, non: 0, sang: 1, vet: 0 });
    for (const [S, sx] of [['T', 1], ['P', -1]]) {
      m.mieng('chan' + S, 'bepDam', [cau([sx * .34, .06, .18], [.11, .06, .13])], { o: .028, non: .004 });
    }
  } else {
    for (const [S, sx] of [['T', 1], ['P', -1]]) {
      m.mieng('chan' + S, 'datDam', [cau([sx * .26, .09, .14], [.14, .09, .18])], { o: .03, non: .005 });
    }
  }

  // thân ấm siêu đất nung bầu tròn
  m.mieng('than', 'dat', [
    tien([0, baseY, 0], [
      [0, .02], [.40 * sc, .04], [.55 * sc, .24 * sc], [.57 * sc, .50 * sc],
      [.46 * sc, .78 * sc], [.34 * sc, .90 * sc], [0, .92 * sc],
    ], .04),
  ], { o: .038, non: .006, bong: .42 });

  // nhánh 1 buộc dây lạt + gói thang thuốc giấy đỏ bên sườn
  if (s1) {
    m.mieng('than', 'lat', [
      vong([0, baseY + .76 * sc, 0], .475 * sc, .044, { det: 1.2 }),
    ], { o: .026, non: .004, bong: .3 });
    m.mieng('than', 'do', [
      hop([.34, baseY + .60, .44], [.12, .16, .045], .02, { xoay: [0, 32, -6] }),
    ], { o: .024, non: .003, bong: .32 });
    m.mieng('than', 'vang', [
      hop([.36, baseY + .64, .475], [.075, .022, .016], .006, { xoay: [0, 32, -6] }),
      hop([.35, baseY + .56, .475], [.075, .022, .016], .006, { xoay: [0, 32, -6] }),
    ], { o: .018, non: 0, vet: 0 });
  }

  // tay cầm quai ngang (-X = quai) & vòi rót vểnh (+X = voi)
  m.mieng('quai', 'datDam', [
    day([[-(R - .04), CY + .16, 0], [-(R + .24), CY + .20, 0], [-(R + .26), CY - .02, 0], [-(R - .04), CY - .12, 0]], [.068, .062, .062, .068]),
  ], { o: .028, non: .004, bong: .38 });
  m.mieng('voi', 'dat', [
    day([[R - .08, CY - .06, .04], [R + .18, CY + .12, .06], [R + .28, CY + .34, .06]], [.12, .092, .072]),
  ], { o: .028, k: .03, non: .004, bong: .42 });
  m.mieng('voi', 'datDam', [
    vong([R + .29, CY + .35, .06], .062, .022, { xoay: [0, 0, 28] }),
  ], { o: .02, non: .002 });

  // hai cánh tay đất ngắn mọc ở hông trước, bàn tay găng có ngón cái: để bưng bát, cầm quạt, lăn bánh tán
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const X = sx * R * .74, Y = CY - .1, Z = R * .62;
    m.mieng('tay' + S, 'dat', [day([[X - sx * .06, Y + .01, Z - .08], [X + sx * .1, Y - .05, Z + .08], [X + sx * .18, Y - .12, Z + .2]], [.085, .075, .07])], { o: .026, k: .03, non: .004, bong: .42 });
    m.mieng('tay' + S, 'datDam', [cau([X + sx * .2, Y - .14, Z + .25], [.105, .085, .11]), cau([X + sx * .12, Y - .08, Z + .29], [.045, .055, .045])], { o: .024, k: .03, non: .003, bong: .38 });
  }

  // cụm lá thuốc xanh ló ra dưới nắp
  m.mieng('nap', 'la', [
    la([-.24, topY - .02, .06], [-.56, topY + .18, .14], .16, .026, { phap: [.2, .8, .5], cong: .05 }),
    la([.22, topY - .02, -.08], [.50, topY + .16, -.16], .14, .024, { phap: [-.2, .8, -.4], cong: .05 }),
  ], { o: .028, k: 0, non: .004, bong: .4 });
  m.mieng('nap', 'laDam', [
    la([.24, topY - .02, .08], [.56, topY + .18, .14], .15, .025, { phap: [-.2, .8, .5], cong: .05 }),
  ], { o: .028, k: 0, non: .004, bong: .4 });

  // nắp đất nhỏ có núm tròn
  m.mieng('nap', 'datDam', [
    tien([0, topY - .04, 0], [[0, 0], [.36 * sc, 0], [.32 * sc, .10], [.14 * sc, .16], [0, .17]], .025),
  ], { o: .03, non: .004, bong: .38 });
  m.mieng('nap', 'dat', [
    cau([0, topY + .17, 0], [.105, .08, .105]),
  ], { o: .024, non: .003, bong: .45 });

  // hai làn hơi thảo mộc bay lượn trên nắp
  m.mieng('hoi', 'hoi', [
    day([[-.08, topY + .24, 0], [-.18, topY + .42, .04], [-.06, topY + .58, -.02], [-.14, topY + .74, .02]], [.055, .068, .052, .024]),
    day([[.10, topY + .24, -.02], [.20, topY + .40, -.04], [.08, topY + .56, .04], [.14, topY + .70, 0]], [.048, .06, .046, .022]),
  ], { o: .024, non: .004, sang: .45, vet: 0 });
  m.mieng('hoi', 'hoiSang', [
    cau([-.13, topY + .46, .06], .042),
    cau([.14, topY + .44, .04], .038),
  ], { o: .018, non: 0, sang: .65, vet: 0 });

  // mắt lim dim hiền lành + má hồng + miệng cười trên bụng ấm (nổi rõ trên mặt cong)
  m.mieng('mat', 'den', [
    day([[.08, MY + .02, MZ - .04], [.17, MY - .045, MZ - .02], [.26, MY + .02, MZ - .08]], .025),
    day([[-.26, MY + .02, MZ - .08], [-.17, MY - .045, MZ - .02], [-.08, MY + .02, MZ - .04]], .025),
  ], { o: .016, k: 0, non: 0, vet: 0 });
  m.mieng('nham', 'den', [
    day([[.08, MY - .02, MZ - .03], [.25, MY - .02, MZ - .07]], .022),
    day([[-.25, MY - .02, MZ - .07], [-.08, MY - .02, MZ - .03]], .022),
  ], { o: .015, k: 0, non: 0, vet: 0 });
  m.mieng('dau', 'den', [
    day([[-.10, MY - .13, MZ - .05], [0, MY - .19, MZ - .02], [.10, MY - .13, MZ - .05]], .022),
  ], { o: .015, non: 0, vet: 0 });
  m.mieng('dau', 'ma', [
    cau([.29, MY - .09, MZ - .11], [.082, .056, .038], { xoay: [0, 32, 0] }),
    cau([-.29, MY - .09, MZ - .11], [.082, .056, .038], { xoay: [0, -32, 0] }),
  ], { o: .018, k: 0, non: .002 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'hoi' || a === 'hoi');
  m.diem = { cao: s1 ? 2.02 : 1.72, tam: [0, CY, 0], mieng: [R + .28, CY + .36, .08], tay: [-(R + .28), CY + .06, .04], beo: s1 ? .74 : .68 };
  return xuat(m, THU);
}

// ---- nhánh 2: Siêu Bã Đắng ----
function lamSieuDang() {
  const m = new Mo('sieuthuoc2', {
    non: .006, sai: .0055, o: .036,
    mau: {
      dat: '#4b3644', datDam: '#2c1e2a', tim: '#a654d8', doc: '#58c26e',
      timSang: '#e6c2ff', den: '#18101c',
    },
  });
  const CY = .56, R = .62, topY = 1.02, MY = CY + .05, MZ = R + .065;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .20, 0])
    .khop('dau', 'than', [0, CY, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [R * .74, CY - .12, R * .62])
    .khop('tayP', 'than', [-R * .74, CY - .12, R * .62])
    .khop('chanT', 'goc', [.30, .10, .06])
    .khop('chanP', 'goc', [-.30, .10, .06])
    .khop('nap', 'than', [.06, topY, 0])
    .khop('hoi', 'than', [0, topY + .24, -.04])
    .khop('quai', 'than', [-(R - .04), CY + .02, 0])
    .khop('voi', 'than', [R - .04, CY + .02, 0]);

  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'datDam', [cau([sx * .30, .09, .14], [.16, .09, .19])], { o: .032, non: .005 });
  }

  // thân siêu sẫm màu ám khói thấp và bè + vòng thuốc tím phát sáng quanh bụng dưới
  m.mieng('than', 'dat', [
    tien([0, .06, 0], [
      [0, .02], [.44, .04], [.62, .26], [.63, .52], [.48, .80], [.36, .92], [0, .94],
    ], .04),
  ], { o: .038, non: .006, bong: .5 });
  m.mieng('than', 'tim', [
    vong([0, .34, 0], .655, .048, { det: 1.2 }),
  ], { o: .028, non: .004, sang: .45, vet: 0 });

  // quai ngang (+X) & vòi dài rỉ giọt độc xanh (-X)
  m.mieng('quai', 'datDam', [
    day([[-(R - .04), CY + .16, 0], [-(R + .26), CY + .20, 0], [-(R + .26), CY - .06, 0], [-(R - .04), CY - .14, 0]], [.07, .064, .064, .07]),
  ], { o: .028, non: .004, bong: .42 });
  m.mieng('voi', 'dat', [
    day([[R - .08, CY - .06, .04], [R + .20, CY + .12, .08], [R + .34, CY + .38, .10]], [.125, .095, .075]),
  ], { o: .028, k: .03, non: .004, bong: .5 });
  m.mieng('voi', 'doc', [
    cau([R + .35, CY + .24, .12], [.055, .082, .055]),
  ], { o: .02, non: 0, bong: .9, sang: .65, vet: 0 });

  // hai cánh tay đất ngắn mọc ở hông trước, bàn tay găng có ngón cái: để bưng bát, cầm quạt, lăn bánh tán
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const X = sx * R * .74, Y = CY - .12, Z = R * .62;
    m.mieng('tay' + S, 'dat', [day([[X - sx * .06, Y + .01, Z - .08], [X + sx * .1, Y - .05, Z + .08], [X + sx * .18, Y - .12, Z + .2]], [.085, .075, .07])], { o: .026, k: .03, non: .004, bong: .42 });
    m.mieng('tay' + S, 'datDam', [cau([X + sx * .2, Y - .14, Z + .25], [.105, .085, .11]), cau([X + sx * .12, Y - .08, Z + .29], [.045, .055, .045])], { o: .024, k: .03, non: .003, bong: .38 });
  }

  // nắp đất kênh nghiêng + núm tím sáng
  m.mieng('nap', 'datDam', [
    tien([.08, topY + .02, 0], [[0, 0], [.38, 0], [.34, .10], [.14, .17], [0, .18]], .025, { xoay: [0, 0, -18] }),
  ], { o: .03, non: .004, bong: .48 });
  m.mieng('nap', 'tim', [
    cau([.15, topY + .22, 0], [.10, .075, .10]),
  ], { o: .024, non: .003, sang: .45 });

  // làn khói độc tím-xanh cuồn cuộn bay lên từ miệng nắp kênh
  m.mieng('hoi', 'tim', [
    cau([-.14, topY + .26, -.02], [.22, .18, .18]),
    cau([.04, topY + .44, -.04], [.25, .20, .20]),
    cau([-.28, topY + .42, .02], [.18, .16, .16]),
    cau([.28, topY + .38, -.02], [.19, .16, .16]),
    cau([-.06, topY + .64, -.04], [.19, .16, .16]),
  ], { o: .034, k: .07, non: .005, sang: .45, vet: 0 });
  m.mieng('hoi', 'doc', [
    cau([-.18, topY + .48, .12], .075),
    cau([.22, topY + .46, .10], .068),
    cau([-.02, topY + .68, .10], .062),
  ], { o: .022, non: 0, sang: .75, vet: 0 });
  m.mieng('hoi', 'timSang', [
    cau([.04, topY + .46, .14], .055),
    cau([-.26, topY + .34, .14], .048),
  ], { o: .02, non: 0, sang: .65, vet: 0 });

  // đôi mắt xanh độc sắc sảo có mí gắt + miệng nhếch tím nhạt
  const ex = .21, er = .098;
  m.mieng('mat', 'doc', [
    cau([ex, MY, MZ - .05], [er, er, .055]),
    cau([-ex, MY, MZ - .05], [er, er, .055]),
  ], { o: .018, k: 0, non: 0, bong: .95, sang: .7, vet: 0 });
  m.mieng('mat', 'den', [
    cau([ex - .015, MY, MZ], [.046, .055, .02]),
    cau([-ex + .015, MY, MZ], [.046, .055, .02]),
  ], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('dau', 'dat', [
    hop([ex, MY + er * .64, MZ - .01], [er * 1.15, .048, .055], .015, { xoay: [0, 0, 18] }),
    hop([-ex, MY + er * .64, MZ - .01], [er * 1.15, .048, .055], .015, { xoay: [0, 0, -18] }),
  ], { o: .018, k: 0, non: .002, bong: .5 });
  m.mieng('dau', 'timSang', [
    day([[-.11, MY - .17, MZ - .06], [0, MY - .13, MZ - .03], [.11, MY - .17, MZ - .06]], .018),
  ], { o: .014, non: 0, sang: .5, vet: 0 });
  m.mieng('nham', 'dat', [
    cau([ex, MY, MZ - .04], [er + .014, er + .014, .068]),
    cau([-ex, MY, MZ - .04], [er + .014, er + .014, .068]),
  ], { o: .02, k: 0, non: .002 });
  m.mieng('nham', 'doc', [
    day([[ex - .06, MY, MZ + .03], [ex + .06, MY, MZ + .03]], .016),
    day([[-ex - .06, MY, MZ + .03], [-ex + .06, MY, MZ + .03]], .016),
  ], { o: .014, k: 0, non: 0, sang: .6, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'hoi' || a === 'hoi');
  m.diem = { cao: 1.88, tam: [0, CY, 0], mieng: [R + .34, CY + .38, .12], tay: [-(R + .28), CY + .06, .04], beo: .76 };
  return xuat(m, THU);
}

if (lam('sieuthuoc')) await lamSieu('sieuthuoc', 0);
if (lam('sieuthuoc1')) await lamSieu('sieuthuoc1', 1);
if (lam('sieuthuoc2')) await lamSieuDang();
