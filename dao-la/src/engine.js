// ===== Luật trận đấu: không đụng tới màn hình, trả về danh sách sự kiện để vẽ =====
if (typeof KIT !== 'undefined') {
  for (const id of SP_IDS) {
    const k = KIT[id]; if (!k || !SPECIES[id]) continue;
    if (k.kn) for (const m in k.kn) KN[m] = Object.assign({}, k.kn[m]);
    const s = SPECIES[id];
    if (KN[s.bo[0]]) KN[s.bo[0]].n = 1;
    if (s.bo2 && KN[s.bo2[0]]) KN[s.bo2[0]].n = 1;
    for (const u of [s.ult, s.ult2]) if (u && KN[u]) KN[u].ult = 1;
    if (k.ke) for (const m in k.ke) VAN[m] = k.ke[m];
    if (k.bidong) { NET[id] = Object.assign({ ap: (NET[id] && NET[id].ap) || 'con' }, k.bidong); VAN_NET[id] = k.bidong.mo; }
    if (k.bidong2) { NET[id + '2'] = Object.assign({ ap: (NET[id + '2'] && NET[id + '2'].ap) || 'con' }, k.bidong2); VAN_NET[id + '2'] = k.bidong2.mo; }
  }
}
if (typeof napKit26 === 'function') napKit26();
const DAU_MAX = 5, DAU_TEN = { dien: 'Điện', xu: 'Xu', voi: 'Vôi' }, dauTen = l => DAU_TEN[l] || l;
function knEff(k, dang) {
  const d = KN[k]; if (!d) return null;
  if (dang === 2 && d.dang2) {
    const o = Object.assign({ ten: d.ten }, d.dang2);
    if (d.n) o.n = d.n; if (d.ult) o.ult = d.ult;
    if (o.cd == null && d.cd != null) o.cd = d.cd;
    return o;
  }
  return d;
}
function gopBo(d, bo) {
  if (!bo) return d;
  const o = Object.assign({}, d);
  for (const k of ['suc', 'hoi', 'khien', 'no', 'noM', 'xuyen', 'chi', 'rut', 'cuop', 'hut', 'hoiM', 'hoiY', 'hoiA', 'khoa', 'cuop_tot']) if (bo[k]) o[k] = (o[k] || 0) + bo[k];
  for (const k of ['day', 'pha', 'tan', 'sach', 'nhanh', 'keo', 'lan_xau', 'chuyen', 'rutB']) if (bo[k]) o[k] = bo[k];
  if (bo.gay) {
    const g = (o.gay || []).map(x => x.slice());
    for (const e of bo.gay) { const at = g.findIndex(x => x[0] === e[0]); if (at >= 0) g[at] = e.slice(); else g.push(e.slice()); }
    o.gay = g;
  }
  for (const k of ['hoiT', 'khienT']) if (bo[k]) { o[k] = Object.assign({}, o[k]); for (const c in bo[k]) o[k][c] = (o[k][c] || 0) + bo[k][c]; }
  if (bo.cho) o.cho = [...(o.cho || []), ...bo.cho];
  if (bo.tu) o.tu = [...(o.tu || []), ...bo.tu];
  return o;
}
function rngFrom(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function gearSum(gears, them) {
  const s = { cong: 0, mau: 0, thu: 0, toc: 0, chi: 0, set: {} };
  if (them) for (const k in them) if (k in s) s[k] = r2(s[k] + them[k]);
  for (const g of gears) if (g) {
    for (const [k, v] of gearLines(g)) s[k] = r2(s[k] + v);
    s.set[g.bo] = (s.set[g.bo] || 0) + 1;
  }
  if (s.set.gom >= 2) s.mau = r2(s.mau + SETS.gom.v2);
  if (s.set.bac >= 2) s.toc = r2(s.toc + SETS.bac.v2);
  if (s.set.bac >= 3) s.chi = r2(s.chi + SETS.bac.v3);
  if (s.set.luavan >= 2) s.thu = r2(s.thu + SETS.luavan.v2);
  if (s.set.dong >= 2) s.cong = r2(s.cong + SETS.dong.v2);
  return s;
}
// một món: {id, o, bo, q, lv, main, sub:[[dòng, trị]]}; nhân GEAR_MUL để đồ cũ trong bản lưu cũng cân lại đồng đều
const GEAR_MUL = 0.045, gearSub = v => Math.max(0.1, Math.round(v * GEAR_MUL * 10) / 10);
const gearLines = g => [[g.main, Math.max(0.1, Math.round((LINE[g.main].b + LINE[g.main].up * g.lv) * (1 + (g.q - 1) * 0.3) * GEAR_MUL * 10) / 10)], ...g.sub.map(([k, v]) => [k, gearSub(v)])];

// đã lớn chưa: con thường thì phải tiến hoá, thú câu đố (một dạng) thì tới đúng cấp tiến hoá là tự lớn, nên cùng cấp cùng bước lớn là ngang nhau
const daLon = (id, lv, evo) => !!evo || !!SPECIES[id].mot && lv >= EVO_LV;
// them: phần trăm cộng thêm từ duyên và bị động của cả đội; suu: phần cộng thẳng từ Sưu tập (cộng sau phần trăm)
function statsOf(id, lv, evo, gears = [], them, suu = null) {
  const sp = SPECIES[id], lon = daLon(id, lv, evo), m = (16 + lv) / 26 * (lon ? EVO_MUL : 1), g = gearSum(gears, them), b = evo === 2 && sp.st2 ? sp.st2 : sp.st, f = suu || (them && them.suu) || null;
  const r = (v, p) => Math.round(v * m * (1 + p / 100));
  return { hp: r(b[0], g.mau) + (f && f.mau || 0), atk: r(b[1], g.cong) + (f && f.cong || 0), mag: r(b[2], g.cong) + (f && f.cong || 0),
    def: r(b[3], g.thu) + (f && f.thu || 0), res: r(b[4], g.thu) + (f && f.thu || 0),
    spd: Math.round(b[5] * (0.8 + lv * 0.02) * (lon ? 1.1 : 1) * (1 + g.toc / 100)) + (f && f.toc || 0), crit: r2(8 + g.chi), set: g.set };
}
// phần cộng của một con. ks: khoá bị động của cả đội (bị động giúp cả đội), nen: phần riêng của con đó từ duyên
const THEM0 = () => ({ mau: 0, thu: 0, toc: 0, cong: 0, chi: 0, khien: 0, nang: 0, hoi: 0, giam: 0 });
// mức bị động cho cả đội, riêng từng dạng: [chỉ số, mức]
const TANG_DOI = { thung: ['khien', 8], thung1: ['khien', 8], loa: ['toc', 5], loa1: ['toc', 8], rua: ['nang', 20], rua1: ['nang', 25], lac: ['cong', 7], lac1: ['cong', 10] };
function themOf(ks, nen) {
  const o = Object.assign(THEM0(), nen);
  for (const k of ks) if (TANG_DOI[k]) { const [c, m] = TANG_DOI[k]; o[c] = r2(o[c] + m); }
  return o;
}
const powerOf = s => Math.round(s.hp * 0.4 + Math.max(s.atk, s.mag) * 2.4 + (s.def + s.res) * 0.8 + s.spd * 0.8 + s.crit * 1.5);

const CRIT = 1.5;
/* Nhịp trận: không có vòng đấu. Mỗi con tự chờ tới lượt mình, nhịp lượt tỉ lệ thuận trực tiếp với Tốc hiệu dụng (Tốc gấp đôi thì số lượt gấp đôi).
   NHIP: cứ chừng này lượt của cả trận thì luật chung và khánh đá chạy một lần. HOT: từ lượt này trời nắng gắt, cứ HOT_BUOC lượt đòn đau thêm 20% */
const NHIP = 6, HOT = 40, HOT_BUOC = 4, HANG_DAI = 14;
const nangGat = n => n >= HOT ? r2(1 + 0.2 * (Math.floor((n - HOT) / HOT_BUOC) + 1)) : 1;
const r2 = v => { const n = Math.round(v * 100) / 100; return Object.is(n, -0) ? 0 : n; };
const so = v => {
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) return '0';
    const n = Number.isInteger(v) ? v : Math.round(v * 1e4) / 1e4;
    return String(Object.is(n, -0) ? 0 : n).replace('.', ',');
  }
  return String(v).replace('.', ',');
};
const xau = v => Object.keys(v.fx).some(k => FX[k].xau);
const gocMau = v => v.max / (v.boss || 1); // phần trăm máu của trùm tính theo máu gốc
const nhieuDich = d => d.to === 'E' || d.to === '2' || !!d.to && d.to[0] === 'r'; // chiêu trúng từ hai mục tiêu
const coTot = v => Object.keys(v.fx).some(f => !FX[f].xau && f !== 'che'); // đang có hiệu ứng tốt, không tính Được che
const ptMau = (v, pc) => Math.max(1, Math.round(gocMau(v) * pc / 100));

/* Bị động chạy ở đâu. dau: đầu lượt mình kể cả lượt bị mất vì Tê hay Ngủ gật, luot: đầu lượt mình khi còn đi được, cuoi: cuối lượt mình, xong: sau một kỹ năng của mình (n nhát trúng),
   danh: sau một nhát của mình, trung: sau khi trúng một nhát, ra / vao: hệ số nhân sát thương gây ra / nhận vào */
const NET_HK = {
  cualo: { ra: (b, u, v) => v.fx.bong ? 1.25 : 1 },
  cualo2: { xong(b, u, d, n) { if (d.suc && n) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } } },
  culi: { ra: (b, u, v) => b.vuaDi[v.side] === v ? 1.3 : 1 },
  culi2: { cuoi(b, u) { if (b.may(30)) { b.net(u); b.addFx(u, 'ne', 2); } } },
  nieu: { dau(b, u) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } },
  nieu2: { trung(b, v, u) { if (u.hp > 0 && b.may(45)) { b.net(v); b.addFx(u, 'bong', 2, v, 7); } } },
  den: { dau(b, u) { if (b.may(50)) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'bong', 2, u, 5); } } } },
  den2: { xong(b, u, d) { if (d.to === 'a' || d.to === 'A') { b.net(u); b.noDoi(u.side, 10); } } },
  thoiloi: { trung(b, v) { if (!v.lan1 && v.hp > 0 && v.hp < v.max * 0.4) { v.lan1 = 1; b.net(v); b.addFx(v, 'ne', 2); } } },
  thoiloi2: { ra: (b, u, v) => !v.fx.cham ? 1 : b.speed(v) * 2 < b.speed(u) ? 2.0 : 1.3 },
  ngheo: { cuoi(b, u) { if (u.hp < u.max) { b.net(u); b.healU(u, 4); } } },
  ngheo2: { ra: (b, u, v) => r2((u.hp < u.max * 0.5 ? 1.35 : 1) * (v.shield > 0 || v.phaLuot === b.luotSo ? 1.4 : 1)) },
  muc: { trung(b, v, u) { if (u.hp > 0 && b.may(35)) { b.net(v); b.addFx(u, 'cay', 1, v, 20); } } },
  mang: { dau(b, u) { if (u.soLuot > 1 && (u.lon = u.lon || 0) < 5) { u.lon++; const cu = u.mag; u.mag = Math.round(u.mag0 * (1 + 0.06 * u.lon)); b.net(u, `Phép ${cu} lên ${u.mag} (+${6 * u.lon}%)`); } } },
  mang2: { ra: (b, u, v) => 1 + 0.16 * Math.min(3, Object.keys(v.fx).filter(k => FX[k].xau).length) },
  chung2: { ra: (b, u, v) => v.vuaHoi && b.luotSo - v.vuaHoi.t <= Math.max(2, b.live(0).length + b.live(1).length) ? 1.4 : 1 }, chuoi: {}, chung: {}, trau: {}, muc2: {}, coi2: {}, thung: {}, thung2: {}, loa: {}, rua: {}, lac: {}, co: {}, phoi: {}, phich: {}, tivi: {},
  chuoi2: { danh(b, u, v) { if (v.hp > 0 && b.may(45)) { b.net(u); b.addFx(v, 'cham', 2, undefined, 30); } } },
  trau2: { danh(b, u, v) { if (v.hp > 0 && b.may(30)) { b.net(u); b.addFx(v, 'cay', 2, undefined, 20); } }, ra: (b, u, v) => coTot(v) ? 1.35 : 1 },
  vere: { danh(b, u, v, d, dg) { if (d.to === 'e' && heKN(d, u) === 'dien') { const x = b.bat(v.side, v); if (x) { b.net(u); b.raw(x, Math.max(1, Math.round(dg * 0.25)), 'dien', `văng 25% của ${dg}`, v); } } } },
  vere2: { dau(b, u) { if (b.may(35)) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'cham', 2, u, 30); } } } },
  de: { chi: (b, u) => u.hp > u.max * 0.7 ? 20 : 0 },
  de2: { danh(b, u, v, d, dg) { if (d.to === 'e' && b.may(55)) { const x = b.bat(v.side, v); if (x) { b.net(u); b.raw(x, Math.max(1, Math.round(dg * 0.5)), heKN(d, u), `quờ trúng, 50% của ${dg}`, v); } } } },
  loa2: { danh(b, u, v) { if (v.no > 0 && b.may(50)) { b.net(u); b.cuop(u, v, 15); } } },
  coc: { trung(b, v, u, real) { if (real > 0 && u.hp > 0) { b.net(v); b.raw(u, Math.max(1, Math.round(real * 0.2)), 'dien', `giật lại 20% của ${real}`, v); } } },
  coc2: { dau(b, u) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'uot', 2, u); } } },
  nghe: { vao: (b, u, v) => v.fx.gong ? 0.8 : 1 },
  nghe2: { vao: (b, u, v, d) => d.k === 'p' ? 0.7 : 1 },
  rua2: { cuoi(b, u) { if (b.units.every(x => x === u || x.hp <= 0 || b.speed(x) >= b.speed(u))) { b.net(u); for (const x of b.live(u.side)) b.shieldU(x, 5); } } },
  heo: { cuoi(b, u) { b.net(u); b.addNo(u, 10); } },
  heo2: { trung(b, v) { if (b.may(25)) { b.net(v); b.noDoi(v.side, 4); } } },
  coi: { ra: (b, u, v) => u.mt === v ? 1 + 0.1 * u.stk : 1 },
  dieu: { ra: (b, u) => u.fx.nhanh ? 1.2 : 1 },
  dieu2: { nua: 30 },
  co2: { luot(b, u) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } },
  mocau: { luot(b, u) { u.gioThuan = 0; if (b.may(35)) { u.gioThuan = 1; b.net(u, 'gió thuận +25%'); } }, ra: (b, u) => u.gioThuan ? 1.25 : 1 },
  mocau2: { vao: (b, u, v) => v.chan !== v.soLuot ? 0.65 : 1, trung(b, v) { v.chan = v.soLuot; } },
  lac2: { trung(b, v) { if (!v.lanTang && v.hp > 0 && v.hp < v.max * 0.5) { v.lanTang = 1; const a = v.atk, t = v.spd; v.atk = Math.round(a * 1.25); v.spd = Math.round(t * 1.25); b.net(v, `Công ${a} lên ${v.atk}, Tốc ${t} lên ${v.spd}`); } } },
  gieng: { dau(b, u) { if (u.soLuot % 2 === 0) { b.net(u); b.noDoi(u.side, 13); } } },
  rom: { ra: (b, u) => u.soLuot >= 4 ? 1.25 : 1 },
  voi: { ra: (b, u, v, d) => d.n ? 1.35 : 1 },
  taudien: {}, taudien2: {}, phongdat: {}, phongdat2: {}, roinuoc: {}, roinuoc2: {}, sieuthuoc: {}, sieuthuoc2: {}, kemdao: {}, kemdao2: {},
  matna: { dau(b, u) { if (u.soLuot % 2 === 0) b.net(u, 'trời đổ tối'); } },
  matna2: { dau(b, u) { if (u.soLuot % 2 === 0) b.net(u, 'trời đổ tối'); }, ra: (b, u) => u.soLuot > 0 && u.soLuot % 2 === 0 ? 1.25 : 1 },
};

