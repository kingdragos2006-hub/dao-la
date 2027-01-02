// ===== Tết trong từng màn: hình vẽ riêng, dây treo riêng và cảnh riêng cho mỗi màn. Tắt ở Cài đặt (S.opt.tet = 0) là game như thường =====
// Hình vẽ theo nét dày của game, soi ảnh thật trước khi vẽ: cành đào bích, cành mai năm cánh, quất tán nón, cúc mâm xôi, bánh chưng buộc lạt, nêu treo khánh, thuyền hoa Bình Đông.
const TET_HINH = {}, TET_KHO = new Map();
{
  const H_ = (ten, w, h, f) => { TET_HINH[ten] = [w, h, f]; };
  const net = (g, c, lw = 2.6) => { g.lineWidth = lw; g.strokeStyle = c || INK; g.stroke(); }, to = (g, c, lw = 2.6) => { g.fillStyle = c; g.fill(); if (lw) net(g, INK, lw); };
  const tron_ = (g, x, y, r, c, lw) => { g.beginPath(); g.arc(x, y, r, 0, 7); to(g, c, lw); }, elip = (g, x, y, a, b, q, c, lw) => { g.beginPath(); g.ellipse(x, y, a, b, q, 0, 7); to(g, c, lw); };
  const da = (g, p, c, lw) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); to(g, c, lw); };
  const hoa = (g, x, y, r, mai, q = 0, nut = 0) => { // hoa năm cánh; nut: nụ
    g.save(); g.translate(x, y); g.rotate(q); if (nut) { elip(g, 0, 0, r * .42, r * .6, 0, mai ? '#f7c62f' : '#d9476f', 1.6); g.restore(); return; }
    const A = mai ? '#ffd23c' : '#f26a8d', B = mai ? '#ffe98a' : '#ffb3c6'; for (let i = 0; i < 5; i++) { const a = -1.571 + i * 1.2566; g.beginPath(); g.ellipse(Math.cos(a) * r * .56, Math.sin(a) * r * .56, r * .5, r * .42, a, 0, 7); to(g, A, Math.max(1.3, r * .2)); } for (let i = 0; i < 5; i++) { const a = -1.571 + i * 1.2566; g.beginPath(); g.ellipse(Math.cos(a) * r * .6, Math.sin(a) * r * .6, r * .3, r * .22, a, 0, 7); g.fillStyle = B; g.fill(); }
    g.beginPath(); g.arc(0, 0, r * .22, 0, 7); g.fillStyle = mai ? '#c8371f' : '#ffe27a'; g.fill(); g.restore(); };
  const la = (g, x, y, q, L, c = '#6fa63c') => { g.save(); g.translate(x, y); g.rotate(q); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .5, -L * .3, L, 0); g.quadraticCurveTo(L * .5, L * .3, 0, 0); to(g, c, 1.6); g.restore(); };
  const canhCay = (g, ds, c) => { for (const k of [1, 0]) for (const [w, ...p] of ds) { g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 6) g.quadraticCurveTo(...p.slice(2)); else g.bezierCurveTo(...p.slice(2)); g.lineCap = 'round'; g.lineWidth = w + (k ? 4 : 0); g.strokeStyle = k ? INK : c; g.stroke(); } };
  const canh = mai => g => { canhCay(g, [[7, 0, 8, 40, 2, 78, 30, 128, 40], [4.5, 44, 10, 70, 6, 96, 12], [4, 74, 24, 84, 48, 76, 66], [3, 96, 35, 112, 24, 124, 18], [3, 22, 7, 30, 26, 26, 40]], mai ? '#8a5a38' : '#6a4038');
    for (const [x, y, q] of mai ? [[60, 10, -.9], [100, 46, .7], [82, 56, 2.6]] : [[58, 12, -.8], [104, 42, .9], [30, 30, 2.4], [118, 26, -.4]]) la(g, x, y, q, 13, mai ? '#a9b93f' : '#79ad45');
    for (const [x, y, r, q, n] of [[16, 4, 9, .3], [48, 8, 10, 0], [74, 7, 8, .6], [97, 11, 9.5, .2], [66, 24, 9, .9], [88, 34, 10.5, .1], [112, 37, 9, .5], [79, 50, 9, .4], [76, 67, 8, 0], [27, 24, 8, .7], [26, 40, 4.6, 0, 1], [124, 17, 5, .5, 1], [130, 41, 5, 1.4, 1], [110, 22, 4.4, .2, 1], [36, 3, 4.4, 1, 1]]) hoa(g, x, y, r, mai, q, n); };
  H_('dao', 140, 78, g => { g.translate(3, 5); canh(0)(g); }); H_('mai', 140, 78, g => { g.translate(3, 5); canh(1)(g); });
  const chau = (g, x, y, w, h, c, v) => { g.beginPath(); g.moveTo(x - w / 2, y); g.bezierCurveTo(x - w * .56, y + h * .55, x - w * .36, y + h * .8, x - w * .3, y + h); g.lineTo(x + w * .3, y + h); g.bezierCurveTo(x + w * .36, y + h * .8, x + w * .56, y + h * .55, x + w / 2, y); g.closePath(); to(g, c); g.save(); g.clip(); g.fillStyle = v; g.fillRect(x - w, y + h * .34, w * 2, h * .2); g.fillStyle = 'rgba(20,10,20,.16)'; g.fillRect(x + w * .16, y, w, h); g.restore(); g.beginPath(); g.roundRect(x - w * .56, y - 5, w * 1.12, 9, 3); to(g, c, 2.4); };
  H_('daochau', 110, 130, g => { canhCay(g, [[9, 54, 100, 50, 84, 56, 66], [6, 54, 78, 34, 66, 24, 42], [6, 55, 70, 78, 60, 86, 38], [5, 55, 66, 50, 44, 58, 20], [3.5, 34, 62, 16, 62, 12, 56], [3.5, 72, 56, 74, 40, 68, 28]], '#6a4038'); let s = 5; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (const [x, y, r] of [[24, 40, 20], [86, 38, 20], [56, 22, 20], [42, 48, 16], [72, 48, 16], [13, 56, 9], [98, 54, 8]]) { for (let i = 0; i < r * .32; i++) { const a = R() * 6.3, d = Math.sqrt(R()) * r; if (i % 4 === 3) la(g, x + Math.cos(a) * d, y + Math.sin(a) * d * .8, a, 9, '#79ad45'); else hoa(g, x + Math.cos(a) * d, y + Math.sin(a) * d * .8, 6.4 + R() * 1.6, 0, R() * 6, R() < .14); } } chau(g, 54, 98, 40, 28, '#f0ead9', '#3f78b0'); });
  H_('quat', 84, 126, g => { elip(g, 42, 92, 4, 12, 0, '#7b5636'); g.beginPath(); g.moveTo(42, 4); for (const [a, b, x, y] of [[56, 10, 55, 24], [70, 32, 65, 46], [80, 58, 72, 74], [66, 92, 42, 90], [18, 92, 12, 74], [4, 58, 19, 46], [14, 32, 29, 24], [28, 10, 42, 4]]) g.quadraticCurveTo(a, b, x, y); to(g, '#3f7d3c'); g.save(); g.clip(); g.fillStyle = '#5b9a45'; for (const [x, y, r] of [[32, 30, 13], [26, 58, 16], [44, 74, 14], [44, 44, 11]]) { g.beginPath(); g.ellipse(x, y, r, r * .7, -.3, 0, 7); g.fill(); } g.restore();
    for (const [x, y] of [[42, 16], [33, 28], [51, 31], [41, 42], [25, 46], [59, 49], [31, 60], [48, 58], [65, 68], [19, 70], [38, 76], [54, 79]]) { tron_(g, x, y, 5.4, '#ff9a24', 1.8); g.beginPath(); g.arc(x - 1.6, y - 1.8, 1.4, 0, 7); g.fillStyle = '#ffe3a0'; g.fill(); } chau(g, 42, 98, 40, 24, '#b3321f', '#f2b93a'); });
  H_('cuc', 64, 62, g => { elip(g, 32, 22, 27, 19, 0, '#5a8f3c'); let s = 3; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 21; i++) { const a = i * 2.4, d = Math.sqrt(i / 21), x = 32 + Math.cos(a) * d * 23, y = 20 + Math.sin(a) * d * 14; tron_(g, x, y, 6, i % 3 ? '#ffc928' : '#ffd95e', 1.7); g.beginPath(); g.arc(x, y, 2, 0, 7); g.fillStyle = '#e58a14'; g.fill(); } chau(g, 32, 38, 34, 20, '#c8492f', '#f0c04a'); });
  H_('neu', 84, 250, g => { canhCay(g, [[7, 20, 248, 18, 150, 22, 60], [5.5, 22, 62, 24, 20, 56, 12]], '#7fa244'); for (let y = 90; y < 240; y += 30) { g.beginPath(); g.moveTo(15, y); g.lineTo(25, y); net(g, INK, 2); } for (const [x, y, q, L] of [[56, 12, -.2, 22], [55, 13, .5, 20], [48, 11, -.9, 18], [34, 18, -1.5, 17], [26, 36, -2.4, 15], [56, 12, 1.2, 15]]) la(g, x, y, q, L, '#8fbe4c');
    g.beginPath(); g.moveTo(52, 14); g.lineTo(52, 30); net(g, '#d9a23a', 2); g.beginPath(); g.ellipse(52, 42, 12, 13, 0, 0, 7); to(g, '#d93829'); g.beginPath(); g.ellipse(52, 42, 5, 12.5, 0, 0, 7); net(g, '#ffc64a', 1.8); for (const y of [28, 54]) { g.beginPath(); g.roundRect(45, y, 14, 4.5, 1.5); to(g, '#f0b42e', 1.8); } g.beginPath(); for (const x of [48, 52, 56]) { g.moveTo(x, 59); g.lineTo(x + (x - 52) * .3, 74); } net(g, '#f4b936', 2);
    for (const [x, L, c] of [[33, 62, '#d93829'], [40, 48, '#f2b532']]) { g.beginPath(); g.moveTo(x, 22); g.bezierCurveTo(x + 8, 22 + L * .35, x - 6, 22 + L * .65, x + 4, 22 + L); g.lineTo(x + 9, 20 + L); g.bezierCurveTo(x, 20 + L * .65, x + 13, 20 + L * .35, x + 5, 21); g.closePath(); to(g, c, 1.8); } });
  H_('den', 40, 74, g => { g.beginPath(); g.moveTo(20, 0); g.lineTo(20, 12); net(g, '#f0b42e', 2.4); g.beginPath(); g.ellipse(20, 31, 17, 17, 0, 0, 7); to(g, '#d93829'); g.save(); g.clip(); g.fillStyle = 'rgba(255,190,90,.55)'; g.beginPath(); g.ellipse(18, 33, 9, 13, 0, 0, 7); g.fill(); g.restore(); for (const a of [4.5, 11]) { g.beginPath(); g.ellipse(20, 31, a, 16.6, 0, 0, 7); net(g, '#ffc64a', 1.7); } for (const y of [11, 46]) { g.beginPath(); g.roundRect(11, y, 18, 5, 2); to(g, '#f0b42e', 2); } g.beginPath(); for (const x of [14, 18, 22, 26]) { g.moveTo(x, 52); g.lineTo(20 + (x - 20) * 1.25, 70); } net(g, '#f4b936', 2.2); });
  H_('chung', 92, 62, g => { const b = (x, y, s, q) => { g.save(); g.translate(x, y); g.rotate(q); g.beginPath(); g.roundRect(-s / 2, -s / 2, s, s, 5); to(g, '#4f8a3a'); g.fillStyle = '#6ba94b'; g.beginPath(); g.roundRect(-s / 2 + 4, -s / 2 + 4, s - 12, s * .36, 3); g.fill(); for (const k of [-.18, .18]) { g.beginPath(); g.moveTo(s * k, -s / 2); g.lineTo(s * k, s / 2); g.moveTo(-s / 2, s * k); g.lineTo(s / 2, s * k); } net(g, '#f0d98c', 3); g.beginPath(); g.ellipse(-5, 0, 6, 3.4, .6, 0, 7); g.ellipse(5, 0, 6, 3.4, -.6, 0, 7); to(g, '#d93829', 1.8); g.restore(); }; b(28, 33, 42, -.14); b(64, 31, 44, .1); });
  H_('mut', 84, 56, g => { elip(g, 42, 32, 39, 20, 0, '#a2271f'); elip(g, 42, 29, 34, 15.5, 0, '#f3dfae', 2); const C = ['#f59a2c', '#f4e9d2', '#d9476f', '#7fb04a', '#f2c53a', '#b5523a']; for (let i = 0; i < 6; i++) { const a = i * 1.047 + .5; for (let k = 0; k < 4; k++) elip(g, 42 + Math.cos(a + (k % 2) * .3) * (21 + (k > 1 ? -6 : 3)), 28 + Math.sin(a + (k % 2) * .3) * (9 + (k > 1 ? -3 : 1)), 4, 2.9, a, C[i], 1.3); } elip(g, 42, 28, 8, 4.6, 0, '#2f8f86', 2); tron_(g, 42, 20, 3, '#f0b42e', 1.8); });
  H_('lixi', 72, 60, g => { for (const [x, y, q] of [[22, 34, -.38], [50, 34, .36], [36, 30, 0]]) { g.save(); g.translate(x, y); g.rotate(q); g.beginPath(); g.roundRect(-13, -21, 26, 42, 4); to(g, '#d52f23'); g.beginPath(); g.moveTo(-13, -12); g.quadraticCurveTo(0, 3, 13, -12); net(g, '#8f1a16', 2); tron_(g, 0, -1, 5.2, '#ffc838', 1.8); g.fillStyle = '#a04818'; g.fillRect(-1.6, -2.6, 3.2, 3.2); for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 7, 15); g.quadraticCurveTo(k * 2, 9, 0, 14); net(g, '#ffc838', 1.6); } g.restore(); } });
  H_('phao', 26, 120, g => { g.beginPath(); g.moveTo(13, 0); g.lineTo(13, 112); net(g, '#f0c04a', 2.4); for (let i = 0; i < 9; i++) for (const k of [-1, 1]) { g.save(); g.translate(13, 12 + i * 11); g.rotate(k * .55); g.beginPath(); g.roundRect(k > 0 ? 1 : -11, -3.6, 10, 7.6, 2); to(g, '#d8321f', 1.7); g.fillStyle = '#ffcb45'; g.fillRect(k > 0 ? 8 : -10.4, -2.4, 2.4, 5.2); g.restore(); } g.beginPath(); g.moveTo(13, 110); g.lineTo(13, 118); net(g, '#ffe07a', 3); });
  H_('doi', 30, 110, g => { g.beginPath(); g.moveTo(15, 0); g.lineTo(4, 9); g.moveTo(15, 0); g.lineTo(26, 9); net(g, '#f0b42e', 2); g.beginPath(); g.roundRect(3, 9, 24, 90, 3); to(g, '#c92a20'); g.beginPath(); g.roundRect(6.5, 13, 17, 82, 2); net(g, '#ffc64a', 1.5); for (let i = 0; i < 4; i++) { const y = 25 + i * 19; da(g, [[15, y - 6.5], [21, y], [15, y + 6.5], [9, y]], '#ffc838', 1.4); hoa(g, 15, y, 3.6, 0); } for (const x of [8, 15, 22]) { g.beginPath(); g.moveTo(x, 99); g.lineTo(x, 108); net(g, '#f4b936', 2); } });
  H_('trong', 78, 72, g => { for (const k of [-1, 1]) { g.beginPath(); g.moveTo(39 + k * 16, 48); g.lineTo(39 + k * 27, 70); net(g, INK, 7); g.beginPath(); g.moveTo(39 + k * 16, 48); g.lineTo(39 + k * 27, 70); net(g, '#8a5a34', 3.4); } g.beginPath(); g.moveTo(12, 20); g.bezierCurveTo(2, 34, 2, 44, 14, 56); g.lineTo(64, 56); g.bezierCurveTo(76, 44, 76, 34, 66, 20); g.closePath(); to(g, '#c8301f'); elip(g, 39, 20, 28, 10, 0, '#f4e2ba'); elip(g, 39, 20, 11, 4, 0, '#d8452c', 1.8); for (let i = 0; i < 7; i++) tron_(g, 13 + i * 8.7, 33 + Math.sin(i / 6 * 3.14) * 5, 2.2, '#ffc838', 1.2); for (const [a, b, c, d] of [[20, 2, 42, 18], [66, 0, 44, 17]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); net(g, INK, 6); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); net(g, '#e0b06a', 3); } });
  H_('lan', 96, 92, g => { // đầu lân múa: sừng, lông mày xù, mắt tròn, miệng rộng
    g.beginPath(); g.moveTo(14, 46); g.bezierCurveTo(4, 14, 30, 6, 48, 6); g.bezierCurveTo(66, 6, 92, 14, 82, 46); g.bezierCurveTo(92, 78, 70, 88, 48, 88); g.bezierCurveTo(26, 88, 4, 78, 14, 46); to(g, '#d7321f'); for (const k of [-1, 1]) { g.beginPath(); g.moveTo(48 + k * 30, 20); g.quadraticCurveTo(48 + k * 48, 8, 48 + k * 44, 30); g.quadraticCurveTo(48 + k * 40, 34, 48 + k * 33, 32); g.closePath(); to(g, '#ffc838', 2.2); } da(g, [[48, 0], [55, 15], [41, 15]], '#ffc838', 2.2); g.beginPath(); g.moveTo(22, 62); g.quadraticCurveTo(48, 54, 74, 62); g.quadraticCurveTo(72, 82, 48, 83); g.quadraticCurveTo(24, 82, 22, 62); to(g, '#6b1016'); g.beginPath(); g.moveTo(34, 78); g.quadraticCurveTo(48, 68, 62, 78); g.quadraticCurveTo(48, 84, 34, 78); to(g, '#f2788a', 1.6); for (let i = 0; i < 6; i++) { const x = 27 + i * 8.4; da(g, [[x - 3.6, 60.5], [x + 3.6, 60.2], [x, 67]], '#fff6de', 1.3); }
    for (const k of [-1, 1]) { tron_(g, 48 + k * 17, 40, 10.5, '#fff6de', 2.4); tron_(g, 48 + k * 15, 41, 4.8, INK, 0); g.beginPath(); g.arc(48 + k * 15 - 1.6, 39, 1.6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); for (let i = 0; i <= 5; i++) { const x = 48 + k * (6 + i * 5.4); g[i ? 'lineTo' : 'moveTo'](x, 27 - (i % 2 ? 7 : 1) + i * .5); } g.lineTo(48 + k * 31, 33); g.quadraticCurveTo(48 + k * 18, 26, 48 + k * 6, 31); g.closePath(); to(g, '#fff6de', 2); } elip(g, 48, 52, 9, 6, 0, '#ffc838', 2.2); tron_(g, 48, 22, 5, '#58b7d8', 2); });
  H_('thuyen', 168, 84, g => { let s = 9; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 7; i++) { const x = 34 + i * 16, t = i % 3; if (t === 0) { g.beginPath(); g.moveTo(x, 52); g.lineTo(x, 34); net(g, '#6a4038', 3.4); for (let k = 0; k < 7; k++) hoa(g, x + (R() - .5) * 20, 28 + (R() - .5) * 20, 5, 0, R() * 6); } else for (let k = 0; k < 7; k++) tron_(g, x + (R() - .5) * 14, 44 + (R() - .5) * 9, 4.2, t === 1 ? '#ffc928' : '#ff8f2c', 1.3); } g.beginPath(); g.moveTo(6, 46); g.quadraticCurveTo(84, 62, 162, 42); g.quadraticCurveTo(146, 74, 120, 76); g.lineTo(44, 76); g.quadraticCurveTo(18, 72, 6, 46); to(g, '#a5683a'); g.save(); g.clip(); g.fillStyle = '#c23524'; g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(84, 60, 168, 36); g.lineTo(168, 48); g.quadraticCurveTo(84, 69, 0, 52); g.fill(); g.restore(); for (const x of [22, 146]) { tron_(g, x, 57, 4.4, '#fff6de', 1.8); tron_(g, x, 57, 1.8, INK, 0); } });
  H_('en', 54, 34, g => { g.beginPath(); g.moveTo(52, 15); g.quadraticCurveTo(44, 9, 36, 12); g.quadraticCurveTo(26, 1, 8, 2); g.quadraticCurveTo(20, 8, 25, 16); g.lineTo(2, 15); g.lineTo(14, 20); g.lineTo(3, 29); g.lineTo(26, 23); g.quadraticCurveTo(30, 33, 22, 33); g.quadraticCurveTo(38, 33, 40, 21); g.quadraticCurveTo(46, 20, 52, 15); to(g, '#28476b', 2); g.beginPath(); g.ellipse(36, 19, 8, 3.6, -.2, 0, 7); g.fillStyle = '#fff2dc'; g.fill(); g.beginPath(); g.ellipse(45, 15, 3, 2.4, 0, 0, 7); g.fillStyle = '#e0562f'; g.fill(); g.beginPath(); g.arc(44, 12.6, 1.3, 0, 7); g.fillStyle = '#fff'; g.fill(); });
  H_('nut', 34, 60, g => { g.beginPath(); g.moveTo(17, 0); g.lineTo(17, 12); net(g, '#d93829', 2.6); g.save(); g.translate(17, 24); g.rotate(.785); g.beginPath(); g.roundRect(-9, -9, 18, 18, 3); to(g, '#d93829'); for (const k of [-3, 3]) { g.beginPath(); g.moveTo(k, -9); g.lineTo(k, 9); g.moveTo(-9, k); g.lineTo(9, k); net(g, '#ffb33c', 1.6); } g.restore(); for (const k of [-1, 1]) { g.beginPath(); g.ellipse(17 + k * 11, 24, 4, 3, 0, 0, 7); net(g, '#d93829', 2.4); g.beginPath(); g.moveTo(17 + k * 2, 37); g.lineTo(17 + k * 5, 56); net(g, '#d93829', 3); } });
  H_('hoadao', 20, 20, g => hoa(g, 10, 10, 8.4, 0)); H_('hoamai', 20, 20, g => hoa(g, 10, 10, 8.4, 1)); H_('canhdao', 12, 10, g => elip(g, 6, 5, 4.6, 3.2, .4, '#f79ab2', 1.2)); H_('canhmai', 12, 10, g => elip(g, 6, 5, 4.6, 3.2, .4, '#ffd94a', 1.2));
}
// vẽ hình đã lưu sẵn. x, y: tâm đáy (neo dưới) hoặc điểm treo (o.treo); s: cỡ so với bản vẽ; o: { lat, q, al, treo, tam }
function tetAnh(ten, s, dem) { const n = Math.ceil(Math.min(3, Math.max(.5, RS())) * s * 6), r = n / 6, k = ten + (dem ? '_' : '|') + n; // cỡ ảnh chia nấc để dùng lại, không vẽ lại mỗi khung
  let c = TET_KHO.get(k); if (c) return c; const [w, h, f] = TET_HINH[ten], p = 3; if (TET_KHO.size > 90) TET_KHO.delete(TET_KHO.keys().next().value); c = mkCanvas(Math.ceil((w + p * 2) * r), Math.ceil((h + p * 2) * r)); const g = c.getContext('2d'); g.scale(r, r); g.translate(p, p); g.lineJoin = 'round'; g.lineCap = 'round'; f(g); if (dem) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(8,14,44,.56)'; g.fillRect(-p, -p, w + p * 2, h + p * 2); } TET_KHO.set(k, c); return c; }
function tetVe(ten, x, y, s = 1, o = {}, g = G) { const [w, h] = TET_HINH[ten], c = tetAnh(ten, s, o.dem), W1 = (w + 6) * s, H1 = (h + 6) * s; g.save(); g.translate(x, y); if (o.q) g.rotate(o.q); if (o.lat) g.scale(-1, 1); if (o.al != null) g.globalAlpha *= o.al; g.drawImage(c, o.goc ? -3 * s : -W1 / 2, o.treo || o.goc ? -3 * s : o.tam ? -H1 / 2 : -H1 + 3 * s, W1, H1); g.restore(); }
ICON.i_tet = a => { const g = a.g; g.save(); g.scale(4.9, 4.9); TET_HINH.hoadao[2](g); g.restore(); };

// ===== Biểu tượng động & thẻ nội tại cho 6 bộ trang bị (SETS) =====
// Phong cách tranh khắc gỗ / dân gian ấm áp: viền mực dày, sắc son - gốm - ngọc - đồng cổ, tôn trọng calm().
const _boTime = o => {
  if (typeof calm === 'function' && calm()) return 0;
  if (o && o.t != null) return Number(o.t) || 0;
  if (typeof now === 'number') return now * 0.001;
  if (typeof now === 'function') return now();
  return typeof performance !== 'undefined' ? performance.now() * 0.001 : 0;
};
const _boSao = (g, px, py, r, col, al = 1, ang = 0) => {
  if (al <= 0.02 || r <= 0.4) return;
  if (typeof sao4 === 'function') { sao4(px, py, r, col, al, ang, g); return; }
  g.save();
  g.translate(px, py);
  g.rotate(ang);
  g.globalAlpha *= al;
  g.fillStyle = col;
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const d = i % 2 ? r * 0.24 : r, a = i * Math.PI / 4;
    if (i) g.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    else g.moveTo(Math.cos(a) * d, Math.sin(a) * d);
  }
  g.closePath();
  g.fill();
  g.restore();
};
const _boShade = (hex, k) => {
  if (typeof shade === 'function' && typeof hex === 'string' && hex.startsWith('#') && hex.length === 7) return shade(hex, k);
  return hex || '#8a7460';
};
const _boFont = (f, sz) => (typeof FONT !== 'undefined' && FONT && FONT[f] ? FONT[f](sz) : `${f === 'x' ? 800 : 600} ${sz}px "Be Vi", sans-serif`);
const _boWrap = (g, text, maxW, sz, f = 'b') => {
  const out = [];
  g.font = _boFont(f, sz);
  for (const para of String(text || '').split('\n')) {
    let cur = '';
    for (const w of para.split(' ')) {
      const next = cur ? cur + ' ' + w : w;
      if (cur && g.measureText(next).width > maxW) { out.push(cur); cur = w; }
      else cur = next;
    }
    if (cur || !out.length) out.push(cur);
  }
  return out;
};

