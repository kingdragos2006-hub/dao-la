// ===== Màn trận đấu: khung ngang, bốn kỹ năng ở dưới, nhật ký mở bên phải =====
let BT = null; // trận đang diễn ra
class Fight {
  // at: phiếu trận của NOI.tao, hoặc số ải và các kiểu trận khác thì tự lấy phiếu. Chữ, phép tính, thưởng: ở LOI và NOI (noi.js), ở đây chỉ còn vẽ và chạm
  constructor(at) {
    const T = at && at.b instanceof Battle ? at : NOI.tao(at); this.name = 'battle'; this.tran = T; this.at = T.at; this.tr = T.tr; this.i = T.tr.i; this.st = T.st; this.luat = T.luat; this.sc = T.sc; this.noise = T.noise; this.im = 0;
    this.foes = T.foes; this.ht = T.ht; this.b = T.b; this.mySide = T.pvp ? T.pvp.mySide : 0; this.pvpWait = false; this.pvpSec = 0; TG.sanTran(T.b.units); this.tuiMo = false; this.qs = -1; this.bn = 0; this.hien = null; this.sel = -1; this.soi = -1; this.auto = T.pvp ? false : !!S.opt.auto; this.dead = false; this.input = null; this.hov = null; this.used = 0; this.t = 0; this.actU = null; this.qv = []; this.tdAnim = null; this.tdPos = null; this.netN = new Map();
    this.v = new Map(this.b.units.map(u => [u, { dx: u.side ? 260 : -260, dy: 0, sc: 1, rot: 0, flash: 0, hp: u.hp, ghost: u.hp, sh: u.shield, no: u.no, fx: Object.assign({}, u.fx), dang: u.dang || 1, dau: Object.assign({}, u.dau), bay: u.bay ? Object.assign({}, u.bay) : null, dk: 0, a: 1, shk: 0 }]));
    this.nk = nkMoi(); this.tin = this.tinH = ''; this.nh = null; this.the = null; this.dauM = 0; this.lan = 0; this.htk = null; BT = this;
  }
  // chạy trận, lỡ có lỗi thì báo ra chứ không đứng im
  async run() { NOI.vao(this.tran); try { await this.chay(); } catch (e) { if (!this.dead) vuong(e); } }
  // tạm chờ khi có bảng thông tin mở giữa trận: cảnh vẫn sống, lượt đánh không tự trôi
  async choBang() { while (modals.length && !this.dead) await wait(60); }
  async chay() {
    TS = tocNay()[0];
    await Promise.all(this.b.units.map((u, k) => wait(60 + (u.side ? u.i : 2 - u.i) * 90).then(() => tw(420, e => { this.v.get(u).dx = (1 - e) * (u.side ? 260 : -260); }, 'back'))));
    await (this.tran.dot > 1 ? this.banner(LOI.dot(this.tran), '', 900, 1) : this.banner(this.tran.ten, this.tran.mo, this.tran.moMs));
    if (this.dead) return; await this.baoBo(); if (this.dead) return;
    for (;;) {
      const b = this.b;
      for (;;) {
        await this.choBang(); if (this.dead) return;
        const u = b.next(); this.bao(); await this.play(b.take()); if (this.dead) return; if (!u) break;
        const mine = u.side === this.mySide, pvp = this.tran.pvp; if (mine) say(`Lượt của ${u.ten}`);
        if (pvp) {
          if (mine) {
            if (!this.auto) {
              let k;
              const han = Date.now() + 30000;
              do {
                this.pvpSec = Math.max(0, (han - Date.now()) / 1000);
                let tm = 0;
                k = await new Promise(r => {
                  this.input = r;
                  const tick = () => {
                    if (this.dead || this.input !== r) return;
                    this.pvpSec = Math.max(0, (han - Date.now()) / 1000);
                    nudge(200);
                    if (this.pvpSec <= 0) {
                      this.input = null; this.sel = -1; this.soi = -1; this.qs = -1; this.tuiMo = false;
                      const m = b.think(0);
                      try { b.play(m.i, m.v); } catch (e) { return vuong(e); }
                      pvp.sendAct('play', m.i, m.v ? b.units.indexOf(m.v) : -1);
                      r('auto');
                      return;
                    }
                    tm = setTimeout(tick, 250);
                  };
                  tm = setTimeout(tick, 250);
                });
                clearTimeout(tm); this.pvpSec = 0;
                if (this.dead) return;
                if (k === 'qua') {
                  await this.play(b.take()); if (this.dead) return;
                  if (!b.over && this.auto) { await wait(200); const m = b.think(0); b.play(m.i, m.v); pvp.sendAct('play', m.i, m.v ? b.units.indexOf(m.v) : -1); break; }
                }
              } while (k === 'qua' && !b.over);
            } else {
              await wait(320); await this.choBang(); if (this.dead) return;
              const q = b.thinkQua(this.mySide);
              if (q && b.an(q[0], q[1], this.mySide)) { pvp.sendAct('qua', q[0], q[1] ? b.units.indexOf(q[1]) : -1); await this.play(b.take()); if (this.dead || b.over) continue; await wait(160); }
              const m = b.think(0); b.play(m.i, m.v); pvp.sendAct('play', m.i, m.v ? b.units.indexOf(m.v) : -1);
            }
          } else if (pvp.vsAi) {
            await wait(360); await this.choBang(); if (this.dead) return;
            const q = b.thinkQua(u.side);
            if (q && b.an(q[0], q[1], u.side)) { await this.play(b.take()); if (this.dead || b.over) continue; await wait(180); }
            const m = b.think(0); b.play(m.i, m.v);
          } else {
            this.pvpWait = true;
            const han = Date.now() + 34000;
            try {
              for (;;) {
                const act = await pvp.waitAct(s => { this.pvpSec = Math.max(0, (han - Date.now()) / 1000); nudge(200); }, () => this.dead);
                if (this.dead) return;
                if (!act || act.kind === 'forfeit') {
                  b.over = this.mySide === 0 ? 1 : 2;
                  pvp.forfeitWin = 1;
                  toast('Đối thủ đã rời trận — Bạn thắng!');
                  break;
                }
                const tv = act.ti >= 0 ? b.units[act.ti] : null;
                if (act.kind === 'qua') {
                  b.an(act.i, tv, u.side);
                  await this.play(b.take());
                  if (this.dead || b.over) break;
                  continue;
                }
                b.play(act.i, tv);
                break;
              }
            } finally { this.pvpWait = false; this.pvpSec = 0; }
          }
        }
        // chờ người chơi; dùng quà thì chưa hết lượt, diễn xong lại chờ tiếp
        else if (mine && !this.auto) { let k; do { k = await new Promise(r => { this.input = r; }); if (this.dead) return; if (k === 'qua') { await this.play(b.take()); if (this.dead) return; if (!b.over && this.auto) { await wait(200); await this.choBang(); if (this.dead) return; NOI.may(this.tran); break; } } } while (k === 'qua' && !b.over); }
        else { await wait(mine ? 380 : 320); await this.choBang(); if (this.dead) return; if (mine) { await this.tuAn(); await this.choBang(); if (this.dead) return; if (b.over) continue; } NOI.may(this.tran); }
        this.sel = -1; this.soi = -1; if (this.dead) return; this.bao(); await this.play(b.take()); if (this.dead) return; await wait(150);
      }
      await this.choBang(); if (this.dead) return;
      // Ải nhiều đợt: thắng một đợt thì địch đợt kế chạy vào sân ngay, không múa thắng lợi và không cắt cảnh!
      if (this.b.over === 1 && this.tran.dot < this.tran.tongDot) {
        const { b: b2, gains } = NOI.sangDot(this.tran);
        await this.sangDot2(b2, gains);
        if (this.dead) return;
        if (b2.units.some(u => u.boss)) { await this.dienTrum(); if (this.dead) return; }
        continue;
      }
      break;
    }
    await this.choBang(); if (this.dead) return;
    this.ket = this.b.over; await wait(520); await this.choBang(); if (!this.dead) this.finish();
  }
  // trùm ra sân ở đợt sau: bản 2D gọi tên nó lên giữa màn, bản 3D có cảnh riêng
  async dienTrum() { const u = this.b.units.find(v => v.boss); if (!u) return; sfx('trung_dat_to', { v: .8 }); if (!calm()) shk = Math.max(shk, 7); await this.banner(u.ten, 'Trùm ra sân', 1000, 1); }
  // chuyển liền mạch sang đợt kế ở bản 2D: giữ nguyên đội mình, hồi nhẹ 20% máu rồi quái đợt 2 lao vào ngay
  async sangDot2(b2, gains = new Map()) {
    const oldFoes = this.b.units.filter(u => u.side);
    const oldAllies = new Map(this.b.units.filter(u => !u.side).map(u => [u.id, this.v.get(u)]));
    if (!calm() && oldFoes.length) {
      await tw(190, k => {
        for (const f of oldFoes) {
          const V = this.v.get(f);
          if (V) { V.dx = 60 * k; V.a = 1 - k; }
        }
      }, 'in');
    }
    if (this.dead) return;
    this.b = b2; this.ht = this.tran.ht; this.bn = b2.bau ? b2.bau.n : 0;
    this.sel = -1; this.soi = -1; this.qs = -1; this.tuiMo = false; this.actU = null; this.tdAnim = null; this.tdPos = null;
    TG.sanTran(b2.units);
    const nextV = new Map();
    for (const u of b2.units) {
      const dead0 = u.hp <= 0;
      const cu = !u.side ? oldAllies.get(u.id) : null;
      nextV.set(u, {
        dx: u.side ? 280 : 0, dy: dead0 ? 8 : 0, sc: dead0 ? .88 : 1, rot: dead0 ? (u.side ? .14 : -.14) : 0,
        flash: 0, hp: cu ? cu.hp : u.hp, ghost: cu ? cu.hp : u.hp, sh: u.shield, no: u.no,
        fx: Object.assign({}, u.fx), dang: u.dang || 1, dau: Object.assign({}, u.dau), bay: u.bay ? Object.assign({}, u.bay) : null,
        dk: dead0 ? .72 : 0, a: 1, shk: 0,
      });
    }
    this.v = nextV;
    this.qv = b2.hang();
    // Đồng đội sống sót hồi 20% máu êm ái ngay tại chỗ
    for (const u of b2.units) if (!u.side && u.hp > 0) {
      const gain = gains.get(u.id) || 0;
      if (gain > 0) {
        const [x, y] = this.pos(u);
        burst(x, y + 10, 12, { c: ['#5ce098', '#b8f7c8', '#ffe88a'], up: 100, v: 65, g: -30, k: 'dot' });
        float(x, y - 6, '+' + gain, '#b7f08c', 22);
        this.hpTo(u, u.hp);
      }
    }
    // Băng chữ ngắn "Đợt a/b" cùng lúc địch đợt mới lao ào vào sân
    const banP = this.banner(LOI.dot(this.tran), '', 520, 1);
    const foes2 = b2.units.filter(u => u.side);
    await Promise.all(foes2.map((u, idx) => wait(calm() ? 0 : idx * 90).then(async () => {
      if (this.dead) return;
      const V = this.v.get(u);
      await tw(calm() ? 1 : 280, e => { if (V) V.dx = (1 - e) * 280; }, 'back');
      if (this.dead) return;
      const [x, y] = this.pos(u), col = EC[u.el] || EC.x;
      burst(x, y + 16, u.boss ? 22 : 12, { c: col, v: u.boss ? 220 : 150, s: u.boss ? 8 : 6 });
      ring(x, y, col[0], u.boss ? 76 : 48, u.boss ? 10 : 6);
      if (!calm()) shk = Math.max(shk, u.boss ? 6 : 3);
      sfx(u.boss ? 'trung_dat_to' : 'trung_dat', { v: .72 });
    })));
    await banP;
  }
  finish() { this.dead = true; NOI.xong(this.tran); }
  quit() { this.dead = true; const r = this.input; this.input = null; if (r) r(); NOI.bo(this.tran); }
  // dòng tin ngắn dưới sân: hành động gần nhất và kết quả của nó
  bao() { const s = LOI.tin(this.b); if (s) { this.tin = s; this.tinH = LOIH.tin(this.b); } }
  // ---- vị trí ----
  khungKy() {
    const z = clamp(Math.min(H * .215, (W - 140) / 4.6), 58, 86), w = clamp(Math.max(z + 12, 88), 82, 106), gp = clamp(Math.round(z * .11), 6, 10), dockW = w * 4 + gp * 3, x0 = W - 10 - dockW, y = H - z - 10, aw = clamp(Math.round(z * 1.06), 72, 86);
    return { z, w, gp, dockW, x0, y, aw, ix: i => x0 + i * (w + gp) };
  }
  geo() {
    const g = {}, K = this.khungKy(); g.kh = K.z; g.ky = K.y; g.ty = g.ky - 10; const top = 44, free = g.ty - top;
    const tdW = clamp(Math.round(Math.min(H * .142, 58)), 48, 58) + 14, padL = 8 + tdW + 6, gapC = 28, sideW = Math.max(150, W / 2 - gapC - padL);
    g.uh = Math.min(free - 14, ((sideW - 12) / 3) * 1.27); g.uw = g.uh / 1.27; const lech = clamp((free - g.uh) / 2 - 4, 3, 46), mid = top + free / 2 + 1;
    g.pos = (s, i) => { const x = s ? W / 2 + gapC + (2 - i) * (g.uw + 6) : padL + i * (g.uw + 6), k = s ? i : i; return [x, mid - g.uh / 2 + [-lech, lech, -lech * .2][k]]; }; g.cx = W / 2; g.cy = mid; g.top = top; return g;
  }
  // Được che ở bản 2D: lá của con che nhích lên trước, lá của con được che lùi ra sau
  lechChe(u) { const o = (u.side ? -1 : 1) * 13, v = this.v.get(u), b = v && v.fx && v.fx.che && u.cheBoi; if (b && b.hp > 0 && b !== u) return -o; return this.b.units.some(x => x !== u && x.side === u.side && x.cheBoi === u && u.hp > 0 && x.hp > 0 && (this.v.get(x) || { fx: {} }).fx.che) ? o : 0; }
  pos(u) { const g = this.geo(), [x, y] = g.pos(u.side, u.cho), v = this.v.get(u); return [x + g.uw / 2 + v.dx + this.lechChe(u), y + g.uh / 2 + v.dy, g]; }
  // ---- diễn hoạt ----
  // đầu trận: con nào được duyên, hội hay quê nhà giúp thì thẻ con đó nổi tấm báo riêng, rồi thu về dấu tròn ở góc phải thẻ. Chạy bằng đúng một nhịp nên không thể kẹt
  async baoBo() {
    if (this.tran.dot > 1) { this.dauM = 1; return; }
    const l = BTRO.ai(this.b); if (!l.length) { this.dauM = 1; return; } const T = 1600;
    this.the = { t: 0, ds: l.map((u, k) => ({ u, k })) }; sfx('duyen'); say(BTRO.loi(l));
    await tw(T, k => { if (this.the) this.the.t = k * T; }, 'lin'); this.the = null; this.dauM = 1;
  }
  async banner(a, s, d = 800, bo = 0) { let qua = 0, fn = null; const p = bo ? new Promise(r => { fn = r; }) : null; this.ban = { a, s, k: 0, bo: bo ? () => { qua = 1; if (fn) { const f = fn; fn = null; f(); } } : null }; const cho = q => p ? Promise.race([q, p]) : q; await cho(tw(200, e => { if (this.ban) this.ban.k = e; }, 'back')); if (!qua && !this.dead) await cho(wait(d)); if (!qua && !this.dead) await cho(tw(150, e => { if (this.ban) this.ban.k = 1 - e; })); this.ban = null; }
  async play(evs) {
    for (let i = 0; i < evs.length; i++) {
      if (modals.length) await this.choBang();
      const e = evs[i]; if (this.dead) return; if (TG.NGAY[e.t]) TG.kien(e); const E = u => this.v.get(u), c = LOI.kien(e, this.b);
      if (e.t === 'round' || e.t === 'turn' || e.t === 'skip' || e.t === 'card') this.htk = null;
      if (e.t === 'round') { this.dong(); this.multi = true; if (e.n > 1) await wait(180); if (c) await this.banner(c.s, c.mo, c.life); }
      else if (e.t === 'card') {
        const dc = knEff(e.c, e.dang || e.u.dang); this.cur = e; this.multi = dc.to === 'E' || dc.to === 'A'; const [x, y, g] = this.pos(e.u); this.nh = { u: e.u, k: e.c, i: e.i, e: 0 }; TG.kien(e); tw(200, k => { if (this.nh) this.nh.e = k; }, 'back');
        if (KN[e.c].ult) { shk = calm() ? 0 : 6; ring(x, y, EL[elKN(e.c, e.u.el)].l, 130, 14); this.toi = 0; tw(180, k => { this.toi = .45 * k; }); await wait(e.u.side ? 620 : 420); } else await wait(e.u.side ? 430 : 200);
        if (!dc.suc) { const v = E(e.u); await tw(130, k => { v.dy = -14 * k; }); await tw(160, k => { v.dy = -14 * (1 - k); }, 'out'); }
        const n = this.nh; wait(700).then(() => { if (this.nh === n) this.nh = null; }); if (this.toi) { const a = this.toi; wait(250).then(() => tw(200, k => { this.toi = a * (1 - k); })); }
      }
      else if (e.t === 'giat') { const [x, y] = this.pos(e.u), [X, Y] = this.pos(e.v); ring(x, y, '#ffe58a', 46, 5); for (let j = 0; j < 9; j++) burst(x + (X - x) * j / 8, y + (Y - y) * j / 8, 2, { c: ['#fff3d2', '#e8c98a'], v: 30 }); await tw(260, k => { E(e.v).dx = Math.sin(k * 3.14) * (x < X ? -26 : 26); }); }
      else if (e.t === 'hit' || e.t === 'miss') await this.hitAnim(e);
      else if (e.t === 'burn') { const [x, y] = this.pos(e.v); burst(x, y, 12, { c: e.doc ? EC.doc : EC.lua, up: 90, v: 80, g: -60 }); this.noi(c, x, y); this.hpTo(e.v, e.hp); await wait(260); }
      else if (e.t === 'heal') { const v = E(e.v); if (this.cur && e.v === this.cur.u && v.veP) { await v.veP; v.veP = null; } const [x, y] = this.pos(e.v); if (e.h > 0) { const elC = this.cur && this.cur.u && EC[elKN(this.cur.c, this.cur.u.el)] ? EC[elKN(this.cur.c, this.cur.u.el)][0] : '#5eb83e'; burst(x, y + 20, 12, { c: [elC, '#9ee07a', '#e6f9c8'], up: 120, v: 50, g: -40, k: 'dot' }); v.hT = this.t; this.noi(c, x, y); this.hpTo(e.v, e.hp); } await wait(this.multi ? 80 : 220); }
      else if (e.t === 'shield') { const v = E(e.v); if (this.cur && e.v === this.cur.u && v.veP) { await v.veP; v.veP = null; } const [x, y] = this.pos(e.v), elS = (this.cur && this.cur.u && EC[elKN(this.cur.c, this.cur.u.el)] ? EC[elKN(this.cur.c, this.cur.u.el)][0] : null) || (EC[e.v.el] ? EC[e.v.el][0] : '#4cccb5'); ring(x, y, elS, 64, 9); if (this.t - (v.hT || -9999) < 600) this.chuNho(e.v, c.s, c.c, 17); else this.noi(c, x, y - 6); const a = v.sh; tw(260, k => { v.sh = a + (e.shield - a) * k; }); await wait(this.multi ? 80 : 200); }
      else if (e.t === 'fx') { const v = E(e.v); if (this.cur && e.v === this.cur.u && !e.off && v.veP) { await v.veP; v.veP = null; } if (e.off) delete v.fx[e.id]; else { v.fx[e.id] = e.v.fx[e.id] || 1; this.nho(e.v, c); if (!this.multi) await wait(100); } if (e.hang) this.doiLuot(e.hang, e.id === 'nhanh' && !e.off ? 'keo' : e.id === 'cham' && !e.off ? 'delay' : 'turn', e.v); }
      else if (e.t === 'delay') { const [x, y] = this.pos(e.v); this.doiLuot(e.hang || this.b.hang(), 'delay', e.v); this.nho(e.v, c); burst(x, y, 10, { c: EC.gio, an: e.v.side ? -.4 : -2.7, sp: .8, v: 240, g: 0 }); await wait(300); }
      else if (e.t === 'skip') { const [x, y] = this.pos(e.u); this.noi(c, x, y); if (e.id === 'te') { burst(x, y, 14, { c: EC.dien, v: 150 }); delete E(e.u).fx.te; } await wait(600); }
      else if (e.t === 'no') { const v = E(e.u), a = v.no; tw(220, k => { v.no = a + (e.no - a) * k; }); if (e.no >= this.b.canNo(e.u) && a < this.b.canNo(e.u)) { const [x, y] = this.pos(e.u); ring(x, y, '#ffd84a', 70, 7); this.nho(e.u, LOI.duNo); } }
      else if (e.t === 'net') { const n = (this.netN.get(e.u) || 0) + 1; this.netN.set(e.u, n); const [x, y] = this.pos(e.u); this.nho(e.u, c); if (n < 3) await wait(130); ring(x, y, '#ffe58a', 40, 4); }
      else if (e.t === 'dmg') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh; burst(x, y, 10, { c: EC[e.el || 'x'], v: 150 }); this.noi(c, x + 12, y + 8); tw(140, k => { v.sh = a + (e.shield - a) * k; }); if (e.real) this.hpTo(e.v, e.hp); await wait(190); }
      else if (e.t === 'clean') { const [x, y] = this.pos(e.v), v = E(e.v); for (const k of Object.keys(v.fx)) if (FX[k] && FX[k].xau) delete v.fx[k]; if (e.hang) this.doiLuot(e.hang, 'keo', e.v); burst(x, y, 10, { c: ['#fff', '#d9f7b8'], v: 90, up: 60, g: -30 }); this.nho(e.v, c); await wait(80); }
      else if (e.t === 'pha') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh; burst(x, y, 18, { c: ['#a9d8ea', '#fff'], v: 220, k: 'card', s: 8 }); this.noi(c, x, y - 24); tw(120, k => { v.sh = a * (1 - k); }); await wait(160); }
      else if (e.t === 'keo') { const [x, y] = this.pos(e.v); this.doiLuot(e.hang || this.b.hang(), 'keo', e.v); this.nho(e.v, c); burst(x, y, 10, { c: EC.gio, v: 160, g: 0 }); await wait(320); }
      else if (e.t === 'bau') { this.bn = e.n; this.bnT = this.t; }
      else if (e.t === 'ht') await this.htAnim(e);
      else if (e.t === 'day') { const v = E(e.v), [x, y] = this.pos(e.v); v.hp = v.ghost = 0; ring(x, y, '#ffe58a', 80, 9); burst(x, y, 20, { c: ['#ffe58a', '#fff', '#9ee07a'], up: 120, v: 90, g: -30 }); tw(320, k => { v.dk = .72 * (1 - k); v.rot = (e.v.side ? .14 : -.14) * (1 - k); v.sc = .88 + .12 * k; v.dy = 8 * (1 - k); }); this.noi(c, x, y - 10); this.hpTo(e.v, e.h); await wait(420); }
      else if (e.t === 'ko') await this.koAnim(e.v);
      else if (e.t === 'gia_mau') { const [x, y] = this.pos(e.u); burst(x, y, 10, { c: ['#ff6b6b', '#b02828'], v: 110 }); if (c) this.noi(c, x, y - 6); this.hpTo(e.u, e.hp); await wait(160); }
      else if (e.t === 'dau') { const v = E(e.u), [x, y] = this.pos(e.u); v.dau[e.loai] = e.n; if (c) this.nho(e.u, c); ring(x, y, '#ffd84a', 46, 5); await wait(90); }
      else if (e.t === 'dang') { const v = E(e.u), [x, y] = this.pos(e.u); v.dang = e.dang; ring(x, y, e.dang === 2 ? '#ff9c38' : '#8fd8e8', 64, 8); if (c) this.nho(e.u, c); await tw(140, k => { v.sc = 1 + .14 * Math.sin(k * Math.PI); }); await wait(80); }
      else if (e.t === 'bay') { const v = E(e.u), [x, y] = this.pos(e.u); v.bay = e.on ? { khi: e.khi, giu: e.giu } : null; ring(x, y, e.no ? '#ffd84a' : '#c084f5', e.no ? 78 : 54, e.no ? 9 : 6); if (c) (e.no ? this.noi(c, x, y - 12) : this.nho(e.u, c)); await wait(e.no ? 240 : 100); }
      else if (e.t === 'rut') { const [x, y] = this.pos(e.u); if (c) this.nho(e.u, c); ring(x, y, '#bfe9f7', 44, 5); await wait(80); }
      else if (e.t === 'suat') { if (c) this.nho(e.u, c); }
      else if (e.t === 'nghi') { const [x, y] = this.pos(e.u); if (c) this.noi(c, x, y - 8); await wait(260); }
      else if (e.t === 'turn') { this.actU = e.u; this.doiLuot(e.hang || this.b.hang(), 'turn', e.u); this.dong(); }
    }
    this.dong();
  }
  noi(c, x, y) { float(x, y, c.s, c.c, c.z, c); }
  nho(u, c) { this.chuNho(u, c.s, c.c, c.z, c.life); }
  // chữ nhỏ (hiệu ứng, bị động) nổi dưới con số; ra dồn dập thì xếp thành hàng, không đè nhau
  chuNho(u, s, c, z = 16, life = 950) { const v = this.v.get(u), [x, y] = this.pos(u); v.cn = this.t - (v.cnT || -9999) < 520 ? (v.cn + 1) % 3 : 0; v.cnT = this.t; float(x, y + 28 + v.cn * 17, s, c, z, { life }); }
  // quà, bảo vật: hiện hoành tráng giữa sân kèm sóng nổ, hào quang & hạt màu theo loại rồi bay về mục tiêu
  async htAnim(e) {
    this.htk = e.k; this.lan = 0; const qua = !!QUA[e.k], d = BAU[e.k] || QUA[e.k], g = this.geo(), khe = W - 28 - 6 * g.uw - 32;
    const cMain = qua ? mauQua(e.k) : mauBau(e.k), cSub = (BAU_STYLE[e.k] || QUA_STYLE[e.k] || { c2: GOLD }).c2;
    const n = this.hien = { k: e.k, ten: e.ten, e: 0, x: g.cx, y: khe < 116 ? g.cy - 12 : g.cy, z: qua ? 78 : clamp(khe + 34, 86, 118), a: 1, hep: khe < 150 };
    if (e.n != null) this.bn = e.n; this.multi = !e.v;
    if (!qua) {
      this.toi = 0; tw(180, k => { this.toi = .42 * k; });
      ring(n.x, n.y, cMain, 175, 16); ring(n.x, n.y, '#fff5cc', 110, 9);
      burst(n.x, n.y, 28, { c: [cMain, cSub, '#fff8dc'], v: 260, up: 90, s: 8 });
      if (!calm()) shk = 7;
    } else {
      ring(n.x, n.y, cMain, 96, 10);
      burst(n.x, n.y, 16, { c: [cMain, cSub, '#fff8dc'], v: 180, up: 70, s: 6.5 });
    }
    await tw(210, k => { n.e = k; }, 'back'); await wait(qua ? 270 : 480); if (this.dead) return;
    if (e.v) {
      const [x, y] = this.pos(e.v), x0 = n.x, y0 = n.y;
      await tw(250, k => { n.x = x0 + (x - x0) * k; n.y = y0 + (y - y0) * k - Math.sin(k * 3.14) * 46; n.z = 78 - 36 * k; }, 'io');
      ring(x, y, cMain, 78, 9); burst(x, y, 16, { c: [cMain, cSub, '#fff'], v: 190, s: 7 });
    } else if (d) {
      const s0 = e.side != null ? e.side : 0, phe = d.to === 'E' || d.to === 'e' ? 1 - s0 : s0;
      for (const u of this.b.live(phe)) {
        const [x, y] = this.pos(u);
        ring(x, y, cMain, qua ? 64 : 88, qua ? 8 : 11);
        burst(x, y, qua ? 12 : 18, { c: [cMain, cSub, '#fff6d8'], v: 200, up: 60, s: 7 });
      }
    }
    if (this.toi) { const a = this.toi; tw(240, k => { this.toi = a * (1 - k); }); }
    tw(180, k => { n.a = 1 - k; }, 'out').then(() => { if (this.hien === n) this.hien = null; });
  }
  // chỗ của dấu tròn trên thẻ, ngay dưới biểu tượng hệ
  oDau(u) { const g = this.geo(), [x, y] = g.pos(u.side, u.cho), v = this.v.get(u), z = Math.max(20, g.uw * .19); return [x + v.dx + g.uw * 1.003 - z / 2 - g.uw * .1, y + v.dy + g.uw * .2, z, z]; }
  dong() { this.v.forEach((v, u) => { v.fx = Object.assign({}, u.fx); v.sh = u.shield; v.dang = u.dang || 1; v.dau = Object.assign({}, u.dau); v.bay = u.bay ? Object.assign({}, u.bay) : null; }); }
  hpTo(u, hp) { const v = this.v.get(u), a = v.hp, g = v.ghost; tw(200, k => { v.hp = a + (hp - a) * k; }); wait(240).then(() => tw(300, k => { v.ghost = g + (hp - g) * k; })); }
  async hitAnim(e) {
    const c = LOI.kien(e, this.b), { u, v } = e, U1 = this.v.get(u), V = this.v.get(v), [ux, uy] = this.pos(u), [x, y] = this.pos(v), elH = e.el || (u && u.el) || 'x', col = EC[elH] || EC.x, isBay = !this.cur || this.cur.u !== u, mlt = isBay ? false : this.multi, first = isBay || this.lastU !== this.cur || !mlt; if (!isBay) this.lastU = this.cur;
    if (first) { const kc = e.k || (this.cur ? knEff(this.cur.c, this.cur.dang || u.dang).k : 'c'); if (kc === 'c') { const tx1 = mlt ? (this.geo().cx - ux) * .6 : (x - ux) * .72, ty1 = mlt ? 0 : (y - uy) * .72; await tw(80, k => { U1.dx = -tx1 * .08 * k; U1.dy = -ty1 * .08 * k; }); await tw(120, k => { U1.dx = tx1 * k; U1.dy = ty1 * k; }, 'in'); U1.veP = wait(70).then(() => tw(260, k => { U1.dx = tx1 * (1 - k); U1.dy = ty1 * (1 - k); }, 'io')); }
      else { const list = mlt ? this.cur.v.filter(t => t.hp > 0 || t === v) : [v]; await tw(110, k => { U1.dx = (u.side ? 1 : -1) * 10 * k; }); tw(200, k => { U1.dx = (u.side ? 1 : -1) * 10 * (1 - k); }); this.shots = list.map(t => { const [a, b] = this.pos(t); return { x0: ux, y0: uy, x1: a, y1: b, k: 0, el: elH }; }); await tw(230, k => { if (this.shots) for (const s of this.shots) s.k = k; }, 'in'); this.shots = null; } }
    if (this.dead) return;
    if (e.t === 'miss') { this.noi(c, x, y); tw(140, k => { V.dx = (v.side ? 1 : -1) * 22 * k; }).then(() => tw(200, k => { V.dx = (v.side ? 1 : -1) * 22 * (1 - k); })); TG.kien(e); await wait(300); return; }
    if (e.mul === 0) { ring(x, y, '#c8d2d6', 44, 6); TG.kien(e); this.noi(c, x, y - 10); await wait(this.multi ? 100 : 250); return; }
    burst(x, y, e.big ? 26 : 13, { c: col, v: e.big ? 260 : 170, s: e.big ? 8 : 6, k: elH === 'co' || !e.el ? 'card' : 'dot' }); ring(x, y, col[0], e.big ? 80 : 46, e.big ? 11 : 7);
    const L = LUC[lucDon(e, this.cur.c)]; if (!calm()) shk = Math.max(shk, L.rung); chop(L.chop, EL[elH] ? EL[elH].l : null); TG.kien(e);
    V.flash = .9; tw(170, k => { V.flash = .9 * (1 - k); }, 'lin'); if (!calm()) tw(280, k => { V.shk = (1 - k) * (.35 + .35 * lucDon(e, this.cur.c)); }, 'lin');
    const s0 = V.sh; tw(140, k => { V.sh = s0 + (e.shield - s0) * k; });
    this.noi(c, x, y - 10); dungHinh(L.khung);
    if (e.real) this.hpTo(v, e.hp); await wait(this.multi ? 100 : e.big ? 320 : 230);
  }
  async koAnim(v) { const V = this.v.get(v), [x, y] = this.pos(v); await wait(130); if (this.dead) return; burst(x, y, 22, { c: ['#f8ecd2', EL[v.el].c, '#5a4a48'], v: 200, k: 'card', s: 9 }); V.fx = {}; await tw(320, k => { V.dk = .72 * k; V.rot = (v.side ? .14 : -.14) * k; V.sc = 1 - .12 * k; V.dy = 8 * k; }); say(`${v.ten} gục`); }
  // ---- thao tác của người chơi ----
  get mine() { return this.input && this.b.cur && this.b.cur.side === this.mySide; }
  can1(i) { return LOI.mot(this.b.cur.kn[i], this.b.cur.dang); }
  khac(u, k) { return LOI.khac(this.b, u, k); } // bản 3D (nap.js) hỏi qua đây
  pick(i) {
    const u = this.actU; if (!u) return; if (!this.mine) { sfx('tap', { v: .3 }); toast('Giữ tay lên kỹ năng để xem mô tả'); return; }
    const c = this.b.cur, vi = this.b.vi(c, i); if (vi) { sfx('khong'); this.sel = -1; toast(vi); return; }
    if (this.sel === i) { if (!this.can1(i)) return this.commit(i, null); this.sel = -1; return; } this.sel = i; sfx('chon'); say(LOI.doc(c.kn[i], c, i));
  }
  commit(i, v) { const r = this.input; if (!r || !this.mine || (i >= 0 && this.b.vi(this.b.cur, i))) return; this.input = null; this.sel = -1; this.soi = -1; this.used++; sfx('dongy', { v: .5 }); try { NOI.danh(this.tran, i, v); if (this.tran.pvp) this.tran.pvp.sendAct('play', i, v ? this.b.units.indexOf(v) : -1); } catch (e) { return vuong(e); } r(); }
  // ---- quà quê ----
  moTui() { if (!this.b.qua.some(Boolean)) return toast(LOI.tuiRong(this.tran)); this.tuiMo = !this.tuiMo; this.sel = -1; this.soi = -1; this.qs = -1; sfx(this.tuiMo ? 'mo' : 'dong'); }
  chonQua(i) { const b = this.b, k = b.qua[i]; if (!k) return; const vi = !this.mine ? 'Chờ tới lượt đội mình' : b.viAn(i, this.mySide); if (vi) { sfx('khong'); return toast(vi); } const d = QUA[k]; if (this.qs === i) { if (!LOI.mot(k)) return this.an(i, null); this.qs = -1; return; } this.qs = i; sfx('chon'); say(d.ten + '. ' + moHT(d)); }
  an(i, v) { const r = this.input; if (!r || !this.mine || this.b.viAn(i, this.mySide)) return; this.input = null; this.qs = -1; this.tuiMo = false; try { if (!NOI.an(this.tran, i, v)) { this.input = r; return; } if (this.tran.pvp) this.tran.pvp.sendAct('qua', i, v ? this.b.units.indexOf(v) : -1); } catch (e) { return vuong(e); } r('qua'); }
  // tự đánh có dùng quà không: bật tắt ở Hành trang
  async tuAn() { if (!NOI.tuAn(this.tran)) return; await this.play(this.b.take()); if (!this.dead) await wait(200); }
  tapUnit(u) {
    if (this.mine && this.qs >= 0) { const l = this.b.anAi(this.qs, this.mySide), k = this.b.qua[this.qs], p = LOI.phi(k, u); if (l.includes(u)) return p ? (sfx('khong'), toast(p)) : this.an(this.qs, LOI.mot(k) ? u : null); this.qs = -1; return; }
    if (this.mine && this.sel >= 0) { const c = this.b.cur, k = c.kn[this.sel], t = this.b.targets(c, k); if (this.b.vi(c, this.sel)) { this.sel = -1; return; } if (t.includes(u)) return this.commit(this.sel, this.can1(this.sel) ? u : null); const p = LOI.chan(k, u, c.dang); if (p) { sfx('khong'); return toast(p); } this.sel = -1; return; }
    if (u.hp > 0) openUnit(this, u);
  }
  toggleAuto() { this.auto = !this.auto; this.tuiMo = false; this.qs = -1; if (!this.tran.pvp) NOI.tuDanh(this.auto); if (this.auto && this.input) { const r = this.input; this.input = null; this.sel = -1; try { const m = NOI.may(this.tran); if (this.tran.pvp && m) this.tran.pvp.sendAct('play', m.i, m.v ? this.b.units.indexOf(m.v) : -1); } catch (e) { return vuong(e); } r(); } }
  // ---- vẽ ----
  draw(dt) {
    this.t += dt; const g = this.geo(), b = this.b;
    // canh chừng: không chờ ai, không có gì chạy mà trận chưa xong thì là đứng
    if (this.dead || this.input || this.pvpWait || anims.length || modals.length || trans) this.im = 0; else if ((this.im += dt) > 6000) { this.im = -1e9; vuong(new Error('dung tran')); }
    const cur = this.actU; drawScene(G, this.sc, 0, 0, W, H); G.fillStyle = grad(G, g.ty - 50, H, ['rgba(12,47,58,0)', 'rgba(12,47,58,.86)']); G.fillRect(0, g.ty - 50, W, H);
    if (this.toi > .02) { G.fillStyle = `rgba(10,14,22,${this.toi})`; G.fillRect(0, 0, W, H); }
    G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= Math.pow(.86, dt / 16); } else shk = 0;
    const mine = this.mine, sel = this.sel >= 0 && mine ? b.cur.kn[this.sel] : null, duoc = sel && !b.vi(b.cur, this.sel), qk = mine && this.qs >= 0 ? b.qua[this.qs] : null, tg = duoc ? b.targets(cur, sel) : qk ? b.anAi(this.qs, this.mySide) : null;
    const order = b.units.slice().sort((p, q) => Math.abs(this.v.get(p).dx) - Math.abs(this.v.get(q).dx) || (p === cur) - (q === cur));
    for (const u of order) {
      const v = this.v.get(u), [x0, y0] = g.pos(u.side, u.cho), isT = tg && tg.includes(u), isC = cur === u && u.hp > 0 && !b.over; let x = x0 + v.dx + this.lechChe(u), y = y0 + v.dy; if (v.shk) x += Math.sin(this.t * .09) * 8 * v.shk;
      const alive = u.hp > 0, bob = alive && !calm() ? Math.sin(this.t * .0024 + u.i * 1.7 + u.side * 2) * 1.6 : 0, lift = isC ? -4 : 0; G.save(); G.translate(x + g.uw / 2, y + g.uh / 2 + bob + lift); G.rotate(v.rot); G.scale(v.sc, v.sc); const pul = .5 + .5 * Math.sin(this.t * .008);
      thuCard(-g.uw / 2, -g.uh / 2, g.uw, g.uh, u, { hp: v.hp, ghost: v.ghost, max: u.max, sh: v.sh, fx: v.fx, no: v.no, noMax: b.canNo(u), flip: !!(u.side ? FLIP_P : FLIP)[u.id], glow: isT ? (u.side ? '#ff9a50' : '#8cf08c') : isC ? GOLD : null, ga: isT ? .45 + .55 * pul : 1, dark: isT && !alive ? .3 : v.dk || (tg && !isT && !isC && alive ? .34 : 0), flash: v.flash, dang: v.dang, dau: v.dau, bay: v.bay }); const dau = BTRO.dau(u); if (dau && this.dauM) this.veDau(g, dau, alive && v.dk < .3 ? 1 : .4); G.restore();
      zone('u' + u.side + u.i, x0, y0, g.uw, g.uh, () => this.tapUnit(u), { snd: 0 });
    }
    if (this.shots) for (const s of this.shots) { const x = s.x0 + (s.x1 - s.x0) * s.k, y = s.y0 + (s.y1 - s.y0) * s.k - Math.sin(s.k * 3.14) * 34, z = 40; ico(G, s.el || 'phep', x - z / 2, y - z / 2, z); if (Math.random() < .8) parts.push({ x, y, vx: 0, vy: 0, g: 0, t: 0, life: 260, s: 8, c: EC[s.el || 'x'][0], k: 'dot', r: 0, vr: 0 }); }
    if (this.the) this.veThe(g); if (this.nh) this.tenKN(g); G.restore();
    veChop(dt); this.drawGiua(g, mine); this.drawTop(g); this.veThanhLuot(g, this.qv); if (this.tuiMo && !b.over) { const h = clamp(H * .24, 84, 112); this.drawTui(Object.assign({}, g, { kh: h, ky: H - h - 8, ty: H - h - 33 }), mine); } else this.drawSkills(g, mine, sel);
    if (this.hien) { const n = this.hien, z = n.z * n.e, bH = BAU[n.k] ? bacBau(n.k) : QUA[n.k] ? bacQua(n.k) : 3, cH = BAU[n.k] ? mauBau(n.k) : QUA[n.k] ? mauQua(n.k) : GOLD, cH2 = (BAU_STYLE[n.k] || QUA_STYLE[n.k] || { c2: GOLD }).c2; G.save(); G.globalAlpha = clamp(n.a, 0, 1); veKhungVat(n.x - z / 2, n.y - z / 2, z, z, bH, cH, { c2: cH2, noi: 1, r: z * .24, seed: 2 }, (dy, sc) => { G.save(); G.translate(n.x, n.y + dy); G.scale(sc, sc); ico(G, n.k, -z * .41, -z * .41, z * .82); G.restore(); }); if (n.z > 60) (n.hep ? lines(n.ten, 100, 16, 'd') : [n.ten]).forEach((t, i) => tx(t, n.x, n.y + z / 2 + (n.hep ? 13 : 15) + i * 18, n.hep ? 16 : 19, '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: n.hep ? 5 : 6, max: W - 40 })); G.restore(); }
    if (sel && tg && knEff(sel, b.cur.dang).suc) for (const v of tg) this.est(v, sel, g);
    if (duoc && !this.can1(this.sel) && this.soi < 0 && !this.tuiMo && !this.nk.mo) this.veNutDung(g, this.sel, sel);
    if (this.soi >= 0 && cur && !this.tuiMo && !this.nk.mo) this.veMoGiu(g, cur, this.soi);
    if (this.ban) { G.save(); G.translate(W / 2, g.cy); this.veBang(W); G.restore(); }
    if (this.nk.mo) this.drawLog();
  }
  // băng chữ ngang giữa màn: tên trận, dưới là một dòng hình hoặc câu ngắn. Gốc toạ độ ở giữa sân, w: bề ngang của băng
  veBang(w, nen = 'rgba(18,16,24,.9)') {
    const { a, s, k } = this.ban, z = coH(s) && !/\p{L}{2}/u.test(s.replace(/\{\w+\}/g, '')) ? 24 : 15, ls = s ? bhDong(s, W - 80, z).slice(0, 3) : [], lh = z * 1.45, hh = 24 + (ls.length ? (ls.length * lh + 10) / 2 : 0); G.scale(1, clamp(k, 0, 1.1)); G.fillStyle = nen; G.fillRect(-w / 2, -hh, w, hh * 2); G.fillStyle = RED; G.fillRect(-w / 2, -hh - 4, w, 5); G.fillRect(-w / 2, hh - 1, w, 5);
    tx(a, 0, -hh + 26, 28, PAPER, { f: 'd', al: 'center', max: W - 30 }); ls.forEach((l, i) => bh(l, 0, -hh + 50 + lh * (i + .5), z, '#ffd9a0', { al: 'center', max: W - 60, goi: 0 }));
  }
  // dấu tròn vàng: con này đang được duyên giúp. Gốc toạ độ ở giữa thẻ
  veDau(g, ic, a) { const z = Math.max(20, g.uw * .19), x = g.uw * .403, y = -g.uh / 2 + g.uw * .2 + z / 2; G.save(); G.globalAlpha *= a; G.beginPath(); G.arc(x, y, z / 2 + 1.5, 0, 7); G.fillStyle = INK; G.fill(); G.beginPath(); G.arc(x, y, z / 2 - .5, 0, 7); G.fillStyle = GOLD; G.fill(); G.beginPath(); G.arc(x, y, z / 2 - 2.6, 0, 7); G.fillStyle = '#fff6dd'; G.fill(); ico(G, ic, x - z * .36, y - z * .36, z * .72); G.restore(); }
  // tấm báo đầu trận trên từng thẻ
  veThe(g) {
    const T = this.the, em = calm(); for (const o of T.ds) { const { u, k } = o;
      const vao = clamp((T.t - k * 90) / 230, 0, 1), ra = clamp((T.t - 1400) / 200, 0, 1); if (vao <= 0) continue; const [x0, y0] = g.pos(u.side, u.cho), w = g.uw + 7, M = o.w === w ? o.M : (o.w = w, o.M = BTRO.the(u, w - 9, g.uh + 6)), h = M.h, cx = x0 + g.uw / 2, cy = y0 + g.uh / 2 - 2, [dx, dy, z] = this.oDau(u), e = em ? 1 : EASE.back(vao), r = em ? 0 : EASE.in(ra);
      G.save(); G.globalAlpha = em ? vao * (1 - ra) : Math.min(1, vao * 2) * (1 - ra * ra); G.translate(cx + (dx + z / 2 - cx) * r, cy + (1 - e) * 46 + (dy + z / 2 - cy) * r); G.scale(1 - .86 * r, 1 - .86 * r); rr(-w / 2 + 2, -h / 2 + 4, w, h, 11, 'rgba(12,20,24,.45)'); rr(-w / 2, -h / 2, w, h, 11, '#fff6dd', INK, 3); let q = -h / 2 + 6;
      for (const l of M.l) { bh(l, 0, q + M.lh / 2, M.z, INK, { al: 'center', goi: 0 }); q += M.lh; }
      rr(-w / 2, -h / 2, w, h, 11, null, GOLD, 2); G.restore();
    }
  }
  // cột giữa sân: bảo vật đang nạp và túi quà
  drawGiua(g, mine) {
    const b = this.b, z = 40, x = g.cx, co = this.ht.qua.some(Boolean); if (b.bau) { const B = BAU[b.bau.k], y = g.top + 28, p = clamp(this.bn / B.du, 0, 1), moi = this.t - (this.bnT || -9999) < 300, bB = bacBau(b.bau.k), cB = mauBau(b.bau.k); if (!calm() && bB >= 3) { const tt = now * .001; G.save(); G.globalAlpha = .2 + p * .25; G.beginPath(); G.arc(x, y, z / 2 + 7 + Math.sin(tt * 3) * 2, 0, 7); G.fillStyle = bB >= 4 ? GOLD : cB; G.fill(); G.restore(); } G.beginPath(); G.arc(x, y, z / 2 + 3, 0, 7); G.fillStyle = INK; G.fill(); G.beginPath(); G.arc(x, y, z / 2, -1.571, -1.571 + 6.283 * p); G.lineWidth = 5; G.strokeStyle = moi ? '#fff' : bB >= 4 ? GOLD : cB; G.stroke(); G.beginPath(); G.arc(x, y, z / 2 - 4, 0, 7); G.fillStyle = '#f3e2b8'; G.fill(); ico(G, b.bau.k, x - 13, y - 13, 26); if (!calm() && bB >= 3) { const tt = now * .001; for (let i = 0; i < (bB >= 4 ? 3 : 2); i++) { const nh = Math.max(0, Math.sin(tt * 2.8 + i * 2.1)); if (nh > .25) { const a0 = tt * .7 + i * 2.1; sao4(x + Math.cos(a0) * (z / 2 + 5), y + Math.sin(a0) * (z / 2 + 5), 4 * nh, i % 2 ? '#fffef2' : GOLD, nh, tt); } } } tx(this.bn + '/' + B.du, x, y + z / 2 + 10, 13, '#ffe9a3', { al: 'center', out: INK, ow: 4 }); zone('bau', x - 25, y - 24, 50, 58, () => hanhSheet(this)); }
    if (co) { const n = b.qua.filter(Boolean).length, y = g.top + (g.ty - g.top > 150 ? 100 : 92), dn = isP('tui') ? 2 : 0, moi = mine && n && b.daAn !== b.luotSo; if (this.tuiMo) rr(x - 26, y - 4 + dn, 52, 50, 14, null, GOLD, 4); rr(x - 22, y + 3, 44, 42, 12, INK); rr(x - 22, y + dn, 44, 42, 12, n ? moi ? '#f3e2b8' : '#cbbd9c' : '#7d776c', INK, 3); ico(G, 'tui', x - 16, y + 4 + dn, 32); rr(x + 7, y - 7 + dn, 22, 20, 8, n ? RED : '#6d6256', INK, 2); tx(n, x + 18, y + 3.5 + dn, 13, '#fff', { al: 'center' }); zone('tui', x - 26, y - 8, 54, 58, () => this.moTui()); }
  }
  // túi quà mở ra thay cho bốn ô kỹ năng
  drawTui(g, mine) {
    const b = this.b, y = g.ky, h = g.kh, ty = g.ty, w = (W - 16 - 24) / 4, t = LOIH.nhacTui(b, this.qs, mine), wt = bhW(t, 14); rr(8, ty - 1, wt + 22, 23, 11, 'rgba(10,28,34,.82)'); bh(t, 19, ty + 10.5, 14, '#dfeeee', { max: W - 40 });
    [0, 1, 2].forEach(i => {
      const k = b.qua[i], X = 8 + i * (w + 8), on = this.qs === i, Y = y - (on ? 4 : 0); if (!k) { const c = this.ht.qua[i]; rr(X, y, w, h, 12, 'rgba(10,28,34,.55)', 'rgba(248,236,210,.35)', 2.5); if (c) { G.save(); G.globalAlpha = .35; ico(G, c, X + w / 2 - 22, y + h / 2 - 22, 44); G.restore(); hinh('tich', X + w / 2 + 6, y + h / 2 + 4, 22, 'Đã dùng'); } return; }
      const d = QUA[k], vi = !mine || b.viAn(i), z = Math.min(h - 16, w * .36, 76); if (on) { glowBox(X, Y, w, h, GOLD); rr(X - 3, Y - 3, w + 6, h + 6, 15, null, GOLD, 4); } rr(X + 2, Y + 4, w, h, 12, 'rgba(12,20,24,.4)');
      veKhungVat(X, Y, w, h, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, gon: 1, chu: 1, tat: vi, nen: vi ? '#b9b2a2' : null, r: 12, lw: 3, seed: i + 30 }, (dy) => {
        ico(G, k, X + 7, Y + (h - z) / 2 + dy, z);
        const A = X + z + 13, wa = w - z - 19, ls = bhDong(bhHT(d), wa, 18).slice(0, 2), y0 = Y + h / 2 - (ls.length * 24 + 20) / 2; tx(d.ten, A, y0 + 9, 14, RED, { max: wa - 18 }); veDauAp(X + w - 12, Y + 12, apInfo(d).phe, 4); ls.forEach((l, j) => bh(l, A, y0 + 30 + j * 24, 18, INK, { max: wa }));
      });
      zone('q' + i, X - 4, y - 6, w + 8, h + 14, () => this.chonQua(i), { snd: 0, ten: d.ten, cau: 'Áp dụng: ' + apInfo(d).ten + '. ' + moHT(d) + '.', ic: k });
    });
    btn('qd', 8 + 3 * (w + 8), y, w, h, 'Về kỹ năng', () => { this.tuiMo = false; this.qs = -1; }, { k: 'vekn', c: '#2b5560', size: 14 });
  }
  // tên kỹ năng hiện trên đầu con vừa dùng
  // băng khi tung chiêu: chỉ tên thú và tên chiêu
  tenKN(g) { const n = this.nh, d = KN[n.k], [x0, y0] = g.pos(n.u.side, n.u.cho), t = d.ten, zt = chuMin(12), w = Math.max(tw_(t, 16), tw_(n.u.ten, zt, 'b')) + 30, x = clamp(x0 + g.uw / 2 - w / 2, 6, W - w - 6), y = Math.max(g.top, y0 - 6), z = .5 + .5 * n.e; G.save(); G.translate(x + w / 2, y + 20); G.scale(z, z); rr(-w / 2, -20, w, 40, 14, d.ult ? '#8e2320' : INK, d.ult ? GOLD : EL[n.u.el].l, 3); tx(n.u.ten, 0, -9.5, zt, d.ult ? '#ffd9a0' : EL[n.u.el].l, { f: 'b', al: 'center' }); tx(t, 0, 7.5, 16, d.ult ? '#ffe9a3' : '#fff', { al: 'center' }); G.restore(); }
  // ước lượng sát thương lên từng mục tiêu
  est(v, k, g) { const o = LOI.uoc(this.b, v, k), [x0, y0] = g.pos(v.side, v.cho), w = bhW(o.s, 16) + 18, h = 28, x = clamp(x0 + g.uw / 2, w / 2 + 4, W - w / 2 - 4), y = Math.max(g.top + 2, y0 + g.uh * .2); rr(x - w / 2, y, w, h, 10, INK, o.c, 2.5); bh(o.s, x, y + h / 2, 16, o.kill ? '#ffe58a' : '#fff', { al: 'center', goi: 0 }); }
  drawTop(g) {
    const b = this.b, n = b.luotSo; G.fillStyle = 'rgba(12,30,38,.84)'; G.fillRect(0, 0, W, 40); ibtn('bq', 8, 4, 30, 'banhrang', () => settings(this));
    const coL = this.luat && this.luat.tot, w1 = coL ? 94 : 150; tx(this.st.ten, 48, 13, 14.5, '#fff', { max: w1 }); const hd = this.tran.tongDot > 1, dtx = LOI.dot(this.tran), dw = hd ? tw_(dtx, chuMin(12.5)) + 8 : 0, vw = bh(LOIH.dong(this.tran), 48, 29.5, chuMin(12.5), n >= HOT ? '#ffb36b' : '#dcebec', { f: 'b', max: w1 - dw }); if (coL) { zone('lt0', 44, 0, 98, 40, () => luatSheet(this)); veLuatHai('lt', 144, 7, this.luat, () => luatSheet(this), { z: 26 }); } else if (this.luat) zone('lt', 44, 0, w1 + 6, 40, () => luatSheet(this)); if (hd) { const dx = 48 + Math.min(vw, w1 - dw) + 8, td = 'Đợt ' + this.tran.dot + ' trên ' + this.tran.tongDot, cd = 'Đội mình thắng đủ ' + this.tran.tongDot + ' đợt mới qua ải'; tx(dtx, dx, 29.5, chuMin(12.5), GOLD, { max: dw }); zone('dot', dx - 4, 15, dw + 8, 26, () => { toast(td + ': ' + cd); }, { ten: td, cau: cd }); }
    nutTran([{ id: 'nk', k: 'nk', ten: 'Nhật ký', on: this.nk.mo, fn: () => { this.nk.mo = !this.nk.mo; this.nk.day = 1; this.sel = -1; } }, { id: 'ba', k: 'tu', ten: 'Tự đánh', on: this.auto, fn: () => this.toggleAuto() }, { id: 'bs', k: tocNay()[2], ten: tocNay()[1], on: S.opt.spd !== 1, fn: () => NOI.tocDo() }], W - 8, 4, 32, W - 206);
    if (this.tran.pvp) this.veThanhPvp();
    if (this.ban && this.ban.bo) zone('ban', 0, 0, W, H, () => this.ban && this.ban.bo && this.ban.bo(), { snd: 0 });
  }
  veThanhPvp() {
    const p = this.tran.pvp; if (!p) return;
    const sec = Math.ceil(this.pvpSec || 0);
    const txt = this.pvpWait ? `Đợi ${p.oppName} (${sec}s)` : this.mine ? `Lượt bạn (${sec}s)` : `${p.myName} vs ${p.oppName}`;
    const bg = this.pvpWait ? 'rgba(90,34,42,.92)' : this.mine ? 'rgba(26,88,68,.94)' : 'rgba(22,42,56,.88)';
    const bd = this.mine ? GOLD : this.pvpWait ? '#ff9a7a' : '#8fd4ea';
    const w = clamp(tw_(txt, 13.5) + 28, 136, Math.max(150, W - 360));
    rr(W / 2 - w / 2, 5, w, 28, 14, bg, bd, 2.2);
    tx(txt, W / 2, 19, 13.5, this.mine ? '#ffe9a3' : '#fff', { al: 'center', max: w - 16 });
  }
  // ---- thanh hành động dọc bên trái: phóng to nhân vật đang đi, có hoạt ảnh rõ khi kéo lượt / đẩy lượt ----
  _luotKey(vis) {
    const cnt = new Map();
    return vis.map(u => { const n = cnt.get(u) || 0; cnt.set(u, n + 1); return [u, n]; });
  }
  khungLuot(g, qv) {
    const live = (qv || []).filter(u => u && u.hp > 0);
    if (!live.length || (this.b && this.b.over)) return null;
    const K = this.khungKy(), x = 8, y0 = 42;
    const yBot = (this.tuiMo && !this.b.over ? H - clamp(H * .24, 84, 112) - 40 : K.y - 8);
    const availH = Math.max(120, yBot - y0);
    const z0 = clamp(Math.round(Math.min(H * .142, 58)), 48, 58);
    const z1 = clamp(Math.round(Math.min(H * .098, 40)), 34, 40);
    const pad = 5, gp0 = 8, gp = 4;
    const maxMore = Math.max(1, Math.min(7, Math.floor((availH - pad * 2 - z0 - gp0 + gp) / (z1 + gp))));
    const vis = live.slice(0, 1 + maxMore);
    const pw = z0 + 14, keys = this._luotKey(vis), items = [];
    let cy = y0 + pad;
    for (let i = 0; i < vis.length; i++) {
      const z = i === 0 ? z0 : z1;
      items.push({ u: vis[i], occ: keys[i][1], i, z, x: x + (pw - z) / 2, y: cy });
      cy += z + (i === 0 ? gp0 : gp);
    }
    const lastIt = items[items.length - 1];
    const ph = (lastIt ? lastIt.y + lastIt.z : y0 + pad) - y0 + pad;
    return { x, y: y0, w: pw, h: ph, z0, z1, gp0, gp, vis, items };
  }
  doiLuot(moi, loai = 'turn', muc = null) {
    const g = this.geo(), prevL = this.khungLuot(g, this.qv);
    const from = new Map();
    if (this.tdPos && this.tdPos.size) {
      this.tdPos.forEach((v, k) => from.set(k, Object.assign({}, v)));
    } else if (prevL) {
      for (const it of prevL.items) from.set(it.u.side + '_' + it.u.i + '_' + it.occ, { y: it.y, z: it.z, i: it.i });
    }
    const isShift = loai === 'keo' || loai === 'delay';
    const mucKey = muc ? (muc.side + '_' + muc.i + '_0') : '';
    const oldInfo = mucKey ? from.get(mucKey) : null;
    this.qv = moi || [];
    if (calm() || !from.size) { this.tdAnim = null; return; }
    this.tdAnim = {
      t0: this.t,
      dur: isShift ? 780 : 250,
      loai,
      muc,
      mucKey,
      dir: loai === 'keo' ? -1 : loai === 'delay' ? 1 : 0,
      from,
      oldY: oldInfo ? oldInfo.y : (prevL ? prevL.y + prevL.h + 6 : 200),
      oldZ: oldInfo ? oldInfo.z : (prevL ? prevL.z1 : 36),
    };
  }
  veThanhLuot(g, qv, dx = 0, tapFn = null) {
    const L = this.khungLuot(g, qv);
    if (!L) { this.tdPos = null; return; }
    let A = this.tdAnim, raw = A ? (this.t - A.t0) / A.dur : 1;
    if (A && raw >= 1) { this.tdAnim = null; A = null; raw = 1; }
    const isShift = !!(A && (A.loai === 'keo' || A.loai === 'delay'));
    const mMove = isShift ? clamp(raw / .58, 0, 1) : clamp(raw, 0, 1);
    const emOther = EASE.out(isShift ? clamp(raw / .48, 0, 1) : mMove);
    const emTarget = EASE.io(mMove);
    const posNow = new Map();

    G.save();
    if (dx) G.translate(dx, 0);
    // khung dọc bên trái
    rr(L.x + 1.5, L.y + 3, L.w, L.h, 13, 'rgba(6,14,20,.42)');
    rr(L.x, L.y, L.w, L.h, 13, 'rgba(8,22,30,.64)', 'rgba(240,180,46,.46)', 1.8);
    // nền vàng nổi bật cho ô lượt hiện tại ở đầu cột
    rr(L.x + 2.5, L.y + 2.5, L.w - 5, L.z0 + 7, 10.5, 'rgba(247,197,46,.18)');
    // dấu phân cách nhỏ chỉ hướng từ trên xuống dưới giữa con đang đi và hàng chờ kế tiếp
    if (L.items.length > 1) {
      const sy = L.items[0].y + L.items[0].z + L.gp0 / 2;
      G.fillStyle = 'rgba(247,197,46,.55)';
      G.fillRect(L.x + 10, sy - .8, L.w - 20, 1.6);
      G.beginPath(); G.moveTo(L.x + L.w / 2 - 4, sy - 1.5); G.lineTo(L.x + L.w / 2 + 4, sy - 1.5); G.lineTo(L.x + L.w / 2, sy + 3); G.closePath();
      G.fillStyle = GOLD; G.fill();
    }

    // tính vị trí hiện tại của từng ô
    const drawn = [];
    let targetDraw = null;
    for (const it of L.items) {
      const key = it.u.side + '_' + it.u.i + '_' + it.occ;
      const prev = A ? A.from.get(key) : null;
      const isT = !!(isShift && key === A.mucKey);
      let y = it.y, z = it.z, ox = 0, sc = 1, al = 1;
      if (A) {
        if (isT) {
          const y0 = prev ? prev.y : (A.dir < 0 ? L.y + L.h + 8 : L.y + 6);
          const z0 = prev ? prev.z : L.z1;
          y = y0 + (it.y - y0) * emTarget;
          z = z0 + (it.z - z0) * emTarget;
          ox = Math.sin(mMove * Math.PI) * (A.dir < 0 ? 18 : 15);
          const pop = mMove >= 1 ? Math.sin(clamp((raw - .58) / .24, 0, 1) * Math.PI) * .14 : Math.sin(mMove * Math.PI) * .22;
          sc = 1 + pop;
        } else if (prev && !(A.loai === 'turn' && prev.i === 0 && it.i > 0)) {
          y = prev.y + (it.y - prev.y) * emOther;
          z = prev.z + (it.z - prev.z) * emOther;
          if (it.i === 0 && A.loai === 'turn') sc = 1 + Math.sin(mMove * Math.PI) * .1;
        } else {
          const y0 = L.y + L.h + 6;
          y = y0 + (it.y - y0) * emOther;
          al = emOther;
        }
      }
      posNow.set(key, { y, z, i: it.i });
      const entry = { it, key, y, z, ox, sc, al, isT };
      if (isT) targetDraw = entry; else drawn.push(entry);
    }
    // trường hợp con bị đẩy lượt rơi ra khỏi phần hiển thị phía dưới: vẫn diễn hoạt ảnh trượt xuống đáy
    if (isShift && A.loai === 'delay' && !targetDraw && A.muc && A.muc.hp > 0) {
      const y0 = A.oldY, y1 = L.y + L.h + 4, z = A.oldZ;
      const y = y0 + (y1 - y0) * emTarget;
      const ox = Math.sin(mMove * Math.PI) * 14;
      const al = clamp(1 - (raw - .64) / .36, 0, 1);
      targetDraw = { it: { u: A.muc, i: 9, z: L.z1 }, key: A.mucKey, y, z, ox, sc: 1 + Math.sin(mMove * Math.PI) * .16, al, isT: true, off: true };
    }
    this.tdPos = posNow;

    // vệt sáng + mũi tên hướng chạy dọc thanh khi kéo lượt / đẩy lượt
    if (isShift && targetDraw) {
      const pull = A.loai === 'keo';
      const col = pull ? '#45f0c5' : '#ff6b42', col2 = pull ? '#e6fff7' : '#ffe3bd';
      const fade = clamp(1 - (raw - .68) / .32, 0, 1);
      const cx = L.x + L.w / 2;
      const sy = A.oldY + A.oldZ / 2, ey = targetDraw.y + targetDraw.z / 2;
      const yMin = Math.min(sy, ey), yMax = Math.max(sy, ey);
      G.save();
      G.globalAlpha = .85 * fade;
      // vệt sáng dọc giữa 2 vị trí
      if (yMax - yMin > 6) {
        const gr = G.createLinearGradient(0, sy, 0, ey);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(.5, col);
        gr.addColorStop(1, col2);
        G.strokeStyle = gr; G.lineWidth = 6; G.lineCap = 'round';
        G.beginPath(); G.moveTo(cx, sy); G.lineTo(cx, ey); G.stroke();
      }
      // 3 mũi tên nối tiếp chạy theo hướng kéo lên / đẩy xuống
      for (let k = 0; k < 3; k++) {
        const p = (raw * 2.6 + k / 3) % 1;
        const ay = sy + (ey - sy) * p;
        const aA = Math.sin(p * Math.PI) * fade;
        if (aA <= .05) continue;
        G.save();
        G.globalAlpha = aA;
        G.translate(cx, ay);
        if (!pull) G.scale(1, -1);
        G.beginPath(); G.moveTo(-7, 3.5); G.lineTo(0, -4.5); G.lineTo(7, 3.5);
        G.lineWidth = 3.2; G.lineCap = 'round'; G.lineJoin = 'round';
        G.strokeStyle = INK; G.stroke();
        G.lineWidth = 2; G.strokeStyle = col2; G.stroke();
        G.restore();
      }
      G.restore();
    }

    const drawOne = d => {
      const { it, y, z, ox, sc, al, isT } = d, u = it.u, act = it.i === 0;
      const cx = L.x + L.w / 2 + ox, cy = y + z / 2;
      G.save();
      G.globalAlpha *= al;
      G.translate(cx, cy);
      if (sc !== 1) G.scale(sc, sc);
      const px = -z / 2, py = -z / 2;
      if (isT) {
        const pull = A.loai === 'keo', col = pull ? '#45f0c5' : '#ff6b42';
        const fade = clamp(1 - (raw - .72) / .28, 0, 1);
        glowBox(px - 3, py - 3, z + 6, z + 6, col, .95 * fade);
        // vòng nổ nhẹ khi đáp xuống vị trí mới
        if (raw > .5) {
          const rk = clamp((raw - .5) / .45, 0, 1);
          G.save(); G.globalAlpha = (1 - rk) * .9;
          G.beginPath(); G.arc(0, 0, z * .52 + rk * 18, 0, 7);
          G.lineWidth = 3.5 * (1 - rk * .6); G.strokeStyle = col; G.stroke();
          G.restore();
        }
      }
      if (act) {
        // khung vàng nổi bật + mũi tên chỉ nhân vật đang hành động
        rr(px - 3.5, py - 3.5, z + 7, z + 7, 12, GOLD, INK, 2);
        G.beginPath(); G.moveTo(px - 7, -5.5); G.lineTo(px - 1.5, 0); G.lineTo(px - 7, 5.5); G.closePath();
        G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke();
      }
      rr(px, py, z, z, act ? 9.5 : 8, EL[u.el].l, u.side ? '#d8573f' : '#3f8fd0', act ? 3.4 : 2.8);
      G.save(); G.beginPath(); G.roundRect(px + 1.5, py + 1.5, z - 3, z - 3, act ? 7 : 6); G.clip();
      drawArt(G, u.id, u.evo, px + 1, py + 1, z - 2, { anim: 0, noFx: 1 });
      G.restore();
      if (isT) {
        // huy hiệu mũi tên lên / xuống ở góc phải trên của icon vừa dịch chuyển
        const pull = A.loai === 'keo', col = pull ? '#189e78' : '#c93c24', bd = pull ? '#8cfce0' : '#ffd1b3';
        const fade = clamp(1 - (raw - .72) / .28, 0, 1);
        G.save(); G.globalAlpha = fade;
        G.beginPath(); G.arc(z / 2 - 1, -z / 2 + 1, 9, 0, 7);
        G.fillStyle = col; G.fill(); G.lineWidth = 2; G.strokeStyle = bd; G.stroke();
        G.translate(z / 2 - 1, -z / 2 + 1);
        if (!pull) G.scale(1, -1);
        G.beginPath(); G.moveTo(0, -4.5); G.lineTo(4.5, 2.5); G.lineTo(-4.5, 2.5); G.closePath();
        G.fillStyle = '#fff'; G.fill();
        G.restore();
      }
      G.restore();
    };

    for (const d of drawn) drawOne(d);
    if (targetDraw) {
      drawOne(targetDraw);
      // nhãn chữ rõ ràng ngay cạnh icon đang kéo lượt / đẩy lượt
      const pull = A.loai === 'keo';
      const label = pull ? '▲ Kéo lượt' : '▼ Đẩy lượt';
      const bg = pull ? 'rgba(12,68,58,.94)' : 'rgba(92,28,18,.94)';
      const bd = pull ? '#45f0c5' : '#ff784f';
      const fg = pull ? '#d6fff4' : '#ffe4cc';
      const popIn = EASE.back(clamp(raw / .18, 0, 1));
      const fadeOut = clamp(1 - (raw - .72) / .28, 0, 1);
      const lx = L.x + L.w + 8 + targetDraw.ox * .5;
      const ly = clamp(targetDraw.y + targetDraw.z / 2, L.y + 14, L.y + L.h - 14);
      const lw = tw_(label, 13, 'x') + 16, lh = 24;
      G.save();
      G.globalAlpha = fadeOut;
      G.translate(lx, ly);
      G.scale(popIn, popIn);
      rr(0, -lh / 2, lw, lh, 10, bg, bd, 2.2);
      tx(label, lw / 2, .5, 13, fg, { al: 'center', out: INK, ow: 3 });
      G.restore();
    }

    zone('td', L.x - 4, L.y - 4, L.w + 8, L.h + 8, tapFn || (() => toast('Thanh hành động (từ trên xuống dưới). ' + TOC_CAU)), { ten: 'Thanh hành động', cau: TOC_CAU, ic: 'toc' });
    G.restore();
  }
  veConDi(K, u, own, chiVe = 0) {
    const aw = K.aw, h = K.z, ax = 10, ay = K.y;
    rr(ax + 2, ay + 4, aw, h, 12, 'rgba(10,20,26,.45)');
    rr(ax, ay, aw, h, 12, own ? '#2b5560' : '#6b2f2a', INK, 2.8);
    G.save(); G.beginPath(); G.roundRect(ax + 2, ay + 2, aw - 4, h - 4, 10); G.clip();
    G.fillStyle = EL[u.el].l; G.fillRect(ax, ay, aw, h - 18);
    const za = Math.min(aw * .86, (h - 15) * 1.1); drawArt(G, u.id, u.evo, ax + (aw - za) / 2, ay + (h - 18 - za) / 2 + 1, za);
    G.fillStyle = own ? '#2b5560' : '#6b2f2a'; G.fillRect(ax, ay + h - 18, aw, 19); G.restore();
    rr(ax, ay, aw, h, 12, null, own ? GOLD : '#ff9a6b', 2.8);
    tx(u.ten, ax + aw / 2, ay + h - 10, chuMin(12), '#fff', { al: 'center', max: aw - 6 });
    if (!chiVe) zone('au', ax - 4, ay - 4, aw + 8, h + 10, () => openUnit(this, u), { snd: 0 });
  }
  keoSoi(g, u, mx, my) {
    const K = this.khungKy(), kw = K.w || K.z; if (my < K.y - 26 || my > H + 12) return;
    for (let i = 0; i < 4; i++) {
      const ix = K.ix(i);
      if (mx >= ix - K.gp / 2 && mx <= ix + kw + K.gp / 2) {
        if (this.soi !== i) { this.soi = i; sfx('tap', { v: .25 }); say(LOI.doc(u.kn[i], u, i)); }
        return;
      }
    }
  }
  veNutDung(g, i, k) {
    const K = this.khungKy(), kw = K.w || K.z, d = knEff(k, this.b.cur.dang), bw = clamp(kw + 20, 94, 118), bh = 42, ix = K.ix(i), x = clamp(ix + kw / 2 - bw / 2, 8, W - bw - 8), y = K.y - bh - 12;
    btn('dung', x, y, bw, bh, 'Dùng', () => this.commit(i, null), { k: 'dung', chu: 1, size: 15, c: d.suc ? RED : '#3d8b57' });
  }
  // khung mô tả chi tiết chỉ hiện khi nhấn giữ icon kỹ năng, nằm ngay trên icon đó, kèm loại kỹ năng chính
  veMoGiu(g, u, i) {
    const k = u && u.kn && u.kn[i]; if (!k || !KN[k]) return;
    const d = knEff(k, u.dang), K = this.khungKy(), kw = K.w || K.z, ix = K.ix(i), icx = ix + kw / 2;
    const loai = loaiKN(k, u.dang), L0 = nhanKN(k, u.el, KN_MO[i] > u.lv ? i : 0, u.nt, u.dang).map(t => t.replace(/^Dùng được \+/, '+'));
    const s = vanKN(k, u), co = fxCo(k), vi = this.b.vi(u, i);
    const w = clamp(W * .42, 286, 396), iw = w - 24, z = chuMin(13), lh = z * 1.38, zL = chuMin(12), hL = zL + 8;
    let lx = 0, ly = 0;
    const lPills = loai.map(([t, bg, fg]) => { const pw = tw_(t, zL, 'x') + 14; if (lx && lx + pw > iw) { lx = 0; ly += hL + 4; } const o = { t, bg, fg, x: lx, y: ly, w: pw }; lx += pw + 5; return o; });
    const mPills = [];
    for (const t of L0) { const r = nhanBH(t); if (!r) continue; const pw = bhW(r[0], zL) + 12; if (lx && lx + pw > iw) { lx = 0; ly += hL + 4; } mPills.push({ s: r[0], bg: r[1], x: lx, y: ly, w: pw }); lx += pw + 5; }
    const tagH = (lPills.length || mPills.length) ? ly + hL + 6 : 0, headH = 34, viH = vi ? 24 : 0;
    const vanH = doanKN(0, 0, iw, s, z, { co, lh, ve: 0 }), hMax = Math.max(112, K.y - g.top - 14);
    const h = Math.min(hMax, 10 + headH + tagH + 6 + vanH + viH + 10);
    const x = clamp(icx - w / 2, 8, W - w - 8), y = Math.max(g.top + 2, K.y - h - 12), mx = clamp(icx, x + 18, x + w - 18);
    G.save();
    rr(x + 2, y + 5, w, h, 14, 'rgba(8,16,22,.48)');
    G.beginPath(); G.moveTo(mx - 10, y + h - 2); G.lineTo(mx, y + h + 9); G.lineTo(mx + 10, y + h - 2); G.closePath();
    G.lineJoin = 'round'; G.lineWidth = 4; G.strokeStyle = d.ult ? GOLD : INK; G.stroke();
    rr(x, y, w, h, 14, PAPER, d.ult ? GOLD : INK, d.ult ? 3.5 : 3);
    G.fillStyle = PAPER; G.beginPath(); G.moveTo(mx - 9, y + h - 3); G.lineTo(mx, y + h + 7); G.lineTo(mx + 9, y + h - 3); G.closePath(); G.fill();
    let q = y + 9;
    oKN(x + 11, q, 28, k, u.el, { ultFx: 0 });
    const uw = d.ult ? tw_('Chiêu cuối', zL, 'x') + 14 : 0;
    tx(d.ten, x + 46, q + 14, 16.5, RED, { f: 'd', max: iw - 38 - (uw ? uw + 6 : 0) });
    if (d.ult) { rr(x + w - 12 - uw, q + 4, uw, hL, hL / 2, GOLD, INK, 1.8); tx('Chiêu cuối', x + w - 12 - uw / 2, q + 4 + hL / 2, zL, INK, { al: 'center' }); }
    q += headH;
    for (const p of lPills) { rr(x + 12 + p.x, q + p.y, p.w, hL, hL / 2, p.bg, INK, 1.6); tx(p.t, x + 12 + p.x + p.w / 2, q + p.y + hL / 2, zL, p.fg, { al: 'center' }); }
    for (const p of mPills) { rr(x + 12 + p.x, q + p.y, p.w, hL, hL / 2, p.bg, INK, 1.4); bh(p.s, x + 12 + p.x + 6, q + p.y + hL / 2, zL, '#3a262b', { goi: 0 }); }
    q += tagH;
    G.fillStyle = 'rgba(42,24,32,.14)'; G.fillRect(x + 12, q, iw, 1.5); q += 6;
    const conH = y + h - 8 - viH - q;
    G.save(); G.beginPath(); G.rect(x + 8, q - 2, w - 16, Math.max(16, conH + 4)); G.clip();
    const lhn = vanH > conH ? Math.max(z * 1.24, conH / Math.max(1, xepDoan(s, iw, z, co).length)) : lh;
    doanKN(x + 12, q, iw, s, z, { co, lh: lhn });
    G.restore();
    if (vi) { const vy = y + h - viH - 6; rr(x + 12, vy, iw, viH, 8, '#f3d3c4', '#b0331f', 1.4); tx(vi, x + 12 + iw / 2, vy + viH / 2, zL, '#8e2320', { al: 'center', max: iw - 14 }); }
    G.restore();
  }
  drawSkills(g, mine, sel) {
    const b = this.b, u = this.actU, K = this.khungKy(), tx0 = u && !b.over ? 10 + K.aw + 10 : 10, maxTin = Math.max(80, K.x0 - 18 - tx0);
    veTin(LOIH.nhac(b, { mine, i: this.sel, tin: this.tinH, moi: this.used < 1 && !S.tut.kn, auto: this.auto }), this, H - 34, 0, tx0, maxTin);
    if (!u || b.over) return; const own = u.side === this.mySide;
    this.veConDi(K, u, own);
    rr(K.x0 - 8, K.y - 6, K.dockW + 16, K.z + 12, 16, 'rgba(10,26,34,.58)', 'rgba(248,236,210,.24)', 1.5);
    zone('kbar', K.x0 - 12, K.y - 10, K.dockW + 24, K.z + 24, null, { snd: 0 });
    if (!own) G.globalAlpha = .84;
    u.kn.forEach((k, i) => {
      const kw = K.w || K.z, ix = K.ix(i), on = mine && this.sel === i, soi = this.soi === i, vi = b.vi(u, i), kh = KN_MO[i] > u.lv;
      theIcon(ix, K.y - (on || soi ? 5 : 0), K.z, k, u.el, i, { w: kw, gp: K.gp, sel: on, soi, cho: vi, so: !kh && i < 3 ? u.cd[i] : 0, khoa: kh ? KN_MO[i] : 0, no: this.v.get(u).no, noMax: i === 3 ? b.canNo(u) : 0, mui: own && !kh ? LOI.khac(b, u, k) : 0, nghen: u.fx.nghen && (i === 1 || i === 2) && !kh && !u.cd[i], dang: u.dang, suat: !kh && u.suat ? u.suat[i] : null, dau: (() => { const dj = knEff(k, u.dang); return dj && (dj.tich || dj.xa) ? (u.dau[(dj.tich || dj.xa)[0]] || 0) : null; })(), dk: own && !vi && b.duDK(u, i) });
      zone('k' + i, ix - K.gp / 2, K.y - 6, kw + K.gp, K.z + 16, () => this.pick(i), {
        snd: 0, giuMs: 240,
        giu: () => { this.soi = i; sfx('tap', { v: .35 }); say(LOI.doc(u.kn[i], u, i)); },
        giuKeo: (mx, my) => this.keoSoi(g, u, mx, my),
        tha: () => { this.soi = -1; },
      });
    });
    G.globalAlpha = 1;
    if (mine && !b.coO(u) && !this.nk.mo) this.nutNghi(K);
  }
  // không ô nào dùng được thì Nghỉ, cả bản 2D lẫn 3D
  nutNghi(K) { const w = clamp(K.dockW * .5, 150, 200), h = 42; const ben = K.x0 - w - 12 > 104; btn('nghi', ben ? K.x0 - w - 12 : K.x0 + (K.dockW - w) / 2, ben ? K.y - 4 : K.y - h - 12, w, h, 'Nghỉ (+' + NO_DUNG + ' nộ)', () => this.commit(-1, null), { c: '#2b6a78', size: 14 }); }
  drawLog() { veNhatKy(this.nk, this.b); }
}
// ---- con nào được duyên giúp riêng ---- gom vào một tên cho khỏi trùng với màn khác
const BTRO = {
  ai: b => b.units.filter(u => BTRO.dau(u)), // các con đang được giúp
  loi: l => l.map(u => u.ten + ' được ' + lc(moCua(u.bo))).join('. '), // câu đọc cho người khiếm thị
  // biểu tượng của dấu tròn: duyên
  dau: u => u.side || !u.bo || !u.bo.ds.length ? null : 'duyen',
  // tấm báo trên thẻ lúc vào trận: mỗi duyên một dòng. Chật thì gộp phần cuối
  the(u, w, cao) {
    let l = u.bo.ds.map(d => `{duyen}${bhHK[d.n](so(d.v))}`);
    const z = clamp(15 * (w - 4) / Math.max(...l.map(t => bhW(t, 15))), 11, 16.5), lh = z * 1.62, n = Math.max(1, Math.floor((cao - 12) / lh)); if (l.length > n) l = [...l.slice(0, n - 1), '+' + (l.length - n + 1)]; return { l, z, lh, h: l.length * lh + 12 };
  },
  // từng duyên của một con
  nguon(b, u) {
    return u.bo.ds.map(d => { const Q = DUYEN[d.k], k = Q.c.find(c => c !== u.id), x = b.units.find(x => !x.side && x.id === k); return { ic: 'duyen', ten: d.ten, b: d.b, n: Q.h.length, s: bhHK[d.n](so(d.v)), kia: [k, x ? x.evo : S.own[k] ? S.own[k].evo : 0, x ? 1 : 0], cau: 'Với ' + d.ai + (x ? ' (đang cùng trận)' : ' (đang ở nhà)') + ': ' + lc(d.mo) + '.' }; });
  },
  // thanh cuộn thấy được trên nền giấy sáng
  thanh(sc) { if (!(sc.max > 0)) return; const k = sc.vh * sc.vh / (sc.vh + sc.max); rr(sc.x0 + sc.vw + 1, sc.y0 + (sc.vh - k) * sc.y / sc.max, 4, k, 2, 'rgba(90,60,40,.5)'); },
  // vẽ các nguồn, mỗi nguồn một hàng. Trả về chiều cao
  ve(l, x, y, w) { let q = y; for (const o of l) { G.save(); if (o.mo) G.globalAlpha = .5; rr(x, q, w, 40, 10, '#fff6dd', '#cdb27c', 1.8); ico(G, o.ic, x + 6, q + 7, 26); const r = bhW(o.s, 15); bh(o.s, x + w - 10, q + 20, 15, '#2d6b4f', { al: 'right', goi: 0 }); const m = w - r - 60 - (o.kia ? 30 : 0); tx(o.ten, x + 38, q + 13, 13.5, RED, { max: m }); chamBac(x + 38, q + 29, o.b, o.n, 9); if (o.kia) mat(o.kia[0], o.kia[1], x + w - r - 42, q + 7, 26, { lw: 2, v: o.kia[2] ? '#2f8f57' : INK }); G.restore(); goi(x, q, w, 40, o.ten, o.cau, o.ic); q += 45; } return q - y; },
};
// ô kỹ năng trong trận: thẻ kỹ năng (theKN) thêm dấu Niêm Phong và mũi tên khắc hệ ở góc. o như theKN, thêm mui: 1 khắc, -1 bị kháng; nghen
function theTran(x, y, w, h, k, el, i, o) { theKN(x, y, w, h, k, el, i, o); if (o.nghen) { rr(x + w - 32, y + 4, 28, 28, 8, '#7e2b33', '#fff', 2); ico(G, 'nghen', x + w - 30, y + 6, 24); goi(x + w - 36, y, 36, 36, 'Niêm Phong', FX.nghen.mo, 'nghen'); } else if (o.mui) { muiKhac(x + w - 10, y + 4, o.mui); goi(x + w - 28, y - 10, 34, 30, o.mui > 0 ? 'Có con bị khắc' : o.mui === -2 ? 'Địch vô hiệu hệ này' : 'Đang bị kháng', o.mui > 0 ? 'Khắc hệ: sát thương ×1,25 (khắc cả 2 hệ ×2)' : o.mui === -2 ? 'Vô hiệu: gây 0 sát thương và không gây hiệu ứng xấu' : 'Bị kháng: sát thương ×0,8 (bị cả 2 hệ kháng ×0,5)', o.mui > 0 ? 'i_len' : o.mui === -2 ? 'i_vohieu' : 'i_xuong'); } }
// mũi tên ở góc ô kỹ năng: lên xanh là khắc hệ, xuống xám là bị kháng, đỏ gạch chéo là vô hiệu (×0)
function muiKhac(x, y, m) {
  G.save(); G.translate(x, y);
  if (m === -2) {
    G.beginPath(); G.arc(0, 0, 10.5, 0, 7); G.fillStyle = '#5a2632'; G.fill(); G.lineWidth = 3.5; G.strokeStyle = INK; G.stroke();
    G.beginPath(); G.arc(0, 0, 7.2, 0, 7); G.lineWidth = 2.4; G.strokeStyle = '#ff8a7a'; G.stroke();
    G.beginPath(); G.moveTo(-5, 5); G.lineTo(5, -5); G.lineCap = 'round'; G.lineWidth = 2.8; G.strokeStyle = '#fff5f2'; G.stroke();
    G.restore(); return;
  }
  if (m < 0) G.scale(1, -1); G.beginPath(); G.moveTo(0, -10); G.lineTo(9, 0); G.lineTo(4, 0); G.lineTo(4, 9); G.lineTo(-4, 9); G.lineTo(-4, 0); G.lineTo(-9, 0); G.closePath(); G.lineJoin = 'round'; G.lineWidth = 5; G.strokeStyle = INK; G.stroke(); G.fillStyle = m > 0 ? '#7fd05a' : '#b9c2c6'; G.fill(); G.restore();
}
function veDauAp(x, y, phe, r = 4.5) {
  G.save();
  if (phe === 'ca2') {
    rr(x - r * 1.9, y - r - 2, r * 3.8, r * 2 + 4, r + 2, '#fff6dd', INK, 1.8);
    for (const [dx, c] of [[-r * .78, '#3f8fd0'], [r * .78, '#d8573f']]) { G.beginPath(); G.arc(x + dx, y, r * .88, 0, 7); G.fillStyle = c; G.fill(); }
  } else {
    const c = phe === 'minh' ? '#3f8fd0' : phe === 'dich' ? '#d8573f' : '#c98412';
    G.beginPath(); G.arc(x, y, r + 1.8, 0, 7); G.fillStyle = INK; G.fill();
    G.beginPath(); G.arc(x, y, r, 0, 7); G.fillStyle = c; G.fill();
  }
  G.restore();
}
function veNhanAp(x, y, w, o, dich = 0, big = 0, ve = 1) {
  const ai = apInfo(o, dich), z = chuMin(big ? 14 : 12), txt = 'Áp dụng: ' + ai.ten, padL = ai.phe === 'ca2' ? 28 : 22;
  const ls = lines(txt, Math.max(80, w - padL - 10), z, 'x'), lh = Math.round(z * 1.32), h = Math.max(big ? 28 : 22, ls.length * lh + 8);
  if (!ve) return h;
  const pw = ls.length === 1 && !big ? Math.min(w, tw_(ls[0], z, 'x') + padL + 12) : w;
  rr(x, y, pw, h, 9, ai.bg, ai.c, big ? 2.2 : 1.6);
  veDauAp(x + (ai.phe === 'ca2' ? 14 : 11), y + h / 2, ai.phe, big ? 4.5 : 3.8);
  ls.forEach((l, i) => tx(l, x + padL, y + h / 2 + (i - (ls.length - 1) / 2) * lh, z, ai.c, { max: pw - padL - 8 }));
  return h;
}
function veHopNet(sc, x, y, w, hMax, id, evo, dich) {
  const nt = netOf(id, evo), nk = netK(id, evo), s = netMo(id, evo, dich), cn = fxCo(nk), z = chuMin(13);
  const hAp = veNhanAp(0, 0, w - 8, nt, dich, 0, 0), hVan = doanKN(0, 0, w - 8, s, z, { co: cn, ve: 0 }), full = hAp + 5 + hVan + 4, vh = clamp(full, 44, Math.max(44, hMax));
  scrollBox(sc, x, y, w, vh, full, () => { const h1 = veNhanAp(x + 2, y + 1, w - 8, nt, dich, 0); doanKN(x + 2, y + h1 + 5, w - 8, s, z, { co: cn, col: '#4b3a3c' }); });
  BTRO.thanh(sc); return vh;
}
function moNetDich(id, evo, dich) {
  const nt = netOf(id, evo), nk = netK(id, evo), s = netMo(id, evo, dich), cn = fxCo(nk), z = chuMin(14);
  const cao = w => 66 + veNhanAp(0, 0, w - 40, nt, dich, 1, 0) + 10 + doanKN(0, 0, w - 40, s, z, { co: cn, ve: 0 });
  openModal(sheet(440, cao, nt.ten, (x, y, w) => { let q = y + 50; q += veNhanAp(x + 20, q, w - 40, nt, dich, 1) + 10; doanKN(x + 20, q, w - 40, s, z, { co: cn, col: INK }); }));
}
function veLuatHai(id, x, y, l, fn, o = {}) {
  const z = o.z || 26, gp = 4, icT = hinhBT(l.icT || luatH(l)), icX = hinhBT(l.icX || luatH(l)), pad = Math.round(z * .14);
  rr(x, y, z, z, 8, '#dcefd4', '#2f8f4e', 2.4); ico(G, icT, x + pad, y + pad, z - pad * 2);
  rr(x + z + gp, y, z, z, 8, '#f8d8d2', '#c8362c', 2.4); ico(G, icX, x + z + gp + pad, y + pad, z - pad * 2);
  let tw = z * 2 + gp;
  if (o.ten) { const tx0 = x + tw + 8, zt = chuMin(13.5), max = Math.max(40, (o.max || 200) - tw - 10); tx(l.ten, tx0, y + z / 2, zt, o.col || INK, { max }); tw = Math.min(o.max || 200, tw + 10 + tw_(l.ten, zt)); }
  zone(id, x - 3, y - 4, tw + 6, z + 8, fn, { ten: l.ten, cau: 'Chạm để xem mặt tốt và mặt xấu của luật ' + l.ten, ic: icT });
  return tw;
}
function luatSheet(f) { const l = f.luat, t = f.tr && f.tr.tran < LV_CAP && f.at && f.at.dem != null ? `{cap}≤${f.tr.tran}  {bua}≤+${DEM[f.at.dem].dlv}` : '';
  if (l.tot && l.xau) {
    const icT = hinhBT(l.icT || luatH(l)), icX = hinhBT(l.icX || luatH(l)), zc = chuMin(14), zh = chuMin(13);
    const hb = (s, w) => Math.max(58, 26 + lines(s + '.', w - 100, zc).length * (zc * 1.38) + 10);
    return openModal(sheet(460, w => 52 + veNhanAp(0, 0, w - 32, l, 0, 1, 0) + 10 + hb(l.tot, w) + 10 + hb(l.xau, w) + (t ? 34 : 14), l.ten, (x, y, w) => {
      let q = y + 48; q += veNhanAp(x + 16, q, w - 32, l, 0, 1) + 10;
      const box = (ic, nhan, cau, bg, bd, fg) => {
        const h = hb(cau, w), X = x + 16, W1 = w - 32, iz = 38;
        rr(X, q, W1, h, 12, bg, bd, 2.2);
        rr(X + 10, q + (h - iz) / 2, iz, iz, 10, '#fffdf5', bd, 2.4);
        ico(G, ic, X + 15, q + (h - iz) / 2 + 5, iz - 10);
        tx(nhan, X + 58, q + 15, zh, fg);
        para(cau + '.', X + 58, q + 26, W1 - 68, zc, INK, { lh: zc * 1.38 });
        q += h + 10;
      };
      box(icT, 'Mặt tốt', l.tot, '#e6f3dc', '#2f8f4e', '#246b3b');
      box(icX, 'Mặt xấu', l.xau, '#fae4de', '#c8362c', '#9e2820');
      if (t) bh(t.replace(/≤/g, ' tới '), x + 18, q + 8, 15, '#7a4a08', { cau: 'Đội tối đa cấp ' + f.tr.tran + ', đồ tính tới +' + DEM[f.at.dem].dlv });
    }));
  } openModal(sheet(440, t ? 178 : 150, l.ten, (x, y, w) => { ico(G, luatH(l), x + 20, y + 56, 54); const h = para(l.mo + '.', x + 90, y + 58, w - 110, 15); if (t) bh(t.replace(/≤/g, ' tới '), x + 88, y + 58 + h + 20, 15.5, '#7a4a08', { cau: 'Đội tối đa cấp ' + f.tr.tran + ', đồ tính tới +' + DEM[f.at.dem].dlv }); })); }
