// ===== Đạo cụ đất nặn mới (v2.5.6): đạo cụ riêng cho toàn bộ 6 loài mới + bổ sung các chiêu còn thiếu =====
// Chạy: node dao-la-3d/models/daocu_moi.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, la, tuy, khoet, guong } from '../tools/nan.mjs';

const LUOI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../luoi') + path.sep;
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);
const { sin, cos, PI } = Math;

const mk = (id, mau, o = {}) => {
  const m = new Mo(id, { mau, o: o.o || .034, k: o.k ?? .035, non: o.non ?? .004, bong: o.bong ?? .45, sai: o.sai || .011 });
  m.khop('goc', null, [0, 0, 0]);
  return m;
};

// ===== 1. TÀU ĐIỆN: chuông tàu, đường ray có tà vẹt, biển bến tàu =====
async function lamChuongTau() {
  const m = mk('dc_chuongtau', { dong: '#e8b63a', dong2: '#b07b1e', do: '#cf382c', thep: '#8ea2b2', sang: '#fff2a6' }, { bong: .82, sai: .0095 });
  const than = tien([0, .06, 0], [[.42, 0], [.38, .08], [.30, .28], [.26, .52], [.16, .66], [0, .70]], .015);
  m.mieng('goc', 'dong', [than, vong([0, .08, 0], .40, .05)], { k: .03, bong: .88 });
  m.mieng('goc', 'dong2', [vong([0, .74, 0], .09, .035, { xoay: [90, 0, 0] }), cau([0, .02, 0], .12), que([0, .02, 0], [0, .58, 0], .032)], { bong: .75 });
  m.mieng('goc', 'do', [day([[0, .82, 0], [.18, .92, .08], [.26, .74, .12]], [.036, .03, .026])], { bong: .35 });
  m.mieng('goc', 'sang', [cau([.18, .44, .22], [.06, .11, .04])], { k: 0, non: 0, sang: .55, vet: 0 });
  m.diem = { cao: .95, tam: [0, .42, 0], beo: .45 };
  await xuat(m, LUOI_DIR);
}

async function lamRay() {
  const m = mk('dc_ray', { go: '#6e4526', go2: '#4d2e17', thep: '#9fb4c4', sang: '#e4f3ff', su: '#ffe47a' }, { o: .036, sai: .012 });
  // 5 thanh tà vẹt gỗ nằm ngang
  for (let i = -2; i <= 2; i++) {
    const z = i * .42;
    m.mieng('goc', i % 2 ? 'go' : 'go2', [hop([0, .06, z], [.66, .06, .10], .02)], { non: .006, bong: .3 });
  }
  // 2 đường ray sắt sáng bóng chạy dọc Z + đinh chốt sáng
  for (const sx of [-.42, .42]) {
    m.mieng('goc', 'thep', [hop([sx, .15, 0], [.055, .055, 1.05], .015), hop([sx, .20, 0], [.07, .024, 1.06], .01)], { bong: .85 });
    m.mieng('goc', 'sang', [hop([sx, .225, 0], [.032, .012, 1.04], .008)], { sang: .35, bong: .95 });
    for (const z of [-.84, 0, .84]) m.mieng('goc', 'su', [cau([sx * 1.18, .12, z], .055)], { sang: .45, bong: .8 });
  }
  m.diem = { cao: .26, tam: [0, .12, 0], beo: .72 };
  await xuat(m, LUOI_DIR);
}

async function lamBienTau() {
  const m = mk('dc_bientau', { thep: '#586e7e', kem: '#f7efd8', do: '#cf342a', vang: '#f5c438', den: '#221c24' }, { o: .034, sai: .011 });
  // đế + cột sắt
  m.mieng('goc', 'thep', [tru([0, .06, 0], .26, .06, .02), que([0, .10, 0], [0, 1.48, 0], .052, .044), hop([0, .94, 0], [.42, .035, .035], .01)], { bong: .72 });
  m.mieng('goc', 'vang', [cau([0, 1.54, 0], .10), vong([0, 1.24, 0], .34, .038, { xoay: [90, 0, 0] })], { bong: .88, sang: .2 });
  // bảng tròn men đỏ-kem
  m.mieng('goc', 'do', [tru([0, 1.24, 0], .33, .042, .016, { xoay: [90, 0, 0] })], { bong: .65 });
  m.mieng('goc', 'kem', [tru([0, 1.24, 0], .24, .052, .012, { xoay: [90, 0, 0] }), hop([0, .88, 0], [.30, .14, .04], .02)], { bong: .55 });
  m.mieng('goc', 'den', [hop([0, 1.24, 0], [.14, .04, .11], .01), hop([0, .88, 0], [.20, .035, .052], .01)], { k: 0 });
  m.diem = { cao: 1.66, tam: [0, .86, 0], beo: .42 };
  await xuat(m, LUOI_DIR);
}

