// ===== Tiến trình: bản lưu, thưởng, lên cấp, tiến hoá, trang bị (thuần số liệu) =====
// v giữ nguyên 1: bản cũ đọc thẳng vào được, trường nào thiếu thì lấy mặc định ở đây. tang: cành cao nhất đã qua, mai: đá mài
const newSave = () => ({ v: 1, t: 0, dev: '', team: [], own: {}, bag: [], gid: 1, xu: 60, la: 5, ho: 0, mai: 0, tang: 0, clear: 0, wins: 0, tut: {}, opt: { snd: 0, spd: 1 }, k: 4, bat: { v: 0, n: 0, h: {} }, dem: STAGES.map(() => 0), moc: 0, cd: {}, nk: { vao: 0, roi: 0, n: 0, loi: '' } });
// dem: ấn đã có ở từng ải đêm (bit 1 thắng, 2 không ai gục, 4 thắng nhanh), moc: mốc ấn đã nhận, cd: câu đố (1 đã giải, 2 đã về đội), bat: trốn tìm (v số ván, n số lần úp được, h số lần từng con thoát)
function addThu(S, id, lv, evo = 0) { S.own[id] = { lv: Math.min(lv, LV_CAP), exp: 0, evo: +evo || 0, g: {} }; }
const gearOf = (S, id) => Object.keys(SLOT).map(o => S.bag.find(g => g.id === (S.own[id].g || {})[o]) || null);
const unitOf = (S, id) => { const o = S.own[id]; return { id, lv: o.lv, evo: o.evo, gears: gearOf(S, id) }; };
const teamUnits = S => S.team.map(id => unitOf(S, id));
const powerOfU = (u, them) => Math.round(powerOf(statsOf(u.id, u.lv, u.evo, u.gears || [], them)) * (0.5 + 0.5 * (u.hpm || 1)));
const powerOfT = us => { const th = themOf(us.map(u => u.id), us.map(u => netK(u.id, u.evo))); return us.reduce((a, u) => a + powerOfU(u, th), 0); };
const foesFor = i => STAGES[i].foe.map(([id, lv, evo, hpm]) => ({ id, lv, evo: evo || 0, hpm: hpm || 1, boss: hpm > 1, gears: [] }));
// độ ngẫu hứng của máy theo ải: ải đầu đánh hiền
// ---- Cây Đa: cành n (từ 1) luôn ra đúng một đội, thua thì nghĩ cách rồi leo lại ----
const DA_RAR = { 1: SP_IDS.filter(i => SPECIES[i].rar === 1), 2: SP_IDS.filter(i => SPECIES[i].rar === 2), 3: SP_IDS.filter(i => SPECIES[i].rar === 3) };
const daNho = new Map();
function canhOf(n) {
  if (daNho.has(n)) return daNho.get(n);
  const r = rngFrom(n * 7919 + 131), lv = Math.round(5 + n * 0.9 + n * n * 0.002), boss = n % 5 === 0, ids = [], pick = q => { let id; do { const l = DA_RAR[q]; id = l[Math.floor(r() * l.length)]; } while (ids.includes(id)); ids.push(id); return id; };
  const evo = lv >= 10 ? 1 : 0, k = Math.floor((n - 1) / 5), mid = boss ? DA_RAR[3][k % DA_RAR[3].length] : null; if (mid) ids.push(mid);
  const a = pick(r() < 0.6 ? 1 : 2), b = boss ? mid : pick(r() < 0.45 ? 1 : 2), c = n % 5 === 3 ? DA_RAR[3][(k + 2) % DA_RAR[3].length] : pick(r() < 0.5 ? 1 : 2);
  if (n % 5 === 3) ids.push(c);
  const r2 = rngFrom(n * 6151 + 77), nh = () => evo && r2() < 0.45 ? 2 : evo;
  const st = { n, ten: 'Cành ' + n, sc: 'da', boss: boss ? 1 : 0, luat: LUAT[k % LUAT.length], lv, foe: [[a, lv, nh()], [b, boss ? lv + 1 : lv, nh(), boss ? 1.3 + Math.min(0.5, n * 0.008) : 1], [c, lv, n % 5 === 3 ? 0 : nh()]] };
  daNho.set(n, st); if (daNho.size > 400) daNho.delete(daNho.keys().next().value); return st;
}
const daFoes = n => canhOf(n).foe.map(([id, lv, evo, hpm]) => ({ id, lv, evo, hpm: hpm || 1, boss: hpm > 1, gears: [] }));
const daNoise = n => Math.max(0.08, 0.5 - n * 0.02);
// cành gần nhất phía trên có con này (không tính chủ cành vì không bắt được)
const canhCo = (id, tu) => { for (let n = tu; n < tu + 40; n++) if (canhOf(n).foe.some(f => f[0] === id && !(f[3] > 1))) return n; return 0; };

