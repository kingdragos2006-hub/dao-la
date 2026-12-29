// ===== Phỗng Đất (0), Phỗng Đất Làng Hồ (1), Phỗng Sành Đứng Thế (2) =====
// Tượng phỗng đất nặn tay: dáng lật đật nặng đáy bụng tròn, yếm vôi trắng, áo choàng đỏ vẽ xoắn (nhánh 1), dáng sành xuống tấn quyền pháp (nhánh 2).
// Chạy: node models/phongdat.mjs [phongdat phongdat1 phongdat2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, khoet } from '../tools/nan.mjs';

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

// ---- dáng gốc (0) và nhánh 1 Phỗng Đất Làng Hồ (1) ----
function lamPhong(id, s1) {
  const m = new Mo(id, {
    non: .006, sai: .0055, o: .036,
    mau: {
      dat: '#c78554', datDam: '#995b34', voi: '#f5efe0', do: '#cb3e2e', doDam: '#8f231b',
      vang: '#f0be46', toc: '#3b2426', ma: '#e36f64', den: '#2a1820',
    },
  });
  const sc = s1 ? 1.12 : 1.0, DY = s1 ? 1.24 : 1.12, DR = s1 ? .43 : .39;
  const MY = DY + .01, MZ = DR + .01;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .26, 0])
    .khop('dau', 'than', [0, DY - DR * .8, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [.38 * sc, .74 * sc, .08])
    .khop('tayP', 'than', [-.38 * sc, .74 * sc, .08])
    .khop('chanT', 'goc', [.22 * sc, .14, .06])
    .khop('chanP', 'goc', [-.22 * sc, .14, .06]);

  // đế chân nhỏ gọn ẩn dưới bụng lật đật
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'datDam', [
      cau([sx * .22 * sc, .10, .14], [.14 * sc, .10, .18 * sc]),
    ], { o: .032, non: .005 });
  }

  // thân quả lê nặng đáy ngồi bệt kiểu lật đật + yếm vôi trắng + đai đỏ
  m.mieng('than', 'dat', [
    tien([0, 0, 0], [
      [0, .02], [.44 * sc, .04], [.55 * sc, .24 * sc], [.51 * sc, .52 * sc],
      [.34 * sc, .82 * sc], [.24 * sc, .92 * sc], [0, .94 * sc],
    ], .04),
  ], { o: .038, non: .007, bong: .28 });
  // yếm bụng vôi trắng lồi nhẹ mặt trước (nhô rõ khỏi bụng đất nung)
  m.mieng('than', 'voi', [
    cau([0, .48 * sc, .29 * sc], [.34 * sc, .27 * sc, .29 * sc]),
  ], { o: .032, non: .004, bong: .24 });
  // đai bụng đỏ ôm quanh eo (rộng hơn thân .54*sc để ôm mượt cả trước và sau)
  m.mieng('than', 'do', [
    vong([0, .37 * sc, 0], .545 * sc, .068 * sc, { det: 1.35 }),
  ], { o: .03, non: .004, bong: .38 });
  if (s1) {
    // áo choàng đỏ rộng hai bên và phủ cả sau lưng + 2 xoắn vàng nổi rõ trên tà áo
    m.mieng('than', 'do', [
      tien([0, 0, -.08], [
        [.46, .08], [.74, .20], [.70, .54], [.44, .88], [.34, .92], [.58, .54], [.62, .22], [.40, .12],
      ], .028),
      khoet(hop([0, .48, .36], [.44, .56, .34], .04)),
    ], { o: .038, k: .03, non: .006, bong: .34 });
    m.mieng('than', 'vang', [
      xoan([.70, .36, .16], .11, 1.35, .028, { xoay: [0, 72, 0] }),
      xoan([-.70, .36, .16], .11, 1.35, .028, { xoay: [0, -72, 0], nguoc: 1 }),
      xoan([0, .44, -.81], .15, 1.45, .028, { xoay: [0, 180, 0] }),
    ], { o: .022, k: 0, non: .002, bong: .68 });
  }

  // hai tay: dáng 0 chắp tròn trước ngực, nhánh 1 dang rộng ôm che
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const t = 'tay' + S;
    if (s1) {
      m.mieng(t, 'dat', [
        day([[sx * .36, .80, .06], [sx * .62, .74, .18], [sx * .74, .58, .28]], [.11, .095, .09]),
        cau([sx * .76, .55, .30], .125),
      ], { o: .03, k: .04, non: .005 });
    } else {
      m.mieng(t, 'dat', [
        day([[sx * .38, .72, .06], [sx * .46, .54, .28], [sx * .14, .48, .48]], [.095, .085, .082]),
        cau([sx * .10, .48, .50], .098),
      ], { o: .028, k: .04, non: .005 });
    }
  }

  // đầu tròn đất sét sơn vôi trắng + tai dài hiền hậu + chỏm tóc đen + khăn vấn đỏ (nhánh 1)
  m.mieng('dau', 'voi', [
    cau([0, DY, 0], [DR, DR * .96, DR * .94]),
  ], { o: .036, non: .005, bong: .26 });
  m.mieng('dau', 'dat', [
    cau([DR + .04, DY - .04, 0], [.095, .165, .075]),
    cau([-(DR + .04), DY - .04, 0], [.095, .165, .075]),
  ], { o: .028, k: .02, non: .004 });
  if (s1) {
    m.mieng('dau', 'do', [
      vong([0, DY + DR * .52, -.02], DR * .82, .088, { xoay: [-12, 0, 0] }),
    ], { o: .028, non: .004, bong: .4 });
  }
  m.mieng('dau', 'toc', [
    tru([0, DY + DR + .04, -.02], .10, .08, .03, { r2: .075 }),
    cau([0, DY + DR + .14, -.02], [.105, .085, .105]),
  ], { o: .024, k: .03, non: .004, bong: .38 });

  // chấm son trán + mắt híp cười hiền (mở là cong vòm cười, nhắm là nét ngang) + má hồng + miệng cười
  m.mieng('dau', 'do', [cau([0, DY + .16, DR * .91], [.042, .042, .025])], { o: .016, non: 0, vet: 0 });
  m.mieng('mat', 'den', [
    day([[.08, MY - .01, MZ - .04], [.16, MY + .055, MZ - .02], [.24, MY - .01, MZ - .08]], .022),
    day([[-.24, MY - .01, MZ - .08], [-.16, MY + .055, MZ - .02], [-.08, MY - .01, MZ - .04]], .022),
  ], { o: .015, k: 0, non: 0, vet: 0 });
  m.mieng('nham', 'den', [
    day([[.08, MY, MZ - .03], [.16, MY - .015, MZ - .02], [.24, MY, MZ - .07]], .02),
    day([[-.24, MY, MZ - .07], [-.16, MY - .015, MZ - .02], [-.08, MY, MZ - .03]], .02),
  ], { o: .015, k: 0, non: 0, vet: 0 });
  m.mieng('dau', 'den', [
    day([[-.11, DY - .13, MZ - .06], [0, DY - .185, MZ - .03], [.11, DY - .13, MZ - .06]], .018),
  ], { o: .015, non: 0, vet: 0 });
  m.mieng('dau', 'ma', [
    cau([.25, DY - .09, MZ - .10], [.075, .052, .03], { xoay: [0, 32, 0] }),
    cau([-.25, DY - .09, MZ - .10], [.075, .052, .03], { xoay: [0, -32, 0] }),
  ], { o: .018, k: 0, non: .002 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat'));
  m.diem = { cao: s1 ? 1.88 : 1.72, tam: [0, .64 * sc, 0], mieng: [0, DY - .15, DR + .04], tay: [s1 ? .78 : .22, .56 * sc, s1 ? .32 : .52], beo: s1 ? .74 : .60 };
  return xuat(m, THU);
}

// ---- nhánh 2: Phỗng Sành Đứng Thế ----
function lamPhongSanh() {
  const m = new Mo('phongdat2', {
    non: .005, sai: .0055, o: .036,
    mau: {
      sanh: '#7a452d', sanhDam: '#4f291a', vang: '#e8aa46', do: '#cb3e2e',
      trang: '#f2dec0', den: '#221418',
    },
  });
  const DY = 1.32, DR = .37, MY = DY - .02, MZ = DR + .01;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .42, 0])
    .khop('dau', 'than', [0, 1.02, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [.44, .88, .04])
    .khop('tayP', 'than', [-.44, .88, .04])
    .khop('chanT', 'goc', [.26, .42, 0])
    .khop('chanP', 'goc', [-.26, .42, 0])
    .khop('khan', 'dau', [-.34, DY + .14, -.04]);

  // hai chân xuống tấn trung bình vững chãi
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('chan' + S, 'sanhDam', [
      que([sx * .24, .46, 0], [sx * .38, .22, .06], .15, .135),
      que([sx * .38, .22, .06], [sx * .36, .08, .08], .135, .13),
      cau([sx * .36, .08, .12], [.14, .08, .20]),
    ], { o: .034, k: .05, non: .005, bong: .58 });
  }

  // thân sành bóng nung đanh + đai đỏ + đốm men vàng
  m.mieng('than', 'sanh', [
    tien([0, .40, 0], [
      [0, 0], [.40, .04], [.50, .24], [.47, .52], [.34, .66], [0, .68],
    ], .04),
  ], { o: .036, non: .005, bong: .68 });
  m.mieng('than', 'do', [
    vong([0, .54, 0], .46, .072, { det: 1.3 }),
    hop([0, .42, .46], [.11, .16, .04], .02),
  ], { o: .028, non: .004, bong: .38 });
  m.mieng('than', 'vang', [
    cau([.30, .82, .39], .048), cau([-.28, .72, .42], .044),
    cau([.22, .64, -.45], .046), cau([-.26, .86, -.38], .044),
  ], { o: .02, k: 0, non: .002, bong: .85 });

  // hai cánh tay & nắm đấm sành to khoanh thế võ
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'sanh', [
      day([[sx * .42, .88, .04], [sx * .66, .82, .16], [sx * .54, .66, .34]], [.115, .105, .105]),
      cau([sx * .50, .64, .38], [.175, .16, .165]),
    ], { o: .032, k: .05, non: .005, bong: .68 });
    m.mieng('tay' + S, 'do', [
      vong([sx * .58, .72, .26], .11, .035, { xoay: [30, sx * 40, 0] }),
    ], { o: .022, non: .003 });
  }

  // đầu sành bóng + băng trán đỏ + dải đuôi băng bay sau đầu
  m.mieng('dau', 'sanh', [
    cau([0, DY, 0], [DR, DR * .96, DR * .94]),
    cau([DR + .02, DY - .03, 0], [.07, .12, .06]),
    cau([-(DR + .02), DY - .03, 0], [.07, .12, .06]),
  ], { o: .034, k: .03, non: .004, bong: .72 });
  m.mieng('dau', 'do', [
    vong([0, DY + .13, 0], DR * .94, .062, { det: 1.25 }),
  ], { o: .026, non: .004, bong: .38 });
  m.mieng('khan', 'do', [
    day([[-.35, DY + .13, -.06], [-.56, DY + .18, -.16], [-.74, DY + .08, -.26]], [.055, .05, .035]),
    day([[-.34, DY + .10, -.12], [-.52, DY + .02, -.24], [-.66, DY - .10, -.32]], [.048, .042, .03]),
  ], { o: .024, non: .004, bong: .38 });

  // đôi mắt sắc có mí + miệng nghiêm nghị
  const ex = .15, er = .088;
  m.mieng('mat', 'trang', [cau([ex, MY, MZ - .03], [er, er, .05]), cau([-ex, MY, MZ - .03], [er, er, .05])], { o: .018, k: 0, non: 0, bong: .9, vet: 0 });
  m.mieng('mat', 'den', [cau([ex - .01, MY, MZ + .015], [.048, .052, .02]), cau([-ex + .01, MY, MZ + .015], [.048, .052, .02])], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('dau', 'sanh', [
    hop([ex, MY + er * .62, MZ], [er * 1.15, .045, .05], .015, { xoay: [0, 0, 18] }),
    hop([-ex, MY + er * .62, MZ], [er * 1.15, .045, .05], .015, { xoay: [0, 0, -18] }),
  ], { o: .018, k: 0, non: .002, bong: .7 });
  m.mieng('dau', 'den', [day([[-.10, DY - .16, MZ - .06], [0, DY - .13, MZ - .04], [.10, DY - .16, MZ - .06]], .017)], { o: .014, non: 0, vet: 0 });
  m.mieng('nham', 'sanh', [cau([ex, MY, MZ - .02], [er + .012, er + .012, .062]), cau([-ex, MY, MZ - .02], [er + .012, er + .012, .062])], { o: .02, k: 0, non: .002, bong: .7 });
  m.mieng('nham', 'den', [day([[ex - .06, MY, MZ + .042], [ex + .06, MY, MZ + .042]], .015), day([[-ex - .06, MY, MZ + .042], [-ex + .06, MY, MZ + .042]], .015)], { o: .014, k: 0, non: 0, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'khan');
  m.diem = { cao: 1.78, tam: [0, .74, 0], mieng: [0, DY - .14, DR + .04], tay: [.56, .66, .48], beo: .64 };
  return xuat(m, THU);
}

if (lam('phongdat')) await lamPhong('phongdat', 0);
if (lam('phongdat1')) await lamPhong('phongdat1', 1);
if (lam('phongdat2')) await lamPhongSanh();