// tờ thông tin một con trong trận. the: 0 bốn kỹ năng, 1 được giúp riêng
function openUnit(f, u, the = 0) {
  const sp = SPECIES[u.id], nt = netOf(u.id, u.evo), b = f.b, sc = { y: 0 }, s2 = { y: 0 }, cua = !u.side, s3 = { y: 0 }; openModal(sheet(Math.min(840, W - 24), Math.min(H - 16, 396), '', (x, y, w, h) => {
    nutHoSo(x + w - 52, y + 10, () => hoSo(u.id, u.evo)); const w1 = Math.min(270, w * .37), X2 = x + w1 + 20, W2 = w - w1 - 36; let q = y + 12;
    // mặt, tên, cấp, hệ, vai trò
    mat(u.id, u.evo, x + 14, q, 50, { lw: 3, v: u.side ? '#d8573f' : '#3f8fd0' }); tx(u.ten, x + 74, q + 13, 19, RED, { f: 'd', max: w1 - 66 }); let A = x + 74; A += nhanCap(A, q + 27, u.lv, 13, { boss: u.boss }) + 7; ico(G, sp.el, A, q + 27, 21); zone('uhe', A - 3, q + 23, (sp.el2 ? 48 : 27), 29, () => bangHeSheet(sp.el), { ten: 'Hệ ' + EL[sp.el].ten + (sp.el2 ? ' / ' + EL[sp.el2].ten : ''), cau: EL[sp.el].vi + '. Chạm xem Bảng khắc hệ', ic: sp.el }); A += 25; if (sp.el2) { ico(G, sp.el2, A, q + 27, 21); A += 25; } if (u.boss) { hinh('trum', A, q + 26, 22); A += 28; } if (u.luot > 1) bh('{toc}×2', A, q + 38, 14, INK, { cau: 'Lượt tới nhanh gấp đôi' }); q += 56;
    vaiPill('uvt', x + 14, q, vaiTroOf(u.id, u.evo), { h: 22, size: 12, max: w1 - 8 }); q += 26;
    const nut = u.fx.nut ? ` −${mucOf(u, 'nut')}%` : '', st = [['mau', Math.ceil(u.hp) + '/' + u.max], ['no', Math.round(u.no) + '/' + b.canNo(u)], ['cong', u.atk], ['phep', u.mag], ['giap', u.def + nut], ['khang', u.res + nut], ['toc', Math.round(b.speed(u))], ['chi', so(b.critOf(u, {})) + '%'], ...u.shield ? [['khien', u.shield + '/' + khienTran(u)]] : []], cw = (w1 - 4) / 2;
    st.forEach(([k, t], i) => { const X = x + 14 + (i % 2) * cw, Y = q + (i / 2 | 0) * 24; hinh(k, X, Y, 21); tx(t, X + 26, Y + 11, 14, INK, { max: cw - 30 }); }); q += Math.ceil(st.length / 2) * 24 + 4;
    // khắc hệ khi đỡ + hiệu ứng đang dính (cuộn chung để luôn thấy đủ trên màn thấp)
    const fx = Object.keys(u.fx), them = u.side && u.bo && Object.values(u.bo.them).some(Boolean), dSuu = u.side && b.ht.dichSuu && b.ht.dichSuu.n; scrollBox(sc, x + 12, q, w1, y + h - q - 10, sc.full || 90, () => {
      const q0 = q; let X = x + 14, Y = q + 2;
      Y += veKhacThu('ukh', X, Y, w1 - 6, u.el, u.el2, { fill: '#f7ead0' }) + 6;
      if (them || dSuu) { const sT = [dSuu ? '{suu}' + bhSuu(b.ht.dichSuu) : '', them ? '{duyen} ' + bhSuc({ them: u.bo.them }) : ''].filter(Boolean).join('  '); Y += bhDoan(sT, X, Y, w1 - 6, 14, '#7a4a08', { cau: 'Thú câu đố sao chép mức cộng Sưu tập và Duyên trung bình từ đội của bạn (đã tính sẵn vào chỉ số trên)' }) + 5; }
      for (const k of fx) { const lop = FX[k].lop ? ` ${u.docLop || 1}/${FX[k].lop}` : '', t = `{f_${k}}${FX[k].ten}${lop}${FX[k].muc ? ` ${FX[k].xau || k === 'gai' ? '' : '+'}${mucOf(u, k)}%` : ''}${tangOf(u, k).length > 1 ? ' ×' + tangOf(u, k).length : ''}` + (u.fx[k] < 9 ? ` {luot}${u.fx[k]}` : ''), n = bhW(t, 13.5) + 16; if (X > x + 14 && X + n > x + w1 + 8) { X = x + 14; Y += 33; } rr(X, Y, n, 28, 9, FX[k].xau ? '#f3d3c4' : '#d3e8cc', '#b99a74', 1.5); bh(t, X + 7, Y + 14, 13.5, FX[k].xau ? '#8e2320' : '#2d6b4f', { cau: 'Áp dụng: ' + apInfo(FX[k]).ten + '. ' + fxDu(k, mucOf(u, k)) + '.' }); X += n + 6; } const ttM = [];
      if (u.dang === 2 || DANG_TEN[u.id]) ttM.push(['{doi}' + (DANG_TEN[u.id] ? DANG_TEN[u.id][(u.dang || 1) - 1] : 'Dáng 2'), '#4a2b6e', '#ffe9a3', 'Dáng đang dùng (nhấn giữ từng kỹ năng để xem tác dụng ở dáng này)']);
      for (const [lo, n] of Object.entries(u.dau || {})) if (n > 0) ttM.push([`{sao}${dauTen(lo)} ${n}/5`, '#4a310e', '#ffe9a3', `Đang tích ${n} dấu ${dauTen(lo)} (tối đa 5 dấu, dùng kỹ năng Xả dấu để tăng sát thương)`]);
      if (u.bay) {
        const bT = u.side ? 'Đang gài bẫy' : `Bẫy (${{ bi_danh: 'khi bị đánh', dich_hoi: 'khi địch hồi', dich_cuoi: 'khi địch chiêu cuối' }[u.bay.khi] || 'ẩn'}) {luot}${u.bay.giu}`;
        ttM.push([bT, u.side ? '#6b2330' : '#4e2668', '#ffe9a3', u.side ? 'Địch đang gài bẫy — sẽ tự kích hoạt khi thoả điều kiện (chưa rõ loại bẫy)' : 'Bẫy của đội mình (còn hiệu lực ' + u.bay.giu + ' lượt)']);
      }
      if (ttM.length) {
        if (fx.length) { X = x + 14; Y += 33; }
        for (const [t, bg, fg, cau] of ttM) {
          const n = Math.min(w1 - 8, bhW(t, 13.5) + 16);
          if (X > x + 14 && X + n > x + w1 + 8) { X = x + 14; Y += 33; }
          rr(X, Y, n, 28, 9, bg, GOLD, 1.6); bh(t, X + 7, Y + 14, 13.5, fg, { max: n - 14, cau }); X += n + 6;
        }
      }
      sc.full = ((fx.length || ttM.length) ? Y + 36 : Y + 4) - q0;
    });
    // bị động: tên đứng cùng hàng với nút hồ sơ; đoạn văn được phần còn lại sau khi chừa đủ chỗ cho bốn ô kỹ năng
    let r = y + 47; bh('{net}' + nt.ten, X2 - 2, y + 26, 15.5, RED, { max: W2 - 150, cau: 'Bị động: tự chạy, không phải bấm' }); r += veHopNet(s3, X2, r, W2 - 6, y + h - 12 - r - 6 - (cua ? 41 : 6) - theCao(u.kn, (W2 - 8) / 2) * 2, u.id, u.evo, u.side) + 6;
    if (cua) {
      const l = BTRO.nguon(b, u), suu = b.ht.suu; hangTab(X2, r, [{ id: 'ut0', k: 'kn_', ten: 'Kỹ năng', on: !the, fn: () => { the = 0; } }, { id: 'ut1', k: 'duyen', ten: 'Duyên & Sưu tập', so: l.length + (suu && suu.n ? 1 : 0), on: !!the, fn: () => { the = 1; } }], { h: 32, max: W2 }); r += 41;
      if (the) { const vh = y + h - 12 - r; scrollBox(s2, X2, r, W2, vh, s2.full || vh, () => { let q = r + 1; if (suu && suu.n) { rr(X2, q, W2 - 8, 38, 10, '#dcebc4', '#57a84c', 1.8); bh('{suu}' + suu.n + '/' + SP_IDS.length + '  ' + bhSuu(suu), X2 + 9, q + 19, 14.5, '#23563f', { max: W2 - 26, cau: 'Sưu tập cộng thẳng cho cả đàn (ban đêm giữ nguyên): ' + moSuu(suu) }); q += 44; } if (f.ht.hs !== 1 && l.length) { bh('{dem}{duyen}50%', X2, q + 10, 14, '#7a4a08', { cau: 'Ban đêm duyên còn một nửa, sưu tập giữ nguyên' }); q += 24; } if (l.length) q += BTRO.ve(l, X2, q, W2 - 8); else q += para('Có đủ cặp hai thú của một duyên là cả hai được cộng, đồng đội ngồi nhà cũng tính.', X2, q, W2 - 8, 13, '#4b3a3c'); s2.full = q - r + 2; }); BTRO.thanh(s2); return; }
    }
    const kh = clamp((y + h - 12 - r - 8) / 2, 56, 92), kw = (W2 - 8) / 2;
    u.kn.forEach((k, i) => { const X = X2 + (i % 2) * (kw + 8), Y = r + (i / 2 | 0) * (kh + 8), mo = KN_MO[i] > u.lv; theKN(X, Y, kw, kh, k, u.el, i, { cho: b.vi(u, i), so: !mo && i < 3 ? u.cd[i] : 0, khoa: mo ? KN_MO[i] : 0, no: u.no, noMax: i === 3 ? b.canNo(u) : 0, dang: u.dang }); zone('uk' + i, X, Y, kw, kh, () => moKN(k, u.el, i, u)); });
  }));
}
// nút nhỏ mở hồ sơ, mép phải ở xr
const nutHoSo = (xr, y, fn) => nutHinh('hso', xr - 34, y, 34, 'hoso', fn);
/* Hồ sơ của một loài, chỉ để đọc: một tờ đặt chồng lên tờ đang mở, không đổi màn, không ghi gì. Đóng lại là về đúng tờ trước, trận ở dưới vẫn nguyên.
   Trang riêng của con đó (Detail) thì không mở được giữa trận: nó thay cả màn và có nút đổi đội, cho ăn, tiến hoá */
