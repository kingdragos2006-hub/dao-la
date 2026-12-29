// ===== Rối Nước (0), Chú Tễu Thuỷ Đình (1), Rối Rồng Phun Nước (2) =====
// Con rối gỗ sung sơn mài nổi nửa thân trên đĩa sóng mặt nước; nhánh 1 đội mũ cánh chuồn cầm quạt đỏ + cánh sen; nhánh 2 rồng gỗ sơn son thếp vàng uốn sóng phun nước.
// Chạy: node models/roinuoc.mjs [roinuoc roinuoc1 roinuoc2]
import path from 'path';
import { fileURLToPath } from 'url';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, la } from '../tools/nan.mjs';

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

// ---- dáng gốc (0) và nhánh 1 Chú Tễu Thuỷ Đình (1) ----
function lamTeu(id, s1) {
  const m = new Mo(id, {
    non: .005, sai: .0055, o: .036,
    mau: {
      da: '#e8b682', daDam: '#c48a54', do: '#d63a2c', doDam: '#922019',
      nuoc: '#3caac0', bot: '#86e2ec', vang: '#f2c43a', toc: '#2e2228',
      sen: '#f28ca8', day: '#f7e4b2', trang: '#fffdf4', den: '#3b2016', ma: '#e65b4c',
    },
  });
  const sc = s1 ? 1.10 : 1.0, DY = s1 ? 1.24 : 1.12, DR = s1 ? .40 : .37;
  const MY = DY, MZ = DR * .96;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .24, 0])
    .khop('dau', 'than', [0, DY - DR * .82, 0])
    .khop('mat', 'dau', [0, MY, MZ])
    .khop('nham', 'dau', [0, MY, MZ])
    .khop('tayT', 'than', [.34 * sc, .76 * sc, .04])
    .khop('tayP', 'than', [-.34 * sc, .76 * sc, .04])
    .khop('chanT', 'goc', [.24, .12, 0])
    .khop('chanP', 'goc', [-.24, .12, 0])
    .khop('nuoc', 'goc', [0, .08, 0]);

  // đĩa sóng mặt nước ôm chân đế + vòng bọt sáng + cánh sen hồng (nhánh 1)
  m.mieng('nuoc', 'nuoc', [
    tien([0, 0, 0], [[0, .01], [.66 * sc, .02], [.72 * sc, .10], [.54 * sc, .17], [0, .16]], .03),
  ], { o: .038, non: .007, bong: .85 });
  m.mieng('nuoc', 'bot', [
    vong([0, .13, 0], .52 * sc, .046, { det: .7 }),
    vong([0, .17, 0], .38 * sc, .032, { det: .8 }),
  ], { o: .03, non: .005, bong: .88, sang: .14 });
  if (s1) {
    m.mieng('nuoc', 'sen', [
      la([.54, .14, .18], [.86, .22, .30], .14, .024, { phap: [0, 1, 0], cong: .04 }),
      la([-.54, .14, .18], [-.86, .22, .30], .14, .024, { phap: [0, 1, 0], cong: .04 }),
      la([.50, .14, -.24], [.80, .20, -.40], .13, .022, { phap: [0, 1, 0], cong: .04 }),
      la([-.50, .14, -.24], [-.80, .20, -.40], .13, .022, { phap: [0, 1, 0], cong: .04 }),
    ], { o: .028, k: 0, non: .003, bong: .45 });
  }

  // thân gỗ sung sơn mài bầu tròn + đóng khố đỏ + dải khố trước sau
  m.mieng('than', 'da', [
    tien([0, .14, 0], [
      [0, 0], [.38 * sc, .04], [.44 * sc, .24 * sc], [.40 * sc, .52 * sc], [.25 * sc, .68 * sc], [0, .70 * sc],
    ], .035),
  ], { o: .036, non: .004, bong: .72 });
  m.mieng('than', 'do', [
    tien([0, .14, 0], [
      [.40 * sc, 0], [.46 * sc, .04], [.47 * sc, .24 * sc], [.42 * sc, .26 * sc], [.38 * sc, .02],
    ], .02),
    hop([0, .28 * sc, .44 * sc], [.12 * sc, .16 * sc, .04], .02),
    hop([0, .28 * sc, -(.44 * sc)], [.11 * sc, .14 * sc, .04], .02),
  ], { o: .032, non: .003, bong: .65 });

  // hai tay khớp gỗ rời vung vẩy + dây rối mảnh xuống nước + quạt nan đỏ (nhánh 1 tay phải)
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    const t = 'tay' + S;
    m.mieng(t, 'da', [
      day([[sx * .34 * sc, .76 * sc, .04], [sx * .56 * sc, .84 * sc, .12], [sx * .68 * sc, .64 * sc, .20]], [.082, .072, .07]),
      cau([sx * .69 * sc, .60 * sc, .22], .098),
    ], { o: .028, k: .03, non: .004, bong: .7 });
    m.mieng(t, 'day', [
      que([sx * .64 * sc, .64 * sc, .18], [sx * .78 * sc, .18, .12], .014),
    ], { o: .018, non: 0, vet: 0 });
  }
  if (s1) {
    // quạt nan đỏ viền vàng trên tay phải (-X)
    const fx = -.76 * sc, fy = .64 * sc, fz = .24;
    m.mieng('tayP', 'do', [
      la([fx, fy, fz], [fx - .24, fy + .42, fz + .10], .26, .022, { phap: [0, .2, 1], cong: .02 }),
    ], { o: .026, non: .003, bong: .5 });
    m.mieng('tayP', 'vang', [
      que([fx, fy, fz + .02], [fx - .10, fy + .42, fz + .14], .02),
      que([fx, fy, fz + .02], [fx - .24, fy + .40, fz + .14], .02),
      que([fx, fy, fz + .02], [fx - .34, fy + .28, fz + .14], .02),
    ], { o: .018, k: 0, non: 0, bong: .78 });
  }

  // đầu tròn sơn mài bóng + hai chỏm tóc đào (gốc) hoặc mũ cánh chuồn vàng (nhánh 1)
  m.mieng('dau', 'da', [
    cau([0, DY, 0], [DR, DR * .92, DR * .94]),
    cau([DR + .02, DY - .02, 0], [.06, .09, .05]),
    cau([-(DR + .02), DY - .02, 0], [.06, .09, .05]),
  ], { o: .034, k: .03, non: .004, bong: .76 });
  if (!s1) {
    m.mieng('dau', 'toc', [
      cau([.34, DY + .30, -.02], .145),
      cau([-.34, DY + .30, -.02], .145),
      cau([0, DY + .16, -.12], [DR * .88, DR * .78, DR * .82]),
    ], { o: .03, k: .02, non: .005, bong: .42 });
    m.mieng('dau', 'do', [
      vong([.30, DY + .24, -.02], .11, .028, { xoay: [0, 0, -45] }),
      vong([-.30, DY + .24, -.02], .11, .028, { xoay: [0, 0, 45] }),
    ], { o: .02, non: .002 });
  } else {
    m.mieng('dau', 'vang', [
      tien([0, DY + .18, -.02], [[0, 0], [.36, 0], [.32, .22], [.16, .34], [0, .36]], .03),
      la([.30, DY + .26, -.02], [.76, DY + .36, -.04], .11, .024, { phap: [0, .2, 1], cong: .02 }),
      la([-.30, DY + .26, -.02], [-.76, DY + .36, -.04], .11, .024, { phap: [0, .2, 1], cong: .02 }),
    ], { o: .028, k: .02, non: .003, bong: .8 });
    m.mieng('dau', 'do', [vong([0, DY + .20, -.02], .38, .036)], { o: .022, non: .002, bong: .6 });
  }

  // mắt tròn lém + má hồng + miệng cười rộng đỏ tươi
  const ex = .15, er = .088;
  m.mieng('mat', 'trang', [cau([ex, MY, MZ - .04], [er, er, .048]), cau([-ex, MY, MZ - .04], [er, er, .048])], { o: .018, k: 0, non: 0, bong: .95, vet: 0 });
  m.mieng('mat', 'den', [cau([ex, MY, MZ + .005], [.055, .06, .022]), cau([-ex, MY, MZ + .005], [.055, .06, .022])], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('mat', 'trang', [cau([ex - .022, MY + .024, MZ + .02], .02), cau([-ex - .022, MY + .024, MZ + .02], .02)], { o: .012, k: 0, non: 0, sang: .4, vet: 0 });
  m.mieng('nham', 'da', [cau([ex, MY, MZ - .03], [er + .012, er + .012, .06]), cau([-ex, MY, MZ - .03], [er + .012, er + .012, .06])], { o: .02, k: 0, non: .002, bong: .75 });
  m.mieng('nham', 'den', [
    day([[ex - .06, MY, MZ + .035], [ex, MY + .02, MZ + .042], [ex + .06, MY, MZ + .035]], .015),
    day([[-ex - .06, MY, MZ + .035], [-ex, MY + .02, MZ + .042], [-ex + .06, MY, MZ + .035]], .015),
  ], { o: .014, k: 0, non: 0, vet: 0 });
  m.mieng('dau', 'do', [
    day([[-.14, DY - .12, MZ - .08], [-.06, DY - .18, MZ - .05], [0, DY - .195, MZ - .04], [.06, DY - .18, MZ - .05], [.14, DY - .12, MZ - .08]], [.02, .032, .036, .032, .02]),
  ], { o: .018, non: .002, bong: .6 });
  m.mieng('dau', 'ma', [
    cau([.26, DY - .10, MZ - .12], [.072, .052, .028], { xoay: [0, 34, 0] }),
    cau([-.26, DY - .10, MZ - .12], [.072, .052, .028], { xoay: [0, -34, 0] }),
  ], { o: .018, k: 0, non: .002 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat'));
  m.diem = { cao: s1 ? 1.88 : 1.66, tam: [0, .62 * sc, 0], mieng: [0, DY - .16, DR + .04], tay: [s1 ? -.92 : .72, .74 * sc, .26], beo: s1 ? .76 : .68 };
  return xuat(m, THU);
}

// ---- nhánh 2: Rối Rồng Phun Nước ----
function lamRong() {
  const m = new Mo('roinuoc2', {
    non: .005, sai: .0055, o: .036,
    mau: {
      do: '#c63024', doDam: '#861a14', vang: '#f5c638', nuoc: '#2e9ec0',
      bot: '#9ef0fc', trang: '#fff5b8', den: '#2a1414',
    },
  });
  const HY = 1.24, HZ = .34;
  m.khop('goc', null, [0, 0, 0])
    .khop('than', 'goc', [0, .24, 0])
    .khop('dau', 'than', [0, 1.06, .18])
    .khop('mat', 'dau', [0, HY + .04, HZ + .24])
    .khop('nham', 'dau', [0, HY + .04, HZ + .24])
    .khop('ham', 'dau', [0, HY - .12, HZ + .10])
    .khop('tayT', 'than', [.28, .72, .16])
    .khop('tayP', 'than', [-.28, .72, .16])
    .khop('chanT', 'goc', [.26, .14, 0])
    .khop('chanP', 'goc', [-.26, .14, 0])
    .khop('duoi', 'than', [0, .54, -.26])
    .khop('nuoc', 'goc', [0, .10, 0]);

  // sóng nước cuộn bên dưới
  m.mieng('nuoc', 'nuoc', [
    tien([0, 0, 0], [[0, .01], [.76, .03], [.82, .14], [.60, .24], [0, .20]], .035),
    cau([.42, .18, .36], [.24, .14, .20]),
    cau([-.42, .18, .36], [.24, .14, .20]),
    cau([0, .20, -.48], [.34, .16, .24]),
  ], { o: .04, k: .05, non: .008, bong: .88 });
  m.mieng('nuoc', 'bot', [
    vong([0, .18, 0], .62, .05, { det: .75 }),
  ], { o: .032, non: .005, bong: .9, sang: .2 });

  // cổ và thân rồng gỗ sơn son thếp vàng uốn chữ S vươn lên từ mặt nước
  const thanPts = [[0, .18, -.08], [.12, .50, -.04], [.06, .84, .10], [0, 1.10, .22]];
  m.mieng('than', 'do', [
    day(thanPts, [.26, .23, .21, .20]),
  ], { o: .036, k: .04, non: .005, bong: .76 });
  m.mieng('than', 'vang', [
    day([[0, .22, .14], [.10, .52, .16], [.04, .82, .26], [0, 1.04, .34]], [.11, .10, .09, .08]),
  ], { o: .028, k: .03, non: .003, bong: .82 });

  // đuôi rồng uốn chữ S phía sau + vây lưng vàng
  const duoiPts = [[0, .48, -.22], [-.24, .78, -.44], [-.14, 1.18, -.52], [.10, 1.46, -.36], [.02, 1.62, -.24]];
  m.mieng('duoi', 'do', [day(duoiPts, [.20, .18, .15, .11, .06])], { o: .034, k: .03, non: .005, bong: .76 });
  m.mieng('duoi', 'vang', [
    day([[0, .54, -.38], [-.28, .86, -.60], [-.18, 1.24, -.66], [.10, 1.52, -.46]], [.07, .062, .052, .038]),
  ], { o: .024, non: .003, bong: .85 });

  // hai vây/chân rồng gỗ sơn son móng vàng hai bên
  for (const [S, sx] of [['T', 1], ['P', -1]]) {
    m.mieng('tay' + S, 'do', [
      day([[sx * .22, .72, .14], [sx * .44, .76, .26], [sx * .52, .60, .38]], [.095, .08, .072]),
    ], { o: .028, k: .03, non: .004, bong: .74 });
    m.mieng('tay' + S, 'vang', [
      cau([sx * .54, .58, .42], .085),
    ], { o: .024, non: .003, bong: .85 });
  }

  // đầu rồng lớn sơn son thếp vàng + bờm lá vàng + râu dài vắt ngược
  m.mieng('dau', 'do', [
    cau([0, HY, HZ], [.32, .26, .34]),
    cau([0, HY - .02, HZ + .24], [.24, .18, .24]),
    cau([.14, HY + .10, HZ + .28], .075),
    cau([-.14, HY + .10, HZ + .28], .075),
  ], { o: .034, k: .05, non: .005, bong: .76 });
  // hàm dưới + tia nước phun
  m.mieng('ham', 'doDam', [
    cau([0, HY - .16, HZ + .20], [.20, .09, .24]),
  ], { o: .028, non: .004, bong: .7 });
  m.mieng('ham', 'bot', [
    day([[0, HY - .11, HZ + .36], [0, HY - .13, HZ + .56], [0, HY - .18, HZ + .74]], [.075, .095, .04]),
  ], { o: .024, non: .004, bong: .9, sang: .35, vet: 0 });
  // bờm vàng dựng + sừng + râu dài
  m.mieng('dau', 'vang', [
    la([0, HY + .22, HZ - .04], [0, HY + .54, HZ - .24], .12, .028, { phap: [1, 0, 0] }),
    la([.14, HY + .20, HZ - .06], [.34, HY + .50, HZ - .26], .10, .024, { phap: [.6, .2, .8] }),
    la([-.14, HY + .20, HZ - .06], [-.34, HY + .50, HZ - .26], .10, .024, { phap: [-.6, .2, .8] }),
    day([[.22, HY - .06, HZ + .34], [.48, HY + .04, HZ + .22], [.62, HY - .12, HZ + .02]], [.032, .026, .018]),
    day([[-.22, HY - .06, HZ + .34], [-.48, HY + .04, HZ + .22], [-.62, HY - .12, HZ + .02]], [.032, .026, .018]),
  ], { o: .024, k: .02, non: .003, bong: .85 });

  // mắt rồng sáng rực
  const ex = .21, ey = HY + .06, ez = HZ + .20;
  m.mieng('mat', 'trang', [cau([ex, ey, ez], [.082, .076, .062]), cau([-ex, ey, ez], [.082, .076, .062])], { o: .018, k: 0, non: 0, bong: .95, sang: .4, vet: 0 });
  m.mieng('mat', 'den', [cau([ex + .02, ey, ez + .048], [.042, .048, .02]), cau([-(ex + .02), ey, ez + .048], [.042, .048, .02])], { o: .014, k: 0, non: 0, bong: 1, vet: 0 });
  m.mieng('nham', 'do', [cau([ex, ey, ez], [.092, .086, .072]), cau([-ex, ey, ez], [.092, .086, .072])], { o: .02, k: 0, non: .002, bong: .75 });
  m.mieng('nham', 'den', [day([[ex - .04, ey, ez + .068], [ex + .05, ey, ez + .052]], .015), day([[-ex + .04, ey, ez + .068], [-ex - .05, ey, ez + .052]], .015)], { o: .014, k: 0, non: 0, vet: 0 });

  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat'));
  m.diem = { cao: 1.84, tam: [0, .82, 0], mieng: [0, HY - .12, HZ + .68], tay: [.56, .60, .44], beo: .78 };
  return xuat(m, THU);
}

if (lam('roinuoc')) await lamTeu('roinuoc', 0);
if (lam('roinuoc1')) await lamTeu('roinuoc1', 1);
if (lam('roinuoc2')) await lamRong();
