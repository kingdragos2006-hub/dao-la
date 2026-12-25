// ===== Luật trận đấu: không đụng tới màn hình, trả về danh sách sự kiện để vẽ =====
function rngFrom(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function gearSum(gears) {
  const s = { cong: 0, mau: 0, thu: 0, toc: 0, chi: 0, set: {} };
  for (const g of gears) if (g) {
    for (const [k, v] of gearLines(g)) s[k] += v;
    s.set[g.bo] = (s.set[g.bo] || 0) + 1;
  }
  if (s.set.gom >= 2) s.mau += 10;
  if (s.set.bac >= 2) s.toc += 8;
  if (s.set.bac >= 3) s.chi += 15;
  return s;
}
// một món: {id, o, bo, q, lv, main, sub:[[dòng, trị]]}
const gearLines = g => [[g.main, Math.round((LINE[g.main].b + LINE[g.main].up * g.lv) * (1 + (g.q - 1) * 0.2) * 10) / 10], ...g.sub];

function statsOf(id, lv, evo, gears = []) {
  const m = (16 + lv) / 26 * (evo ? EVO_MUL : 1), g = gearSum(gears), b = SPECIES[id].st;
  const r = (v, p) => Math.round(v * m * (1 + p / 100));
  return { hp: r(b[0], g.mau), atk: r(b[1], g.cong), mag: r(b[2], g.cong), def: r(b[3], g.thu), res: r(b[4], g.thu),
    spd: Math.round(b[5] * (0.8 + lv * 0.02) * (evo ? 1.1 : 1) * (1 + g.toc / 100)), crit: 8 + g.chi, set: g.set };
}
const powerOf = s => Math.round(s.hp * 0.4 + Math.max(s.atk, s.mag) * 2.4 + (s.def + s.res) * 0.8 + s.spd * 0.8 + s.crit * 1.5);

const SUN_START = 2, SUN_ROUND = 3, SUN_MAX = 7, HAND = 3, HOT_ROUND = 9;

class Battle {
  // teams: [[{id, lv, evo, gears, boss}], [...]]
  constructor(teams, rnd = Math.random) {
    this.rnd = rnd; this.round = 0; this.sun = [SUN_START, SUN_START]; this.q = []; this.over = 0; this.ev = [];
    this.units = [];
    teams.forEach((t, side) => t.forEach((u, i) => {
      const s = statsOf(u.id, u.lv, u.evo, u.gears || []);
      const hp = Math.round(s.hp * (u.hpm || 1));
      const x = { side, i, id: u.id, lv: u.lv, evo: !!u.evo, el: SPECIES[u.id].el, boss: u.boss ? u.hpm : 0, max: hp, hp, atk: s.atk, mag: s.mag, def: s.def, res: s.res, spd: s.spd, crit: s.crit, set: s.set,
        shield: 0, fx: {}, late: 0, immune: 0, caught: 0, tries: 0, jit: rnd(), deck: this.shuffle(deckOf(u.id, u.evo)), hand: [], disc: [] };
      if (s.set.gom >= 3) x.shield = Math.round(hp * 0.18);
      this.units.push(x);
    }));
  }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  live(side) { return this.units.filter(u => u.side === side && u.hp > 0 && !u.caught); }
  speed(u) { return u.spd * (u.fx.cham ? 0.65 : 1) * (u.fx.nhanh ? 1.3 : 1); }
  sorted(list) { return list.slice().sort((a, b) => (a.late - b.late) || (this.speed(b) + b.jit * 2 - this.speed(a) - a.jit * 2)); }
  get cur() { return this.q[0]; }
  push(t, o) { this.ev.push(Object.assign({ t }, o)); }
  take() { const e = this.ev; this.ev = []; return e; }

  draw(u) { while (u.hand.length < HAND) { if (!u.deck.length) { u.deck = this.shuffle(u.disc); u.disc = []; if (!u.deck.length) break; } u.hand.push(u.deck.pop()); } }

  // Đi tới lượt kế tiếp. Trả về con được đi, hoặc null nếu trận đã xong
  next() {
    for (;;) {
      if (this.check()) return null;
      this.q = this.q.filter(u => u.hp > 0 && !u.caught);
      if (!this.q.length) {
        this.round++;
        this.q = this.sorted([...this.live(0), ...this.live(1)]);
        this.units.forEach(u => u.late = 0);
        this.sun = this.sun.map(s => Math.min(SUN_MAX, s + (this.round > 1 ? SUN_ROUND : 1)));
        this.push('round', { n: this.round, hot: this.round >= HOT_ROUND });
      }
      const u = this.cur;
      if (u.fx.te) { delete u.fx.te; u.immune = 2; this.push('skip', { u }); this.endTurn(u); continue; }
      this.draw(u); this.push('turn', { u });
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
    if (this.round >= HOT_ROUND) d *= 1 + 0.2 * (this.round - HOT_ROUND + 1);
    return d;
  }
  hit(u, v, c) {
    const cd = CARDS[c];
    if (v.fx.ne) { delete v.fx.ne; this.push('miss', { u, v }); return false; }
    const crit = this.rnd() * 100 < u.crit + (cd.crit || 0);
    let d = Math.max(1, Math.round(this.calc(u, v, c) * (crit ? 1.5 : 1) * (0.94 + this.rnd() * 0.12)));
    const mul = elMul(cd.n ? null : u.el, v.el), sh = Math.min(v.shield, d);
    v.shield -= sh; const real = Math.min(v.hp, d - sh); v.hp -= real;
    this.push('hit', { u, v, d, sh, real, crit, mul, el: cd.n ? null : u.el, k: cd.k, hp: v.hp, shield: v.shield, big: !!cd.ult || crit });
    if (v.hp <= 0) this.push('ko', { v });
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
  healU(v, pc) { if (v.hp <= 0) return; const h = Math.min(v.max - v.hp, Math.round(Math.min(v.max, v.max / (v.boss || 1)) * pc / 100)); v.hp += h; this.push('heal', { v, h, hp: v.hp }); }
  shieldU(v, pc) { const s = Math.round(v.max / (v.boss || 1) * pc / 100); v.shield = Math.max(v.shield, 0) + s; v.shield = Math.min(v.shield, Math.round(v.max * 0.5)); this.push('shield', { v, s, shield: v.shield }); }

  play(hi, target) {
    const u = this.cur, c = u.hand[hi], cd = CARDS[c];
    u.hand.splice(hi, 1); u.disc.push(c);
    this.sun[u.side] -= cd.cost;
    const list = this.targets(u, c);
    let hits = cd.to === 'e' || cd.to === 'a' ? [list.includes(target) ? target : list[0]] : list;
    if (cd.to[0] === 'r') { hits = []; const n = +cd.to[1]; const pool = this.shuffle(list); for (let i = 0; i < n; i++) hits.push(cd.to === 'r2' ? pool[i % pool.length] : list[Math.floor(this.rnd() * list.length)]); }
    this.push('card', { u, c, v: hits.slice() });
    for (let v of hits) {
      if (cd.pow) {
        if (v.hp <= 0) { const alive = this.live(1 - u.side); if (cd.to[0] !== 'r' || !alive.length) continue; v = alive[Math.floor(this.rnd() * alive.length)]; }
        if (!this.hit(u, v, c)) continue;
        if (cd.fx && this.rnd() * 100 < cd.fx[1]) this.addFx(v, cd.fx[0], cd.fx[2]);
        if (cd.day && v.hp > 0) { const at = this.q.indexOf(v); if (at > 0) { this.q.splice(at, 1); this.q.push(v); } else v.late = 1; this.push('delay', { v }); }
      } else {
        if (cd.heal) this.healU(v, cd.heal);
        if (cd.shield) this.shieldU(v, cd.shield);
        if (cd.fx) this.addFx(v, cd.fx[0], cd.fx[2]);
      }
    }
    if (cd.pow && cd.shield) this.shieldU(u, cd.shield);
    if (cd.fxs) this.addFx(u, cd.fxs[0], cd.fxs[1]);
    if (cd.sun) { this.sun[u.side] = Math.min(SUN_MAX, this.sun[u.side] + cd.sun); this.push('sun', { side: u.side, n: cd.sun }); }
    // thẻ tăng cho bản thân không bị trừ lượt ngay lượt này
    this.endTurn(u, cd.fxs ? cd.fxs[0] : cd.to === 'A' && cd.fx ? cd.fx[0] : null);
  }
  // Gom nắng: bỏ bài đang cầm, thêm 1 nắng
  gather() {
    const u = this.cur; u.disc.push(...u.hand); u.hand = [];
    this.sun[u.side] = Math.min(SUN_MAX, this.sun[u.side] + 1);
    this.push('gather', { u }); this.endTurn(u);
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
      if (u.fx.bong) { const d = Math.min(u.hp, Math.max(1, Math.round(u.max / (u.boss || 1) * 0.06))); u.hp -= d; this.push('burn', { v: u, d, hp: u.hp }); if (u.hp <= 0) this.push('ko', { v: u }); }
      if (u.fx.hoi && u.hp > 0) this.healU(u, 8);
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
        const val = (x, n = 1) => { const d = this.calc(u, x, c) * n, hp = x.hp + x.shield; let r = Math.min(d, hp) / u.max * 10; if (d >= hp) r += 2.2 + (this.q.indexOf(x) > 0 ? 1.1 : 0); else r += (1 - hp / x.max) * 0.8;
          if (cd.fx) r += { bong: 0.9, uot: 0.3, te: 2.2, cham: 0.6, nut: 1.1, cay: 1 }[cd.fx[0]] * cd.fx[1] / 100 * (x.fx[cd.fx[0]] ? 0.2 : 1);
          if (cd.day && this.q.indexOf(x) > 0) r += 0.6; if (x.fx.ne) r *= 0.3; return r; };
        if (cd.pow) s = single ? val(v) : cd.to === 'E' ? ts.reduce((a, x) => a + val(x), 0) : ts.reduce((a, x) => a + val(x), 0) / ts.length * +cd.to[1];
        const grp = cd.to === 'A' ? ts : cd.to === 'a' ? [v] : [u];
        if (cd.heal) for (const x of grp) s += Math.min(x.max - x.hp, x.max * cd.heal / 100) / x.max * 9 * (x.hp / x.max < 0.35 ? 1.5 : 1);
        if (cd.shield) for (const x of cd.pow ? [u] : grp) s += cd.shield / 100 * 6.5 * (x.shield > x.max * 0.2 ? 0.2 : 1) * (x.hp / x.max < 0.6 ? 1.2 : 0.9);
        if (!cd.pow && cd.fx) for (const x of grp) s += ({ hang: 1.1, nhanh: 0.5, hoi: 0.6 }[cd.fx[0]] || 0.4) * (x.fx[cd.fx[0]] ? 0.2 : 1);
        if (cd.fxs) s += { hang: 1.5, gong: 0.7, ne: 1.4 }[cd.fxs[0]] * (u.fx[cd.fxs[0]] ? 0.1 : 1) * (cd.fxs[0] === 'gong' && this.live(u.side).length < 2 ? 0 : 1);
        if (cd.sun) s += 0.5;
        s -= cd.cost * (sun >= 6 ? 0.25 : 0.75);
        s *= 1 + (this.rnd() - 0.5) * (0.12 + noise * 1.6);
        if (!best || s > best.s) best = { s, hi, v };
      }
    });
    return best && best.s > 0.1 ? best : null;
  }
  auto(noise) { const m = this.think(noise); if (m) this.play(m.hi, m.v); else this.gather(); }
}
