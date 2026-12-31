// ===== Lõi giao diện: khung vẽ, chữ, nút, chạm, chuyển động, hạt, tiếng =====
// máy cũ chưa có roundRect thì tự vẽ
for (const C of [window.CanvasRenderingContext2D, window.Path2D]) if (C && C.prototype && !C.prototype.roundRect) C.prototype.roundRect = function (x, y, w, h, r) { r = Math.max(0, Math.min(Array.isArray(r) ? r[0] : r || 0, w / 2, h / 2)); this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.quadraticCurveTo(x + w, y, x + w, y + r); this.lineTo(x + w, y + h - r); this.quadraticCurveTo(x + w, y + h, x + w - r, y + h); this.lineTo(x + r, y + h); this.quadraticCurveTo(x, y + h, x, y + h - r); this.lineTo(x, y + r); this.quadraticCurveTo(x, y, x + r, y); this.closePath(); };
// W, H: khung vẽ nằm ngang theo đơn vị riêng (cao từ 330). ROT: máy dựng dọc không tự xoay thì vẽ xoay 90 độ. DOC: đang cầm dọc, hiện lời nhắc xoay
let DPR = 1, U = 1, W = 800, H = 360, ROT = 0, DOC = false, OX = 0, OY = 0, PW = 800, PH = 360, XOAYV = 0;
const CV = document.getElementById('game'), LIVE = document.getElementById('live');
let G = CV.getContext('2d');
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const DEEP = '#123f4c', DEEP2 = '#0c2f3a', RED = '#d5402b', GOLD = '#f0b42e', CREAM = PAPER;

try { XOAYV = +localStorage.getItem('daola.xoay') || 0; } catch (e) {}
const datXoay = v => { XOAYV = v ? 1 : 0; try { localStorage.setItem('daola.xoay', XOAYV); } catch (e) {} SZ = ''; resize(); };
// phần bị tai thỏ, góc bo hay thanh hệ thống che
function vien() { try { const c = getComputedStyle(document.documentElement), f = k => parseFloat(c.getPropertyValue(k)) || 0; return [f('--sl'), f('--sr'), f('--st'), f('--sb')]; } catch (e) { return [0, 0, 0, 0]; } }
let SZ = '';
function resize() {
  const w0 = Math.max(200, innerWidth), h0 = Math.max(200, innerHeight); let [l, r, t, b] = vien(); const k = [w0, h0, window.devicePixelRatio, XOAYV, l, r, t, b].join(); if (k === SZ) return; SZ = k;
  const doc = h0 > w0; ROT = doc && XOAYV ? 1 : 0; DOC = doc && !ROT; PW = w0; PH = h0; if (ROT) [l, r, t, b] = [t, b, r, l];
  const w = (ROT ? h0 : w0) - l - r, h = (ROT ? w0 : h0) - t - b; U = DOC ? Math.min(w / 390, h / 640) : Math.min(h / 330, w / 760, Math.max(1, Math.min(h / 520, w / 860)));
  W = w / U; H = h / U; OX = l / U; OY = t / U;
  DPR = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(5.2e6 / (w0 * h0)));
  CV.width = Math.round(w0 * DPR); CV.height = Math.round(h0 * DPR); CV.style.width = w0 + 'px'; CV.style.height = h0 + 'px';
  artCache.clear(); if (typeof Thu3D !== 'undefined') Thu3D.bo(); icoCache.clear(); scCache.clear(); baseCache.clear(); nudge();
}
// đặt khung vẽ cho một hình: tô kín viền rồi dời gốc vào trong vùng an toàn
function datKhung() { const q = DPR * U; G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; if (OX || OY || W * U < (ROT ? PH : PW) - 1 || H * U < (ROT ? PW : PH) - 1) { G.fillStyle = DEEP2; G.fillRect(0, 0, CV.width, CV.height); } if (ROT) G.setTransform(0, q, -q, 0, CV.width, 0); else G.setTransform(q, 0, 0, q, 0, 0); G.translate(OX, OY); }
// xin toàn màn hình và khoá ngang; máy hay ứng dụng không cho thì thôi
async function toanMan() { let ok = false; try { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen) await d.requestFullscreen({ navigationUI: 'hide' }); ok = !!document.fullscreenElement; await screen.orientation.lock('landscape'); return 2; } catch (e) { return ok ? 1 : 0; } }
// bộ nhớ đệm hình tính theo px thật: hình nhỏ dùng DPR * U
const RS = () => DPR * U;

