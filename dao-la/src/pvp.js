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
const PVP_SLOTS = ['vong', 'ao', 'guoc'];
const PVP_SUB_PTS = 3; // 3 mốc cường hoá dòng phụ (+6, +9, +12) trên đồ Bậc 4 Gia Truyền +12
const PVP_BAN_SEC = 30, PVP_PREP_SEC = 75;
const PVP_LINE_IC = { cong: 'cong', mau: 'tim', thu: 'giap', toc: 'toc', chi: 'sao' };
const PVP_PRESETS = [
  { id: 'spd', ten: 'Tốc tối đa', c: '#2b7a72', bo: 'bac', ao: 'thu', uu: ['toc', 'chi', 'cong', 'thu', 'mau'] },
  { id: 'atk', ten: 'Sát thương', c: '#b83c24', bo: 'rom', ao: 'mau', uu: ['cong', 'chi', 'toc', 'mau', 'thu'] },
  { id: 'tnk', ten: 'Chống chịu', c: '#8b5a2b', bo: 'gom', ao: 'thu', uu: ['mau', 'thu', 'toc', 'cong', 'chi'] },
  { id: 'eff', ten: 'Hiệu ứng',   c: '#4e6fa8', bo: 'suong', ao: 'mau', uu: ['toc', 'cong', 'mau', 'thu', 'chi'] },
];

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
// Tạo món đồ Bậc 4 Gia Truyền +12 với 4 dòng phụ tối đa + phân bổ 3 điểm cường hoá xác định (0 chênh lệch RNG)
function pvpSubKeys(main) {
  return Object.keys(LINE).filter(k => k !== main).slice(0, SUB_CAP);
}
function pvpNormPt(main, ptObj) {
  const ks = pvpSubKeys(main), out = {};
  for (const k of ks) out[k] = 0;
  let used = 0;
  if (ptObj) {
    for (const k of ks) {
      const n = Math.max(0, Math.min(PVP_SUB_PTS - used, Math.floor(+ptObj[k] || 0)));
      out[k] = n; used += n;
    }
  }
  return out;
}
function pvpMakePt(main, uu) {
  const ks = pvpSubKeys(main), out = {};
  for (const k of ks) out[k] = 0;
  const order = (uu || ['toc', 'cong', 'chi', 'mau', 'thu']).filter(k => ks.includes(k));
  if (order.length >= 2) { out[order[0]] = 2; out[order[1]] = 1; }
  else if (order.length === 1) out[order[0]] = PVP_SUB_PTS;
  return out;
}
function pvpMaxGear(o, bo, mainOpt, ptObj) {
  const mains = SLOT[o].mains;
  const main = mains.includes(mainOpt) ? mainOpt : mains[0];
  const ks = pvpSubKeys(main);
  const pt = pvpNormPt(main, ptObj);
  // Bậc 4 +0 khởi đầu tối đa 0.8 * b cho mỗi dòng phụ; mỗi điểm cường hoá (+6/+9/+12) cộng thêm đúng 0.5 * b
  const sub = ks.map(k => [k, Math.round(LINE[k].b * (0.8 + 0.5 * (pt[k] || 0)) * 10) / 10]);
  return { id: 0, o, bo: SETS[bo] ? bo : 'rom', q: QUAL_MAX, lv: GEAR_CAP, main, sub, m: Math.floor(GEAR_CAP / GEAR_MOC) };
}
function pvpEnsurePickGear(pk) {
  const bo = SETS[pk.bo] ? pk.bo : 'rom';
  const aoMain = pk.aoMain === 'thu' ? 'thu' : 'mau';
  if (!pk.g || typeof pk.g !== 'object') {
    const vt = vaiTroOf(pk.id, pk.evo);
    const uu = vt === 'lachan' ? ['mau', 'thu', 'toc'] : vt === 'tieplua' ? ['toc', 'mau', 'thu'] : vt === 'chamdan' ? ['mau', 'thu', 'cong'] : ['cong', 'chi', 'toc'];
    pk.g = {
      vong: { bo, main: 'cong', pt: pvpMakePt('cong', uu) },
      ao:   { bo, main: aoMain, pt: pvpMakePt(aoMain, uu) },
      guoc: { bo, main: 'toc',  pt: pvpMakePt('toc', uu) },
    };
  }
  for (const o of PVP_SLOTS) {
    const cur = pk.g[o] && typeof pk.g[o] === 'object' ? pk.g[o] : (pk.g[o] = {});
    const mains = SLOT[o].mains;
    cur.bo = SETS[cur.bo] ? cur.bo : bo;
    cur.main = mains.includes(cur.main) ? cur.main : (o === 'ao' ? aoMain : mains[0]);
    if (!cur.pt || typeof cur.pt !== 'object') cur.pt = pvpNormPt(cur.main, null);
    else {
      const norm = pvpNormPt(cur.main, cur.pt);
      for (const k of Object.keys(cur.pt)) if (!(k in norm)) delete cur.pt[k];
      for (const k of Object.keys(norm)) cur.pt[k] = norm[k];
    }
  }
  pk.bo = pk.g.vong.bo;
  pk.aoMain = pk.g.ao.main;
  return pk.g;
}
function pvpGearsOf(boOrPk, aoMain) {
  if (boOrPk && typeof boOrPk === 'object') {
    const g = pvpEnsurePickGear(boOrPk);
    return PVP_SLOTS.map(o => pvpMaxGear(o, g[o].bo, g[o].main, g[o].pt));
  }
  return [
    pvpMaxGear('vong', boOrPk, 'cong', { toc: 1, chi: 2 }),
    pvpMaxGear('ao', boOrPk, aoMain || 'mau', { cong: 1, toc: 1, chi: 1 }),
    pvpMaxGear('guoc', boOrPk, 'toc', { cong: 1, chi: 2 }),
  ];
}
function pvpApplyPreset(pk, pre) {
  const g = pvpEnsurePickGear(pk);
  for (const o of PVP_SLOTS) {
    const main = o === 'ao' ? pre.ao : SLOT[o].mains[0];
    g[o] = { bo: pre.bo, main, pt: pvpMakePt(main, pre.uu) };
  }
  pk.bo = pre.bo; pk.aoMain = pre.ao;
}
function pvpSetSummary(pk) {
  const g = pvpEnsurePickGear(pk), cnt = {};
  for (const o of PVP_SLOTS) cnt[g[o].bo] = (cnt[g[o].bo] || 0) + 1;
  const ent = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
  if (ent[0][1] === 3) return `3/3 ${SETS[ent[0][0]].ten}`;
  if (ent[0][1] === 2) return `2 ${SETS[ent[0][0]].ten} + 1 ${SETS[ent[1][0]].ten}`;
  return '3 món khác bộ';
}
function pvpDefaultPick(id) {
  const sp = SPECIES[id], evo = sp.mot ? 0 : 1;
  const vt = vaiTroOf(id, evo);
  const bo = vt === 'lachan' ? 'gom' : vt === 'phadam' ? 'suong' : vt === 'chamdan' ? 'luavan' : vt === 'tieplua' ? 'bac' : 'rom';
  const aoMain = vt === 'lachan' ? 'thu' : 'mau';
  const pk = { id, evo, bo, aoMain };
  pvpEnsurePickGear(pk);
  return pk;
}
function pvpDefaultLoad(ids) {
  return {
    picks: ids.map(id => pvpDefaultPick(id)),
    bau: 'b_mo',
    qua: ['q_khoai', 'q_omai', 'q_voi'],
  };
}
function pvpUnitSpec(pk) {
  return { id: pk.id, lv: LV_CAP, evo: SPECIES[pk.id].mot ? 0 : (pk.evo === 2 ? 2 : 1), gears: pvpGearsOf(pk) };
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
    dots: null,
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
      const l = heDanh(id, 0), m = l.reduce((a, h) => a + elMul(h, SPECIES[pid].el, SPECIES[pid].el2), 0) / (l.length || 1);
      if (m > 1) sc += 2.2 * m;
      if (khacTot(pid, 0, id)) sc -= 1.2;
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
    this.fromTitle = !!(opt && opt.fromTitle);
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
    if (modals.length) modals.length = 0;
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
    if (onBack) ibtn('bk', 8, 5, 32, 'la-chay', onBack);
    const x0 = onBack ? 48 : 12;
    ico(G, 'pvp_dau', x0, 7, 28);
    tx(title, x0 + 34, 21, 18.5, GOLD, { f: 'd', max: W - (onBack ? 260 : 224) });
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
    const hasFab = !!(S && !this.fromTitle);
    if (hasFab) fab.cur = 'dau';
    this._drawHeader('Đấu Trường Online · Ban/Pick 3v3', hasFab ? null : () => go(this.fromTitle || !S ? new Title() : new MapScr()));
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

    // Cột phải: 3 nút vào trận ngay (chừa trống ô oFab() ở góc dưới phải khi mở từ Menu)
    const rx = x + lw + gap;
    const rh1 = hasFab ? Math.min(h1, oFab().y - 10 - y1) : h1;
    panel(rx, y1, rw, rh1);
    const padB = rh1 < 185 ? 9 : 14, gapB = rh1 < 185 ? 7 : 10;
    const bh = clamp((rh1 - padB * 2 - gapB * 2) / 3, 36, 74);
    const bsz = bh < 50 ? 15.5 : 17.5, bis = Math.min(26, Math.round(bh * .5));
    let ry = y1 + padB;
    btn('p_host', rx + 16, ry, rw - 32, bh, 'Tạo Phòng Online', () => this._startHost(), { c: RED, size: bh < 50 ? 16 : 18, f: 'd', k: 'pvp_dau', chu: 1, is: Math.min(28, bis + 2) });
    ry += bh + gapB;
    btn('p_join', rx + 16, ry, rw - 32, bh, 'Vào Phòng Bằng Mã', () => this._promptJoin(), { c: '#2b6a78', size: bsz, f: 'd', k: 'choi', chu: 1, is: bis });
    ry += bh + gapB;
    btn('p_ai', rx + 16, ry, rw - 32, bh, 'Tập Ban/Pick Với Máy', () => this.startVsAi(), { c: '#3d8b57', size: bsz, f: 'd', k: 'danh', chu: 1, is: bis });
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

    // 3 thẻ thú của bạn: chọn Nhánh 1/2, xem 3 món đồ +12, mở Xưởng Chỉnh Đồ Chi Tiết, Đổi chỗ
    this.myLoad.picks.forEach((pk, idx) => {
      const cx = pad + idx * (cw + 8), cy = top;
      panel(cx, cy, cw, h);
      const sp = SPECIES[pk.id], gs = pvpGearsOf(pk);
      const st = statsOf(pk.id, LV_CAP, pk.evo, gs, sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      const lc = lucChien(pvpUnitSpec(pk), sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      tx(CHO_TEN[idx], cx + 10, cy + 12, 12, '#5d4a48');
      const th = Math.min(104, Math.max(76, h - 186)), tw = Math.min(cw - 24, th / 1.15);
      const tx0 = cx + (cw - tw) / 2, ty0 = cy + 28;
      thuCard(tx0, ty0, tw, th, { id: pk.id, lv: LV_CAP, evo: pk.evo }, { dong: 1, lc });
      zone('pinfo' + idx, tx0, ty0, tw, th, () => this._moChiTiet(pk.id, pk.evo), { ten: tenThu(pk.id, pk.evo), cau: 'Chạm xem chiêu thức nhánh này' });
      tx(`HP ${st.hp} · Tốc ${st.spd} · Chí ${so(st.crit)}%`, cx + cw / 2, ty0 + th + 12, 11, '#2d6b4f', { al: 'center', max: cw - 10 });

      let q = ty0 + th + 22;
      const bw = cw - 20;
      // Nút đổi nhánh tiến hoá (nếu có 2 nhánh)
      if (!sp.mot) {
        btn('pev' + idx, cx + 10, q, bw, 26, `Nhánh ${pk.evo} · Đổi nhánh ⇄`, () => {
          if (this.myReady) return toast('Bỏ Sẵn Sàng để chỉnh tiếp');
          pk.evo = pk.evo === 1 ? 2 : 1; this._syncPrep(); sfx('chon');
        }, { c: pk.evo === 1 ? '#2b6a78' : '#7a3c8c', size: 11.5 });
      } else {
        rr(cx + 10, q, bw, 26, 8, '#e3d8be', '#b5a27a', 1.5);
        tx('1 dạng tối đa (Lv 30)', cx + cw / 2, q + 13, 11, '#6b5a4e', { al: 'center' });
      }
      q += 30;
      // 3 ô trang bị Vòng / Áo / Guốc +12 trực quan — chạm từng món để mở thẳng Xưởng Chỉnh Đồ Chi Tiết!
      const gz = Math.min(36, Math.floor((bw - 12) / 3)), gGap = Math.max(4, Math.floor((bw - gz * 3) / 2));
      const gx0 = cx + 10 + Math.floor((bw - (gz * 3 + gGap * 2)) / 2);
      gs.forEach((gObj, gi) => {
        const ix = gx0 + gi * (gz + gGap);
        if (typeof oDo === 'function') oDo(gObj, ix, q, gz, 0, { mat: 0, sao: 0, r: 8 });
        else rr(ix, q, gz, gz, 8, SETS[gObj.bo].c, INK, 1.8);
        zone('pgs' + idx + '_' + gi, ix, q, gz, gz, () => this._moChinhDo(idx, PVP_SLOTS[gi]), { ten: SLOT[gObj.o].ten + ' ' + SETS[gObj.bo].ten + ' +12', cau: 'Chạm để chỉnh bộ đồ, dòng chính và dòng phụ' });
      });
      q += gz + 12;
      tx(pvpSetSummary(pk), cx + cw / 2, q, 11.5, SETS[pk.g.vong.bo].c, { f: 'b', al: 'center', max: bw });
      q += 11;
      // Nút mở Xưởng Chỉnh Đồ Chi Tiết + Đổi vị trí
      const swW = Math.min(62, Math.floor(bw * .36)), edW = bw - swW - 5;
      btn('pgear' + idx, cx + 10, q, edW, 28, 'Chỉnh Đồ', () => this._moChinhDo(idx, 'vong'), { c: '#c97a16', k: 'bua', size: 11.5, is: 16, chu: 1 });
      btn('psw' + idx, cx + 15 + edW, q, swW, 28, idx < 2 ? 'Đổi ▶' : '◀ Đổi', () => {
        if (this.myReady) return toast('Bỏ Sẵn Sàng để chỉnh tiếp');
        const j = idx < 2 ? idx + 1 : 1;
        [this.myLoad.picks[idx], this.myLoad.picks[j]] = [this.myLoad.picks[j], this.myLoad.picks[idx]];
        this._syncPrep(); sfx('chon');
      }, { c: '#4b5c66', size: 11 });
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
    tx(this.myReady ? (this.oppReady ? 'Đang vào sân đấu...' : 'Đã sẵn sàng! Chờ đối thủ bấm Sẵn Sàng...') : 'Chạm Chỉnh Đồ hoặc từng món đồ để phối bộ 2/3 món & chia điểm dòng phụ!', 16, by + botH / 2, 13.5, '#ffe9a3', { max: W - 230 });
    btn('p_ready', W - 208, by + 6, 196, 42, this.myReady ? 'Huỷ Sẵn Sàng' : 'SẴN SÀNG!', () => this.toggleReady(), { c: this.myReady ? '#7b6a5c' : '#2d8a57', size: 16, f: 'd' });
  }

  // ===== Xưởng Chỉnh Đồ Chi Tiết khi Ban/Pick (phối bộ 2/3 món, dòng chính Áo, chia 3 điểm dòng phụ/món, xem chỉ số & kích bộ trực tiếp) =====
  _moChinhDo(initIdx = 0, initSlot = 'vong') {
    let curIdx = initIdx, curSlot = PVP_SLOTS.includes(initSlot) ? initSlot : 'vong';
    const mw = Math.min(860, W - 16), mh = Math.min(396, H - 14);
    const guard = () => { if (this.myReady) { toast('Hãy bấm Huỷ Sẵn Sàng để chỉnh tiếp'); return false; } return true; };

    openModal(sheet(mw, mh, 'Chỉnh Đồ Chi Tiết · Bậc 4 Gia Truyền +12', (x, y, w, h) => {
      const pk = this.myLoad.picks[curIdx];
      if (!pk) return;
      const gMap = pvpEnsurePickGear(pk), sp = SPECIES[pk.id];
      const gs = pvpGearsOf(pk);
      const st = statsOf(pk.id, LV_CAP, pk.evo, gs, sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      const lc = lucChien(pvpUnitSpec(pk), sucCua(pvpMaxSave(), pk.id, 1).them, suuTong(pvpMaxSave()));
      const sec = Math.max(0, Math.ceil((this.prepDeadline - Date.now()) / 1000));

      // ---- Hàng 1: Chuyển nhanh 3 thú trong đội + Đổi nhánh + Đồng hồ đếm ngược ----
      const ty = y + 40, tabH = 28;
      let txX = x + 14;
      const tabW = Math.min(138, Math.floor((w - 220) / 3));
      this.myLoad.picks.forEach((p, i) => {
        const on = i === curIdx;
        rr(txX, ty, tabW, tabH, 8, on ? RED : '#e7dac0', on ? GOLD : INK, on ? 2.2 : 1.5);
        tx(`${i + 1}. ${tenThu(p.id, p.evo)}`, txX + tabW / 2, ty + tabH / 2, 12, on ? '#ffe9a3' : INK, { al: 'center', max: tabW - 10 });
        zone('cd_pet' + i, txX, ty, tabW, tabH, () => { curIdx = i; sfx('tap', { v: .5 }); });
        txX += tabW + 6;
      });
      if (!sp.mot) {
        const evW = 122;
        btn('cd_evo', x + w - 76 - evW, ty, evW, tabH, `Nhánh ${pk.evo} ⇄ Đổi`, () => {
          if (!guard()) return;
          pk.evo = pk.evo === 1 ? 2 : 1; this._syncPrep(); sfx('chon');
        }, { c: pk.evo === 1 ? '#2b6a78' : '#7a3c8c', size: 11.5 });
      }
      rr(x + w - 68, ty, 54, tabH, 8, '#1e3a46', GOLD, 1.8);
      tx(sec + 's', x + w - 41, ty + tabH / 2, 12.5, '#ffe9a3', { f: 'd', al: 'center' });

      // ---- 2 cột chính: Trái (Chỉ số + Bộ kích hoạt + Preset) | Phải (3 Món + 6 Bộ + Dòng chính & 4 Dòng phụ) ----
      const y0 = ty + tabH + 8, ch = y + h - y0 - 10;
      const lw = clamp(Math.round(w * .31), 226, 266), lx = x + 14;
      const rx = lx + lw + 10, rw = x + w - 14 - rx;

      // === CỘT TRÁI ===
      // 1) Thẻ thú + bảng chỉ số cuối cùng trực tiếp
      rr(lx, y0, lw, 102, 10, '#f9f1dc', '#b8a27a', 1.6);
      thuCard(lx + 6, y0 + 12, 68, 79, { id: pk.id, lv: LV_CAP, evo: pk.evo }, { dong: 1, lc });
      const sx0 = lx + 92, sw0 = lw - 98;
      tx(`Máu: ${st.hp}`, sx0, y0 + 16, 12, '#b82a24', { f: 'b', max: sw0 });
      tx(`Công: ${st.atk}`, sx0, y0 + 34, 11.5, INK, { max: sw0 });
      tx(`Phép: ${st.mag}`, sx0, y0 + 50, 11.5, '#5b3f8c', { max: sw0 });
      tx(`Giáp ${st.def} · Kháng ${st.res}`, sx0, y0 + 67, 11, '#2b6a78', { max: sw0 });
      tx(`Tốc ${st.spd} · Chí ${so(st.crit)}%`, sx0, y0 + 85, 11.5, '#1e6e43', { f: 'b', max: sw0 });

      // 2) Bộ đồ đang kích hoạt
      const actY = y0 + 108, actH = Math.max(88, ch - 208);
      rr(lx, actY, lw, actH, 10, '#f4ebd4', '#b8a27a', 1.6);
      const actSets = Object.entries(st.set).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]);
      if (actSets.length) {
        const [ab, an] = actSets[0], S0 = SETS[ab];
        tx(`Kích bộ ${S0.ten} (${an}/3)`, lx + 10, actY + 14, 12, S0.c, { f: 'd', max: lw - 20 });
        let ay = actY + 29;
        const l2 = lines('✓ 2 món: ' + S0.h2, lw - 20, 10.5).slice(0, 2);
        l2.forEach(ln => { tx(ln, lx + 10, ay, 10.5, '#1e6e43', { max: lw - 20 }); ay += 13; });
        ay += 2;
        const l3 = lines((an >= 3 ? '✓' : '○') + ' 3 món: ' + S0.h3, lw - 20, 10.5).slice(0, 2);
        l3.forEach(ln => { tx(ln, lx + 10, ay, 10.5, an >= 3 ? '#1e6e43' : '#7b6a5c', { max: lw - 20 }); ay += 13; });
      } else {
        tx('Chưa kích hiệu ứng bộ', lx + 10, actY + 16, 12, '#8e2320', { f: 'd' });
        para('Đeo ít nhất 2 món cùng bộ để kích dòng 2 món, hoặc đủ 3 món để kích cả 2 dòng thưởng!', lx + 10, actY + 34, lw - 20, 11, '#5d4a48');
      }

      // 3) 4 nút Build Nhanh 1 Chạm
      const preY = actY + actH + 8;
      tx('Build nhanh 1 chạm:', lx + 2, preY + 7, 11.5, RED, { f: 'b' });
      const pw = (lw - 6) / 2, ph = 30;
      PVP_PRESETS.forEach((pr, pi) => {
        const px = lx + (pi % 2) * (pw + 6), py = preY + 18 + Math.floor(pi / 2) * (ph + 6);
        btn('cd_pre' + pi, px, py, pw, ph, pr.ten, () => {
          if (!guard()) return;
          pvpApplyPreset(pk, pr); this._syncPrep(); sfx('deo');
        }, { c: pr.c, size: 11.5 });
      });

      // === CỘT PHẢI ===
      const curCfg = gMap[curSlot], curGear = gs[PVP_SLOTS.indexOf(curSlot)];
      const curLines = gearLines(curGear);

      // 1) Chọn món (Vòng / Áo / Guốc) + nút Đeo cả bộ
      const syncW = 92, sw = (rw - syncW - 14) / 3, sh = 58;
      PVP_SLOTS.forEach((o, si) => {
        const sx = rx + si * (sw + 5), gObj = gs[si], on = o === curSlot;
        const mLine = gearLines(gObj)[0];
        rr(sx, y0, sw, sh, 10, on ? '#fff3cc' : '#f4ebd4', on ? RED : INK, on ? 2.6 : 1.6);
        if (typeof oDo === 'function') oDo(gObj, sx + 5, y0 + 5, 46, on ? 1 : 0, { mat: 0, sao: 0, r: 8 });
        tx(SLOT[o].ten, sx + 56, y0 + 14, 12.5, INK, { f: 'd', max: sw - 60 });
        tx(SETS[gObj.bo].ten, sx + 56, y0 + 30, 11, SETS[gObj.bo].c, { f: 'b', max: sw - 60 });
        tx(`${LINE[mLine[0]].ten.split(' ')[0]} +${so(mLine[1])}%`, sx + 56, y0 + 45, 10.5, '#2d6b4f', { max: sw - 60 });
        zone('cd_sl' + o, sx, y0, sw, sh, () => { curSlot = o; sfx('tap', { v: .5 }); });
      });
      btn('cd_all', rx + rw - syncW, y0 + 8, syncW, sh - 16, 'Đeo cả bộ', () => {
        if (!guard()) return;
        const bo0 = pk.g[curSlot].bo;
        for (const o of PVP_SLOTS) pk.g[o].bo = bo0;
        pk.bo = bo0; this._syncPrep(); sfx('deo');
        toast('Đã chuyển cả 3 món sang Bộ ' + SETS[bo0].ten);
      }, { c: SETS[curCfg.bo].c, size: 12 });

      // 2) Chọn Bộ trang bị cho món đang chọn (6 Bộ) + giải thích tác dụng 2 món & 3 món
      const setY = y0 + sh + 8;
      rr(rx, setY, rw, 84, 10, '#f9f1dc', '#b8a27a', 1.6);
      tx(`Chọn Bộ cho ${SLOT[curSlot].ten}:`, rx + 10, setY + 13, 11.5, RED, { f: 'b' });
      const bbw = (rw - 20 - 5 * 5) / 6, bby = setY + 23;
      PVP_SET_IDS.forEach((bo, bi) => {
        const bx = rx + 10 + bi * (bbw + 5), on = curCfg.bo === bo;
        rr(bx, bby, bbw, 26, 7, on ? SETS[bo].c : '#e7dac0', on ? GOLD : INK, on ? 2.4 : 1.4);
        if (typeof doIco === 'function') ico(G, doIco(curSlot, bo), bx + 3, bby + 4, 18, on ? '#fff' : SETS[bo].c);
        tx(SETS[bo].ten, bx + 22, bby + 13, 10.5, on ? '#fff' : INK, { max: bbw - 25 });
        zone('cd_bo' + bi, bx, bby, bbw, 26, () => {
          if (!guard()) return;
          pk.g[curSlot].bo = bo; if (curSlot === 'vong') pk.bo = bo;
          this._syncPrep(); sfx('deo');
        });
      });
      const selSet = SETS[curCfg.bo];
      tx(`2 món: ${selSet.h2}`, rx + 10, setY + 59, 10.5, '#2d6b4f', { max: rw - 20 });
      tx(`3 món: ${selSet.h3}`, rx + 10, setY + 74, 10.5, '#4b3a3c', { max: rw - 20 });

      // 3) Dòng chính & Chia 3 điểm cường hoá cho 4 Dòng phụ
      const subY = setY + 90, subH = y0 + ch - subY;
      rr(rx, subY, rw, subH, 10, '#f9f1dc', '#b8a27a', 1.6);
      const usedPts = Object.values(curCfg.pt).reduce((a, b) => a + b, 0);
      const remPts = PVP_SUB_PTS - usedPts;
      // Hàng tiêu đề dòng chính + bộ đếm điểm phụ
      const mainTop = subY + 8;
      if (curSlot === 'ao') {
        tx('Dòng chính Áo:', rx + 10, mainTop + 12, 11.5, INK, { f: 'b' });
        const m1 = gearLines(pvpMaxGear('ao', curCfg.bo, 'mau', curCfg.pt))[0][1];
        const m2 = gearLines(pvpMaxGear('ao', curCfg.bo, 'thu', curCfg.pt))[0][1];
        const mkMainBtn = (id, bx, key, lbl) => {
          const on = curCfg.main === key;
          rr(bx, mainTop, 94, 24, 7, on ? '#2d7a47' : '#e7dac0', on ? GOLD : INK, on ? 2.2 : 1.4);
          tx(lbl, bx + 47, mainTop + 12, 10.5, on ? '#fff' : INK, { al: 'center', max: 88 });
          zone(id, bx, mainTop, 94, 24, () => {
            const c = pk.g.ao;
            if (!guard() || c.main === key) return;
            const prevKey = c.main, oldPt = c.pt[key] || 0;
            c.main = key; pk.aoMain = key;
            const nextPt = pvpNormPt(key, c.pt);
            if (oldPt > 0 && prevKey !== key) nextPt[prevKey] = Math.min(PVP_SUB_PTS, oldPt);
            c.pt = pvpNormPt(key, nextPt);
            this._syncPrep(); sfx('chon');
          });
        };
        mkMainBtn('cd_m_mau', rx + 102, 'mau', `Máu +${so(m1)}%`);
        mkMainBtn('cd_m_thu', rx + 200, 'thu', `Thủ +${so(m2)}%`);
      } else {
        tx(`Dòng chính ${SLOT[curSlot].ten}: ${LINE[curLines[0][0]].ten} +${so(curLines[0][1])}%`, rx + 10, mainTop + 12, 12, '#7a3a10', { f: 'b', max: rw - 210 });
      }
      rr(rx + rw - 196, mainTop, 130, 24, 7, remPts > 0 ? '#8e2320' : '#2d7a47', '#fff', 1.4);
      tx(`Điểm phụ: ${remPts}/${PVP_SUB_PTS}`, rx + rw - 131, mainTop + 12, 11, '#fff', { f: 'b', al: 'center' });
      btn('cd_rst', rx + rw - 62, mainTop, 52, 24, 'Đặt lại', () => {
        if (!guard()) return;
        pk.g[curSlot].pt = pvpNormPt(pk.g[curSlot].main, null); this._syncPrep(); sfx('tap');
      }, { c: '#6e523a', size: 10.5 });

      // Lưới 2×2 cho 4 dòng phụ (nút − / + chỉnh từng mốc cường hoá!)
      const gridY = mainTop + 32, gridH = subY + subH - gridY - 8;
      const cellW = (rw - 26) / 2, cellH = Math.min(48, Math.floor((gridH - 6) / 2));
      const subKeys = pvpSubKeys(curCfg.main);
      subKeys.forEach((sk, ki) => {
        const col = ki % 2, row = Math.floor(ki / 2);
        const cx = rx + 10 + col * (cellW + 6), cy = gridY + row * (cellH + 6);
        const pts = curCfg.pt[sk] || 0;
        const val = curLines.find(x => x[0] === sk)[1];
        rr(cx, cy, cellW, cellH, 9, pts > 0 ? '#fff5d4' : '#f1e7cc', pts > 0 ? '#c98412' : '#c2ae88', pts > 0 ? 2 : 1.4);
        ico(G, PVP_LINE_IC[sk] || 'sao', cx + 8, cy + (cellH - 20) / 2, 20);
        tx(LINE[sk].ten, cx + 33, cy + cellH * .32, 11.5, INK, { f: 'b', max: cellW - 108 });
        tx(`+${so(val)}%`, cx + 33, cy + cellH * .70, 12, pts > 0 ? '#a84a10' : '#2d6b4f', { f: 'd' });
        // 3 chấm tiến độ cường hoá (+6, +9, +12)
        for (let p = 0; p < PVP_SUB_PTS; p++) {
          G.beginPath(); G.arc(cx + 88 + p * 11, cy + cellH * .70, 3.6, 0, 7);
          G.fillStyle = p < pts ? '#d98a12' : '#cbb992'; G.fill();
          G.lineWidth = 1.2; G.strokeStyle = INK; G.stroke();
        }
        // Nút − và +
        const bSz = Math.min(28, cellH - 10), byB = cy + (cellH - bSz) / 2;
        const canM = pts > 0, canP = remPts > 0;
        rr(cx + cellW - bSz * 2 - 12, byB, bSz, bSz, 7, canM ? '#7b5044' : '#cfc3aa', INK, 1.5);
        tx('−', cx + cellW - bSz * 1.5 - 12, byB + bSz / 2, 16, canM ? '#fff' : '#8a7d68', { f: 'd', al: 'center' });
        zone('cd_subm_' + sk, cx + cellW - bSz * 2 - 12, byB, bSz, bSz, () => {
          const c = pk.g[curSlot];
          if (!guard() || !(c.pt[sk] > 0)) return;
          c.pt[sk]--; this._syncPrep(); sfx('tap', { v: .5 });
        });
        rr(cx + cellW - bSz - 6, byB, bSz, bSz, 7, canP ? '#2d8a57' : '#cfc3aa', INK, 1.5);
        tx('+', cx + cellW - bSz * .5 - 6, byB + bSz / 2, 16, canP ? '#fff' : '#8a7d68', { f: 'd', al: 'center' });
        zone('cd_subp_' + sk, cx + cellW - bSz - 6, byB, bSz, bSz, () => {
          const c = pk.g[curSlot], u = Object.values(c.pt).reduce((a, b) => a + b, 0);
          if (!guard() || u >= PVP_SUB_PTS) return;
          c.pt[sk] = (c.pt[sk] || 0) + 1; this._syncPrep(); sfx('chon', { v: .6 });
        });
      });
    }));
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
