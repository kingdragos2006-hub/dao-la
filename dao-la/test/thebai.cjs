// Kiểm tra đợt cập nhật Đông Ấm: 78 hình thái động riêng, 2 nhánh ngang nhau, kho thú trong Hành trang, nút Bắt đầu giữa màn, xem thú mở rộng & thả chiêu ngẫu nhiên
const env = require('./env.cjs'), fs = require('fs');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const svHet = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json'));

(async () => {
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 5, save: JSON.parse(JSON.stringify(svHet)) }), X = e.X;
  await e.tick(400);

  // 1) Màn mở đầu: nút Bắt đầu (go) nằm chính giữa màn hình & có nút Nhật ký cập nhật (cn)
  {
    const zGo = e.zone('go'), zCn = e.zone('cn');
    T('màn mở đầu có nút Bắt đầu và nút Cập nhật', !!zGo && !!zCn);
    if (zGo) {
      const cxGo = zGo.x + zGo.w / 2;
      T('nút Bắt đầu nằm chính giữa màn hình', Math.abs(cxGo - X.W / 2) <= 2, `cx=${cxGo.toFixed(1)} vs W/2=${(X.W / 2).toFixed(1)}`);
    }
    await e.tap('cn'); await e.tick(260);
    T('chạm nút Cập nhật trên màn mở đầu mở được Nhật ký cập nhật', X.modals.length === 1 && X.modals[0].title === 'Nhật ký cập nhật');
    await e.tap('cnok'); await e.tick(200);
  }

  // 2) Đủ 78 hình thái thú có màu sắc, chuyển động và hiệu ứng riêng không trùng lặp + hai nhánh ngang bậc nhau
  {
    const kt78 = X._ev(`(() => {
      const mau = new Set(), mv = new Set(), fx = new Set(), all = new Set();
      let tong = 0, thieu = 0, lechNhanh = 0;
      for (const id of SP_IDS) {
        const fs = SPECIES[id].mot ? [0] : [0, 1, 2];
        for (const f of fs) {
          tong++;
          const p = PET_FX[id + '_' + f];
          if (!p) { thieu++; continue; }
          mau.add(p.c.join(','));
          mv.add(p.m.join(','));
          fx.add(p.fx.join(','));
          all.add(p.c.join(',') + '|' + p.m.join(',') + '|' + p.fx.join(','));
        }
        if (!SPECIES[id].mot) {
          for (const lv of [1, 8, 15, 20, 30]) {
            if (bacThe(id, 1, lv) !== bacThe(id, 2, lv)) lechNhanh++;
          }
        }
      }
      return { tong, thieu, mau: mau.size, mv: mv.size, fx: fx.size, all: all.size, lechNhanh };
    })()`);
    T('đủ 96 hình thái trong PET_FX', kt78.tong === 96 && kt78.thieu === 0, JSON.stringify(kt78));
    T('96 hình thái có bảng màu, chuyển động và hiệu ứng không trùng lặp', kt78.mau === 96 && kt78.mv === 96 && kt78.fx === 96 && kt78.all === 96, JSON.stringify(kt78));
    T('hai nhánh tiến hoá trái và phải luôn ngang bậc nhau', kt78.lechNhanh === 0, 'lech=' + kt78.lechNhanh);
  }

  // 3) Vào bản đồ rồi mở Hành trang -> mở kho thú đổi đội ngay trong Hành trang
  await e.tap('go'); await e.tick(1800);
  X.modals.length = 0;
  X.go(new X.HanhScr(() => new X.MapScr(), 0));
  await e.tick(600);
  T('Hành trang có nút Đổi thú và 3 nút đổi nhanh từng vị trí', !!e.zone('khothu') && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));
  const doiTruoc = X.S.team.slice();
  await e.tap('khothu'); await e.tick(300);
  T('chạm Đổi thú mở hộp thoại Đổi thú trong kho', X.modals.length === 1 && X.modals[0].title === 'Đổi thú trong kho');
  const nutKho = X.zones.find(z => /^sw\d+$/.test(z.id) && z.ten && !doiTruoc.some(id => X.tenThu(id, X.S.own[id].evo) === z.ten));
  T('trong kho có thú ở nhà để đổi vào đội', !!nutKho);
  if (nutKho) {
    await e.tap(nutKho.id); await e.tick(200);
    T('chạm một lần chỉ xem trước, đội hình chưa đổi', X.S.team.join() === doiTruoc.join());
    await e.tap(nutKho.id); await e.tick(200);
    T('chạm lần nữa thì đổi vào đội hình và lưu lại', X.S.team[0] !== doiTruoc[0], `${doiTruoc[0]} -> ${X.S.team[0]}`);
  }
  await e.tap('mx'); await e.tick(200);

  // 4) Trang chi tiết thú mới: thú nằm nửa trái, nửa phải chia 3 tab (Kỹ năng / Bồi dưỡng / Trang bị), ẩn bảng phải đẩy thú ra giữa, và 144 kỹ năng có động tác riêng
  const petId = 'cualo';
  X.go(new X.Detail(petId, () => new X.ThuScr()));
  await e.tick(700);
  T('trang chi tiết thú không hiện khung khắc hệ sẵn ở cột phải', !e.zone('bhe'));
  T('trang chi tiết thú có nút hệ (he), nút ẩn bảng phải (anphai) và 3 tab (dt0/dt1/dt2)', !!e.zone('he') && !!e.zone('anphai') && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));
  const zThuTrai = e.zone('xemthu') || e.zone('xoay');
  T('ở chế độ chia đôi, sân khấu thú nằm ở nửa trái màn hình', !!zThuTrai && (zThuTrai.x + zThuTrai.w / 2) < X.W * .42, zThuTrai && JSON.stringify({ x: zThuTrai.x, w: zThuTrai.w }));

  // chạm các tab nửa phải (Bồi dưỡng & Trang bị) hoạt động gọn gàng
  await e.tap('dt1'); await e.tick(120);
  T('tab Bồi dưỡng hiện đúng nút tổng điểm (diem) và thẻ Cho ăn (than2)', X.scr.tab === 1 && !!e.zone('diem') && !!e.zone('than2'));
  await e.tap('dt2'); await e.tick(120);
  T('tab Trang bị hiện đủ 3 ô Vòng/Áo/Guốc và nút mở Kho đồ', X.scr.tab === 2 && !!e.zone('gvong') && !!e.zone('gao') && !!e.zone('gguoc') && !!e.zone('modo'));
  await e.tap('dt0'); await e.tick(120);
  T('quay về tab Kỹ năng có đủ bị động và 4 kỹ năng', X.scr.tab === 0 && !!e.zone('kb') && !!e.zone('k0') && !!e.zone('k3'));

  // bấm Ẩn bảng phải -> sân khấu thú mở rộng và đẩy thú ra chính giữa màn hình + hiện đủ 4 ô thử chiêu
  await e.tap('anphai'); await e.tick(400);
  const zThuGiua = e.zone('xemthu') || e.zone('xoay');
  T('bấm Ẩn bảng phải đẩy sân khấu thú ra chính giữa màn hình', X.scr.an === 1 && !!zThuGiua && Math.abs((zThuGiua.x + zThuGiua.w / 2) - X.W / 2) <= 4, zThuGiua && JSON.stringify({ cx: zThuGiua.x + zThuGiua.w / 2, W2: X.W / 2 }));
  T('khi ẩn bảng phải có đủ 4 ô thử kỹ năng (pk0..pk3), không còn nút Thả chiêu', !!e.zone('pk0') && !!e.zone('pk3') && !e.zone('ngauchieu'));
  await e.tap('pk3'); await e.tick(180);
  T('bấm ô thử chiêu cuối chạy đúng kỹ năng cuối của hình thái đang xem', !!X.scr.chieu && X.scr.chieu.i === 3);
  await e.tap('anphai'); await e.tick(400);
  T('bấm Hiện bảng đưa lại bảng 3 tab bên phải', X.scr.an === 0 && !!e.zone('dt0') && !!e.zone('dt1') && !!e.zone('dt2'));

  // chạm ô hệ mới mở Bảng khắc hệ (12 hệ)
  await e.tap('he'); await e.tick(260);
  T('chạm vào ô thuộc tính mới hiện Bảng khắc hệ (12 hệ)', X.modals.length === 1 && X.modals[0].title === 'Bảng khắc hệ (12 hệ)');
  await e.tap('mx'); await e.tick(200);

  // kiểm tra mọi kỹ năng (chiêu tiến hoá chưa có bản riêng thì theo chiêu gốc) đều có động tác riêng trong CHIEU_ACT và tạo dáng xương 3D/2D thực sự khác biệt nhau (không còn chỉ 2 động tác giống hệt)
  const ktChieu = X._ev(`(() => {
    const ks = Object.keys(KN), thieu = ks.filter(k => !CHIEU_ACT[k] && !CHIEU_ACT[muonKN(k)]);
    const acts = new Set(ks.map(actCua));
    const poses = new Set();
    for (const k of ['kepthan', 'monaplo', 'nungchay', 'luoidai', 'lanlongloc', 'baove', 'samdau', 'tiengsao', 'luytre', 'nhumam', 'xuban', 'muabut']) {
      const c = { id: 'cualo', k, i: 0, f: 0, el: 'lua', d: KN[k], act: actCua(k), nhat: nhatCua(k), ult: !!KN[k].ult, t: 560, dur: 1200, seed: 1 };
      const d = chieuDong(c, 200);
      poses.add(JSON.stringify([Math.round(d.dx), Math.round(d.dy), Math.round((d.rot || 0) * 100), Object.keys(d.p3.b).sort().join(','), d.p3.ng.map(Math.round).join(',')]));
    }
    return { tong: ks.length, thieu: thieu.length, acts: acts.size, poses: poses.size };
  })()`);
  T('đủ 384 kỹ năng có phân loại động tác riêng', ktChieu.tong === 384 && ktChieu.thieu === 0 && ktChieu.acts >= 18, JSON.stringify(ktChieu));
  T('các kỹ năng khác nhau sinh ra chuyển động xương 3D & 2D khác biệt rõ rệt', ktChieu.poses >= 10, JSON.stringify(ktChieu));

  // chạm thú để thả chiêu ngẫu nhiên & xem trước nhánh tiến hoá 2
  await e.tap('f2'); await e.tick(120);
  await e.tap((e.zone('xemthu') || e.zone('xoay')).id); await e.tick(200);
  const c2 = X.scr.chieu;
  T('xem trước nhánh tiến hoá 2 thả được đúng kỹ năng của nhánh đó', !!c2 && c2.f === 2 && X.knOf(petId, 2).includes(c2.k));

  // kiểm tra đủ 18 hình vẽ riêng cho 6 bộ trang bị × 3 ô (Vòng, Áo, Guốc)
  const ktDo = X._ev(`(() => {
    const thieu = [];
    for (const b of Object.keys(SETS)) for (const o of Object.keys(SLOT)) {
      const n = doIco(o, b);
      if (n !== o + '_' + b || typeof ICON[n] !== 'function') thieu.push(o + '_' + b);
    }
    return { tong: Object.keys(SETS).length * Object.keys(SLOT).length, thieu };
  })()`);
  T('đủ 18 hình trang bị riêng đúng tên cho 6 bộ × 3 ô', ktDo.tong === 18 && ktDo.thieu.length === 0, JSON.stringify(ktDo));

  // từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh
  X.go(new X.Nhanh(petId)); await e.tick(700);
  await e.tap('nx2'); await e.tick(700);
  T('từ màn So 2 nhánh chạm thẻ nhánh mở thẳng Xem thú mở rộng đúng nhánh đó', X.scr.name === 'xemthu' && X.scr.f === 2);
  await e.tap('xsk3'); await e.tick(200);
  T('xem trước chiêu cuối nhánh 2 trên màn Xem thú chạy đúng chiêu cuối nhánh 2', !!X.scr.chieu && X.scr.chieu.k === X.ultOf(petId, 2));

  // 5) Nhãn vai trò chủ đạo (Mục 11): đủ 54 dạng đã lớn & 24 dạng nhỏ khớp bảng, 6 biểu tượng riêng, bộ lọc ở mục Thú & xếp đội, hiện ở Detail/Nhanh/dichSheet
  {
    const BANG_VT = {
      muinhon: ['coc1','ngheo2','cualo1','thoiloi2','mang2','vere1','nghe2','de1','co1','chung2','nieu2','muc1','trau2','coi1','coi2','voi','phoi','kemdao2','matna2'],
      quetsan: ['culi1','de2','den1','muc2','chuoi1','coc2','heo1','lac2','phich','taudien2','roinuoc2','sieuthuoc2'],
      phadam:  ['mocau1','loa2','dieu1','thoiloi1','vere2','culi2','chuoi2','tivi','roinuoc1','kemdao1'],
      lachan:  ['heo2','chung1','nghe1','ngheo1','rua2','thung1','mocau2','rom','phongdat1','phongdat2'],
      chamdan: ['cualo2','mang1','co2','nieu1','trau1','gieng','sieuthuoc1'],
      tieplua: ['dieu2','rua1','den2','thung2','loa1','lac1','taudien1','matna1'],
    };
    const chuan = {};
    for (const [vt, ds] of Object.entries(BANG_VT)) for (const m of ds) chuan[m] = vt;
    let lonN = 0, nhoN = 0, saiVt = [];
    for (const id of X.SP_IDS) {
      const sp = X.SPECIES[id];
      if (sp.mot) {
        lonN++;
        const k = X.vaiTroOf(id, 0);
        if (!X.VAI_TRO[k] || k !== chuan[id]) saiVt.push(id + ':' + k + '!=' + chuan[id]);
      } else {
        nhoN++;
        const k0 = X.vaiTroOf(id, 0), k1 = X.vaiTroOf(id, 1), k2 = X.vaiTroOf(id, 2);
        lonN += 2;
        if (!X.VAI_TRO[k1] || k1 !== chuan[id + '1']) saiVt.push(id + '1:' + k1 + '!=' + chuan[id + '1']);
        if (!X.VAI_TRO[k2] || k2 !== chuan[id + '2']) saiVt.push(id + '2:' + k2 + '!=' + chuan[id + '2']);
        const g0 = sp.vt[2] || sp.vt[0]; if (!X.VAI_TRO[k0] || k0 !== g0) saiVt.push(id + '0:' + k0 + '!=' + g0);
      }
    }
    T('đủ 66 dạng đã lớn và 30 dạng nhỏ có đúng 1 nhãn vai trò khớp bảng', lonN === 66 && nhoN === 30 && saiVt.length === 0, JSON.stringify({ lonN, nhoN, saiVt }));

    const ktIco = X._ev(`(() => {
      const vts = VT_IDS.map(k => vtBT(k));
      const els = HE_IDS.map(k => heBT(k));
      const du = vts.every(ic => typeof ICON[ic] === 'function');
      const rieng = new Set(vts).size === 6 && vts.every(ic => !els.includes(ic));
      return { du, rieng, vts };
    })()`);
    T('đủ 6 biểu tượng vai trò riêng khác biểu tượng hệ', ktIco.du && ktIco.rieng, JSON.stringify(ktIco));

    // Lọc vai trò trong bảng Lọc thú (mở nút mo_loc, bấm chọn -> lọc đúng, bấm lại -> bỏ lọc)
    X.go(new X.ThuScr()); await e.tick(700);
    T('mục Thú có nút Lọc thú (mo_loc) và nút Sắp xếp (xep_lc)', !!e.zone('mo_loc') && !!e.zone('xep_lc'));
    await e.tap('mo_loc'); await e.tick(260);
    T('bảng Lọc thú có đủ 6 nút lọc vai trò (lv_*)', X.VT_IDS.every(k => !!e.zone('lv_' + k)));
    await e.tap('lv_lachan'); await e.tick(120);
    await e.tap('loc_ok'); await e.tick(200);
    const locThu = X.zones.filter(z => /^c/.test(z.id) && X.SP_IDS.includes(z.id.replace(/^c(d(?=(gieng|phich|rom|voi|tivi|phoi)$))?/, ''))).map(z => z.id.replace(/^c(d(?=(gieng|phich|rom|voi|tivi|phoi)$))?/, ''));
    const dungLC = X.SP_IDS.filter(id => X.vaiTroOf(id, X.S.own[id] ? X.S.own[id].evo : 0) === 'lachan');
    T('lọc vai trò Lá Chắn ở mục Thú ra đúng danh sách', locThu.sort().join() === dungLC.sort().join(), locThu.join() + ' vs ' + dungLC.join());
    await e.tap('mo_loc'); await e.tick(260);
    await e.tap('lv_lachan'); await e.tick(120);
    await e.tap('loc_ok'); await e.tick(200);
    const sauBo = X.zones.filter(z => /^c/.test(z.id) && X.SP_IDS.includes(z.id.replace(/^c(d(?=(gieng|phich|rom|voi|tivi|phoi)$))?/, '')));
    T('bấm lại nút vai trò đang lọc ở mục Thú thì bỏ lọc', sauBo.length === 36, 'hien=' + sauBo.length);

    // Trang chi tiết, So 2 nhánh, Soi địch, Màn xếp đội (khoThuSheet) đều hiện vai trò
    X.go(new X.Detail('cualo', () => new X.ThuScr())); await e.tick(700);
    T('trang chi tiết thú có nút nhãn vai trò (vaitro)', !!e.zone('vaitro'));
    X.go(new X.Nhanh('cualo')); await e.tick(700);
    T('màn So 2 nhánh hiện nhãn vai trò cả hai nhánh (nvt1, nvt2)', !!e.zone('nvt1') && !!e.zone('nvt2'));
    X.go(new X.MapScr()); await e.tick(700);
    X.dichSheet({ id: 'nghe', lv: 12, evo: 1 }); await e.tick(260);
    T('bảng soi địch có nhãn vai trò (dvt)', !!e.zone('dvt'));
    await e.tap('mx'); await e.tick(200);
    X.go(new X.HanhScr(() => new X.MapScr(), 0)); await e.tick(600);
    await e.tap('khothu'); await e.tick(300);
    T('màn xếp đội hiện vai trò 3 con trong đội và 6 nút lọc vai trò', !!e.zone('kt_vt0') && !!e.zone('kt_vt1') && !!e.zone('kt_vt2') && [0,1,2,3,4,5].every(i => !!e.zone('kt_v' + i)));
    await e.tap('kt_v3'); await e.tick(120);
    await e.tap('kt_v3'); await e.tick(120);
    await e.tap('mx'); await e.tick(200);
  }

  // 6) Không có lỗi chạy mã
  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');

  console.log(`thẻ bài & đông ấm: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
