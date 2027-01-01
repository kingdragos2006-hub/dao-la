// ===== Tết trong từng màn (2): đặt hình. Nạp sau mọi màn, bọc các hàm vẽ sẵn có, không đụng luật, số, vùng chạm =====
// dây treo dưới thanh trên: mỗi màn một kiểu, vẽ một lần rồi giữ tấm ảnh
const TET_DAY = {
  da: [['den', .27, 46]], thu: [['hoadao', .62, 30], ['canhdao', .8, 30]], trang: [['hoamai', .6, 30], ['canhmai', .8, 30]], do: [['lixi', .27, 44], ['hoamai', .42, 44]], duyen: [['nut', .33, 40]], hanh: [['chung', .22, 46], ['hoadao', .42, 46]],
  bat: 'co', tron: 'co', pvp: 'ngu', nhanh: [['hoamai', .6, 30], ['hoadao', .6, 30]], start: [['hoadao', .62, 34], ['hoamai', .62, 34]],
}, TET_MAU = ['#d93829', '#ffc838', '#3f9c5a', '#3d7fc4', '#f4ead2'];
function tetDay(x, y, w, ten) {
  const v = TET_DAY[ten]; if (!v) return 0; const r = Math.min(3, RS()), k = 'day|' + ten + '|' + Math.round(w) + '|' + r; let c = TET_KHO.get(k);
  if (!c) { if (TET_KHO.size > 90) TET_KHO.delete(TET_KHO.keys().next().value); c = mkCanvas(Math.ceil(w * r), Math.ceil(26 * r)); const g = c.getContext('2d'); g.scale(r, r); g.lineJoin = g.lineCap = 'round'; const co = typeof v === 'string', b = co ? 24 : v[0][2], n = Math.max(3, Math.round(w / b)), B = w / n;
    g.beginPath(); g.moveTo(0, 2); for (let i = 0; i < n; i++) g.quadraticCurveTo((i + .5) * B, co ? 5 : 8, (i + 1) * B, 2); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(); g.lineWidth = 1.6; g.strokeStyle = ten === 'thu' || ten === 'trang' || ten === 'start' ? '#8a5a38' : '#e0a93c'; g.stroke();
    for (let i = 0; i < n; i++) { const X = (i + .5) * B; if (co) { const m = TET_MAU[i % (v === 'ngu' ? 5 : 2)]; g.beginPath(); g.moveTo(X - 7.5, 3); g.lineTo(X + 7.5, 3); if (v === 'ngu') { g.lineTo(X + 7.5, 13); g.lineTo(X, 17); g.lineTo(X - 7.5, 13); } else g.lineTo(X, 16); g.closePath(); g.fillStyle = m; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke(); } else { const [t, s] = v[i % v.length]; if (/^(hoa|canh)/.test(t)) tetVe(t, X, 5 + (i % 3) * 1.4, s, { tam: 1, q: i * .9 }, g); else tetVe(t, X, 4.5, s, { treo: 1 }, g); } } TET_KHO.set(k, c); }
  G.drawImage(c, x, y, w, 26); return 1;
}
// gỡ hình Tết cũ khi tắt; khi bật thì thay lớp tuyết trên nút bằng vài cánh hoa đậu
{
  const d0 = veDayDen, h0 = veHoaTet, c0 = drawScene, f0 = veFab, k0 = veKhongKhiMap;
  veDayDen = (x, y, w, t) => { if (!tetOn()) return; if (y > 30 && y < 50 && tetDay(x - 6, 38, w + 12, tetMan())) return; d0(x, y, w, t); };
  veHoaTet = (x, y, r, mai, g) => { if (tetOn()) h0(x, y, r, mai, g); };
  veTuyetNut = (x, y, w, h) => {
    if (!tetOn() || w < 52 || h < 24) return; const sd = Math.round(x * 7 + w * 3 + h) % 97, n = w > 190 ? 4 : w > 110 ? 3 : 2, s = clamp(h / 46, .62, 1);
    for (let i = 0; i < n; i++) { const u = ((sd * (i + 3) * 37) % 101) / 101, X = x + 12 + (w - 30) * ((i + .15 + u * .7) / n); tetVe((sd + i) % 3 ? 'canhdao' : 'canhmai', X, y + 1.2 + u * 1.6, s * (.75 + u * .3), { tam: 1, q: u * 3 - 1.2 }); }
  };
  const g0 = veGocTrien; veGocTrien = (x, y, w, h, r) => { // hộp thoại: cụm hoa đậu ngoài hai góc, mỗi cỡ hộp một loại
    g0(x, y, w, h, r); if (w < 200 || h < 120) return; const t = TET_GOC[Math.round(w * 3 + h) % TET_GOC.length]; for (const k of [0, 1]) { const X = k ? x + w - 3 : x + 3, Y = k ? y + h - 3 : y + 3, f = k ? -1 : 1; if (/^hoa/.test(t)) { for (const [a, b, s, q] of [[-7, 12, .62, .4], [14, -6, .7, 1], [-2, -2, 1, 0]]) tetVe(t, X + a * f, Y + b * f, s, { tam: 1, q }); } else if (k) { tetVe('hoadao', X + 2, Y + 2, .9, { tam: 1 }); tetVe('hoamai', X - 13, Y + 5, .62, { tam: 1 }); } else tetVe(t, X - 3, Y - 2, 27 / TET_HINH[t][1], { tam: 1, q: -.22 }); }
  };
  veKhongKhiMap = (dt, D, box) => { if (!box) k0(dt, D, box); }; // đảo 3D có hoa bay, pháo hoa riêng rồi
  drawScene = function (g, key, x, y, w, h) { const r = c0.apply(this, arguments); if (g === G && !x && !y && w === W && h === H && tetOn()) tetCanh(key); return r; };
  veFab = dt => { if (tetOn()) try { tetCuoi(dt); } catch (e) { if (!tetCuoi.loi) { tetCuoi.loi = 1; console.warn('Tết', e); } } f0(dt); };
}
const tetMan = () => { const n = scr && scr.name || ''; return n === 'detail' || n === 'xemthu' ? 'trang' : n === 'xemht' ? 'hanh' : n; };
const TET_PHAO = new PhaoSan(90); let tetPhaoSau = 0, tetPhaoLuc = 0;
function tetPhao(xa, y0, y1, chan, sc, cach = 4200) { // pháo hoa xa sau lưng cảnh đêm: thưa, tắt khi máy xin giảm chuyển động
  if (calm()) return; const dt = clamp(now - tetPhaoLuc, 0, 50); tetPhaoLuc = now; if (now >= tetPhaoSau) { tetPhaoSau = now + cach + Math.random() * 2200; const [a, b] = xa[Math.random() * xa.length | 0]; TET_PHAO.ban(W * (a + Math.random() * (b - a)), H * (y0 + Math.random() * (y1 - y0)), { sc, startY: H * chan, im: true }); } TET_PHAO.stepDraw(dt, G);
}
const tetNhip = (q, v, p = 0) => calm() ? 0 : Math.sin(now * .001 * v + p) * q;
// cảnh nền 2D: mỗi nơi một món, đứng đúng mặt đất, mặt nước, cành cây của cảnh đó
function tetCanh(key) {
  const d = /_d$/.test(key) || key === 'da2', k = key.replace('_d', ''), m = tetMan(), s = Math.min(W / 926, H / 418) * (H > 600 ? .86 : 1), t = d ? '_' : '';
  if (/^(thu|do|duyen|hanh|start|nhanh)$/.test(m)) return; // các màn này phủ tối nền, hình nằm trên thanh và góc khung
  if (d && m !== 'title') tetPhao(k === 'nom' ? [[.12, .4], [.55, .68]] : [[.3, .62], [.86, .95]], .12, .3, .56, .62);
  const V = (ten, x, y, c, o) => tetVe(ten, W * x, H * y, s * c, Object.assign({ dem: d }, o));
  if (k === 'suong') { V('daochau', .17, .525, .5); V('daochau', .268, .525, .5, { lat: 1 }); V('thuyen', .72, .745 + tetNhip(.003, 1.1), .58, { q: tetNhip(.02, .9) }); V('en', .5 + tetNhip(.02, .3), .2 + tetNhip(.01, .9), .5); V('en', .545 + tetNhip(.02, .3, .4), .235 + tetNhip(.01, .9, 1), .36); }
  else if (k === 'nom') { V('thuyen', .3, .64 + tetNhip(.004, 1), .66, { q: tetNhip(.022, .8) }); V('thuyen', .63, .6 + tetNhip(.003, .9, 2), .4, { lat: 1, q: tetNhip(.02, .9, 1) }); V('en', .36 + tetNhip(.02, .3), .19 + tetNhip(.01, .8), .46); }
  else if (k === 'sam') { V('neu', .13, .8, .78); V('neu', .88, .79, .7, { lat: 1 }); V('trong', .2, .81, .5); V('quat', .815, .8, .42); }
  else if (/^da/.test(key) && k !== 'dao') { for (const [x, y, c, p] of [[.05, .13, .62, 0], [.33, .15, .5, 1], [.22, .415, .56, 2], [.68, .265, .58, 3], [.93, .22, .5, 4], [.72, .565, .5, 5], [.12, .715, .44, 6]]) V('den', x, y, c, { treo: 1, q: tetNhip(.07, 1.3, p), dem: 0 }); V('doi', .47, .3, .62, { treo: 1 }); V('doi', .535, .3, .62, { treo: 1 }); }
  else if (k === 'dao' && m === 'title') { V('dao', 1, .03, 1.18, { goc: 1, lat: 1, q: tetNhip(.012, .9) }); V('mai', 0, .135, .95, { goc: 1, q: tetNhip(.014, .8, 1) }); V('en', .31 + tetNhip(.015, .4), .44 + tetNhip(.012, 1), .55); V('en', .285 + tetNhip(.015, .4, .5), .5 + tetNhip(.012, 1, 1), .4); V('quat', .318, .868, .46); V('cuc', .36, .892, .5); V('daochau', .68, .87, .5); V('cuc', .637, .893, .5); }
}
// hình nhỏ trên thanh: chỉ vẽ vào khoảng thật sự trống của khung hình vừa vẽ
const TET_THANH = { map: ['en', 'den', 'dao', 'den', 'en'], mapdem: ['den', 'den', 'den', 'den', 'den'], da: ['dao', 'den', 'den', 'den', 'mai'], thu: ['dao', 'lan'], do: ['phaongang', 'lixi', 'quat'], duyen: ['en', 'nut', 'en'], hanh: ['mut', 'chung', 'mut'], bat: ['trong', 'lan', 'trong'] };
function tetCuoi() {
  const m = tetMan(), L = TET_THANH[m === 'map' && scr.dem ? 'mapdem' : m];
  if (L) { let a = m === 'da' || m === 'map' ? 170 : m === 'hanh' ? 185 : 60, b = thanh.rx || W; for (const z of zones) if (z.y < 34 && z.y + z.h > 4 && z.h < 60 && z.w < W * .4) { if (z.x + z.w <= b + 4 && z.x < W * .6) a = Math.max(a, z.x + z.w); else if (z.x > W * .6) b = Math.min(b, z.x); } a += 14; b -= 12;
    const ds = []; let w = 0; for (const t of L) { if (t === 'phaongang') continue; const [q, h] = TET_HINH[t], s = Math.min(.62, 31 / h), e = q * s + 16; if (w + e > b - a) break; ds.push([t, s, q * s]); w += e; } let x = (a + b) / 2 - w / 2 + 8; ds.forEach(([t, s, q], i) => { tetVe(t, x + q / 2, 19.5 + (t === 'en' ? tetNhip(2, 1.4, i) : 0), s, { tam: 1, lat: i > ds.length / 2, q: t === 'den' ? tetNhip(.05, 1.3, i) : 0 }); x += q + 16; }); }
  if (m === 'trang') { let b = W; for (const z of zones) if (z.y < 20 && z.x > W * .3 && z.w > 60 && z.w < W * .3) b = Math.min(b, z.x); if (b < W * .7) for (const k of [0, 1]) tetVe('doi', k ? b - 27 : 19, 84, Math.min(1, H / 460), { treo: 1, q: tetNhip(.025, 1, k) }); }
  else if (m === 'bat') { let y = 0, a = W; for (const z of zones) if (z.x > W * .6 && z.y > 60) { y = Math.max(y, z.y + z.h); a = Math.min(a, z.x); } const c = H - 4 - (y + 16); if (c > 48) { const q = Math.min(.62, c / 132); tetVe('daochau', W - 108, H - 3, q); tetVe('quat', W - 108 - 84 * q, H - 3, q * .96); tetVe('cuc', W - 108 - 158 * q, H - 3, q); } }
  else if (m === 'start') { const k = clamp(H / 418, .8, 1.3) * .44; tetVe('dao', W * .41, 20, k, { tam: 1 }); tetVe('mai', W * .41 + 74 * k / .44, 20, k, { tam: 1, lat: 1 }); }
  else if (m === 'pvp' && scr.sess == null && W > 620) { tetVe('trong', W - 24, 20, .42, { tam: 1 }); tetVe('lan', W - 62, 20, .36, { tam: 1, q: tetNhip(.06, 4) }); }
  else if (m === 'result') { const th = scr.o && scr.o.win, y = 46; tetVe(th ? 'lan' : 'dao', W * .5 - 190, y, th ? .47 : .5, { q: th ? tetNhip(.08, 5) : 0 }); tetVe(th ? 'lan' : 'dao', W * .5 + 190, y, th ? .47 : .5, { lat: 1, q: th ? -tetNhip(.08, 5, 1) : 0 }); if (th) { tetVe('trong', W * .5 - 250, y, .5); tetVe('trong', W * .5 + 250, y, .5, { lat: 1 }); tetVe('phao', 12, 0, .44, { treo: 1 }); tetVe('phao', W - 12, 0, .44, { treo: 1 }); } }
}
// góc hộp thoại: cụm hoa đậu ngoài mép, mỗi hộp một loại
const TET_GOC = ['hoadao', 'hoamai', 'quat', 'den', 'cuc', 'lixi'];