// Trả về chuỗi nội tại tiếng Việt rõ ràng lấy trực tiếp từ SETS[bo]
function moBoChu(bo) {
  const s = (typeof SETS !== 'undefined' && SETS && SETS[bo]) || null;
  if (!s) {
    return { id: bo || '', ten: bo ? String(bo) : 'Chưa rõ', mau: '#8a7460', h2: '', h3: '', chu2: '', chu3: '' };
  }
  const mau = s.mau || s.c || '#8a7460';
  const h2 = s.h2 || '';
  const h3 = s.h3 || '';
  return {
    id: bo,
    ten: s.ten || String(bo),
    mau,
    h2,
    h3,
    chu2: '2 món: ' + h2,
    chu3: '3 món: ' + h3,
  };
}

// Vẽ huy hiệu nội tại động cỡ lớn, sắc nét cho từng bộ trong SETS tại tâm (x, y) đường kính z
// Tùy chọn o: { on: boolean, cap: 0|2|3, tat: boolean, g: CanvasRenderingContext2D, t: number }
function veBoDong(bo, x, y, z, o = {}) {
  const g = o.g || G;
  if (!g || !(z > 0)) return;
  const info = moBoChu(bo);
  const ink = typeof INK !== 'undefined' ? INK : '#2a1820';
  const gold = typeof GOLD !== 'undefined' ? GOLD : '#f0b42e';
  const t = _boTime(o);
  const em = typeof calm === 'function' && calm();
  const cap = Number(o.cap || (o.n >= 3 ? 3 : o.n >= 2 ? 2 : 0));
  const on = !!o.on;
  const tat = !!o.tat;
  const u = z / 64;
  const R = 26.8;

  g.save();
  g.translate(x, y);
  g.scale(u, u);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  if (tat) g.globalAlpha *= 0.48;

  // 1) Quầng sáng ngoài khi đang kích hoạt (o.on)
  if (on && !tat) {
    const pul = em ? 0.78 : 0.65 + 0.35 * Math.sin(t * 3.4);
    const rg = g.createRadialGradient(0, 0, R * 0.78, 0, 0, R + 7.5);
    rg.addColorStop(0, 'rgba(255,232,140,0.45)');
    rg.addColorStop(0.55, info.mau);
    rg.addColorStop(1, 'rgba(255,210,110,0)');
    g.save();
    g.globalAlpha *= 0.48 * pul;
    g.fillStyle = rg;
    g.beginPath();
    g.arc(0, 0, R + 7.5, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.save();
    g.globalAlpha *= 0.65 + 0.28 * pul;
    g.strokeStyle = cap >= 3 ? '#ffe888' : '#ffd878';
    g.lineWidth = 2.0;
    g.beginPath();
    g.arc(0, 0, R + 2.3, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  // 2) Đổ bóng nhẹ dưới mặt huy hiệu
  g.fillStyle = 'rgba(24,10,14,0.28)';
  g.beginPath();
  g.arc(0, 1.8, R + 0.6, 0, Math.PI * 2);
  g.fill();

  // 3) Nền tròn huy hiệu và họa tiết riêng của từng bộ (cắt gọn trong lòng huy hiệu)
  const bg = g.createRadialGradient(-6, -8, 2, 0, 0, R);
  let rimCol = '#f2d38a';
  if (bo === 'rom') {
    bg.addColorStop(0, '#9e2a18'); bg.addColorStop(0.58, '#661511'); bg.addColorStop(1, '#360a0c');
    rimCol = '#f7a44c';
  } else if (bo === 'gom') {
    bg.addColorStop(0, '#a66838'); bg.addColorStop(0.68, '#774320'); bg.addColorStop(1, '#4d2712');
    rimCol = '#e9c078';
  } else if (bo === 'bac') {
    bg.addColorStop(0, '#328d84'); bg.addColorStop(0.6, '#164d50'); bg.addColorStop(1, '#0b2a30');
    rimCol = '#96ebe0';
  } else if (bo === 'luavan') {
    bg.addColorStop(0, '#9b3768'); bg.addColorStop(0.6, '#5c1b3e'); bg.addColorStop(1, '#320d22');
    rimCol = '#f6bad2';
  } else if (bo === 'suong') {
    bg.addColorStop(0, '#496dab'); bg.addColorStop(0.62, '#203564'); bg.addColorStop(1, '#101b3a');
    rimCol = '#c4e0ff';
  } else if (bo === 'dong') {
    bg.addColorStop(0, '#6b7950'); bg.addColorStop(0.62, '#3d472f'); bg.addColorStop(1, '#202719');
    rimCol = '#dfb862';
  } else {
    bg.addColorStop(0, '#7c6854'); bg.addColorStop(1, '#3e3028');
    rimCol = '#e6cfa0';
  }

  g.fillStyle = bg;
  g.beginPath();
  g.arc(0, 0, R, 0, Math.PI * 2);
  g.fill();

  g.save();
  g.beginPath();
  g.arc(0, 0, R - 1.1, 0, Math.PI * 2);
  g.clip();

  if (bo === 'rom') {
    // ---- Lửa Rơm: vòng sợi rơm vàng xoay + ngọn lửa 3 lớp bập bùng + 4 tia than hồng bay lên ----
    g.save();
    g.rotate(t * 0.48);
    for (let i = 0; i < 10; i++) {
      const a0 = i * Math.PI * 2 / 10;
      g.strokeStyle = i % 2 ? '#f6cb54' : '#dc942c';
      g.lineWidth = 2.0;
      g.beginPath();
      g.arc(0, 0, 21.8, a0, a0 + 0.42);
      g.stroke();
      const nx = Math.cos(a0 + 0.21) * 21.8, ny = Math.sin(a0 + 0.21) * 21.8;
      g.strokeStyle = '#ffdf7e';
      g.lineWidth = 1.1;
      g.beginPath();
      g.moveTo(nx * 0.91, ny * 0.91);
      g.lineTo(nx * 1.07, ny * 1.07);
      g.stroke();
    }
    g.restore();

    // Quầng ấm đáy lửa
    const fg = g.createRadialGradient(0, 7, 2, 0, 4, 19);
    fg.addColorStop(0, 'rgba(255,212,92,0.52)');
    fg.addColorStop(1, 'rgba(221,74,42,0)');
    g.fillStyle = fg;
    g.beginPath();
    g.arc(0, 5, 19, 0, Math.PI * 2);
    g.fill();

    const sw1 = Math.sin(t * 5.2) * 2.0;
    const sw2 = Math.sin(t * 6.4 + 1.1) * 1.7;
    const hPul = 1 + 0.06 * Math.sin(t * 7.2);

    // Lớp lửa ngoài (đỏ son)
    g.save();
    g.translate(0, 14);
    g.scale(1, hPul);
    g.beginPath();
    g.moveTo(0, 3);
    g.bezierCurveTo(-13, 2, -16, -10, -10, -20);
    g.quadraticCurveTo(-8.5, -13, -5.5, -14);
    g.bezierCurveTo(-7, -23, -1 + sw1 * 0.5, -28, sw1, -33);
    g.bezierCurveTo(6 + sw1 * 0.4, -26, 7.5, -19, 5.5, -14);
    g.quadraticCurveTo(9.5, -15, 10.5, -21);
    g.bezierCurveTo(16, -10, 13, 2, 0, 3);
    g.closePath();
    const gOut = g.createLinearGradient(0, -32, 0, 3);
    gOut.addColorStop(0, '#ff5c28');
    gOut.addColorStop(0.55, '#dd381d');
    gOut.addColorStop(1, '#a91c14');
    g.fillStyle = gOut;
    g.fill();
    g.lineWidth = 2.0;
    g.strokeStyle = ink;
    g.stroke();

    // Lớp lửa giữa (cam rực)
    g.beginPath();
    g.moveTo(0, 1.5);
    g.bezierCurveTo(-9, 1, -10.5, -8, -5.5, -15);
    g.quadraticCurveTo(-3.5, -11.5, -2, -13.5);
    g.bezierCurveTo(-3, -20, sw2 * 0.4, -23, sw2, -26);
    g.bezierCurveTo(4.5 + sw2 * 0.3, -20, 4.5, -15, 3, -12.5);
    g.quadraticCurveTo(6.2, -12.5, 6.8, -16);
    g.bezierCurveTo(10.5, -8, 8.8, 1, 0, 1.5);
    g.closePath();
    g.fillStyle = '#ff9424';
    g.fill();

    // Lõi lửa sáng (vàng rực)
    const cPul = 1 + 0.08 * Math.sin(t * 8.4);
    g.save();
    g.scale(cPul, cPul);
    g.beginPath();
    g.moveTo(0, 0.5);
    g.bezierCurveTo(-5.5, 0, -5.5, -7, sw2 * 0.55, -15.5);
    g.bezierCurveTo(5.5, -7, 5.5, 0, 0, 0.5);
    g.closePath();
    const gCore = g.createLinearGradient(0, -15, 0, 1);
    gCore.addColorStop(0, '#fff9c4');
    gCore.addColorStop(1, '#ffd038');
    g.fillStyle = gCore;
    g.fill();
    g.restore();
    g.restore();

    // 4 tàn lửa bay lên
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.55 + i * 0.25 + 0.14) % 1;
      const ex = (i - 1.5) * 6.8 + Math.sin(p * 6.28 + i * 1.9) * 3.0;
      const ey = 12 - p * 31;
      const al = Math.sin(p * Math.PI);
      const er = 1.4 + (1 - p) * 1.4;
      g.save();
      g.globalAlpha *= al;
      g.fillStyle = '#ff9d2e';
      g.beginPath();
      g.arc(ex, ey, er * 1.75, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff5b8';
      g.beginPath();
      g.arc(ex, ey, er * 0.9, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  } else if (bo === 'gom') {
    // ---- Gốm Cổ: viền hồi văn sóng gốm xoay + lòng men ngọc + bình/khiên gốm cổ + ánh men bảo hộ ----
    g.save();
    g.rotate(t * 0.34);
    for (let i = 0; i < 12; i++) {
      const a0 = i * Math.PI * 2 / 12;
      g.strokeStyle = '#ecc57e';
      g.lineWidth = 1.65;
      g.beginPath();
      g.arc(0, 0, 22.3, a0 + 0.06, a0 + 0.34);
      g.stroke();
      const dx = Math.cos(a0 + 0.44) * 22.3, dy = Math.sin(a0 + 0.44) * 22.3;
      g.fillStyle = '#f8dea4';
      g.beginPath();
      g.arc(dx, dy, 1.15, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // Lòng đĩa men ngọc celadon
    const cg = g.createRadialGradient(-4, -5, 2, 0, 0, 19.2);
    cg.addColorStop(0, '#629c88');
    cg.addColorStop(0.65, '#35665a');
    cg.addColorStop(1, '#1e3f3a');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(0, 0, 19.0, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 1.8;
    g.strokeStyle = ink;
    g.stroke();

    // Bình / khiên gốm cổ ở tâm
    const sc = 1 + 0.028 * Math.sin(t * 2.5);
    g.save();
    g.scale(sc, sc);
    // Hai tai bình tạo dáng khiên vững chãi
    for (const k of [-1, 1]) {
      g.beginPath();
      g.arc(k * 9.8, -4.5, 3.8, 0, Math.PI * 2);
      g.fillStyle = '#c47b42';
      g.fill();
      g.lineWidth = 1.8;
      g.strokeStyle = ink;
      g.stroke();
    }
    // Thân bình gốm dáng khiên
    g.beginPath();
    g.moveTo(-6.5, -14.2);
    g.lineTo(6.5, -14.2);
    g.quadraticCurveTo(5.6, -10.5, 7.6, -8.5);
    g.bezierCurveTo(13.2, -5.2, 13.0, 4.5, 6.2, 12.2);
    g.lineTo(4.6, 15.2);
    g.lineTo(-4.6, 15.2);
    g.lineTo(-6.2, 12.2);
    g.bezierCurveTo(-13.0, 4.5, -13.2, -5.2, -7.6, -8.5);
    g.quadraticCurveTo(-5.6, -10.5, -6.5, -14.2);
    g.closePath();
    const jg = g.createLinearGradient(-12, -10, 12, 14);
    jg.addColorStop(0, '#dc9352');
    jg.addColorStop(0.55, '#a8602e');
    jg.addColorStop(1, '#6c381a');
    g.fillStyle = jg;
    g.fill();

    // Dải hoa văn men ngọc ngang bụng bình
    g.save();
    g.clip();
    g.fillStyle = '#7ac6ac';
    g.fillRect(-15, -3.5, 30, 6.8);
    g.strokeStyle = '#fff0c4';
    g.lineWidth = 1.25;
    g.beginPath();
    for (let px = -12; px <= 12; px += 6) {
      g.moveTo(px, 0);
      g.quadraticCurveTo(px + 3, -3.2, px + 6, 0);
    }
    g.stroke();
    // Bóng đổ phải và ánh sáng trái
    g.fillStyle = 'rgba(28,12,14,0.22)';
    g.fillRect(3.5, -16, 14, 34);
    g.fillStyle = 'rgba(255,238,200,0.26)';
    g.beginPath();
    g.ellipse(-5.2, -4.5, 2.8, 7.5, 0.18, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.lineWidth = 2.1;
    g.strokeStyle = ink;
    g.stroke();

    // Miệng bình bo tròn nổi bật
    g.beginPath();
    g.roundRect(-8.2, -16.2, 16.4, 3.8, 1.8);
    g.fillStyle = '#e5a764';
    g.fill();
    g.lineWidth = 1.9;
    g.strokeStyle = ink;
    g.stroke();
    g.restore();

    // Vòng ánh men ngọc-vàng bảo hộ nhấp nháy
    const shA = em ? 0.65 : 0.42 + 0.42 * Math.sin(t * 2.8);
    g.save();
    g.rotate(t * 0.65);
    g.globalAlpha *= shA;
    g.strokeStyle = '#d4ffdf';
    g.lineWidth = 2.2;
    g.beginPath();
    g.arc(0, 0, 16.8, -2.25, -0.85);
    g.stroke();
    g.strokeStyle = '#ffe594';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(0, 0, 16.8, 0.85, 2.05);
    g.stroke();
    g.restore();
  } else if (bo === 'bac') {
    // ---- Gió Bấc: xoáy 3 cánh thư pháp xoay mượt + vệt gió sắc + hạt gió lấp lánh ----
    // 3 vệt gió cong ngoài viền
    g.save();
    g.rotate(-t * 1.15);
    for (let i = 0; i < 3; i++) {
      const a0 = i * Math.PI * 2 / 3;
      g.strokeStyle = 'rgba(196,255,244,0.62)';
      g.lineWidth = 1.8;
      g.beginPath();
      g.arc(0, 0, 21.8, a0, a0 + 0.95);
      g.stroke();
    }
    g.restore();

    // Xoáy 3 cánh gió thư pháp
    g.save();
    g.rotate(t * 2.05);
    for (let i = 0; i < 3; i++) {
      g.save();
      g.rotate(i * Math.PI * 2 / 3);
      g.beginPath();
      g.moveTo(0, -1.5);
      g.bezierCurveTo(6.5, -13, 19.5, -12, 18.5, 1.5);
      g.bezierCurveTo(17.8, 7.5, 12.2, 9.2, 10.2, 5.2);
      g.bezierCurveTo(12.2, 5.5, 14.5, 3.0, 13.8, -0.8);
      g.bezierCurveTo(12.8, -6.5, 6.2, -5.8, 2.2, 1.8);
      g.closePath();
      const wg = g.createLinearGradient(0, -8, 18, 5);
      wg.addColorStop(0, '#e8fff9');
      wg.addColorStop(0.5, '#68d8c8');
      wg.addColorStop(1, '#2f968b');
      g.fillStyle = wg;
      g.fill();
      g.lineWidth = 1.8;
      g.strokeStyle = ink;
      g.stroke();
      g.restore();
    }
    // Tâm xoáy gió + ánh sao sắc
    g.fillStyle = '#e8fff9';
    g.beginPath();
    g.arc(0, 0, 4.4, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 1.6;
    g.strokeStyle = ink;
    g.stroke();
    _boSao(g, 0, 0, 5.2, '#ffffff', 0.92, t * 2.8);
    g.restore();

    // 4 hạt gió lấp lánh bay quanh
    for (let i = 0; i < 4; i++) {
      const ang = t * 2.35 + i * Math.PI / 2 + 0.4;
      const rad = 18.5 + (i % 2) * 3.6;
      const mx = Math.cos(ang) * rad, my = Math.sin(ang) * rad;
      const tw = em ? 0.85 : 0.45 + 0.55 * Math.sin(t * 4.8 + i * 1.7);
      _boSao(g, mx, my, 2.6 + tw * 1.6, i % 2 ? '#fff4b8' : '#d6fff7', tw, ang);
    }
  } else if (bo === 'luavan') {
    // ---- Lụa Vân: dải lụa mây uốn lượn quanh viền + hoa sen nhiều lớp + ngọc hồi phục ấm ----
    // 2 dải lụa mây uốn lượn mềm mại
    for (let k = 0; k < 2; k++) {
      g.beginPath();
      const segs = 36;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const rr0 = (k ? 18.6 : 21.4) + Math.sin(a * 3 + (k ? 1.5 : -1) * t * 1.9 + k * 1.4) * (k ? 1.8 : 2.1);
        const px = Math.cos(a) * rr0, py = Math.sin(a) * rr0;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.closePath();
      g.strokeStyle = k ? 'rgba(242,150,192,0.58)' : 'rgba(255,228,240,0.72)';
      g.lineWidth = k ? 1.7 : 2.2;
      g.stroke();
    }

    // Hoa sen nở nhiều lớp
    const br = Math.sin(t * 2.1);
    g.save();
    g.translate(0, 3.5);
    // Đài sen vàng đáy
    g.beginPath();
    g.ellipse(0, 10.5, 11.5, 3.6, 0, 0, Math.PI * 2);
    g.fillStyle = '#e6b244';
    g.fill();
    g.lineWidth = 1.7;
    g.strokeStyle = ink;
    g.stroke();

    // Lớp cánh ngoài (hồng mận đậm)
    const petal = (ang, len, wid, c0, c1) => {
      g.save();
      g.rotate(ang);
      g.beginPath();
      g.moveTo(0, 8);
      g.bezierCurveTo(-wid, 4, -wid * 0.95, -len * 0.55, 0, -len);
      g.bezierCurveTo(wid * 0.95, -len * 0.55, wid, 4, 0, 8);
      g.closePath();
      const pg = g.createLinearGradient(0, -len, 0, 8);
      pg.addColorStop(0, c0);
      pg.addColorStop(1, c1);
      g.fillStyle = pg;
      g.fill();
      g.lineWidth = 1.8;
      g.strokeStyle = ink;
      g.stroke();
      g.restore();
    };
    const op = br * 0.055;
    petal(-0.92 - op, 13.5, 6.2, '#e476a8', '#982c60');
    petal(0.92 + op, 13.5, 6.2, '#e476a8', '#982c60');
    petal(-0.46 - op * 0.6, 16.5, 6.8, '#ffbad4', '#cf568b');
    petal(0.46 + op * 0.6, 16.5, 6.8, '#ffbad4', '#cf568b');
    petal(0, 18.8 + br * 0.6, 7.2, '#fff5f9', '#f28cb8');

    // Ngọc hồi phục phát sáng ấm ở tâm sen
    const pul = em ? 0.82 : 0.65 + 0.35 * Math.sin(t * 3.0);
    const pg2 = g.createRadialGradient(0, 1, 1, 0, 1, 12.5);
    pg2.addColorStop(0, 'rgba(255,248,200,0.85)');
    pg2.addColorStop(0.5, 'rgba(255,205,130,0.34)');
    pg2.addColorStop(1, 'rgba(255,170,190,0)');
    g.save();
    g.globalAlpha *= pul;
    g.fillStyle = pg2;
    g.beginPath();
    g.arc(0, 1, 12.5, 0, Math.PI * 2);
    g.fill();
    g.restore();

    g.fillStyle = '#fff9d8';
    g.beginPath();
    g.arc(0, 1.5, 4.3, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = '#c87e28';
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-1.3, 0.2, 1.35, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // 3 đốm sáng lụa bay quanh đài sen
    for (let i = 0; i < 3; i++) {
      const a = -2.2 + i * 0.65 + Math.sin(t * 1.6 + i) * 0.14;
      const sx = Math.cos(a) * 18.5, sy = Math.sin(a) * 16.5 - 1;
      const tw = em ? 0.8 : 0.45 + 0.55 * Math.sin(t * 3.4 + i * 2.0);
      _boSao(g, sx, sy, 2.4 + tw * 1.3, '#fff0c8', tw, t + i);
    }
  } else if (bo === 'suong') {
    // ---- Sương Muối: dải sương lạnh trôi + tinh thể băng 6 cánh xoay sắc cạnh + hạt muối băng ----
    // Dải sương mờ trôi nhẹ
    const dr = Math.sin(t * 1.35) * 3.2;
    for (let i = 0; i < 2; i++) {
      g.strokeStyle = i ? 'rgba(182,218,255,0.24)' : 'rgba(220,240,255,0.32)';
      g.lineWidth = i ? 4.2 : 3.0;
      g.beginPath();
      g.moveTo(-24 + dr * (i ? -1 : 1), 11 - i * 20);
      g.quadraticCurveTo(0, 6 - i * 18, 24 + dr * (i ? -1 : 1), 13 - i * 22);
      g.stroke();
    }

    // Tinh thể sương muối 6 cánh xoay chậm
    g.save();
    g.rotate(t * 0.52);
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate(i * Math.PI / 3);
      // Nửa trái sáng băng
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-3.4, -7.2);
      g.lineTo(0, -19.2);
      g.closePath();
      g.fillStyle = '#edf7ff';
      g.fill();
      // Nửa phải xanh lam băng
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(3.4, -7.2);
      g.lineTo(0, -19.2);
      g.closePath();
      g.fillStyle = '#7ba6e0';
      g.fill();
      // Viền mực sắc
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-3.4, -7.2);
      g.lineTo(0, -19.2);
      g.lineTo(3.4, -7.2);
      g.closePath();
      g.lineWidth = 1.5;
      g.strokeStyle = ink;
      g.stroke();
      // Ngạnh tinh thể nhỏ
      g.strokeStyle = '#d6ecff';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(-3.5, -13.2);
      g.lineTo(0, -10.4);
      g.lineTo(3.5, -13.2);
      g.stroke();
      g.restore();
    }
    // Lõi lục giác pha lê
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 - Math.PI / 6;
      const px = Math.cos(a) * 5.2, py = Math.sin(a) * 5.2;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fillStyle = '#d2ebff';
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = ink;
    g.stroke();
    _boSao(g, 0, 0, 4.6, '#ffffff', em ? 0.85 : 0.55 + 0.45 * Math.sin(t * 4.2), -t * 1.2);
    g.restore();

    // 6 hạt tinh thể muối hình thoi lấp lánh quanh viền
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + Math.PI / 6 + t * 0.22;
      const d = 21.8 + Math.sin(t * 2.4 + i * 1.3) * 1.1;
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d;
      const tw = em ? 0.85 : 0.42 + 0.58 * Math.sin(t * 3.8 + i * 1.5);
      g.save();
      g.translate(dx, dy);
      g.rotate(a);
      g.globalAlpha *= tw;
      g.fillStyle = i % 2 ? '#e8f6ff' : '#a8d0ff';
      g.beginPath();
      g.moveTo(0, -2.6);
      g.lineTo(1.7, 0);
      g.lineTo(0, 2.6);
      g.lineTo(-1.7, 0);
      g.closePath();
      g.fill();
      g.restore();
    }
  } else if (bo === 'dong') {
    // ---- Đồng Đen: mặt trống đồng Đông Sơn xoay + vòng răng cưa + tia mặt trời + ánh đồng lướt ----
    g.save();
    g.rotate(t * 0.3);
    // Vòng đồng tâm & răng cưa trống đồng
    g.strokeStyle = '#c8a354';
    g.lineWidth = 1.4;
    g.beginPath();
    g.arc(0, 0, 23.4, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, 19.2, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI * 2 / 24;
      g.strokeStyle = i % 2 ? '#e7c36c' : '#9c8340';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(Math.cos(a) * 19.6, Math.sin(a) * 19.6);
      g.lineTo(Math.cos(a) * 23.0, Math.sin(a) * 23.0);
      g.stroke();
    }

    // 12 tia mặt trời Đông Sơn sắc nét
    g.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12 - Math.PI / 2;
      const r0 = i % 2 === 0 ? (i % 4 === 0 ? 18.4 : 15.2) : 8.6;
      const px = Math.cos(a) * r0, py = Math.sin(a) * r0;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    const dg = g.createRadialGradient(0, 0, 3, 0, 0, 18.4);
    dg.addColorStop(0, '#fae08a');
    dg.addColorStop(0.55, '#cca148');
    dg.addColorStop(1, '#85692c');
    g.fillStyle = dg;
    g.fill();
    g.lineWidth = 1.7;
    g.strokeStyle = ink;
    g.stroke();
    g.restore();

    // Núm mặt trống nổi ở giữa + ngôi sao 8 cánh đồng vàng
    g.beginPath();
    g.arc(0, 0, 9.6, 0, Math.PI * 2);
    g.fillStyle = '#475034';
    g.fill();
    g.lineWidth = 1.8;
    g.strokeStyle = ink;
    g.stroke();

    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 - Math.PI / 2;
      const r0 = i % 2 === 0 ? 8.2 : 3.8;
      const px = Math.cos(a) * r0, py = Math.sin(a) * r0;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fillStyle = '#f5d272';
    g.fill();
    g.lineWidth = 1.3;
    g.strokeStyle = ink;
    g.stroke();

    const bg2 = g.createRadialGradient(-1.4, -1.4, 0.5, 0, 0, 4.6);
    bg2.addColorStop(0, '#fff5c4');
    bg2.addColorStop(0.65, '#d6a442');
    bg2.addColorStop(1, '#7d5b20');
    g.fillStyle = bg2;
    g.beginPath();
    g.arc(0, 0, 4.5, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 1.4;
    g.strokeStyle = ink;
    g.stroke();

    // Vệt ánh kim đồng-vàng lướt nhịp nhàng qua mặt trống
    const ph = em ? 0.34 : (t * 0.42) % 1.45;
    if (ph < 1) {
      const sx = -36 + ph * 72;
      g.save();
      g.rotate(-0.48);
      const sg = g.createLinearGradient(sx - 9, 0, sx + 9, 0);
      sg.addColorStop(0, 'rgba(255,244,196,0)');
      sg.addColorStop(0.5, em ? 'rgba(255,244,196,0.28)' : 'rgba(255,244,196,0.52)');
      sg.addColorStop(1, 'rgba(255,244,196,0)');
      g.fillStyle = sg;
      g.fillRect(sx - 9, -32, 18, 64);
      g.restore();
    }
  } else {
    // Dự phòng gọn gàng nếu mã bộ lạ
    _boSao(g, 0, 0, 14, '#f5d98c', 0.9, t * 0.6);
  }

  g.restore(); // kết thúc clip lòng huy hiệu

  // 4) Viền khắc gỗ đậm + vành ánh sáng nổi bật
  g.strokeStyle = ink;
  g.lineWidth = 2.6;
  g.beginPath();
  g.arc(0, 0, R, 0, Math.PI * 2);
  g.stroke();

  g.strokeStyle = on ? '#fff0b0' : rimCol;
  g.lineWidth = on ? 1.85 : 1.35;
  g.beginPath();
  g.arc(0, 0, R - 2.1, 0, Math.PI * 2);
  g.stroke();

  // Ánh bóng nhỏ góc trên trái
  g.save();
  g.globalAlpha *= on ? 0.72 : 0.42;
  g.strokeStyle = '#fff9e6';
  g.lineWidth = 1.6;
  g.beginPath();
  g.arc(0, 0, R - 3.6, -2.45, -1.05);
  g.stroke();
  g.restore();

  // 5) Vòng phân bậc & 2 hoặc 3 hạt sao xoay quanh viền khi o.cap là 2 hoặc 3
  if (cap >= 2) {
    const nSao = cap >= 3 ? 3 : 2;
    const hR = R + 3.1;
    g.save();
    g.globalAlpha *= on ? 0.85 : 0.65;
    g.strokeStyle = cap >= 3 ? gold : '#e8d094';
    g.lineWidth = 1.25;
    g.setLineDash([4.5, 4.5]);
    g.beginPath();
    g.arc(0, 0, hR, 0, Math.PI * 2);
    g.stroke();
    g.restore();

    for (let i = 0; i < nSao; i++) {
      const a = -Math.PI / 2 + t * 0.92 + i * (Math.PI * 2 / nSao);
      const px = Math.cos(a) * hR, py = Math.sin(a) * hR;
      g.fillStyle = ink;
      g.beginPath();
      g.arc(px, py, 3.1, 0, Math.PI * 2);
      g.fill();
      _boSao(g, px, py, 4.2, cap >= 3 ? '#fff3a8' : '#ffe39c', 0.98, a + t * 1.4);
    }
  }

  g.restore();
}

// Vẽ thẻ mô tả nội tại bộ trang bị dùng lại được (DoScr, ChoScr, xem chi tiết...)
// Tùy chọn o: { dem: number (0..3), nhan: string, kieuDem: 'tyle'|'mon', on: boolean, tat: boolean, r: number, bg: string, g: CanvasRenderingContext2D, t: number }
function veTheBo(bo, x, y, w, h, o = {}) {
  const g = o.g || G;
  if (!g || w <= 0 || h <= 0) return h;
  const info = moBoChu(bo);
  const ink = typeof INK !== 'undefined' ? INK : '#2a1820';
  const gold = typeof GOLD !== 'undefined' ? GOLD : '#f0b42e';
  const dem = Number(o.dem || 0);
  const on2 = dem >= 2;
  const on3 = dem >= 3;
  const tat = !!o.tat;
  const rad = o.r != null ? o.r : 11;
  const pad = Math.min(10, Math.max(6, Math.round(w * 0.025)));

  g.save();
  if (tat) g.globalAlpha *= 0.68;

  // Khung giấy gió ấm viền màu bộ
  const bgCol = o.bg || (on3 ? '#fff8e3' : on2 ? '#fdf3d9' : '#f6e7c6');
  const strokeCol = info.mau;
  const lw = on2 ? 2.6 : 2.1;

  if (!o.phang) {
    g.fillStyle = 'rgba(22,12,16,0.16)';
    g.beginPath();
    g.roundRect(x + 1, y + 2.5, w, h, Math.min(rad, w / 2, h / 2));
    g.fill();
  }
  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(rad, w / 2, h / 2));
  g.fillStyle = bgCol;
  g.fill();

  // Dải sắc bộ nhẹ ở cạnh trái tạo điểm nhấn
  g.save();
  g.clip();
  g.fillStyle = info.mau;
  g.globalAlpha *= on2 ? 0.14 : 0.08;
  g.fillRect(x, y, Math.min(w * 0.28, 72), h);
  g.restore();

  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(rad, w / 2, h / 2));
  g.lineWidth = lw;
  g.strokeStyle = strokeCol;
  g.stroke();

  if (on3) {
    g.beginPath();
    g.roundRect(x + 2.4, y + 2.4, w - 4.8, h - 4.8, Math.max(2, Math.min(rad - 2, (w - 4.8) / 2, (h - 4.8) / 2)));
    g.lineWidth = 1.2;
    g.strokeStyle = gold;
    g.stroke();
  }

  // Biểu tượng động bên trái
  const z = Math.max(24, Math.min(h - 14, 54));
  const icX = x + pad + z / 2;
  const icY = y + h / 2;
  veBoDong(bo, icX, icY, z, {
    g,
    on: o.on != null ? !!o.on : on2,
    cap: o.cap != null ? o.cap : (on3 ? 3 : on2 ? 2 : 0),
    tat,
    t: o.t,
  });

  // Vùng chữ bên phải
  const txX = x + pad + z + 10;
  const txW = Math.max(40, x + w - pad - txX);

  g.save();
  g.beginPath();
  g.roundRect(x + 2, y + 2, w - 4, h - 4, Math.max(2, rad - 2));
  g.clip();

  // Nhãn số món tuỳ chọn ở góc trên phải
  const nhan = o.nhan != null
    ? String(o.nhan)
    : (o.dem != null && (dem > 0 || o.hienDem) ? (o.kieuDem === 'mon' ? dem + ' món' : dem + '/3') : '');

  // Tự chọn cỡ chữ gọn để cả 2 dòng nội tại đọc trọn vẹn không tràn khung
  const titleSz = h >= 88 ? 14 : 13;
  const headH = titleSz + 5;
  let bodySz = h >= 92 ? 12 : 11.2;
  let lh = bodySz * 1.28;
  let ls2 = _boWrap(g, info.chu2, txW - 6, bodySz, on2 ? 'x' : 'b');
  let ls3 = _boWrap(g, info.chu3, txW - 6, bodySz, on3 ? 'x' : 'b');
  const availH = h - pad * 2 - headH - 3;
  for (const sTry of [10.6, 10.0, 9.4]) {
    if ((ls2.length + ls3.length) * lh + 5 <= availH) break;
    bodySz = sTry;
    lh = bodySz * 1.22;
    ls2 = _boWrap(g, info.chu2, txW - 6, bodySz, on2 ? 'x' : 'b');
    ls3 = _boWrap(g, info.chu3, txW - 6, bodySz, on3 ? 'x' : 'b');
  }

  let curY = y + pad;
  // Hàng tiêu đề: Tên bộ + nhãn số món
  let badgeW = 0;
  if (nhan) {
    const bSz = Math.min(11.5, titleSz - 1.5);
    g.font = _boFont('x', bSz);
    badgeW = Math.ceil(g.measureText(nhan).width) + 12;
    const bh0 = bSz + 6, bx = x + w - pad - badgeW, by0 = curY;
    g.beginPath();
    g.roundRect(bx, by0, badgeW, bh0, bh0 / 2);
    g.fillStyle = on3 ? '#246b42' : on2 ? '#347d50' : '#dfcfa9';
    g.fill();
    g.lineWidth = 1.4;
    g.strokeStyle = on3 ? gold : on2 ? '#1d4f32' : '#b29b70';
    g.stroke();
    g.fillStyle = on2 ? '#fff8e2' : '#56433e';
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.fillText(nhan, bx + badgeW / 2, by0 + bh0 / 2 + bSz * 0.35);
  }

  // Tên bộ
  const tenCol = _boShade(info.mau, -0.22);
  g.font = _boFont('x', titleSz);
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  const maxTenW = Math.max(24, txW - (badgeW ? badgeW + 6 : 0));
  let drawSz = titleSz;
  const twTen = g.measureText(info.ten).width;
  if (twTen > maxTenW) { drawSz = titleSz * maxTenW / twTen; g.font = _boFont('x', drawSz); }
  g.fillStyle = tenCol;
  g.fillText(info.ten, txX, curY + titleSz * 0.88);
  curY += headH + 1;

  // Vẽ lần lượt cả 2 dòng nội tại đầy đủ ("2 món: ..." và "3 món: ...")
  const drawBlock = (ls, active, colAct, hiFill, hiStroke) => {
    if (!ls.length) return;
    const bhBlock = ls.length * lh + 2;
    if (active) {
      g.beginPath();
      g.roundRect(txX - 4, curY - 1, txW + 4, bhBlock, 5);
      g.fillStyle = hiFill;
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = hiStroke;
      g.stroke();
    }
    g.font = _boFont(active ? 'x' : 'b', bodySz);
    g.fillStyle = active ? colAct : '#54423e';
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    for (let i = 0; i < ls.length; i++) {
      g.fillText(ls[i], txX, curY + lh * (i + 0.78));
    }
    curY += bhBlock + 3;
  };

  drawBlock(ls2, on2, '#1d6639', 'rgba(46,138,82,0.14)', 'rgba(46,138,82,0.34)');
  drawBlock(ls3, on3, '#7a4a06', 'rgba(224,164,34,0.18)', 'rgba(202,138,18,0.42)');

  g.restore();
  g.restore();
  return h;
}