// ===== 2. PHỖNG ĐẤT: bức tường phỗng đất, quyền đất nung, cục đất sét đắp gai =====
async function lamTuongDat() {
  const m = mk('dc_tuongdat', { dat: '#b87246', dat2: '#8a4c2a', do: '#cf322a', vang: '#f5c43a', trang: '#f2e6cf' }, { o: .042, sai: .014 });
  // khối thành đất nung uốn nhẹ hình vòng cung chắn trước đội + tường răng cưa
  m.mieng('goc', 'dat', [
    hop([0, .48, 0], [1.18, .48, .22], .06),
    hop([-.82, 1.06, 0], [.24, .16, .20], .04),
    hop([0, 1.10, 0], [.30, .20, .21], .04),
    hop([.82, 1.06, 0], [.24, .16, .20], .04),
  ], { non: .008, bong: .32 });
  m.mieng('goc', 'dat2', [hop([0, .10, 0], [1.26, .10, .28], .03), hop([0, .92, 0], [1.22, .055, .25], .02)], { non: .006 });
  // huy hiệu mây cuộn dân gian đỏ-vàng chính giữa
  m.mieng('goc', 'do', [tru([0, .54, .18], .30, .055, .02, { xoay: [90, 0, 0] }), hop([0, .92, .19], [1.05, .04, .04], .01)], { bong: .55 });
  m.mieng('goc', 'vang', [
    vong([0, .54, .23], .26, .042, { xoay: [90, 0, 0] }),
    cau([0, .54, .25], .095),
    vong([-.48, .54, .22], .11, .03, { xoay: [90, 0, 0] }),
    vong([.48, .54, .22], .11, .03, { xoay: [90, 0, 0] }),
  ], { bong: .82, sang: .25 });
  m.mieng('goc', 'trang', [vong([0, .54, .24], .16, .024, { xoay: [90, 0, 0] })], { k: 0 });
  m.diem = { cao: 1.34, tam: [0, .62, 0], beo: 1.25 };
  await xuat(m, LUOI_DIR);
}

async function lamQuyen() {
  const m = mk('dc_quyen', { sanh: '#b05a36', sanh2: '#78361c', do: '#d92836', vang: '#ffd452' }, { o: .03, sai: .0095 });
  // cổ tay đất sành + băng vải võ đỏ quấn chặt có đuôi bay
  m.mieng('goc', 'sanh2', [tru([0, .40, -.44], .19, .22, .03, { xoay: [90, 0, 0] })], { bong: .48 });
  m.mieng('goc', 'do', [
    vong([0, .40, -.26], .21, .065, { xoay: [90, 0, 0] }),
    day([[.20, .38, -.26], [.36, .24, -.46], [.30, .14, -.66]], [.048, .038, .022]),
    day([[-.20, .38, -.26], [-.34, .28, -.48]], [.042, .024]),
  ], { bong: .52 });
  // lòng bàn tay + 4 ngón cuộn tách đốt rõ rệt + ngón cái ép chéo phía dưới
  m.mieng('goc', 'sanh', [
    hop([0, .44, -.02], [.30, .24, .20], .09),
    // 4 ngón tay cuộn tròn nhô ra phía trước (+Z) tách đốt rõ ràng
    que([-.24, .56, .16], [-.24, .36, .28], .092, .082),
    que([-.08, .59, .18], [-.08, .36, .31], .095, .085),
    que([.08, .59, .18], [.08, .36, .31], .095, .085),
    que([.24, .55, .15], [.24, .37, .27], .088, .078),
    // ngón cái quắp ngang che dưới các đốt ngón
    day([[-.32, .34, .06], [-.24, .24, .28], [.04, .25, .36]], [.095, .092, .082]),
  ], { k: .028, non: .005, bong: .58 });
  // đường rạn đất nung phát sáng vàng-đỏ trên mu nắm đấm
  m.mieng('goc', 'vang', [
    day([[-.24, .65, .04], [-.06, .71, .16], [.12, .67, .08], [.25, .62, .16]], .03),
    cau([-.08, .60, .24], .042), cau([.08, .60, .24], .042),
  ], { sang: .9, bong: .92 });
  m.diem = { cao: .78, tam: [0, .44, .04], beo: .52 };
  await xuat(m, LUOI_DIR);
}

async function lamCucDat() {
  const m = mk('dc_cucdat', { dat: '#b47244', dat2: '#7a4828', gai: '#f5dab0', do: '#cf342a' }, { o: .032, sai: .01 });
  // tảng đất sét đắp góc cạnh + mảng đất sẫm
  m.mieng('goc', 'dat', [
    cau([0, .34, 0], [.34, .30, .32]),
    cau([.22, .42, .14], [.20, .18, .18]),
    cau([-.22, .36, -.10], [.21, .19, .19]),
    cau([.04, .22, -.20], [.22, .18, .18]),
  ], { k: .05, non: .012, bong: .34 });
  m.mieng('goc', 'dat2', [cau([-.12, .18, .16], [.22, .15, .20]), cau([.18, .20, -.14], [.20, .14, .18])], { k: .04, non: .01 });
  // 7 gai đất nung to nhọn tủa mạnh ra xung quanh
  for (const [dx, dy, dz] of [
    [0, .82, 0], [.52, .56, .20], [-.52, .56, .20],
    [.24, .58, -.48], [-.24, .58, -.48], [.44, .26, .42], [-.44, .26, .42],
  ]) {
    m.mieng('goc', 'gai', [que([dx * .3, .36, dz * .3], [dx, dy, dz], .105, .016)], { bong: .6 });
  }
  m.mieng('goc', 'do', [cau([0, .54, .28], .07), cau([.28, .48, -.06], .06)], { sang: .35 });
  m.diem = { cao: .84, tam: [0, .40, 0], beo: .54 };
  await xuat(m, LUOI_DIR);
}

