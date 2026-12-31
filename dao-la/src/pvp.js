// ===== Đấu Trường Online 3v3: Ban/Pick công bằng, Full 36/36 thú Lv 30, Đồ Gia Truyền +12, Tài nguyên ngang nhau =====
// Kết nối trực tuyến không cần máy chủ riêng: MQTT 3.1.1 qua WebSocket (WSS công cộng có dự phòng) + BroadcastChannel tức thì giữa các tab cùng máy + Đấu Thử Với Máy (Ban/Pick AI).

const PVP_BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
];
const PVP_SCENES = [
  { id: 'da0', ten: 'Sân Gốc Đa' },
  { id: 'suong', ten: 'Bãi Sương' },
  { id: 'nom', ten: 'Vịnh Nồm' },
  { id: 'sam', ten: 'Đỉnh Sấm' },
  { id: 'da0_d', ten: 'Gốc Đa Đêm' },
];
const PVP_SEQ = [
  { s: 0, act: 'ban',  ten: 'Cấm 1' },
  { s: 1, act: 'ban',  ten: 'Cấm 1' },
  { s: 1, act: 'ban',  ten: 'Cấm 2' },
  { s: 0, act: 'ban',  ten: 'Cấm 2' },
  { s: 0, act: 'pick', ten: 'Chọn 1' },
  { s: 1, act: 'pick', ten: 'Chọn 1' },
  { s: 1, act: 'pick', ten: 'Chọn 2' },
  { s: 0, act: 'pick', ten: 'Chọn 2' },
  { s: 0, act: 'pick', ten: 'Chọn 3' },
  { s: 1, act: 'pick', ten: 'Chọn 3' },
];
const PVP_SET_IDS = Object.keys(SETS);
const PVP_BAN_SEC = 30, PVP_PREP_SEC = 45;

// ---- Tạo tên & mã phòng ngắn ----
function pvpMyName() {
  try {
    let n = localStorage.getItem('daola.pvp.name');
    if (n && n.trim()) return n.trim().slice(0, 16);
    n = 'Kỳ Thủ ' + (100 + Math.floor(Math.random() * 899));
    localStorage.setItem('daola.pvp.name', n);
    return n;
  } catch (e) { return 'Kỳ Thủ'; }
}
function pvpSetName(v) {
  const s = String(v || '').trim().slice(0, 16);
  if (!s) return pvpMyName();
  try { localStorage.setItem('daola.pvp.name', s); } catch (e) {}
  return s;
}
function pvpGenCode() {
  const cs = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let r = '';
  for (let i = 0; i < 6; i++) r += cs[Math.floor(Math.random() * cs.length)];
  return r;
}

// ---- Kho đấu công bằng tối đa (không đụng tới bản lưu PvE S) ----
let _pvpMaxSave = null;
function pvpMaxSave() {
  if (_pvpMaxSave) return _pvpMaxSave;
  const s = newSave();
  for (const id of SP_IDS) {
    s.own[id] = { lv: LV_CAP, exp: 0, evo: SPECIES[id].mot ? 0 : 1, tm: THAN_MOC[THAN_MOC.length - 1], g: {} };
  }
  return _pvpMaxSave = s;
}
// Tạo món đồ Bậc 4 Gia Truyền +12 với 4 dòng phụ tối đa hoàn toàn xác định (0 chênh lệch RNG giữa 2 người chơi)
function pvpMaxGear(o, bo, mainOpt) {
  const mains = SLOT[o].mains;
  const main = mains.includes(mainOpt) ? mainOpt : mains[0];
  const subKeys = Object.keys(LINE).filter(k => k !== main).slice(0, SUB_CAP);
  const sub = subKeys.map(k => [k, Math.round(LINE[k].b * 1.3 * 10) / 10]);
  return { id: 0, o, bo: SETS[bo] ? bo : 'rom', q: 4, lv: GEAR_CAP, main, sub, m: Math.floor(GEAR_CAP / GEAR_MOC) };
}
function pvpGearsOf(bo, aoMain) {
  return [
    pvpMaxGear('vong', bo, 'cong'),
    pvpMaxGear('ao', bo, aoMain || 'mau'),
    pvpMaxGear('guoc', bo, 'toc'),
  ];
}
function pvpDefaultPick(id) {
  const sp = SPECIES[id], evo = sp.mot ? 0 : 1;
  const vt = vaiTroOf(id, evo);
  const bo = vt === 'lachan' ? 'gom' : vt === 'phadam' ? 'suong' : vt === 'chamdan' ? 'luavan' : vt === 'tieplua' ? 'bac' : 'rom';
  const aoMain = vt === 'lachan' ? 'thu' : 'mau';
  return { id, evo, bo, aoMain };
}
function pvpDefaultLoad(ids) {
  return {
    picks: ids.map(id => pvpDefaultPick(id)),
    bau: 'b_mo',
    qua: ['q_khoai', 'q_omai', 'q_voi'],
  };
}
function pvpUnitSpec(pk) {
  return { id: pk.id, lv: LV_CAP, evo: SPECIES[pk.id].mot ? 0 : (pk.evo === 2 ? 2 : 1), gears: pvpGearsOf(pk.bo, pk.aoMain) };
}
const _pvpPow = new Map();
function pvpCardPower(id, evo) {
  const e = SPECIES[id].mot ? 0 : (evo === 2 ? 2 : 1), k = id + '_' + e;
  if (_pvpPow.has(k)) return _pvpPow.get(k);
  const pk = pvpDefaultPick(id); pk.evo = e;
  const v = lucChien(pvpUnitSpec(pk), sucCua(pvpMaxSave(), id, 1).them, suuTong(pvpMaxSave()));
  _pvpPow.set(k, v);
  return v;
}
function pvpDuyenMap(ids) {
  const s = pvpMaxSave(), o = {};
  for (const id of ids) o[id] = sucCua(s, id, 1);
  return o;
}

