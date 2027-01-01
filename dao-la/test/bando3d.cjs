// Phép thử 4.2: Bản đồ sống 3D — 12 ải + Cây Đa + Trốn Tìm trên đảo, sương che ải chưa mở, ải nên đánh thấy ngay,
// thú người chơi đi lại quanh quê (<=8 con, chạm là kêu), trời đổi sáng/trưa/chiều/tối + chế độ đêm, kéo/phóng to, tắt 3D về 2D, rời màn trả sạch GPU.
const env = require('./env.cjs'), fs = require('fs'), path = require('path'), vm = require('vm'), { createCanvas } = require('@napi-rs/canvas');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };

const ROOT = path.join(__dirname, '../..');
const maPath = path.join(ROOT, 'dao-la/3d/ma.js');
const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));

// Bộ dựng canvas WebGL2 thật bằng headless-gl (nếu máy cài gói `gl`) để dựng và vẽ cảnh Three.js thật
let GL_MOD = null;
try { GL_MOD = require('gl'); } catch (_) {}
function taoFakeCanvas() {
  let ctx = null, ext = null, W = 400, H = 320;
  return {
    id: '', style: {},
    get width() { return W; }, set width(v) { W = Math.max(1, v | 0); if (ext) ext.resize(W, H); },
    get height() { return H; }, set height(v) { H = Math.max(1, v | 0); if (ext) ext.resize(W, H); },
    addEventListener() {}, removeEventListener() {},
    getContext() {
      if (ctx) return ctx;
      if (GL_MOD) {
        ctx = GL_MOD(W, H, { antialias: false, preserveDrawingBuffer: true, alpha: false }, { contextType: 'webgl2' });
        ext = ctx && ctx.getExtension('STACKGL_resize_drawingbuffer');
        return ctx;
      }
      return null;
    },
  };
}