/* Bị động nhánh 1 (v2.6): chạy luật của bị động gốc, móc nào ghi ở đây thì thay móc cùng tên. Móc mới: ne (vừa né được), vo (khiên vừa bị đánh vỡ), day (vừa đẩy lùi v), banCuoi (đồng đội x tung chiêu cuối),
   tuMat (tự trả máu), song (phần trăm máu lúc đứng dậy), khienV (hệ số khiên nhận được), xuyen (phần trăm thủ bỏ qua), bay (bẫy nổ hoặc vừa giật dây) */
const NET1_HK = {
  cualo: { danh(b, u, v) { if (v.fx.bong && u.noBong !== b.luotSo) { u.noBong = b.luotSo; b.net(u); b.addNo(u, 10); } } },
  thoiloi: { trung(b, v) { if (!v.lan1 && v.hp > 0 && v.hp < v.max * 0.5) { v.lan1 = 1; b.net(v); b.addFx(v, 'ne', 2); } }, ne(b, v) { b.net(v); for (const x of b.live(1 - v.side)) b.addFx(x, 'uot', 2, v); } },
  mang: { khienV: v => 1 + 0.08 * (v.lon || 0) },
  vere: { danh(b, u, v, d, dg, crit) { if (d.to === 'e' && heKN(d, u) === 'dien') { const x = b.bat(v.side, v), te = crit && v.hp > 0; if (x || te) b.net(u); if (te) b.thu(u, v, 'te', 35, 1); if (x) b.raw(x, Math.max(1, Math.round(dg * 0.3)), 'dien', `văng 30% của ${dg}`, v); } } },
  nghe: { vao: (b, u, v) => v.fx.gong ? 0.75 : 1, trung(b, v) { if (v.khienLuot === b.luotSo) return; const t = b.yeu(v.side); if (t) { v.khienLuot = b.luotSo; b.net(v); b.shieldU(t, 5); } } },
  dieu: { day(b, u, v) { b.net(u); b.addNo(v, -12); } },
  culi: { ra: (b, u, v) => b.vuaDi[v.side] === v ? 1.25 : 1, danh(b, u, v) { if (v.fx.bong && u.hp < u.max && u.hoiLuot !== b.luotSo) { u.hoiLuot = b.luotSo; b.net(u); b.healU(u, 5); } } },
  ngheo: { cuoi(b, u) { const du = Math.round(gocMau(u) * 0.07 * b.healK()) - (u.max - u.hp); b.net(u); if (u.hp < u.max) b.healU(u, 7); if (du > 0) b.shieldU(u, 0, 'từ phần hồi dư', du); } },
  de: { chi: (b, u) => u.hp > u.max * 0.6 ? 25 : 0, danh(b, u, v, d, dg, crit) { if (crit && (u.dau.dien || 0) < DAU_MAX) { b.net(u); b.tichDau(u, 'dien', 1); } } },
  co: { ra: (b, u) => b.live(u.side).some(x => x !== u && x.fx.nhanh) ? 1.5 : 1, danh(b, u, v, d, dg, crit) { if (crit && (u.tocT = u.tocT || 0) < 3) { u.tocT++; const a = u.spd; u.spd = Math.round(a * 1.09); b.net(u, `Tốc ${a} lên ${u.spd}`); } } },
  chung: { khienV: () => 1.95 / 1.6, vo(b, v) { if (v.voLuot === b.luotSo) return; v.voLuot = b.luotSo; b.net(v); for (const x of b.live(v.side)) if (x !== v) b.shieldU(x, 8); } },
  rua: { banCuoi(b, u) { const l = [0, 1, 2].filter(j => u.cd[j] > 0); if (l.length) { b.net(u); for (const j of l) { u.cd[j]--; b.push('rut', { u, i: j, cd: u.cd[j] }); } } } },
  nieu: { dau(b, u) { const t = b.yeu(u.side); if (t) { b.net(u); if (t.hp < t.max) b.healU(t, 6); b.shieldU(t, 4); } } },
  den: { dau(b, u) { if (b.may(60)) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'bong', 2, u, 6); } } }, ra: (b, u, v, d) => d._noi ? 1.15 : 1 },
  thung: { ra: (b, u) => u.shield > 0 ? 1.2 : 1 },
  muc: { trung(b, v, u) { if (u.hp > 0 && b.may(40)) { b.net(v); b.addFx(u, 'cay', 2, v, 25); } }, ra: (b, u, v) => v.fx.cay ? 1.2 : 1 },
  chuoi: { song: 35 },
  trau: {}, loa: {}, lac: {}, taudien: {}, sieuthuoc: {}, phongdat: {},
  coc: { trung(b, v, u, real) { if (real > 0 && u.hp > 0) { b.net(v); b.raw(u, Math.max(1, Math.round(real * 0.25)), 'dien', `giật lại 25% của ${real}`, v); } }, tuMat(b, u, n) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.raw(t, Math.max(1, Math.round(n * 0.25)), 'dien', `25% của ${n} máu tự trả`, u); } } },
  heo: { cuoi(b, u) { b.net(u); b.addNo(u, 18); }, vao: (b, u, v) => r2(1 - 0.06 * (v.dau.xu || 0)) },
  coi: { ra: (b, u, v) => u.mt === v ? r2(1 + 0.11 * u.stk) : 1, xuyen: (b, u, v) => u.mt === v && u.stk >= 3 ? 20 : 0 },
  mocau: { luot(b, u) { u.gioThuan = 0; if (b.may(30)) { u.gioThuan = 1; b.net(u, 'gió thuận +25%'); b.noDoi(u.side, 6); } } },
  matna: { dau(b, u) { if (u.soLuot % 2 === 0) { b.net(u, 'trời đổ tối'); b.noDoi(u.side, 5); for (const x of b.live(u.side)) if (x.hp < x.max) b.healU(x, 3); } } },
  roinuoc: { bay(b, u, v) { if (v && v.hp > 0 && v.no > 0) { b.net(u); b.cuop(u, v, 15); } } },
  kemdao: { danh(b, u, v) { if (v.fx.cham && u.noCham !== b.luotSo) { u.noCham = b.luotSo; b.net(u); b.addNo(u, 10); } } },
};
// hiệu ứng xấu mà kỹ năng được phép tiêu, kéo dài, chép sang con khác: trừ mất lượt và các dấu hẹn giờ
const XAU_GIU = ['te', 'ngu', 'hen', 'khoa'], xauDuoc = v => Object.keys(v.fx).filter(f => FX[f].xau && !XAU_GIU.includes(f)), xauDem = v => Math.min(3, Object.keys(v.fx).filter(f => FX[f].xau && f !== 'hen' && f !== 'khoa').length);

const manhNhat = (v, f) => tangOf(v, f).reduce((a, b) => !a || b.m > a.m ? b : a, null);
const khienTran = v => Math.round(v.max * KHIEN_TRAN / 100);
const MANG_CO = ['lan1', 'day1']; // cờ bị động chỉ nổ một lần: đợt 2 giữ nguyên, không cho nổ lại
class Battle {
  // cho: chỗ đứng của từng con, 0 bên trái, 1 ở giữa, 2 bên phải (nhìn từ phía người chơi; hai bên cùng số là đứng đối mặt). Theo thứ tự trong đội, riêng trùm và con đứng một mình thì luôn ở giữa. Hiện chưa ảnh hưởng gì tới trận
  // teams: [[{id, lv, evo, gears, boss}], [...]]; luat: luật riêng của cành trên Cây Đa hoặc của ải đêm
  // ht: hành trang bên mình, lấy từ hoTro(): { rieng: { id: { them, ds } }, suu, hs, bau, qua, dich, dichSuu }. dich: phần cộng cho mỗi con địch (chỉ thú câu đố)
  constructor(teams, rnd = Math.random, luat = null, ht = null) {
    ht = this.ht = ht || {}; const mg = ht.mang || null; this.luat = luat;
    const ks = teams.map(t => t.map(u => netK(u.id, u.evo))), rg = ht.rieng || {}, co0 = { them: THEM0(), ds: [] };
    this.pvp = ht.pvp ? 1 : 0; this.mySide = ht.mySide ? 1 : 0;
    this.bau2 = [BAU[ht.bau] ? { k: ht.bau, n: mg ? mg.bauN || 0 : 0 } : null, BAU[ht.bau1] ? { k: ht.bau1, n: 0 } : null];
    this.bau = this.bau2[this.mySide];
    this.qua2 = [(ht.qua || []).slice(), (ht.qua1 || []).slice()];
    this.qua = this.qua2[this.mySide];
    this.an_ = mg ? mg.an_ || 0 : 0; this.luotSo = 0; this.daAn = -1;
    this.tk = Object.assign({ day: 0, koBong: 0, vong: 0, cuoi: 0, te: 0, guc: 0 }, mg && mg.tk, { vong: 0 }); // sổ của bên người chơi, để xét câu đố và ấn
    this.rnd = rnd; this.dang = null; this.vuaDi = [null, null]; this.q = []; this.over = 0; this.ev = []; this.log = []; this.cuaU = null; this.moi = new Set(); this.vuaDanh = [null, null]; this.vuaKN = [null, null]; this.inBay = 0; this.nuaCuoi = 0; this.inGiatDay = 0; this.inDocDu = 0; this.noPool = [0, 0];
    this.units = [];
    const giua = t => t.length === 1 ? 0 : t.findIndex(u => u.boss), choCua = (t, i) => { const g = giua(t); return g < 0 ? i : i === g ? 1 : i === 1 ? g : i; };
    teams.forEach((t, side) => t.forEach((u, i) => {
      const bo = side ? ((ht.rieng1 && ht.rieng1[u.id]) || Object.assign({}, co0, { them: ht.dich || co0.them })) : rg[u.id] || co0, th = themOf(ks[side], bo.them), fSuu = side ? (ht.dichSuu || null) : (ht.suu || null), s = statsOf(u.id, u.lv, u.evo, u.gears || [], th, fSuu), nt = netLuat(u.id, u.evo), ntK = netK(u.id, u.evo), hp = Math.round(s.hp * (u.hpm || 1));
      const x = { side, i: choCua(t, i), cho: choCua(t, i), id: u.id, lv: u.lv, evo: u.evo ? +u.evo : 0, nt, ntK, n1: ntK !== nt ? 1 : 0, oVua: null, khoaO: null, hen: null, cheBoi: null, chePc: 0, luot: u.luot || 1, el: SPECIES[u.id].el, el2: SPECIES[u.id].el2 || null, boss: u.boss ? u.hpm : 0, max: hp, hp, atk: Math.round(s.atk * (u.manh || 1)), mag: Math.round(s.mag * (u.manh || 1)), mag0: Math.round(s.mag * (u.manh || 1)), nk: ntK !== nt ? Object.assign({}, NET_HK[nt], NET1_HK[nt]) : NET_HK[nt] || {}, giam: th.giam, them: th, bo, def: s.def, res: s.res, spd: s.spd, crit: s.crit, set: s.set,
        kn: knOf(u.id, u.evo), cd: [0, 0, 0, 0], no: 0, shield: 0, fx: {}, tang: {}, docLop: 0, soLuot: 0, con: nt === 'phoi' ? 0 : 1, daDay: 0, themLuot: 0, laThem: 0, immune: 0, jit: rnd(), ten: tenThu(u.id, u.evo), dang: 1, dau: {}, bay: null, truoc: null, gioThuan: 0, vuaHoi: null, giatLuot: -1, docLuot: -1 };
      x.suat = x.kn.map(k => KN[k] && KN[k].suat ? { co: KN[k].suat.co, max: KN[k].suat.co, nap: KN[k].suat.nap, dem: 0 } : null);
      if (luat) {
        if (luat.cong) { const m = 1 + luat.cong / 100; x.atk = Math.round(x.atk * m); x.mag = Math.round(x.mag * m); x.mag0 = Math.round(x.mag0 * m); }
        if (luat.giap) x.def = Math.max(1, Math.round(x.def * (1 + luat.giap / 100)));
        if (luat.khang) x.res = Math.max(1, Math.round(x.res * (1 + luat.khang / 100)));
        if (luat.chi) x.crit += luat.chi;
      }
      if (!side && mg && mg.doi) { const cu = mg.doi.find(m => m.id === x.id); if (cu) { x.hp = cu.hp > 0 ? Math.min(x.max, cu.hp + Math.round(x.max * 0.2)) : 0; x.no = cu.no || 0; for (const k of MANG_CO) if (k in cu) x[k] = cu[k]; } }
      this.units.push(x);
    }));
    this.ghi('info', null, 'Vào trận.' + (luat ? ` Luật ở đây: ${luat.ten}. ${luat.mo}.` : ''));
    if (luat) {
      const stL = [];
      if (luat.cong) stL.push(`Công và Phép ${luat.cong > 0 ? '+' : '−'}${Math.abs(luat.cong)}%`);
      if (luat.giap) stL.push(`Giáp ${luat.giap > 0 ? '+' : '−'}${Math.abs(luat.giap)}%`);
      if (luat.khang) stL.push(`Kháng ${luat.khang > 0 ? '+' : '−'}${Math.abs(luat.khang)}%`);
      if (luat.chi) stL.push(`Chí mạng ${luat.chi > 0 ? '+' : '−'}${Math.abs(luat.chi)}%`);
      if (stL.length) this.ghi('info', null, `Luật ${luat.ten}: cả hai bên ${stL.join(', ')}.`);
    }
    // Sưu tập cộng thẳng cho cả đàn (kể cả ban đêm)
    if (ht.suu && ht.suu.n) this.ghi('ht', null, `Sưu tập (${ht.suu.n} loài) cộng thẳng cho cả đội: ${lc(moSuu(ht.suu))}.`);
    // Duyên riêng từng con
    for (const x of this.units) if (!x.side && x.bo.ds.length) {
      this.ghi('ht', x, `${this.goi(x)} được cộng riêng: ${lc(moThem(x.bo.them))}.`); this.trong = 1;
      for (const d of x.bo.ds) this.ghi('info', x, `Duyên ${d.ten} bậc ${d.b}, với ${d.ai}: ${lc(d.mo)}.`);
      this.trong = 0;
    }
    if (ht.hs && ht.hs !== 1 && this.units.some(x => x.bo.ds.length)) this.ghi('info', null, 'Ban đêm, duyên chỉ còn một nửa (số ở trên đã tính), sưu tập giữ nguyên.');
    if (this.bau) { const B = BAU[this.bau.k]; this.ghi('ht', null, `Bảo vật ${B.ten}: ${lc(B.cach)}. Đủ ${B.du} ${B.dv}: ${lc(moHT(B))}.`); }
    if (this.qua.some(Boolean)) this.ghi('ht', null, 'Túi quà: ' + this.qua.filter(Boolean).map(k => QUA[k].ten).join(', ') + '.');
    if ((ht.dich && Object.values(ht.dich).some(Boolean)) || (ht.dichSuu && ht.dichSuu.n)) {
      const m = [ht.dich && Object.values(ht.dich).some(Boolean) ? lc(moThem(ht.dich)) : '', ht.dichSuu && ht.dichSuu.n ? 'sưu tập ' + lc(moSuu(ht.dichSuu)) : ''].filter(Boolean).join('; ');
      this.ghi('ht', null, `${teams[1].length > 1 ? 'Địch' : this.goi(this.units[this.units.length - 1])} soi được bộ sưu tập nên cũng được cộng: ${m}.`);
    }
    const daRua = [0, 0];
    for (const x of this.units) {
      if (mg && !x.side) continue;
      const th1 = x.them; if (NET[x.nt].doi) this.net(x, netChu(NET[x.ntK].mo, x.side).replace(/\.$/, ''), 1);
      if (x.set.gom >= 3) this.shieldU(x, SETS.gom.v3, 'bộ Gốm Cổ'); if (th1.khien) this.shieldU(x, th1.khien, 'lúc vào trận');
      if (th1.nang) {
        if (this.noChung(x.side)) {
          const kR = ks[x.side].find(k => TANG_DOI[k] && TANG_DOI[k][0] === 'nang'), rN = kR ? TANG_DOI[kR][1] : 0, ri = Math.round(th1.nang - rN);
          if (rN && !daRua[x.side]) { daRua[x.side] = 1; this.addNo(x, rN); }
          if (ri > 0) this.addNo(x, ri);
        } else this.addNo(x, Math.round(th1.nang));
      }
      if (x.nt === 'co') { this.net(x, null, 1); this.addFx(x, 'ne', 2); }
      if (teams[x.side].some(v => netLuat(v.id, v.evo) === 'thung2')) this.addFx(x, ['hang', 'nhanh', 'hoi'][Math.floor(rnd() * 3)], 2, undefined, 20);
    }
    for (const s of [0, 1]) if (this.noChung(s)) this.syncNo(s, Math.max(0, ...this.live(s).map(u => u.no)));
    this.ev = [];
  }
  // ---- nhật ký ---- mỗi dòng: { r lượt thứ mấy của trận, t loại, u, v, s chữ, ct cách tính, n số liệu, c dòng con }
  ghi(t, u, s, o) { const e = Object.assign({ r: this.luotSo, t, u, s, c: this.trong ? 1 : 0 }, o); this.log.push(e); return e; }
  goi(u) { return `[${u.side}${u.ten}]`; }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  may(p) { return this.rnd() * 100 < p; }
  live(side) { return this.units.filter(u => u.side === side && u.hp > 0); }
  bat(side, tru) { const l = this.live(side).filter(x => x !== tru); return l.length ? l[Math.floor(this.rnd() * l.length)] : null; }
  speed(u) { return Math.max(1, u.spd * (1 - mucOf(u, 'cham') / 100) * (1 + mucOf(u, 'nhanh') / 100)); }
  yeu(side) { return this.live(side).sort((p, q) => p.hp / p.max - q.hp / q.max)[0]; }
  // ---- hàng chờ ---- con: phần đường còn lại tới lượt kế (1 là vừa đi xong, 0 là tới lượt). buoc: khoảng chờ giữa hai lượt, tỉ lệ nghịch tuyến tính với Tốc (Tốc gấp đôi => số lượt gấp đôi!)
  troiToi(side) { return this.live(side).some(x => (x.nt === 'matna' || x.nt === 'matna2') && x.soLuot > 0 && x.soLuot % 2 === 0); }
  buoc(u) { const v = this.speed(u) / 100, n = this.luat && this.luat.nguoc ? 1 / v : v, t0 = this.troiToi(u.side), t1 = this.troiToi(1 - u.side), mn = t0 && !t1 ? 1.15 : 1; return 1 / (n * (u.luot > 1 ? u.luot : 1) * (u.nt === 'phoi' && u.soLuot < 4 ? 1.25 : 1) * mn); }
  cho(u) { return u.con * this.buoc(u); }
  soToc(a, b) { const k = this.luat && this.luat.nguoc ? -1 : 1; return k * (this.speed(b) - this.speed(a)) || a.jit - b.jit; }
  truocSau(a, b) { const d = this.cho(a) - this.cho(b); return Math.abs(d) > 1e-9 ? d : this.soToc(a, b); }
  xep() { this.q = this.units.filter(u => u.hp > 0 && u !== this.dang).sort((a, b) => this.truocSau(a, b)); if (this.dang && this.dang.hp > 0) this.q.unshift(this.dang); }
  // con x có đi trước lượt kế của u không (u đang đi)
  kipDi(x, u) { return this.cho(x) < this.buoc(u) - 1e-9; }
  // những lượt sắp tới, con đang đi đứng đầu. Tốc đổi giữa chừng thì hàng này đổi theo và khớp 100% thứ tự đi thật (kể cả khi bằng thời điểm chờ)
  hang(n = HANG_DAI) {
    if (this.over) return []; const l = this.units.filter(u => u.hp > 0).map(u => ({ u, t: u === this.dang ? -1 : this.cho(u), b: this.buoc(u) })), o = [];
    while (l.length && o.length < n) { let m = l[0]; for (const x of l) if (x.t < m.t - 1e-9 || Math.abs(x.t - m.t) <= 1e-9 && this.soToc(x.u, m.u) < 0) m = x; o.push(m.u); m.t = Math.max(0, m.t) + m.b; } return o;
  }
  get cur() { return this.q[0]; }
  push(t, o) { this.ev.push(Object.assign({ t }, o)); }
  take() { const e = this.ev; this.ev = []; return e; }
  net(u, s, im) { if (!im) this.push('net', { u, s }); this.ghi('net', u, `Bị động ${NET[u.ntK].ten} của ${this.goi(u)}${s ? ': ' + s : ''}.`); }

