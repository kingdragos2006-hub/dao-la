// Trang giả: nạp ĐÚNG danh sách file của build.py, đúng thứ tự, kể cả src/chay.js với vòng requestAnimationFrame thật của trang.
// Canvas #san là WebGL2 phần mềm, canvas #game là Skia, thời gian giả, sự kiện chạm thật. Không phải trình duyệt.
const { performance } = require('perf_hooks'); const fs = require('fs'), vm = require('vm'), path = require('path'), { execFileSync } = require('child_process'); const { createCanvas, Path2D, GlobalFonts } = require('@napi-rs/canvas'), createGL = require('gl'); const { anh, R } = require('../tools/may.cjs');

// danh sách file lấy thẳng từ build.py, khỏi chép tay rồi lệch
function dsFile() {
  const s = fs.readFileSync(R + '/build.py', 'utf8').split('\n').filter(l => /^(import|R=|G=|L=|F=)/.test(l)).join('\n').replace('__file__', JSON.stringify(R + '/build.py'));
  return JSON.parse(execFileSync('python3', ['-I', '-c', s + '\nimport json;print(json.dumps(F))'], { encoding: 'utf8' }));
}
const flush = () => new Promise(r => setImmediate(r));

/* o: w, h, dpr, seed, gl: 'that' | 'khong' (máy không có WebGL2) | 'gia' (không có bộ vẽ, chỉ đếm), ve: 'khong' (chỉ đếm, mặc định) | 'that' (vẽ mọi khung) | số n (vẽ thật mỗi n lần) */
async function moTrang(o = {}) {
  const { w = 926, h = 418, dpr = 1, seed = 7, web = 'that', files = dsFile(), them = '' } = o; let ve = o.ve || 'khong', T = 1000, tid = 1, s = seed >>> 0, raf = [], rid = 1; const timers = new Map(), nghe = {}, D = { loi: [], canhBao: [], ghiMay: [], mang: [], tailai: 0, canvas: 0, ve: 0, veThat: 0, vuong: [], msVe: 0, gl: { goi: 0, tam: 0, goiB: 0, tamB: 0, tex: [], buf: 0, bufN: 0 }, gc: {} };
  const them_ = (el, k, f) => { (nghe[el] = nghe[el] || {}); (nghe[el][k] = nghe[el][k] || new Set()).add(f); }, bo = (el, k, f) => { nghe[el] && nghe[el][k] && nghe[el][k].delete(f); };
  const ban = (el, k, e = {}) => { e = Object.assign({ type: k, cancelable: true, preventDefault() { this.dung = 1; }, stopPropagation() {} }, e); for (const f of [...(nghe[el] && nghe[el][k] || [])]) try { f(e); } catch (er) { D.loi.push('nghe ' + el + ':' + k + ' ' + (er.stack || er)); } return e; };
  const gan = (c, el) => { c.style = {}; c.addEventListener = (k, f) => them_(el, k, f); c.removeEventListener = (k, f) => bo(el, k, f); c.setPointerCapture = () => {}; c.releasePointerCapture = () => {}; c.getRootNode = () => doc; return c; };
  const mk = () => { D.canvas++; const c = createCanvas(4, 4); c.style = {}; c.addEventListener = () => {}; c.removeEventListener = () => {}; return c; };
  const hud = gan(createCanvas(300, 150), 'game'); hud.getBoundingClientRect = () => ({ left: 0, top: 0, width: g.innerWidth, height: g.innerHeight });
  // canvas #san: đổi cỡ thì đổi cả bộ đệm vẽ như trình duyệt
  let gl = null, W = 300, H = 150; if (web === 'that') { gl = createGL(300, 150, { antialias: true, preserveDrawingBuffer: true, alpha: false }, { contextType: 'webgl2' }); const doi = gl.getExtension('STACKGL_resize_drawingbuffer'); D.doiCo = () => doi.resize(W, H); }
  const san = gan({ getContext: k => web === 'that' ? (/webgl2/.test(k) ? gl : null) : null, get width() { return W; }, set width(v) { W = Math.max(1, v | 0); if (gl) D.doiCo(); D.doiSan = (D.doiSan || 0) + 1; }, get height() { return H; }, set height(v) { H = Math.max(1, v | 0); if (gl) D.doiCo(); } }, 'san');
  if (gl) dem(gl, D);
  const bootSpan = { textContent: '' }, boot = { con: true, remove() { this.con = false; } }, ve2d = { hidden: true, href: '' }, live = { textContent: '' }, el = { game: hud, san, boot, ve2d, live };
  const doc = { hidden: false, documentElement: { style: {} }, fullscreenElement: null, getElementById: id => id === 'boot' && !boot.con ? null : el[id] || null, querySelector: q => q === '#boot span' ? (boot.con ? bootSpan : null) : null, createElement: t => t === 'canvas' ? mk() : { style: {}, setAttribute() {}, appendChild() {} }, createElementNS: (n, t) => doc.createElement(t), addEventListener: (k, f) => them_('doc', k, f), removeEventListener: (k, f) => bo('doc', k, f), fonts: { load: f => { D.font = (D.font || 0) + 1; return Promise.resolve([]); }, ready: Promise.resolve() } };
  const M = {}; for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k]; M.random = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const cam = n => function () { D.mang.push(n + ' ' + [...arguments].map(String).join(' ').slice(0, 80)); throw new Error('mạng bị chặn: ' + n); };
  const kho = { getItem: k => null, setItem: (k, v) => { D.ghiMay.push(k + '=' + v); }, removeItem: k => { D.ghiMay.push('xoá ' + k); }, clear() { D.ghiMay.push('clear'); } };
  const st = e => e && (e.stack || e.message) || String(e), con = { log() {}, info() {}, debug() {}, warn: (...a) => { D.canhBao.push(a.map(st).join(' ')); }, error: (...a) => { D.loi.push('console.error ' + a.map(st).join(' ')); } };
  const g = { console: con, Path2D, Math: M, atob: x => Buffer.from(x, 'base64').toString('latin1'), btoa: x => Buffer.from(x, 'latin1').toString('base64'), innerWidth: w, innerHeight: h, devicePixelRatio: dpr, performance: { now: () => T }, Date: Object.assign(function (...a) { return new Date(...a); }, { now: () => 1.8e12 + T }), navigator: { userAgent: 'node' }, localStorage: kho, sessionStorage: kho, document: doc, location: { href: 'about:srcdoc', reload() { D.tailai++; } }, screen: { orientation: { lock: () => Promise.reject(new Error('không cho khoá')) } }, fetch: cam('fetch'), XMLHttpRequest: cam('XHR'), WebSocket: cam('WebSocket'), Worker: cam('Worker'), Image: cam('Image'), open: cam('open'),
    getComputedStyle: () => ({ getPropertyValue: k => (o.vien && o.vien[k]) || '0px' }), matchMedia: q => ({ matches: !!(o.calm && /reduced-motion/.test(q)), addEventListener() {} }), requestAnimationFrame: f => { raf.push([rid, f]); return rid++; }, cancelAnimationFrame: i => { raf = raf.filter(r => r[0] !== i); }, addEventListener: (k, f) => them_('win', k, f), removeEventListener: (k, f) => bo('win', k, f), setTimeout: (f, ms = 0) => { timers.set(tid, { at: T + (+ms || 0), f }); return tid++; }, clearTimeout: i => timers.delete(i), queueMicrotask };
  g.window = g; g.self = g; vm.createContext(g); const lay = x => vm.runInContext(x, g);
  const tcKN = e => { D.loi.push('unhandledRejection ' + st(e)); ban('win', 'unhandledrejection', { reason: e }); }; process.on('unhandledRejection', tcKN);
  D.gio = () => performance.now(); g.__D = D; const doc1 = f => { let q = fs.readFileSync(path.join(R, f), 'utf8'); if (process.env.VA) for (const [ff, a, b] of require(path.resolve(process.env.VA))) if (ff === f) { if (!q.includes(a)) throw new Error('bản vá không khớp ' + f + ': ' + a.slice(0, 60)); q = q.replace(a, () => b); } return q; }; D.ms = {}; const cham1 = (f, n) => { const a = process.hrtime.bigint(); const r = f(); D.ms[n] = (D.ms[n] || 0) + Number(process.hrtime.bigint() - a) / 1e6; return r; };
  for (const f of files) { if (f === 'src/chay.js') { lay(NGHE_TRANG); if (them) lay(them); } cham1(() => vm.runInContext(doc1(f), g, { filename: f }), 'nạp ' + (f.startsWith('luoi') ? 'luoi' : f)); }
  g.__ve = (r, goc, a) => { const [sc, c] = a; if (c.isPerspectiveCamera) D.ve++; else D.veBien = (D.veBien || 0) + 1; if (ve === 'that' || ve > 0 && D.ve % ve === 0) { D.veThat++; const t = process.hrtime.bigint(); const q = goc.apply(r, a); D.msVe += Number(process.hrtime.bigint() - t) / 1e6; return q; } sc.updateMatrixWorld(); c.parent || c.updateMatrixWorld(); };

  // một nhịp màn hình: hẹn giờ tới hạn, rồi các hàm chờ khung hình, rồi các lời hứa
  const t = { g, lay, D, hud, san, gl, el, nghe, ban, flush, get T() { return T; }, datVe(v) { ve = v; }, zo: null };
  t.khung = async ms => { T += ms; for (const [i, q] of [...timers]) if (q.at <= T) { timers.delete(i); try { q.f(); } catch (e) { D.loi.push('hẹn giờ ' + st(e)); } } await flush(); if (!doc.hidden) { const l = raf; raf = []; for (const [, f] of l) try { f(T); } catch (e) { D.loi.push('khung hình ' + st(e)); } await flush(); } };
  t.nhip = async (ms, buoc = t.buoc || 16.7) => { const end = T + ms; while (T < end - .01) await t.khung(buoc); };
  t.doi = async (f, max = 90000, buoc) => { const t0 = T; while (!lay(f)) { await t.khung(buoc || t.buoc || 16.7); if (T - t0 > max) throw new Error('chờ quá lâu: ' + f + ' | màn ' + lay('scr.name') + ' anims ' + lay('anims.length') + ' dien ' + lay('SAN.dangDien')); } };
  const e = (k, x, y, id = 1) => ban('game', k, { clientX: x, clientY: y, pointerId: id, isPrimary: true });
  t.chamPx = async (x, y, giu = 50) => { e('pointerdown', x, y); await t.nhip(giu); e('pointerup', x, y); await t.nhip(17); };
  t.keoPx = async (x0, y0, x1, y1) => { e('pointerdown', x0, y0); for (let i = 1; i <= 8; i++) { e('pointermove', x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * i / 8); await t.khung(16.7); } e('pointerup', x1, y1); await t.nhip(17); };
  t.zo = id => lay(`(() => { const z = [...zones].reverse().find(z => z.id === '${id}'); return z && { x: z.x, y: z.y, w: z.w, h: z.h }; })()`); t.px = (x, y) => lay(`(() => { const a = (${x} + OX) * U, b = (${y} + OY) * U; return ROT ? [PW - b, a] : [a, b]; })()`);
  t.nut = async (id, dx = .5, dy = .5) => { const z = t.zo(id); if (!z) throw new Error('không thấy nút ' + id + ' ở màn ' + lay('scr.name') + ': ' + lay('zones.map(z => z.id).join()')); await t.chamPx(...t.px(z.x + z.w * dx, z.y + z.h * dy)); };
  // chạm vào một con thú: chỗ giữa thân của nó trên màn hình lúc này, tính bằng chính máy quay của sân
  t.choCon = (side, i) => lay(`(() => { const c = SAN.cons.find(c => c.side === ${side} && c.i === ${i}); const p = SAN.chieu(c.noi('tam')); return ROT ? [PW - p.y, p.x] : [p.x, p.y]; })()`);
  t.con = async (side, i) => { await t.chamPx(...t.choCon(side, i)); };
  // ghép hai lớp như mắt người chơi thấy. xoay: trang tự nằm ngang thì quay ảnh lại cho dễ nhìn
  t.ghep = (o2 = {}) => {
    const cw = g.innerWidth, ch = g.innerHeight, q = o2.q || g.devicePixelRatio, c = createCanvas(Math.round(cw * q), Math.round(ch * q)), x = c.getContext('2d'); x.fillStyle = '#123f4c'; x.fillRect(0, 0, c.width, c.height);
    if (gl && lay('SAN.mo_') && !lay('DOC')) { const cu = ve; ve = 'that'; if (!o2.giu) lay('SAN.ve()'); ve = cu; const im = anh(gl, W, H), st = san.style, sw = parseFloat(st.width), sh = parseFloat(st.height); x.save(); x.scale(q, q); if (st.transform && st.transform !== 'none') { const m = /translateX\(([\d.]+)px\) rotate\(90deg\)/.exec(st.transform); if (!m) throw new Error('css lạ ' + st.transform); x.translate(+m[1], 0); x.rotate(Math.PI / 2); } x.drawImage(im, 0, 0, sw, sh); x.restore(); }
    x.drawImage(hud, 0, 0, parseFloat(hud.style.width) * q, parseFloat(hud.style.height) * q);
    if (!ve2d.hidden) { x.save(); x.scale(q, q); x.font = '800 17px "Be Vi"'; const s = 'Bấm đây để mở Đảo Lá bản 2D', bw = x.measureText(s).width + 50, bx = cw / 2 - bw / 2, by = ch - 14 - 52; x.fillStyle = '#f0b42e'; x.strokeStyle = '#2a1820'; x.lineWidth = 3; x.beginPath(); x.roundRect(bx, by, bw, 52, 14); x.fill(); x.stroke(); x.fillStyle = '#2a1820'; x.textAlign = 'center'; x.fillText(s, cw / 2, by + 32); x.restore(); }
    if (boot.con) { x.fillStyle = 'rgba(18,63,76,1)'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; x.font = 40 * q + 'px "Be Vi"'; x.fillText('BOOT: ' + bootSpan.textContent, 40 * q, 80 * q); }
    if (lay('ROT') && !o2.nguyen) { const d = createCanvas(c.height, c.width), y = d.getContext('2d'); y.translate(0, c.width); y.rotate(-Math.PI / 2); y.drawImage(c, 0, 0); return d; } return c;
  };
  t.chup = (ten, o2) => { const f = `${R}/shots/trang_${ten}.png`; fs.writeFileSync(f, t.ghep(o2).toBuffer('image/png')); return f; };
  t.dong = () => { process.off('unhandledRejection', tcKN); if (gl) { const x = gl.getExtension('STACKGL_destroy_context'); x && x.destroy(); } };
  await flush(); return t;
}