// ===== 3. RỐI NƯỚC: quạt đỏ thuỷ đình, mành thuỷ đình, đầu rồng rối nước, thanh giật dây =====
async function lamQuatDo() {
  const m = mk('dc_quatdo', { do: '#d62e24', vang: '#f7ca3e', tre: '#9e6228', ngoc: '#3cc8d6' }, { o: .03, sai: .0095 });
  // 5 nan tre xoè hình chữ V rộng rõ ràng
  const nan = [[-.64, .70], [-.34, .88], [0, .94], [.34, .88], [.64, .70]];
  m.mieng('goc', 'tre', [
    ...nan.map(([x, y]) => que([0, .04, 0], [x, y, 0], .028, .018)),
    cau([0, .06, 0], .062),
  ], { k: .018, bong: .42 });
  // phần giấy quạt hình nan quạt xoè cao (chừa khoảng nan tre ở đáy để thấy rõ chữ V)
  const phan = [[-.58, .66], [-.30, .82], [0, .88], [.30, .82], [.58, .66]];
  m.mieng('goc', 'do', phan.map(([x, y]) => la([x * .34, .06 + (y - .06) * .34, 0], [x, y, 0], .18, .032, { phap: [0, 0, 1] })), { k: .035, bong: .55 });
  // viền cong vàng trên mép quạt + sóng ngọc giữa tán quạt
  m.mieng('goc', 'vang', [
    day([[-.62, .68, .035], [-.34, .86, .042], [0, .92, .045], [.34, .86, .042], [.62, .68, .035]], .028),
  ], { bong: .88, sang: .22 });
  m.mieng('goc', 'ngoc', [
    day([[-.32, .56, .045], [-.14, .65, .048], [0, .56, .048], [.14, .65, .048], [.32, .56, .045]], .03),
  ], { sang: .45, bong: .8 });
  m.diem = { cao: .96, tam: [0, .50, 0], beo: .68 };
  await xuat(m, LUOI_DIR);
}

async function lamManThuyDinh() {
  const m = mk('dc_manthuydinh', { ngoi: '#c9442e', vang: '#f5c43a', tre: '#d8b468', tre2: '#9a7432', do: '#b52222', go: '#5c2d1c' }, { o: .042, sai: .015 });
  // mái ngói cong hai đầu kiểu Thuỷ Đình
  m.mieng('goc', 'ngoi', [
    hop([0, 1.48, 0], [.96, .14, .28], .05),
    day([[-1.08, 1.56, 0], [-.78, 1.46, 0], [0, 1.44, 0], [.78, 1.46, 0], [1.08, 1.56, 0]], [.06, .12, .14, .12, .06]),
  ], { k: .05, bong: .48 });
  m.mieng('goc', 'vang', [
    cau([0, 1.70, 0], [.14, .11, .11]),
    cau([-1.10, 1.60, 0], .075),
    cau([1.10, 1.60, 0], .075),
    hop([0, 1.32, .04], [.90, .05, .10], .02),
  ], { bong: .85, sang: .25 });
  // hai cột gỗ sơn son hai bên
  for (const sx of [-.82, .82]) m.mieng('goc', 'go', [que([sx, .05, 0], [sx, 1.38, 0], .065)], { bong: .45 });
  // tấm mành tre rủ kín giữa khung + diềm đỏ vàng trên
  m.mieng('goc', 'tre', [hop([0, .68, 0], [.76, .60, .06], .025)], { non: .006 });
  for (let i = 0; i < 6; i++) {
    const y = .20 + i * .19;
    m.mieng('goc', 'tre2', [hop([0, y, .045], [.75, .022, .028], .008)], { k: 0 });
  }
  m.mieng('goc', 'do', [hop([0, 1.20, .06], [.78, .12, .05], .02), hop([0, .10, .04], [.78, .05, .05], .02)], { bong: .52 });
  m.diem = { cao: 1.82, tam: [0, .86, 0], beo: 1.15 };
  await xuat(m, LUOI_DIR);
}

async function lamDauRong() {
  const m = mk('dc_daurong', { do: '#d62a24', vang: '#f7c636', ngoc: '#36c2d8', trang: '#fffdf2', den: '#1c1218' }, { o: .036, sai: .011 });
  // khối đầu rồng gỗ sơn son + hàm trên + hàm dưới há rộng phun nước
  m.mieng('goc', 'do', [
    cau([0, .60, -.04], [.36, .34, .38]),
    hop([0, .64, .34], [.24, .14, .28], .09),
    hop([0, .34, .28], [.20, .10, .24], .07),
    cau([0, .74, .56], [.16, .12, .10]), // mũi rồng hếch
  ], { k: .06, bong: .62 });
  // bờm rồng, sừng, râu uốn lượn sơn vàng kim
  m.mieng('goc', 'vang', [
    day([[0, .86, -.10], [0, 1.06, -.36], [0, .92, -.56]], [.14, .11, .06]),
    day([[.20, .88, -.06], [.34, 1.16, -.28]], [.065, .022]),
    day([[-.20, .88, -.06], [-.34, 1.16, -.28]], [.065, .022]),
    day([[.22, .64, .52], [.46, .58, .38], [.54, .74, .06]], [.04, .032, .02]),
    day([[-.22, .64, .52], [-.46, .58, .38], [-.54, .74, .06]], [.04, .032, .02]),
    vong([0, .58, -.40], .26, .08, { xoay: [90, 0, 0] }),
  ], { k: .03, bong: .88, sang: .2 });
  // đôi mắt sáng rực + nanh trắng + viên ngọc nước trong miệng
  for (const sx of [-.24, .24]) {
    m.mieng('goc', 'trang', [cau([sx, .74, .22], .09)], { k: 0, bong: .95, sang: .3 });
    m.mieng('goc', 'den', [cau([sx * 1.08, .74, .29], .048)], { k: 0, bong: 1 });
    m.mieng('goc', 'trang', [que([sx * .65, .52, .48], [sx * .65, .38, .48], .034, .012)], { k: 0 });
  }
  m.mieng('goc', 'ngoc', [cau([0, .48, .38], .13)], { sang: .75, bong: .95 });
  m.diem = { cao: 1.2, tam: [0, .60, .06], beo: .64 };
  await xuat(m, LUOI_DIR);
}