function hoSo(id, evo = 0) {
  const sp = SPECIES[id], E = EL[sp.el], o = S.own[id], sc = { y: 0 }, s1 = { y: 0 }; openModal(sheet(Math.min(740, W - 24), () => Math.min(H - 16, Math.max(350, 62 + (sc.full || 340))), 'Hồ sơ: ' + tenThu(id, evo), (x, y, w, h) => {
    const L = clamp(w * .27, 170, 206), X = x + L + 34, W2 = w - L - 52, y0 = y + 48, vh = h - 60, a = Math.min(L - 40, h * .33); thuCard(x + 18 + (L - a) / 2, y0 + 5, a, a, { id, evo }, { bare: 1 });
    { let q = y0 + a + 14; const qh = y + h - 12 - q; scrollBox(s1, x + 16, q, L + 4, qh, s1.full || qh, () => { const q0 = q, z = 13; const w1 = chip(x + 18, q, E.ten, E.d, { ic: sp.el, size: 12.5 }); zone('hshe', x + 16, q - 2, w1 + 4, 28, () => bangHeSheet(sp.el), { ten: 'Hệ ' + E.ten, cau: E.vi + '. Chạm xem Bảng khắc hệ', ic: sp.el }); if (sp.el2) chip(x + 24 + w1, q, EL[sp.el2].ten, EL[sp.el2].d, { ic: sp.el2, size: 12.5 }); else chip(x + 24 + w1, q, DIEM_ST + ' điểm', '#5b6a6d', { size: 12.5 }); q += 31; q += veKhacThu('hskh', x + 18, q, L - 2, sp.el, sp.el2, { fill: '#f7ead0' }) + 6; q += para('Sưu tập cả đàn: ' + suuCua(id).ten + '.', x + 18, q, L, z, '#23563f') + 5; q += para('“' + (evo === 2 ? sp.ta2 : sp.ta) + '”', x + 18, q, L, z, '#4b3a3c') + 5;
      if (typeof KIT !== 'undefined' && KIT[id] && KIT[id].y) q += para('Lối đánh: ' + KIT[id].y, x + 18, q, L, z, '#2b5560') + 5; q += para('Quê ' + AREAS[QUE[id]].ten + '. ' + (o ? 'Đã về đội, cấp ' + o.lv + '.' : where(id) + '.'), x + 18, q, L, z, o ? '#2d6b4f' : '#7a4a08'); s1.full = q - q0 + 2; }); BTRO.thanh(s1); }
    scrollBox(sc, X, y0, W2, vh, sc.full || vh, () => {
      // mỗi nhánh một khối ngang hết khung, nhánh nó đang theo nằm trên: dòng chữ đủ dài thì đoạn văn mới dễ đọc
      let q = y0; const N = sp.mot ? [0] : evo === 2 ? [2, 1] : [1, 2], kw = Math.min(236, W2 * .47), kh = 76; for (const n of N) {
        const nt = netOf(id, n), nk = netK(id, n), on = n === evo, ult = ultOf(id, n), s0 = statsOf(id, o ? o.lv : EVO_LV, n, []), w = W2 - 24, vn = netChu(vanNet(nk), 0), cn = fxCo(nk), hAp = veNhanAp(0, 0, w, nt, 0, 0, 0), hv = doanKN(0, 0, w, vn, 13, { co: cn, ve: 0 }), ch = 8 + kh + 8 + 20 + hAp + 5 + hv + 8, X1 = X + 62, w1 = W2 - kw - 80; rr(X + 1, q + 1, W2 - 2, ch, 12, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4 : 2); mat(id, n, X + 11, q + 12, 42, { lw: 2 });
        tx(tenThu(id, n), X1, q + 18, 15.5, RED, { max: w1 });
        vaiPill('hsvt' + n, X1, q + 28, vaiTroOf(id, n), { h: 21, size: 12, max: w1 });
        const vaiS = sp.mot ? sp.vai[0] : sp.vai[n - 1];
        lines(vaiS, w1, chuMin(12.2), 'x').slice(0, 2).forEach((t, i) => tx(t, X1, q + 58 + i * 15, chuMin(12.2), '#2d6b4f', { max: w1 }));
        let r = q + kh + 16; ico(G, 'net', X + 10, r, 18); tx('Bị động: ' + nt.ten, X + 32, r + 9, 14, RED, { max: w - 20 }); r += 20; r += veNhanAp(X + 12, r, w, nt, 0, 0) + 5; doanKN(X + 12, r, w, vn, 13, { co: cn, col: '#4b3a3c' }); const A = X + W2 - kw - 9, B = q + 9; theKN(A, B, kw, kh, ult, sp.el, 3, {}); zone('hsk' + n, A, B, kw, kh, () => moKN(ult, sp.el, 3, { atk: s0.atk, mag: s0.mag, nt: nk })); q += ch + 9;
      }
      const D = duyenCua(id); for (const k of D) { const Q = DUYEN[k], kia = Q.c.find(c => c !== id), b = bacDuyen(S, k), t = 'Duyên ' + Q.ten + ' với ' + tenThu(kia, S.own[kia] ? S.own[kia].evo : 0) + (b ? ', đang bậc ' + b : ''), m = 'Bậc 1: ' + lc(HK[Q.k](so(Q.h[0]))) + '. Bậc ' + Q.h.length + ': ' + lc(HK[Q.k](so(Q.h[Q.h.length - 1]))) + '. Chỉ hai thú trong cặp được cộng.'; mat(kia, S.own[kia] ? S.own[kia].evo : 0, X + 2, q + 1, 36, { lw: 2, toi: !S.own[kia] }); tx(t, X + 47, q + 8, 13.5, RED, { max: W2 - 50 }); q += 17; q = Math.max(q + 22, q + para(m, X + 47, q, W2 - 50, 13, '#4b3a3c')) + 7; } if (!D.length) { tx('Thú này chưa có duyên với ai', X + 2, q + 8, 13, '#5d4a48', { f: 'b' }); q += 22; } sc.full = q - y0;
    }); BTRO.thanh(sc);
  }));
}
// con triện đỏ
function seal(x, y, s, t) { G.save(); G.translate(x, y); G.rotate(-.12); rr(-s / 2, -s / 2, s, s, s * .1, RED, '#8e2320', 3); rr(-s * .42, -s * .42, s * .84, s * .84, s * .06, null, PAPER, 2.5); const w = t.split(' '); w.forEach((k, i) => tx(k, 0, (i - (w.length - 1) / 2) * s * .36, s * .3, PAPER, { f: 'd', al: 'center', max: s * .74 })); G.restore(); }

