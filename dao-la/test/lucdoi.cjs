// Phép thử v2.4.1: lực đội mình phải y hệt nhau qua đủ ải ngày, ải đêm, Cây Đa, mục Thú và Hành trang (Đổi thú trong kho); đổi thú hoặc đổi đồ mới được đổi.
const env = require('./env.cjs'), fs = require('fs');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };
const sv = JSON.parse(fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8'));

(async () => {
  const e = env({ w: 800, h: 360, dpr: 1, nhe: 1, seed: 5, save: JSON.parse(JSON.stringify(sv)) }), X = e.X;
  await e.tick(400);
  await e.tap('go'); await e.tick(1800);
  e.daXem(); X.modals.length = 0;

  let chu = [];
  X.audit(s => { chu.push(String(s).trim()); });
  const doc = async () => { chu = []; X._ev('nudge(300)'); await e.tick(80, 40); return chu; };

  const goc = X.lucDoiMinh();
  T('lucDoiMinh trả về số dương khớp tổng lực chiến từng con', goc > 0 && goc === X._ev('S.team.reduce((a, id) => a + lucChienThu(S, id), 0)'), goc);

  // 1) Đi qua đủ 12 ải ngày
  for (let i = 0; i < 12; i++) {
    X.go(new X.MapScr(i, 0)); await e.tick(520, 40);
    const ds = await doc();
    T('ải ngày ' + i + ' hiện đúng lực đội ' + goc, ds.includes(String(goc)), ds.filter(s => /^\d{4,}$/.test(s)).join(','));
  }

  // 2) Đi qua đủ 12 ải đêm + kiểm nhãn "Đêm: tính tới cấp X"
  for (let i = 0; i < 12; i++) {
    X.go(new X.MapScr(i, 1)); await e.tick(520, 40);
    const ds = await doc();
    const d = X.DEM[i];
    const biHa = X.S.team.some(id => X.S.own[id].lv > d.tran || X._ev(`gearOf(S,'${id}').some(g=>g&&g.lv>${d.dlv})`));
    T('ải đêm ' + i + ' vẫn hiện đúng lực đội ' + goc, ds.includes(String(goc)), ds.filter(s => /^\d{4,}$/.test(s)).join(','));
    const coNhan = ds.some(s => s.includes('Đêm: tính tới cấp ' + d.tran));
    T('ải đêm ' + i + ' nhãn hạ cấp đúng trạng thái (biHa=' + biHa + ')', coNhan === biHa && (!!e.zone('demha')) === biHa, 'coNhan=' + coNhan);
    if (i === 0 && biHa) {
      await e.tap('demha'); await e.tick(260, 40);
      const dm = await doc();
      T('chạm nhãn Đêm mở bảng nhỏ ghi cấp thú, cấp đồ và duyên còn nửa', X.modals.length === 1 && dm.some(s => s.includes('cấp ' + d.tran)) && dm.some(s => s.includes('+' + d.dlv)) && dm.some(s => s.includes('một nửa')), dm.slice(0, 12).join(' | '));
      await e.tap('mx'); await e.tick(200, 40);
    }
  }

  // 3) Đi qua các cành Cây Đa
  for (const n of [1, 5, 10]) {
    X.go(new X.DaScr(n)); await e.tick(520, 40);
    const ds = await doc();
    T('Cây Đa cành ' + n + ' hiện đúng lực đội ' + goc, ds.includes(String(goc)), ds.filter(s => /^\d{4,}$/.test(s)).join(','));
  }

  // 4) Mục Thú và Hành trang (Đổi thú trong kho mở từ đêm lẫn ngày)
  X.go(new X.ThuScr()); await e.tick(520, 40);
  T('mục Thú hiện đúng lực đội ' + goc, (await doc()).includes(String(goc)));
  for (const at of [0, { dem: 0 }]) {
    X.go(new X.HanhScr(() => new X.MapScr(), at)); await e.tick(520, 40);
    await e.tap('khothu'); await e.tick(260, 40);
    const ds = await doc();
    T('Đổi thú trong kho (' + (at ? 'đêm' : 'ngày') + ') hiện đúng lực đội ' + goc, ds.includes(String(goc)), ds.filter(s => /\d{4}/.test(s)).join(','));
    await e.tap('mx'); await e.tick(200, 40);
  }

  // 5) Đổi thú thì lực đội mới đổi, và sau khi đổi vẫn giữ nhất quán giữa ngày/đêm/Cây Đa
  const thay = Object.keys(X.S.own).find(id => !X.S.team.includes(id));
  X.S.team[0] = thay;
  const moi1 = X.lucDoiMinh();
  T('đổi thú làm thay đổi lực đội', moi1 !== goc, `${goc} -> ${moi1}`);
  for (const [ten, f] of [['ngày', () => new X.MapScr(0, 0)], ['đêm', () => new X.MapScr(0, 1)], ['Cây Đa', () => new X.DaScr(1)]]) {
    X.go(f()); await e.tick(520, 40);
    T('sau đổi thú, ' + ten + ' cùng hiện ' + moi1, (await doc()).includes(String(moi1)));
  }

  // 6) Đổi đồ (tháo đồ của con đầu đội) làm lực đội đổi và giữ nhất quán
  const id0 = X.S.team[0];
  const gMoi = X.rollGear(X.S, X.rngFrom(99), 3, 2); gMoi.lv = 9;
  X.S.bag.push(gMoi); X.equip(X.S, id0, gMoi);
  const moi2 = X.lucDoiMinh();
  T('đổi đồ làm thay đổi lực đội', moi2 !== moi1, `${moi1} -> ${moi2}`);
  X.go(new X.MapScr(0, 1)); await e.tick(520, 40);
  T('sau đổi đồ, ải đêm hiện đúng lực mới ' + moi2, (await doc()).includes(String(moi2)));

  T('không phát sinh lỗi chạy mã', !e.errs.length, e.errs[0] || '');
  console.log(`lực đội nhất quán: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})().catch(err => { console.error('HONG', err); process.exit(2); });