async function lamDayRoi() {
  const m = mk('dc_dayroi', { go: '#8c542b', do: '#cf342a', via: '#9888ff', trang: '#eef2ff' }, { o: .032, sai: .01 });
  // thanh chữ thập điều khiển rối sơn son + 4 sợi dây ánh vía rủ xuống
  m.mieng('goc', 'go', [hop([0, 1.12, 0], [.52, .05, .055], .018), hop([0, 1.12, 0], [.055, .05, .52], .018)], { bong: .48 });
  m.mieng('goc', 'do', [cau([0, 1.16, 0], .095)], { bong: .6 });
  for (const [x, z] of [[.44, 0], [-.44, 0], [0, .44], [0, -.44]]) {
    m.mieng('goc', 'via', [que([x, 1.08, z], [x * .55, .06, z * .55], .024, .018)], { sang: .85 });
    m.mieng('goc', 'trang', [cau([x * .55, .06, z * .55], .055)], { sang: .95 });
  }
  m.diem = { cao: 1.26, tam: [0, .64, 0], beo: .54 };
  await xuat(m, LUOI_DIR);
}

// ===== 4. SIÊU THUỐC: chén thuốc đắng, bếp than hồng, thang thuốc bắc, đống bã thuốc độc =====
async function lamChenThuoc() {
  const m = mk('dc_chenthuoc', { gom: '#f2ead8', lam: '#2f6a96', nuoc: '#68268c', xanh: '#8ae84e' }, { o: .03, sai: .0095 });
  const bat = tien([0, .02, 0], [[.18, 0], [.20, .06], [.34, .16], [.42, .34], [.44, .42], [.36, .42], [.32, .24], [.14, .12], [0, .12]], .015);
  m.mieng('goc', 'gom', [bat], { bong: .68 });
  m.mieng('goc', 'lam', [vong([0, .38, 0], .425, .026), vong([0, .20, 0], .34, .022)], { bong: .72 });
  // mặt nước thuốc tím đậm + bong bóng xanh lục nổi
  m.mieng('goc', 'nuoc', [tru([0, .33, 0], .36, .042, .012)], { bong: .9, sang: .28 });
  m.mieng('goc', 'xanh', [cau([.12, .38, .08], .075), cau([-.14, .37, -.06], .06), cau([.02, .40, -.14], .048)], { sang: .65, bong: .9 });
  m.diem = { cao: .48, tam: [0, .24, 0], beo: .46 };
  await xuat(m, LUOI_DIR);
}

async function lamBepThan() {
  const m = mk('dc_bepthan', { dat: '#b85c38', dat2: '#7a3820', than: '#2a2224', hong: '#ff6418', vang: '#ffd44a' }, { o: .034, sai: .011 });
  const lo = tien([0, 0, 0], [[.36, 0], [.40, .14], [.42, .46], [.44, .56], [.34, .56], [.32, .28], [0, .28]], .018);
  m.mieng('goc', 'dat', [lo], { non: .008, bong: .3 });
  // 3 đầu ông táo nhô lên trên vành bếp
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094;
    m.mieng('goc', 'dat2', [cau([sin(a) * .36, .62, cos(a) * .36], [.085, .10, .085])], { bong: .32 });
  }
  // cửa lò dưới + than tổ ong cháy rực
  m.mieng('goc', 'than', [tru([0, .42, 0], .30, .09, .02)], { non: .006 });
  m.mieng('goc', 'hong', [
    cau([0, .50, 0], [.25, .09, .25]),
    hop([0, .16, .38], [.14, .10, .06], .02),
  ], { sang: .85 });
  m.mieng('goc', 'vang', [cau([.08, .55, .06], .08), cau([-.09, .54, -.04], .07)], { sang: 1.0 });
  m.diem = { cao: .72, tam: [0, .36, 0], beo: .46 };
  await xuat(m, LUOI_DIR);
}

async function lamThuocBac() {
  const m = mk('dc_thuocbac', { do: '#d9362c', giay: '#f5e2ba', day: '#f2ca4e', la: '#4aa844', la2: '#8ee05e', cu: '#c98e4c' }, { o: .032, sai: .01 });
  // gói thang thuốc giấy đỏ buộc dây vàng
  m.mieng('goc', 'do', [hop([0, .34, 0], [.34, .26, .24], .08)], { bong: .42 });
  m.mieng('goc', 'giay', [hop([0, .34, 0], [.22, .27, .25], .04)], { k: .02 });
  m.mieng('goc', 'day', [
    vong([0, .34, 0], .31, .03, { xoay: [0, 0, 90] }),
    vong([0, .34, 0], .30, .03, { xoay: [90, 0, 0] }),
    cau([0, .34, .28], .06),
  ], { bong: .7 });
  // cụm lá thảo mộc xanh + củ gừng thò ra trên gói thuốc
  m.mieng('goc', 'la', [
    la([-.10, .52, 0], [-.38, .92, .08], .14, .035, { phap: [0, 0, 1] }),
    la([.10, .52, 0], [.38, .90, -.06], .14, .035, { phap: [0, 0, 1] }),
  ], { bong: .48 });
  m.mieng('goc', 'la2', [la([0, .54, 0], [0, .98, .05], .15, .035, { phap: [0, 0, 1] })], { sang: .25, bong: .55 });
  m.mieng('goc', 'cu', [cau([.22, .60, .14], [.10, .07, .07]), cau([.32, .64, .18], .065)], { k: .03 });
  m.diem = { cao: 1.0, tam: [0, .48, 0], beo: .44 };
  await xuat(m, LUOI_DIR);
}