const foeNoise = i => [0.9, 0.8, 0.7, 0.45, 0.5, 0.45, 0.4, 0.35, 0.3, 0.3, 0.25, 0.15][i];
function gainExp(o, n) { let up = 0; o.exp += n; while (o.lv < LV_CAP && o.exp >= expNeed(o.lv)) { o.exp -= expNeed(o.lv); o.lv++; up++; } if (o.lv >= LV_CAP) o.exp = 0; return up; }
// một dòng phụ mới, loại chưa có trên món
function rollSub(g, rnd, tru) { const pool = Object.keys(LINE).filter(k => k !== g.main && k !== tru && !g.sub.some(s => s[0] === k)); if (!pool.length) return null; const k = pool[Math.floor(rnd() * pool.length)]; return [k, Math.round(LINE[k].b * (0.45 + rnd() * 0.35) * 10) / 10]; }
function rollGear(S, rnd, minQ = 1, tier = 0) {
  const pick = a => a[Math.floor(rnd() * a.length)], o = pick(Object.keys(SLOT)), r = rnd();
  const q = Math.max(minQ, r < 0.12 + tier * 0.06 ? 3 : r < 0.5 + tier * 0.08 ? 2 : 1), main = pick(SLOT[o].mains), sub = [];
  const g = { id: S.gid++, o, bo: pick(Object.keys(SETS).filter(k => SETS[k].a <= tier)), q, lv: 0, main, sub, m: 0 };
  for (let i = 1; i < q; i++) sub.push(rollSub(g, rnd));
  return g;
}
const upCost = g => Math.round((18 + 16 * g.lv) * (0.7 + g.q * 0.3) / 2) * 2;
const upDa = g => g.lv < GEAR_DA ? 0 : 1 + (g.lv - GEAR_DA);
const sellOf = g => 12 * g.q + 10 * g.lv;
const raOf = g => [0, 1, 1, 2, 5][g.q] + Math.floor(g.lv / 3); // rã ra mấy viên đá mài
// mỗi 3 cấp: thêm một dòng phụ, đủ dòng rồi thì tăng một dòng. Trả về [loại, trị mới, có phải dòng mới không]
function mocGear(g, rnd) {
  const out = []; while ((g.m || 0) < Math.floor(g.lv / GEAR_MOC)) {
    g.m = (g.m || 0) + 1; const moi = g.sub.length < SUB_CAP ? rollSub(g, rnd) : null; if (moi) { g.sub.push(moi); out.push([moi[0], moi[1], 1]); continue; }
    if (!g.sub.length) continue; const s = g.sub[Math.floor(rnd() * g.sub.length)]; s[1] = Math.round((s[1] + LINE[s[0]].b * (0.3 + rnd() * 0.2)) * 10) / 10; out.push([s[0], s[1], 0]);
  } return out;
}
function nangGear(S, g, rnd) { const c = upCost(g), d = upDa(g); if (g.lv >= GEAR_CAP || S.xu < c || S.mai < d) return null; S.xu -= c; S.mai -= d; g.lv++; return mocGear(g, rnd); }
function raGear(S, g) { const n = raOf(g); S.mai += n; S.bag = S.bag.filter(k => k !== g); return n; }
// đổi một dòng phụ: tính ra dòng mới, người chơi chọn lấy hay giữ
const doiGia = g => ({ mai: Math.max(1, g.q - 1), xu: 20 + 20 * g.q });
function doiDong(S, g, i, rnd) { const c = doiGia(g); if (S.xu < c.xu || S.mai < c.mai) return null; S.xu -= c.xu; S.mai -= c.mai; const cu = g.sub[i], k = rollSub(g, rnd) || [cu[0], cu[1]]; k[1] = Math.round((k[1] + Math.max(0, cu[1] - LINE[cu[0]].b * 0.8) / LINE[cu[0]].b * LINE[k[0]].b) * 10) / 10; return k; }
// ghép: món chính cùng 2 món cùng bậc, lên một bậc, giữ cấp và các dòng, thêm một dòng nếu còn chỗ
const ghepGia = g => ({ xu: 60 * g.q, ho: g.q >= 3 ? 3 : 0 });
const ghepDuoc = (S, g) => S.bag.filter(k => k !== g && k.q === g.q && !wornBy(S, k.id)).sort((a, b) => a.lv - b.lv || sumSub(a) - sumSub(b));
const sumSub = g => g.sub.reduce((a, [k, v]) => a + v / LINE[k].b, 0);
function ghepGear(S, g, them, rnd) { const c = ghepGia(g); if (g.q >= 4 || them.length !== 2 || S.xu < c.xu || S.ho < c.ho || them.some(k => k === g || k.q !== g.q)) return false; S.xu -= c.xu; S.ho -= c.ho; S.mai += them.reduce((a, k) => a + Math.floor(k.lv / 3), 0); S.bag = S.bag.filter(k => !them.includes(k)); g.q++; if (g.sub.length < SUB_CAP) g.sub.push(rollSub(g, rnd)); return true; }
const wornBy = (S, gid) => Object.keys(S.own).find(id => Object.values(S.own[id].g || {}).includes(gid));
function equip(S, id, g) { const w = wornBy(S, g.id); if (w) delete S.own[w].g[g.o]; S.own[id].g[g.o] = g.id; }
function gearScore(id, g) { const s = SPECIES[id].st; return gearLines(g).reduce((a, [k, v]) => a + v * { cong: 1.35, mau: 1.1, thu: 0.75, toc: s[5] > 50 ? 0.8 : 0.6, chi: 0.6 }[k], 0); }
// đeo món tốt nhất còn trống cho cả đội
function autoEquip(S) {
  let n = 0;
  for (const id of S.team) for (const o of Object.keys(SLOT)) {
    const cur = S.bag.find(g => g.id === S.own[id].g[o]);
    const c = S.bag.filter(g => g.o === o && (!wornBy(S, g.id) || !S.team.includes(wornBy(S, g.id)))).sort((a, b) => gearScore(id, b) - gearScore(id, a))[0];
    if (c && (!cur || gearScore(id, c) > gearScore(id, cur) + 0.01)) { equip(S, id, c); n++; }
  }
  return n;
}
// ---- Đảo đêm ----
const demMo = (S, i) => S.clear >= (STAGES[i].a + 1) * 4;
// địch ban đêm cũng đeo đồ, món nào cũng cố định theo ải
const demNho = [];
function demDo(i) {
  if (demNho[i]) return demNho[i]; const d = DEM[i], r = rngFrom(i * 997 + 13), T = { gid: 1, xu: 1e9, mai: 1e9, bag: [] };
  return demNho[i] = d.foe.map(([id]) => Object.keys(SLOT).map(o => { let best = null; for (let k = 0; k < 40; k++) { const g = rollGear(T, r, d.dq, 2); if (g.o !== o || g.q !== d.dq) continue; if (!best || gearScore(id, g) > gearScore(id, best)) best = g; } while (best && best.lv < d.dc) nangGear(T, best, r); return best; }).filter(Boolean));
}
const demFoes = i => DEM[i].foe.map(([id, evo, hpm], k) => ({ id, lv: DEM[i].lv, evo, hpm: (hpm || 1) * (DEM[i].day || 1), boss: hpm > 1, gears: demDo(i)[k] }));
const soAn = S => S.dem.reduce((a, v) => a + (v & 1) + (v >> 1 & 1) + (v >> 2 & 1), 0);
const MOC_AN = [12, 24, 36];
// ---- Thú câu đố: một con, đi hai lượt mỗi vòng, mạnh ngang đội của người chơi ----
const doLv = S => clamp(Math.round(S.team.reduce((a, id) => a + S.own[id].lv, 0) / 3), 8, LV_CAP);
// nó soi đồ của con mạnh nhì đội mà đeo y như vậy
const doFoes = (S, id) => { const g = teamUnits(S).sort((a, b) => powerOfU(b) - powerOfU(a))[1].gears.filter(Boolean); return [{ id, lv: doLv(S), evo: 0, hpm: CAU_DO[id].hpm || 2.8, manh: CAU_DO[id].manh || 1, boss: true, luot: 2, vt: 1, gears: g }]; };
const DO_CAP = 5; // câu đố chỉ tính ở trận có địch từ cấp này
const evoCost = id => RAR[SPECIES[id].rar].hp;
const canEvo = (S, id) => { const o = S.own[id]; return o && !o.evo && !SPECIES[id].mot && o.lv >= EVO_LV && S.ho >= evoCost(id); };
function evolve(S, id, nh = 1) { if (!canEvo(S, id)) return false; S.ho -= evoCost(id); S.own[id].evo = nh === 2 ? 2 : 1; return true; }
// đổi sang nhánh kia: tốn hổ phách như lúc tiến hoá, con nào lớn từ bản trước thì được đổi miễn phí một lần (dn)
const doiNhGia = (S, id) => S.own[id].dn ? 0 : evoCost(id);
function doiNhanh(S, id) { const o = S.own[id], c = doiNhGia(S, id); if (!o.evo || SPECIES[id].mot || S.ho < c) return false; S.ho -= c; delete o.dn; o.evo = o.evo === 2 ? 1 : 2; return true; }
// Mọi thứ cần biết về một trận. at: số ải, { canh: n } Cây Đa, { dem: i } ải đêm, { do: id } thú câu đố
function tranOf(S, at) {
  if (typeof at !== 'object') return { kieu: 'ngay', i: at, st: STAGES[at], sc: STAGES[at].sc || null, luat: null, noise: foeNoise(at), tran: LV_CAP, foes: () => foesFor(at) };
  if (at.canh) { const st = canhOf(at.canh); return { kieu: 'da', i: 99, st, luat: st.luat, noise: daNoise(at.canh), tran: LV_CAP, foes: () => daFoes(at.canh) }; }
  if (at.dem != null) { const d = DEM[at.dem]; return { kieu: 'dem', i: 99, st: STAGES[at.dem], luat: d.luat, noise: 0.05, tran: d.tran, foes: () => demFoes(at.dem) }; }
  return { kieu: 'do', i: 99, st: { ten: SPECIES[at.do].ten[0], boss: 1 }, luat: null, noise: 0.05, tran: LV_CAP, foes: () => doFoes(S, at.do) };
}
const teamFor = (S, at) => { const t = tranOf(S, at).tran; return teamUnits(S).map(u => Object.assign(u, { lv: Math.min(u.lv, t), gears: at.dem != null ? u.gears.map(g => g && g.lv > DEM[at.dem].dlv ? Object.assign({}, g, { lv: DEM[at.dem].dlv }) : g) : u.gears })); };
const stageLv = i => Math.round(STAGES[i].foe.reduce((a, f) => a + f[1], 0) / 3);
// kết toán sau trận; at: số ải, hoặc { canh: n } nếu là Cây Đa
function settle(S, at, win, foes, rnd, tk) {
  if (typeof at === 'object' && !at.canh) return settleDem(S, at, win, foes, rnd, tk);
  const da = typeof at === 'object' ? at.canh : 0, i = da ? -1 : at, st = da ? canhOf(da) : STAGES[i], first = win && (da ? da > S.tang : i >= S.clear), out = { da, mai: 0, win, first, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: win && S.bag.length >= BAG_CAP };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1 : 0.5), bench = Object.keys(S.own).filter(id => !S.team.includes(id));
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of bench) gainExp(S.own[id], Math.round(base * 0.5));
  if (win) {
    S.wins++;
    if (da) {
      out.xu = first ? 24 + da * 4 : 10 + st.lv * 2; out.mai = first ? 1 + (st.boss ? 2 : 0) + Math.floor(da / 20) : rnd() < 0.25 ? 1 : 0; out.ho = first && st.boss ? 3 : rnd() < 0.25 ? 1 : 0; out.la = first && da % 5 === 2 ? 2 : rnd() < 0.3 ? 1 : 0;
      if (S.bag.length < BAG_CAP && (first && st.boss || rnd() < 0.35)) out.gear.push(rollGear(S, rnd, first && st.boss ? 3 : 1, 2));
      if (first) S.tang = da;
    } else {
    out.xu = 14 + stageLv(i) * 5 + (first ? 20 : 0); out.mai = st.a > 0 && (first || rnd() < 0.3) ? 1 + (st.boss && first ? 2 : 0) : 0;
    out.ho += (first ? (st.boss ? 3 : 1) : 0) + (rnd() < 0.35 ? 1 : 0);
    out.la = (first ? 2 : 0) + (rnd() < 0.4 ? 1 : 0);
    if (S.bag.length < BAG_CAP && (first || rnd() < 0.45)) out.gear.push(rollGear(S, rnd, st.boss ? (first && st.a > 0 ? 3 : 2) : 1, st.a));
    if (first && i === 0 && S.bag.length < BAG_CAP) out.gear.push(rollGear(S, rnd, 1, 0));
    if (first) S.clear = i + 1;
    }
    if (S.team.includes('heo')) out.xu = Math.round(out.xu * 1.25);
  } else out.xu = 6;
  if (win) out.cau = xetDo(S, foes, tk);
  S.xu += out.xu; S.la += out.la; S.ho += out.ho; S.mai += out.mai; S.bag.push(...out.gear);
  return out;
}
// thắng rồi thì xem có giải được câu đố nào không
function xetDo(S, foes, tk) { if (!tk || Math.max(...foes.map(f => f.lv)) < DO_CAP) return []; const l = DO_IDS.filter(id => !S.cd[id] && CAU_DO[id].xet(tk)); for (const id of l) S.cd[id] = 1; return l; }
function settleDem(S, at, win, foes, rnd, tk = {}) {
  const out = { da: 0, mai: 0, win, first: false, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: false, an: 0, anMoi: 0, moc: 0, cau: [] };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1.2 : 0.5) * (at.do ? 1.6 : 1);
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of Object.keys(S.own)) if (!S.team.includes(id)) gainExp(S.own[id], Math.round(base * 0.5));
  if (!win) out.xu = 6;
  else {
    S.wins++;
    if (at.do) { out.first = S.cd[at.do] !== 2; S.cd[at.do] = 2; out.xu = 60; if (!S.own[at.do]) { addThu(S, at.do, foes[0].lv); out.got.push(at.do); } }
    else {
      const i = at.dem, a = STAGES[i].a, d = DEM[i], cu = S.dem[i] || 0; out.an = 1 | (tk.guc ? 0 : 2) | (tk.vong <= d.vong ? 4 : 0); out.anMoi = out.an & ~cu; out.first = !cu; S.dem[i] = cu | out.an;
      const n = (out.anMoi & 1) + (out.anMoi >> 1 & 1) + (out.anMoi >> 2 & 1);
      out.xu = 20 + d.lv * 5 + n * (30 + 15 * a); out.mai = n + (rnd() < 0.4 ? 1 : 0); out.ho = (out.anMoi & 1 ? 1 + a : 0) + (rnd() < 0.35 ? 1 : 0); out.la = rnd() < 0.3 ? 1 : 0;
      if (S.bag.length < BAG_CAP && (out.anMoi & 1 || rnd() < 0.4)) out.gear.push(rollGear(S, rnd, out.anMoi & 1 ? 3 : 1, 2));
      while (S.moc < MOC_AN.length && soAn(S) >= MOC_AN[S.moc]) { S.moc++; out.moc = MOC_AN[S.moc - 1]; out.ho += 3; out.gear.push(rollGear(S, rnd, S.moc > 1 ? 4 : 3, 2)); }
    }
    if (S.team.includes('heo')) out.xu = Math.round(out.xu * 1.25);
    out.cau = xetDo(S, foes, tk);
  }
  S.xu += out.xu; S.la += out.la; S.ho += out.ho; S.mai += out.mai; S.bag.push(...out.gear);
  return out;
}
// đọc bản lưu lạ hoặc cũ một cách an toàn
function cleanSave(x) {
  if (!x || typeof x !== 'object' || !x.own || typeof x.own !== 'object') return null;
  const S = newSave(), num = (v, d, a = 0, b = 1e6) => Number.isFinite(+v) ? clamp(Math.floor(+v), a, b) : d;
  S.t = num(x.t, 0, 0, 1e15); S.dev = String(x.dev || '').slice(0, 20);
  for (const k of ['xu', 'la', 'ho', 'wins', 'mai']) S[k] = num(x[k], S[k]); S.tang = num(x.tang, 0, 0, 1e5); S.clear = num(x.clear, 0, 0, STAGES.length); S.gid = num(x.gid, 1, 1);
  for (const g of Array.isArray(x.bag) ? x.bag : []) if (g && SLOT[g.o] && SETS[g.bo] && QUAL[g.q] && LINE[g.main]) S.bag.push({ id: num(g.id, 1), o: g.o, bo: g.bo, q: +g.q, lv: num(g.lv, 0, 0, GEAR_CAP), main: g.main, m: num(g.m, 0, 0, 9), sub: (Array.isArray(g.sub) ? g.sub : []).map(s => Array.isArray(s) ? s : [s.k, s.v]).filter(s => LINE[s[0]] && Number.isFinite(+s[1])).map(s => [s[0], +s[1]]) });
  for (const g of S.bag) { g.sub = g.sub.slice(0, SUB_CAP); mocGear(g, rngFrom(g.id * 131 + g.lv + 7)); } // đồ nâng từ bản trước được bù dòng phụ của các mốc đã qua
  S.gid = Math.max(S.gid, ...S.bag.map(g => g.id + 1), 1);
  for (const id of SP_IDS) { const o = x.own[id]; if (!o) continue; S.own[id] = { lv: num(o.lv, 1, 1, LV_CAP), exp: num(o.exp, 0), evo: SPECIES[id].mot ? 0 : num(o.evo === true ? 1 : o.evo, 0, 0, 2), g: {} }; if (S.own[id].evo && (o.dn || !(x.k >= 3))) S.own[id].dn = 1; for (const k in SLOT) { const gid = o.g && o.g[k]; if (S.bag.some(g => g.id === gid && g.o === k)) S.own[id].g[k] = gid; } }
  S.team = [...new Set((Array.isArray(x.team) ? x.team : []).filter(id => S.own[id]))].slice(0, 3);
  for (const id of Object.keys(S.own)) if (S.team.length < 3 && !S.team.includes(id)) S.team.push(id);
  if (S.team.length < 3) return null;
  S.dem = STAGES.map((_, i) => num(Array.isArray(x.dem) ? x.dem[i] : 0, 0, 0, 7)); S.moc = num(x.moc, 0, 0, MOC_AN.length);
  for (const id of DO_IDS) { const v = num((x.cd || {})[id], 0, 0, 2); if (S.own[id]) S.cd[id] = 2; else if (v) S.cd[id] = v === 2 ? 1 : v; }
  if (x.bat) { S.bat.v = num(x.bat.v, 0); S.bat.n = num(x.bat.n, 0); for (const id of SP_IDS) { const h = num((x.bat.h || {})[id], 0, 0, 9); if (h) S.bat.h[id] = h; } }
  if (x.nk) S.nk = { vao: num(x.nk.vao, 0), roi: num(x.nk.roi, 0), n: num(x.nk.n, 0), loi: String(x.nk.loi || '').slice(0, 220) }; // nk: số trận đã vào, đã bỏ, và lỗi gần nhất nếu có
  S.tut = Object.assign({}, x.tut); S.opt = Object.assign(S.opt, x.opt);
  return S;
}
// bản ghi lên kho: không có mảng lồng mảng
const packSave = S => JSON.parse(JSON.stringify(Object.assign({}, S, { bag: S.bag.map(g => Object.assign({}, g, { sub: g.sub.map(([k, v]) => ({ k, v })) })) })));