  // Đi tới lượt kế tiếp. Trả về con được đi, hoặc null nếu trận đã xong
  next() {
    for (;;) {
      if (this.check()) return null;
      this.dang = null; this.xep(); const u = this.q[0], qua = Math.max(0, this.cho(u)); this.trong = 0;
      if (!this.luotSo) { this.push('round', { n: 1 }); this.ghi('info', null, 'Thứ tự mở màn: ' + this.q.map(x => `${this.goi(x)} (Tốc ${Math.round(this.speed(x))})`).join(', ') + '.'); }
      for (const x of this.q) x.con = Math.max(0, x.con - qua / this.buoc(x));
      u.con = 0; this.dang = u; const n = ++this.luotSo; this.tk.vong = n; u.daDay = 0; u.laThem = u.themLuot; u.themLuot = 0; u.soLuot++;
      if (n >= HOT && (n - HOT) % HOT_BUOC === 0) { if (n === HOT) this.push('round', { n, hot: 1 }); this.ghi('info', null, `Nắng gắt: mọi đòn đánh ×${so(nangGat(n))}.`); }
      if (n % NHIP === 1) { this.luatChung((n - 1) / NHIP + 1); this.nap('luot'); this.bauNo(); }
      if (u.hp > 0) this.luatRieng(u);
      if (u.hp > 0 && u.them.hoi && u.hp < u.max) this.healU(u, r2(u.them.hoi), 'nhờ duyên');
      if (u.nk.dau && u.hp > 0) u.nk.dau(this, u);
      if (this.check()) return null; this.xep(); if (u.hp <= 0) continue;
      this.trong = 0; this.moi.clear();
      const mat = u.fx.te ? 'te' : u.fx.ngu ? 'ngu' : null;
      if (mat) {
        this.cuaU = u; this.ghi('luot', u, `${this.goi(u)} ${mat === 'te' ? 'bị Tê' : 'đang Ngủ gật'} nên mất lượt.`); this.trong = 1; if (mat === 'te') delete u.fx.te; u.immune = 3; this.push('skip', { u, id: mat }); if (u.side) this.tk.te++;
        const tv = this.live(1 - u.side).find(x => x.nt === 'tivi'); if (tv) { this.net(tv); this.raw(u, ptMau(u, 10), 'dien', '10% máu tối đa'); }
        this.endTurn(u); continue;
      }
      this.cuaU = u; this.push('turn', { u, hang: this.hang() }); this.trong = 0; if (u.nk.luot) u.nk.luot(this, u); this.trong = 0;
      return u;
    }
  }
  // luật nhắm vào một con mỗi bên: đầu trận rồi cứ NHIP lượt chạy một lần. k: lần thứ mấy
  luatChung(k) {
    const l = this.luat; if (!l) return; const L = () => this.ghi('info', null, `Luật ${l.ten}:`);
    if (l.khoa) { const f = this.live(1); for (const u of f) delete u.fx.gong; if (f.length > 1) { L(); this.push('luat', { v: f[k % f.length] }); this.addFx(f[k % f.length], 'gong', 9); } }
    if (l.set) { L(); for (const s of [0, 1]) { const t = this.live(s).sort((p, q) => q.hp - p.hp)[0]; if (t) this.push('luat', { v: t }), this.matLuat(t, l.set, 'dien', l.set + '% máu tối đa'); } }
    if (l.setNo) { const ds = [0, 1].map(s => this.live(s).filter(u => u.no > 0).sort((p, q) => q.no - p.no)[0]).filter(Boolean); if (ds.length) { L(); for (const t of ds) this.push('luat', { v: t }), this.addNo(t, -l.setNo); } }
  }
  // luật áp dụng cho mọi con: chạy ở đầu lượt của từng con
  luatRieng(u) {
    const l = this.luat; if (!l) return; let da = 0; const L = () => { if (!da) { da = 1; this.ghi('info', u, `Luật ${l.ten}:`); this.push('luat', { v: u }); } };
    if (l.hoiV && u.hp < u.max) { L(); this.healU(u, l.hoiV, 'luật ' + l.ten); }
    if (l.nang) { L(); this.addNo(u, l.nang); }
    if (l.uot) { L(); this.addFx(u, 'uot', 2); }
    if (l.chay && (l.chay === 1 || u.soLuot % 2 === 0) && u.el !== 'lua' && u.el !== 'nuoc' && u.el2 !== 'lua' && u.el2 !== 'nuoc') { L(); this.addFx(u, 'bong', 1); }
    if (l.matV) { L(); this.matLuat(u, l.matV, null, l.matV + '% máu tối đa'); }
  }
  matLuat(v, pc, el, vi) { const d0 = ptMau(v, pc), d = Math.min(d0, v.shield + Math.max(0, v.hp - 1)); if (d > 0) this.raw(v, d, el, vi + (d < d0 ? ', không thể gục do luật' : '')); else this.ghi('dmg', v, `${this.goi(v)} chỉ còn 1 máu nên không mất thêm do luật ${this.luat.ten}.`); }
  // luật lấy máu: chạy khi xong mỗi NHIP lượt
  luatSau() {
    const l = this.luat; if (!l || !l.cuoiMat) return;
    this.trong = 0; this.ghi('info', null, `Luật ${l.ten}:`);
    for (const s of [0, 1]) { const t = this.live(s).sort((p, q) => q.hp - p.hp)[0]; if (t) this.push('luat', { v: t }), this.matLuat(t, l.cuoiMat, 'dat', l.cuoiMat + '% máu tối đa'); }
  }
  // ---- bảo vật làng ---- cach: việc vừa xảy ra; đầy thì đợi hết hành động rồi mới nổi lên
  nap(cach, side) {
    const sides = this.pvp ? (side == null ? [0, 1] : [side]) : [0];
    for (const s of sides) {
      const b = this.bau2[s]; if (!b || BAU[b.k].nap !== cach || b.n >= BAU[b.k].du) continue;
      b.n++; if (s === this.mySide) this.push('bau', { n: b.n, side: s });
    }
  }
  bauNo() {
    for (const s of (this.pvp ? [0, 1] : [0])) {
      const b = this.bau2[s]; if (!b || b.n < BAU[b.k].du || !this.live(0).length || !this.live(1).length) continue;
      const B = BAU[b.k]; b.n = 0; b.lan = (b.lan || 0) + 1; const tr = this.trong; this.trong = 0;
      const evO = { k: b.k, ten: B.ten, side: s }; if (s === this.mySide) evO.n = 0;
      this.push('ht', evO); this.ghi('ht', null, `${this.pvp ? (s === this.mySide ? 'Bên bạn: ' : 'Đối thủ: ') : ''}Bảo vật ${B.ten} đủ ${B.du} ${B.dv}: ${lc(moHT(B))}.`); this.trong = 1;
      this.giup(B, B.to === 'E' ? this.live(1 - s) : this.live(s), B.ten, s); this.trong = tr;
    }
  }
  // tác dụng chung của quà và bảo vật lên từng con
  giup(d, ds, ten, side = 0) {
    if (d.no && d.to === 'A') this.noDoi(side, d.no);
    for (const v of ds) {
      if (d.dung) { v.hp = ptMau(v, d.dung); v.fx = {}; v.shield = 0; v.con = 1; this.push('day', { v, h: v.hp }); this.ghi('hoi', v, `${this.goi(v)} đứng dậy với ${v.hp} máu, vào lại hàng chờ.`); continue; }
      if (v.hp <= 0) continue; if (d.sach) this.clean(v); if (d.hoi) this.healU(v, d.hoi); if (d.khien) this.shieldU(v, d.khien); if (d.no && d.to !== 'A') this.addNo(v, d.no);
      if (d.mat) this.raw(v, ptMau(v, d.mat), null, d.mat + '% máu tối đa'); for (const [f, n, m] of d.cho || []) this.addFx(v, f, n, undefined, m); for (const [f, n, m] of d.gay || []) this.addFx(v, f, n, undefined, m);
      if (d.day && v.hp > 0) this.dayCuoi(v);
    }
  }
  // đẩy xuống cuối hàng chờ. Bị đẩy rồi thì phải đi xong một lượt mới đẩy được nữa
  dayCuoi(v) {
    if (v.ntK === 'rua2') { this.ghi('fx', v, `${this.goi(v)} không bị đẩy lượt nhờ ${NET.rua2.ten}.`); return 0; }
    if (v === this.dang) return 0; if (v.daDay) { this.ghi('fx', v, `${this.goi(v)} vừa bị đẩy rồi, chưa đẩy thêm được.`); return 0; }
    const x = Math.max(0, ...this.units.filter(u => u.hp > 0 && u !== v && u !== this.dang).map(u => this.cho(u))); v.daDay = 1; v.themLuot = 0; v.con = Math.max(x + 1e-4, this.cho(v) + 0.3 * this.buoc(v)) / this.buoc(v);
    this.xep(); this.ghi('fx', v, `${this.goi(v)} bị đẩy xuống cuối hàng chờ.`); this.push('delay', { v, hang: this.hang() }); return 1;
  }
  // ---- quà quê ---- i: ô trong túi. Ăn không mất lượt, mỗi lượt một món
  viAn(i, side = this.mySide) { const Q = this.qua2[side] || [], k = Q[i], u = this.cur; if (!k) return 'Ô này trống'; if (!u || u.side !== side) return 'Chờ tới lượt đội mình'; if (this.daAn === this.luotSo) return 'Mỗi lượt chỉ dùng một món'; if (!this.anAi(i, side).length) return 'Chưa có đồng đội nào gục'; return ''; }
  anAi(i, side = this.mySide) { const Q = this.qua2[side] || [], d = QUA[Q[i]]; if (!d) return []; return d.to === 'g' ? this.units.filter(u => u.side === side && u.hp <= 0) : d.to === 'e' || d.to === 'E' ? this.live(1 - side) : this.live(side); }
  an(i, v, side = this.mySide) {
    if (this.viAn(i, side)) return false; const Q = this.qua2[side], k = Q[i], d = QUA[k], l = this.anAi(i, side), mot = d.to === 'a' || d.to === 'e' || d.to === 'g'; if (mot && !l.includes(v)) v = l[0];
    Q[i] = null; this.daAn = this.luotSo; if (side === this.mySide) this.an_++; this.trong = 0; this.ghi('ht', null, `${side === this.mySide ? 'Đội mình' : 'Đối thủ'} dùng ${d.ten}${mot ? (d.to === 'e' ? ' lên ' : ' cho ') + this.goi(v) : ''}: ${lc(moHT(d))}.`); this.trong = 1; this.push('ht', { k, ten: d.ten, v: mot ? v : null, side }); this.giup(d, mot ? [v] : l, d.ten, side); this.trong = 0; this.check(); return true;
  }
  // tự đánh thì lấy quà lúc nào: chỉ khi đáng dùng. Trả về [ô, con] hoặc null
  thinkQua(side = this.mySide) {
    const u = this.cur, me = this.live(side), yeu = me.slice().sort((p, q) => p.hp / p.max - q.hp / q.max)[0], dich = this.live(1 - side), Q = this.qua2[side] || [];
    for (let i = 0; i < Q.length; i++) {
      const k = Q[i]; if (!k || this.viAn(i, side)) continue; const d = QUA[k], l = this.anAi(i, side);
      if (d.to === 'g') return [i, l[0]]; if (d.to === 'a' && (d.hoi || d.khien)) { if (yeu.hp < yeu.max * 0.5 && yeu.shield < yeu.max * 0.2) return [i, yeu]; continue; }
      if (d.to === 'a' && d.no) { if (u.no < this.canNo(u) && u.no + d.no >= this.canNo(u)) return [i, u]; continue; } if (d.to === 'a') { if (!u.fx.hang && this.luotSo > NHIP && (this.can(u, 3) || this.can(u, 2))) return [i, u]; continue; }
      if (d.to === 'A') { if (me.filter(v => v.hp < v.max * 0.75 || xau(v)).length > 1) return [i, null]; continue; } if (d.to === 'E') { if (dich.length > 1 && this.luotSo > NHIP) return [i, null]; continue; }
      const t = dich.filter(v => this.kipDi(v, u)).sort((p, q) => q.no - p.no)[0]; if (t && this.luotSo > NHIP) return [i, t];
    }
    return null;
  }
  // ---- nộ ----
  noChung(side) { return this.live(side).find(x => x.nt === 'taudien' || x.nt === 'taudien2') || null; }
  noMaxOf(u) { return this.live(u.side).some(x => x.nt === 'taudien2') ? 150 : NO_MAX; }
  canNo(u) { return u.nt === 'muc2' ? 75 : NO_MAX; }
  syncNo(side, val) { const l = this.live(side), mx = l.some(x => x.nt === 'taudien2') ? 150 : NO_MAX, v = clamp(val, 0, mx); this.noPool[side] = v; for (const x of l) if (x.no !== v) { const d = v - x.no; x.no = v; this.push('no', { u: x, d, no: v }); } return v; }
  addNo(u, n, im) {
    if (u.hp <= 0) return 0;
    if (n > 0 && this.luat && this.luat.it) n = Math.round(n * this.luat.it);
    const tc = this.noChung(u.side);
    if (tc) {
      const a = u.no, mx = this.noMaxOf(u), v = clamp(a + n, 0, mx), d = v - a;
      if (d) {
        const l = this.live(u.side), cu = l.map(x => x.no);
        this.syncNo(u.side, v);
        if (!im) this.ghi('no', null, `${u.side ? 'Phe địch' : 'Đội mình'} ${d > 0 ? '+' + d : '−' + -d} nộ chung: ` + l.map((x, i) => `${this.goi(x)} ${cu[i]} thành ${x.no}`).join(', ') + '.');
      }
      return d;
    }
    const a = u.no; u.no = clamp(u.no + n, 0, NO_MAX); const d = u.no - a;
    if (d) { this.push('no', { u, d, no: u.no }); if (!im) this.ghi('no', u, `${this.goi(u)} ${d > 0 ? '+' + d : '−' + -d} nộ (${a} thành ${u.no}).`); }
    return d;
  }
  noDoi(side, n) {
    const l = this.live(side); if (!l.length) return;
    const tc = this.noChung(side);
    if (tc) { this.addNo(tc, n); return; }
    const cu = l.map(u => u.no); for (const u of l) this.addNo(u, n, 1);
    this.ghi('no', null, `${side ? 'Phe địch' : 'Đội mình'} +${this.luat && this.luat.it ? Math.round(n * this.luat.it) : n} nộ: ` + l.map((u, i) => `${this.goi(u)} ${cu[i]} thành ${u.no}`).join(', ') + '.');
  }
  cuop(u, v, n) {
    n = Math.min(n, v.no); if (n <= 0 || u.hp <= 0) return;
    if (this.noChung(v.side)) { this.addNo(v, -n); }
    else { v.no -= n; this.push('no', { u: v, d: -n, no: v.no }); this.ghi('no', v, `${this.goi(v)} bị lấy ${n} nộ (còn ${v.no}).`); }
    this.addNo(u, n);
  }

