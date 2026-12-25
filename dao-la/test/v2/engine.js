// ===== Luật trận đấu: không đụng tới màn hình, trả về danh sách sự kiện để vẽ =====
function rngFrom(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function gearSum(gears, them) {
  const s = { cong: 0, mau: 0, thu: 0, toc: 0, chi: 0, set: {} };
  if (them) for (const k in them) if (k in s) s[k] += them[k];
  for (const g of gears) if (g) {
    for (const [k, v] of gearLines(g)) s[k] += v;
    s.set[g.bo] = (s.set[g.bo] || 0) + 1;
  }
  if (s.set.gom >= 2) s.mau += 10;
  if (s.set.bac >= 2) s.toc += 8;
  if (s.set.bac >= 3) s.chi += 15;
  if (s.set.luavan >= 2) s.thu += 10;
  if (s.set.dong >= 2) s.cong += 6;
  return s;
}
// một món: {id, o, bo, q, lv, main, sub:[[dòng, trị]]}
const gearLines = g => [[g.main, Math.round((LINE[g.main].b + LINE[g.main].up * g.lv) * (1 + (g.q - 1) * 0.2) * 10) / 10], ...g.sub];

// them: phần trăm cộng thêm từ hội và nết của cả đội
function statsOf(id, lv, evo, gears = [], them) {
  const m = (16 + lv) / 26 * (evo ? EVO_MUL : 1), g = gearSum(gears, them), b = SPECIES[id].st;
  const r = (v, p) => Math.round(v * m * (1 + p / 100));
  return { hp: r(b[0], g.mau), atk: r(b[1], g.cong), mag: r(b[2], g.cong), def: r(b[3], g.thu), res: r(b[4], g.thu),
    spd: Math.round(b[5] * (0.8 + lv * 0.02) * (evo ? 1.1 : 1) * (1 + g.toc / 100)), crit: 8 + g.chi, set: g.set };
}
// phần thưởng của cả đội: hội (2 hoặc 3 con) và nết cho cả đội
function themOf(ids) {
  const o = { mau: 0, thu: 0, toc: 0, cong: 0, chi: 0, khien: 0, nang: 0, hoi: 0, giam: 0 };
  for (const [k, n] of hoiBat(ids)) o[HOI[k].k] += HOI[k].h[n > 2 ? 1 : 0];
  if (ids.includes('thung')) o.khien += 8;
  if (ids.includes('loa')) o.toc += 8;
  if (ids.includes('rua')) o.nang += 2;
  if (ids.includes('lac')) o.cong += 7;
  return o;
}
const powerOf = s => Math.round(s.hp * 0.4 + Math.max(s.atk, s.mag) * 2.4 + (s.def + s.res) * 0.8 + s.spd * 0.8 + s.crit * 1.5);

const SUN_START = 2, SUN_ROUND = 3, SUN_MAX = 7, HAND = 3, HOT_ROUND = 9;

// Nết chạy ở đâu: vong = đầu vòng, luot = đầu lượt mình, ra = nhân sát thương gây ra, vao = nhân sát thương phải nhận,
// trung = sau khi bị đánh trúng, cuoi = cuối lượt mình
const xau = v => Object.keys(v.fx).some(k => FX[k].xau);
const NET_HK = {
  cualo: { ra: (b, u, v) => v.fx.bong ? 1.25 : 1 },
  culi: { ra: (b, u, v) => b.round > 0 && !b.q.includes(v) ? 1.2 : 1 },
  nieu: { vong(b, u) { const t = b.live(u.side).sort((p, q) => p.hp / p.max - q.hp / q.max)[0]; if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } },
  den: { vong(b, u) { if (b.rnd() < 0.5) { const l = b.live(1 - u.side); if (l.length) { b.net(u); b.addFx(l[Math.floor(b.rnd() * l.length)], 'bong', 2); } } } },
  thoiloi: { trung(b, v) { if (!v.lan1 && v.hp > 0 && v.hp < v.max * 0.4) { v.lan1 = 1; b.net(v); b.addFx(v, 'ne', 2); } } },
  ngheo: { cuoi(b, u) { if (u.hp < u.max) { b.net(u); b.healU(u, 4); } } },
  muc: { trung(b, v, u) { if (u.hp > 0 && b.rnd() < 0.35) { b.net(v); b.addFx(u, 'cay', b.cur === u ? 2 : 1); } } },
  mang: { vong(b, u) { if (b.round > 1 && (u.lon = u.lon || 0) < 5) { u.lon++; u.mag = Math.round(u.mag0 * (1 + 0.06 * u.lon)); b.net(u, 'Phép +' + 6 * u.lon + '%'); } } },
  de: {},
  coc: { trung(b, v, u, real) { if (real > 0 && u.hp > 0) { b.net(v); b.raw(u, Math.max(1, Math.round(real * 0.2)), 'dien'); } } },
  nghe: { vao: (b, u, v) => v.fx.gong ? 0.8 : 1 },
  coi: { ra: (b, u, v) => u.mt === v ? 1 + 0.1 * u.stk : 1 },
  dieu: { ra: (b, u) => u.fx.nhanh ? 1.2 : 1 },
  mocau: { luot(b, u) { if (b.sun[u.side] < SUN_MAX && b.rnd() < 0.35) { b.net(u); b.sun[u.side]++; b.push('sun', { side: u.side, n: 1 }); } } },
};

class Battle {
  // teams: [[{id, lv, evo, gears, boss}], [...]]; luat: luật riêng của cành trên Cây Đa
  constructor(teams, rnd = Math.random, luat = null) {
    const th = this.th = teams.map(t => themOf(t.map(u => u.id))); this.luat = luat;
    this.rnd = rnd; this.round = 0; this.sun = th.map(t => Math.min(SUN_MAX - 1, SUN_START + t.nang)); this.q = []; this.over = 0; this.ev = [];
    this.units = [];
    teams.forEach((t, side) => t.forEach((u, i) => {
      const s = statsOf(u.id, u.lv, u.evo, u.gears || [], th[side]);
      const hp = Math.round(s.hp * (u.hpm || 1));
      const x = { side, i, id: u.id, lv: u.lv, evo: !!u.evo, el: SPECIES[u.id].el, boss: u.boss ? u.hpm : 0, max: hp, hp, atk: s.atk, mag: s.mag, mag0: s.mag, nk: NET_HK[u.id] || {}, giam: th[side].giam, them: th[side], def: s.def, res: s.res, spd: s.spd, crit: s.crit, set: s.set,
        shield: 0, fx: {}, late: 0, immune: 0, caught: 0, tries: 0, jit: rnd(), deck: this.shuffle(deckOf(u.id, u.evo)), hand: [], disc: [] };
      if (s.set.gom >= 3) x.shield = Math.round(hp * 0.18);
      if (th[side].khien) x.shield += Math.round(hp / (x.boss || 1) * th[side].khien / 100);
      if (u.id === 'chung') x.shield = Math.round(x.shield * 1.35);
      if (u.id === 'co') x.fx.ne = 2;
      this.units.push(x);
    }));
  }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  live(side) { return this.units.filter(u => u.side === side && u.hp > 0 && !u.caught); }
  speed(u) { return u.spd * (u.fx.cham ? 0.65 : 1) * (u.fx.nhanh ? 1.3 : 1); }
  sorted(list) { return list.slice().sort((a, b) => ((b.som || 0) - (a.som || 0)) || (a.late - b.late) || (this.speed(b) + b.jit * 2 - this.speed(a) - a.jit * 2)); }
  get cur() { return this.q[0]; }
  push(t, o) { this.ev.push(Object.assign({ t }, o)); }
  take() { const e = this.ev; this.ev = []; return e; }
  net(u, s) { this.push('net', { u, s }); }

  draw(u) { while (u.hand.length < HAND) { if (!u.deck.length) { u.deck = this.shuffle(u.disc); u.disc = []; if (!u.deck.length) break; } u.hand.push(u.deck.pop()); } }

  // Đi tới lượt kế tiếp. Trả về con được đi, hoặc null nếu trận đã xong
  next() {
    for (;;) {
      if (this.check()) return null;
      this.q = this.q.filter(u => u.hp > 0 && !u.caught);
      if (!this.q.length) {
        this.round++;
        this.q = this.sorted([...this.live(0), ...this.live(1)]);
        this.units.forEach(u => { u.late = 0; u.som = 0; });
        this.sun = this.sun.map(s => Math.min(SUN_MAX, s + (this.round > 1 ? SUN_ROUND : 1) + (this.luat && this.luat.nang ? 1 : 0)));
        this.push('round', { n: this.round, hot: this.round >= HOT_ROUND });
        for (const u of this.units) if (u.nk.vong && u.hp > 0 && !u.caught) u.nk.vong(this, u);
      }
      const u = this.cur;
      if (u.fx.te) { delete u.fx.te; u.immune = 2; this.push('skip', { u }); this.endTurn(u); continue; }
      this.draw(u); this.push('turn', { u }); if (u.nk.luot) u.nk.luot(this, u);
      return u;
    }
  }
  cost(c) { return CARDS[c].cost; }
  can(u, c) { return this.sun[u.side] >= this.cost(c); }
  targets(u, c) {
    const k = CARDS[c].to, foes = this.live(1 - u.side), own = this.live(u.side);
    if (k === 'e') { const g = foes.filter(f => f.fx.gong); return g.length ? g : foes; }
    if (k === 'E' || k[0] === 'r') return foes;
    if (k === 'a' || k === 'A') return own;
    return [u];
  }
  calc(u, v, c, o = {}) { // sát thương trung bình, chưa tính khiên
    const cd = CARDS[c]; if (!cd.pow) return 0;
    const A = cd.k === 'c' ? u.atk : u.mag, D = (cd.k === 'c' ? v.def : v.res) * (v.fx.nut ? 0.7 : 1);
    const el = cd.n ? null : u.el;
    let d = A * cd.pow / 100 * 2.45 * A / (A + D) * elMul(el, v.el);
    if (el === 'dien' && v.fx.uot) d *= 1.3;
    if (u.fx.hang) d *= 1.3;
    if (u.fx.cay) d *= 0.75;
    if (u.set.rom >= 2) d *= 1.08;
    if (u.set.rom >= 3 && this.round <= 2) d *= 1.2;
    if (u.set.suong >= 3 && xau(v)) d *= 1.18;
    if (cd.ket && v.hp < v.max * 0.5) d *= 1 + cd.ket / 100;
    if (el && this.luat && this.luat.el === el) d *= 1.25;
    if (u.nk.ra) d *= u.nk.ra(this, u, v);
    if (v.nk.vao) d *= v.nk.vao(this, u, v);
    if (v.giam) d *= 1 - v.giam / 100;
    if (this.round >= HOT_ROUND) d *= 1 + 0.2 * (this.round - HOT_ROUND + 1);
    return d;
  }
  critOf(u, cd) { return u.crit + (cd.crit || 0) + (u.id === 'de' && u.hp > u.max * 0.7 ? 20 : 0); }
  // trừ máu: khiên đỡ trước, Bắp Chuối gượng dậy một lần. Trả về phần máu mất thật
  lose(v, d) {
    const sh = Math.min(v.shield, d); v.shield -= sh; const real = Math.min(v.hp, d - sh); v.hp -= real;
    const day = v.hp <= 0 && v.id === 'chuoi' && !v.day1; if (day) v.day1 = 1;
    return { sh, real, day };
  }
  sau(v, day) { if (day) { v.hp = Math.round(v.max / (v.boss || 1) * 0.2); v.fx = {}; this.net(v); this.push('heal', { v, h: v.hp, hp: v.hp }); } else if (v.hp <= 0) this.push('ko', { v }); }
  // sát thương phụ (sét giật lại, văng, dội đòn): không chí mạng, không kéo theo nết khác
  raw(v, d, el) { const o = this.lose(v, d); this.push('dmg', { v, d, sh: o.sh, real: o.real, el, hp: v.hp, shield: v.shield }); this.sau(v, o.day); }
  clean(v) { const k = Object.keys(v.fx).filter(x => FX[x].xau); if (!k.length) return; for (const x of k) delete v.fx[x]; this.push('clean', { v }); }
  hit(u, v, c) {
    const cd = CARDS[c];
    if (v.fx.ne) { delete v.fx.ne; this.push('miss', { u, v }); return false; }
    const crit = this.rnd() * 100 < this.critOf(u, cd);
    if (cd.pha && v.shield > 0) { v.shield = 0; this.push('pha', { v }); }
    let d = Math.max(1, Math.round(this.calc(u, v, c) * (crit ? 1.5 : 1) * (0.94 + this.rnd() * 0.12)));
    const mul = elMul(cd.n ? null : u.el, v.el), { sh, real, day } = this.lose(v, d);
    if (u.id === 'coi') { if (u.mt === v) u.stk = Math.min(3, u.stk + 1); else { u.mt = v; u.stk = 1; } }
    this.push('hit', { u, v, d, sh, real, crit, mul, el: cd.n ? null : u.el, k: cd.k, hp: v.hp, shield: v.shield, big: !!cd.ult || crit });
    this.sau(v, day);
    if (cd.hut && real > 0) this.healV(u, real * cd.hut / 100);
    if (v.hp <= 0 && u.set.dong >= 3) this.healU(u, 20);
    if (v.fx.gai && u.hp > 0) this.raw(u, Math.max(1, Math.round((real + sh) * 0.3)), null);
    if (v.nk.trung && v.hp > 0) v.nk.trung(this, v, u, real);
    if (u.id === 'vere' && cd.to === 'e' && !cd.n) { const l = this.live(v.side).filter(x => x !== v); if (l.length) { const x = l[Math.floor(this.rnd() * l.length)]; this.net(u); this.raw(x, Math.max(1, Math.round(d * 0.25)), 'dien'); } }
    return true;
  }
  addFx(v, id, n) {
    if (v.hp <= 0 || v.caught) return;
    if (id === 'te' && (v.immune > 0 || v.fx.te)) return;
    if (id === 'te' && v.boss && this.rnd() < 0.5) return;
    if (id === 'uot') delete v.fx.bong;
    if (id === 'bong' && v.fx.uot) { delete v.fx.uot; this.push('fx', { v, id: 'uot', off: 1 }); return; }
    v.fx[id] = Math.max(v.fx[id] || 0, n); this.push('fx', { v, id });
  }
  healK(v) { return (1 + v.them.hoi / 100) * (this.luat && this.luat.hoi || 1); }
  healV(v, n) { if (v.hp <= 0) return; const h = Math.min(v.max - v.hp, Math.round(n * this.healK(v))); if (h > 0) { v.hp += h; this.push('heal', { v, h, hp: v.hp }); } }
  healU(v, pc) { if (v.hp <= 0) return; const h = Math.min(v.max - v.hp, Math.round(Math.min(v.max, v.max / (v.boss || 1)) * pc / 100 * this.healK(v))); v.hp += h; this.push('heal', { v, h, hp: v.hp }); }
  shieldU(v, pc) { const s = Math.round(v.max / (v.boss || 1) * pc / 100 * (v.id === 'chung' ? 1.35 : 1)); v.shield = Math.max(v.shield, 0) + s; v.shield = Math.min(v.shield, Math.round(v.max * 0.5)); this.push('shield', { v, s, shield: v.shield }); }

  play(hi, target) {
    const u = this.cur, c = u.hand[hi], cd = CARDS[c];
    u.hand.splice(hi, 1); u.disc.push(c);
    this.sun[u.side] -= cd.cost;
    const list = this.targets(u, c);
    let hits = cd.to === 'e' || cd.to === 'a' ? [list.includes(target) ? target : list[0]] : list;
    if (cd.lan) hits = Array(cd.lan).fill(hits[0]);
    if (cd.to[0] === 'r') { hits = []; const n = +cd.to[1]; const pool = this.shuffle(list); for (let i = 0; i < n; i++) hits.push(cd.to === 'r2' ? pool[i % pool.length] : list[Math.floor(this.rnd() * list.length)]); }
    this.push('card', { u, c, v: hits.slice() });
    for (let v of hits) {
      if (cd.pow) {
        if (u.hp <= 0) break;
        if (v.hp <= 0) { const alive = this.live(1 - u.side); if (cd.to[0] !== 'r' || !alive.length) continue; v = alive[Math.floor(this.rnd() * alive.length)]; }
        if (!this.hit(u, v, c)) continue;
        if (cd.fx && this.rnd() * 100 < cd.fx[1] * (u.set.suong >= 2 ? 1.15 : 1)) this.addFx(v, cd.fx[0], cd.fx[2]);
        if (cd.day && v.hp > 0) { const at = this.q.indexOf(v); if (at > 0) { this.q.splice(at, 1); this.q.push(v); } else v.late = 1; this.push('delay', { v }); }
      } else {
        if (cd.heal) this.healU(v, cd.heal);
        if (cd.shield) this.shieldU(v, cd.shield);
        if (cd.sach || u.id === 'trau' && (cd.heal || cd.shield)) this.clean(v);
        if (cd.fx) this.addFx(v, cd.fx[0], cd.fx[2]);
        if (cd.keo && v !== u) { const at = this.q.indexOf(v); if (at > 1) { this.q.splice(at, 1); this.q.splice(1, 0, v); } else if (at < 0) v.som = 1; this.push('keo', { v }); }
      }
    }
    if (cd.trom) { const n = Math.min(cd.trom, this.sun[1 - u.side], SUN_MAX - this.sun[u.side]); if (n > 0) { this.sun[1 - u.side] -= n; this.sun[u.side] += n; this.push('trom', { u, side: u.side, n }); } }
    if (cd.pow && cd.shield && u.hp > 0) this.shieldU(u, cd.shield);
    if (cd.fxs) this.addFx(u, cd.fxs[0], cd.fxs[1]);
    if (cd.sun) { this.sun[u.side] = Math.min(SUN_MAX, this.sun[u.side] + cd.sun); this.push('sun', { side: u.side, n: cd.sun }); }
    // thẻ tăng cho bản thân không bị trừ lượt ngay lượt này
    this.endTurn(u, cd.fxs ? cd.fxs[0] : cd.to === 'A' && cd.fx ? cd.fx[0] : null);
  }
  // Gom nắng: bỏ bài đang cầm, thêm 1 nắng
  gather() {
    const u = this.cur; u.disc.push(...u.hand); u.hand = [];
    const n = Math.min(u.id === 'heo' ? 2 : 1, SUN_MAX - this.sun[u.side]); this.sun[u.side] += n; if (u.id === 'heo') this.net(u);
    this.push('gather', { u, n }); this.endTurn(u);
  }
  catchRate(v) {
    const r = RAR[SPECIES[v.id].rar].bat, p = v.hp / v.max;
    const b = (v.fx.te || v.fx.cham || v.fx.bong || v.fx.uot || v.fx.nut || v.fx.cay) ? 0.08 : 0;
    return clamp(r * (1.75 - 1.6 * p) + b + v.tries * 0.1, 0.03, 0.97);
  }
  throwLeaf(v) {
    const u = this.cur, p = this.catchRate(v), ok = this.rnd() < p;
    v.tries++; if (ok) v.caught = 1;
    this.push('leaf', { u, v, ok, p }); this.endTurn(u);
    return ok;
  }
  endTurn(u, keep) {
    if (u.hp > 0 && !u.caught) {
      if (u.fx.bong) { const d = Math.min(u.hp, Math.max(1, Math.round(u.max / (u.boss || 1) * 0.06))); u.hp -= d; this.push('burn', { v: u, d, hp: u.hp }); const day = u.hp <= 0 && u.id === 'chuoi' && !u.day1; if (day) u.day1 = 1; this.sau(u, day); }
      if (u.fx.hoi && u.hp > 0) this.healU(u, 8);
      if (u.set.luavan >= 3 && u.hp > 0 && u.hp < u.max) this.healU(u, 4);
      if (u.nk.cuoi && u.hp > 0) u.nk.cuoi(this, u);
      for (const k of Object.keys(u.fx)) if (k !== keep && k !== 'te' && --u.fx[k] <= 0) delete u.fx[k];
      if (u.immune) u.immune--;
    }
    const at = this.q.indexOf(u); if (at >= 0) this.q.splice(at, 1);
    this.check();
  }
  check() {
    if (this.over) return this.over;
    const a = this.live(0).length, b = this.live(1).length;
    if (!a || !b) { this.over = b ? 2 : 1; this.push('end', { win: this.over === 1 }); }
    return this.over;
  }
  // Máy chọn nước đi. noise 0..1: càng cao càng đánh ngẫu hứng
  think(noise = 0) {
    const u = this.cur, sun = this.sun[u.side]; let best = null;
    u.hand.forEach((c, hi) => {
      if (!this.can(u, c)) return;
      const cd = CARDS[c], ts = this.targets(u, c), foes = this.live(1 - u.side);
      const single = cd.to === 'e' || cd.to === 'a', opts = single ? ts : [ts[0]];
      for (const v of opts) {
        let s = 0;
        const val = (x, n = 1) => { const d = this.calc(u, x, c) * n * (cd.lan || 1) * (1 + Math.min(60, this.critOf(u, cd)) / 200), hp = x.hp + (cd.pha ? 0 : x.shield); let r = Math.min(d, hp) / u.max * 10; if (d >= hp) r += 2.2 + (this.q.indexOf(x) > 0 ? 1.1 : 0); else r += (1 - hp / x.max) * 0.8;
          if (cd.fx) r += { bong: 0.9, uot: 0.3, te: 2.2, cham: 0.6, nut: 1.1, cay: 1 }[cd.fx[0]] * cd.fx[1] / 100 * (x.fx[cd.fx[0]] ? 0.2 : 1);
          if (cd.day && this.q.indexOf(x) > 0) r += 0.6; if (cd.pha && x.shield > x.max * 0.1) r += 0.8; if (cd.hut) r += Math.min(u.max - u.hp, Math.min(d, hp) * cd.hut / 100) / u.max * 8; if (x.fx.ne) r *= cd.lan ? 0.7 : 0.3; if (x.fx.gai && u.hp < u.max * 0.25) r *= 0.6; return r; };
        if (cd.pow) s = single ? val(v) : cd.to === 'E' ? ts.reduce((a, x) => a + val(x), 0) : ts.reduce((a, x) => a + val(x), 0) / ts.length * +cd.to[1];
        if (cd.trom && this.sun[1 - u.side] > 0 && sun < SUN_MAX) s += 1.1;
        const grp = cd.to === 'A' ? ts : cd.to === 'a' ? [v] : [u];
        if (cd.heal) for (const x of grp) s += Math.min(x.max - x.hp, x.max * cd.heal / 100) / x.max * 9 * (x.hp / x.max < 0.35 ? 1.5 : 1);
        if (cd.shield) for (const x of cd.pow ? [u] : grp) s += cd.shield / 100 * 6.5 * (x.shield > x.max * 0.2 ? 0.2 : 1) * (x.hp / x.max < 0.6 ? 1.2 : 0.9);
        if (!cd.pow && cd.fx) for (const x of grp) s += ({ hang: 1.1, nhanh: 0.5, hoi: 0.6 }[cd.fx[0]] || 0.4) * (x.fx[cd.fx[0]] ? 0.2 : 1);
        if (cd.fxs) s += { hang: 1.5, gong: 0.7, ne: 1.4, gai: 1, nhanh: 0.3 }[cd.fxs[0]] * (u.fx[cd.fxs[0]] ? 0.1 : 1) * (cd.fxs[0] === 'gong' && this.live(u.side).length < 2 ? 0 : 1);
        if (cd.sach || u.id === 'trau' && cd.heal) for (const x of grp) if (xau(x)) s += x.fx.te ? 2 : 0.7;
        if (cd.keo && v !== u) { const at = this.q.indexOf(v); if (at > 1) s += 0.5; else if (at < 0) s += 0.3; else s -= 0.3; }
        if (cd.sun) s += Math.min(cd.sun, SUN_MAX - sun) * (sun < 4 ? 0.7 : 0.35);
        s -= cd.cost * (sun >= 6 ? 0.25 : 0.75);
        s *= 1 + (this.rnd() - 0.5) * (0.12 + noise * 1.6);
        if (!best || s > best.s) best = { s, hi, v };
      }
    });
    if (best && u.id === 'heo' && sun < 3 && best.s < 1.1) return null;
    return best && best.s > 0.1 ? best : null;
  }
  auto(noise) { const m = this.think(noise); if (m) this.play(m.hi, m.v); else this.gather(); }
}