async function lamBaThuoc() {
  const m = mk('dc_bathuoc', { ba: '#4e2a5c', doc: '#9836cf', xanh: '#a8ff4e', re: '#6e4c36' }, { o: .036, sai: .012 });
  // đống bã thuốc đắng sền sệt + rễ cây + bong bóng độc xanh tím
  m.mieng('goc', 'ba', [
    cau([0, .22, 0], [.56, .26, .52]),
    cau([.22, .32, .14], [.28, .22, .26]),
    cau([-.20, .30, -.12], [.30, .24, .26]),
  ], { k: .10, non: .012, bong: .65 });
  m.mieng('goc', 're', [
    day([[-.44, .18, .22], [-.18, .44, .08], [.12, .52, -.12]], .045),
    day([[.40, .16, -.16], [.14, .42, .16], [-.10, .46, .30]], .042),
  ], { non: .006 });
  m.mieng('goc', 'doc', [cau([0, .46, 0], .17), cau([.28, .38, -.16], .12), cau([-.30, .36, .18], .13)], { sang: .55, bong: .9 });
  m.mieng('goc', 'xanh', [cau([.10, .56, .08], .095), cau([-.16, .52, -.10], .08), cau([.32, .28, .24], .075)], { sang: .85, bong: .95 });
  m.diem = { cao: .66, tam: [0, .30, 0], beo: .6 };
  await xuat(m, LUOI_DIR);
}

// ===== 5. THÙNG KEM DẠO: kèn bóp te te, chùm que kem, núi đá bào, ống kem đá muối =====
async function lamKenKem() {
  const m = mk('dc_kenkem', { bong: '#e0342b', dong: '#f5c23b', dong2: '#c48d1e', bang: '#68e2ff' }, { o: .03, sai: .0095 });
  // quả bóng cao su đỏ phía sau (-Z)
  m.mieng('goc', 'bong', [cau([0, .34, -.34], [.20, .20, .24])], { bong: .58 });
  // loa kèn đồng loe ra phía trước (+Z)
  const loa = tien([0, .34, -.12], [[.055, 0], [.065, .24], [.12, .42], [.24, .56], [.30, .62], [.26, .64], [.18, .54], [.06, .28], [0, .22]], .012);
  // xoay tien (trục Y) sang trục +Z bằng cách dựng vòng thủ công quanh Z
  m.mieng('goc', 'dong', [
    que([0, .34, -.14], [0, .34, .24], .062, .085),
    tru([0, .34, .34], .12, .14, .02, { xoay: [90, 0, 0], r2: .24 }),
    vong([0, .34, .46], .24, .052, { xoay: [90, 0, 0] }),
  ], { k: .05, bong: .88 });
  m.mieng('goc', 'dong2', [vong([0, .34, -.10], .08, .03, { xoay: [90, 0, 0] })], { bong: .8 });
  m.mieng('goc', 'bang', [cau([0, .34, .46], [.16, .16, .06])], { sang: .75, bong: .95 });
  m.diem = { cao: .64, tam: [0, .34, .08], beo: .48 };
  await xuat(m, LUOI_DIR);
}

async function lamQueKem() {
  const m = mk('dc_quekem', { que: '#e3c088', com: '#6ed462', dau: '#ff7096', dauX: '#f7dc5c', tuyet: '#e8fbff' }, { o: .03, sai: .0095 });
  const ds = [[-.26, 'com', 18], [0, 'dau', 0], [.26, 'dauX', -18]];
  for (const [x, mau, ang] of ds) {
    m.mieng('goc', 'que', [hop([x * .6, .16, 0], [.038, .18, .02], .01, { xoay: [0, 0, ang] })], { bong: .3 });
    m.mieng('goc', mau, [hop([x, .58, 0], [.12, .26, .07], .05, { xoay: [0, 0, ang] })], { bong: .55 });
  }
  m.mieng('goc', 'tuyet', [cau([0, .86, 0], [.18, .08, .09]), cau([-.24, .78, .02], .08), cau([.24, .78, -.02], .08)], { sang: .45, bong: .85 });
  m.diem = { cao: .96, tam: [0, .50, 0], beo: .46 };
  await xuat(m, LUOI_DIR);
}

async function lamDaBao() {
  const m = mk('dc_dabao', { tuyet: '#effcff', bang: '#52d6fa', bang2: '#2296cc', tinh: '#c8f8ff' }, { o: .04, sai: .013 });
  // khối núi đá bào khổng lồ với các mỏm băng sắc nhọn
  m.mieng('goc', 'tuyet', [
    cau([0, .34, 0], [.76, .42, .72]),
    cau([0, .74, 0], [.46, .42, .44]),
    cau([0, 1.12, 0], [.20, .28, .20]),
  ], { k: .10, non: .012, bong: .65 });
  // các tinh thể băng xanh cắm tua tủa quanh núi đá
  for (const [x, y, z, tx, ty, tz] of [
    [.58, .30, .28, .92, .68, .44], [-.56, .34, .24, -.90, .72, .38],
    [.34, .44, -.48, .58, .88, -.78], [-.38, .40, -.46, -.66, .84, -.72],
    [0, 1.05, 0, .04, 1.56, .04],
  ]) {
    m.mieng('goc', 'bang', [que([x * .5, y, z * .5], [tx, ty, tz], .14, .02)], { bong: .9, sang: .4 });
  }
  m.mieng('goc', 'bang2', [vong([0, .14, 0], .72, .12)], { bong: .75 });
  m.mieng('goc', 'tinh', [cau([.26, .86, .24], .10), cau([-.24, .78, .28], .09)], { sang: .75, bong: .95 });
  m.diem = { cao: 1.58, tam: [0, .64, 0], beo: .92 };
  await xuat(m, LUOI_DIR);
}