// ---- chữ ----
const FONT = { d: s => `${s}px Dela, "Be Vi", sans-serif`, b: s => `600 ${s}px "Be Vi", sans-serif`, x: s => `800 ${s}px "Be Vi", sans-serif` };
function tx(s, x, y, size, col = INK, o = {}) {
  const g = o.g || G; s = String(s); g.font = FONT[o.f || 'x'](size); g.textAlign = o.al || 'left'; g.textBaseline = 'alphabetic';
  if (o.max) { const w = g.measureText(s).width; if (w > o.max) { size *= o.max / w; g.font = FONT[o.f || 'x'](size); } }
  y += size * .36;
  if (o.out) { g.lineJoin = 'round'; g.strokeStyle = o.out; g.lineWidth = o.ow || size * .26; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
}
const tw_ = (s, size, f = 'x', g = G) => { g.font = FONT[f](size); return g.measureText(s).width; };
function lines(s, w, size, f = 'b') { const out = []; G.font = FONT[f](size); for (const para of String(s).split('\n')) { let cur = ''; for (const k of para.split(' ')) { const t = cur ? cur + ' ' + k : k; if (cur && G.measureText(t).width > w) { out.push(cur); cur = k; } else cur = t; } out.push(cur); } return out; }
function para(s, x, y, w, size, col = INK, o = {}) { const ls = lines(s, w, size, o.f || 'b'), lh = o.lh || size * 1.38; ls.forEach((l, i) => tx(l, o.al === 'center' ? x + w / 2 : x, y + lh * (i + .5), size, col, Object.assign({ f: 'b' }, o))); return ls.length * lh; }

// chữ có tên thú tô màu: [0Tên] phe mình, [1Tên] phe địch. Trả về các dòng đã ngắt, mỗi dòng là [[chữ, màu, x]]
const PHE = ['#8fd3ff', '#ffab8f'];
function gay(s, w, size, col, f = 'b') {
  const out = []; let cur = [], x = 0; G.font = FONT[f](size); const sp = G.measureText(' ').width; const toks = [];
  String(s).split(/(\[[01][^\]]*\])/).forEach(k => { const m = /^\[([01])([^\]]*)\]$/.exec(k); (m ? m[2] : k).split(/( )/).forEach(t => { if (t !== '') toks.push([t, m ? PHE[+m[1]] : col, !!m]); }); });
  for (let i = 0; i < toks.length; i++) { const [t, c, m] = toks[i]; if (t === ' ') { x += sp; continue; } let word = [[t, c, m]]; while (toks[i + 1] && toks[i + 1][0] !== ' ') word.push(toks[++i]); G.font = FONT[f](size); const ws = word.map(([a, , b]) => { G.font = FONT[b ? 'x' : f](size); return G.measureText(a).width; }), ww = ws.reduce((a, b) => a + b, 0); if (x + ww > w && cur.length) { out.push(cur); cur = []; x = 0; } word.forEach(([a, c2, b], j) => { cur.push([a, c2, x, b]); x += ws[j]; }); }
  if (cur.length) out.push(cur); return out;
}
function veGay(ls, x, y, size, lh, f = 'b') { ls.forEach((l, i) => l.forEach(([t, c, dx, b]) => tx(t, x + dx, y + lh * (i + .5), size, c, { f: b ? 'x' : f }))); return ls.length * lh; }