  // ---- chọn kỹ năng ---- i: ô 0..3. Trả về lý do nếu chưa dùng được
  vi(u, i) {
    if (KN_MO[i] > u.lv) return `Mở khi đạt cấp ${KN_MO[i]}`;
    if (i === 3) return u.no >= this.canNo(u) ? '' : `Cần đủ ${this.canNo(u)} nộ, đang có ${u.no}`;
    if (i > 0 && u.fx.nghen) return 'Đang bị Niêm Phong, chỉ dùng được ô 1 và chiêu cuối';
    if (u.fx.khoa && u.khoaO === i) return 'Đang bị Khoá chiêu, dùng kỹ năng khác';
    const d = knEff(u.kn[i], u.dang), st = u.suat && u.suat[i];
    if (st && st.co <= 0) return `Hết suất, còn ${st.nap - st.dem} lượt nữa nạp lại`;
    if (u.cd[i] > 0) return `Còn chờ ${u.cd[i]} lượt`;
    if (d && d.gia && d.gia.no && u.no < d.gia.no) return `Cần ${d.gia.no} nộ, đang có ${u.no}`;
    return '';
  }
  can(u, i) { return !this.vi(u, i); }
  coO(u) { return [0, 1, 2, 3].some(i => this.can(u, i)); }
  duSau(u, k, v) {
    const d = knEff(k, u.dang); if (!d || !d.sau || !u.truoc) return false;
    const [ma, bo] = d.sau;
    if (ma === 'khac') { if (u.truoc.k === k) return false; } else if (gocKN(u.truoc.k) !== gocKN(ma)) return false;
    if (bo && bo.cung_dich) return v ? u.truoc.v === v : !!(u.truoc.v && u.truoc.v.hp > 0);
    return true;
  }
  duKhi(u, k, v) {
    const d = knEff(k, u.dang); if (!d || !d.khi) return false;
    const [dk] = d.khi, foes = this.live(1 - u.side), own = this.live(u.side);
    if (dk === 'minh_duoi_nua') return u.hp < u.max * 0.5;
    if (dk === 'dich_dinh_xau') return v ? xau(v) : foes.some(x => xau(x));
    if (dk === 'minh_co_khien') return u.shield > 0;
    if (dk === 'dich_duoi_nua') return v ? v.hp < v.max * 0.5 : foes.some(x => x.hp < x.max * 0.5);
    if (dk === 'nhanh_hon') return v ? this.speed(u) > this.speed(v) : foes.some(x => this.speed(u) > this.speed(x));
    if (dk === 'dich_day_no') return v ? v.no >= this.canNo(v) : foes.some(x => x.no >= this.canNo(x));
    if (dk.startsWith('dich_')) { const f = dk.slice(5); return v ? !!v.fx[f] : foes.some(x => x.fx[f]); }
    if (dk.startsWith('minh_')) return !!u.fx[dk.slice(5)];
    const maxL = Math.max(2, foes.length + own.length);
    if (dk === 'ban_vua_hoi') { const ok = x => x.vuaHoi && (this.luotSo - x.vuaHoi.t) <= maxL; return v && v.side === u.side ? ok(v) : own.some(ok); }
    if (dk === 'ban_vua_danh_cung_dich') { const vd = this.vuaDanh[u.side]; if (!vd || vd.u === u || (this.luotSo - vd.t) > maxL) return false; return v ? vd.ds.has(v) : foes.some(x => vd.ds.has(x)); }
    return false;
  }
  duDK(u, i, v) { const k = u.kn[i]; return this.duSau(u, k, v) || this.duKhi(u, k, v); }
  effD(u, k, v, o = null) {
    let d = Object.assign({ _k: k }, knEff(k, u.dang));
    const sOk = o ? o.sau : this.duSau(u, k, v), kOk = o ? o.khi : this.duKhi(u, k, v);
    if (d.chep) { const m = this.vuaKN[u.side]; if (m && m.u !== u) { const s = m.d; d = gopBo(d, { gay: (s.gay || []).filter(g => !(d.gay || []).some(x => x[0] === g[0])), day: s.day, pha: s.pha, tan: s.tan, xuyen: s.xuyen, keo: s.keo, lan_xau: s.lan_xau }); d._chep = m.k; } }
    if (d.sau && sOk) { d = gopBo(d, d.sau[1]); d._noi = 1; }
    if (d.khi && kOk) d = gopBo(d, d.khi[1]);
    if (d.xa) {
      const n = o && o.xa != null ? o.xa : (u.dau[d.xa[0]] || 0);
      if (n > 0) {
        d.suc = (d.suc || 0) + n * d.xa[1];
        if (d.xa_luot && d.gay) { const [f, per] = d.xa_luot, them = Math.min(3, n * per); d.gay = d.gay.map(g => g[0] === f ? [g[0], g[1], g[2] + them] : g); }
      }
    }
    return d;
  }
  targets(u, k) {
    const t = knEff(k, u.dang).to, foes = this.live(1 - u.side), own = this.live(u.side);
    if (t === 'e') { const g = foes.filter(f => f.fx.gong); return g.length ? g : foes; }
    if (t === 'a' || t === 'A') return own;
    return t === 's' ? [u] : foes;
  }
  // các hệ số nhân của một đòn, hệ số nào cũng làm tròn 2 số lẻ để nhật ký bấm máy tính ra đúng
  nhan(u, v, d) {
    const F = [], A = this.sucGop(u, d), D0 = d.k === 'c' ? v.def : v.res, xp = Math.min(Math.max(80, d.xuyen || 0), (d.xuyen || 0) + (u.nk.xuyen ? u.nk.xuyen(this, u, v) : 0)), D = Math.round(D0 * (1 - mucOf(v, 'nut') / 100) * (1 - xp / 100)), l = this.luat;
    const g = r2(A / (A + D)); F.push([`${d.k === 'c' ? 'Giáp' : 'Kháng'} ${D}${v.fx.nut ? ' đã nứt' : ''}`, g]);
    const el = heKN(d, u), m = elMul(el, v.el, v.el2);
    if (m !== 1) {
      const td = v.el2 ? `${EL[v.el].ten}/${EL[v.el2].ten}` : EL[v.el].ten;
      F.push([m === 0 ? `${td} vô hiệu ${EL[el].ten}` : m > 1 ? `${EL[el].ten} khắc ${td}` : `${td} kháng ${EL[el].ten}`, m]); F[F.length - 1].he = 1;
    }
    if (el === 'dien' && v.fx.uot) F.push(['địch Ướt', 1.3]);
    if (u.fx.hang) F.push(['Hăng', r2(1 + mucOf(u, 'hang') / 100)]); if (u.fx.cay) F.push(['Cay mắt', r2(1 - mucOf(u, 'cay') / 100)]);
    if (d.neu && v.fx[d.neu[0]]) F.push([`địch ${FX[d.neu[0]].ten}`, r2(1 + d.neu[1] / 100)]); if (d.no_xau) { const n = xauDem(v); if (n) F.push([`tiêu ${n} hiệu ứng xấu`, r2(1 + n * d.no_xau / 100)]); } if (d.ket && v.hp < v.max * 0.5) F.push(['địch dưới nửa máu', r2(1 + d.ket / 100)]);
    if (u.nk.ra) { const x = u.nk.ra(this, u, v, d); if (x !== 1) F.push([NET[u.ntK].ten, r2(x)]); }
    if (v.nk.vao) { const x = v.nk.vao(this, u, v, d); if (x !== 1) F.push([NET[v.ntK].ten, r2(x)]); }
    if (u.fx.cay && nhieuDich(d) && this.live(v.side).some(x => x.nt === 'culi2')) F.push([NET.culi2.ten, 0.6]);
    if (this.live(u.side).some(x => x.ntK === 'loa1')) { if (this.speed(u) > this.speed(v)) F.push([NET.loa1.ten, 1.1]); }
    if (this.live(u.side).some(x => x.nt === 'taudien2') && u.no > 80) F.push([NET.taudien2.ten, 1.12]);
    if (v.fx.doc && v.docLop > 0 && this.live(1 - v.side).some(x => x.nt === 'sieuthuoc2')) F.push([NET.sieuthuoc2.ten, r2(1 + 0.05 * v.docLop)]);
    if (d.to === 'e' && this.live(v.side).length > 1 && this.live(v.side).some(x => x.nt === 'phongdat2')) F.push([NET.phongdat2.ten, 0.91]);
    if (u.set.rom >= 2) F.push(['bộ Lửa Rơm', 1 + SETS.rom.v2 / 100]); if (u.set.rom >= 3 && u.soLuot <= 2) F.push(['Lửa Rơm hai lượt đầu', 1 + SETS.rom.v3 / 100]); if (u.set.suong >= 3 && xau(v)) F.push(['bộ Sương Muối', 1 + SETS.suong.v3 / 100]);
    if (v.giam) F.push(['duyên đỡ bớt', Math.round(1000 - v.giam * 10) / 1000]);
    if (l && l.el && l.el === el) F.push([l.ten, 1.25]); if (l && l.elM && el && l.elM[el]) F.push([l.ten, r2(1 + l.elM[el] / 100)]); if (l && l.k) F.push([l.ten, d.k === l.k ? 1.35 : 0.65]); if (l && l.nau && d.n) F.push([l.ten, l.nau]); if (l && l.o23 && (d._k ? (d._k === u.kn[1] || d._k === u.kn[2]) : (KN[u.kn[1]] === d || KN[u.kn[2]] === d))) F.push([l.ten, l.o23]); if (l && l.nhieu && (d.to === 'E' || d.to === '2' || d.to[0] === 'r')) F.push([l.ten, l.nhieu]);
    if (this.nuaCuoi && d.ult) F.push(['bẫy cản chiêu cuối', 0.5]);
    let tang = 1; for (let i = 1; i < F.length; i++) if (F[i][1] > 1 && !F[i].he) tang *= F[i][1]; if (tang > TANG_TRAN) F.push([`trần tăng ×${TANG_TRAN}`, Math.round(TANG_TRAN / tang * 1000) / 1000]);
    if (this.luotSo >= HOT) F.push(['nắng gắt', nangGat(this.luotSo)]);
    return F;
  }
  // giá trị của một chỉ số lúc này: Giáp và Kháng đang Nứt thì yếu đi, Tốc tính cả Chậm và Lộng gió, máu của trùm tính theo máu gốc
  cs(u, c) { const nu = 1 - mucOf(u, 'nut') / 100; return Math.round(c === 'cong' ? u.atk : c === 'phep' ? u.mag : c === 'giap' ? u.def * nu : c === 'khang' ? u.res * nu : c === 'toc' ? this.speed(u) : c === 'mau' ? gocMau(u) : c === 'mat' ? (u.max - u.hp) / (u.boss || 1) : c === 'khien' ? u.shield : 0); }
  // sức gộp: mọi chỉ số góp vào nhân hệ số của nó. Chỉ ăn một chỉ số thì chính là chỉ số đó
  sucGop(u, d) { if (!d.theo) return d.k === 'c' ? u.atk : u.mag; let t = 0; for (const c in d.theo) t += this.cs(u, c) * d.theo[c]; return Math.max(1, Math.round(t)); }
  goc(u, d, v) { let t = 0; for (const [c, p] of phanSuc(d)) t += this.cs(u, c) * p / 100; if (d.them) for (const c in d.them) t += this.csThem(u, v, c) * d.them[c] / 100; return Math.round(t); }
  // phần cộng thẳng vào sát thương gốc: máu đã mất hay khiên của mình, máu tối đa hay máu đã mất của mục tiêu (trùm tính theo máu gốc)
  csThem(u, v, c) { return c === 'mauD' ? v ? Math.round(gocMau(v)) : 0 : c === 'matD' ? v ? Math.round((v.max - v.hp) / (v.boss || 1)) : 0 : this.cs(u, c); }
  cachTinh(u, d, goc, v) { const hoa = t => t[0].toUpperCase() + t.slice(1); return [...phanSuc(d).map(([c, p]) => `${hoa(CS[c].ten)} ${this.cs(u, c)} × ${p}%`), ...Object.keys(d.them || {}).map(c => `${hoa(CS[c].ten)} ${this.csThem(u, v, c)} × ${d.them[c]}%`)].join(' + ') + ` = ${goc}`; }
  // phần cộng thẳng theo chỉ số của con dùng kỹ năng, cho hồi máu và khiên
  phanCS(u, t) { let s = 0; if (t) for (const c in t) s += this.cs(u, c) * t[c] / 100; return Math.round(s); }
  calc(u, v, k) { const d = this.effD(u, k, v); return d && d.suc ? this.nhan(u, v, d).reduce((a, f) => a * f[1], this.goc(u, d, v)) : 0; } // sát thương trung bình, chưa chí mạng, chưa trừ khiên
  critOf(u, d) { return r2(u.crit + (d.chi || 0) + (u.nk.chi ? u.nk.chi(this, u) : 0) + (u.fx.hang && this.live(u.side).some(x => x.ntK === 'lac1') ? 15 : 0)); }