async function lamOngKem() {
  const m = mk('dc_ongkem', { inox: '#d6e6f2', inox2: '#8ca6ba', bang: '#4ad4fa', tuyet: '#f4feff', go: '#c98e4c' }, { o: .03, sai: .0095 });
  // ống inox dài như mũi tên băng có mũi nhọn & vòng băng muối
  m.mieng('goc', 'go', [que([0, .42, -.58], [0, .42, -.34], .055)], { bong: .38 });
  m.mieng('goc', 'inox', [tru([0, .42, .02], .14, .36, .025, { xoay: [90, 0, 0] }), que([0, .42, .36], [0, .42, .74], .14, .018)], { k: .02, bong: .92 });
  m.mieng('goc', 'inox2', [vong([0, .42, -.32], .15, .035, { xoay: [90, 0, 0] }), vong([0, .42, .34], .15, .032, { xoay: [90, 0, 0] })], { bong: .88 });
  // gai băng muối kết quanh ống
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3;
    m.mieng('goc', 'bang', [que([cos(a) * .12, .42 + sin(a) * .12, .12], [cos(a) * .30, .42 + sin(a) * .30, -.06], .055, .012)], { sang: .55, bong: .95 });
  }
  m.mieng('goc', 'tuyet', [cau([0, .42, .56], [.09, .09, .14])], { sang: .65, bong: .9 });
  m.diem = { cao: .74, tam: [0, .42, .06], beo: .64 };
  await xuat(m, LUOI_DIR);
}

// ===== 6. MẶT NẠ: mặt cười giấy bồi, mặt dữ tuồng cổ, trống lân, quạt ông địa =====
async function lamMatCuoi() {
  const m = mk('dc_matcuoi', { giay: '#f8f0df', do: '#de3a2c', vang: '#f5c63a', den: '#22161c', trang: '#ffffff' }, { o: .032, sai: .0095 });
  m.mieng('goc', 'giay', [cau([0, .52, 0], [.44, .46, .24])], { bong: .42 });
  // mắt cong cười + hai má đỏ + miệng cười rộng + tua lụa đỏ
  for (const sx of [-.18, .18]) {
    m.mieng('goc', 'den', [day([[sx - .08, .58, .20], [sx, .64, .23], [sx + .08, .58, .20]], .025)], { k: 0 });
    m.mieng('goc', 'do', [cau([sx * 1.55, .44, .18], [.09, .07, .05])], { k: 0, bong: .55 });
  }
  m.mieng('goc', 'do', [
    day([[-.18, .38, .19], [0, .28, .24], [.18, .38, .19]], [.03, .05, .03]),
    cau([0, .86, .10], [.14, .09, .09]),
    day([[.42, .50, 0], [.58, .34, -.04], [.50, .14, .04]], [.045, .04, .026]),
    day([[-.42, .50, 0], [-.58, .34, -.04], [-.50, .14, .04]], [.045, .04, .026]),
  ], { bong: .5 });
  m.mieng('goc', 'vang', [vong([0, .52, -.04], .45, .035, { xoay: [90, 0, 0] })], { bong: .85, sang: .25 });
  m.diem = { cao: 1.0, tam: [0, .52, 0], beo: .56 };
  await xuat(m, LUOI_DIR);
}

async function lamMatDu() {
  const m = mk('dc_matdu', { dem: '#201830', trang: '#f5efe2', do: '#e02828', vang: '#ffd042', tim: '#b87cff' }, { o: .034, sai: .01 });
  // mặt nạ Tuồng dữ chia mảng đen-trắng + vệt đỏ dữ dằn
  m.mieng('goc', 'trang', [cau([-.14, .58, 0], [.32, .50, .24])], { bong: .5 });
  m.mieng('goc', 'dem', [cau([.14, .58, 0], [.32, .50, .24])], { bong: .6 });
  m.mieng('goc', 'do', [
    day([[-.40, .50, .14], [-.18, .38, .23], [0, .48, .25], [.18, .38, .23], [.40, .50, .14]], [.045, .06, .05, .06, .045]),
    cau([0, 1.12, .12], .09),
  ], { bong: .65, sang: .2 });
  // mày xếch sắc + mắt rực tím/vàng + 2 nanh trắng nhọn + 2 cọng lông trĩ vút cao
  m.mieng('goc', 'vang', [
    que([.06, .70, .24], [.34, .82, .15], .032),
    que([-.06, .70, .24], [-.34, .82, .15], .032),
    hop([0, 1.08, 0], [.26, .12, .18], .04),
    day([[.14, 1.14, 0], [.46, 1.44, -.06], [.76, 1.24, -.04]], [.035, .026, .016]),
    day([[-.14, 1.14, 0], [-.46, 1.44, -.06], [-.76, 1.24, -.04]], [.035, .026, .016]),
  ], { bong: .88, sang: .3 });
  m.mieng('goc', 'tim', [cau([.18, .64, .21], [.088, .088, .05])], { sang: .95 });
  m.mieng('goc', 'vang', [cau([-.18, .64, .21], [.088, .088, .05])], { sang: .95 });
  m.mieng('goc', 'trang', [
    que([-.10, .34, .22], [-.10, .20, .23], .032, .012),
    que([.10, .34, .22], [.10, .20, .23], .032, .012),
  ], { k: 0 });
  m.diem = { cao: 1.48, tam: [0, .64, 0], beo: .72 };
  await xuat(m, LUOI_DIR);
}