// ===== Trốn tìm: con nào trốn ở vùng nào suy ra từ các ải đã tới =====
const tronMo = (S, a) => S.clear >= a * 4;
// tỉ trọng gặp từng con ở vùng a: ải đã tới mới góp con vào, con hiếm ít gặp hơn, con chưa có thì dễ gặp hơn
function tronAi(S, a) {
  const w = {}; for (let i = a * 4; i < a * 4 + 4; i++) { if (i > S.clear) break; const st = STAGES[i]; for (const f of st.foe) w[f[0]] = Math.max(w[f[0]] || 0, [0, 10, 7, 4][SPECIES[f[0]].rar]); for (const [id, p] of st.hiem || []) w[id] = Math.max(w[id] || 0, 2 + p / 8); }
  for (const id in w) if (!S.own[id]) w[id] *= 1.8; return w;
}
const tronDu = a => { const o = new Set(); for (let i = a * 4; i < a * 4 + 4; i++) { STAGES[i].foe.forEach(f => o.add(f[0])); (STAGES[i].hiem || []).forEach(h => o.add(h[0])); } return [...o]; };
const tronLv = (S, a) => stageLv(Math.max(a * 4, Math.min(S.clear, a * 4 + 3)));
function tronBa(S, a, rnd) { const w = tronAi(S, a), o = []; while (o.length < 3) { const ks = Object.keys(w).filter(k => !o.includes(k)); let r = rnd() * ks.reduce((s, k) => s + w[k], 0); let id = ks[ks.length - 1]; for (const k of ks) { if ((r -= w[k]) < 0) { id = k; break; } } o.push(id); } return o; }
// thời gian con thú chạy về gốc (giây) và số bước của mình: con hiếm nhanh hơn, từng thoát thì lần sau chậm hơn
const tronBuoc = id => 9 + 2 * SPECIES[id].rar;
const tronChay = (S, id) => { const sp = SPECIES[id]; return Math.round((6.4 - sp.rar * 0.25 - (sp.st[5] - 50) * 0.018 + Math.min(4, S.bat.h[id] || 0) * 0.5) * 10) / 10; };
// kết một ván: up các con úp được, thoat các con chạy thoát
function settleTron(S, a, up, thoat, rnd) {
  const out = { got: [], dup: [], xu: 4 * up.length, ho: 0, la: up.length === 3 ? 1 : 0 }, lv = tronLv(S, a); S.bat.v++; S.bat.n += up.length;
  for (const id of up) { delete S.bat.h[id]; if (S.own[id]) { out.dup.push(id); out.ho++; } else { addThu(S, id, lv); out.got.push(id); } } for (const id of thoat) S.bat.h[id] = Math.min(9, (S.bat.h[id] || 0) + 1);
  S.xu += out.xu; S.ho += out.ho; S.la += out.la; return out;
}