  // trừ máu: khiên đỡ trước, Bắp Chuối gượng dậy một lần. Trả về phần máu mất thật
  lose(v, d, xk) {
    const sh = xk ? 0 : Math.min(v.shield, d); v.shield -= sh; const real = Math.min(v.hp, d - sh); v.hp -= real;
    if (real + sh > 0 && v.fx.ngu) { delete v.fx.ngu; this.tinh = v; }
    const day = v.hp <= 0 && v.nt === 'chuoi' && !v.day1; if (day) v.day1 = 1;
    if (v.hp <= 0 && !day) { if (!v.side) this.tk.guc++; else if (v.fx.bong) this.tk.koBong++; }
    return { sh, real, day };
  }
  sau(v, day) {
    if (this.tinh === v) { this.tinh = null; if (v.hp > 0) { v.immune = 2; this.push('fx', { v, id: 'ngu', off: 1 }); this.ghi('fx', v, `${this.goi(v)} bị đánh nên tỉnh ngủ.`); } }
    if (day) { v.hp = ptMau(v, v.nk.song || 20); v.fx = {}; this.net(v, `đứng dậy với ${v.hp} máu`); this.push('heal', { v, h: v.hp, hp: v.hp }); if (v.nk.song) this.addFx(v, 'hang', 2, undefined, 35); }
    else if (v.hp <= 0) { if (v.bay) { v.bay = null; this.push('bay', { u: v, on: 0 }); } this.push('ko', { v }); this.ghi('ko', v, `${this.goi(v)} gục.`); this.nap('guc'); if (v.nt === 'taudien2' && !this.live(v.side).some(x => x.nt === 'taudien2')) { for (const x of this.live(v.side)) if (x.no > NO_MAX) this.addNo(x, NO_MAX - x.no); } }
  }
  ketQua(d, o, v, hp0) { return `${d} sát thương${o.sh ? `, khiên đỡ ${o.sh}` : ''}, mất ${o.real} máu (${hp0} còn ${v.hp})`; }
  // sát thương phụ (sét giật lại, văng, dội đòn): không chí mạng, không kéo theo bị động khác
  raw(v, d, el, vi, tu) { const hp0 = v.hp, o = this.lose(v, d); this.push('dmg', { v, d, sh: o.sh, real: o.real, el, hp: v.hp, shield: v.shield, tu: tu && tu !== v ? tu : null }); this.ghi('dmg', v, `${this.goi(v)} nhận ${this.ketQua(d, o, v, hp0)}${vi ? ', ' + vi : ''}.`, { v, d, sh: o.sh, real: o.real, hp0, hp1: v.hp }); this.sau(v, o.day); }
  clean(v) { const k = Object.keys(v.fx).filter(x => FX[x].xau); if (!k.length) return 0; const doiToc = k.includes('cham'); for (const x of k) { delete v.fx[x]; if (x === 'doc') v.docLop = 0; } if (doiToc) this.xep(); this.push('clean', { v, hang: doiToc ? this.hang() : null }); this.ghi('fx', v, `${this.goi(v)} được gỡ ${k.map(x => FX[x].ten).join(', ')}.`); return k.length; }
  tan(v) { const k = Object.keys(v.fx).filter(x => !FX[x].xau); if (!k.length) return; const doiToc = k.includes('nhanh'); for (const x of k) { delete v.fx[x]; if (x === 'nhanh') this.xep(); this.push('fx', { v, id: x, off: 1, hang: x === 'nhanh' ? this.hang() : null }); } if (doiToc) this.xep(); this.ghi('fx', v, `${this.goi(v)} mất ${k.map(x => FX[x].ten).join(', ')}.`); }
  hit(u, v, k, dIn, noBay) {
    const d = dIn || this.effD(u, k, v), G0 = x => this.goi(x), el = heKN(d, u), mul = elMul(el, v.el, v.el2);
    const kichBay = () => { if (!noBay && !this.inBay && v.bay && v.bay.khi === 'bi_danh' && v.hp > 0 && u.hp > 0 && u.side !== v.side) this.noBay(v, u); };
    if (mul === 0) {
      const F = this.nhan(u, v, d), goc = this.goc(u, d, v), pc = this.critOf(u, d), hp0 = v.hp;
      F.push(['dao động', 1]);
      this.push('hit', { u, v, d: 0, sh: 0, real: 0, crit: false, mul: 0, el, k: d.k, hp: v.hp, shield: v.shield, big: false });
      this.ghi('hit', u, `${G0(v)} nhận ${this.ketQua(0, { sh: 0, real: 0 }, v, hp0)}, vô hiệu.`, { v, d: 0, sh: 0, real: 0, hp0, hp1: v.hp, goc, F, crit: false, pc,
        ct: this.cachTinh(u, d, goc, v) + F.map(([t, x]) => ` × ${so(x)} (${t})`).join('') + ' = 0' });
      kichBay(); return 0;
    }
    if (v.fx.ne) { delete v.fx.ne; this.push('miss', { u, v }); this.ghi('ne', v, `${G0(v)} Né được, không mất máu.`); if (v.nk.ne) v.nk.ne(this, v, u); kichBay(); return 0; }
    if (d.pha && v.shield > 0) { v.phaLuot = this.luotSo; this.ghi('khien', v, `${G0(v)} bị phá ${v.shield} khiên.`); v.shield = 0; this.push('pha', { v }); }
    if (d.tan) this.tan(v);
    const F = this.nhan(u, v, d), pc = this.critOf(u, d), crit = this.may(pc); if (crit) F.push(['chí mạng', CRIT]);
    if (v.nk.nua && this.may(v.nk.nua)) F.push([NET[v.ntK].ten, 0.5]);
    F.push(['dao động', r2(0.95 + this.rnd() * 0.1)]);
    const goc = this.goc(u, d, v), ctGoc = this.cachTinh(u, d, goc, v), dg0 = Math.max(1, Math.round(F.reduce((a, f) => a * f[1], goc)));
    // Phỗng Đất: đòn đơn trúng đồng đội chia đều cho các con còn đứng bên mình (đồng đội chia đòn không bao giờ bị gục bởi phần chia của chính phe mình)
    const pd = d.to === 'e' && u.side !== v.side ? this.live(v.side).find(x => x.nt === 'phongdat' || x.nt === 'phongdat2') : null;
    const dong = pd ? this.live(v.side) : null;
    let dg = dg0, chia = [];
    if (pd && dong.length > 1) {
      const phan = Math.floor(dg0 / dong.length);
      let daChia = 0;
      for (const x of dong) if (x !== v && phan > 0) {
        const toiDa = x.shield + Math.max(0, x.hp - 1);
        const cho = Math.min(phan, toiDa);
        if (cho > 0) { chia.push([x, cho]); daChia += cho; }
      }
      if (daChia > 0) { dg = Math.max(1, dg0 - daChia); }
    }
    // Được che: con đứng che chịu thay một phần, không bao giờ gục vì phần chịu thay
    const cb = v.fx.che && v.cheBoi && v.cheBoi.hp > 0 && v.cheBoi !== v && !chia.length ? v.cheBoi : null; let chePhan = 0;
    if (cb) { chePhan = Math.min(Math.floor(dg * v.chePc / 100), cb.shield + Math.max(0, cb.hp - 1)); dg = Math.max(1, dg - chePhan); }
    const hp0 = v.hp, khien0 = v.shield, o = this.lose(v, dg, d.xkhien);
    if (u.nt === 'coi') { if (u.mt === v) u.stk = Math.min(3, u.stk + 1); else { u.mt = v; u.stk = 1; } }
    this.push('hit', { u, v, d: dg, sh: o.sh, real: o.real, crit, mul, el, k: d.k, hp: v.hp, shield: v.shield, big: !!d.ult || crit });
    this.ghi('hit', u, `${G0(v)} nhận ${this.ketQua(dg, o, v, hp0)}${d.xkhien && khien0 > 0 ? ', xuyên qua khiên' : ''}${crit ? ', chí mạng' : ''}${chePhan > 0 ? `, ${G0(cb)} chịu thay ${chePhan}` : ''}${chia.length ? `, chia từ ${dg0} nhờ ${NET[pd.ntK].ten}` : ''}.`, { v, d: dg, dGoc: dg0, xk: d.xkhien ? 1 : 0, sh: o.sh, real: o.real, hp0, hp1: v.hp, goc, F, crit, pc,
      ct: ctGoc + F.map(([t, x]) => ` × ${so(x)} (${t})`).join('') + ` = ${dg0}` });
    if (chePhan > 0) this.raw(cb, chePhan, el, `chịu thay ${v.chePc}% cho ${G0(v)}`, v);
    if (chia.length) { this.net(pd); if (pd.ntK === 'phongdat1' && pd.chiaLuot !== this.luotSo && chia.some(([x]) => x.shield > 0)) { pd.chiaLuot = this.luotSo; for (const x of this.live(v.side)) if (x.hp < x.max) this.healU(x, 1); } for (const [x, cho] of chia) if (x.hp > 0) this.raw(x, cho, el, `chia đòn nhờ ${NET[pd.ntK].ten}`, v); }
    if (this.pvp) { this.nap('trung', v.side); if (mul > 1) this.nap('khac', u.side); }
    else { if (!v.side) this.nap('trung'); else if (mul > 1) this.nap('khac'); }
    this.sau(v, o.day);
    if (d.hut && o.real > 0) this.healV(u, o.real * d.hut / 100, `hút ${d.hut}% của ${o.real}`, 1);
    if (v.hp <= 0 && u.set.dong >= 3) this.healU(u, SETS.dong.v3, 'bộ Đồng Đen');
    if (v.fx.gai && u.hp > 0) { const g = mucOf(v, 'gai'); this.raw(u, Math.max(1, Math.round(dg * g / 100)), null, `Dội đòn ${g}% của ${dg}`, v); }
    if (khien0 > 0 && v.shield <= 0 && v.nk.vo && v.hp > 0) v.nk.vo(this, v);
    if (v.nk.trung && v.hp > 0) v.nk.trung(this, v, u, o.real);
    if (u.nk.danh && u.hp > 0) u.nk.danh(this, u, v, d, dg, crit);
    if (v.hp <= 0 && u.nt === 'chung2' && u.hp > 0 && u === this.dang && !u.laThem && !u.themLuot) { u.themLuot = 1; this.net(u, 'được đi thêm một lượt'); }
    kichBay();
    return 1;
  }
  noBay(chu, ke) {
    const bay = chu.bay; if (!bay || this.inBay) return null;
    chu.bay = null; this.inBay = 1;
    this.push('bay', { u: chu, on: 0, no: 1, v: ke, khi: bay.khi });
    this.ghi('info', chu, `Bẫy của ${this.goi(chu)} nổ${ke ? ' lên ' + this.goi(ke) : ''}!`);
    try { if (bay.lam) this.chayBay(chu, ke, bay.lam); if (chu.nk.bay && chu.hp > 0) chu.nk.bay(this, chu, ke); } finally { this.inBay = 0; }
    return bay;
  }
  chayBay(chu, ke, lam) {
    if (lam.suc && ke && ke.hp > 0 && chu.hp > 0) {
      const bd = Object.assign({ ten: 'Bẫy', to: 'e' }, lam);
      if (this.hit(chu, ke, null, bd, 1)) {
        for (const [f, p, t, m] of lam.gay || []) this.thu(chu, ke, f, p, t, m);
        if (lam.cuop && ke.no > 0) this.cuop(chu, ke, lam.cuop);
        if (lam.day && ke.hp > 0) this.dayCuoi(ke);
      }
    } else if (ke && ke.hp > 0) {
      for (const [f, p, t, m] of lam.gay || []) this.thu(chu, ke, f, p, t, m);
      if (lam.cuop && ke.no > 0) this.cuop(chu, ke, lam.cuop);
      if (lam.day && ke.hp > 0) this.dayCuoi(ke);
    }
    if (chu.hp > 0) {
      if (lam.noM) this.addNo(chu, lam.noM);
      if (lam.no) this.noDoi(chu.side, lam.no);
      if (lam.hoi || lam.hoiM) this.healU(chu, lam.hoi || lam.hoiM, 'từ bẫy');
      if (lam.khien) this.shieldU(chu, lam.khien, 'từ bẫy');
      for (const [f, t, m] of lam.tu || []) this.addFx(chu, f, t, undefined, m);
    }
  }
  tichDau(u, loai, sl) { const a = u.dau[loai] || 0; u.dau[loai] = Math.min(DAU_MAX, a + sl); if (u.dau[loai] !== a) { this.push('dau', { u, loai, n: u.dau[loai], d: u.dau[loai] - a }); this.ghi('info', u, `${this.goi(u)} tích ${u.dau[loai] - a} dấu ${dauTen(loai)} (${a} thành ${u.dau[loai]}).`); } }
  rutCho(u, n, tru = -1) { const ds = [0, 1, 2].filter(j => j !== tru && u.cd[j] > 0).sort((a, b) => u.cd[b] - u.cd[a]); if (!ds.length) return; const j = ds[0]; u.cd[j] = Math.max(0, u.cd[j] - n); this.push('rut', { u, i: j, cd: u.cd[j] }); this.ghi('info', u, `${this.goi(u)} rút ${n} lượt chờ cho ${KN[u.kn[j]].ten}.`); }
  // gỡ một vài hiệu ứng vì bị tiêu, bị cướp, bị ném đi
  // mất đúng một tầng (bị cướp), còn tầng khác thì hiệu ứng vẫn ở lại
  boTang(v, f, t, vi) { const l = tangOf(v, f).filter(x => x !== t); if (!t || !l.length) return this.boFx(v, [f], vi); v.tang[f] = l; v.fx[f] = Math.max(...l.map(x => x.n)); if (f === 'cham' || f === 'nhanh') this.xep(); this.push('fx', { v, id: f, hang: f === 'cham' || f === 'nhanh' ? this.hang() : null }); this.ghi('fx', v, `${this.goi(v)} mất một lớp ${FX[f].ten} ${t.m}% ${vi}, còn ${mucOf(v, f)}%.`); }
  boFx(v, ks, vi) { const l = ks.filter(f => v.fx[f]); if (!l.length) return; for (const f of l) { delete v.fx[f]; if (f === 'doc') v.docLop = 0; if (f === 'hen') v.hen = null; } const dt = l.includes('cham') || l.includes('nhanh'); if (dt) this.xep(); for (const f of l) this.push('fx', { v, id: f, off: 1, hang: dt ? this.hang() : null }); this.ghi('fx', v, `${this.goi(v)} hết ${l.map(f => FX[f].ten).join(', ')}${vi ? ' ' + vi : ''}.`); }
  // các tác dụng thêm lên một địch vừa trúng đòn (v2.6)
  them26(u, v, d, xau0) {
    if (v.hp <= 0) { if (d.lan_xau && xau0) this.lanXau(u, v, xau0); return; }
    if (d.no_xau) { const k = Object.keys(v.fx).filter(f => FX[f].xau && f !== 'hen' && f !== 'khoa'); this.boFx(v, k, 'vì bị tiêu'); }
    if (d.chuyen) { const ds = this.live(u.side).map(x => [x, xauDuoc(x)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length)[0]; if (ds) { const [x, l] = ds, f = l[0], t = manhNhat(x, f), n = Math.max(2, t ? t.n : x.fx[f]); this.boFx(x, [f], `vì bị ném sang ${this.goi(v)}`); this.addFx(v, f, n, undefined, t ? t.m : undefined, u); } }
    if (d.keo) { const l = xauDuoc(v); if (l.length) { for (const f of l) { const keo = x => Math.max(x, Math.min(KEO_TRAN, x + d.keo)); for (const x of tangOf(v, f)) x.n = keo(x.n); v.fx[f] = keo(v.fx[f]); this.push('fx', { v, id: f }); } this.ghi('fx', v, `Hiệu ứng xấu trên ${this.goi(v)} kéo dài thêm ${d.keo} lượt: ${l.map(f => FX[f].ten + ' ' + v.fx[f]).join(', ')}.`); } }
    if (d.lan_xau) this.lanXau(u, v, null);
    if (d.cuop_tot) { const l = Object.keys(v.fx).filter(f => !FX[f].xau && f !== 'che'); if (l.length) { if (this.may(d.cuop_tot)) { const f = l[Math.floor(this.rnd() * l.length)], t = manhNhat(v, f), n = Math.min(2, t ? t.n : v.fx[f]); this.boTang(v, f, t, `vì bị ${this.goi(u)} cướp`); this.addFx(u, f, n, undefined, t ? t.m : undefined, u); } else this.ghi('fx', v, `${this.goi(v)} giữ được hiệu ứng tốt (tỉ lệ cướp ${d.cuop_tot}%).`); } }
    if (d.khoa && v.oVua != null && v.hp > 0) { if (this.may(d.khoa)) { v.khoaO = v.oVua; this.addFx(v, 'khoa', 1); } else this.ghi('fx', v, `${this.goi(v)} không dính ${FX.khoa.ten} (tỉ lệ ${d.khoa}%).`); }
    if (d.hen && v.hp > 0) { v.hen = { u, d: Object.assign({ k: d.k, theo: d.theo, to: 'e', ten: d.ten }, d.hen[1]) }; this.addFx(v, 'hen', d.hen[0]); }
  }
  lanXau(u, v, san) { const l = san || xauDuoc(v).map(f => [f, v.fx[f]]); if (!l.length) return; const [f, n] = l.slice().sort((a, b) => b[1] - a[1])[0], t = manhNhat(v, f); for (const x of this.live(v.side)) if (x !== v) this.addFx(x, f, Math.min(2, n), v, t ? t.m : undefined, u); }
  // Hẹn nổ hết lượt đếm: nổ như một đòn của con đã đặt, dù con đó còn đứng hay không
  noHen(v) { const h = v.hen; v.hen = null; if (!h || v.hp <= 0) return; this.push('hen', { v, u: h.u }); this.ghi('info', v, `${h.d.ten} hẹn sẵn trên ${this.goi(v)} nổ.`); const iB = this.inBay; this.inBay = 1; try { if (h.d.suc) { if (!this.hit(h.u, v, null, h.d, 1)) return; } for (const [f, p, t, m] of h.d.gay || []) this.thu(h.u, v, f, p, t, m); if (h.d.cuop && v.no > 0) this.cuop(h.u, v, h.d.cuop); } finally { this.inBay = iB; } }
  // tu: con mà hiệu ứng này bay ra từ đó (bị động phản lại, lan sang con bên cạnh), chỉ để cảnh diễn vẽ cho đúng
  // thêm hay làm mới một tầng, trả về 0 khi chẳng đổi gì. Hết chỗ thì tầng mới phải mạnh hơn tầng yếu nhất mới thay được
  themTang(v, id, n, m, ai) {
    const e = FX[id], moi = v === this.cuaU ? 1 : 0, l = tangOf(v, id).slice(), cu = e.tang ? l.find(x => x.ai === ai) : l[0];
    if (cu) { if (e.tang) { cu.n = Math.max(cu.n, n); cu.m = Math.max(cu.m, m); cu.moi = moi; } else { if (m < cu.m) return 0; cu.n = m > cu.m ? n : Math.max(cu.n, n); cu.m = m; cu.ai = ai; cu.moi = moi; } }
    else { if (l.length >= (e.tang || 1)) { const y = l.reduce((a, b) => b.m < a.m ? b : a); if (y.m >= m) return 0; l.splice(l.indexOf(y), 1); } l.push({ ai, m, n, moi }); }
    v.tang[id] = l; v.fx[id] = Math.max(...l.map(x => x.n)); return 1;
  }
  addFx(v, id, n, tu, m = FX[id].muc, ai = tu || this.cuaU) { // tu: con gây ra, ghi lên màn; m: mức; ai: con đứng tên tầng này
    if (v.hp <= 0) return; const ten = FX[id].ten, mat = id === 'te' || id === 'ngu';
    if (v.nt === 'coi2' && id === 'cham') m = Math.round((m || FX.cham.muc) / 2);
    if (v.nt === 'coi2' && ['te', 'cay', 'ngu'].includes(id)) { this.ghi('fx', v, `${this.goi(v)} không bị ${ten} nhờ ${NET.coi2.ten}.`); return; }
    if (mat && (v.immune > 0 || v.fx.te || v.fx.ngu)) { this.ghi('fx', v, `${this.goi(v)} vừa mất lượt nên không dính ${ten}.`); return; }
    if (mat && v.boss && this.may(50)) { this.ghi('fx', v, `${this.goi(v)} là trùm, cưỡng lại được ${ten} (50%).`); return; }
    if (id === 'uot' && v.fx.bong) { delete v.fx.bong; this.push('fx', { v, id: 'bong', off: 1 }); this.ghi('fx', v, `${this.goi(v)} hết Bỏng vì bị Ướt.`); }
    if (id === 'bong' && v.fx.uot) { delete v.fx.uot; this.push('fx', { v, id: 'uot', off: 1 }); this.ghi('fx', v, `${this.goi(v)} đang Ướt nên không Bỏng, nhưng hết Ướt.`); return; }
    const lFx = this.luat, them = lFx && id !== 'te' && !(id === 'gong' && n > 5) ? (FX[id].xau ? lFx.fxXau : lFx.fxTot) || 0 : 0;
    if (them) n += them;
    if (id === 'doc') { v.docLop = v.fx.doc ? Math.min(FX.doc.lop, (v.docLop || 1) + 1) : 1; }
    if (m && !this.themTang(v, id, n, m, ai)) { this.ghi('fx', v, `${this.goi(v)} đang ${FX[id].xau ? 'bị' : 'có'} ${ten} ${mucOf(v, id)}%, mạnh hơn nên giữ nguyên.`); return; }
    if (!m) v.fx[id] = Math.max(v.fx[id] || 0, n); if (v === this.cuaU) this.moi.add(id); const doiToc = id === 'cham' || id === 'nhanh'; if (doiToc) this.xep(); this.push('fx', { v, id, hang: doiToc ? this.hang() : null, tu: tu && tu !== v ? tu : null }); this.ghi('fx', v, `${this.goi(v)} ${FX[id].xau ? 'bị' : 'nhận'} ${ten}${m ? ` ${m}%` : ''} ${id === 'gong' && n > 5 ? 'tới lần đổi sau' : v.fx[id] + ' lượt'}${id === 'doc' ? ` (${v.docLop}/${FX.doc.lop} lớp)` : ''}: ${lc(moFx(id, m))}${tangOf(v, id).length > 1 ? `, cộng dồn ${tangOf(v, id).length} lớp thành ${mucOf(v, id)}%` : ''}.`);
    if (them) this.ghi('info', v, `Luật ${lFx.ten}: ${ten} của ${this.goi(v)} kéo dài thêm ${them} lượt.`);
  }
  // thử gây hiệu ứng theo tỉ lệ, ghi cả lúc trượt
  thu(u, v, f, p, n, m) { if (v.hp <= 0) return; const q = Math.min(100, Math.round(p * (u.set.suong >= 2 ? 1 + SETS.suong.v2 / 100 : 1))); if (this.may(q)) this.addFx(v, f, n, undefined, m, u); else this.ghi('fx', v, `${this.goi(v)} không dính ${FX[f].ten} (tỉ lệ ${q}%).`); }
  healK() { return this.luat && this.luat.hoi != null ? this.luat.hoi : 1; }
  healV(v, n, vi, tuKN) {
    if (v.hp <= 0) return;
    const kH = this.healK(v), lanh = v.fx.cham && this.live(1 - v.side).some(x => x.nt === 'chuoi2') ? 0.5 : 1, muon = Math.round(n * kH * lanh), h = Math.min(v.max - v.hp, muon), a = v.hp, du = muon - h;
    if (h > 0) { v.hp += h; this.push('heal', { v, h, hp: v.hp }); }
    this.ghi('hoi', v, muon <= 0 ? `${this.goi(v)} không hồi được máu.` : `${this.goi(v)} hồi ${h} máu (${a} thành ${v.hp})${h < muon ? ', đã đầy' : ''}${vi ? ', ' + vi : ''}${kH !== 1 ? `, luật ${this.luat.ten} ×${so(kH)}` : ''}${lanh !== 1 ? ', bị Lạnh Buốt cản một nửa' : ''}.`, { h, hp0: a, hp1: v.hp });
    if (lanh !== 1) { const cat = Math.round((Math.round(n * kH) - muon) * 0.25), kc = this.live(1 - v.side).find(x => x.nt === 'chuoi2'), t = cat > 0 && this.yeu(1 - v.side); if (t) { this.net(kc); this.shieldU(t, 0, 'từ phần hồi bị Lạnh Buốt cản', cat); } }
    if (muon > 0) {
      v.vuaHoi = { t: this.luotSo };
      if (!this.inBay) { const bH = this.live(1 - v.side).find(x => x.bay && x.bay.khi === 'dich_hoi'); if (bH) this.noBay(bH, v); }
      // Siêu Thuốc: hồi dư từ kỹ năng hoá thành 1 lớp Độc lên một địch ngẫu nhiên, mỗi lượt tối đa 1 lớp, không tính Hồi cuối lượt
      if (tuKN && du > 0 && !this.inDocDu) {
        const st = this.live(v.side).find(x => x.docLuot !== this.luotSo && (x.nt === 'sieuthuoc2' || (x.nt === 'sieuthuoc' && x === this.cuaU)));
        if (st) {
          const e = this.bat(1 - st.side);
          if (e) { st.docLuot = this.luotSo; this.inDocDu = 1; try { if (st.ntK === 'sieuthuoc1') this.shieldU(v, 0, 'từ nửa phần hồi dư', Math.round(du / 2)); this.net(st, `hồi dư hoá Độc lên ${this.goi(e)}`); this.addFx(e, 'doc', 2, st); } finally { this.inDocDu = 0; } }
        }
      }
    }
  }
  healU(v, pc, vi, tuKN, them = 0) { const gt = this.trong && this.cuaU && this.cuaU.gioThuan ? 1.25 : 1, nc = this.trong && this.nuaCuoi ? 0.5 : 1, p = r2(pc * gt * nc); this.healV(v, gocMau(v) * p / 100 + them * gt * nc, [p ? `${so(p)}% máu tối đa` : '', them ? `${Math.round(them * gt * nc)} từ chỉ số` : ''].filter(Boolean).join(', ') + (gt > 1 ? ', gió thuận +25%' : '') + (nc < 1 ? ', bẫy cản một nửa' : '') + (vi ? ', ' + vi : ''), tuKN); }
  shieldU(v, pc, vi, them = 0) { const day = v.nt === 'chung', kV = v.nk.khienV ? v.nk.khienV(v) : 1, kL = this.luat && this.luat.khien != null ? this.luat.khien : 1, gt = this.trong && this.cuaU && this.cuaU.gioThuan ? 1.25 : 1, nc = this.trong && this.nuaCuoi ? 0.5 : 1, s = Math.round((gocMau(v) * pc / 100 + them) * (day ? 1.6 : 1) * kV * kL * gt * nc), a = v.shield; v.shield = Math.min(a + s, khienTran(v)); this.push('shield', { v, s: v.shield - a, shield: v.shield }); this.ghi('khien', v, `${this.goi(v)} nhận ${v.shield - a} khiên (tổng ${v.shield})${pc ? `, ${so(pc)}% máu tối đa` : ''}${them ? `, ${them} từ chỉ số` : ''}${day || kV !== 1 ? ` × ${so(r2((day ? 1.6 : 1) * kV))} (${NET[v.ntK].ten})` : ''}${kL !== 1 ? ` × ${so(kL)} (luật ${this.luat.ten})` : ''}${v.shield - a < s ? `, chạm trần ${KHIEN_TRAN}% máu` : ''}${vi ? ', ' + vi : ''}.`); }

  // Dùng kỹ năng ô i lên target
  nghi() {
    const u = this.cur; if (!u || this.over) return;
    this.xoaMoi(u); this.trong = 0; u.truoc = null;
    this.ghi('luot', u, `${this.goi(u)} Nghỉ, nhận ${NO_DUNG} nộ.`); this.trong = 1;
    this.push('nghi', { u });
    if (u.hp > 0) this.addNo(u, NO_DUNG);
    this.endTurn(u);
  }
  play(i, target) {
    if (i === -1) return this.nghi();
    const u = this.cur; this.nuaCuoi = 0;
    if (i === 3 && !this.inBay) {
      const bC = this.live(1 - u.side).find(x => x.bay && x.bay.khi === 'dich_cuoi');
      if (bC) {
        const bay = this.noBay(bC, u);
        if (u.hp <= 0) { this.endTurn(u); return; }
        if (bay && bay.lam && bay.lam.chan_cuoi) {
          if (u.boss) { this.nuaCuoi = 1; this.ghi('info', u, `${this.goi(u)} là trùm nên chiêu cuối vẫn ra nhưng yếu một nửa.`); }
          else { i = 0; this.ghi('info', u, `${this.goi(u)} bị chặn chiêu cuối, đánh ${knEff(u.kn[0], u.dang).ten} thay.`); }
        }
      }
    }
    const k = u.kn[i], d = knEff(k, u.dang), list = this.targets(u, k); this.xoaMoi(u); this.trong = 0; u.oVua = i < 3 ? i : null;
    let hits = d.to === 'e' || d.to === 'a' ? [list.includes(target) ? target : list[0]] : list; const mot = hits[0];
    if (d.lan) hits = Array(d.lan).fill(mot);
    if (d.to === '2') hits = this.shuffle(list).slice(0, 2); if (d.to[0] === 'r') hits = Array.from({ length: +d.to[1] }, () => list[Math.floor(this.rnd() * list.length)]);
    this.ghi('kn', u, `${this.goi(u)} dùng ${d.ten}${d.to === 's' ? '' : d.to === 'e' || d.to === 'a' ? (mot === u ? ' cho chính mình' : ` lên ${this.goi(mot)}`) : d.to === 'A' ? ' cho cả đội' : d.to === 'E' ? ' lên cả đám' : ` vào ${hits.length} chỗ ngẫu nhiên`}.`, { k, i, v: mot }); this.trong = 1;
    const oCard = this.ev.length; this.push('card', { u, c: k, i, v: hits.slice(), dang: u.dang });
    if (i === 3) {
      const cost = this.canNo(u);
      if (this.noChung(u.side)) {
        const conLai = Math.max(0, u.no - cost);
        this.ghi('no', u, `Tốn ${cost} nộ chung, còn ${conLai}.`);
        this.syncNo(u.side, conLai);
      } else {
        this.ghi('no', u, `Tốn ${cost} nộ, còn 0.`); u.no = 0; this.push('no', { u, d: -100, no: 0 });
      }
      if (!u.side) this.tk.cuoi++;
      this.hoanNo(u, cost);
      for (const x of this.live(u.side)) if (x.nk.banCuoi) x.nk.banCuoi(this, x, u);
    }
    else {
      if (u.suat && u.suat[i]) { u.suat[i].co--; this.push('suat', { u, i, co: u.suat[i].co, max: u.suat[i].max }); }
      else if (d.cd) { u.cd[i] = d.cd + (this.luat && this.luat.cham || 0) + 1; }
      if (d.gia && d.gia.no) { this.addNo(u, -d.gia.no); this.hoanNo(u, d.gia.no); }
    }
    if (d.gia && d.gia.mau) { const mat = Math.min(Math.max(0, u.hp - 1), ptMau(u, d.gia.mau)); if (mat > 0) { const hp0 = u.hp; u.hp -= mat; this.push('gia_mau', { u, d: mat, hp: u.hp }); this.ghi('dmg', u, `${this.goi(u)} tự mất ${mat} máu (${hp0} còn ${u.hp}), trả ${d.gia.mau}% máu tối đa.`); if (u.nk.tuMat) u.nk.tuMat(this, u, mat); } }
    if (this.pvp) this.nap('kn', u.side); else if (!u.side) this.nap('kn');
    // Rối Nước: đòn đơn của địch có 20% bị giật dây chệch hướng trúng sang một con khác bên phe địch, tối đa 1 lần sau mỗi lượt của Rối
    let giatRn = null;
    if (d.to === 'e' && d.suc && mot && mot.side !== u.side && !this.inGiatDay) {
      const rn = this.live(mot.side).find(x => (x.nt === 'roinuoc' || x.nt === 'roinuoc2') && x.giatLuot !== x.soLuot), pGiat = rn && rn.n1 ? 25 : 20;
      const khac = rn ? this.live(u.side).filter(x => x !== u) : [];
      if (rn && khac.length && this.may(pGiat)) {
        rn.giatLuot = rn.soLuot;
        const lac = khac[Math.floor(this.rnd() * khac.length)];
        giatRn = { rn, lac };
        this.net(rn, `giật dây chệch hướng sang ${this.goi(lac)}`);
        hits = hits.map(() => lac);
        // cảnh diễn: giật dây trước, rồi chiêu đánh thẳng vào con bị giật trúng
        if (this.ev[oCard]) { const evNet = this.ev.pop(); this.ev[oCard].v = [lac]; this.ev.splice(oCard, 0, { t: 'giat', u: rn, v: u, x: lac }, evNet); } if (rn.nk.bay) rn.nk.bay(this, rn, u);
      }
    }
    const sauMap = new Map(hits.map(v => [v, this.duSau(u, k, v)])), khiMap = new Map(hits.map(v => [v, this.duKhi(u, k, v)]));
    const anySau = hits.length ? [...sauMap.values()].some(Boolean) : this.duSau(u, k, null), anyKhi = hits.length ? [...khiMap.values()].some(Boolean) : this.duKhi(u, k, null);
    let soDau = 0;
    if (d.xa) { const [loai, pc] = d.xa; soDau = u.dau[loai] || 0; if (soDau > 0) { u.dau[loai] = 0; this.push('dau', { u, loai, n: 0, d: -soDau }); this.ghi('info', u, `${this.goi(u)} xả ${soDau} dấu ${dauTen(loai)}, tăng +${soDau * pc}% sức đánh${d.xa_luot ? ` và kéo dài ${FX[d.xa_luot[0]].ten} thêm ${Math.min(3, soDau * d.xa_luot[1])} lượt` : ''}.`); } }
    const dPost = this.effD(u, k, mot, { sau: anySau, khi: anyKhi, xa: soDau });
    let n = 0; const trung = new Set();
    if (giatRn) this.inGiatDay = 1;
    try {
    for (let v of hits) {
      let dv = this.effD(u, k, v, { sau: sauMap.get(v), khi: khiMap.get(v), xa: soDau });
      if (dv.suc) {
        if (u.hp <= 0) break;
        if (v.hp <= 0) { const alive = this.live(1 - u.side); if (d.to[0] !== 'r' || !alive.length) continue; v = alive[Math.floor(this.rnd() * alive.length)]; dv = this.effD(u, k, v, { sau: this.duSau(u, k, v), khi: this.duKhi(u, k, v), xa: soDau }); }
        const xau0 = dv.lan_xau ? xauDuoc(v).map(f => [f, v.fx[f]]) : null;
        if (!this.hit(u, v, k, dv)) continue; n++; trung.add(v);
        for (const [f, p, t, m] of dv.gay || []) this.thu(u, v, f, p, t, m);
        if (dv.cuop && v.no > 0) this.cuop(u, v, dv.cuop);
        if (dv.day && v.hp > 0 && this.dayCuoi(v) && u.nk.day) u.nk.day(this, u, v);
        this.them26(u, v, dv, xau0);
      } else if (v.side !== u.side) {
        if (u.hp <= 0 || v.hp <= 0) continue;
        if (dv.pha && v.shield > 0) { this.ghi('khien', v, `${this.goi(v)} bị phá ${v.shield} khiên.`); v.shield = 0; this.push('pha', { v }); }
        if (dv.tan) this.tan(v);
        for (const [f, p, t, m] of dv.gay || []) this.thu(u, v, f, p, t, m);
        if (dv.cuop && v.no > 0) this.cuop(u, v, dv.cuop);
        if (dv.day && v.hp > 0 && this.dayCuoi(v) && u.nk.day) u.nk.day(this, u, v);
        this.them26(u, v, dv, null);
      } else {
        const hT = this.phanCS(u, dv.hoiT), kT = this.phanCS(u, dv.khienT);
        if (dv.hoi || hT) this.healU(v, dv.hoi || 0, null, 1, hT); if (dv.khien || kT) this.shieldU(v, dv.khien || 0, null, kT);
        const go = u.nt === 'trau' && (dv.hoi || dv.khien || hT || kT), coXau = xau(v); if (go && (!dv.sach || u.n1) && coXau) this.net(u); if (dv.sach || go) { const sl = this.clean(v); if (sl && go && u.n1) this.healU(v, 3 * sl); }
        if (dv.che && v !== u) { v.cheBoi = u; v.chePc = dv.che; this.addFx(v, 'che', 2); }
        if (dv.rutB) this.rutCho(v, dv.rutB, v === u ? i : -1);
        for (const [f, t, m] of dv.cho || []) this.addFx(v, f, t, undefined, m);
        if (dv.nhanh && v !== u) { v.con = -1e-4; v.daDay = 0; this.xep(); this.push('keo', { v, hang: this.hang() }); this.ghi('fx', v, `${this.goi(v)} được đi ngay sau lượt này.`); }
      }
    }
    if (giatRn && giatRn.rn.nt === 'roinuoc2' && u.hp > 0) this.addFx(u, 'uot', 2);
    } finally { if (giatRn) this.inGiatDay = 0; }
    if (trung.size) this.vuaDanh[u.side] = { u, ds: new Set(trung), t: this.luotSo };
    if (trung.size && i !== 3 && !d.chep) this.vuaKN[u.side] = { u, k, d };
    if (d.to[0] !== 'a' && d.to !== 'A' && d.to !== 's' && u.hp > 0) { const hT = this.phanCS(u, dPost.hoiT), kT = this.phanCS(u, dPost.khienT); if (dPost.khien || kT) this.shieldU(u, dPost.khien || 0, null, kT); if (dPost.hoiM != null) this.healU(u, dPost.hoiM, null, 1, hT); if (dPost.hoiY != null) { const t = this.yeu(u.side); if (t) this.healU(t, dPost.hoiY, null, 1, dPost.hoiM != null ? 0 : hT); } if (dPost.hoiA != null) for (const x of this.live(u.side)) this.healU(x, dPost.hoiA, null, 1, hT); }
    if (u.hp > 0) for (const [f, t, m] of dPost.tu || []) this.addFx(u, f, t, undefined, m);
    if (dPost.no) { if (dPost.to === 'a') this.addNo(mot, dPost.no); else this.noDoi(u.side, dPost.no); } if (dPost.noM && u.hp > 0) this.addNo(u, dPost.noM);
    if (dPost.tich && u.hp > 0) this.tichDau(u, dPost.tich[0], dPost.tich[1]);
    if (dPost.rut && u.hp > 0 && (!d.suc || n > 0)) this.rutCho(u, dPost.rut, i);
    if (dPost.bay && u.hp > 0) { u.bay = Object.assign({ k, moi: 1 }, dPost.bay); this.push('bay', { u, on: 1, khi: u.bay.khi, giu: u.bay.giu }); this.ghi('info', u, `${this.goi(u)} gài bẫy giữ ${u.bay.giu} lượt.`); }
    if (dPost.dang && u.hp > 0) { u.dang = u.dang === 1 ? 2 : 1; this.push('dang', { u, dang: u.dang }); this.ghi('info', u, `${this.goi(u)} đổi sang dáng ${DANG_TEN[u.id] ? DANG_TEN[u.id][u.dang - 1] : u.dang}.`); }
    u.truoc = { k, v: d.to === 'e' ? mot : null };
    if (u.nk.xong && u.hp > 0) u.nk.xong(this, u, dPost, n);
    for (const v of trung) if (v.hp > 0) { if (this.noChung(v.side)) this.addNo(v, NO_BI); else { const m = this.addNo(v, NO_BI, 1); if (m) this.ghi('no', v, `${this.goi(v)} bị đánh trúng, +${m} nộ (thành ${v.no}).`); } }
    if (i !== 3 && u.hp > 0) this.addNo(u, NO_DUNG);
    if (this.luat && this.luat.lun && i > 0 && u.hp > 0) { this.ghi('info', u, `Luật ${this.luat.ten}:`); this.push('luat', { v: u }); this.addFx(u, 'cham', 2); }
    if (this.luat && this.luat.lunU && i === 3 && u.hp > 0) { this.ghi('info', u, `Luật ${this.luat.ten}:`); this.push('luat', { v: u }); this.addFx(u, 'cham', this.luat.lunU); }
    this.nuaCuoi = 0;
    this.endTurn(u);
  }
  // Tàu Sắt Bờ Hồ: nộ chung vừa tiêu thì hoàn lại một phần
  hoanNo(u, n) { const t = this.live(u.side).find(x => x.ntK === 'taudien1'); if (t && n > 0) { this.net(t); this.addNo(t, Math.round(n * 0.2)); } }
  // hết một lượt thì bớt một: hiệu ứng có tầng thì từng tầng tự đếm, tầng vừa nhận trong chính lượt này chưa bị trừ
  xoaMoi(u) { this.moi.clear(); for (const f in u.tang) for (const x of u.tang[f] || []) x.moi = 0; } // trước lúc tung chiêu: thứ nhận đầu lượt hay từ quà tính trọn lượt này
  botLuot(u, k) {
    const l = tangOf(u, k); if (!l.length) return this.moi.has(k) ? u.fx[k] : --u.fx[k];
    const c = l.filter(x => x.moi ? (x.moi = 0, 1) : --x.n > 0); u.tang[k] = c; return u.fx[k] = c.length ? Math.max(...c.map(x => x.n)) : 0;
  }
  endTurn(u) {
    u.gioThuan = 0;
    if (u.hp > 0) {
      let con = MAT_TRAN; // phần máu còn được phép mất vì hiệu ứng xấu trong lượt này
      if (u.fx.bong) { const ph = this.live(1 - u.side).some(x => x.nt === 'phich'), pc = Math.min(con, mucOf(u, 'bong') + (ph ? 3 : 0)), hp0 = u.hp, d = Math.min(hp0, ptMau(u, pc)), sh = u.shield; con -= pc; u.shield = 0; const o = this.lose(u, d); u.shield = sh; this.push('burn', { v: u, d, hp: u.hp }); this.ghi('dmg', u, `${this.goi(u)} bị Bỏng, mất ${d} máu (${hp0} còn ${u.hp}), ${pc}% máu tối đa${ph ? ' vì Nóng Cả Ngày' : ''}.`, { v: u, d, sh: 0, real: d, hp0, hp1: u.hp }); this.sau(u, o.day); }
      if (u.fx.doc && u.hp > 0) { const lop = Math.max(1, u.docLop || 1), pc = Math.min(con, FX.doc.pc * lop), hp0 = u.hp, d = Math.min(hp0, ptMau(u, pc)), sh = u.shield; con -= pc; u.shield = 0; const o = this.lose(u, d); u.shield = sh; this.push('burn', { v: u, d, hp: u.hp, doc: 1 }); this.ghi('dmg', u, `${this.goi(u)} bị Độc, mất ${d} máu (${hp0} còn ${u.hp}), ${pc}% máu tối đa (${lop} lớp).`, { v: u, d, sh: 0, real: d, hp0, hp1: u.hp }); this.sau(u, o.day); }
      if (u.fx.cham && u.hp > 0 && con > 0) { const kd2 = this.live(1 - u.side).find(x => x.nt === 'kemdao2'); if (kd2) { this.net(kd2); const pc = Math.min(con, 5); this.raw(u, ptMau(u, pc), 'bang', `Đá Muối Lạnh Sâu ${pc}% máu tối đa`); } }
      if (u.fx.hoi && u.hp > 0) this.healU(u, mucOf(u, 'hoi'), 'nhờ Hồi');
      if (u.set.luavan >= 3 && u.hp > 0 && u.hp < u.max) this.healU(u, SETS.luavan.v3, 'bộ Lụa Vân');
      if (u.nk.cuoi && u.hp > 0) u.nk.cuoi(this, u);
      const dongBang = !!u.fx.cham && this.live(1 - u.side).some(x => x.nt === 'kemdao' || x.nt === 'kemdao2');
      let noH = 0; const het = []; for (const k of Object.keys(u.fx)) if (k !== 'te' && this.botLuot(u, k) <= 0) { delete u.fx[k]; if (k === 'doc') u.docLop = 0; het.push(FX[k].ten); if (k === 'hen') noH = 1; }
      if (het.length) this.ghi('fx', u, `${this.goi(u)} hết ${het.join(', ')}.`);
      if (u.immune) u.immune--;
      if (!dongBang) {
        for (let i = 1; i < 3; i++) if (u.cd[i] > 0) u.cd[i]--;
        if (u.suat) u.suat.forEach((s, i) => { if (s && s.co < s.max) { s.dem++; if (s.dem >= s.nap) { s.co++; s.dem = 0; this.push('suat', { u, i, co: s.co, max: s.max, nap: 1 }); this.ghi('info', u, `${this.goi(u)} nạp thêm 1 suất ${KN[u.kn[i]].ten} (${s.co}/${s.max}).`); } } });
      } else {
        const kd = this.live(1 - u.side).find(x => x.nt === 'kemdao' || x.nt === 'kemdao2');
        if (kd && (u.cd[1] > 0 || u.cd[2] > 0 || (u.suat && u.suat.some(s => s && s.co < s.max)))) this.net(kd, `${this.goi(u)} bị đóng băng lượt chờ và suất nạp`);
      }
      if (noH) this.noHen(u);
      if (u.bay) {
        if (u.bay.moi) u.bay.moi = 0;
        else if (--u.bay.giu <= 0) { const bay = u.bay; u.bay = null; this.push('bay', { u, on: 0, het: 1 }); this.ghi('info', u, `Bẫy của ${this.goi(u)} hết hạn chưa nổ.`); if (bay.hut_han) this.chayBay(u, null, bay.hut_han); }
      }
    }
    u.con = u.themLuot ? -1 : 1; this.vuaDi[u.side] = u; if (this.dang === u) this.dang = null;
    this.bauNo();
    if (!this.check() && this.luotSo && this.luotSo % NHIP === 0) this.luatSau();
    this.xep(); this.check(); this.trong = 0;
  }
  check() {
    if (this.over) return this.over;
    const a = this.live(0).length, b = this.live(1).length;
    if (!a || !b) { this.over = b ? 2 : 1; this.tk.day = this.live(0).filter(u => u.no >= NO_MAX).length; this.push('end', { win: this.over === 1 }); this.trong = 0; this.ghi('end', null, this.over === 1 ? 'Đội mình thắng.' : 'Đội mình thua.'); }
    return this.over;
  }
  // Máy chọn nước đi. noise 0..1: càng cao càng đánh ngẫu hứng
  think(noise = 0) {
    const u = this.cur; let best = null; const con = this.live(1 - u.side).length;
    u.kn.forEach((k, i) => {
      if (!this.can(u, i)) return;
      const d0 = knEff(k, u.dang), ts = this.targets(u, k), single = d0.to === 'e' || d0.to === 'a', opts = single ? ts : [ts[0]];
      for (const v of opts) {
        const d = this.effD(u, k, v);
        let s = 0;
        const pHoi = this.phanCS(u, d.hoiT), pKh = this.phanCS(u, d.khienT);
        let val = x => {
          if (elMul(heKN(d, u), x.el, x.el2) === 0) return 0;
          const dg = this.calc(u, x, k) * (d.lan || 1) * (u.nt === 'de2' && d.to === 'e' ? 1.2 : 1) * (1 + Math.min(80, this.critOf(u, d)) / 200), hp = x.hp + (d.pha || d.xkhien ? 0 : x.shield); let r = Math.min(dg, hp) / u.max * 10; if (dg >= hp) r += 2.2 + (this.kipDi(x, u) ? 1.1 : 0.3) + x.no / 100; else r += (1 - hp / x.max) * 0.8;
          for (const [f, p, n] of d.gay || []) r += ({ bong: 0.45 * (n + (this.luat && this.luat.fxXau || 0)), doc: 0.52 * (n + (this.luat && this.luat.fxXau || 0)), uot: 0.3, te: 2.2, ngu: 2, cham: 0.6, nut: 1.1, cay: 0.5 * (n + (this.luat && this.luat.fxXau || 0)), nghen: 0.8 }[f] || 0.5) * p / 100 * (x.fx[f] ? (f === 'doc' && (x.docLop || 1) < 3 ? 0.85 : 0.2) : 1) * (['te', 'ngu'].includes(f) && x.immune ? 0 : 1);
          if (d.day && !x.daDay) r += 0.6; if (d.pha && x.shield > x.max * 0.1) r += 0.8; if (d.hut) r += Math.min(u.max - u.hp, Math.min(dg, hp) * d.hut / 100) / u.max * 8; if (d.cuop) r += Math.min(x.no, d.cuop) / 22; if (x.fx.ne) r *= d.lan ? 0.7 : 0.3; if (x.fx.gai && u.hp < u.max * 0.25) r *= 0.6; if (x.bay && dg < hp) { r *= 0.45; r -= 1.2; } if (dg < hp) r += tam26(x); return r;
        };
        const valNoSuc = x => {
          let r = 0;
          for (const [f, p, n] of d.gay || []) r += ({ bong: 0.45 * n, uot: 0.3, te: 2.2, ngu: 2, cham: 0.6, nut: 1.1, cay: 0.5 * n, nghen: 0.8 }[f] || 0.5) * p / 100 * (x.fx[f] ? 0.2 : 1) * (['te', 'ngu'].includes(f) && x.immune ? 0 : 1);
          if (d.cuop) r += Math.min(x.no, d.cuop) / 14 + (x.no >= 50 ? 0.9 : 0);
          if (d.day) r += x.daDay ? 0 : this.kipDi(x, u) ? 0.9 : 0.4;
          if (d.pha && x.shield > x.max * 0.1) r += 0.8;
          if (d.tan && Object.keys(x.fx).some(f => !FX[f].xau)) r += 0.7;
          return r + tam26(x);
        };
        const tam26 = x => { // phần đáng giá của các tác dụng mới lên một địch
          let r = 0; const xd = xauDuoc(x), bd = this.live(x.side).length - 1;
          if (d.keo) r += 0.45 * d.keo * xd.length; if (d.lan_xau && bd) r += (xd.length || (d.gay || []).length ? 0.55 : 0) * bd;
          if (d.chuyen && this.live(u.side).some(y => xauDuoc(y).length)) r += 1.1;
          if (d.cuop_tot && Object.keys(x.fx).some(f => !FX[f].xau && f !== 'che')) r += 1.4 * d.cuop_tot / 100;
          if (d.khoa && x.oVua != null) r += 0.9 * d.khoa / 100;
          if (d.hen && !x.fx.hen) { const h = Object.assign({ k: d.k, theo: d.theo, to: 'e' }, d.hen[1]); r += (h.suc ? Math.min(this.nhan(u, x, h).reduce((a, f) => a * f[1], this.goc(u, h, x)), x.hp + x.shield) / u.max * 10 * 0.7 : 0) + (h.gay || []).length * 0.5; }
          return r;
        };
        const voHet = d.suc && (single ? elMul(heKN(d, u), v.el, v.el2) === 0 : ts.every(x => elMul(heKN(d, u), x.el, x.el2) === 0));
        if (d.suc) s = single ? val(v) : d.to === 'E' ? ts.reduce((a, x) => a + val(x), 0) : ts.reduce((a, x) => a + val(x), 0) / ts.length * (d.to === '2' ? Math.min(2, ts.length) : +d.to[1]);
        else if (d.to === 'e' || d.to === 'E' || d.to === '2' || d.to[0] === 'r') s = single ? valNoSuc(v) : ts.reduce((a, x) => a + valNoSuc(x), 0);
        const grp = d.to === 'A' ? ts : d.to === 'a' ? [v] : [u];
        const hoiK = this.luat && this.luat.hoi != null ? this.luat.hoi : 1, hv = (x, pc, t = 0) => Math.min(x.max - x.hp, gocMau(x) * pc / 100 + t) / x.max * 9 * hoiK * (x.hp / x.max < 0.35 ? 1.5 : 1);
        if (d.hoi || pHoi && !d.suc) for (const x of grp) { s += hv(x, d.hoi || 0, pHoi); if (x.hp >= x.max * 0.92 && (u.nt === 'sieuthuoc' || this.live(u.side).some(y => y.nt === 'sieuthuoc2'))) s += 0.55; } if (d.hoiM != null) s += hv(u, d.hoiM, pHoi); if (d.hoiY != null) s += hv(this.yeu(u.side), d.hoiY, d.hoiM != null ? 0 : pHoi); if (d.hoiA != null) for (const x of this.live(u.side)) s += hv(x, d.hoiA, pHoi);
        if (d.khien || pKh) for (const x of d.suc ? [u] : grp) s += ((d.khien || 0) / 100 + pKh / gocMau(x)) * 6.5 * (this.luat && this.luat.khien != null ? this.luat.khien : 1) * (x.shield > x.max * 0.2 ? 0.2 : 1) * (x.hp / x.max < 0.6 ? 1.2 : 0.9);
        for (const [f, n, m = FX[f].muc] of d.cho || []) for (const x of grp) s += (m ? (Math.min(FX[f].tran, mucOf(x, f) + m) - mucOf(x, f)) / FX[f].muc : 1) * ({ hang: 0.6 * (n + (this.luat && this.luat.fxTot || 0)), nhanh: 0.25 * (n + (this.luat && this.luat.fxTot || 0)), hoi: 0.35 * (n + (this.luat && this.luat.fxTot || 0)) }[f] || 0.4) * (x.fx[f] ? 0.2 : 1);
        for (const [f, , m = FX[f].muc] of d.tu || []) s += (m ? m / FX[f].muc : 1) * { hang: 1.7, gong: 0.7, ne: 1.4, gai: 1, nhanh: 0.4 }[f] * (u.fx[f] ? 0.1 : 1) * (f === 'gong' && this.live(u.side).length < 2 ? 0 : 1);
        if (d.sach || u.nt === 'trau' && pHoi && !d.suc) for (const x of grp) if (xau(x)) s += x.fx.te || x.fx.ngu ? 2 : 0.7;
        if (d.che && v !== u && !v.fx.che) s += u.hp > u.max * 0.45 ? 1.2 * d.che / 50 * (v.hp < v.max * 0.6 ? 1.4 : 1) : -0.5; if (d.rutB) for (const x of grp) if (Math.max(0, ...x.cd) >= 2) s += 0.5 * d.rutB;
        if (d.nhanh && v !== u) s += v.con > 0.05 ? 0.2 + 0.7 * Math.min(1, v.con) : -0.3;
        if (d.no) for (const x of d.to === 'a' ? [v] : this.live(u.side)) s += Math.min(d.no, 100 - x.no) / 45; if (d.noM) s += Math.min(d.noM, i === 3 ? 100 : 75 - Math.min(75, u.no)) / 32;
        if (i === 3) s = s * 1.02 - (con === 1 && d.to !== 'e' && d.suc ? 0.4 : 0); // chiêu cuối: có thì dùng, trừ khi phí
        if (this.luat && this.luat.lun && i > 0 && u.nt !== 'coi2') s -= 0.4;
        if (this.luat && this.luat.lunU && i === 3 && u.nt !== 'coi2') {
          const ha = d.suc && ts.some(x => elMul(heKN(d, u), x.el, x.el2) > 0 && this.calc(u, x, k) * (d.lan || 1) >= x.hp + (d.pha || d.xkhien ? 0 : x.shield));
          const cuu = (pHoi || pKh || d.hoi || d.khien) && this.live(u.side).some(x => x.hp < x.max * 0.4);
          if (!ha && !cuu) s -= u.soLuot <= 2 ? 1.4 : 0.8;
        }
        if (this.luat && this.luat.setNo && i === 3) s += 0.35;
        const haDuoc = d.suc && (single ? elMul(heKN(d, u), v.el, v.el2) > 0 && this.calc(u, v, k) * (d.lan || 1) >= v.hp + (d.pha || d.xkhien ? 0 : v.shield) : ts.some(x => elMul(heKN(d, u), x.el, x.el2) > 0 && this.calc(u, x, k) * (d.lan || 1) >= x.hp + (d.pha || d.xkhien ? 0 : x.shield)));
        if (d.tich) { const curD = u.dau[d.tich[0]] || 0; if (curD < DAU_MAX) s += Math.min(d.tich[1], DAU_MAX - curD) * (curD < 3 ? 0.95 : 0.4); }
        if (d.xa) { const curD = u.dau[d.xa[0]] || 0; if (!haDuoc && u.hp / u.max > 0.25) { if (curD === 0) s -= 2.4; else if (curD === 1) s -= 1.2; else if (curD >= 3) s += 0.7; } }
        if (d.gia && d.gia.mau) { if (u.hp / u.max < 0.3 && !(haDuoc && con === 1)) s -= 12; else s -= d.gia.mau / 100 * (u.hp / u.max < 0.5 ? 6 : 2.5); }
        if (d.gia && d.gia.no) { s -= Math.max(0, d.gia.no - NO_DUNG) / 28; if (u.no >= this.canNo(u) - 15 && !haDuoc) s -= 0.9; }
        if (u.suat && u.suat[i]) { const st = u.suat[i]; if (!d.suc && (d.hoi || pHoi)) { const canH = v && (v.hp / v.max < 0.65 || xau(v)); if (!canH) s -= 2.6; } else if (st.co === 1 && st.nap >= 4 && !haDuoc) { if (d.gay && v && d.gay.some(([f]) => v.fx[f])) s -= 1.3; else if (u.soLuot === 1 && con > 1) s -= 0.4; } }
        if (d.dang) { const me = this.live(u.side), yeuMe = me.some(x => x.hp < x.max * 0.55 || xau(x)), k2 = u.kn[2], dKhac = k2 ? knEff(k2, u.dang === 1 ? 2 : 1) : null; if (yeuMe && dKhac && !dKhac.suc && (dKhac.hoi || dKhac.hoiT || dKhac.khien || dKhac.khienT || dKhac.sach)) s += 1.4; else if (!yeuMe && dKhac && dKhac.suc) s += 1.1; else s -= 0.6; }
        if (d.bay) { if (u.bay) s -= 3.2; else if (d.bay.khi === 'bi_danh') s += 1.7 + (this.live(1 - u.side).some(x => this.kipDi(x, u)) ? 0.6 : 0); else if (d.bay.khi === 'dich_cuoi') s += this.live(1 - u.side).some(x => x.no >= 70) ? 2.5 : 0.7; else s += 1.0; }
        if (d.rut) { const mCd = Math.max(0, ...[0, 1, 2].filter(j => j !== i).map(j => u.cd[j])); if (mCd >= 2) s += 1.4 * d.rut; }
        if (d0.sau && d0.sau[0] !== 'khac' && !this.duSau(u, k, v) && !haDuoc) s -= 1.5;
        if (u.kn.some((k2, j) => { const dj = knEff(k2, u.dang); return dj && dj.sau && dj.sau[0] !== 'khac' && gocKN(dj.sau[0]) === gocKN(k) && u.cd[j] <= 1 && (!u.truoc || u.truoc.k !== k); })) s += 0.85;
        if (voHet) s -= 6; // tránh lãng phí lượt vào đòn x0 vô hiệu
        if (s > 0) s *= 1 + ((this.pvp ? Math.random() : this.rnd()) - 0.5) * (0.12 + noise * 1.6);
        if (!best || s > best.s) best = { s, i, v };
      }
    });
    return best || { s: 0, i: -1, v: null };
  }
  auto(noise) { const m = this.think(noise); this.play(m.i, m.v); }
}