// tờ hành trang trong trận: bên trái là bảo vật và quà, giúp cả đội; bên phải là từng con đang được gì riêng
function hanhSheet(f) {
  const b = f.b, sc = { y: 0 }, L = b.units.filter(u => !u.side); openModal(sheet(720, 400, 'Đang giúp đội', (x, y, w, h) => { scrollBox(sc, x + 12, y + 46, w - 24, h - 58, sc.full || 200, () => {
    const w1 = Math.round((w - 40) * .4), X2 = x + 14 + w1 + 14, W2 = x + w - 18 - X2; let q = y + 48;
    const o = (ic, ten, so1, s, cau, ao) => { rr(x + 14, q, w1, 52, 11, '#fff6dd', '#cdb27c', 1.8); ico(G, ic, x + 21, q + 9, 34); if (ao) veDauAp(x + 49, q + 40, apInfo(ao).phe, 3.8); tx(ten, x + 63, q + 15, 13.5, RED, { max: w1 - 66 - tw_(so1, 13) }); if (so1) tx(so1, x + 6 + w1, q + 15, 13, '#7a4a08', { al: 'right' }); bh(s, x + 62, q + 36, 15.5, '#4b3a3c', { max: w1 - 56, goi: 0 }); goi(x + 14, q, w1, 52, ten, cau, ic); q += 58; };
    if (b.bau) { const B = BAU[b.bau.k]; o(b.bau.k, B.ten, b.bau.n + '/' + B.du, bhNap(B) + ' {sang} ' + bhHT(B), 'Áp dụng: ' + apInfo(B).ten + '. ' + B.cach + '. Đủ ' + B.du + ' ' + B.dv + ': ' + lc(moHT(B)) + '.', B); }
    const qu = b.qua.filter(Boolean); for (const k of new Set(qu)) { const n = qu.filter(c => c === k).length; o(k, QUA[k].ten, n > 1 ? '×' + n : '', bhHT(QUA[k]), 'Áp dụng: ' + apInfo(QUA[k]).ten + '. ' + moHT(QUA[k]) + '.', QUA[k]); } if (!qu.length) o('tui', 'Túi quà', '0', f.ht.qua.some(Boolean) ? 'Dùng hết rồi' : 'Không mang quà', 'Bỏ quà vào túi ở Hành trang');
    let r = y + 48; const suu = b.ht.suu; if (suu && suu.n) { rr(X2, r, W2, 36, 10, '#dcebc4', '#57a84c', 1.8); bh('{suu}' + suu.n + '/' + SP_IDS.length + '  ' + bhSuu(suu), X2 + 9, r + 18, 14.5, '#23563f', { max: W2 - 18, cau: 'Sưu tập cộng thẳng cho cả đàn (ban đêm giữ nguyên): ' + moSuu(suu) }); r += 42; }
    if (f.ht.hs !== 1) { bh('{dem}{duyen}50%', X2, r + 10, 14, '#7a4a08', { cau: 'Ban đêm duyên còn một nửa, sưu tập giữ nguyên' }); r += 25; }
    for (const u of L) { const l = BTRO.nguon(b, u), s = bhSuc({ them: u.bo.them }), hs = s ? bhDoan(s, 0, 0, W2 - 58, 14.5, INK, { ve: 0, goi: 0 }) : 20, hc = Math.max(52, 25 + hs + 6); rr(X2, r, W2, hc, 11, '#fff6dd', '#8bb77c', 1.8); mat(u.id, u.evo, X2 + 7, r + (hc - 38) / 2, 38, { toi: u.hp <= 0 }); tx(u.ten, X2 + 53, r + 14, 13.8, RED, { max: W2 - 70 - l.length * 21 }); l.forEach((n, i) => ico(G, n.ic, X2 + W2 - 26 - (l.length - 1 - i) * 21, r + 5, 18)); if (s) bhDoan(s, X2 + 52, r + 25, W2 - 58, 14.5, '#2d6b4f', { goi: 0 }); else tx('Chưa có duyên', X2 + 53, r + 36, 12.8, '#6d5a55', { f: 'b' }); zone('hc' + u.i, X2, r, W2, hc, () => openUnit(f, u, 1), { ten: u.ten, cau: 'Chạm để xem từng nguồn', ic: 'duyen' }); r += hc + 6; } sc.full = Math.max(q, r) - y - 44;
  }); BTRO.thanh(sc); }));
}