// đếm ở mức WebGL: lượt vẽ, tam giác, tách bóng (khung đệm riêng) và hình chính; ảnh và số liệu gửi lên
function dem(gl, D) {
  const Q = D.gl; let fb = null; const bf = gl.bindFramebuffer.bind(gl); gl.bindFramebuffer = (a, b) => { fb = b; return bf(a, b); }; const ghi = (n, ins) => { const tam = n / 3 * (ins == null ? 1 : ins); if (fb) { Q.goiB++; Q.tamB += tam; } else { Q.goi++; Q.tam += tam; } };
  const boc = (k, f) => { const goc = gl[k]; if (typeof goc !== 'function') return; gl[k] = function (...a) { f(a); if (D.khongVe && /^draw/.test(k)) return; return goc.apply(gl, a); }; };
  boc('drawElements', a => ghi(a[1])); boc('drawArrays', a => ghi(a[2])); boc('drawElementsInstanced', a => ghi(a[1], a[4])); boc('drawArraysInstanced', a => ghi(a[2], a[3]));
  boc('texImage2D', a => Q.tex.push(['tai', a.length > 6 ? a[3] + 'x' + a[4] : 'canvas'])); boc('texSubImage2D', a => Q.tex.push(['sua', a.length > 7 ? a[4] + 'x' + a[5] : a[6] && a[6].width ? 'canvas ' + a[6].width + 'x' + a[6].height : 'canvas'])); boc('texStorage2D', a => Q.tex.push(['moi', a[3] + 'x' + a[4]])); boc('bufferData', a => { Q.buf++; Q.bufN += a[1] && a[1].byteLength || +a[1] || 0; }); boc('bufferSubData', a => { Q.buf++; Q.bufN += a[2] && a[2].byteLength || 0; }); boc('linkProgram', () => { Q.prog = (Q.prog || 0) + 1; });
  D.demLai = () => { const c = { ...Q, tex: Q.tex.slice() }; Object.assign(Q, { goi: 0, tam: 0, goiB: 0, tamB: 0, tex: [], buf: 0, bufN: 0 }); return c; };
}

// cài tai nghe vào trang: bọc SAN.mo để chặn bước vẽ, vuong để đếm sự cố, SAN.dien để soi trạng thái sau mỗi màn diễn. Chạy ngay trước src/chay.js
const NGHE_TRANG = `{
  const D = __D; const mo = SAN.mo; SAN.mo = function (cv) { const k = mo.call(this, cv); if (this.r) { const goc = this.r.render, r = this.r; r.render = (...a) => __ve(r, goc, a); } return k; };
  const v0 = vuong; vuong = function (e) { D.vuong.push((e && e.stack || e) + ' | màn ' + scr.name); return v0(e); };
  D.dien = 0; D.soi = []; D.xong = []; const dg = SAN.dien; SAN.dien = async function (evs) { D.dien++; const lan = this.lanDien, t0 = now, the = evs.find(e => e.t === 'card'); let r; try { r = await dg.call(this, evs); } finally { if (this.lanDien === lan && typeof SOI_SAU === 'function') SOI_SAU(evs, now - t0, the); } return r; };
}`;
module.exports = { moTrang, dsFile, createCanvas, R, flush };