// ---- khung ----
function rr(x, y, w, h, r, fill, stroke, lw = 3, g = G) { g.beginPath(); g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.lineWidth = lw; g.strokeStyle = stroke; g.stroke(); } }
function panel(x, y, w, h, o = {}) {
  rr(x + 2, y + 5, w, h, o.r || 14, 'rgba(12,20,24,.38)');
  rr(x, y, w, h, o.r || 14, o.fill || PAPER, INK, 3);
  if (o.tet) {
    // viền lễ hội Đông – Xuân gọn ở mép trên & 2 góc hộp thoại
    const r = o.r || 14;
    G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, Math.max(2, r - 2)); G.clip();
    G.fillStyle = 'rgba(255,253,248,.9)';
    G.beginPath(); G.moveTo(x, y); G.lineTo(x + w, y); G.lineTo(x + w, y + 5);
    for (let px = x + w - 18; px >= x; px -= 26) G.quadraticCurveTo(px + 9, y + 9.5, px, y + 4.5);
    G.closePath(); G.fill();
    G.restore();
    if (typeof veGocTrien === 'function' && (typeof tetOn !== 'function' || tetOn())) veGocTrien(x, y, w, h, r);
    veHoaTet(x + 8, y + 7, 6.2, 0);
    veHoaTet(x + w - 8, y + h - 8, 5.8, 1);
  }
}
// ---- chi tiết lễ hội Mùa Đông & Năm Mới (tuyết phủ nút, hoa đào/hoa mai, đèn lồng, dây đèn ấm) ----
function veTuyetNut(x, y, w, h, r, k = 1) {
  if (w < 24 || h < 20) return;
  const th = clamp(h * .16 * k, 3.2, 7.5), rw = Math.min(w * .78, Math.max(18, w - r * 1.1));
  const x0 = x + Math.max(r * .55, (w - rw) * .28);
  G.save();
  G.beginPath();
  G.moveTo(x0, y + 1.5);
  G.lineTo(x0 + rw, y + 1.5);
  G.quadraticCurveTo(x0 + rw + 2, y + th * .95, x0 + rw - 4, y + th * .85);
  const seg = Math.max(2, Math.min(6, Math.round(rw / 28)));
  for (let i = seg - 1; i >= 0; i--) {
    const a = x0 + rw * (i + .5) / seg, b = x0 + rw * i / seg;
    G.quadraticCurveTo(a, y + th * (i % 2 ? 1.38 : .82), b, y + th * .78);
  }
  G.closePath();
  G.fillStyle = '#d6ecf5'; G.fill();
  G.beginPath();
  G.moveTo(x0 + 1, y + 1);
  G.lineTo(x0 + rw - 1, y + 1);
  G.quadraticCurveTo(x0 + rw, y + th * .62, x0 + rw - 5, y + th * .56);
  for (let i = seg - 1; i >= 0; i--) {
    const a = x0 + rw * (i + .5) / seg, b = x0 + rw * i / seg;
    G.quadraticCurveTo(a, y + th * (i % 2 ? 1.02 : .56), b, y + th * .52);
  }
  G.closePath();
  G.fillStyle = 'rgba(255,253,248,.95)'; G.fill();
  G.restore();
}
function veHoaTet(x, y, r = 6, mai = 0, g = G) {
  g.save(); g.translate(x, y);
  for (let i = 0; i < 5; i++) {
    const a = -1.571 + i * Math.PI * 2 / 5;
    g.beginPath(); g.arc(Math.cos(a) * r * .58, Math.sin(a) * r * .58, r * .46, 0, 7);
    g.fillStyle = mai ? '#ffd94a' : '#f79ab2'; g.fill();
    g.lineWidth = Math.max(1, r * .18); g.strokeStyle = INK; g.stroke();
  }
  g.beginPath(); g.arc(0, 0, r * .34, 0, 7);
  g.fillStyle = mai ? '#d5402b' : '#ffe478'; g.fill();
  g.restore();
}
function veDenLong(x, y, s = 18, t = 0, g = G) {
  const sw = calm() ? 0 : Math.sin(t * 2.1 + x * .05) * .09;
  g.save(); g.translate(x, y); g.rotate(sw);
  // dây treo
  g.strokeStyle = GOLD; g.lineWidth = Math.max(1.4, s * .08);
  g.beginPath(); g.moveTo(0, -s * .55); g.lineTo(0, -s * .28); g.stroke();
  // ánh ấm quanh đèn
  const rg = g.createRadialGradient(0, s * .15, s * .08, 0, s * .15, s * 1.05);
  rg.addColorStop(0, 'rgba(255,220,120,.38)'); rg.addColorStop(1, 'rgba(255,160,60,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(0, s * .15, s * 1.05, 0, 7); g.fill();
  // thân đèn đỏ + sọc vàng
  g.beginPath(); g.ellipse(0, s * .15, s * .42, s * .46, 0, 0, 7);
  g.fillStyle = '#d93829'; g.fill(); g.lineWidth = Math.max(1.8, s * .1); g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#f7c544'; g.lineWidth = Math.max(1.2, s * .07);
  g.beginPath(); g.ellipse(0, s * .15, s * .2, s * .44, 0, 0, 7); g.stroke();
  // nắp trên dưới bằng vàng
  g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = Math.max(1.5, s * .08);
  for (const ny of [-s * .32, s * .56]) { g.beginPath(); g.roundRect(-s * .22, ny, s * .44, s * .12, 2); g.fill(); g.stroke(); }
  // tua rua vàng đỏ
  g.beginPath(); g.moveTo(0, s * .68); g.lineTo(0, s * 1.04); g.moveTo(-s * .1, s * .72); g.lineTo(-s * .14, s * 1.0); g.moveTo(s * .1, s * .72); g.lineTo(s * .14, s * 1.0);
  g.strokeStyle = '#f4b936'; g.lineWidth = Math.max(1.4, s * .08); g.lineCap = 'round'; g.stroke();
  g.restore();
}
function veDayDen(x, y, w, t = 0) {
  const sp = 42, n = Math.max(4, Math.floor(w / sp)), cs = ['#ffe57a', '#ff6e5a', '#9eeaff', '#ffd052'];
  G.save();
  G.strokeStyle = 'rgba(240,196,92,.55)'; G.lineWidth = 1.5;
  G.beginPath();
  for (let i = 0; i < n; i++) {
    const x0 = x + i * w / n, x1 = x + (i + 1) * w / n;
    if (!i) G.moveTo(x0, y);
    G.quadraticCurveTo((x0 + x1) / 2, y + 4.5, x1, y);
  }
  G.stroke();
  for (let i = 0; i < n; i++) {
    const bx = x + (i + .5) * w / n, by = y + 3.5, gl = calm() ? .8 : .55 + .45 * Math.sin(t * 2.8 + i * 1.3);
    const col = cs[i % cs.length];
    G.globalAlpha = gl * .4; G.fillStyle = col; G.beginPath(); G.arc(bx, by, 5.5, 0, 7); G.fill();
    G.globalAlpha = .95; G.fillStyle = col; G.beginPath(); G.arc(bx, by, 2.3, 0, 7); G.fill();
  }
  G.restore();
}
function veBongTuyet(x, y, r, a = 1, rot = 0, g = G) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a;
  g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(1.1, r * .22); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ang = i * Math.PI / 3; g.beginPath(); g.moveTo(-Math.cos(ang) * r, -Math.sin(ang) * r); g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r); g.stroke(); }
  g.fillStyle = '#e4f7ff'; g.beginPath(); g.arc(0, 0, r * .28, 0, 7); g.fill();
  g.restore();
}
function bar(x, y, w, h, p, col, back = '#4b3a3c', p2) { rr(x, y, w, h, h / 2, INK); const i = 2, iw = w - i * 2, ih = h - i * 2; rr(x + i, y + i, iw, ih, ih / 2, back); if (p2 > p) rr(x + i, y + i, Math.max(ih, iw * clamp(p2, 0, 1)), ih, ih / 2, '#fff1c9'); if (p > 0) { rr(x + i, y + i, Math.max(ih, iw * clamp(p, 0, 1)), ih, ih / 2, col); G.fillStyle = 'rgba(255,255,255,.28)'; G.beginPath(); G.roundRect(x + i + 2, y + i + 1, Math.max(1, Math.max(ih, iw * clamp(p, 0, 1)) - 4), ih * .34, ih * .2); G.fill(); } }