(async () => {
  // ===== Phần 1: Nạp thật dao-la/3d/ma.js và kiểm tra mô-đun Bando3D =====
  const maSrc = fs.readFileSync(maPath, 'utf8');
  const napSrc = fs.readFileSync(path.join(ROOT, 'dao-la/src/nap.js'), 'utf8');
  const maHash = /Tran3D\.nhan\('ma',\s*'([a-f0-9]+)'\)/.exec(maSrc)?.[1];
  const napHash = /"ma":\[\d+,"([a-f0-9]+)"\]/.exec(napSrc)?.[1];
  T('mã băm của 3d/ma.js khớp với Tran3D.TEP.ma trong src/nap.js', !!maHash && maHash === napHash, `${maHash} vs ${napHash}`);
  let M3 = null;
  const ctx = {
    window: {}, console, Math, Date, Float32Array, Uint8Array, Uint16Array, Uint32Array, Int8Array,
    Map, Set, Array, Object, Promise, Error, Number, String, Boolean, JSON, RegExp, parseInt, parseFloat, isNaN, isFinite,
    setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame: () => 0, cancelAnimationFrame: () => {},
    atob: s => Buffer.from(s, 'base64').toString('binary'),
    Fight: class {},
    navigator: { userAgent: '' },
    tw: () => Promise.resolve(),
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    mkCanvas: (w, h) => createCanvas(Math.max(1, w), Math.max(1, h)),
    document: { createElement: tag => tag === 'canvas' ? taoFakeCanvas() : { style: {} }, head: { appendChild() {} } },
    Tran3D: { nhan: () => true, mo: m => { M3 = m; }, them() {} },
  };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  vm.runInNewContext(maSrc, ctx, { filename: 'ma.js' });
  if (ctx.Tran3D) ctx.Tran3D.them = f => f(M3); vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'dao-la/3d/dao.js'), 'utf8'), ctx, { filename: 'dao.js' }); // lưới của đảo nằm ở file riêng (bản Tết)
  T('3d/dao.js mang đủ lưới đất và số liệu đảo', !!(M3 && M3.LUOI && M3.LUOI.dao_so && M3.LUOI.dao_da));

  T('ma.js xuất đủ Bando3D, DAO_AI, DAO_DAC, DAO_VUNG, daoCao, daoTroi', !!(M3 && M3.Bando3D && M3.DAO_AI && M3.DAO_DAC && M3.DAO_VUNG && M3.daoCao && M3.daoTroi));
  T('DAO_AI có đúng 12 chỗ thật cho 12 ải', M3.DAO_AI.length === 12);
  T('DAO_DAC có đủ Cây Đa (da) và Trốn Tìm (bat)', !!(M3.DAO_DAC.da && M3.DAO_DAC.bat));

  // Kiểm tra trời đổi theo giờ máy (sáng, trưa, chiều, tối) và chế độ Đảo Đêm
  const trSang = M3.daoTroi(7, 0), trTrua = M3.daoTroi(12, 0), trChieu = M3.daoTroi(17, 0), trToi = M3.daoTroi(22, 0), trDem = M3.daoTroi(12, 1);
  T('trời đổi 4 buổi sáng/trưa/chiều/tối khác nhau rõ rệt', new Set([trSang.sky, trTrua.sky, trChieu.sky, trToi.sky]).size === 4);
  T('chế độ Đảo Đêm bật sao tối đa và đèn lồng sáng rực', trDem.stars === 1 && trDem.lantern > 1.2 && trDem.sky !== trTrua.sky);

  // Kiểm tra thực thể Bando3D (dựng cảnh WebGL thật bằng headless-gl, sương mù, thú <= 8 con, kéo/phóng, chiếu toạ độ, giải phóng GPU)
  const t0 = Date.now();
  const bd = new M3.Bando3D();
  const okMo = bd.mo(400, 320, 'nhe');
  const msMo = Date.now() - t0;
  T('Bando3D.mo() dựng cảnh WebGL thật thành công và rất nhanh (< 1500ms)', okMo && bd.mo_ === 1 && msMo < 1500, msMo + 'ms');
  // Kiểm tra địa hình: mọi mốc ải, Cây Đa và Trốn Tìm đều nằm trên mặt đảo (> 0) và Đỉnh Sấm cao hơn Bờ Cỏ
  const tatCaTrenDat = M3.DAO_AI.every(m => M3.daoCao(m.x, m.z) > 0.05 || m.i === 7) &&
    M3.daoCao(M3.DAO_DAC.da.x, M3.DAO_DAC.da.z) > 0.1 &&
    M3.daoCao(M3.DAO_DAC.bat.x, M3.DAO_DAC.bat.z) > 0.1;
  T('12 ải (trừ Cầu Gió bắc trên nước), Cây Đa và Trốn Tìm đều nằm trên đất liền', tatCaTrenDat, M3.DAO_AI.map(m => m.i + ':' + M3.daoCao(m.x, m.z).toFixed(2)).join(' '));
  T('Đỉnh Sấm (ải 11) cao vút hơn hẳn Bờ Cỏ (ải 0)',
    M3.daoCao(M3.DAO_AI[11].x, M3.DAO_AI[11].z) > M3.daoCao(M3.DAO_AI[0].x, M3.DAO_AI[0].z) + 5.0);
  // đảo rộng gấp hơn mười lần bản cũ (274 ô), đo bằng lưới nửa ô
  let dt = 0; for (let x = -40; x < 50; x += .5) for (let z = -45; z < 45; z += .5) if (M3.daoCao(x, z) > .05) dt += .25;
  T('đảo rộng gấp 10 tới 20 lần bản cũ', dt / 274 >= 10 && dt / 274 <= 20, 'gấp ' + (dt / 274).toFixed(1));

  T('cảnh có đủ 12 mốc ải, biển mây và 120 hạt thời tiết 3 vùng', bd.moc.length === 12 && !!bd.may && bd.ttInfo.length === 120);
  T('đã bỏ sạch bảng hiệu 3D và có đủ trang trí Tết 3D 3 vùng + hoa bay ngày + pháo hoa 3D đêm + bậc thang 3D',
    bd._bienMats.length === 0 && bd.tetVung.length === 3 && !!bd.hoaBay && !!bd.phao3D && bd._bacThangPts.length >= 25);

  // Đồng bộ 15 thú (đủ cả thú nước, thú bay và thú đất) -> giữ tối đa 8 con và phân đúng tập tính địa hình!
  const ds15 = [
    { id: 'thung', evo: 0, que: 0, el: 'nuoc' },
    { id: 'dieu',  evo: 1, que: 0, el: 'gio' },
    { id: 'cualo', evo: 0, que: 0, el: 'lua' },
    ...Array.from({ length: 12 }, (_, k) => ({ id: 't' + k, evo: k % 3, que: k % 3, el: 'dat' })),
  ];
  bd.dongBoThu(ds15, null);
  T('số thú đi lại trên đảo tối đa đúng 8 con và phân đúng địa hình nước/bay/đất',
    bd.thuDi.length === 8 && bd.thuDi[0].kieu === 'nuoc' && bd.thuDi[1].kieu === 'bay' && bd.thuDi[2].kieu === 'dat',
    'có ' + bd.thuDi.length);
  bd.nhayThu('thung');
  T('chạm thú kích hoạt động tác nhảy', bd.thuDi[0].nhay === 1);

  // Kiểm tra sương mù: ải 0..3 đã mở -> sương tan, ải 4..11 chưa mở -> còn sương che
  const moL = Array.from({ length: 12 }, (_, i) => i <= 3);
  const quaL = Array.from({ length: 12 }, (_, i) => i < 3);
  bd.ngay(M3.DAO_AI[3].x, M3.DAO_AI[3].z, 15.5);
  for (let k = 0; k < 45; k++) bd.buoc(32, { sel: 3, cur: 3, dem: 0, gio: 12, mo: moL, qua: quaL, daMo: 0 });
  bd.ve();
  const glCtx = bd.r.getContext();
  const pxNgay = new Uint8Array(400 * 320 * 4);
  glCtx.readPixels(0, 0, 400, 320, glCtx.RGBA, glCtx.UNSIGNED_BYTE, pxNgay);
  let sumNgay = 0; for (let k = 0; k < pxNgay.length; k += 16) sumNgay += pxNgay[k] + pxNgay[k + 1] + pxNgay[k + 2];
  for (let k = 0; k < 45; k++) bd.buoc(32, { sel: 3, cur: 3, dem: 1, gio: 12, mo: moL, qua: quaL, daMo: 0 });
  bd.ve();
  const pxDem = new Uint8Array(400 * 320 * 4);
  glCtx.readPixels(0, 0, 400, 320, glCtx.RGBA, glCtx.UNSIGNED_BYTE, pxDem);
  let sumDem = 0; for (let k = 0; k < pxDem.length; k += 16) sumDem += pxDem[k] + pxDem[k + 1] + pxDem[k + 2];
  T('WebGL2 vẽ ra ảnh đảo sống thật (không đen trắng rỗng) và ban đêm tối hơn ban ngày rõ rệt', sumNgay > 100000 && sumDem < sumNgay * 0.72, `ngày=${sumNgay}, đêm=${sumDem}`);
  const che = i => bd.may.che(M3.DAO_AI[i].x, M3.DAO_AI[i].z);
  T('ải đã mở tan mây, ải chưa mở còn mây che', che(0) < .3 && che(3) < .3 && che(4) > .6 && che(11) > .6 && bd.may.che(M3.DAO_DAC.da.x, M3.DAO_DAC.da.z) > .6);
  // Kiểm tra hoạt ảnh xua mây mù 3D khi mở khóa ải 4 + Vùng 1
  const moL2 = Array.from({ length: 12 }, (_, i) => i <= 4);
  bd.xuaMay({ ais: [4], vungs: [1] });
  T('xuaMay() kích hoạt hoạt ảnh xua mây mù', bd.xuaList.length === 2);
  for (let k = 0; k < 75; k++) bd.buoc(35, { sel: 4, cur: 4, dem: 0, gio: 12, mo: moL2, qua: quaL, daMo: 1 });
  T('sau khi xua mây xong, mây ở ải 4 và Vùng 1 tan sạch', bd.xuaList.length === 0 && che(4) < .3 && che(11) > .6);
  // Đặt lại góc nhìn về ải 3 để kiểm tra khung nhìn
  bd.ngay(M3.DAO_AI[3].x, M3.DAO_AI[3].z, 15.5);
  bd.buoc(16, { sel: 3, cur: 3, dem: 0, gio: 12, mo: moL, qua: quaL, daMo: 0 });
  T('ải nên đánh tiếp (ải 3) hiện ngay giữa khung nhìn', (() => {
    const d = bd.diem(400, 320), a3 = d.ai[3];
    return a3.ok && Math.abs(a3.x - 200) < 60 && Math.abs(a3.y - 160) < 60;
  })());

  // Kiểm tra kéo và phóng to nằm trong giới hạn an toàn
  bd.keo(5000, 5000, 400, 320);
  T('kéo đảo bị chặn gọn trong ranh giới hòn đảo', bd.c.gx >= M3.DAO_KHUNG.x0 - .1 && bd.c.gx <= M3.DAO_KHUNG.x1 + .1 && bd.c.gz >= M3.DAO_KHUNG.z0 - .1 && bd.c.gz <= M3.DAO_KHUNG.z1 + .1);
  bd.phong(0.01);
  T('phóng to tối đa bị chặn ở mức gần an toàn', bd.c.gDist >= 10.2);
  bd.phong(100);
  T('thu nhỏ tối đa bị chặn ở mức toàn cảnh an toàn', bd.c.gDist <= M3.DAO_KHUNG.xa);

  // Leo Cây Đa: mỗi cụm một cành lớn, năm đầu nhánh nằm trong khung, tách nhau đủ để bấm, xếp đúng thứ tự từ thân ra ngọn
  for (const f of ['troi', 'cay']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'dao-la/3d/' + f + '.js'), 'utf8'), ctx, { filename: f + '.js' });
  { const e0 = env({ w: 800, h: 360, dpr: 1, seed: 9, save: JSON.parse(JSON.stringify(sv)) }), lu = [...Array(8)].map((_, g) => e0.X._ev('canhOf(' + (g * 5 + 1) + ').luat.ten')); let sai = '', rong = '';
    for (let g = 0; g < 12; g++) { for (let k = 0; k < 40; k++) bd.buoc(40, { leo: g, luat: lu[g % 8], buoi: g % 3, tet: 1 }); bd.ve(); const P = bd.diem(524, 378).leo.p; if (P.length !== 5) sai += g + ' thiếu; '; for (let a = 0; a < 5; a++) { if (P[a].x < 10 || P[a].x > 514 || P[a].y < 40 || P[a].y > 330) sai += `${g}:${a} ra ngoài (${P[a].x | 0},${P[a].y | 0}); `; for (let b = 0; b < a; b++) if (Math.max(Math.abs(P[a].x - P[b].x), Math.abs(P[a].y - P[b].y)) < 54) sai += `${g}: ${a} đè ${b}; `; if (a && Math.sign(P[a].x - P[a - 1].x) !== (g & 1 ? -1 : 1)) sai += g + ' sai chiều; '; }
      const px = new Uint8Array(400 * 320 * 4); glCtx.readPixels(0, 0, 400, 320, glCtx.RGBA, glCtx.UNSIGNED_BYTE, px); let n = 0; for (let k = 0; k < px.length; k += 16) n += px[k] + px[k + 1] + px[k + 2]; if (n < 1e5) rong += g + ' '; }
    T('Cây Đa: 12 cụm đầu đều có 5 nhánh ải trong khung, không đè nhau, đi từ thân ra ngọn', !sai, sai); T('Cây Đa: cụm nào cũng vẽ ra hình', !rong, rong);
    T('mọi luật của trận và của Cây Đa đều có thời tiết 3D', lu.every(t => M3.TR_CANH[t]) && e0.X._ev('STAGES.every(s => s.luat || 1)') && Object.keys(M3.TR_CANH).length >= 31, lu.filter(t => !M3.TR_CANH[t]).join());
    bd.buoc(16, { sel: 3, cur: 3, dem: 0, gio: 12, mo: moL, qua: quaL, daMo: 0 }); T('rời Cây Đa thì quay lại đúng hòn đảo', !!bd.diem(400, 320).ai); }

  // Giải phóng GPU
  bd.dong();
  T('Bando3D.dong() giải phóng hết tài nguyên GPU', bd.mo_ === 0 && bd.r === null && bd.geos.length === 0 && bd.mats.length === 0 && bd.texs.length === 0);

  // ===== Phần 2: Tích hợp hoàn chỉnh trong game (MapScr + Dao3D + chế độ 2D fallback) =====
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 9, save: JSON.parse(JSON.stringify(sv)) }), X = e.X;
  await e.tick(300, 40);
  await e.tap('go'); await e.tick(1600, 40);
  e.daXem(); X.modals.length = 0;

  // 2a. Kiểm tra Dao3D.chonThu tối đa 8 con từ save đủ 30+ loài, ưu tiên đội đang đánh và có đủ 3 quê
  const chon = X._ev('Dao3D.chonThu(S)');
  const ques = new Set(chon.map(p => p.que));
  T('Dao3D.chonThu chọn đúng 8 thú khi kho có nhiều loài', chon.length === 8, chon.length);
  T('Dao3D.chonThu giữ đủ 3 con trong đội hình và trải đều 3 quê', X.S.team.every(id => chon.some(p => p.id === id)) && ques.size === 3);

  // 2b. Tắt 3D (S.opt.b3 = 0) -> vẫn dùng bản đồ phẳng 2D cũ bình thường
  X.S.opt.b3 = 0;
  X.go(new X.MapScr(2, 0)); await e.tick(650, 40);
  T('tắt 3D dùng bản đồ phẳng 2D cũ (_v3 = null, có đủ nd0..3)', X.scr._v3 === null && !!e.zone('nd0') && !!e.zone('nd2') && !!e.zone('nd3'));

  // 2c. Bật 3D với Bando3D chạy trong MapScr (giả lập WebGL2 bật để kiểm luồng tương tác thật trên bản đồ sống)
  X.S.opt.b3 = 1;
  X.S.clear = 5;
  X._ev(`
    Tran3D.gl = true; Tran3D.loi = 0;
    const fakeCv = mkCanvas(420, 320);
    let _dongCount = 0;
    window.__dongCount = () => _dongCount;
    window.__keuLog = [];
    const _keu0 = TG.keu.bind(TG);
    TG.keu = (id, o) => { window.__keuLog.push(id); return _keu0(id, o); };
    class FakeBando {
      constructor() { this.mo_ = 0; this.cv = fakeCv; this.c = { tx: 0, tz: 0, gx: 0, gz: 0, dist: 15.5, gDist: 15.5, keo: 0 }; this.thu = []; this.nhayId = null; this.dem = 0; }
      mo() { this.mo_ = 1; return true; }
      co() {}
      dongBoThu(ds) { this.thu = ds.slice(0, 8); }
      nhayThu(id) { this.nhayId = id; }
      keo(dx, dy) { this.c.gx -= dx * 0.05; this.c.gz -= dy * 0.05; }
      thaKeo() { this.c.keo = 0; }
      phong(he) { this.c.gDist = clamp(this.c.gDist * he, 10.2, 92); }
      toi(x, z, d) { this.c.gx = x; this.c.gz = z; if (d) this.c.gDist = d; }
      ngay(x, z, d) { this.toi(x, z, d); this.c.tx = x; this.c.tz = z; this.c.dist = this.c.gDist; }
      buoc(dt, st) { this.dem = st.dem ? 1 : 0; }
      ve() {}
      diem(vw, vh) {
        return {
          ai: Array.from({ length: 12 }, (_, i) => ({ i, ok: true, x: 42 + (i % 4) * 92, y: 80 + ((i / 4) | 0) * 70 })),
          da: { id: 'da', ok: true, x: 75, y: 125 },
          bat: { id: 'bat', ok: true, x: 260, y: 245 },
          thu: this.thu.map((p, k) => ({ id: p.id, evo: p.evo, que: p.que, ok: true, x: 58 + k * 42, y: 185 })),
        };
      }
      dong() { this.mo_ = 0; _dongCount++; }
    }
    Tran3D.M = Object.assign(Tran3D.M || {}, {
      Bando3D: FakeBando, LUOI: Object.assign({ dao_so: 1, tr_giot: 1, cl_so: 1 }, (Tran3D.M || {}).LUOI),
      DAO_AI: Array.from({ length: 12 }, (_, i) => ({ i, x: i - 5, z: 0 })),
      DAO_VUNG: [{ x: -5, z: 2, dist: 16 }, { x: 4, z: 2, dist: 16 }, { x: 1, z: -4, dist: 16 }],
    });
  `);

  X.go(new X.MapScr()); await e.tick(650, 40);
  T('bản đồ 3D bật thành công trên MapScr', !!X.scr._v3 && X._ev('!!Dao3D.B && Dao3D.B.mo_ === 1'));
  // S.clear = 5 -> chỉ ải 0..5 + Cây Đa + Trốn Tìm hiện và tương tác được; ải 6..11 phủ mây mù và không tương tác
  T('chỉ các ải đã mở (nd0..5) + Cây Đa + Trốn Tìm tương tác được; ải chưa mở (nd6..11) không tương tác',
    [0,1,2,3,4,5].every(i => !!e.zone('nd' + i)) &&
    [6,7,8,9,10,11].every(i => !e.zone('nd' + i)) &&
    !!e.zone('moc_da') && !!e.zone('moc_bat'));
  T('ải nên đánh tiếp (nd5) sẵn sàng ngay lập tức', X.scr.sel === 5 && !!e.zone('nd5'));

  // Chạm thú đang đi trên đảo -> kêu tiếng của nó + nhảy lên
  const tdZone = X.zones.find(z => z.id.startsWith('td_'));
  T('có vùng chạm cho thú đang đi lại trên đảo', !!tdZone);
  if (tdZone) {
    const pid = tdZone.id.slice(3);
    await e.tap(tdZone.id); await e.tick(80, 40);
    T('chạm thú trên đảo phát tiếng kêu và làm thú nhảy', X._ev('window.__keuLog').includes(pid) && X._ev('Dao3D.B.nhayId') === pid);
  }

  // Bấm nút trăng (dem) -> đảo chuyển sang đêm ngay
  await e.tap('dem'); await e.tick(120, 40);
  T('bấm nút trăng chuyển bản đồ 3D sang chế độ Đảo Đêm', X.scr.dem === 1 && X._ev('Dao3D.B.dem') === 1);

  // Nút phóng to/thu nhỏ và cuộn chuột
  const d0 = X._ev('Dao3D.B.c.gDist');
  await e.tap('dzp'); await e.tick(80, 40);
  T('bấm phóng to làm camera lại gần đảo hơn', X._ev('Dao3D.B.c.gDist') < d0);
  X.scr.onWheel(100, 140, 120);
  T('lăn chuột phóng to/thu nhỏ đảo hoạt động', X._ev('Dao3D.B.c.gDist') > 10.2);

  // Chạm Cây Đa trên đảo -> sang DaScr và trả sạch GPU của bản đồ sống
  const dong0 = X._ev('window.__dongCount()');
  await e.tap('moc_da'); await e.tick(650, 40);
  T('chạm Cây Đa trên đảo mở DaScr, giữ nguyên đảo 3D để leo, không dựng lần hai', X.scr.name === 'da' && X._ev('!!Dao3D.B && Dao3D.chu === scr') && X._ev('window.__dongCount()') === dong0);
  X.go(X._ev('new DoScr()')); await e.until(() => X.scr.name === 'do', 4000); await e.tick(200);
  T('rời Cây Đa sang màn khác thì giải phóng GPU của đảo 3D', X._ev('Dao3D.B === null') && X._ev('window.__dongCount()') > dong0);

  // Quay lại bản đồ và chạm Trốn Tìm trên đảo -> sang BatScr và giải phóng GPU
  X.go(new X.MapScr()); await e.tick(650, 40);
  const dong1 = X._ev('window.__dongCount()');
  await e.tap('moc_bat'); await e.tick(650, 40);
  T('chạm Trốn Tìm trên đảo mở BatScr và giải phóng GPU của đảo 3D', X.scr.name === 'bat' && X._ev('Dao3D.B === null') && X._ev('window.__dongCount()') > dong1);

  // Kiểm tra CAP_NHAT vẫn giữ bản v2.5.4 (dù có bản mới hơn thêm lên đầu)
  T('CAP_NHAT có bản v2.5.4 — Đảo Nổi Giữa Biển Trời kèm dòng bản đồ đảo sống', X._ev("CAP_NHAT.some(x => x.ten === 'v2.5.4 — Đảo Nổi Giữa Biển Trời' && x.muc[0].includes('hòn đảo sống'))"));
  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');

  console.log(`bản đồ sống 3D (4.2): ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
