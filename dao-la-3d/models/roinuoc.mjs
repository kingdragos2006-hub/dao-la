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

const MAUR = { do: '#cf3320', doDam: '#8e1d14', cam: '#f0702a', vang: '#f2b93a', vangDam: '#c98a22', nuoc: '#2e9ec0', bot: '#c8f4fc', trang: '#fff8e6', den: '#231a1c', luoi: '#e8606a' }, V = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), lua = (a, b, c, w) => day([a, V(a, b, .55), b, c], [w, w * .92, w * .6, w * .12]);
// đầu rồng rối, dùng cho con rối và cho con rồng lớn ở chiêu cuối (dc_rongroi)
function dauRoi(m, HY, HZ, lua, V) {
  // đầu gỗ thếp vàng: sọ tròn, mõm ngắn bè, chóp mũi tròn to, gờ mày, má
  m.mieng('dau', 'vang', [cau([0, HY + .02, HZ - .06], [.27, .25, .27]), cau([0, HY - .03, HZ + .2], [.205, .13, .24]), cau([.13, HY - .07, HZ + .2], [.1, .075, .2]), cau([-.13, HY - .07, HZ + .2], [.1, .075, .2]), cau([0, HY + .07, HZ + .4], [.125, .11, .105]), cau([.1, HY + .035, HZ + .385], [.06, .058, .06]), cau([-.1, HY + .035, HZ + .385], [.06, .058, .06])], { o: .03, k: .07, bong: .86 });
  m.mieng('dau', 'vangDam', [day([[.21, HY - .04, HZ + .3], [.12, HY + .02, HZ + .31], [.06, HY + .12, HZ + .26]], .018), day([[-.21, HY - .04, HZ + .3], [-.12, HY + .02, HZ + .31], [-.06, HY + .12, HZ + .26]], .018)], { o: .016, k: 0, bong: .7 });
  m.mieng('dau', 'doDam', [cau([.1, HY + .035, HZ + .435], [.026, .024, .02]), cau([-.1, HY + .035, HZ + .435], [.026, .024, .02]), cau([0, HY - .135, HZ + .16], [.17, .04, .2])], { o: .018, k: 0, bong: .6 }); // lỗ mũi, vòm miệng
  m.mieng('dau', 'trang', [-.15, -.09, -.03, .03, .09, .15].map(x => que([x, HY - .11, HZ + .36 - Math.abs(x) * .55], [x, HY - .185, HZ + .365 - Math.abs(x) * .55], .027, .01)), { o: .016, k: 0, bong: .9, vet: 0 });
  // hàm dưới, lưỡi, râu cằm lửa
  m.mieng('ham', 'vang', [cau([0, HY - .24, HZ + .13], [.17, .055, .21]), cau([0, HY - .22, HZ + .28], [.11, .05, .07])], { o: .026, k: .05, bong: .84 }); m.mieng('ham', 'luoi', [day([[0, HY - .2, HZ + .02], [0, HY - .18, HZ + .2], [0, HY - .165, HZ + .36]], [.05, .05, .03])], { o: .022, k: 0, bong: .8 });
  m.mieng('ham', 'do', [-1, 0, 1].map(s => lua([s * .09, HY - .26, HZ + .1], [s * .13, HY - .4, HZ + .12], [s * .17, HY - .47, HZ + .24], .055)), { o: .022, k: .02, bong: .7 });
  // bờm và diềm mang đỏ hình ngọn lửa vuốt ngược ra sau, viền vàng ở chót; sừng vàng
  const MG = [], MV = []; for (const s of [1, -1]) for (const [y, z, dx, dy, dz, w] of [[.2, -.1, .22, .34, -.3, .075], [.1, -.06, .36, .18, -.3, .08], [-.03, -.05, .42, -.02, -.28, .08], [-.15, -.04, .36, -.2, -.22, .07]]) { const a = [s * .19, HY + y, HZ + z], b = [s * (.19 + dx * .62), HY + y + dy * .45, HZ + z + dz * .7], c = [s * (.19 + dx), HY + y + dy + .1, HZ + z + dz * .95]; MG.push(lua(a, b, c, w)); MV.push(lua(V(a, b, .25), b.map((v, i) => v + [s * .01, .028, .02][i]), c.map((v, i) => v + [s * .02, .05, .03][i]), w * .55)); }
  for (const [x, y, z, dy, dz] of [[0, .24, .02, .36, -.2], [.1, .22, -.06, .28, -.3], [-.1, .22, -.06, .28, -.3], [0, .14, -.24, .2, -.34]]) { const a = [x, HY + y - .04, HZ + z], b = [x * 1.3, HY + y + dy * .62, HZ + z + dz * .35], c = [x * 1.5, HY + y + dy, HZ + z + dz]; MG.push(lua(a, b, c, .085)); MV.push(lua(V(a, b, .3), b.map((v, i) => v + [0, .02, .035][i]), c.map((v, i) => v + [0, .03, .05][i]), .045)); }
  m.mieng('dau', 'do', MG, { o: .026, k: .035, bong: .72 }); m.mieng('dau', 'cam', MV, { o: .022, k: .01, bong: .8 });
  m.mieng('dau', 'trang', [1, -1].map(s => day([[s * .13, HY + .2, HZ + .0], [s * .2, HY + .36, HZ - .04], [s * .19, HY + .47, HZ + .03]], [.042, .034, .014])), { o: .02, k: 0, bong: .8 });
  // mày lửa đỏ trên mắt
  m.mieng('dau', 'do', [1, -1].map(s => lua([s * .08, HY + .19, HZ + .2], [s * .2, HY + .225, HZ + .17], [s * .32, HY + .31, HZ + .06], .042)), { o: .02, k: 0, bong: .72 });
  const ex = .165, ey = HY + .1, ez = HZ + .165; // mắt trắng tròn lồi
  m.mieng('mat', 'trang', [cau([ex, ey, ez], .092), cau([-ex, ey, ez], .092)], { o: .018, k: 0, non: 0, bong: .95, sang: .12, vet: 0 }); m.mieng('mat', 'den', [cau([ex + .026, ey + .004, ez + .062], [.046, .05, .036]), cau([-ex - .026, ey + .004, ez + .062], [.046, .05, .036])], { o: .013, k: 0, non: 0, bong: 1, vet: 0 }); m.mieng('mat', 'trang', [cau([ex + .012, ey + .028, ez + .094], .014), cau([-ex - .042, ey + .028, ez + .094], .014)], { o: .009, k: 0, non: 0, sang: .5, vet: 0 });
  m.mieng('nham', 'vang', [cau([ex, ey, ez], .101), cau([-ex, ey, ez], .101)], { o: .02, k: 0, non: .002, bong: .8 }); m.mieng('nham', 'den', [1, -1].map(s => day([[s * (ex - .07), ey - .01, ez + .07], [s * ex, ey - .03, ez + .101], [s * (ex + .075), ey - .01, ez + .062]], .013)), { o: .012, k: 0, non: 0, vet: 0 });
}
// ---- nhánh 2: Rối Rồng Phun Nước ----
// Nặn lại theo ảnh rồng rối nước thật ở Bảo tàng Dân tộc học Hà Nội (Commons "Dragon - Vietnam Museum of Ethnology - Hanoi, Vietnam - DSC02523"):
// đầu gỗ thếp vàng, chóp mũi tròn bè, mắt trắng tròn lồi; diềm mang và bờm đỏ hình ngọn lửa vuốt ngược; cổ dựng đứng; mình là nhiều khúc gỗ tròn rời nhau khắc vảy, khúc nào cũng có vây da đen viền vàng trên lưng; đuôi ngọn lửa.
function lamRong() {
  const m = new Mo('roinuoc2', { non: .004, sai: .011, o: .034, mau: MAUR });
  const HY = 1.24, HZ = .34, { cos, sin, PI } = Math;
  m.khop('goc', null, [0, 0, 0]).khop('than', 'goc', [0, .24, 0]).khop('dau', 'than', [0, 1.06, .18]).khop('mat', 'dau', [0, HY + .04, HZ + .1]).khop('nham', 'dau', [0, HY + .04, HZ + .1]).khop('ham', 'dau', [0, HY - .12, HZ + .02])
    .khop('tayT', 'than', [.28, .72, .16]).khop('tayP', 'than', [-.28, .72, .16]).khop('chanT', 'goc', [.26, .14, 0]).khop('chanP', 'goc', [-.26, .14, 0]).khop('duoi', 'than', [0, .54, -.26]).khop('nuoc', 'goc', [0, .10, 0]);
  // mặt nước gợn quanh chỗ khúc rồng trồi lên: đĩa thấp, hai vành sóng, bọt ôm chân khúc
  m.mieng('nuoc', 'nuoc', [cau([0, .05, -.18], [.66, .075, .72]), ...Array.from({ length: 9 }, (_, i) => { const g = i * .698 + .2, r = .5 + .12 * ((i * 7) % 4) / 3; return cau([cos(g) * r, .045, sin(g) * r * 1.08 - .18], [.2 + .05 * (i % 3), .055 + .02 * (i % 2), .17 + .05 * ((i + 1) % 3)]); })], { o: .042, k: .05, non: .012, bong: .9 });
  m.mieng('nuoc', 'bot', [vong([0, .12, .02], .36, .032, { det: .8 }), vong([0, .11, -.16], .74, .024, { det: .8 }), vong([0, .12, -.56], .26, .028, { det: .8 })], { o: .026, non: .006, bong: .8, sang: .15 });
  // khúc gỗ tròn: trục từ A tới B, hai đầu vê tròn; vành vàng hai mép; vảy khắc xếp so le quanh mình; vây da đen viền vàng dựng sau lưng (L)
  const khuc = (kh, A, B, r, L, fin, tu = 0) => {
    const ax = V([0, 0, 0], B.map((v, i) => v - A[i]), 1), l = Math.hypot(...ax), u = ax.map(v => v / l), up = L, sd = [u[1] * up[2] - u[2] * up[1], u[2] * up[0] - u[0] * up[2], u[0] * up[1] - u[1] * up[0]], P = (t, g, R) => A.map((v, i) => v + ax[i] * t + (up[i] * cos(g) + sd[i] * sin(g)) * R);
    m.mieng(kh, 'do', [que(V(A, B, .14), V(A, B, .86), r * .94, r * .94)], { k: .02, bong: .7 });
    m.mieng(kh, 'vang', [.06, .94].map(t => day(Array.from({ length: 17 }, (_, i) => P(t, i / 16 * 2 * PI, r * .86)), .038)), { o: .026, k: .01, bong: .85 });
    const S = [], S2 = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const g = .75 + (i + (j % 2) * .5) * .72, t = .22 + j * .26; if (g > 5.6) continue; const a = P(t + .12, g, r * .9), b = P(t - .13, g, r * 1.02); (j % 2 ? S2 : S).push(la(a, b, r * .26, .034, { phap: up.map((v, k) => v * cos(g) + sd[k] * sin(g)) })); }
    m.mieng(kh, 'vang', S, { o: .024, k: 0, bong: .8 }); m.mieng(kh, 'vangDam', S2, { o: .024, k: 0, bong: .8 });
    if (fin) { const f = (w, d, e) => [-.28, .02, .32].map((s, i) => { const c = P(.5 + s + .06, 0, r * .8), x = [1, 1.25, .95][i] * fin; return lua(c, c.map((v, k) => v + up[k] * x * .6 - u[k] * x * .1), c.map((v, k) => v + up[k] * x * (1 + e) - u[k] * x * .55), w); }); m.mieng(kh, 'vang', f(.085, 0, .06).map(p => p), { o: .024, k: .03, bong: .8 }); m.mieng(kh, 'den', f(.064, 0, -.08).map(p => ({ ...p })).map(p => p).concat([-.28, .02, .32].map((s, i) => { const c = P(.5 + s + .06, 0, r * .86), x = [1, 1.25, .95][i] * fin; return cau(c.map((v, k) => v + up[k] * x * .3), [.1, .1, .1]); })), { o: .026, k: .03, bong: .4 }); }
  };
  const LU = [0, .1, -.995];
  khuc('than', [0, .1, -.06], [0, .5, -.02], .25, LU, .2); khuc('than', [0, .5, -.02], [0, .86, .05], .225, [0, .19, -.98], .2); khuc('than', [0, .86, .05], [0, 1.14, .15], .2, [0, .34, -.94], .17);
  m.mieng('than', 'den', [que([0, .42, -.03], [0, .58, -.01], .19, .19), que([0, .8, .03], [0, .94, .08], .165, .165)], { k: 0, bong: .2 }); // khớp da giữa các khúc
  // khúc mình sau và đuôi: một khúc nằm vồng trên nước rồi khúc đuôi dựng lên, chót là chùm lửa đỏ viền vàng
  khuc('duoi', [0, .2, -.34], [0, .3, -.66], .19, [0, .955, .298], .2); khuc('duoi', [0, .36, -.74], [0, .8, -.72], .155, [0, .05, -.999], .15); m.mieng('duoi', 'den', [que([0, .28, -.6], [0, .44, -.74], .14, .125)], { k: 0, bong: .2 });
  const DL = (w, k) => [[0, 1.5 * k + .0, -.6], [.2, 1.3, -.68], [-.2, 1.3, -.68], [.27, 1.05, -.8], [-.27, 1.05, -.8]].map(([x, y, z], i) => lua([x * .15, .78, -.72], [x * .9, .78 + (y - .78) * .55, z - .06], [x * 1.25, y, z + .12], w * (i ? .8 : 1)));
  m.mieng('duoi', 'vang', DL(.1, 1.02), { o: .026, k: .03, bong: .8 }); m.mieng('duoi', 'do', DL(.1, 1).map(p => p).map((p, i) => i ? p : p).concat([cau([0, .98, -.74], [.16, .17, .11])]), { o: .028, k: .05, bong: .7 });
  // vây ngực hình lửa hai bên (rồng rối nước không có chân)
  for (const [S, s] of [['T', 1], ['P', -1]]) { m.mieng('tay' + S, 'vang', [lua([s * .2, .72, .14], [s * .46, .62, .28], [s * .6, .74, .42], .085), lua([s * .2, .68, .12], [s * .44, .5, .3], [s * .56, .52, .46], .08)], { o: .024, k: .03, bong: .82 }); m.mieng('tay' + S, 'do', [lua([s * .2, .74, .17], [s * .42, .65, .32], [s * .53, .73, .42], .07), lua([s * .2, .66, .15], [s * .4, .52, .33], [s * .5, .53, .44], .066)], { o: .024, k: .03, bong: .7 }); }
  dauRoi(m, HY, HZ, lua, V);
  boAO(m, (a, b) => (b === 'nham' && a !== 'nham') || (a === 'nham' && b === 'mat'));
  m.diem = { cao: 1.84, tam: [0, .82, 0], mieng: [0, HY - .15, HZ + .4], tay: [.56, .60, .44], beo: .78 };
  return xuat(m, THU);
}

if (lam('roinuoc')) await lamTeu('roinuoc', 0);
if (lam('roinuoc1')) await lamTeu('roinuoc1', 1);
if (lam('roinuoc2')) await lamRong();
if (lam('rongroi')) { const m = new Mo('dc_rongroi', { non: .004, sai: .009, o: .034, mau: MAUR, nen: 0 }); m.khop('goc', null, [0, 0, 0]); dauRoi({ mieng: (k, ...r) => m.mieng('goc', ...r) }, .06, .26, lua, V); await xuat(m, THU); }
