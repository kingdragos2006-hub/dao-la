// ===== Tiến trình: bản lưu, thưởng, lên cấp, tiến hoá, trang bị (thuần số liệu) =====
// v giữ nguyên 1: bản cũ đọc thẳng vào được, trường nào thiếu thì lấy mặc định ở đây. tang: cành cao nhất đã qua, mai: đá mài
const newSave = () => ({ v: 1, t: 0, dev: '', team: [], own: {}, bag: [], gid: 1, xu: 60, la: 5, ho: 0, mai: 0, tang: 0, clear: 0, wins: 0, tut: {}, opt: { snd: 0, spd: 1 } });
function addThu(S, id, lv, evo = 0) { S.own[id] = { lv: Math.min(lv, LV_CAP), exp: 0, evo: evo ? 1 : 0, g: {} }; }
const gearOf = (S, id) => Object.keys(SLOT).map(o => S.bag.find(g => g.id === (S.own[id].g || {})[o]) || null);
const unitOf = (S, id) => { const o = S.own[id]; return { id, lv: o.lv, evo: o.evo, gears: gearOf(S, id) }; };
const teamUnits = S => S.team.map(id => unitOf(S, id));
const powerOfU = (u, them) => Math.round(powerOf(statsOf(u.id, u.lv, u.evo, u.gears || [], them)) * (0.5 + 0.5 * (u.hpm || 1)));
const powerOfT = us => { const th = themOf(us.map(u => u.id)); return us.reduce((a, u) => a + powerOfU(u, th), 0); };
function foesFor(i, rnd) {
  const st = STAGES[i];
  return st.foe.map(([id, lv, evo, hpm], k) => {
    if (st.hiem && k === 2) { let r = rnd() * 100; for (const [h, p] of st.hiem) { if (r < p) return { id: h, lv, evo: 0, hpm: 1, gears: [] }; r -= p; } }
    return { id, lv, evo: evo || 0, hpm: hpm || 1, boss: hpm > 1, gears: [] };
  });
}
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
  const st = { n, ten: 'Cành ' + n, sc: 'da', boss: boss ? 1 : 0, luat: LUAT[k % LUAT.length], lv, foe: [[a, lv, evo], [b, boss ? lv + 1 : lv, evo, boss ? 1.3 + Math.min(0.5, n * 0.008) : 1], [c, lv, n % 5 === 3 ? 0 : evo]] };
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
const evoCost = id => RAR[SPECIES[id].rar].hp;
const canEvo = (S, id) => { const o = S.own[id]; return o && !o.evo && o.lv >= EVO_LV && S.ho >= evoCost(id); };
function evolve(S, id) { if (!canEvo(S, id)) return false; S.ho -= evoCost(id); S.own[id].evo = 1; return true; }
const stageLv = i => Math.round(STAGES[i].foe.reduce((a, f) => a + f[1], 0) / 3);
// kết toán sau trận; at: số ải, hoặc { canh: n } nếu là Cây Đa; caught: các con bắt được
function settle(S, at, win, foes, caught, rnd) {
  const da = typeof at === 'object' ? at.canh : 0, i = da ? -1 : at, st = da ? canhOf(da) : STAGES[i], first = win && (da ? da > S.tang : i >= S.clear), out = { da, mai: 0, win, first, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: win && S.bag.length >= BAG_CAP };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1 : 0.5), bench = Object.keys(S.own).filter(id => !S.team.includes(id));
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of bench) gainExp(S.own[id], Math.round(base * 0.5));
  for (const f of caught) { if (S.own[f.id]) { out.dup.push(f.id); out.ho += 2; } else { addThu(S, f.id, f.lv, f.evo); out.got.push(f.id); } }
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
  S.xu += out.xu; S.la += out.la; S.ho += out.ho; S.mai += out.mai; S.bag.push(...out.gear);
  if (S.team.length < 3) for (const id of out.got) if (S.team.length < 3) S.team.push(id);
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
  for (const id of SP_IDS) { const o = x.own[id]; if (!o) continue; S.own[id] = { lv: num(o.lv, 1, 1, LV_CAP), exp: num(o.exp, 0), evo: o.evo ? 1 : 0, g: {} }; for (const k in SLOT) { const gid = o.g && o.g[k]; if (S.bag.some(g => g.id === gid && g.o === k)) S.own[id].g[k] = gid; } }
  S.team = [...new Set((Array.isArray(x.team) ? x.team : []).filter(id => S.own[id]))].slice(0, 3);
  for (const id of Object.keys(S.own)) if (S.team.length < 3 && !S.team.includes(id)) S.team.push(id);
  if (S.team.length < 3) return null;
  S.tut = Object.assign({}, x.tut); S.opt = Object.assign(S.opt, x.opt);
  return S;
}
// bản ghi lên kho: không có mảng lồng mảng
const packSave = S => JSON.parse(JSON.stringify(Object.assign({}, S, { bag: S.bag.map(g => Object.assign({}, g, { sub: g.sub.map(([k, v]) => ({ k, v })) })) })));
