// ===== Tiến trình: bản lưu, thưởng, lên cấp, tiến hoá, trang bị (thuần số liệu) =====
const newSave = () => ({ v: 1, t: 0, dev: '', team: [], own: {}, bag: [], gid: 1, xu: 60, la: 5, ho: 0, clear: 0, wins: 0, tut: {}, opt: { snd: 0, spd: 1 } });
function addThu(S, id, lv, evo = 0) { S.own[id] = { lv: Math.min(lv, LV_CAP), exp: 0, evo: evo ? 1 : 0, g: {} }; }
const gearOf = (S, id) => Object.keys(SLOT).map(o => S.bag.find(g => g.id === (S.own[id].g || {})[o]) || null);
const unitOf = (S, id) => { const o = S.own[id]; return { id, lv: o.lv, evo: o.evo, gears: gearOf(S, id) }; };
const teamUnits = S => S.team.map(id => unitOf(S, id));
const powerOfU = u => Math.round(powerOf(statsOf(u.id, u.lv, u.evo, u.gears || [])) * (0.5 + 0.5 * (u.hpm || 1)));
function foesFor(i, rnd) {
  const st = STAGES[i];
  return st.foe.map(([id, lv, evo, hpm], k) => {
    if (st.hiem && k === 2 && rnd() * 100 < st.hiem[1]) return { id: st.hiem[0], lv, evo: 0, hpm: 1, gears: [] };
    return { id, lv, evo: evo || 0, hpm: hpm || 1, boss: hpm > 1, gears: [] };
  });
}
// độ ngẫu hứng của máy theo ải: ải đầu đánh hiền
const foeNoise = i => [0.9, 0.8, 0.7, 0.45, 0.5, 0.45, 0.4, 0.35, 0.3, 0.3, 0.25, 0.15][i];
function gainExp(o, n) { let up = 0; o.exp += n; while (o.lv < LV_CAP && o.exp >= expNeed(o.lv)) { o.exp -= expNeed(o.lv); o.lv++; up++; } if (o.lv >= LV_CAP) o.exp = 0; return up; }
function rollGear(S, rnd, minQ = 1, tier = 0) {
  const pick = a => a[Math.floor(rnd() * a.length)], o = pick(Object.keys(SLOT)), r = rnd();
  const q = Math.max(minQ, r < 0.12 + tier * 0.06 ? 3 : r < 0.5 + tier * 0.08 ? 2 : 1), main = pick(SLOT[o].mains), sub = [];
  const pool = Object.keys(LINE).filter(k => k !== main);
  for (let i = 1; i < q; i++) { const k = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; sub.push([k, Math.round(LINE[k].b * (0.45 + rnd() * 0.35) * 10) / 10]); }
  return { id: S.gid++, o, bo: pick(Object.keys(SETS)), q, lv: 0, main, sub };
}
const upCost = g => Math.round((18 + 16 * g.lv) * (0.7 + g.q * 0.3) / 2) * 2;
const sellOf = g => 12 * g.q + 10 * g.lv;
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
const evoCost = id => RAR[SPECIES[id].rar].hp;
const canEvo = (S, id) => { const o = S.own[id]; return o && !o.evo && o.lv >= EVO_LV && S.ho >= evoCost(id); };
function evolve(S, id) { if (!canEvo(S, id)) return false; S.ho -= evoCost(id); S.own[id].evo = 1; return true; }
const stageLv = i => Math.round(STAGES[i].foe.reduce((a, f) => a + f[1], 0) / 3);
// kết toán sau trận; caught: các con bắt được
function settle(S, i, win, foes, caught, rnd) {
  const st = STAGES[i], first = win && i >= S.clear, out = { win, first, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: win && S.bag.length >= BAG_CAP };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1 : 0.5), bench = Object.keys(S.own).filter(id => !S.team.includes(id));
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of bench) gainExp(S.own[id], Math.round(base * 0.5));
  for (const f of caught) { if (S.own[f.id]) { out.dup.push(f.id); out.ho += 2; } else { addThu(S, f.id, f.lv, f.evo); out.got.push(f.id); } }
  if (win) {
    out.xu = 14 + stageLv(i) * 5 + (first ? 20 : 0); S.wins++;
    out.ho += (first ? (st.boss ? 3 : 1) : 0) + (rnd() < 0.35 ? 1 : 0);
    out.la = (first ? 2 : 0) + (rnd() < 0.4 ? 1 : 0);
    if (S.bag.length < BAG_CAP && (first || rnd() < 0.45)) out.gear.push(rollGear(S, rnd, st.boss ? (first && st.a > 0 ? 3 : 2) : 1, st.a));
    if (first && i === 0 && S.bag.length < BAG_CAP) out.gear.push(rollGear(S, rnd, 1, 0));
    if (first) S.clear = i + 1;
  } else out.xu = 6;
  S.xu += out.xu; S.la += out.la; S.ho += out.ho; S.bag.push(...out.gear);
  if (S.team.length < 3) for (const id of out.got) if (S.team.length < 3) S.team.push(id);
  return out;
}
// đọc bản lưu lạ hoặc cũ một cách an toàn
function cleanSave(x) {
  if (!x || typeof x !== 'object' || !x.own || typeof x.own !== 'object') return null;
  const S = newSave(), num = (v, d, a = 0, b = 1e6) => Number.isFinite(+v) ? clamp(Math.floor(+v), a, b) : d;
  S.t = num(x.t, 0, 0, 1e15); S.dev = String(x.dev || '').slice(0, 20);
  for (const k of ['xu', 'la', 'ho', 'wins']) S[k] = num(x[k], S[k]); S.clear = num(x.clear, 0, 0, STAGES.length); S.gid = num(x.gid, 1, 1);
  for (const g of Array.isArray(x.bag) ? x.bag : []) if (g && SLOT[g.o] && SETS[g.bo] && QUAL[g.q] && LINE[g.main]) S.bag.push({ id: num(g.id, S.gid++), o: g.o, bo: g.bo, q: +g.q, lv: num(g.lv, 0, 0, GEAR_CAP), main: g.main, sub: (Array.isArray(g.sub) ? g.sub : []).map(s => Array.isArray(s) ? s : [s.k, s.v]).filter(s => LINE[s[0]] && Number.isFinite(+s[1])).map(s => [s[0], +s[1]]) });
  S.gid = Math.max(S.gid, ...S.bag.map(g => g.id + 1), 1);
  for (const id of SP_IDS) { const o = x.own[id]; if (!o) continue; S.own[id] = { lv: num(o.lv, 1, 1, LV_CAP), exp: num(o.exp, 0), evo: o.evo ? 1 : 0, g: {} }; for (const k in SLOT) { const gid = o.g && o.g[k]; if (S.bag.some(g => g.id === gid && g.o === k)) S.own[id].g[k] = gid; } }
  S.team = [...new Set((Array.isArray(x.team) ? x.team : []).filter(id => S.own[id]))].slice(0, 3);
  for (const id of Object.keys(S.own)) if (S.team.length < 3 && !S.team.includes(id)) S.team.push(id);
  if (S.team.length < 3) return null;
  S.tut = Object.assign({}, x.tut); S.opt = Object.assign(S.opt, x.opt);
  return S;
}
// bản ghi lên kho: không có mảng lồng mảng
const packSave = S => JSON.parse(JSON.stringify(Object.assign({}, S, { bag: S.bag.map(g => Object.assign({}, g, { sub: g.sub.map(([k, v]) => ({ k, v })) })) })));