async function lamTrongLan() {
  const m = mk('dc_tronglan', { do: '#d62824', da: '#f5e6c4', vang: '#f7c83a', go: '#7a4822' }, { o: .034, sai: .011 });
  // tang trống phình đỏ + mặt trống da kem + đinh tán vàng + 2 dùi trống bắt chéo
  m.mieng('goc', 'do', [cau([0, .46, 0], [.46, .46, .34])], { bong: .58 });
  m.mieng('goc', 'da', [tru([0, .46, 0], .38, .32, .025, { xoay: [90, 0, 0] })], { bong: .42 });
  m.mieng('goc', 'vang', [
    vong([0, .46, .30], .39, .036, { xoay: [90, 0, 0] }),
    vong([0, .46, -.30], .39, .036, { xoay: [90, 0, 0] }),
    cau([0, .46, .34], [.14, .14, .03]),
  ], { bong: .88, sang: .2 });
  m.mieng('goc', 'go', [
    que([-.34, .88, .38], [.26, .20, .38], .034, .026),
    que([.34, .88, .38], [-.26, .20, .38], .034, .026),
  ], { bong: .45 });
  m.diem = { cao: .94, tam: [0, .46, 0], beo: .52 };
  await xuat(m, LUOI_DIR);
}

async function lamQuatDia() {
  const m = mk('dc_quatdia', { la: '#f2dd9b', vien: '#d63228', vang: '#f7c638', can: '#8c5426' }, { o: .032, sai: .01 });
  m.mieng('goc', 'can', [que([0, .02, 0], [0, .52, 0], .042, .034), cau([0, .04, 0], .06)], { bong: .4 });
  m.mieng('goc', 'la', [cau([0, .64, 0], [.46, .42, .07])], { bong: .42 });
  m.mieng('goc', 'vien', [vong([0, .64, 0], .44, .052, { xoay: [90, 0, 0] })], { bong: .55 });
  m.mieng('goc', 'vang', [cau([0, .64, .06], [.18, .18, .04]), vong([0, .64, .05], .28, .026, { xoay: [90, 0, 0] })], { bong: .85, sang: .28 });
  m.diem = { cao: 1.12, tam: [0, .58, 0], beo: .52 };
  await xuat(m, LUOI_DIR);
}

// ===== 7. BỔ SUNG ĐẠO CỤ CHO CÁC CHIÊU CŨ ĐỂ MỌI CHIÊU ĐỀU ĐỘC NHẤT =====
async function lamDongXu() {
  const m = mk('dc_dongxu', { vang: '#f7c638', vang2: '#c98e1a', sang: '#fff6b8' }, { o: .028, sai: .009 });
  const dia = tru([0, .42, 0], .38, .048, .015, { xoay: [90, 0, 0] });
  const lo = Object.assign(hop([0, .42, 0], [.12, .12, .14], .01), { khoet: 1, k: .01 });
  m.mieng('goc', 'vang', [dia, lo], { bong: .92, sang: .2 });
  m.mieng('goc', 'vang2', [vong([0, .42, 0], .37, .046, { xoay: [90, 0, 0] })], { bong: .88 });
  m.mieng('goc', 'sang', [cau([.18, .58, .05], .045)], { sang: .85 });
  m.diem = { cao: .84, tam: [0, .42, 0], beo: .42 };
  await xuat(m, LUOI_DIR);
}

async function lamHatLac() {
  const m = mk('dc_hatlac', { vo: '#dfb06e', vo2: '#a8783e', nhan: '#e85a3a', sang: '#ffd86b' }, { o: .03, sai: .0095 });
  m.mieng('goc', 'vo', [cau([-.16, .34, 0], [.20, .18, .17]), cau([.16, .34, 0], [.20, .18, .17])], { k: .06, non: .008 });
  m.mieng('goc', 'vo2', [vong([0, .34, 0], .14, .035, { xoay: [0, 0, 90] })], { k: .02 });
  m.mieng('goc', 'nhan', [cau([-.08, .56, .08], [.11, .14, .10]), cau([.14, .54, -.06], [.11, .14, .10])], { bong: .65 });
  m.mieng('goc', 'sang', [cau([0, .46, 0], .08)], { sang: .85 });
  m.diem = { cao: .74, tam: [0, .38, 0], beo: .42 };
  await xuat(m, LUOI_DIR);
}

async function lamSungSet() {
  const m = mk('dc_sungset', { vang: '#ffd42a', trang: '#fffbe6', xanh: '#5ea8ff' }, { o: .03, sai: .0095 });
  // cặp sừng sét cong đối xứng + lõi tia sét xanh trắng
  for (const sx of [-1, 1]) {
    m.mieng('goc', 'vang', [day([[sx * .14, .14, 0], [sx * .40, .36, .04], [sx * .48, .72, .08], [sx * .28, 1.04, .04]], [.09, .085, .062, .022])], { sang: .75, bong: .9 });
  }
  m.mieng('goc', 'trang', [day([[-.30, .74, .06], [-.06, .62, .08], [.08, .82, .08], [.30, .72, .06]], .036)], { sang: 1.0 });
  m.mieng('goc', 'xanh', [cau([0, .34, 0], .16)], { sang: .85 });
  m.diem = { cao: 1.08, tam: [0, .54, 0], beo: .54 };
  await xuat(m, LUOI_DIR);
}

