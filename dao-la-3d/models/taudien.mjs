// ===== Tàu Leng Keng (0), Tàu Sắt Bờ Hồ (1), Tàu Đêm Sáng Đèn (2) =====
// Toa tàu điện phố cổ đất nặn 3D: đủ mặt trước, sườn, nóc, đuôi tàu, ray, bánh sắt, chuông đồng và cần tiếp điện.
// Chạy: node models/taudien.mjs [taudien taudien1 taudien2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, khoet, guong, tuy } from '../tools/nan.mjs';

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

// ---- dáng gốc (0) và nhánh 1 Tàu Sắt Bờ Hồ (1) ----
function lamTauCo(id, s1) {
  const m = new Mo(id, {
    non: .005, sai: .0055, o: .036,
    mau: {
      do: '#b83c2e', doDam: '#86241b', kem: '#f2e5c6', kemDam: '#d4c196',
      dong: '#d9a43c', dongDam: '#966518', thep: '#495466', ray: '#687382',
      kinh: '#8fd0ea', trang: '#fffdf4', den: '#2a1820', pha: '#fff3b8',
      dien: '#44c2ff', ma: '#ec7c6e', bien: '#2a3d4c', vang: '#ffe78a',
    },
  });
  const W = s1 ? .58 : .50, H = s1 ? .50 : .44, D = s1 ? .56 : .48;
  const CY = s1 ? .74 : .68, MY = CY - .08, MZ = D + .03;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .28, 0])
    .khop('dau', 'than', [0, CY + .02, .12])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [W + .02, CY - .04, .06])
    .khop('tayP', 'than', [-(W + .02), CY - .04, .06])
    .khop('chanT', 'goc', [.32, .18, 0])
    .khop('chanP', 'goc', [-.32, .18, 0])
    .khop('chuong', 'than', [0, .30, D + .02])
    .khop('can', 'than', [0, CY + H + (s1 ? .22 : .10), -.02])
    .khop('tia', 'can', [0, CY + H + (s1 ? .58 : .42), -.02]);

  // hai thanh ray ngắn và 4 bánh sắt (2 trái vào chanT, 2 phải vào chanP)
  const bx = s1 ? .36 : .31, bz = s1 ? .27 : .22, br = s1 ? .13 : .11;
  m.mieng('goc', 'ray', [
    hop([bx, .035, 0], [.04, .03, D + .14], .012),
    hop([-bx, .035, 0], [.04, .03, D + .14], .012),
    hop([0, .028, bz], [bx + .10, .024, .04], .01),
    hop([0, .028, -bz], [bx + .10, .024, .04], .01),
  ], { o: .03, non: .003, bong: .55 });
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const ch = 'chan' + S;
    m.mieng(ch, 'thep', [
      tru([sx * bx, br + .04, bz], br, .055, .016, { xoay: [0, 0, 90] }),
      tru([sx * bx, br + .04, -bz], br, .055, .016, { xoay: [0, 0, 90] }),
    ], { o: .028, non: .003, bong: .6 });
    m.mieng(ch, 'dong', [
      cau([sx * (bx + .045), br + .04, bz], .048),
      cau([sx * (bx + .045), br + .04, -bz], .048),
    ], { o: .022, non: .002, bong: .75 });
  }

  // thân toa bo tròn 2 tầng màu (dưới đỏ gạch, trên kem) + nẹp đồng vòng quanh
  const yChia = CY + .05;
  m.mieng('than', 'do', [
    hop([0, CY - .16, 0], [W, H * .56, D], .11),
    hop([0, CY - H + .06, 0], [W * .94, .07, D * .96], .04, { k: .03 }),
  ], { o: .038, k: .04, non: .005, bong: .42 });
  m.mieng('than', 'kem', [
    hop([0, yChia + H * .36, 0], [W * .98, H * .44, D * .98], .10),
    // mái cong bầu
    cau([0, CY + H - .02, 0], [W * .94, s1 ? .19 : .15, D * .96]),
  ], { o: .038, k: .05, non: .005, bong: .34 });
  // viền đồng quanh eo tàu + cản trước/sau
  m.mieng('than', 'dong', [
    hop([0, yChia - .01, 0], [W + .024, .042, D + .024], .02),
    hop([0, CY - H + .02, D + .02], [W * .72, .045, .06], .022),
    hop([0, CY - H + .02, -(D + .02)], [W * .72, .045, .06], .022),
  ], { o: .028, non: .003, bong: .75 });

  // kính lái phía trước + 2 cửa sổ hai bên + kính hậu phía sau (để nhìn từ sau lưng vẫn ra toa tàu!)
  const yK = yChia + H * .32;
  m.mieng('than', 'kinh', [
    hop([0, yK, D - .01], [W * .74, .14, .055], .022),
    hop([0, yK, -(D - .01)], [W * .66, .13, .055], .022),
    hop([W - .01, yK, .14], [.055, .13, .16], .02),
    hop([W - .01, yK, -.18], [.055, .13, .16], .02),
    hop([-(W - .01), yK, .14], [.055, .13, .16], .02),
    hop([-(W - .01), yK, -.18], [.055, .13, .16], .02),
  ], { o: .028, k: 0, non: .002, bong: .88, vet: 0 });
  // đèn hậu đỏ phía sau lưng
  m.mieng('than', 'doDam', [
    cau([.26, MY, -D - .01], [.07, .07, .04]),
    cau([-.26, MY, -D - .01], [.07, .07, .04]),
  ], { o: .022, non: .002, bong: .75, sang: .22 });

  // nhánh 1 có mái hai tầng + biển tuyến phố cổ
  if (s1) {
    m.mieng('than', 'dong', [
      hop([0, CY + H + .13, 0], [.36, .09, .38], .055),
    ], { o: .03, non: .004, bong: .72 });
    m.mieng('than', 'bien', [
      hop([0, CY + H + .06, D * .86], [.19, .085, .06], .02),
      hop([0, CY + H + .06, -D * .86], [.16, .075, .06], .02),
    ], { o: .024, non: .002, bong: .4 });
    m.mieng('than', 'vang', [
      hop([0, CY + H + .06, D * .86 + .055], [.09, .022, .02], .008),
      hop([0, CY + H + .06, D * .86 + .055], [.022, .055, .02], .008),
    ], { o: .018, non: 0, sang: .45, vet: 0 });
  }

  // hai tay là hai cánh cửa tay vịn / đèn hông nhỏ có găng đồng dễ vung khi ra chiêu
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const t = 'tay' + S;
    m.mieng(t, 'doDam', [
      que([sx * (W - .04), CY - .04, .06], [sx * (W + .17), CY - .12, .14], .07, .055),
    ], { o: .026, non: .004, bong: .45 });
    m.mieng(t, 'dong', [
      cau([sx * (W + .20), CY - .13, .16], [.085, .085, .085]),
    ], { o: .024, non: .003, bong: .8 });
  }

  // đôi mắt đèn pha sáng + mí sắc (nhánh 1) + má hồng (dáng 0) + khe gió miệng cười
  const ex = s1 ? .25 : .21, er = s1 ? .115 : .102;
  m.mieng('dau', 'dong', [
    vong([ex, MY, MZ - .01], er + .018, .024, { xoay: [90, 0, 0] }),
    vong([-ex, MY, MZ - .01], er + .018, .024, { xoay: [90, 0, 0] }),
  ], { o: .02, k: 0, non: .002, bong: .8 });
  m.mieng('mat', 'pha', [
    cau([ex, MY, MZ], [er, er, .065]),
    cau([-ex, MY, MZ], [er, er, .065]),
  ], { o: .02, k: 0, non: 0, bong: .9, sang: .35, vet: 0 });
  m.mieng('mat', 'den', [
    cau([ex - .015, MY, MZ + .055], [.055, .06, .025]),
    cau([-ex + .015, MY, MZ + .055], [.055, .06, .025]),
  ], { o: .015, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('mat', 'trang', [
    cau([ex - .038, MY + .028, MZ + .07], .022),
    cau([-ex - .008, MY + .028, MZ + .07], .022),
  ], { o: .012, k: 0, non: 0, sang: .5, vet: 0 });
  if (s1) {
    m.mieng('dau', 'do', [
      hop([ex, MY + er * .68, MZ + .04], [er * 1.08, .048, .055], .018, { xoay: [0, 0, 14] }),
      hop([-ex, MY + er * .68, MZ + .04], [er * 1.08, .048, .055], .018, { xoay: [0, 0, -14] }),
    ], { o: .02, k: 0, non: .003 });
  } else {
    m.mieng('dau', 'ma', [
      cau([ex + .14, MY - .08, MZ - .01], [.062, .04, .025]),
      cau([-(ex + .14), MY - .08, MZ - .01], [.062, .04, .025]),
    ], { o: .018, k: 0, non: .002 });
  }
  // mắt nhắm
  m.mieng('nham', 'do', [
    cau([ex, MY, MZ + .01], [er + .012, er + .012, .08]),
    cau([-ex, MY, MZ + .01], [er + .012, er + .012, .08]),
  ], { o: .022, k: 0, non: .002 });
  m.mieng('nham', 'den', [
    day([[ex - .07, MY - .01, MZ + .085], [ex, MY - .035, MZ + .095], [ex + .07, MY - .01, MZ + .085]], .016),
    day([[-ex - .07, MY - .01, MZ + .085], [-ex, MY - .035, MZ + .095], [-ex + .07, MY - .01, MZ + .085]], .016),
  ], { o: .014, k: 0, non: 0, vet: 0 });
  // khe gió miệng cười + nan đồng
  m.mieng('dau', 'den', [
    hop([0, MY - .15, MZ - .005], [.13, .055, .04], .024),
  ], { o: .02, non: 0, vet: 0 });
  m.mieng('dau', 'dong', [
    que([-.06, MY - .19, MZ + .03], [-.06, MY - .11, MZ + .03], .014),
    que([0, MY - .195, MZ + .032], [0, MY - .105, MZ + .032], .014),
    que([.06, MY - .19, MZ + .03], [.06, MY - .11, MZ + .03], .014),
  ], { o: .014, k: 0, non: 0, bong: .8 });

  // chuông đồng leng keng dưới mũi
  m.mieng('chuong', 'dong', [
    tien([0, .24, D + .05], [[0, -.09], [.115, -.09], [.085, .04], [0, .06]], .016),
  ], { o: .022, non: .003, bong: .82 });
  m.mieng('chuong', 'dongDam', [cau([0, .14, D + .05], .042)], { o: .018, non: .002, bong: .7 });

  // cần tiếp điện trên nóc + tia điện xanh sáng
  const yC = CY + H + (s1 ? .20 : .09);
  const canPts = s1
    ? [que([0, yC, -.02], [.24, yC + .22, -.02], .03), que([0, yC, -.02], [-.24, yC + .22, -.02], .03),
       que([.24, yC + .22, -.02], [0, yC + .38, -.02], .028), que([-.24, yC + .22, -.02], [0, yC + .38, -.02], .028)]
    : [que([0, yC, -.02], [.18, yC + .28, -.02], .03), que([0, yC, -.02], [-.18, yC + .28, -.02], .03)];
  m.mieng('can', 'thep', canPts, { o: .022, k: .02, non: .002, bong: .7 });
  m.mieng('can', 'dong', [
    que([-(s1 ? .28 : .24), yC + (s1 ? .38 : .29), -.02], [s1 ? .28 : .24, yC + (s1 ? .38 : .29), -.02], .026),
  ], { o: .02, non: .002, bong: .82 });
  const yT = yC + (s1 ? .40 : .31);
  m.mieng('tia', 'dien', [
    day([[0, yT, -.02], [.08, yT + .10, 0], [-.06, yT + .17, 0], [.05, yT + .29, 0]], [.034, .036, .03, .016], { thang: 1 }),
  ], { o: .018, non: 0, sang: .8, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'tia' || a === 'tia');
  m.diem = { cao: s1 ? 1.92 : 1.66, tam: [0, CY, 0], mieng: [0, MY - .15, D + .08], tay: [W + .24, CY - .12, .22], beo: s1 ? .74 : .64 };
  return xuat(m, THU);
}

// ---- nhánh 2: Tàu Đêm Sáng Đèn ----
function lamTauDem() {
  const m = new Mo('taudien2', {
    non: .005, sai: .0055, o: .036,
    mau: {
      xanh: '#2a3f66', xanhDam: '#192742', vang: '#ffd446', dien: '#38d8ff',
      do: '#c63b2e', thep: '#3a4558', kinh: '#1b2838', trang: '#fffdf4', den: '#121826',
    },
  });
  const W = .54, H = .48, D = .60, CY = .72, MY = .64, MZ = D + .03;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .28, 0])
    .khop('dau', 'than', [0, CY, .16])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [W + .02, CY - .02, .02])
    .khop('tayP', 'than', [-(W + .02), CY - .02, .02])
    .khop('chanT', 'goc', [.34, .18, 0])
    .khop('chanP', 'goc', [-.34, .18, 0])
    .khop('can', 'than', [0, CY + H + .06, -.08])
    .khop('tia', 'can', [0, CY + H + .38, -.08])
    .khop('duoi', 'than', [0, CY + .02, -D]);

  // ray phát sáng điện + 4 bánh thép
  m.mieng('goc', 'dien', [
    hop([.34, .035, 0], [.038, .028, D + .16], .012),
    hop([-.34, .035, 0], [.038, .028, D + .16], .012),
  ], { o: .028, non: .002, sang: .45, vet: 0 });
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const ch = 'chan' + S;
    m.mieng(ch, 'thep', [
      tru([sx * .34, .16, .26], .12, .055, .016, { xoay: [0, 0, 90] }),
      tru([sx * .34, .16, -.26], .12, .055, .016, { xoay: [0, 0, 90] }),
    ], { o: .028, non: .003, bong: .65 });
    m.mieng(ch, 'dien', [
      cau([sx * .385, .16, .26], .046),
      cau([sx * .385, .16, -.26], .046),
    ], { o: .02, non: 0, sang: .65, vet: 0 });
  }

  // thân toa xanh đêm khí động hơi vát mũi
  m.mieng('than', 'xanh', [
    hop([0, CY, -.02], [W, H, D * .96], .12, { xoay: [6, 0, 0] }),
    cau([0, CY + H - .04, -.04], [W * .9, .14, D * .9]),
  ], { o: .038, k: .05, non: .004, bong: .55 });
  // sọc điện xanh sáng & sọc đỏ chạy dọc hai sườn và mũi (hạ thấp khỏi mắt đèn pha)
  m.mieng('than', 'dien', [
    hop([0, CY - .14, -.02], [W + .026, .036, D * .98], .018, { xoay: [6, 0, 0] }),
  ], { o: .028, non: 0, sang: .6, vet: 0 });
  m.mieng('than', 'do', [
    hop([0, CY - .23, -.02], [W + .024, .034, D * .98], .016, { xoay: [6, 0, 0] }),
  ], { o: .028, non: .002, bong: .55 });
  // kính lái vát tối + sọc phản chiếu điện + kính bên & sau
  m.mieng('than', 'kinh', [
    hop([0, CY + .22, D * .88], [W * .76, .15, .07], .024, { xoay: [8, 0, 0] }),
    hop([0, CY + .20, -D * .92], [W * .66, .14, .06], .022),
    hop([W - .01, CY + .20, .02], [.055, .13, .36], .02),
    hop([-(W - .01), CY + .20, .02], [.055, .13, .36], .02),
  ], { o: .028, k: 0, non: .002, bong: .9, vet: 0 });
  m.mieng('than', 'dien', [
    que([-.16, CY + .14, D * .95], [-.06, CY + .30, D * .93], .016),
    que([.04, CY + .14, D * .95], [.14, CY + .30, D * .93], .016),
  ], { o: .016, non: 0, sang: .65, vet: 0 });

  // hai vây điện hai bên hông (tayT, tayP) + vây tia điện sau đuôi (duoi)
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'xanhDam', [
      que([sx * (W - .04), CY - .02, .04], [sx * (W + .16), CY - .04, -.12], .075, .05),
    ], { o: .026, non: .003, bong: .6 });
    m.mieng('tay' + S, 'dien', [
      day([[sx * (W + .12), CY - .02, -.06], [sx * (W + .26), CY + .06, -.18], [sx * (W + .18), CY - .06, -.26], [sx * (W + .32), CY - .04, -.36]], [.035, .03, .026, .016], { thang: 1 }),
    ], { o: .02, non: 0, sang: .75, vet: 0 });
  }
  m.mieng('duoi', 'dien', [
    day([[0, CY + .06, -D + .02], [.04, CY + .16, -D - .20], [-.04, CY + .02, -D - .28], [0, CY + .08, -D - .44]], [.05, .042, .034, .018], { thang: 1 }),
  ], { o: .02, non: 0, sang: .75, vet: 0 });

  // hai đèn pha vàng rực lớn làm mắt + mí sắc
  const ex = .24, er = .125;
  m.mieng('mat', 'vang', [
    cau([ex, MY, MZ], [er, er, .07]),
    cau([-ex, MY, MZ], [er, er, .07]),
  ], { o: .02, k: 0, non: 0, bong: .95, sang: .65, vet: 0 });
  m.mieng('mat', 'den', [
    cau([ex - .015, MY, MZ + .06], [.054, .058, .024]),
    cau([-ex + .015, MY, MZ + .06], [.054, .058, .024]),
  ], { o: .015, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('dau', 'xanh', [
    hop([ex, MY + er * .66, MZ + .04], [er * 1.12, .052, .055], .018, { xoay: [0, 0, 16] }),
    hop([-ex, MY + er * .66, MZ + .04], [er * 1.12, .052, .055], .018, { xoay: [0, 0, -16] }),
  ], { o: .02, k: 0, non: .003 });
  m.mieng('dau', 'vang', [hop([0, MY - .17, MZ + .01], [.16, .026, .03], .012)], { o: .018, non: 0, sang: .55, vet: 0 });
  m.mieng('nham', 'xanh', [
    cau([ex, MY, MZ + .01], [er + .014, er + .014, .08]),
    cau([-ex, MY, MZ + .01], [er + .014, er + .014, .08]),
  ], { o: .022, k: 0, non: .002 });
  m.mieng('nham', 'vang', [
    day([[ex - .07, MY, MZ + .085], [ex + .07, MY, MZ + .085]], .016),
    day([[-ex - .07, MY, MZ + .085], [-ex + .07, MY, MZ + .085]], .016),
  ], { o: .014, k: 0, non: 0, sang: .5, vet: 0 });

  // cần điện nghiêng lướt + tia sét xanh & vàng
  const yC = CY + H + .04;
  m.mieng('can', 'thep', [
    que([0, yC, -.06], [-.20, yC + .26, -.16], .032),
    que([-.20, yC + .26, -.16], [.22, yC + .36, -.12], .028),
  ], { o: .022, k: .02, non: .002, bong: .7 });
  m.mieng('tia', 'dien', [
    day([[.18, yC + .36, -.10], [.28, yC + .48, -.06], [.14, yC + .55, -.06], [.26, yC + .68, -.04]], [.038, .036, .03, .016], { thang: 1 }),
  ], { o: .018, non: 0, sang: .85, vet: 0 });
  m.mieng('tia', 'vang', [
    day([[-.22, yC + .24, -.12], [-.32, yC + .34, -.08], [-.20, yC + .40, -.08], [-.30, yC + .50, -.06]], [.03, .028, .024, .014], { thang: 1 }),
  ], { o: .018, non: 0, sang: .85, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat') || b === 'tia' || a === 'tia');
  m.diem = { cao: 1.92, tam: [0, CY, 0], mieng: [0, MY - .15, D + .08], tay: [W + .28, CY, -.12], beo: .72 };
  return xuat(m, THU);
}

if (lam('taudien')) await lamTauCo('taudien', 0);
if (lam('taudien1')) await lamTauCo('taudien1', 1);
if (lam('taudien2')) await lamTauDem();