// ---- Mạng trực tuyến: MQTT 3.1.1 trên WebSocket (WSS) + BroadcastChannel cùng trình duyệt ----
const _enc = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
const _dec = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
function _utf8E(str) {
  if (_enc) return _enc.encode(str);
  const out = [];
  for (let i = 0; i < str.length; i++) {
    let c = str.charCodeAt(i);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
    else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  return new Uint8Array(out);
}
function _utf8D(u8) {
  if (_dec) return _dec.decode(u8);
  let s = '';
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
  return s;
}
function _mqttStr(str) {
  const b = _utf8E(str), r = new Uint8Array(b.length + 2);
  r[0] = (b.length >> 8) & 255; r[1] = b.length & 255; r.set(b, 2);
  return r;
}
function _mqttPack(type, body) {
  let len = body.length;
  const rl = [];
  do { let d = len % 128; len = Math.floor(len / 128); if (len > 0) d |= 128; rl.push(d); } while (len > 0);
  const out = new Uint8Array(1 + rl.length + body.length);
  out[0] = type; out.set(rl, 1); out.set(body, 1 + rl.length);
  return out;
}
function _catU8(...arrs) {
  const n = arrs.reduce((s, a) => s + a.length, 0), o = new Uint8Array(n);
  let p = 0;
  for (const a of arrs) { o.set(a, p); p += a.length; }
  return o;
}

class PvpNet {
  constructor(room, onMsg, onState) {
    this.room = String(room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    this.topic = 'daola/pvp/v1/' + this.room + '/m';
    this.cid = 'dl_' + Math.random().toString(36).slice(2, 10) + '_' + (Date.now() % 10000);
    this.onMsg = onMsg; this.onState = onState;
    this.ws = null; this.bc = null; this.closed = false;
    this.bi = 0; this.st = 'connecting'; // connecting | online | local | offline
    this.buf = new Uint8Array(0);
    this.seq = 0; this.seen = new Set(); this.outQ = [];
    this.pingTm = 0; this.reTm = 0;
    this._openBC();
    this._connectWS();
  }
  _setState(st) { this.st = st; if (this.onState) this.onState(st); nudge(200); }
  _openBC() {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      this.bc = new BroadcastChannel('daola-pvp-v1-' + this.room);
      this.bc.onmessage = e => this._recv(e.data);
    } catch (e) { this.bc = null; }
  }
  _connectWS() {
    if (this.closed || typeof WebSocket === 'undefined') { if (this.bc) this._setState('local'); return; }
    const url = PVP_BROKERS[this.bi % PVP_BROKERS.length];
    let ws;
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { this._retryWS(); return; }
    ws.binaryType = 'arraybuffer';
    this.ws = ws; this.buf = new Uint8Array(0);
    let connTm = setTimeout(() => { if (this.ws === ws && this.st !== 'online') { try { ws.close(); } catch (_) {} } }, 5000);
    ws.onopen = () => {
      if (this.closed || this.ws !== ws) { try { ws.close(); } catch (_) {} return; }
      const vh = _catU8(_mqttStr('MQTT'), new Uint8Array([4, 2, 0, 30])); // MQTT 3.1.1, clean session, 30s keepalive
      const pl = _mqttStr(this.cid);
      ws.send(_mqttPack(0x10, _catU8(vh, pl)));
    };
    ws.onmessage = ev => {
      if (this.closed || this.ws !== ws) return;
      const chunk = new Uint8Array(ev.data);
      this.buf = _catU8(this.buf, chunk);
      this._parse(ws, connTm);
    };
    ws.onerror = () => {};
    ws.onclose = () => {
      clearTimeout(connTm);
      clearInterval(this.pingTm);
      if (this.ws === ws) this.ws = null;
      if (!this.closed) this._retryWS();
    };
  }
  _retryWS() {
    if (this.closed) return;
    this.bi++;
    this._setState(this.bc ? 'local' : 'connecting');
    clearTimeout(this.reTm);
    this.reTm = setTimeout(() => this._connectWS(), 1600);
  }
  _parse(ws, connTm) {
    while (this.buf.length >= 2) {
      let mult = 1, val = 0, i = 1, ok = false;
      while (i < this.buf.length && i <= 4) {
        const b = this.buf[i++];
        val += (b & 127) * mult;
        mult *= 128;
        if ((b & 128) === 0) { ok = true; break; }
      }
      if (!ok || this.buf.length < i + val) return;
      const hdr = this.buf[0], pkt = this.buf.slice(i, i + val);
      this.buf = this.buf.slice(i + val);
      const typ = hdr >> 4;
      if (typ === 2) { // CONNACK
        clearTimeout(connTm);
        // SUBSCRIBE topic
        const sub = _catU8(new Uint8Array([0, 1]), _mqttStr(this.topic), new Uint8Array([0]));
        ws.send(_mqttPack(0x82, sub));
      } else if (typ === 9) { // SUBACK
        this._setState('online');
        clearInterval(this.pingTm);
        this.pingTm = setInterval(() => {
          if (this.ws && this.ws.readyState === 1) try { this.ws.send(new Uint8Array([0xC0, 0])); } catch (_) {}
        }, 18000);
        while (this.outQ.length) this._sendWS(this.outQ.shift());
      } else if (typ === 3) { // PUBLISH
        if (pkt.length < 2) continue;
        const tlen = (pkt[0] << 8) | pkt[1];
        const qos = (hdr >> 1) & 3;
        const off = 2 + tlen + (qos ? 2 : 0);
        if (off > pkt.length) continue;
        const raw = _utf8D(pkt.slice(off));
        try { this._recv(JSON.parse(raw)); } catch (_) {}
      }
    }
  }
  _sendWS(payloadStr) {
    if (!this.ws || this.ws.readyState !== 1 || this.st !== 'online') return false;
    try {
      const body = _catU8(_mqttStr(this.topic), _utf8E(payloadStr));
      this.ws.send(_mqttPack(0x30, body));
      return true;
    } catch (_) { return false; }
  }
  send(msg) {
    if (this.closed) return;
    const env = Object.assign({}, msg, { _f: this.cid, _m: this.cid + ':' + (++this.seq) });
    this.seen.add(env._m);
    const raw = JSON.stringify(env);
    if (this.bc) try { this.bc.postMessage(env); } catch (_) {}
    if (!this._sendWS(raw)) {
      this.outQ.push(raw);
      if (this.outQ.length > 32) this.outQ.shift();
    }
  }
  _recv(env) {
    if (this.closed || !env || typeof env !== 'object') return;
    if (env._f === this.cid) return;
    if (env._m && this.seen.has(env._m)) return;
    if (env._m) { this.seen.add(env._m); if (this.seen.size > 400) this.seen.clear(); }
    if (this.onMsg) this.onMsg(env);
    nudge(200);
  }
  close() {
    this.closed = true;
    clearInterval(this.pingTm); clearTimeout(this.reTm);
    if (this.ws) { try { this.ws.close(); } catch (_) {} this.ws = null; }
    if (this.bc) { try { this.bc.close(); } catch (_) {} this.bc = null; }
  }
}

// ---- Phiên Đấu Online (dùng chung suốt Lobby -> Ban/Pick -> Chuẩn bị -> Trận đấu -> Kết quả -> Đấu lại) ----
let PVP_CUR = null;

class PvpSession {
  constructor({ role, room, vsAi = false, myName = pvpMyName(), sc = 'da0', luatIdx = -1 }) {
    this.role = role; // 'host' | 'guest'
    this.mySide = role === 'host' ? 0 : 1;
    this.room = room;
    this.vsAi = !!vsAi;
    this.myName = myName;
    this.oppName = vsAi ? 'Kỳ Thủ Máy' : '';
    this.sc = sc;
    this.luatIdx = luatIdx; // -1: Không luật, -2: Ngẫu nhiên, 0..LUAT.length-1
    this.net = null;
    this.netSt = vsAi ? 'ai' : 'connecting';
    this.actSeq = 0;
    this.inActs = [];
    this.actWaiter = null;
    this.forfeitWin = 0;
    this.onEvent = null;
    if (!vsAi && room) {
      this.net = new PvpNet(room, m => this._handle(m), st => { this.netSt = st; if (this.onEvent) this.onEvent({ t: '_net', st }); });
    }
    PVP_CUR = this;
  }
  send(msg) { if (this.net) this.net.send(msg); }
  sendAct(kind, i, ti) {
    if (this.vsAi) return;
    this.send({ t: 'act', seq: ++this.actSeq, kind, i, ti });
  }
  _handle(m) {
    if (m.t === 'act') {
      this.inActs.push(m);
      if (this.actWaiter) { const w = this.actWaiter; this.actWaiter = null; w(this.inActs.shift()); }
      return;
    }
    if (m.t === 'forfeit') {
      const f = { t: 'act', kind: 'forfeit' };
      this.inActs.push(f);
      if (this.actWaiter) { const w = this.actWaiter; this.actWaiter = null; w(this.inActs.shift()); }
    }
    if (this.onEvent) this.onEvent(m);
  }
  waitAct(onTick, isDead) {
    if (this.inActs.length) return Promise.resolve(this.inActs.shift());
    return new Promise(res => {
      let done = false, tm = 0;
      const finish = v => { if (done) return; done = true; clearInterval(tm); if (this.actWaiter === finish) this.actWaiter = null; res(v); };
      this.actWaiter = finish;
      tm = setInterval(() => {
        if (isDead && isDead()) return finish(null);
        if (this.inActs.length) return finish(this.inActs.shift());
        if (onTick) onTick();
      }, 250);
    });
  }
  resetBattleQ() { this.actSeq = 0; this.inActs = []; this.actWaiter = null; this.forfeitWin = 0; }
  destroy() {
    if (this.net) { this.net.close(); this.net = null; }
    if (PVP_CUR === this) PVP_CUR = null;
  }
}

// Dựng phiếu trận T chuẩn của NOI cho cả 2D (Fight) lẫn 3D (Fight3) từ cấu hình đồng bộ 2 bên
function pvpTaoTran(sess, seed, sc, luatIdx, load0, load1) {
  sess.resetBattleQ();
  const rnd = rngFrom(seed);
  const luat = luatIdx >= 0 && LUAT[luatIdx] ? LUAT[luatIdx] : null;
  const team0 = load0.picks.map(pvpUnitSpec), team1 = load1.picks.map(pvpUnitSpec);
  const suu = suuTong(pvpMaxSave());
  const ht = {
    pvp: 1,
    mySide: sess.mySide,
    rieng: pvpDuyenMap(load0.picks.map(p => p.id)),
    rieng1: pvpDuyenMap(load1.picks.map(p => p.id)),
    suu,
    dichSuu: suu,
    hs: 1,
    bau: load0.bau,
    bau1: load1.bau,
    qua: (load0.qua || []).slice(0, 3),
    qua1: (load1.qua || []).slice(0, 3),
  };
  const b = new Battle([team0, team1], rnd, luat, ht);
  const stTen = (PVP_SCENES.find(x => x.id === sc) || PVP_SCENES[0]).ten;
  return {
    at: { pvp: 1 },
    pvp: sess,
    load0, load1, seed,
    tr: { i: -1, kieu: 'pvp', st: { ten: stTen }, luat, noise: 0 },
    kieu: 'pvp',
    st: { ten: 'Đấu Online · ' + stTen },
    ten: `${sess.myName} vs ${sess.oppName}`,
    mo: luat ? `{${luatH(luat)}}${luat.ten}: ${lc(luat.mo)}` : 'Full 36 thú Lv 30 · Đồ Gia Truyền +12 · Công bằng tuyệt đối',
    moMs: 1300,
    sc: sc || 'da0',
    luat,
    noise: 0,
    foes: sess.mySide === 0 ? team1 : team0,
    ht: { rieng: sess.mySide === 0 ? ht.rieng : ht.rieng1, suu, hs: 1, bau: sess.mySide === 0 ? ht.bau : ht.bau1, qua: sess.mySide === 0 ? ht.qua : ht.qua1 },
    b,
    dong: 0,
    quaDung: [],
    dot: 1,
    tongDot: 1,
    dich2: null,
  };
}

function pvpKetThuc(T) {
  go(new PvpResult(T.pvp, T.b, T));
}
function pvpBoTran(T) {
  if (T.pvp && !T.pvp.vsAi) T.pvp.send({ t: 'forfeit' });
  if (T.pvp) T.pvp.destroy();
  go(new PvpScr());
}

// ---- Máy Ban/Pick thông minh cho chế độ Đấu Thử Với Máy ----
function pvpAiPick(bans, picks0, picks1, act) {
  const used = new Set([...bans, ...picks0, ...picks1]);
  const pool = SP_IDS.filter(id => !used.has(id));
  if (!pool.length) return SP_IDS[0];
  if (act === 'ban') {
    const hot = ['matna', 'taudien', 'phongdat', 'roinuoc', 'dieu', 'co', 'muc', 'den', 'rua', 'mang'].filter(id => !used.has(id));
    if (hot.length) return hot[Math.floor(Math.random() * Math.min(4, hot.length))];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // Ưu tiên chọn con khắc hệ đội người chơi & đủ vai trò (lá chắn + mũi nhọn + hỗ trợ)
  let best = pool[0], bestScore = -1e9;
  for (const id of pool) {
    const sp = SPECIES[id];
    let sc = Math.random() * 1.4;
    for (const pid of picks0) {
      const m = elMul(sp.el, SPECIES[pid].el, SPECIES[pid].el2);
      if (m > 1) sc += 2.2 * m;
      if (elMul(SPECIES[pid].el, sp.el, sp.el2) > 1) sc -= 1.2;
    }
    if (picks1.some(q => SPECIES[q].el === sp.el)) sc -= 1.5;
    if (sc > bestScore) { bestScore = sc; best = id; }
  }
  return best;
}

// ===== Màn Đấu Trường Online: Sảnh -> Cấm/Chọn (Ban/Pick) -> Chuẩn Bị (Đồ +12 & Hành Trang) =====
class PvpScr {
  constructor(opt = {}) {
    this.name = 'pvp';
    this.phase = opt.phase || 'lobby'; // 'lobby' | 'wait' | 'draft' | 'prep'
    this.sess = opt.sess || null;
    this.myName = pvpMyName();
    this.scIdx = 0;
    this.luatIdx = -1; // -1: không luật, -2: ngẫu nhiên, 0..7
    this.joinCode = (opt.joinCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    this.t = 0;
    this.scGrid = { y: 0 };
    this.filterEl = '';
    this.selId = SP_IDS[0];
    this.resetDraftState();
    if (this.sess) this._bindSess(this.sess);
    if (this.joinCode && this.phase === 'lobby') {
      setTimeout(() => { if (scr === this && this.phase === 'lobby') this.joinRoom(this.joinCode); }, 120);
    }
  }
  resetDraftState() {
    this.draft = { step: 0, bans: [[], []], picks: [[], []], deadline: Date.now() + PVP_BAN_SEC * 1000 };
    this.myLoad = null;
    this.oppLoad = null;
    this.myReady = false;
    this.oppReady = false;
    this.prepDeadline = 0;
    this.aiTm = 0;
    this.joinTm = 0;
  }
  huy() { clearTimeout(this.aiTm); clearInterval(this.joinTm); }
  _bindSess(sess) {
    sess.onEvent = m => this._onNet(m);
  }
  _startHost() {
    if (this.sess) this.sess.destroy();
    const code = pvpGenCode();
    const luatIdx = this.luatIdx === -2 ? Math.floor(Math.random() * LUAT.length) : this.luatIdx;
    this.sess = new PvpSession({ role: 'host', room: code, vsAi: false, myName: this.myName, sc: PVP_SCENES[this.scIdx].id, luatIdx });
    this._bindSess(this.sess);
    this.resetDraftState();
    this.phase = 'wait';
    sfx('chon');
  }
  joinRoom(code) {
    const clean = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (clean.length < 4) return toast('Nhập mã phòng (6 ký tự) trước');
    if (this.sess) this.sess.destroy();
    this.sess = new PvpSession({ role: 'guest', room: clean, vsAi: false, myName: this.myName });
    this._bindSess(this.sess);
    this.resetDraftState();
    this.phase = 'wait';
    this.sess.send({ t: 'join', name: this.myName });
    clearInterval(this.joinTm);
    this.joinTm = setInterval(() => {
      if (scr !== this || this.phase !== 'wait' || !this.sess) return clearInterval(this.joinTm);
      this.sess.send({ t: 'join', name: this.myName });
    }, 1800);
    sfx('chon');
  }
  startVsAi() {
    if (this.sess) this.sess.destroy();
    const luatIdx = this.luatIdx === -2 ? Math.floor(Math.random() * LUAT.length) : this.luatIdx;
    this.sess = new PvpSession({ role: 'host', room: 'AI', vsAi: true, myName: this.myName, sc: PVP_SCENES[this.scIdx].id, luatIdx });
    this.resetDraftState();
    this.phase = 'draft';
    this.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
    this._pickDefaultSel();
    sfx('duyen');
  }
  _onNet(m) {
    if (!this.sess) return;
    if (m.t === 'join' && this.sess.role === 'host' && this.phase === 'wait') {
      this.sess.oppName = String(m.name || 'Đối Thủ').slice(0, 16);
      this.resetDraftState();
      this.phase = 'draft';
      this.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
      this.sess.send({ t: 'welcome', hostName: this.sess.myName, sc: this.sess.sc, luatIdx: this.sess.luatIdx });
      this._pickDefaultSel();
      sfx('duyen'); toast(`${this.sess.oppName} đã vào phòng! Bắt đầu Cấm/Chọn!`);
    } else if (m.t === 'welcome' && this.sess.role === 'guest' && this.phase === 'wait') {
      clearInterval(this.joinTm);
      this.sess.oppName = String(m.hostName || 'Chủ Phòng').slice(0, 16);
      this.sess.sc = m.sc || 'da0';
      this.sess.luatIdx = m.luatIdx != null ? m.luatIdx : -1;
      this.resetDraftState();
      this.phase = 'draft';
      this.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
      this._pickDefaultSel();
      sfx('duyen'); toast(`Đã ghép với ${this.sess.oppName}! Bắt đầu Cấm/Chọn!`);
    } else if (m.t === 'step' && this.phase === 'draft') {
      if (m.idx === this.draft.step && m.id && SPECIES[m.id]) {
        this._applyStep(m.id, false);
      }
    } else if (m.t === 'prep' && this.phase === 'prep') {
      this.oppLoad = m.load || this.oppLoad;
      this.oppReady = !!m.ready;
      if (this.sess.role === 'host' && this.myReady && this.oppReady) this._hostLaunch();
    } else if (m.t === 'start' && this.sess.role === 'guest' && this.phase === 'prep') {
      this._enterBattle(m.seed, m.sc, m.luatIdx, m.load0, m.load1);
    } else if (m.t === 'leave') {
      toast('Đối thủ đã rời phòng');
      this.leaveRoom();
    } else if (m.t === 'rematch' && this.sess) {
      this.resetDraftState();
      this.phase = 'draft';
      this.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
      this._pickDefaultSel();
      if (scr !== this) go(this);
      toast('Bắt đầu ván Cấm/Chọn mới!');
    }
  }
  leaveRoom() {
    clearTimeout(this.aiTm); clearInterval(this.joinTm);
    if (this.sess) { this.sess.send({ t: 'leave' }); this.sess.destroy(); this.sess = null; }
    this.phase = 'lobby';
    this.resetDraftState();
  }
  _usedSet() {
    const d = this.draft;
    return new Set([...d.bans[0], ...d.bans[1], ...d.picks[0], ...d.picks[1]]);
  }
  _pickDefaultSel() {
    const u = this._usedSet();
    if (!this.selId || u.has(this.selId)) this.selId = SP_IDS.find(id => !u.has(id)) || SP_IDS[0];
  }
  _applyStep(id, broadcast) {
    const d = this.draft, st = PVP_SEQ[d.step];
    if (!st) return;
    if (this._usedSet().has(id)) return;
    if (st.act === 'ban') { d.bans[st.s].push(id); sfx('khong'); }
    else { d.picks[st.s].push(id); sfx('dongy', { v: .65 }); TG.keu(id, { v: .75 }); }
    const doneIdx = d.step;
    d.step++;
    d.deadline = Date.now() + PVP_BAN_SEC * 1000;
    if (broadcast && this.sess && !this.sess.vsAi) {
      this.sess.send({ t: 'step', idx: doneIdx, act: st.act, id });
    }
    if (d.step >= PVP_SEQ.length) {
      this._enterPrep();
    } else {
      this._pickDefaultSel();
      this._maybeAiStep();
    }
  }
  _maybeAiStep() {
    clearTimeout(this.aiTm);
    if (this.phase !== 'draft' || !this.sess || !this.sess.vsAi) return;
    const st = PVP_SEQ[this.draft.step];
    if (!st || st.s === this.sess.mySide) return;
    this.aiTm = setTimeout(() => {
      if (scr !== this || this.phase !== 'draft') return;
      const cur = PVP_SEQ[this.draft.step];
      if (!cur || cur.s === this.sess.mySide) return;
      const pick = pvpAiPick([...this.draft.bans[0], ...this.draft.bans[1]], this.draft.picks[0], this.draft.picks[1], cur.act);
      this._applyStep(pick, false);
    }, 650);
  }
  _enterPrep() {
    this.phase = 'prep';
    const ms = this.sess.mySide, os = 1 - ms;
    this.myLoad = pvpDefaultLoad(this.draft.picks[ms]);
    this.oppLoad = pvpDefaultLoad(this.draft.picks[os]);
    this.myReady = false;
    this.oppReady = !!this.sess.vsAi;
    this.prepDeadline = Date.now() + PVP_PREP_SEC * 1000;
    if (this.sess.vsAi) {
      // Cho máy chọn ngẫu nhiên 1 trong 2 nhánh tiến hoá & bảo vật/quà cân bằng
      this.oppLoad.picks.forEach(p => { if (!SPECIES[p.id].mot) p.evo = Math.random() < .5 ? 1 : 2; });
      this.oppLoad.bau = B_IDS[Math.floor(Math.random() * B_IDS.length)];
    } else {
      this.sess.send({ t: 'prep', load: this.myLoad, ready: false });
    }
    sfx('duyen');
  }
  _syncPrep() {
    if (!this.sess || this.sess.vsAi) return;
    this.sess.send({ t: 'prep', load: this.myLoad, ready: this.myReady });
  }
  toggleReady() {
    this.myReady = !this.myReady;
    sfx(this.myReady ? 'dongy' : 'tap');
    if (this.sess.vsAi && this.myReady) return this._hostLaunch();
    this._syncPrep();
    if (this.sess.role === 'host' && this.myReady && this.oppReady) this._hostLaunch();
  }
  _hostLaunch() {
    const seed = (Date.now() ^ (Math.random() * 0x7fffffff | 0)) >>> 0 || 12345;
    const load0 = this.sess.mySide === 0 ? this.myLoad : this.oppLoad;
    const load1 = this.sess.mySide === 0 ? this.oppLoad : this.myLoad;
    if (!this.sess.vsAi) {
      this.sess.send({ t: 'start', seed, sc: this.sess.sc, luatIdx: this.sess.luatIdx, load0, load1 });
    }
    this._enterBattle(seed, this.sess.sc, this.sess.luatIdx, load0, load1);
  }
  _enterBattle(seed, sc, luatIdx, load0, load1) {
    const T = pvpTaoTran(this.sess, seed, sc, luatIdx, load0, load1);
    go(tranMoi(T));
  }
  _promptName() {
    const v = typeof prompt === 'function' ? prompt('Nhập tên kỳ thủ của bạn (tối đa 16 ký tự):', this.myName) : null;
    if (v != null && v.trim()) { this.myName = pvpSetName(v); toast('Đổi tên thành ' + this.myName); }
  }
  _promptJoin() {
    const v = typeof prompt === 'function' ? prompt('Nhập mã phòng 6 ký tự từ bạn bè:', this.joinCode) : null;
    if (v != null && v.trim()) { this.joinCode = v.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); this.joinRoom(this.joinCode); }
  }
  _copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(okMsg), () => toast('Mã phòng: ' + txt));
    } else toast('Mã phòng: ' + txt);
  }

  // ---- Vẽ toàn bộ 3 giai đoạn ----
  draw(dt) {
    this.t += dt;
    const sc = this.sess ? this.sess.sc : PVP_SCENES[this.scIdx].id;
    drawScene(G, sc, 0, 0, W, H);
    G.fillStyle = 'rgba(10,24,34,.76)'; G.fillRect(0, 0, W, H);
    if (this.phase === 'lobby') this._drawLobby();
    else if (this.phase === 'wait') this._drawWait();
    else if (this.phase === 'draft') this._drawDraft();
    else if (this.phase === 'prep') this._drawPrep();
  }

  _drawHeader(title, onBack) {
    G.fillStyle = 'rgba(10,24,34,.9)'; G.fillRect(0, 0, W, 42);
    ibtn('bk', 8, 5, 32, 'la-chay', onBack);
    ico(G, 'pvp_dau', 48, 7, 28);
    tx(title, 82, 21, 18.5, GOLD, { f: 'd', max: W - 260 });
    // Huy hiệu trạng thái mạng
    if (this.sess) {
      const st = this.sess.netSt;
      const stTxt = st === 'ai' ? 'Đấu Máy AI' : st === 'online' ? 'Online · ' + this.sess.room : st === 'local' ? 'Cùng Máy · ' + this.sess.room : 'Đang nối · ' + this.sess.room;
      const stCol = st === 'online' || st === 'ai' ? '#2d8a57' : st === 'local' ? '#2b6a78' : '#9c6828';
      const sw = tw_(stTxt, 12.5) + 22;
      rr(W - sw - 10, 8, sw, 26, 13, stCol, '#fff', 1.8);
      tx(stTxt, W - sw / 2 - 10, 21, 12.5, '#fff', { al: 'center' });
    }
  }

  _drawLobby() {
    this._drawHeader('Đấu Trường Online · Ban/Pick 3v3', () => go(S ? new MapScr() : new Title()));
    const pad = 14, top = 50, w = Math.min(W - pad * 2, 900), x = (W - w) / 2, h = H - top - 12;

    // Dải quy tắc công bằng tối đa ở trên cùng
    rr(x, top, w, 40, 12, 'rgba(26,56,66,.92)', GOLD, 2.2);
    tx('CÔNG BẰNG TUYỆT ĐỐI · Full 36/36 Thú Cấp 30 · Đồ Gia Truyền +12 · Duyên & Sưu Tập Max · Hành Trang Ngang Nhau', x + w / 2, top + 20, chuMin(13), '#ffe9a3', { al: 'center', max: w - 20 });

    const y1 = top + 48, h1 = h - 48, gap = 12, lw = Math.floor((w - gap) * .48), rw = w - gap - lw;
    // Cột trái: Thiết lập phòng (Tên, Sân đấu, Luật)
    panel(x, y1, lw, h1);
    let q = y1 + 14;
    tx('Thiết lập kỳ thủ & sân đấu', x + 14, q + 8, 15.5, RED, { f: 'd' }); q += 28;
    // Tên kỳ thủ
    rr(x + 14, q, lw - 28, 36, 10, '#fff6dd', INK, 2);
    tx('Tên:', x + 24, q + 18, 13.5, '#5d4a48');
    tx(this.myName, x + 62, q + 18, 15, INK, { max: lw - 150 });
    btn('p_name', x + lw - 86, q + 4, 68, 28, 'Đổi', () => this._promptName(), { size: 12.5, c: '#2b6a78' });
    q += 44;

    // Chọn sân đấu
    tx('Sân thi đấu:', x + 14, q + 8, 13.5, '#4b3a3c'); q += 22;
    const sw = (lw - 28 - 4 * 4) / 5;
    PVP_SCENES.forEach((sc, i) => {
      const sx = x + 14 + i * (sw + 4), on = this.scIdx === i;
      rr(sx, q, sw, 28, 8, on ? RED : '#ecdcb8', on ? GOLD : INK, on ? 2.4 : 1.6);
      tx(sc.ten.replace('Sân ', ''), sx + sw / 2, q + 14, 11.5, on ? '#fff' : INK, { al: 'center', max: sw - 6 });
      zone('psc' + i, sx, q, sw, 28, () => { this.scIdx = i; });
    });
    q += 38;

    // Chọn luật thời tiết
    tx('Luật thời tiết:', x + 14, q + 8, 13.5, '#4b3a3c'); q += 22;
    const luatLabel = this.luatIdx === -1 ? 'Không luật (Chuẩn giải đấu)' : this.luatIdx === -2 ? 'Ngẫu nhiên khi vào trận' : LUAT[this.luatIdx].ten + ': ' + LUAT[this.luatIdx].mo;
    rr(x + 14, q, lw - 28, 36, 10, '#fff6dd', INK, 2);
    tx(luatLabel, x + 24, q + 18, 13, INK, { max: lw - 108 });
    btn('p_luat', x + lw - 84, q + 4, 66, 28, 'Đổi', () => {
      this.luatIdx = this.luatIdx >= LUAT.length - 1 ? -1 : this.luatIdx === -1 ? -2 : this.luatIdx + 1;
    }, { size: 12.5, c: '#5b3f8c' });
    q += 46;

    // Thể thức Ban/Pick
    if (y1 + h1 - q > 42) {
      rr(x + 14, q, lw - 28, Math.min(72, y1 + h1 - q - 10), 10, '#efe1c0', '#c9a66b', 1.8);
      tx('Thể thức Ban/Pick 3v3:', x + 24, q + 15, 13.5, RED);
      para('Mỗi bên cấm 2 thú (ABBA) -> chọn luân phiên 3 thú không trùng (ABBAAB) -> chọn nhánh tiến hoá, bộ đồ +12 & hành trang -> Đấu 3D/2D!', x + 24, q + 26, lw - 48, 12.2, '#4b3a3c', { lh: 16 });
    }

    // Cột phải: 3 nút vào trận ngay
    const rx = x + lw + gap;
    panel(rx, y1, rw, h1);
    const bh = clamp((h1 - 48) / 3, 52, 74);
    let ry = y1 + 14;
    btn('p_host', rx + 16, ry, rw - 32, bh, 'Tạo Phòng Online', () => this._startHost(), { c: RED, size: 18, f: 'd', k: 'pvp_dau', chu: 1, is: 28 });
    ry += bh + 10;
    btn('p_join', rx + 16, ry, rw - 32, bh, 'Vào Phòng Bằng Mã', () => this._promptJoin(), { c: '#2b6a78', size: 17.5, f: 'd', k: 'choi', chu: 1, is: 24 });
    ry += bh + 10;
    btn('p_ai', rx + 16, ry, rw - 32, bh, 'Tập Ban/Pick Với Máy', () => this.startVsAi(), { c: '#3d8b57', size: 17.5, f: 'd', k: 'danh', chu: 1, is: 24 });
  }

  _drawWait() {
    const isHost = this.sess && this.sess.role === 'host';
    this._drawHeader(isHost ? 'Phòng Online · Đang chờ đối thủ' : 'Đang kết nối vào phòng...', () => this.leaveRoom());
    const w = Math.min(W - 32, 560), h = Math.min(H - 80, 270), x = (W - w) / 2, y = 46 + (H - 54 - h) / 2;
    panel(x, y, w, h);
    tx(isHost ? 'Gửi mã phòng này cho bạn bè để cùng vào:' : 'Đang tìm chủ phòng ' + this.sess.room + '...', x + w / 2, y + 32, 15.5, '#4b3a3c', { al: 'center', max: w - 30 });
    // Khung mã phòng cỡ lớn
    rr(x + w / 2 - 140, y + 54, 280, 62, 14, '#17363f', GOLD, 3.2);
    tx(this.sess.room, x + w / 2, y + 85, 34, '#ffe9a3', { f: 'd', al: 'center' });
    const dots = '.'.repeat(1 + (Math.floor(this.t / 450) % 3));
    const stDesc = this.sess.netSt === 'online'
      ? (isHost ? 'Máy chủ Online sẵn sàng · Đang chờ đối thủ vào' + dots : 'Đã kết nối Online · Đang gõ cửa phòng' + dots)
      : 'Đang kết nối mạng (cùng máy 2 tab vào ngay lập tức)' + dots;
    tx(stDesc, x + w / 2, y + 136, 13.5, '#2d6b4f', { al: 'center', max: w - 28 });

    if (isHost) {
      const bw = (w - 48) / 2;
      btn('p_cp', x + 18, y + 160, bw, 44, 'Chép Mã Phòng', () => this._copyText(this.sess.room, 'Đã chép mã phòng ' + this.sess.room), { c: '#2b6a78', size: 15 });
      const link = (typeof location !== 'undefined' ? location.href.split('?')[0].split('#')[0] : '') + '?pvp=' + this.sess.room;
      btn('p_lk', x + 30 + bw, y + 160, bw, 44, 'Chép Link Mời', () => this._copyText(link, 'Đã chép link mời! Gửi link là bạn bè tự vào phòng'), { c: '#c98412', size: 15 });
    }
    btn('p_cancel', x + w / 2 - 100, y + h - 52, 200, 40, 'Huỷ phòng', () => this.leaveRoom(), { c: '#7b6a5c', size: 14.5 });
    nudge(250);
  }

  _drawDraft() {
    const d = this.draft, st = PVP_SEQ[d.step];
    if (!st) return;
    const ms = this.sess.mySide, os = 1 - ms, myTurn = st.s === ms;
    const sec = Math.max(0, Math.ceil((d.deadline - Date.now()) / 1000));
    if (sec <= 0 && myTurn) {
      const used = this._usedSet(), autoId = (!used.has(this.selId) && this.selId) || SP_IDS.find(id => !used.has(id));
      if (autoId) this._applyStep(autoId, true);
      return;
    }
    nudge(250);
    this._drawHeader('Cấm / Chọn 3v3', () => ask('Rời phòng Cấm/Chọn?', 'Trận sẽ bị huỷ nếu bạn rời phòng bây giờ.', 'Rời phòng', () => this.leaveRoom()));

    // Dải thông báo lượt hiện tại ở giữa thanh trên
    const turnTxt = (myTurn ? 'LƯỢT BẠN ' : `LƯỢT ${this.sess.oppName.toUpperCase()} `) + (st.act === 'ban' ? 'CẤM' : 'CHỌN') + ` · ${sec}s`;
    const tBg = st.act === 'ban' ? '#8e2320' : myTurn ? '#247a4c' : '#2b5560';
    const tw0 = clamp(tw_(turnTxt, 14.5) + 34, 180, Math.max(200, W - 360));
    rr(W / 2 - tw0 / 2, 5, tw0, 32, 16, tBg, myTurn ? GOLD : '#fff', 2.4);
    tx(turnTxt, W / 2, 21, 14.5, myTurn ? '#ffe9a3' : '#fff', { al: 'center', max: tw0 - 16 });

    const top = 48, botH = 54, mainH = H - top - botH - 6;
    const sideW = clamp(Math.round(W * .165), 118, 158);
    const gx = sideW + 14, gw = W - (sideW + 14) * 2;

    // 2 cột trái/phải: Đội Bạn (trái) & Đội Đối Thủ (phải)
    const drawSide = (sx, side, label, col) => {
      rr(sx, top, sideW, mainH, 12, 'rgba(18,34,44,.88)', col, 2.5);
      tx(label, sx + sideW / 2, top + 14, 13, col, { al: 'center', max: sideW - 10 });
      // 2 ô Cấm nhỏ ở đầu cột
      const bz = 26, bx0 = sx + sideW / 2 - bz - 4;
      tx('Cấm:', sx + 8, top + 36, 11.5, '#ff9a8a');
      for (let i = 0; i < 2; i++) {
        const bx = bx0 + 14 + i * (bz + 6), by = top + 24, bid = d.bans[side][i];
        rr(bx, by, bz, bz, 6, '#3a1a22', '#d8573f', 1.8);
        if (bid) {
          mat(bid, SPECIES[bid].mot ? 0 : 1, bx + 2, by + 2, bz - 4, { lw: 1.5, toi: 1 });
          G.strokeStyle = '#ff4050'; G.lineWidth = 2.6; G.beginPath(); G.moveTo(bx + 3, by + 3); G.lineTo(bx + bz - 3, by + bz - 3); G.moveTo(bx + bz - 3, by + 3); G.lineTo(bx + 3, by + bz - 3); G.stroke();
        }
      }
      // 3 ô Chọn lớn (dùng khung thẻ thú chuẩn thuCard)
      const py0 = top + 56, ph = (mainH - 64) / 3 - 4;
      for (let i = 0; i < 3; i++) {
        const py = py0 + i * (ph + 4), pid = d.picks[side][i];
        const activeSlot = st.act === 'pick' && st.s === side && d.picks[side].length === i;
        rr(sx + 6, py, sideW - 12, ph, 10, pid ? 'rgba(24,48,58,.92)' : activeSlot ? 'rgba(240,180,46,.22)' : 'rgba(255,255,255,.08)', activeSlot ? GOLD : pid ? col : 'rgba(255,255,255,.22)', activeSlot ? 2.8 : 1.8);
        if (pid) {
          const evo = SPECIES[pid].mot ? 0 : 1;
          const th = Math.min(ph - 14, 66), tw = Math.min(sideW * .46, th / 1.15);
          const cx = sx + 12, cy = py + (ph - th) / 2 + 4;
          thuCard(cx, cy, tw, th, { id: pid, lv: LV_CAP, evo }, { dong: 1, lc: 0, vt: 0 });
          const tx0 = cx + tw + 8, trw = sx + sideW - 10 - tx0;
          const vt = VAI_TRO[vaiTroOf(pid, evo)];
          if (vt && trw >= 34) {
            ico(G, vtBT(vaiTroOf(pid, evo)), tx0, py + ph * .22, 16);
            tx(vt.ten, tx0 + 18, py + ph * .22 + 8, 11, '#f3e2b8', { max: Math.max(18, trw - 18) });
          }
          bh('{luc}' + pvpCardPower(pid, evo), tx0, py + ph * .68, 11.5, '#ffe9a3', { max: Math.max(24, trw), goi: 0 });
        } else {
          tx(activeSlot ? 'Đang chọn...' : `Vị trí ${i + 1}`, sx + sideW / 2, py + ph / 2, 12, activeSlot ? '#ffe9a3' : 'rgba(255,255,255,.45)', { al: 'center' });
        }
      }
    };
    drawSide(8, ms, this.sess.myName + ' (Bạn)', '#52b8f5');
    drawSide(W - sideW - 8, os, this.sess.oppName, '#ff7a66');

    // Bộ lọc hệ nhỏ gọn ở đầu lưới giữa
    const fH = 26, els = ['', ...heCo()], fw = Math.min(34, (gw - 4) / els.length - 2);
    els.forEach((e, i) => {
      const fx = gx + i * (fw + 2), on = this.filterEl === e;
      rr(fx, top, fw, fH, 7, on ? GOLD : 'rgba(20,42,52,.88)', on ? INK : 'rgba(255,255,255,.22)', 1.6);
      if (!e) tx('All', fx + fw / 2, top + fH / 2, 11.5, on ? INK : '#fff', { al: 'center' });
      else ico(G, e, fx + (fw - 18) / 2, top + 4, 18);
      zone('pf' + i, fx, top, fw, fH, () => { this.filterEl = e; this.scGrid.y = 0; });
    });

    // Lưới 36 thú ở giữa — dùng đúng khung thẻ thú chuẩn thuCard như mục Thú!
    const gy = top + fH + 6, gh = mainH - fH - 6;
    const list = SP_IDS.filter(id => !this.filterEl || SPECIES[id].el === this.filterEl || SPECIES[id].el2 === this.filterEl);
    const padX = 10, padTop = 14, gp = 10;
    const cols = clamp(Math.floor((gw - padX * 2 + gp) / 106), 4, 6);
    const cw = (gw - padX * 2 - (cols - 1) * gp) / cols, ch = cw * 1.16;
    const rg = Math.max(16, Math.round(cw * .12));
    const fullH = padTop + Math.ceil(list.length / cols) * (ch + rg) + 12;
    const bansAll = new Set([...d.bans[0], ...d.bans[1]]);
    const p0Set = new Set(d.picks[ms]), p1Set = new Set(d.picks[os]);
    scrollBox(this.scGrid, gx, gy, gw, gh, fullH, () => {
      const vyA = this.scGrid.y - 24, vyB = this.scGrid.y + gh + 24;
      list.forEach((id, idx) => {
        const rx = padX + (idx % cols) * (cw + gp), ry = padTop + Math.floor(idx / cols) * (ch + rg);
        const cx = gx + rx, cy = gy + ry;
        const banned = bansAll.has(id), isMy = p0Set.has(id), isOpp = p1Set.has(id), taken = banned || isMy || isOpp;
        const on = this.selId === id && !taken;
        const evo0 = SPECIES[id].mot ? 0 : 1;
        zone('pg_' + id, cx, cy, cw, ch, () => {
          if (taken) return;
          if (this.selId === id && myTurn) return this._applyStep(id, true);
          this.selId = id; sfx('tap', { v: .4 });
        });
        if (ry + ch < vyA || ry > vyB) return;
        thuCard(cx, cy, cw, ch, { id, lv: LV_CAP, evo: evo0 }, {
          dong: !taken,
          lc: pvpCardPower(id, evo0),
          glow: on ? GOLD : null,
          dark: taken ? .58 : 0,
        });
        if (banned) {
          rr(cx + 8, cy + ch * .36, cw - 16, 22, 7, 'rgba(142,35,32,.94)', '#fff', 1.8);
          tx('CẤM', cx + cw / 2, cy + ch * .36 + 11, 12.5, '#fff', { f: 'd', al: 'center' });
        } else if (isMy || isOpp) {
          rr(cx + 8, cy + ch * .36, cw - 16, 22, 7, isMy ? 'rgba(38,118,176,.94)' : 'rgba(176,54,42,.94)', '#fff', 1.8);
          tx(isMy ? 'BẠN' : 'ĐỊCH', cx + cw / 2, cy + ch * .36 + 11, 12.5, '#fff', { f: 'd', al: 'center' });
        }
      });
    });

    // Thanh đáy: Xem nhanh thú đang chọn + Nút Xác nhận Cấm/Chọn
    const by = H - botH;
    G.fillStyle = 'rgba(12,26,34,.94)'; G.fillRect(0, by, W, botH);
    const sid = this.selId, sp = SPECIES[sid], sevo = sp ? (sp.mot ? 0 : 1) : 0;
    if (sp) {
      thuCard(12, by + 4, 42, 46, { id: sid, lv: 0, evo: sevo }, { bare: 1, lc: 0, vt: 0, el: 0 });
      tx(tenThu(sid, sevo), 64, by + 18, 15.5, '#ffe9a3', { f: 'd', max: 200 });
      const vt = VAI_TRO[vaiTroOf(sid, sevo)];
      tx(`${EL[sp.el].ten}${sp.el2 ? '/' + EL[sp.el2].ten : ''} · ${vt ? vt.ten : ''} · Lv 30`, 64, by + 37, 12.5, '#cde8e6', { max: 260 });
      btn('p_info', Math.min(W - 290, 326), by + 9, 86, 36, 'Chi tiết', () => this._moChiTiet(sid), { c: '#2b6a78', size: 13 });
    }
    const used = this._usedSet(), canLock = myTurn && sid && !used.has(sid);
    btn('p_lock', W - 196, by + 6, 184, 42, myTurn ? (st.act === 'ban' ? 'Xác nhận CẤM' : 'Xác nhận CHỌN') : 'Đang chờ đối thủ...', () => {
      if (canLock) this._applyStep(sid, true);
    }, { c: st.act === 'ban' ? RED : '#2d8a57', size: 15, f: 'd', dis: !canLock });
  }

  _moChiTiet(id, evoOpt) {
    const sp = SPECIES[id], evo = evoOpt != null ? evoOpt : (sp.mot ? 0 : 1), nt = netOf(id, evo), kn = knOf(id, evo), s = statsOf(id, LV_CAP, evo, pvpGearsOf(pvpDefaultPick(id).bo, pvpDefaultPick(id).aoMain), sucCua(pvpMaxSave(), id, 1).them, suuTong(pvpMaxSave()));
    openModal(sheet(Math.min(720, W - 24), 340, tenThu(id, evo) + ' (Lv 30 · Đồ +12)', (x, y, w, h) => {
      thuCard(x + 18, y + 52, 82, 95, { id, lv: LV_CAP, evo }, { dong: 1, lc: pvpCardPower(id, evo) });
      tx(`Máu ${s.hp} · Công ${s.atk} · Phép ${s.mag}`, x + 112, y + 66, 14, INK);
      tx(`Giáp ${s.def} · Kháng ${s.res} · Tốc ${s.spd} · Chí ${s.crit}%`, x + 112, y + 88, 14, '#2d6b4f');
      para(`Bị động ${nt.ten}: ${lc(netMo(id, evo, 0))}`, x + 112, y + 104, w - 128, 13, '#4b3a3c');
      const kw = (w - 40) / 2, kh = 76;
      kn.forEach((k, i) => {
        const kx = x + 16 + (i % 2) * (kw + 8), ky = y + 158 + Math.floor(i / 2) * (kh + 8);
        theKN(kx, ky, kw, kh, k, sp.el, i, {});
        zone('pkd' + i, kx, ky, kw, kh, () => moKN(k, sp.el, i, s));
      });
    }));
  }

  _drawPrep() {
    const sec = Math.max(0, Math.ceil((this.prepDeadline - Date.now()) / 1000));
    if (sec <= 0 && !this.myReady) {
      this.myReady = true;
      if (this.sess.vsAi) return this._hostLaunch();
      this._syncPrep();
      if (this.sess.role === 'host') return this._hostLaunch();
    }
    nudge(250);
    this._drawHeader(`Chuẩn Bị Đội Hình (Đồ Gia Truyền +12) · ${sec}s`, () => ask('Rời phòng?', 'Trận sẽ bị huỷ.', 'Rời phòng', () => this.leaveRoom()));

    const pad = 10, top = 48, botH = 54, h = H - top - botH - 6;
    const rw = clamp(Math.round(W * .30), 236, 290), lw = W - rw - pad * 3;
    const cw = (lw - 16) / 3;

    // 3 thẻ thú của bạn: chọn Nhánh 1/2, Bộ đồ +12, Áo chính, Đổi chỗ
    this.myLoad.picks.forEach((pk, idx) => {
      const cx = pad + idx * (cw + 8), cy = top;
      panel(cx, cy, cw, h);
      const sp = SPECIES[pk.id], gs = pvpGearsOf(pk.bo, pk.aoMain);
      const st = statsOf(pk.id, LV_CAP, pk.evo, gs, sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      const lc = lucChien(pvpUnitSpec(pk), sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      tx(CHO_TEN[idx], cx + 10, cy + 12, 12, '#5d4a48');
      const th = Math.min(112, Math.max(82, h - 174)), tw = Math.min(cw - 24, th / 1.15);
      const tx0 = cx + (cw - tw) / 2, ty0 = cy + 32;
      thuCard(tx0, ty0, tw, th, { id: pk.id, lv: LV_CAP, evo: pk.evo }, { dong: 1, lc });
      zone('pinfo' + idx, tx0, ty0, tw, th, () => this._moChiTiet(pk.id, pk.evo), { ten: tenThu(pk.id, pk.evo), cau: 'Chạm xem chiêu thức nhánh này' });
      tx(`HP ${st.hp} · Tốc ${st.spd}`, cx + cw / 2, ty0 + th + 13, 11.5, '#2d6b4f', { al: 'center', max: cw - 12 });

      let q = ty0 + th + 24;
      const bw = cw - 20;
      // Nút đổi nhánh tiến hoá (nếu có 2 nhánh)
      if (!sp.mot) {
        btn('pev' + idx, cx + 10, q, bw, 28, `Nhánh ${pk.evo} · Đổi nhánh ⇄`, () => {
          if (this.myReady) return;
          pk.evo = pk.evo === 1 ? 2 : 1; this._syncPrep(); sfx('chon');
        }, { c: pk.evo === 1 ? '#2b6a78' : '#7a3c8c', size: 11.5 });
      } else {
        rr(cx + 10, q, bw, 28, 8, '#e3d8be', '#b5a27a', 1.5);
        tx('1 dạng tối đa (Lv 30)', cx + cw / 2, q + 14, 11.5, '#6b5a4e', { al: 'center' });
      }
      q += 33;
      // Nút chọn Bộ Trang Bị Gia Truyền +12
      const setObj = SETS[pk.bo];
      btn('pbo' + idx, cx + 10, q, bw, 30, `Bộ ${setObj.ten} +12`, () => {
        if (this.myReady) return;
        const ni = (PVP_SET_IDS.indexOf(pk.bo) + 1) % PVP_SET_IDS.length;
        pk.bo = PVP_SET_IDS[ni]; this._syncPrep(); sfx('deo');
      }, { c: setObj.c, size: 12 });
      q += 35;
      // Nút đổi dòng chính Áo (Máu vs Giáp/Kháng) + đổi vị trí
      const half = (bw - 6) / 2;
      btn('pao' + idx, cx + 10, q, half, 26, pk.aoMain === 'mau' ? 'Áo: Máu' : 'Áo: Thủ', () => {
        if (this.myReady) return;
        pk.aoMain = pk.aoMain === 'mau' ? 'thu' : 'mau'; this._syncPrep(); sfx('tap');
      }, { c: '#6e523a', size: 11.5 });
      btn('psw' + idx, cx + 16 + half, q, half, 26, idx < 2 ? 'Đổi phải ▶' : '◀ Đổi giữa', () => {
        if (this.myReady) return;
        const j = idx < 2 ? idx + 1 : 1;
        [this.myLoad.picks[idx], this.myLoad.picks[j]] = [this.myLoad.picks[j], this.myLoad.picks[idx]];
        this._syncPrep(); sfx('chon');
      }, { c: '#4b5c66', size: 11.5 });
    });

    // Cột phải: Hành Trang (1 Bảo Vật + 3 Quà Quê) + Đội hình Đối thủ
    const rx = pad * 2 + lw;
    panel(rx, top, rw, h);
    let q = top + 12;
    tx('Bảo vật làng (chọn 1)', rx + 12, q + 7, 13.5, RED); q += 22;
    const bsz = (rw - 24 - 16) / 5;
    B_IDS.forEach((bk, i) => {
      const bx = rx + 12 + i * (bsz + 4), on = this.myLoad.bau === bk;
      rr(bx, q, bsz, bsz, 9, on ? '#ffe9a3' : '#ecdcb8', on ? RED : INK, on ? 2.6 : 1.6);
      ico(G, bk, bx + 4, q + 4, bsz - 8);
      zone('pbau' + i, bx, q, bsz, bsz, () => { if (this.myReady) return; this.myLoad.bau = bk; this._syncPrep(); sfx('chon'); }, { ten: BAU[bk].ten, cau: moHT(BAU[bk]) });
    });
    q += bsz + 6;
    const bObj = BAU[this.myLoad.bau];
    tx(bObj.ten, rx + 12, q + 6, 12, '#7a3a10', { max: rw - 24 }); q += 16;
    const bl = lines(moHT(bObj), rw - 24, 11).slice(0, 2);
    bl.forEach(ln => { tx(ln, rx + 12, q + 5, 11, '#4b3a3c', { max: rw - 24 }); q += 14; });
    q += 5;

    tx('Túi Quà Quê (3 ô · chạm để đổi)', rx + 12, q + 7, 13, RED); q += 20;
    const qw = (rw - 24 - 12) / 3;
    for (let i = 0; i < 3; i++) {
      const qk = this.myLoad.qua[i], qx = rx + 12 + i * (qw + 6);
      rr(qx, q, qw, 50, 10, '#fff6dd', INK, 2);
      ico(G, qk, qx + (qw - 26) / 2, q + 4, 26);
      tx(QUA[qk].ten, qx + qw / 2, q + 40, 10.5, INK, { al: 'center', max: qw - 6 });
      zone('pqua' + i, qx, q, qw, 50, () => {
        if (this.myReady) return;
        const ni = (Q_IDS.indexOf(qk) + 1) % Q_IDS.length;
        this.myLoad.qua[i] = Q_IDS[ni]; this._syncPrep(); sfx('tap');
      }, { ten: QUA[qk].ten, cau: moHT(QUA[qk]) });
    }
    q += 58;

    // Đội hình đối thủ (dùng khung thẻ thú chuẩn)
    tx(`Đối thủ: ${this.sess.oppName} (${this.oppReady ? 'Đã sẵn sàng' : 'Đang chỉnh...'})`, rx + 12, q + 7, 12, this.oppReady ? '#2d7a47' : '#8e2320', { max: rw - 24 });
    q += 22;
    const oh = Math.min(58, Math.max(38, top + h - q - 10)), ow = Math.min((rw - 44) / 3, oh / 1.15);
    this.draft.picks[1 - this.sess.mySide].forEach((oid, i) => {
      const ox = rx + 16 + i * (ow + 12);
      thuCard(ox, q + 4, ow, oh, { id: oid, lv: 0, evo: SPECIES[oid].mot ? 0 : 1 }, { lc: 0, vt: 0 });
    });

    // Thanh đáy: nút Sẵn Sàng
    const by = H - botH;
    G.fillStyle = 'rgba(12,26,34,.94)'; G.fillRect(0, by, W, botH);
    tx(this.myReady ? (this.oppReady ? 'Đang vào sân đấu...' : 'Đã sẵn sàng! Chờ đối thủ bấm Sẵn Sàng...') : 'Chỉnh nhánh, bộ đồ +12 & hành trang rồi bấm Sẵn Sàng!', 16, by + botH / 2, 13.5, '#ffe9a3', { max: W - 230 });
    btn('p_ready', W - 208, by + 6, 196, 42, this.myReady ? 'Huỷ Sẵn Sàng' : 'SẴN SÀNG!', () => this.toggleReady(), { c: this.myReady ? '#7b6a5c' : '#2d8a57', size: 16, f: 'd' });
  }
}

// ===== Màn Kết Quả Đấu Online (không sửa bản lưu PvE S) =====
class PvpResult {
  constructor(sess, b, T) {
    this.name = 'pvp_result';
    this.sess = sess; this.b = b; this.T = T;
    this.win = !!sess.forfeitWin || (b.over === 1 && sess.mySide === 0) || (b.over === 2 && sess.mySide === 1);
    this.nk = { mo: false, day: 0, ct: S ? S.opt.ct !== 0 : true, at: 0, sc: { y: 0 } };
    this.t = 0;
    if (this.win) sfx('thuong', { tre: .3, nhanh: 1.12 });
    if (sess && !sess.vsAi) {
      sess.onEvent = m => {
        if (m.t === 'rematch') {
          const ps = new PvpScr({ phase: 'draft', sess });
          ps.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
          ps._pickDefaultSel();
          go(ps);
          toast('Đối thủ đã mở ván Cấm/Chọn mới!');
        }
      };
    }
  }
  rematch() {
    if (this.sess.vsAi) {
      const ps = new PvpScr();
      ps.scIdx = Math.max(0, PVP_SCENES.findIndex(x => x.id === this.sess.sc));
      ps.luatIdx = this.sess.luatIdx;
      ps.startVsAi();
      return go(ps);
    }
    this.sess.send({ t: 'rematch' });
    const ps = new PvpScr({ phase: 'draft', sess: this.sess });
    ps.draft.deadline = Date.now() + PVP_BAN_SEC * 1000;
    ps._pickDefaultSel();
    go(ps);
  }
  draw(dt) {
    this.t += dt;
    drawScene(G, this.T.sc || 'da0', 0, 0, W, H);
    G.fillStyle = 'rgba(10,24,34,.74)'; G.fillRect(0, 0, W, H);
    if (this.win && typeof vePhaoThang === 'function') vePhaoThang(dt, this);
    const w = Math.min(W - 24, 760), h = Math.min(H - 126, 260), x = (W - w) / 2, y = 66;
    tx(this.win ? 'CHIẾN THẮNG!' : 'THẤT BẠI', W / 2, 34, 34, this.win ? GOLD : '#d7dde0', { f: 'd', al: 'center', out: INK, ow: 8 });
    panel(x, y, w, h);
    tx(`${this.sess.myName}  vs  ${this.sess.oppName}  ·  ${this.b.luotSo} lượt`, x + w / 2, y + 24, 15.5, RED, { f: 'd', al: 'center' });
    const drawTeam = (side, tx0, tw1, label, col) => {
      tx(label, tx0 + tw1 / 2, y + 50, 13.5, col, { al: 'center' });
      const us = this.b.units.filter(u => u.side === side), cw = Math.min(82, (tw1 - 28) / 3), ch = cw * 1.16;
      us.forEach((u, i) => {
        const ux = tx0 + (tw1 - us.length * (cw + 10) + 10) / 2 + i * (cw + 10), uy = y + 66;
        thuCard(ux, uy, cw, ch, { id: u.id, lv: LV_CAP, evo: u.evo }, { dong: u.hp > 0, lc: 0, vt: 0, dark: u.hp <= 0 ? .58 : 0 });
        tx(u.hp > 0 ? `${u.hp}/${u.max}` : 'Gục', ux + cw / 2, uy + ch + 14, 11.5, u.hp > 0 ? '#2d6b4f' : '#8e2320', { al: 'center' });
      });
    };
    const hw = w / 2 - 12;
    drawTeam(this.sess.mySide, x + 8, hw, this.sess.myName + ' (Bạn)', '#276497');
    drawTeam(1 - this.sess.mySide, x + w / 2 + 4, hw, this.sess.oppName, '#a83a28');
    G.fillStyle = 'rgba(42,24,32,.18)'; G.fillRect(x + w / 2 - 1, y + 48, 2, h - 62);

    const by = H - 58, bw = (w - 24) / 3;
    btn('pr_nk', x, by, bw, 46, 'Nhật ký trận', () => { this.nk.mo = true; }, { c: '#7b6a5c', k: 'nk', size: 15 });
    btn('pr_re', x + bw + 12, by, bw, 46, 'Đấu Lại (Ban/Pick)', () => this.rematch(), { c: RED, k: 'lai', size: 15, f: 'd' });
    btn('pr_out', x + (bw + 12) * 2, by, bw, 46, 'Về Đảo', () => { this.sess.destroy(); go(S ? new MapScr() : new Title()); }, { c: '#2b6a78', k: 'vui', size: 15 });
    if (this.nk.mo && this.b) Fight.prototype.drawLog.call(this);
  }
}