// ---- vùng chạm ----
let zones = [], P = null, pressed = null, lastHot = 0;
const zone = (id, x, y, w, h, fn, o = {}) => { let z = Object.assign({ id, x, y, w, h, fn }, o); if (scrollNow) { z.y -= scrollNow.y; z.clip = scrollNow; } zones.push(z); };
const isP = id => pressed === id && P && !P.moved;
const inZ = (z, x, y) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h && (!z.clip || (y >= z.clip.y0 && y <= z.clip.y0 + z.clip.vh));
const zoneAt = (x, y) => { for (let i = zones.length - 1; i >= 0; i--) if (inZ(zones[i], x, y)) return zones[i]; return null; };
let scrollNow = null, scrollers = [];
function scrollBox(sc, x, y, w, vh, full, draw) {
  sc.x0 = x; sc.y0 = y; sc.vw = w; sc.vh = vh; sc.max = Math.max(0, full - vh); sc.y = clamp(sc.y || 0, 0, sc.max);
  scrollers.push(sc); G.save(); G.beginPath(); G.rect(x - 4, y, w + 8, vh); G.clip(); G.translate(0, -sc.y); scrollNow = sc; draw(); scrollNow = null; G.restore();
  if (sc.max > 0) { const k = vh * vh / full; rr(x + w + 1, y + (vh - k) * sc.y / sc.max, 4, k, 2, 'rgba(255,255,255,.55)'); }
}
function ptr(e) { const b = CV.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return ROT ? [y / U - OX, (PW - x) / U - OY] : [x / U - OX, y / U - OY]; }
// bỏ ngón đang giữ: máy nuốt mất lúc nhấc tay thì game không được kẹt theo
const PTS = new Map();
function buong() { const p = P; P = null; pressed = null; if (PTS.size >= 2 && scr && scr.onPinch) try { scr.onPinch('end', 0, 0, 0); } catch (e) {} PTS.clear(); if (p && p.giu && p.z && p.z.tha) try { p.z.tha(); } catch (e) { vuong(e); } if (p && p.dragging && p.z) try { p.z.drag('cancel', p.x, p.y); } catch (e) { vuong(e); } }
function onLost(e) { PTS.delete(e.pointerId); const p = P; if (p && p.id === e.pointerId) setTimeout(() => { if (P === p) buong(); }, 80); }
function onDown(e) {
  const [x, y] = ptr(e);
  if (e.pointerType !== 'mouse' && scr && scr.onPinch && !modals.length && !(fab && fab.mo)) {
    // dọn các chạm cũ bị trình duyệt nuốt mất sự kiện pointerup để không bao giờ kẹt pinch cản kéo thả
    for (const [pid, pt] of [...PTS]) if (now - pt[2] > 2500 || (e.isPrimary && !P)) PTS.delete(pid);
    PTS.set(e.pointerId, [x, y, now]);
    if (PTS.size === 2) {
      if (P && P.dragging && P.z && P.z.drag) try { P.z.drag('cancel', P.x, P.y); } catch (_) {}
      P = null; pressed = null;
      const [a, b] = [...PTS.values()];
      try { scr.onPinch('start', Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } catch (err) { vuong(err); }
      if (e.cancelable && e.preventDefault) e.preventDefault();
      return;
    }
  } else if (e.pointerType === 'mouse' && PTS.size) {
    PTS.clear();
  }
  if (P) { if (e.isPrimary === false) { const z = zoneAt(x, y); if (z && z.cham) try { z.cham(); } catch (err) { vuong(err); } return; } buong(); } const z = zoneAt(x, y);
  P = { id: e.pointerId, x, y, x0: x, y0: y, z, moved: false, sc: scrollers.find(s => x >= s.x0 && x <= s.x0 + s.vw && y >= s.y0 && y <= s.y0 + s.vh && s.max > 0), t: now };
  { const p = P, ms = z && z.giuMs ? z.giuMs : 340; if (!(z && z.cham)) setTimeout(() => giuTay(p), ms); } pressed = z ? z.id : null; try { CV.setPointerCapture(e.pointerId); } catch (_) {} if (Am.ac || e.pointerType === 'mouse') audioWake(); nudge(700);
  if (z && z.cham) try { z.cham(x, y); } catch (err) { vuong(err); }
  if (e.cancelable && e.preventDefault) e.preventDefault();
}
function onMove(e) {
  if (PTS.has(e.pointerId)) {
    const [x0, y0] = ptr(e); PTS.set(e.pointerId, [x0, y0, now]);
    if (PTS.size >= 2 && scr && scr.onPinch) {
      const [a, b] = [...PTS.values()];
      try { scr.onPinch('move', Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } catch (err) { vuong(err); }
      nudge(300); return;
    }
  }
  if (!P || e.pointerId !== P.id) return; const [x, y] = ptr(e), dy = y - P.y; P.x = x; P.y = y;
  if (P.giu) { if (P.z && P.z.giuKeo) try { P.z.giuKeo(x, y); } catch (err) { vuong(err); } nudge(300); return; }
  const tol = P.z && P.z.giu ? 14 : 9;
  const dx0 = x - P.x0, dy0 = y - P.y0;
  if (!P.moved && Math.hypot(dx0, dy0) > tol) {
    P.moved = true; const z = P.z, ngang = Math.abs(dx0) > Math.abs(dy0) * (dx0 < 0 ? .65 : .95), lau = now - P.t >= 180;
    if (z && z.drag && (!P.sc || !z.keo || ngang || lau)) { if (P.da) { P.da = 0; BONG = null; } P.dragging = true; pressed = null; z.drag('start', x, y); }
  }
  // nếu người dùng bắt đầu kéo dọc nhưng tiếp tục kéo sang trái ra ngoài khung cuộn để thả vào đội thì tự động chuyển mượt sang kéo thả thú!
  if (P.moved && !P.dragging && P.z && P.z.drag && P.z.keo && P.sc && (x < P.sc.x0 - 4 || (dx0 < -28 && Math.abs(dx0) > Math.abs(dy0) * .72))) {
    if (P.da) { P.da = 0; BONG = null; }
    P.dragging = true; pressed = null; P.z.drag('start', x, y);
  }
  if (P.dragging) P.z.drag('move', x, y); else if (P.moved && P.sc) { P.sc.y = clamp(P.sc.y - dy, 0, P.sc.max); }
  nudge(300);
}
// nút nào kêu tiếng gì; không có tên ở đây thì là tiếng chạm. Lùi, đóng thì trầm; làm thật (vào trận, dùng, xác nhận) thì là tiếng đồng ý hai nốt lên
const NUT_KEU = { bk: 'lui', bq: 'lui', no: 'lui', ven: 'lui', mp: 'lui', mx: 'dong', nkx: 'dong', nkx0: 'dong', fabx: 'dong', go: 'dongy', fight: 'dongy', yes: 'dongy', ok: 'dongy', choi: 'dongy', dung: 'dongy', tm: 'dongy', di: 'dongy', ev: 'dongy', dgap: 'dongy', xt: 'dongy', nx: 'dongy', ag: 'dongy', cau: 'dongy', qmang: 'dongy', moc: 'mo' };
function onWheel(e) {
  const [x, y] = ptr(e);
  if ((e.ctrlKey || e.metaKey) && !modals.length && !(fab && fab.mo) && scr && scr.onWheel && scr.onWheel(x, y, e.deltaY || 0, true)) {
    nudge(300);
    if (e.cancelable && e.preventDefault) e.preventDefault();
    return;
  }
  const sc = scrollers.find(s => x >= s.x0 && x <= s.x0 + s.vw && y >= s.y0 && y <= s.y0 + s.vh && s.max > 0);
  if (sc) {
    sc.y = clamp((sc.y || 0) + (e.deltaY || 0) * .75, 0, sc.max);
    nudge(300);
    if (e.cancelable && e.preventDefault) e.preventDefault();
    return;
  }
  if (!modals.length && !(fab && fab.mo) && scr && scr.onWheel && scr.onWheel(x, y, e.deltaY || 0, false)) {
    nudge(300);
    if (e.cancelable && e.preventDefault) e.preventDefault();
  }
}
function onUp(e) {
  if (PTS.has(e.pointerId)) {
    const was2 = PTS.size >= 2; PTS.delete(e.pointerId);
    if (was2 && PTS.size < 2 && scr && scr.onPinch) try { scr.onPinch('end', 0, 0, 0); } catch (err) { vuong(err); }
  }
  if (!P || e.pointerId !== P.id) return; const p = P, [x, y] = ptr(e); P = null; pressed = null; nudge(300); audioWake();
  if (p.giu && p.z && p.z.tha) try { p.z.tha(); } catch (err) { vuong(err); }
  if (p.da) return; if (p.dragging) return p.z.drag(e.type === 'pointercancel' ? 'cancel' : 'end', x, y);
  if (e.type === 'pointercancel' || p.moved && !(p.z && !p.sc && inZ(p.z, x, y))) return;
  if (!p.moved && !(p.z && p.z.fn)) { const g = goiTai(x, y); if (g) return hienBong(g); }
  if (p.z && inZ(p.z, x, y) && p.z.fn) { if (p.z.snd !== 0) { sfx(p.z.snd || NUT_KEU[p.z.id] || 'tap'); if (typeof tiaCham === 'function') tiaCham(x, y); } try { p.z.fn(x, y); } catch (err) { vuong(err); } }
}

/* o.k: khoá biểu tượng (bảng BTG trong bt.js) thay cho chữ: mới gặp thì hình kèm chữ, quen rồi chỉ còn hình, giữ tay thì đọc được chữ. o.so: dòng biểu tượng đứng cạnh hình, như giá phải trả. o.chu = 1: luôn kèm chữ */
function btn(id, x, y, w, h, label, fn, o = {}) {
  const dis = o.dis, dn = isP(id) && !dis ? 3 : 0, c = dis ? '#8f8a80' : o.c || RED, lip = dis ? '#69655d' : o.lip || shade(c, -.32), lh = 5;
  rr(x, y + lh, w, h - lh, 13, lip, INK, 3); rr(x, y + dn, w, h - lh, 13, c, INK, 3);
  G.fillStyle = 'rgba(255,255,255,.2)'; G.beginPath(); G.roundRect(x + 7, y + dn + 4, w - 14, 4, 2); G.fill();
  if (!dis) {
    veTuyetNut(x, y + dn, w, h - lh, 13, w >= 120 ? 1 : .85);
    if (typeof veAnhKimNut === 'function' && (c === RED || c === '#c98412' || c === '#b8251e' || c === '#d99018' || o.tet)) veAnhKimNut(x, y + dn, w, h - lh, 13, x * .03 + y * .05);
    if (w >= 96 && h >= 44) veHoaTet(x + w - 7, y + dn + 6, 4.8, c === RED || c === '#c98412' || c === '#b8251e' || c === '#d99018' ? 1 : 0);
  }
  if (o.k) {
    const cy = y + dn + (h - lh) / 2, sz0 = o.size || 16, nho = chuMin(12), col = o.col || '#fff', so = o.so || '', ss = Math.max(nho, Math.min(sz0, 14.5)), ws = so ? bhW(so, ss) + 7 : 0, z0 = o.is || clamp(h * .58, 20, 34), coTen = !!label && w >= 40;
    let sz = sz0, z = z0, lw = coTen ? tw_(label, sz, o.f || 'x') + 6 : 0;
    if (coTen && z + ws + lw > w - 12) { sz = Math.max(nho, Math.min(sz0, 13.5)); z = Math.min(z0, 24); lw = tw_(label, sz, o.f || 'x') + 5; }
    const vua = z + ws + lw <= w - 12, duoi = coTen && !vua && !so && h >= 42, haiHang = coTen && !vua && !!so && h >= 42;
    if (duoi) {
      const zz = Math.min(z * .76, h - lh - 22);
      ico(G, hinhBT(o.k), x + w / 2 - zz / 2, cy - zz * .5 - 6.5, zz);
      tx(label, x + w / 2, cy + zz * .5 + 1.5, nho, col, { f: 'x', al: 'center', max: w - 8 });
    } else if (haiHang) {
      const zz = Math.min(20, (h - lh) * .42), lw2 = Math.min(tw_(label, nho, 'x'), w - zz - 16), rw = zz + 5 + lw2, x1 = x + (w - rw) / 2;
      ico(G, hinhBT(o.k), x1, y + dn + (h - lh) * .28 - zz / 2, zz);
      tx(label, x1 + zz + 5, y + dn + (h - lh) * .28, nho, col, { f: 'x', max: w - zz - 14 });
      bh(so, x + w / 2, y + dn + (h - lh) * .72, nho, col, { al: 'center', goi: 0, max: w - 10 });
    } else {
      const maxL = coTen ? Math.max(20, w - 12 - z - ws) : 0, lw1 = coTen ? Math.min(lw, maxL) : 0, W1 = z + ws + lw1;
      let X = x + w / 2 - W1 / 2;
      ico(G, hinhBT(o.k), X, cy - z / 2, z); X += z;
      if (coTen) { tx(label, X + 5, cy, sz, col, { f: o.f || 'x', max: maxL - 4 }); X += lw1; }
      if (so) bh(so, X + 7, cy, ss, col, { goi: 0, max: Math.max(16, x + w - X - 11) });
    }
    return zone(id, x - 2, y - 2, w + 4, h + 4, dis ? (o.why ? () => toast(o.why) : null) : fn, { snd: dis ? 'khong' : o.snd, ten: label, cau: o.cau || (dis ? o.why : null), ic: hinhBT(o.k) });
  }
  const cy = y + dn + (h - lh) / 2, sz = o.size || 16, ic = o.ic ? (o.is || sz * 1.5) : 0, col = o.col || '#fff';
  const lw = Math.min(tw_(label, sz, o.f || 'x'), w - 16 - ic - (ic ? 4 : 0)), x0 = x + w / 2 - (lw + (ic ? ic + 4 : 0)) / 2;
  if (ic) ico(G, o.ic, x0, cy - ic / 2, ic); const sub = o.sub ? 7 : 0;
  tx(label, x0 + (ic ? ic + 4 : 0), cy - sub, sz, col, { f: o.f || 'x', max: w - 16 - ic - (ic ? 4 : 0) }); if (o.sub) tx(o.sub, x + w / 2, cy + 11, 12.5, col, { f: 'b', al: 'center', max: w - 12 });
  zone(id, x - 2, y - 2, w + 4, h + 4, dis ? (o.why ? () => toast(o.why) : null) : fn, dis ? { snd: 'khong' } : o.snd != null ? { snd: o.snd } : undefined);
}
function shade(c, k) { const n = parseInt(c.slice(1), 16), f = v => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }
function chip(x, y, s, c, o = {}) { const sz = o.size || 13, w = tw_(s, sz) + 16 + (o.ic ? sz + 6 : 0), h = sz + 11; rr(x, y, w, h, h / 2, c, INK, 2.5); if (o.ic) ico(G, o.ic, x + 6, y + h / 2 - sz * .65, sz * 1.3); tx(s, x + 8 + (o.ic ? sz + 6 : 0), y + h / 2, sz, o.col || '#fff'); return w; }

function veMui(x, y, up, c, r = 4.5) {
  G.save(); G.fillStyle = c; G.beginPath();
  if (up) { G.moveTo(x, y - r); G.lineTo(x + r, y + r * .8); G.lineTo(x - r, y + r * .8); }
  else { G.moveTo(x, y + r); G.lineTo(x + r, y - r * .8); G.lineTo(x - r, y - r * .8); }
  G.closePath(); G.fill(); G.restore();
}

// ---- chuyển động ----
let now = 0, TS = 1, anims = [], busyUntil = 0;
const nudge = (ms = 500) => { busyUntil = Math.max(busyUntil, now + ms); };
const EASE = { out: t => 1 - Math.pow(1 - t, 3), io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t, in: t => t * t * t, back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), bounce: t => { const n = 7.56, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984; } };
const tw = (d, f, ease = 'out', real) => new Promise(res => { anims.push({ t: 0, d: Math.max(1, d), f, e: EASE[ease], res, real }); if (f) f(0); });
const wait = d => tw(d, null, 'lin');
/* ---- lực của đòn ---- rung màn, chớp sáng, khựng một nhịp. Bản 2D gọi trong hitAnim, bản 3D gọi trong SAN.mot, cả hai đúng lúc đòn chạm (sự kiện 'hit').
   Khựng là mọi chuyển động đứng lại vài khung hình rồi chạy tiếp: tiếng nổ theo sự kiện nên vẫn đúng lúc, chỉ các việc sau đó cùng lùi lại bấy nhiêu.
   LUC[mức]: rung (điểm ảnh ở bản 2D), rung3 (máy quay 3D), khung (ms), chop (độ đậm). Đòn thường mức 0: không có gì. Đánh cả đám thì chỉ nhát đầu khựng và chớp */
const LUC = [{ rung: 0, rung3: 0, khung: 0, chop: 0 }, { rung: 4, rung3: .06, khung: 0, chop: 0 }, { rung: 10, rung3: .15, khung: 70, chop: .2 }, { rung: 16, rung3: .25, khung: 120, chop: .34 }];
let dungMs = 0, dungLuc = -1e9, chopS = null;
function dungHinh(ms) { if (!ms || now - dungLuc < 260) return; dungLuc = now; dungMs = ms / Math.sqrt(TS); nudge(ms + 200); }
function chop(a, c) { if (!a || calm() || chopS && now - chopS.t0 < 420) return; chopS = { a, c, t0: now, t: 0 }; nudge(320); }
// mức lực của một đòn: 0 thường, 1 khắc hệ hay mất nhiều máu, 2 chí mạng hoặc hạ gục, 3 chiêu cuối. e: sự kiện 'hit' của luật trận, k: khoá kỹ năng
function lucDon(e, k) { if (e.mul === 0) return 0; const p = (e.real || 0) / e.v.max; if (!e.real && e.sh) return Math.min(1, e.big ? 1 : 0); return KN[k] && KN[k].ult ? p < .08 ? 2 : 3 : e.crit || e.hp <= 0 ? 2 : e.mul > 1 || p >= .3 ? 1 : 0; }
// lớp sáng phủ cả màn, tắt trong 1/5 giây
function veChop(dt, x = 0, y = 0, w = W, h = H) { const c = chopS; if (!c) return; c.t += dt; const k = c.t / 210; if (k >= 1) { chopS = null; return; } G.save(); G.globalAlpha = c.a * (1 - k) * (1 - k); G.fillStyle = c.c || '#fff8e4'; G.fillRect(x, y, w, h); G.restore(); }
function stepAnims(dt) { let real = dt; if (dungMs > 0) { const n = Math.min(dungMs, dt); dungMs -= n; dt -= n; } const list = anims; anims = []; for (const a of list) { a.t += a.real ? real : dt * TS; const k = Math.min(1, a.t / a.d); if (a.f) a.f(a.e(k)); if (k < 1) anims.push(a); else a.res(); } }

// ---- hạt và chữ bay ----
let parts = [], floats = [], shk = 0;
function burst(x, y, n, o = {}) { if (calm()) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = o.an != null ? o.an + (Math.random() - .5) * (o.sp || 1) : Math.random() * 6.283, v = (o.v || 160) * (.35 + Math.random() * .8); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g == null ? 260 : o.g, t: 0, life: (o.life || 600) * (.6 + Math.random() * .6), s: (o.s || 6) * (.6 + Math.random() * .8), c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c, k: o.k || 'dot', r: Math.random() * 6, vr: (Math.random() - .5) * 9, ic: o.ic }); } nudge(900); }
const ring = (x, y, c, r = 60, lw = 8) => { parts.push({ x, y, vx: 0, vy: 0, g: 0, t: 0, life: 380, s: r, c, k: 'ring', lw }); nudge(500); };
const coH = s => String(s).includes('{'); // chữ có hình trong ngoặc nhọn, xem bt.js
function float(x, y, s, c, size = 26, o = {}) { const rg = (t, z, f) => coH(t) ? bhW(t, z, f) : tw_(t, z, f), hw = Math.max(rg(s, size, 'd'), o.sub ? rg(o.sub, 16, 'x') : 0) / 2 + 7; floats.push({ x: clamp(x, hw, W - hw), y, s, c, size, t: 0, life: o.life || 950, sub: o.sub, sc: o.sc, dx: o.dx || 0 }); nudge(1100); }
const EC = {
  lua: ['#f7661e', '#ffd94a', '#d62e14'], nuoc: ['#248ae0', '#d8f6ff', '#135ba6'], dien: ['#ffca18', '#fff9c4', '#e38c00'], co: ['#5eb83e', '#d2f58a', '#2d7826'],
  bang: ['#4ad4fa', '#f2feff', '#1d8eb8'], vo: ['#d62839', '#ffb8b0', '#821220'], doc: ['#9634cc', '#b8ff5e', '#521875'], dat: ['#b8763e', '#f0c98e', '#73421e'],
  gio: ['#4cccb5', '#e8fff9', '#248f7e'], via: ['#7c6ee6', '#f3f0ff', '#433699'], dem: ['#3c2668', '#bc8aff', '#160e29'], sat: ['#7d99b0', '#eef6fc', '#43596b'],
  x: ['#f8ecd2', '#d9cdb8', '#fff'],
};
function drawParts(dt) {
  if (dungMs > 0) dt *= .12;  const s = dt / 1000 * TS;
  parts = parts.filter(p => (p.t += dt * TS) < p.life);
  for (const p of parts) {
    p.x += p.vx * s; p.y += p.vy * s; p.vy += p.g * s; p.r += p.vr * s; const k = p.t / p.life; G.globalAlpha = k > .6 ? (1 - k) / .4 : 1; G.fillStyle = p.c;
    if (p.k === 'ring') { G.strokeStyle = p.c; G.lineWidth = p.lw * (1 - k); G.beginPath(); G.arc(p.x, p.y, p.s * EASE.out(k), 0, 7); G.stroke(); }
    else if (p.k === 'snow') { veBongTuyet(p.x, p.y, p.s * .55, G.globalAlpha * .9, p.r); }
    else if (p.k === 'ico') { const z = p.s * 2.4; G.save(); G.translate(p.x, p.y); G.rotate(p.vr * k * .4); G.drawImage(icoOf(p.ic, 28 * RS()), -z / 2, -z / 2, z, z); G.restore(); }
    else if (p.k === 'card') { G.save(); G.translate(p.x, p.y); G.rotate(p.r); G.scale(Math.cos(p.r * 1.7), 1); G.fillRect(-p.s * .5, -p.s * .7, p.s, p.s * 1.4); G.restore(); }
    else { G.beginPath(); G.arc(p.x, p.y, p.s * (1 - k * .6), 0, 7); G.fill(); }
  }
  G.globalAlpha = 1;
  floats = floats.filter(f => (f.t += dt * Math.max(1, TS * .8)) < f.life);
  for (const f of floats) { const k = f.t / f.life, pop = k < .14 ? EASE.back(k / .14) : 1; G.save(); G.translate(f.x + f.dx * k, f.y - 34 * EASE.out(k)); G.scale(pop, pop); G.globalAlpha = k > .72 ? (1 - k) / .28 : 1; (coH(f.s) ? bh : tx)(f.s, 0, 0, f.size, f.c, { f: 'd', al: 'center', out: INK, goi: 0 }); if (f.sub) (coH(f.sub) ? bh : tx)(f.sub, 0, f.size * .82 + (coH(f.sub) ? 3 : 0), coH(f.sub) ? 16 : 13.5, f.sc || '#fff', { f: 'x', al: 'center', out: INK, ow: 4, goi: 0 }); G.restore(); }
  G.globalAlpha = 1;
}

let liveT = ''; const say = s => { if (s !== liveT) { liveT = s; if (LIVE) LIVE.textContent = s; } };

// ---- thông báo ngắn ----
let toastS = null;
const toast = s => { toastS = { s, t: 0 }; say(s); nudge(2600); };
function drawToast(dt) { if (!toastS) return; toastS.t += dt; const t = toastS.t; if (t > 2400) { toastS = null; return; } const k = Math.min(1, t / 160) * Math.min(1, (2400 - t) / 200), ls = lines(toastS.s, Math.min(W - 70, 460), 14.5, 'x'), w = Math.max(...ls.map(l => tw_(l, 14.5))) + 34, h = ls.length * 20 + 18; G.globalAlpha = k; rr(W / 2 - w / 2, 48 - (1 - k) * 14, w, h, 14, INK, GOLD, 2.5); ls.forEach((l, i) => tx(l, W / 2, 48 - (1 - k) * 14 + 9 + 20 * (i + .5), 14.5, PAPER, { al: 'center' })); G.globalAlpha = 1; }