async function lamTre() {
  const m = mk('dc_tre', { tre: '#52a83e', tre2: '#357828', do: '#d93228', vang: '#f7ca3e' }, { o: .036, sai: .012 });
  // 3 đốt tre xanh đứng thành luỹ + bùa đỏ cây nêu treo đỉnh
  for (const [x, z, h] of [[-.26, .06, 1.32], [0, -.06, 1.56], [.26, .08, 1.24]]) {
    m.mieng('goc', 'tre', [que([x, .04, z], [x, h, z], .092, .078)], { bong: .5 });
    for (const y of [.42, .84, 1.18]) if (y < h) m.mieng('goc', 'tre2', [vong([x, y, z], .095, .024)], { k: .01 });
  }
  m.mieng('goc', 'do', [hop([.18, 1.34, .12], [.16, .20, .04], .015), que([0, 1.50, -.04], [.22, 1.52, .12], .024)], { bong: .55 });
  m.mieng('goc', 'vang', [cau([.18, 1.34, .16], .06)], { sang: .45 });
  m.diem = { cao: 1.62, tam: [0, .78, 0], beo: .48 };
  await xuat(m, LUOI_DIR);
}

async function lamAmNuoc() {
  const m = mk('dc_amnuoc', { do: '#cf382c', vang: '#f2c84a', trang: '#eef9ff', nuoc: '#4ab8f5' }, { o: .032, sai: .01 });
  // thân phích nước Rạng Đông hoa văn + luồng nước sôi nghiêng từ miệng
  m.mieng('goc', 'do', [tru([0, .42, 0], .22, .34, .03)], { bong: .65 });
  m.mieng('goc', 'vang', [vong([0, .76, 0], .21, .04), vong([0, .10, 0], .22, .04), hop([-.26, .46, 0], [.06, .22, .06], .02)], { bong: .75 });
  m.mieng('goc', 'nuoc', [day([[0, .82, .06], [0, .96, .26], [0, .80, .54]], [.08, .09, .06])], { sang: .45, bong: .9 });
  m.mieng('goc', 'trang', [cau([0, 1.02, .18], .11), cau([.10, 1.12, .24], .08)], { sang: .5 });
  m.diem = { cao: 1.2, tam: [0, .56, .08], beo: .44 };
  await xuat(m, LUOI_DIR);
}

async function lamButMuc() {
  const m = mk('dc_butmuc', { muc: '#1a1428', tim: '#6248a8', da: '#4e4c56', trang: '#e6e0ff' }, { o: .034, sai: .011 });
  // nghiên mực đá + vệt giọt mực bắn tung
  m.mieng('goc', 'da', [hop([0, .14, 0], [.44, .12, .34], .04)], { bong: .48 });
  m.mieng('goc', 'muc', [
    cau([0, .30, 0], [.30, .14, .24]),
    day([[0, .34, 0], [.18, .66, .14], [.30, .88, .22]], [.11, .08, .045]),
    day([[0, .34, 0], [-.20, .62, -.10], [-.34, .82, -.14]], [.10, .07, .04]),
  ], { k: .04, bong: .92 });
  m.mieng('goc', 'tim', [cau([.28, .88, .22], .08), cau([-.32, .82, -.14], .075), cau([0, .76, .04], .10)], { sang: .55, bong: .95 });
  m.mieng('goc', 'trang', [cau([.04, .82, .08], .045)], { sang: .85 });
  m.diem = { cao: .96, tam: [0, .44, 0], beo: .5 };
  await xuat(m, LUOI_DIR);
}

async function lamAnten() {
  const m = mk('dc_anten', { de: '#3a3c48', thep: '#c2d4e2', dien: '#ffd838', tim: '#9872ff' }, { o: .03, sai: .01 });
  m.mieng('goc', 'de', [cau([0, .12, 0], [.26, .14, .22])], { bong: .55 });
  m.mieng('goc', 'thep', [
    que([-.08, .20, 0], [-.52, 1.02, 0], .032, .02),
    que([.08, .20, 0], [.52, 1.02, 0], .032, .02),
    cau([-.52, 1.04, 0], .06),
    cau([.52, 1.04, 0], .06),
  ], { bong: .88 });
  m.mieng('goc', 'dien', [day([[-.44, .92, 0], [-.14, .76, .08], [.14, .94, -.06], [.44, .88, 0]], .034)], { sang: .95 });
  m.mieng('goc', 'tim', [vong([0, .68, 0], .38, .028)], { sang: .7 });
  m.diem = { cao: 1.12, tam: [0, .58, 0], beo: .56 };
  await xuat(m, LUOI_DIR);
}

const DS = {
  dc_chuongtau: lamChuongTau, dc_ray: lamRay, dc_bientau: lamBienTau,
  dc_tuongdat: lamTuongDat, dc_quyen: lamQuyen, dc_cucdat: lamCucDat,
  dc_quatdo: lamQuatDo, dc_manthuydinh: lamManThuyDinh, dc_daurong: lamDauRong, dc_dayroi: lamDayRoi,
  dc_chenthuoc: lamChenThuoc, dc_bepthan: lamBepThan, dc_thuocbac: lamThuocBac, dc_bathuoc: lamBaThuoc,
  dc_kenkem: lamKenKem, dc_quekem: lamQueKem, dc_dabao: lamDaBao, dc_ongkem: lamOngKem,
  dc_matcuoi: lamMatCuoi, dc_matdu: lamMatDu, dc_tronglan: lamTrongLan, dc_quatdia: lamQuatDia,
  dc_dongxu: lamDongXu, dc_hatlac: lamHatLac, dc_sungset: lamSungSet,
  dc_tre: lamTre, dc_amnuoc: lamAmNuoc, dc_butmuc: lamButMuc, dc_anten: lamAnten,
};
for (const [k, fn] of Object.entries(DS)) if (lam(k)) await fn();
