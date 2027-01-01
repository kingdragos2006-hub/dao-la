// ===== Bộ động tác CHUNG: kỹ năng nào chưa có động tác riêng thì dienChung(c) tự chọn cách diễn từ dữ liệu của chính kỹ năng đó =====
// Chọn: đánh gần / đánh xa / giúp bạn (d.k, d.suc), nhắm ai (d.to, d.lan), hệ (c.a.u.el, d.n là không hệ), kèm gì (d.gay, d.khien, d.hoi...), chiêu cuối (d.ult). Dáng cụ thể theo tên kỹ năng: bảng Y trước, không có thì băm tên.
// Chỉ dùng khớp goc, than, dau, tayT, tayP nên thú nặn hay tấm bìa đều diễn được. c.nhat (nếu có): con trúng từng nhát, đúng thứ tự.
const { dienChung, kieuChung } = (() => {
  const TO = x => x.to || 1, BEO = x => x.diem.beo * TO(x), CAO = x => x.diem.cao * TO(x), PI2 = Math.PI * 2, { sin, cos, abs, hypot, min, max, atan2 } = Math;
  const bam = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return (h ^ h >>> 15) >>> 0; };
  const gan = (y, w) => y + (((w - y) % 360) + 540) % 360 - 180; // góc w quy về gần góc y nhất
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] }), tay = (z, y = 0, x = 0) => ({ tayT: { r: [x, -y, z] }, tayP: { r: [x, y, -z] } }); // tay: z giơ lên, y đưa ra trước
  const tam = ds => ds.reduce((p, q) => p.add(q.nha ? v3(q.nha.x, 0, q.nha.z) : q), v3()).multiplyScalar(1 / ds.length);

  // ---- chất của 12 hệ ---- va: kiểu nổ trong Hieu2, c màu chính đặc trưng hệ, s sáng, d đậm; k: miếng đất tụ quanh mình
  const HE = {
    nuoc:  { va: 'nuoc',  c: '#248ae0', s: '#d8f6ff', d: '#135ba6', k: ['giot', 'giot', 'vien'] },
    lua:   { va: 'lua',   c: '#f7661e', s: '#ffd94a', d: '#d62e14', k: ['lua', 'vien', 'vien'], sang: 1.35 },
    co:    { va: 'co',    c: '#5eb83e', s: '#d2f58a', d: '#2d7826', k: ['la'] },
    dat:   { va: 'dat',   c: '#b8763e', s: '#f0c98e', d: '#73421e', k: ['vien', 'manh', 'vien'] },
    dien:  { va: 'dien',  c: '#ffca18', s: '#fff9c4', d: '#e38c00', k: ['con'], sang: 1.35 },
    gio:   { va: 'gio',   c: '#4cccb5', s: '#e8fff9', d: '#248f7e', k: ['khoi', 'con'] },
    bang:  { va: 'bang',  c: '#4ad4fa', s: '#f2feff', d: '#1d8eb8', k: ['gai', 'giot'], sang: 1.25 },
    sat:   { va: 'sat',   c: '#7d99b0', s: '#eef6fc', d: '#43596b', k: ['manh', 'con'], sang: 1.2 },
    doc:   { va: 'doc',   c: '#9634cc', s: '#b8ff5e', d: '#521875', k: ['vien', 'khoi'], sang: 1.2 },
    vo:    { va: 'vo',    c: '#d62839', s: '#ffb8b0', d: '#821220', k: ['con', 'vien'], sang: 1.25 },
    via:   { va: 'via',   c: '#7c6ee6', s: '#f3f0ff', d: '#433699', k: ['khoi', 'sao'], sang: 1.25 },
    dem:   { va: 'dem',   c: '#3c2668', s: '#bc8aff', d: '#160e29', k: ['khoi', 'sao'], sang: 1.2 },
    trang: { va: 'trang', c: '#efd9b2', s: '#fffaf0', d: '#c98d5c', k: ['vien'] },
  };
  const mauHe = (he, i) => { const E = HE[he] || HE.trang; return [E.c, E.c, E.s, E.d][i % 4]; };
  // một hạt vụn đúng chất và màu chủ đạo của đủ 12 hệ
  const vun = (H, he, p, v, to = 1) => {
    p = HI_V(p); const i = Math.random() * 6 | 0, h = (k, s, m, o) => H._h(k, p[0], p[1], p[2], v[0], v[1], v[2], s * to * hiR(.75, 1.25), m, o);
    if (he === 'nuoc') h(i % 3 ? 'giot' : 'vien', i % 3 ? .26 : .13, mauHe(he, i), { keo: 1, nay: 0, l: hiR(.35, .55) });
    else if (he === 'lua') i ? h('vien', .17, HI_MAU.lua[i % 4], { g: 2.5, l: hiR(.3, .5), sang: 1.35 }) : h('khoi', .32, '#8c8484', { g: -1, lon: 1, l: .4 });
    else if (he === 'co') h('la', .38, HI_MAU.la[i % 4], { g: 3, can: 1.5, l: hiR(.5, .8) });
    else if (he === 'dat') i % 3 ? h('vien', .19, HI_MAU.dat[i % 4], { l: hiR(.4, .6) }) : h('khoi', .42, HI_MAU.bui[i % 3], { g: 0, can: 3, lon: 1.2, l: .45 });
    else if (he === 'dien') h('con', .34, HI_MAU.dien[i % 4], { d: [.26, 1, .26], g: 1, l: hiR(.16, .3), sang: 1.3, xoay: 14 });
    else if (he === 'gio') i % 2 ? h('khoi', .34, mauHe(he, i), { g: -.4, can: 2.5, lon: 1.2, l: hiR(.3, .5) }) : h('con', .4, '#e8fff9', { d: [.16, 1.2, .16], g: 0, keo: 1, l: .3 });
    else if (he === 'bang') i % 3 ? h('gai', .24, mauHe(he, i), { g: 6, l: hiR(.35, .55), sang: 1.2 }) : h('khoi', .34, '#e6fbff', { g: -.3, can: 2.5, lon: 1.15, l: .42 });
    else if (he === 'sat') i % 3 ? h('manh', .26, mauHe(he, i), { g: 9, l: hiR(.35, .55), sang: 1.18 }) : h('con', .28, i === 0 ? '#ffd066' : '#eef6fc', { d: [.22, 1, .22], g: 5, l: .25, sang: 1.3 });
    else if (he === 'doc') i % 3 ? h('vien', .18, mauHe(he, i), { g: .8, l: hiR(.4, .65), sang: 1.2 }) : h('khoi', .38, i === 0 ? '#b8ff5e' : '#7b2ca8', { g: -.7, can: 2, lon: 1.2, l: .5 });
    else if (he === 'vo') i % 2 ? h('con', .34, mauHe(he, i), { d: [.28, 1.1, .28], g: 2, l: hiR(.22, .38), sang: 1.25 }) : h('vien', .16, i === 0 ? '#ffd56b' : '#d62839', { g: 4, l: .35, sang: 1.25 });
    else if (he === 'via') i % 2 ? h('khoi', .38, mauHe(he, i), { g: -.9, can: 1.8, lon: 1.2, l: hiR(.45, .7) }) : h('sao', .2, '#f3f0ff', { g: -.8, l: .45, sang: 1.3 });
    else if (he === 'dem') i % 3 ? h('khoi', .4, mauHe(he, i), { g: -.4, can: 2, lon: 1.2, l: hiR(.45, .7) }) : h('sao', .2, '#bc8aff', { g: -.5, l: .42, sang: 1.35 });
    else h(i % 3 ? 'vien' : 'khoi', i % 3 ? .14 : .34, i % 2 ? '#fffaf0' : '#e8d2a8', { g: i % 3 ? 8 : 0, can: 1.5, l: hiR(.3, .5) });
  };
  // xoay một miếng quanh con thú: lửa và giọt nước đứng thẳng, thứ khác lăn lóc
  const thuan = (H, m, t, g) => { if (m.k === 'lua') H._goc(m, H._nhin(m.x, m.z), 0, sin(t * .015 + g) * .2); else if (m.k === 'giot') H._goc(m, 0, .3 * sin(g), .3 * cos(g)); else H._goc(m, g * 2 + t * .006, t * .009 + g); };
  const mieng = (H, he, i) => { const E = HE[he], k = E.k[i % E.k.length], m = H._m(k, k === 'lua' ? null : mauHe(he, i), E.sang || 1.05); m.dn = k === 'con' ? [.3, 1.1, .3] : k === 'lua' ? [1.3, 1.5, 1.3] : k === 'la' ? [1.5, 1.5, 1.5] : [1, 1, 1]; return m; };
  const co = (m, s) => { const d = m.dn || [1, 1, 1]; m.a = s * d[0]; m.b = s * d[1]; m.c = s * d[2]; };

  // miếng của hệ xoáy từ ngoài vào người: vận sức
  const gom = (c, he, ms, { to = 1, n = 14, r = 1.6 } = {}) => {
    const { a, H } = c, M = []; n = H._sl(n); r = r + BEO(a) * .6; for (let i = 0; i < n; i++) M.push([mieng(H, he, i), i * 2.4 + hiR(-.2, .2), i / n * .56, hiR(.85, 1.3)]);
    return H._chay(ms, (t, k) => { const p = a.noi('tam'), b = a.g.position; for (const [m, g0, tre, s] of M) { const u = hiK((k - tre) / .44); if (u <= 0 || u >= 1) { m.a = 0; continue; } const R = r * (1 - u * u * .86), g = g0 + u * 3.6; m.x = p.x + cos(g) * R; m.z = p.z + sin(g) * R; m.y = hiL(b.y + .15, p.y + .15, u) + .35 * sin(u * 3.14); thuan(H, m, t, g0); co(m, .37 * to * s * min(1, hiBat(u / .2)) * (u > .8 ? hiTeo((u - .8) / .2) : 1)); } }).then(() => H._bo(M.map(q => q[0])));
  };
  // miếng của hệ quấn quanh người lúc lao đi
  const hao = (c, he, ms, { to = 1, n = 8 } = {}) => {
    const { a, H } = c, M = [], r = BEO(a) + .4; n = H._sl(n) + 1; for (let i = 0; i < n; i++) M.push([mieng(H, he, i), i / n * PI2, i % 2 ? .5 : -.5]);
    return H._chay(ms, (t, k) => { const p = a.noi('tam'), s = min(1, hiBat(t / 130)) * (k > .85 ? hiTeo((k - .85) / .15) : 1); for (const [m, g0, ng] of M) { const g = g0 + t * .014 * (ng > 0 ? 1 : -1); m.x = p.x + cos(g) * r; m.z = p.z + sin(g) * r; m.y = p.y + sin(g) * ng; thuan(H, m, t, g0); co(m, .36 * to * s); } }).then(() => H._bo(M.map(q => q[0])));
  };
  // vụn rơi lại dọc đường chạy
  const vetChay = (c, he, ms, to = 1) => { const { a, H } = c, moi = H.nhe ? 56 : 30; let da = 0; return H._chay(ms, t => { while (da * moi < t) { da++; const p = a.noi('tam'); p.y *= hiR(.3, 1.2); p.x += hiR(-.25, .25); p.z += hiR(-.25, .25); vun(H, he, p, [hiR(-.6, .6), hiR(.2, 1.4), hiR(-.6, .6)], to); if (a.g.position.y < .12 && da % 3 === 0) H._h('khoi', p.x, .1, p.z, 0, .4, 0, .36, HI_MAU.bui[da % 3], { g: 0, lon: 1.2, l: .4 }); } }); };

  // ---- cục ném theo hệ ---- dat(p, s, t, u): đặt ở p, cỡ s, u hướng bay (không có là đang nắm trên tay)
  const cuc = (H, he) => {
    const E = HE[he], M = [], m = (k, mau, sang) => { const x = H._m(k, mau, sang); M.push(x); return x; }, w = new THREE.Quaternion(), dg = (x, p, dx, dy, dz) => { x.x = p[0] + dx; x.y = p[1] + dy; x.z = p[2] + dz; }, cs = (x, a, b = a, c2 = a) => { x.a = a; x.b = b; x.c = c2; };
    let f; if (he === 'nuoc') { const g = m('giot', '#4fa9dc', 1.12), b = m('vien', '#eefafd', 1.2), N = [0, 1, 2].map(i => m('giot', mauHe(he, i), 1.1)); f = (p, s, t, u) => { const d = u || [0, -1, 0]; HI_U.set(-d[0], -d[1], -d[2]); g.q.setFromUnitVectors(HI_Y, HI_U); dg(g, p, 0, 0, 0); const r = 1 + .09 * sin(t * .03); cs(g, s * 1.25 * r, s * (u ? 1.7 : 1.35) / r, s * 1.25 * r); dg(b, p, -.2 * s, .2 * s, .3 * s); cs(b, s * .3); N.forEach((x, i) => { const g2 = t * .012 + i * 2.1; dg(x, p, cos(g2) * s * .8, sin(g2 * 1.3) * s * .45, sin(g2) * s * .8); x.q.copy(g.q); cs(x, s * .4); }); }; }
    else if (he === 'lua') { const g = m('vien', '#ffb52e', 1.4), N = [0, 1, 2, 3, 4].map(() => { const x = m('lua'); x.soi = .08; return x; }); f = (p, s, t, u) => { dg(g, p, 0, 0, 0); H._goc(g, t * .011, t * .013); cs(g, s * .95); N.forEach((x, i) => { const g2 = i * 1.257 + t * .003, d = u ? [-u[0], -u[1] + .15, -u[2]] : [cos(g2) * .3, 1, sin(g2) * .3]; HI_U.set(...d).normalize(); x.q.setFromUnitVectors(HI_Y, HI_U).multiply(w.setFromAxisAngle(HI_Y, i * 1.5)); dg(x, p, cos(g2) * .16 * s, -.12 * s, sin(g2) * .16 * s); cs(x, s * 1.15, s * (u ? 1.9 : 1.35), s * 1.15); }); }; }
    else if (he === 'co') { const g = m('vien', '#a9d86a', 1.1), N = [...Array(8)].map((_, i) => m('la', ['#6db04c', '#c4e09a', '#3f8a36'][i % 3], 1.08)); f = (p, s, t) => { dg(g, p, 0, 0, 0); H._goc(g, t * .01, 0); cs(g, s * .8); N.forEach((x, i) => { const g2 = i * .785 + t * .016, n = i % 2 ? .5 : -.45; dg(x, p, cos(g2) * .52 * s, n * .4 * s, sin(g2) * .52 * s); H._goc(x, -g2, .6 * n, n * .8); cs(x, s * 1.15, s * 1.6, s * 1.5); }); }; }
    else if (he === 'dat') { const g = m('vien', '#a8683c'), N = [0, 1, 2, 3].map(i => m('vien', ['#c98f5e', '#8a5530'][i % 2])), K = [0, 1].map(() => m('manh', '#c99b6c')), O = [[.3, .22, .2], [-.32, -.1, .22], [.05, -.3, -.25], [-.1, .32, -.18]]; f = (p, s, t) => { H._goc(g, t * .004, t * .011); dg(g, p, 0, 0, 0); cs(g, s * 1.3, s * 1.15, s * 1.25); N.forEach((x, i) => { HI_U.set(...O[i]).applyQuaternion(g.q); dg(x, p, HI_U.x * s, HI_U.y * s, HI_U.z * s); x.q.copy(g.q); cs(x, s * .72); }); K.forEach((x, i) => { HI_U.set(i ? .42 : -.4, .15, i ? -.2 : .3).applyQuaternion(g.q); dg(x, p, HI_U.x * s, HI_U.y * s, HI_U.z * s); x.q.copy(g.q).multiply(w.setFromAxisAngle(HI_Z, i ? -1.2 : 1.3)); cs(x, s * .7); }); }; }
    else if (he === 'dien') { const A = m('sao', '#ffb81e', 1.3), B = m('sao', '#fff3b8', 1.45), N = [...Array(6)].map((_, i) => m('con', HI_MAU.dien[i % 3], 1.35)); f = (p, s, t) => { const T = H._truc(), n = t / 45 | 0; A.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, n * 1.1)); B.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, -n * .9)); dg(A, p, 0, 0, 0); dg(B, p, T.g[0] * .14 * s, T.g[1] * .14 * s, T.g[2] * .14 * s); cs(A, s * 1.75 * (n % 2 ? 1 : .84)); cs(B, s * 1.05 * (n % 2 ? .85 : 1.05)); N.forEach((x, i) => { const g2 = i * 1.047 + n * .7, l = s * (.65 + .35 * ((i + n) % 3)), q = r => p.map((v, j) => v + (T.p[j] * cos(g2) + T.l[j] * sin(g2)) * r); H._dai(x, q(l * .5), q(l), .1 * s + .02); }); }; }
    else if (he === 'gio') { const g = m('khoi', '#f3fffb', 1.1), N = [...Array(12)].map((_, i) => m('con', i % 3 ? '#4cccb5' : '#e8fff9', 1.14)); f = (p, s, t) => { dg(g, p, 0, 0, 0); H._goc(g, t * .02, 0); cs(g, s * 1.05); N.forEach((x, i) => { const v = i / 6 | 0, g2 = (i % 6) * 1.047 + t * (v ? -.018 : .022), R = s * (v ? .55 : .74), ng = v ? .9 : -.5, q = b => [p[0] + cos(b) * R, p[1] + sin(b) * R * ng * .7, p[2] + sin(b) * R]; H._dai(x, q(g2), q(g2 + .86), .17 * s); }); }; }
    else if (he === 'bang') { const g = m('gai', '#4ad4fa', 1.22), N = [...Array(6)].map((_, i) => m('gai', i % 2 ? '#f2feff' : '#4ad4fa', 1.2)); f = (p, s, t) => { H._goc(g, t * .014, t * .01); dg(g, p, 0, 0, 0); cs(g, s * 1.05, s * 1.45, s * 1.05); N.forEach((x, i) => { const g2 = i * 1.047 + t * .012; dg(x, p, cos(g2) * .45 * s, sin(g2 * 1.5) * .28 * s, sin(g2) * .45 * s); H._goc(x, -g2, .7, .5); cs(x, s * .58, s * .95, s * .58); }); }; }
    else if (he === 'sat') { const g = m('manh', '#7d99b0', 1.2), N = [...Array(6)].map((_, i) => m(i % 2 ? 'manh' : 'con', i === 0 ? '#eef6fc' : '#7d99b0', 1.22)); f = (p, s, t) => { H._goc(g, t * .026, t * .014); dg(g, p, 0, 0, 0); cs(g, s * 1.25, s * .85, s * 1.25); N.forEach((x, i) => { const g2 = i * 1.047 + t * .024; dg(x, p, cos(g2) * .56 * s, sin(g2) * .22 * s, sin(g2) * .56 * s); H._goc(x, g2 * 2, .4, t * .02); cs(x, s * .65, s * .75, s * .65); }); }; }
    else if (he === 'doc') { const g = m('vien', '#9634cc', 1.2), N = [...Array(6)].map((_, i) => m('vien', i % 3 ? '#9634cc' : '#b8ff5e', 1.25)); f = (p, s, t) => { dg(g, p, 0, 0, 0); const r = 1 + .1 * sin(t * .024); cs(g, s * 1.15 * r, s * 1.15 / r, s * 1.15 * r); N.forEach((x, i) => { const g2 = i * 1.047 + t * .015; dg(x, p, cos(g2) * .55 * s, sin(g2 * 1.6) * .45 * s, sin(g2) * .55 * s); cs(x, s * (i % 3 ? .42 : .34)); }); }; }
    else if (he === 'vo') { const A = m('sao', '#d62839', 1.35), B = m('vien', '#ffd56b', 1.35), N = [...Array(6)].map((_, i) => m('con', i % 2 ? '#d62839' : '#ffb8b0', 1.3)); f = (p, s, t) => { const T = H._truc(); A.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, t * .022)); dg(A, p, 0, 0, 0); dg(B, p, 0, 0, 0); cs(A, s * 1.55); cs(B, s * .78); N.forEach((x, i) => { const g2 = i * 1.047 + t * .02, R = s * .72, q = b => [p[0] + (T.p[0] * cos(b) + T.l[0] * sin(b)) * R, p[1] + (T.p[1] * cos(b) + T.l[1] * sin(b)) * R, p[2] + (T.p[2] * cos(b) + T.l[2] * sin(b)) * R]; H._dai(x, q(g2), q(g2 + .78), .15 * s); }); }; }
    else if (he === 'via') { const g = m('khoi', '#7c6ee6', 1.25), N = [...Array(5)].map((_, i) => m('sao', i % 2 ? '#f3f0ff' : '#7c6ee6', 1.3)); f = (p, s, t) => { dg(g, p, 0, 0, 0); H._goc(g, t * .014, sin(t * .01) * .5); cs(g, s * 1.12); N.forEach((x, i) => { const g2 = i * 1.257 + t * .016; dg(x, p, cos(g2) * .62 * s, sin(g2 * 1.4) * .45 * s, sin(g2) * .62 * s); x.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, g2)); cs(x, s * .48); }); }; }
    else if (he === 'dem') { const g = m('khoi', '#160e29', 1.05), N = [...Array(6)].map((_, i) => m(i % 2 ? 'sao' : 'khoi', i % 2 ? '#bc8aff' : '#3c2668', 1.28)); f = (p, s, t) => { dg(g, p, 0, 0, 0); H._goc(g, -t * .014, t * .009); cs(g, s * 1.2); N.forEach((x, i) => { const g2 = i * 1.047 - t * .018; dg(x, p, cos(g2) * .64 * s, sin(g2 * 1.3) * .42 * s, sin(g2) * .64 * s); x.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, g2)); cs(x, s * (i % 2 ? .46 : .62)); }); }; }
    else { const g = m('vien', '#f0dcb6'), N = [m('vien', '#c98d5c'), m('vien', '#fffaf0'), m('vien', '#dca978')], O = [[.26, .16, .22], [-.28, .12, .18], [.02, -.26, -.26]]; f = (p, s, t) => { H._goc(g, t * .009, t * .014); dg(g, p, 0, 0, 0); cs(g, s * 1.05, s * .95, s); N.forEach((x, i) => { HI_U.set(...O[i]).applyQuaternion(g.q); dg(x, p, HI_U.x * s, HI_U.y * s, HI_U.z * s); x.q.copy(g.q); cs(x, s * .66); }); }; }
    return { dat: (p, s, t, u) => f(HI_V(p), max(s, .001), t, u), bo: () => H._bo(M) };
  };
  // đường bay: k 0..1, trả về [x, y, z]
  const LOI = {
    cung: (A, B, k, o) => [hiL(A[0], B[0], k), hiL(A[1], B[1], k) + 4 * o.cao * k * (1 - k), hiL(A[2], B[2], k)],
    thang: (A, B, k, o) => { k = k * k * .6 + k * .4; return LOI.cung(A, B, k, { cao: .08 }); },
    xoan: (A, B, k, o) => { const p = LOI.cung(A, B, k, { cao: .25 }), r = .55 * sin(k * 3.14), g = k * 13, l = hypot(B[0] - A[0], B[2] - A[2]) || 1; p[0] -= (B[2] - A[2]) / l * cos(g) * r; p[2] += (B[0] - A[0]) / l * cos(g) * r; p[1] += sin(g) * r; return p; },
    nay: (A, B, k, o) => { const N = [hiL(A[0], B[0], .64), .22, hiL(A[2], B[2], .64)]; return k < .56 ? LOI.cung(A, N, k / .56, { cao: .55 }) : LOI.cung(N, B, (k - .56) / .44, { cao: .5 }); },
    lieng: (A, B, k, o) => { const p = LOI.cung(A, B, k, { cao: .2 }), r = 1.25 * sin(k * 3.14) * (o.ben || 1), l = hypot(B[0] - A[0], B[2] - A[2]) || 1; p[0] -= (B[2] - A[2]) / l * r; p[2] += (B[0] - A[0]) / l * r; return p; },
    zic: (A, B, k, o) => { const n = 5, i = min(n - 1, k * n | 0), f = k * n - i, dl = j => j === 0 || j === n ? 0 : (j % 2 ? 1 : -1) * .42, r = hiL(dl(i), dl(i + 1), f), p = LOI.cung(A, B, k, { cao: .1 }), l = hypot(B[0] - A[0], B[2] - A[2]) || 1; p[0] -= (B[2] - A[2]) / l * r; p[2] += (B[0] - A[0]) / l * r; p[1] += r * .5; return p; },
    roi: (A, B, k) => { k = k * k; return [hiL(A[0], B[0], k), hiL(A[1], B[1], k), hiL(A[2], B[2], k)]; },
  };
  // cục theo hệ phồng lên ở điểm tu() trong giu ms, rồi bay tới den. Xong là lúc chạm
  const nem = (c, he, tu, den, { giu = 0, ms = 280, to = 1, kieu = 'cung', cao = .8, ben = 1 } = {}) => {
    const { H } = c, C = cuc(H, he); den = HI_V(den); let A = null, da = 0; const moi = H.nhe ? 44 : 22;
    return H._chay(giu + ms, t => { if (t < giu) { C.dat(tu(), to * hiBat(t / giu * .9), t); return; } if (!A) A = HI_V(tu()); const k = min(1, (t - giu) / ms), o = { cao, ben }, p = LOI[kieu](A, den, k, o), q = LOI[kieu](A, den, max(0, k - .04), o), r = LOI[kieu](A, den, min(1, k + .02), o), d = r.map((v, i) => v - q[i]), l = hypot(...d) || 1, u = d.map(v => v / l); C.dat(p, to * (giu ? 1 : hiBat(k / .25)), t, u); while (da * moi < t - giu) { da++; vun(H, he, p, [0, 1, 2].map(i => hiR(-.5, .5) - u[i] * .8), .5 + to * .55); } }).then(() => C.bo());
  };

  // ---- mọc từ đất, chạy dưới đất (đủ 12 hệ) ----
  const MOC = {
    lua: i => ['lua', null, 1], dat: i => ['gai', ['#a86e42', '#8a5530', '#c08a5a'][i % 3], 1],
    co: i => i % 2 ? ['gai', '#7dbb4e', 1.05] : ['mam', null, 1], nuoc: i => ['giot', mauHe('nuoc', i), 1.12],
    dien: i => ['con', HI_MAU.dien[i % 3], 1.3], gio: i => ['khoi', mauHe('gio', i), 1.05],
    bang: i => ['gai', ['#4ad4fa', '#f2feff', '#1d8eb8'][i % 3], 1.24], sat: i => ['manh', ['#7d99b0', '#eef6fc', '#43596b'][i % 3], 1.2],
    doc: i => ['vien', ['#9634cc', '#b8ff5e', '#521875'][i % 3], 1.18], vo: i => ['gai', ['#d62839', '#ffb8b0', '#821220'][i % 3], 1.2],
    via: i => ['khoi', ['#7c6ee6', '#f3f0ff', '#433699'][i % 3], 1.22], dem: i => ['khoi', ['#3c2668', '#bc8aff', '#160e29'][i % 3], 1.15],
    trang: i => ['khoi', HI_MAU.bui[i % 3], 1.05],
  };
  const datMoc = (H, m, g, s, k, nga, t) => { // một miếng trồi lên từ đất, ngả ra ngoài
    if (m.k === 'lua') { H._goc(m, H._nhin(m.x, m.z), 0, sin(t * .02 + g) * .12); m.a = m.c = s * 1.15 * k; m.b = s * 1.3 * k; } else if (m.k === 'mam') { H._goc(m, H._nhin(m.x, m.z) + .3 * sin(g * 5)); m.a = m.b = m.c = s * 1.1 * k; }
    else if (m.k === 'gai') { H._goc(m, g, nga); m.a = m.c = s * 1.3 * k; m.b = s * 1.35 * k; } else if (m.k === 'giot') { H._goc(m, g, nga * .7); m.a = m.c = s * .8 * k; m.b = s * 1.5 * k; m.y = .35 * s * k; } else if (m.k === 'con') { H._goc(m, g, nga); m.a = m.c = s * .16 * k; m.b = s * k; m.y = .4 * s * k; } else { H._goc(m, g * 2, 0); m.a = m.b = m.c = s * .8 * k; m.y = .12; }
  };
  const moc = (c, he, at, { n = 8, r = .8, s = .8, ms = 520, nga = .45, tre = 0 } = {}) => {
    const { H } = c, M = []; at = HI_V(at); n = H._sl(n); for (let i = 0; i < n; i++) { const g = i / n * PI2 + hiR(-.15, .15), [k, mau, sang] = MOC[he](i), m = H._m(k, mau, sang); m.x = at[0] + sin(g) * r; m.z = at[2] + cos(g) * r; m.y = 0; if (k === 'lua') m.soi = .08; M.push([m, g, hiR(0, 70), hiR(.8, 1.2)]); }
    return H._chay(ms + tre, t => { t -= tre; for (const [m, g, tr, z] of M) { const k = max(0, hiBat((t - tr) / 210)) * hiTeo((t - ms + 170) / 170); datMoc(H, m, g, s * z, k, nga, t); } }).then(() => H._bo(M.map(q => q[0])));
  };
  // hàng miếng đất trồi lên nối nhau từ tu tới den. Trả về lúc tới nơi; phần còn lại tự lặn
  const chayDat = (c, he, tu, den, { ms = 260, to = 1, day = 0 } = {}) => {
    const { H } = c; tu = HI_V(tu); den = HI_V(den); if (he === 'dien') { let x = 0; c.viec.push(H._chay(ms, (t, k) => { while (x < k * (H.nhe ? 8 : 16)) { x++; vun(H, he, [hiL(tu[0], den[0], k), .15, hiL(tu[2], den[2], k)], [hiR(-1, 1), hiR(.5, 2), hiR(-1, 1)]); } })); return tiaDien(c, [tu[0], .12, tu[2]], [den[0], .2, den[2]], { ms, dan: 1, day: .16 * to }); }
    if (he === 'gio') return loc(c, k => [hiL(tu[0], den[0], k) + sin(k * 6.3) * .3, 0, hiL(tu[2], den[2], k)], ms, { to: .7 * to });
    const L = hypot(den[0] - tu[0], den[2] - tu[2]) || 1, sx = (den[2] - tu[2]) / L, sz = -(den[0] - tu[0]) / L, n = max(4, Math.round(L / (H.nhe ? .7 : .42) * min(1, 1.1 / to))), M = []; for (let i = 0; i < n; i++) { const u = (i + .7) / n, [k, mau, sang] = MOC[he](i), m = H._m(k, mau, sang), w = (i % 2 ? .2 : -.2) * to + hiR(-.06, .06); m.x = hiL(tu[0], den[0], u) + sx * w; m.z = hiL(tu[2], den[2], u) + sz * w; if (k === 'lua') m.soi = .08; M.push([m, atan2(den[0] - tu[0], den[2] - tu[2]) + hiR(-.4, .4), u, (.45 + .5 * u) * to * hiR(.85, 1.15), 0]); }
    c.viec.push(H._chay(ms + 330, t => { for (const q of M) { const [m, g, u, s] = q, v = t - u * ms; if (v <= 0) { m.a = 0; continue; } if (!q[4]) { q[4] = 1; H._h('vien', m.x, .1, m.z, hiR(-1, 1), hiR(1.5, 2.8), hiR(-1, 1), hiR(.12, .2) * to, mauHe(he, q[3] * 30 | 0), { l: .5, sang: HE[he].sang || 1.1 }); if (u * n % 2 < 1) H._h('khoi', m.x, .1, m.z, 0, .5, 0, .42 * to, he === 'dat' || he === 'trang' ? HI_MAU.bui[1] : HE[he].s, { g: 0, lon: 1.2, l: .45 }); } datMoc(H, m, g, s, max(0, hiBat(v / 150)) * hiTeo((v - 190) / 160), .5, t); } }).then(() => H._bo(M.map(q => q[0])))); return H._cho(ms);
  };
  // tia điện gãy khúc nối hai điểm. dan: bò dần tới
  const tiaDien = (c, A, B, { ms = 200, day = .15, dan = 0, lech = .32 } = {}) => {
    const { H } = c; A = HI_V(A); B = HI_V(B); const L = hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), n = max(4, min(12, Math.round(L / .5))), M = [...Array(n)].map((_, i) => H._m('con', HI_MAU.dien[[1, 2, 0][i % 3]], 1.4)); let nh = -1, O = [];
    return H._chay(ms + (dan ? 110 : 0), t => { const e = t / 48 | 0; if (e !== nh) { nh = e; O = [...Array(n + 1)].map((_, i) => i && i < n ? [hiR(-1, 1) * lech, hiR(-.6, 1) * lech * (dan ? .5 : 1), hiR(-1, 1) * lech] : [0, 0, 0]); } const k = dan ? hiK(t / ms) : 1, P = i => [0, 1, 2].map(j => hiL(A[j], B[j], i / n) + O[i][j]), th = day * (1 + .3 * sin(t * .09)) * (dan ? hiTeo((t - ms) / 110) : t > ms * .7 ? hiTeo((t / ms - .7) / .3) : 1); M.forEach((m, i) => { if (i / n > k || th < .01) { m.a = 0; return; } H._dai(m, P(i), P(i + 1), th); }); }).then(() => H._bo(M));
  };
  // lốc xoáy: hai dải con đất cuốn xoắn ốc thành cái phễu, đi theo P(k)
  const loc = (c, P, ms, { to = 1, cao = 1.7, tan = 160 } = {}) => {
    const { H } = c, lon = to > 1.2, dai = lon ? 3 : 2, n = H.nhe ? 12 : lon ? 24 : 20, vg = lon ? 3.1 : 2.3, M = []; for (let d = 0; d < dai; d++) for (let i = 0; i < n; i++) M.push([H._m('con', d === 1 ? '#f2fffb' : (i + d) % 2 ? '#7fd0c2' : '#a5e2d7', 1.14), d * PI2 / dai, i]); let da = 0;
    const ve = (t, k, g) => { const p = P(k), s = min(1, hiBat(t / 170)) * g, q = (v, g0) => { const R = (.14 + (lon ? .8 : .52) * v * v + .1 * v) * to * (g < 1 ? 1 + (1 - g) * .9 : 1), a = g0 + v * vg * PI2 - t * .023, l = sin(t * .009 + v * 2.6) * .24 * v * to; return [p[0] + l + cos(a) * R, p[1] + .05 + v * cao * to * s, p[2] + sin(a) * R]; }; for (const [m, g0, i] of M) { const v = Math.pow(i / n, .75), w = Math.pow((i + .96) / n, .75); H._dai(m, q(v, g0), q(w, g0), (.075 + .1 * sin(3.1416 * Math.pow(v, .7) * .86 + .3)) * Math.sqrt(to) * s * (g0 ? .85 : 1.2), .6); } if (da * (H.nhe ? 60 : 26) < t && g === 1) { da++; const b = hiR(0, 6.28); H._h(da % 2 ? 'khoi' : 'la', p[0] + cos(b) * .4 * to, p[1] + .1, p[2] + sin(b) * .4 * to, cos(b + 1.5) * 1.8, hiR(1.4, 3.2), sin(b + 1.5) * 1.8, .36 * to, da % 2 ? '#e9e2cd' : '#a9cf7c', { g: -.3, can: 1, lon: da % 2 ? 1.1 : 0, l: .5 }); } };
    c.viec.push(H._chay(ms + tan, t => ve(t, min(1, t / ms), t < ms ? 1 : hiTeo((t - ms) / tan))).then(() => H._bo(M.map(q => q[0])))); return H._cho(ms);
  };
  // sóng nước: một hàng lưng sóng xanh, bọt trắng trên đầu
  const songNuoc = (c, tu, ds, { ms = 460, to = 1 } = {}) => {
    const { H } = c; tu = HI_V(tu); const t0 = tam(ds), f0 = [t0.x - tu[0], t0.z - tu[2]], L0 = hypot(...f0) || 1, f = f0.map(v => v / L0), s = [f[1], -f[0]], L = L0 + .5; let w = 0; for (const q of ds) w = max(w, abs((q.nha.x - t0.x) * s[0] + (q.nha.z - t0.z) * s[1])); w += .7; const n = H.nhe ? 7 : 11, M = []; for (let i = 0; i < n; i++) { const v = i / (n - 1) * 2 - 1; M.push([H._m('khoi', i % 2 ? '#4fa9dc' : '#3f93cf', 1.08), v, 0, 1.5], [H._m('khoi', '#8fd0ea', 1.08), v + .06, 1, 1.15], [H._m('khoi', '#f4fcff', 1.15), v - .04, 2, .72]); } let da = 0, xong; const Q = new Promise(r => { xong = r; }), het = 300;
    c.viec.push(H._chay(ms + het, t => { const k = min(1, t / ms), e = k * (.35 + .65 * k), k2 = hiK((t - ms) / het), W = hiL(.5, w, Math.pow(k, .7)), cx = tu[0] + f[0] * L * e, cz = tu[2] + f[1] * L * e; if (k >= 1 && xong) { xong(); xong = null; } M.forEach(([m, v, lop, z], i) => { const cong = 1 - v * v * .45, h = to * min(1, hiBat(t / 200)) * (.55 + .45 * k) * cong * hiTeo(k2), ra = [-.38, 0, .34][lop] * to + k2 * .8, y = [.28, .82, 1.22][lop] * h + sin(t * .02 + i) * .06; m.x = cx + f[0] * (ra - v * v * .5) + s[0] * v * W; m.z = cz + f[1] * (ra - v * v * .5) + s[1] * v * W; m.y = y; H._goc(m, i * 1.7, t * .005 + i); m.a = m.c = z * h; m.b = z * h * [1.15, 1, .8][lop]; });
      while (da * (H.nhe ? 34 : 17) < t && k < 1) { da++; const v = hiR(-1, 1); H._h('giot', cx + s[0] * v * W, .9 * to, cz + s[1] * v * W, f[0] * hiR(1, 3.4), hiR(1, 3), f[1] * hiR(1, 3.4), hiR(.2, .32) * to, mauHe('nuoc', da), { keo: 1, nay: 0, l: .5 }); } }).then(() => H._bo(M.map(q => q[0])))); return Q;
  };
  // vòng tiếng, vòng hơi bay thẳng tới, to dần
  const vongBay = (c, A, B, { ms = 260, n = 3, mau = ['#fffaf0', '#efd9b2'], r = .55 } = {}) => {
    const { H } = c; A = HI_V(A); B = HI_V(B); const L = hypot(B[0] - A[0], B[2] - A[2]) || 1, N = v3((B[0] - A[0]) / L, 0, (B[2] - A[2]) / L).multiplyScalar(.8).add(v3(0, 0, 1).applyQuaternion(H.qC)).normalize(), s = v3(0, 1, 0).cross(N).normalize(), l = N.clone().cross(s), sm = H.nhe ? 8 : 11, V = [...Array(n)].map((_, i) => [...Array(sm)].map(() => H._m('con', mau[i % mau.length], 1.12))), cach = 85;
    c.viec.push(H._chay(ms + cach * (n - 1), t => V.forEach((M, i) => { const k = (t - i * cach) / ms; if (k <= 0 || k >= 1) { for (const m of M) m.a = 0; return; } const R = r * (.35 + .9 * k) * (1 + .06 * sin(t * .05)), p = LOI.cung(A, B, k, { cao: .12 }), q = b => [p[0] + (s.x * cos(b) + l.x * sin(b)) * R, p[1] + (s.y * cos(b) + l.y * sin(b)) * R, p[2] + (s.z * cos(b) + l.z * sin(b)) * R]; M.forEach((m, j) => H._dai(m, q(j / sm * PI2), q((j + 1.02) / sm * PI2), .15 * min(1, hiBat(k / .2)) * (k > .8 ? hiTeo((k - .8) / .2) : 1), .3)); })).then(() => H._bo(V.flat()))); return H._cho(ms);
  };
  // phun một luồng theo hệ từ A tới B, chạm lần đầu sau bay ms, kéo dài ms
  const phun = (c, he, A, B, { ms = 260, to = 1 } = {}) => {
    const { H } = c; A = HI_V(A); B = HI_V(B); const d = B.map((v, i) => v - A[i]), L = hypot(...d) || 1, bay = he === 'dien' ? 60 : 130 + L * 14; if (he === 'trang') return vongBay(c, A, B, { ms: bay + 60 }); if (he === 'dien') { c.viec.push(tiaDien(c, A, B, { ms: ms + 60, day: .19 * to, lech: .26 }), tiaDien(c, A, B, { ms: ms + 60, day: .09 * to, lech: .55 })); return H._cho(70); }
    if (he === 'gio') { const n = H.nhe ? 16 : 26, M = [...Array(n)].map((_, i) => H._m('con', i % 4 ? '#8fd9cc' : '#ffffff', 1.12)), sx = -d[2] / L, sz = d[0] / L; c.viec.push(H._chay(bay + ms, t => { const P = v => { const r = (.1 + v * .55) * to, g = v * 17 - t * .03; return [A[0] + d[0] * v + sx * cos(g) * r, A[1] + d[1] * v + sin(g) * r, A[2] + d[2] * v + sz * cos(g) * r]; }; M.forEach((m, i) => { const v = i / n, e = t / bay - v, z = min(1, max(0, hiBat(e * 3))) * hiTeo((t - bay - ms * .4 - v * 60) / 120); if (e <= 0 || z <= 0) { m.a = 0; return; } H._dai(m, P(v), P(v + 1 / n * .92), (.14 + v * .13) * to * z); }); while (M.da = M.da || 0, M.da * 34 < t) { M.da++; vun(H, 'gio', A, d.map(v => v / bay * 900 + hiR(-1, 1))); } }).then(() => H._bo(M))); return H._cho(bay); }
    let da = 0; const moi = (he === 'nuoc' ? 7 : 8) * (H.nhe ? 2 : 1), T = bay / 1000, Y = H._nhin((A[0] + B[0]) / 2, (A[2] + B[2]) / 2); c.viec.push(H._chay(ms, t => { while (da * moi < t) { da++; const toe = he === 'nuoc' ? .1 : .2, v = d.map(x => x / T + hiR(-1, 1) * toe * L / T * .5), h = (k, s, m, o) => H._h(k, A[0], A[1], A[2], v[0], v[1] + (o.g || 0) * T / 2, v[2], s * to * hiR(.8, 1.25), m, { l: T * hiR(1, 1.25), nay: 0, lon: 1.25, ...o }); if (he === 'nuoc') h('giot', .5, mauHe(he, da), { g: 9, keo: 1.4 }); else if (he === 'lua') da % 3 ? h('lua', .95, null, { g: 0, q: new THREE.Quaternion().setFromUnitVectors(HI_Y, HI_U.set(d[0] / L, .25, d[2] / L).normalize()).multiply(HI_Q.setFromAxisAngle(HI_Y, Y + hiR(-1, 1))) }) : h('vien', .4, HI_MAU.lua[da % 4], { g: 0, sang: 1.4 }); else if (he === 'co') h('la', .78, HI_MAU.la[da % 4], { g: 1, xoay: 16 }); else if (he === 'bang') da % 3 ? h('gai', .46, mauHe(he, da), { g: 2, sang: 1.25, xoay: 12 }) : h('khoi', .64, '#e8fbff', { g: 0 }); else if (he === 'sat') da % 3 ? h('manh', .48, mauHe(he, da), { g: 3, sang: 1.2, xoay: 16 }) : h('con', .38, '#eef6fc', { d: [.22, 1.2, .22], g: 0, keo: 1, sang: 1.3 }); else if (he === 'doc') da % 2 ? h('khoi', .68, da % 4 === 1 ? '#b8ff5e' : '#9634cc', { g: -.5 }) : h('vien', .36, mauHe(he, da), { g: 2, sang: 1.2 }); else if (he === 'vo') h('con', .52, da % 3 ? '#d62839' : '#ffd56b', { d: [.28, 1.3, .28], g: 0, keo: 1.2, sang: 1.3 }); else if (he === 'via') da % 3 ? h('khoi', .66, mauHe(he, da), { g: -.4 }) : h('sao', .36, '#f3f0ff', { g: 0, sang: 1.35 }); else if (he === 'dem') da % 3 ? h('khoi', .72, da % 2 ? '#160e29' : '#3c2668', { g: -.2 }) : h('sao', .36, '#bc8aff', { g: 0, sang: 1.35 }); else da % 3 ? h('vien', .42, HI_MAU.dat[da % 4], { g: 5 }) : h('khoi', .7, HI_MAU.bui[da % 3], { g: 0 }); } })); return H._cho(bay);
  };

  // bông nổ trước mặt máy quay, làm bằng chính miếng của hệ (thay cho ngôi sao chung): lá xoè, giọt văng, lưỡi lửa, đá nhọn, tia gãy, gió cuộn
  const toe = (c, he, p, to = 1) => {
    const { H } = c; if (he === 'trang') return H._sao(HI_V(p), ['#ffffff', '#f8ecd2'], to * .95, 5, { gan: .35 }); const T = H._truc(), K = { nuoc: ['giot', 9, .62], lua: ['lua', 9, .8], co: ['la', 10, .95], dat: ['gai', 8, .85], dien: ['con', 11, .9], gio: ['con', 14, .7], bang: ['gai', 10, .82], sat: ['manh', 9, .78], doc: ['vien', 10, .75], vo: ['manh', 9, .88], via: ['sao', 8, .82], dem: ['khoi', 9, .85] }[he] || ['vien', 8, .75], n = H._sl(K[1]), g0 = hiR(0, 6), o = [0, 1, 2].map(i => HI_V(p)[i] + T.g[i] * .4), w = new THREE.Quaternion(), M = [...Array(n)].map((_, i) => [H._m(K[0], K[0] === 'lua' ? null : he === 'co' ? HI_MAU.la[i % 4] : mauHe(he, i), HE[he].sang || 1.1), g0 + i / n * PI2 + hiR(-.12, .12), hiR(.8, 1.2) * (i % 2 ? .78 : 1)]), L = H._m(he === 'dat' || he === 'co' ? 'vien' : he === 'dien' || he === 'lua' ? 'sao' : 'khoi', HE[he].s, he === 'lua' || he === 'dien' ? 1.45 : 1.15);
    return H._chay(300, (t, k) => { const e = 1 - Math.pow(1 - k, 2.8), th = min(1, hiBat(k / .28)) * (k > .5 ? hiTeo((k - .5) / .5) : 1); L.x = o[0]; L.y = o[1]; L.z = o[2]; L.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, g0 + e)); const l = (L.k === 'sao' ? .95 : .52) * to * (k < .55 ? hiBat(k / .2) : hiTeo((k - .55) / .35)); L.a = L.b = L.c = l;
      for (const [m, g1, s] of M) { const g = g1 + (he === 'gio' ? e * 2.2 : 0), r = (.2 + .75 * e) * to * s, x = cos(g) * r, y = sin(g) * r; for (let i = 0; i < 3; i++) m['xyz'[i]] = o[i] + T.p[i] * x + T.l[i] * y; const xo = he === 'co' ? g + .25 : he === 'nuoc' ? g + 1.571 : he === 'gio' ? g + .25 : he === 'dien' ? g - 1.571 + (s > 1 ? .4 : -.4) : g - 1.571; m.q.copy(H.qC).multiply(w.setFromAxisAngle(HI_Z, xo)); const z = K[2] * to * s * th; if (m.k === 'con') { m.a = m.c = z * (he === 'gio' ? .2 : .24); m.b = z * .85; } else if (m.k === 'la') { m.q.multiply(w.setFromAxisAngle(HI_X, 1.2)); m.a = m.b = m.c = z; } else { m.a = m.c = z * .85; m.b = z * 1.1; } } }).then(() => H._bo([L, ...M.map(q => q[0])]));
  };
  // ---- trúng đòn: mỗi hệ vỡ một kiểu ---- luc 1 thường, 1.6 chiêu cuối
  const no = (c, he, q, luc = 1, dat = 1) => {
    const { H, S } = c, E = HE[he], p = q.noi ? q.noi('tam') : v3(...HI_V(q)), g = [p.x, .05, p.z], r = q.noi ? BEO(q) : .6; p.lerp(S.cam.c.position, .07); H.no(p, E.va, { n: 8 + 8 * luc, luc: 2 + luc, len: 2.6 + luc, to: .7 + .3 * luc, sao: 0 }); toe(c, he, p, .62 + .42 * luc); if (!dat) return;
    if (he === 'nuoc') { H.vong(g, '#8fd0ea', (r + .7) * luc, { ms: 420, day: .13 * luc }); const n = H._sl(9 * luc | 0); for (let i = 0; i < n; i++) { const a = i / n * PI2; H._h('giot', g[0] + cos(a) * r * .8, .1, g[2] + sin(a) * r * .8, cos(a) * 1.5 * luc, hiR(3.6, 4.6) * Math.sqrt(luc), sin(a) * 1.5 * luc, .34 * luc, mauHe(he, i), { keo: 1.2, nay: 0, l: .75, g: 11 }); } }
    else if (he === 'lua') c.viec.push(moc(c, he, g, { n: 6 + 2 * luc, r: r + .12, s: .72 * luc, ms: 430 })); else if (he === 'co') c.viec.push(moc(c, he, g, { n: 8, r: r + .15, s: .8 * luc, ms: 480 })); else if (he === 'dat') { c.viec.push(moc(c, he, g, { n: 7 + luc, r: r + .1, s: .72 * luc, ms: 460, nga: .6 })); H.bui(g, 6); S.canh.gach && S.canh.gach(g[0], g[2], .5 * luc); }
    else if (he === 'dien') { H.vong(g, '#ffca18', (r + .6) * luc, { ms: 330, day: .1, sang: 1.3 }); for (let i = 0; i < 3; i++) { const a = hiR(0, 6.28); c.viec.push(tiaDien(c, p, [g[0] + cos(a) * 1.1 * luc, .1, g[2] + sin(a) * 1.1 * luc], { ms: 190, day: .1 * luc, lech: .2 })); } }
    else if (he === 'gio') loc(c, () => [g[0], 0, g[2]], 260 + 120 * luc, { to: .62 + .3 * luc, cao: 1.4 });
    else if (he === 'bang' || he === 'sat' || he === 'doc' || he === 'vo' || he === 'via' || he === 'dem') { c.viec.push(moc(c, he, g, { n: 6 + (2 * luc | 0), r: r + .14, s: .72 * luc, ms: 460, nga: he === 'bang' || he === 'vo' ? .62 : .42 })); H.vong(g, E.c, (r + .75) * luc, { ms: 360, day: .12 * luc, sang: E.sang || 1.15 }); }
    else H.bui(g, 4);
  };
  // chiêu cuối: cảnh lớn dựng ngay chỗ trúng. T: còn bao lâu nữa thì chạm, để lửa, rễ, mây sét dựng kịp nhịp
  const TRUOC = { lua: 300, dien: 700, co: 360, gio: 200 };
  const canhLon = async (c, he, q, T, to = 1) => {
    const { H, S } = c, g = q.noi ? q.noi('chan') : v3(...HI_V(q)), at = [g.x, 0, g.z], r = q.noi ? BEO(q) : .7, L = min(T, TRUOC[he] || 0), d = H.doi; if (T > L) await wait(T - L); if (d !== H.doi) return;
    if (he === 'lua') c.viec.push(H.cotLua(at, { to: .85 * to })); else if (he === 'dien') c.viec.push(H.set(at, { to: .85 * to })); else if (he === 'co') c.viec.push(H.re(at, { beo: max(.62, r * .95), cao: 1.15 * to, giu: 240 })); else if (he === 'gio') loc(c, () => at, 640, { to: 1.3 * to, cao: 1.5 });
    await wait(L); if (d !== H.doi) return; if (he !== 'dien') no(c, he, q, 1.55 * to, he !== 'lua' && he !== 'gio' ? 1 : 0); S.canh.gach && S.canh.gach(at[0], at[2], 1); H.vong(at, HE[he].c, 2.3 * to, { ms: 460, day: .17, sang: HE[he].sang ? 1.25 : 1.05 });
    if (he === 'dat') { c.viec.push(moc(c, he, at, { n: 11, r: r + .85, s: 1.25 * to, ms: 620, nga: .75, tre: 40 })); H.no([at[0], .8, at[2]], 'manh', { n: 14, luc: 3.6, len: 4.4, sao: 0 }); }
    else if (he === 'nuoc') cotNuoc(c, at, to);
    else if (he === 'co') c.viec.push(moc(c, he, at, { n: 12, r: r + .7, s: 1.15 * to, ms: 560, tre: 30 }));
    else if (he === 'bang' || he === 'sat' || he === 'doc' || he === 'vo' || he === 'via' || he === 'dem') { c.viec.push(moc(c, he, at, { n: 12, r: r + .8, s: 1.25 * to, ms: 620, nga: .65, tre: 30 })); H.vong([at[0], .9, at[2]], HE[he].c, 1.8 * to, { dung: 1, ms: 340, gan: .25 }); }
  };
  // cột nước phụt lên giữa đám bọt
  const cotNuoc = (c, at, to = 1) => { const { H } = c, n = H.nhe ? 7 : 12, M = []; at = HI_V(at); for (let i = 0; i < n; i++) M.push([H._m(i % 3 ? 'khoi' : 'giot', ['#4fa9dc', '#8fd0ea', '#f4fcff'][i % 3], 1.1), i / (n - 1), i * 2.4]); c.viec.push(H._chay(620, t => { for (const [m, u, g] of M) { const k = max(0, hiBat((t - u * 130) / 220)) * hiTeo((t - 380 - (1 - u) * 90) / 150), R = (.42 - .22 * u + (u > .8 ? .35 : 0)) * to; m.x = at[0] + cos(g + t * .008) * R; m.z = at[2] + sin(g + t * .008) * R; m.y = (.2 + u * 2.3 * min(1, k)) * to; H._goc(m, g + t * .01, 0); m.a = m.c = (1.05 - .3 * u) * to * k; m.b = m.a * 1.15; } }).then(() => H._bo(M.map(q => q[0])))); for (let i = 0; i < H._sl(20); i++) { const a = hiR(0, 6.28); H._h('giot', at[0], 1.8 * to, at[2], cos(a) * hiR(.8, 2.6), hiR(1.6, 4), sin(a) * hiR(.8, 2.6), hiR(.22, .36), mauHe('nuoc', i), { keo: 1, nay: 0, l: hiR(.6, .9), tre: .1 }); } };

  // ---- dấu hiệu của hiệu ứng xấu, và thứ bị lấy về ----
  const DAU = {
    te: (c, q) => { const { H } = c, M = [...Array(6)].map((_, i) => H._m('con', HI_MAU.dien[i % 3], 1.35)); [1, -1, 1, -1, 0].reduce((p, s) => p.then(() => q.song && q.dong({ than: { r: [0, 0, 7 * s] } }, 62, 'lin')), wait(60)); return H._chay(420, (t, k) => { const p = q.noi('dinh'), n = t / 60 | 0; M.forEach((m, i) => { const g = i / 6 * PI2 + n * .5, r = BEO(q) * .7 + .12, y = (i + n) % 2 * .22; H._dai(m, [p.x + cos(g) * r, p.y - .25 + y, p.z + sin(g) * r], [p.x + cos(g + .7) * r, p.y - .05 - y, p.z + sin(g + .7) * r], .09 * (k > .8 ? hiTeo((k - .8) / .2) : 1)); }); }).then(() => H._bo(M)); },
    ngu: (c, q) => { const { H } = c, p = q.noi('dinh'); for (let i = 0; i < 4; i++) H._h('khoi', p.x + .1 + i * .06, p.y - .15, p.z, .35, .8, 0, .4 + i * .15, i % 2 ? '#d8cdf0' : '#f4efff', { g: -.2, can: .6, lon: 1.2, l: .7, tre: i * .11, xoay: 2 }); q.nhamT = 700; q.dong({ dau: { r: [20, 0, 6] }, than: { r: [8, 0, 4] } }, 260, 'io').then(() => wait(120)).then(() => q.song && q.dong({ dau: {}, than: {} }, 240, 'io')); return wait(620); },
    cham: (c, q) => { const { H } = c, p = q.noi('chan'), r = BEO(q) + .1, n = 7, M = [...Array(n)].map((_, i) => H._m('vien', ['#8d8794', '#a7a0ab', '#77717f'][i % 3])); return H._chay(520, t => M.forEach((m, i) => { const g = i / n * PI2, k = max(0, hiBat((t - i * 14) / 200)) * hiTeo((t - 380) / 140), e = hiL(1.7, 1, hiMem(t / 200)); m.x = p.x + cos(g) * r * e; m.z = p.z + sin(g) * r * e; m.y = .14; H._goc(m, i, 0); m.a = m.c = .56 * k; m.b = .4 * k; })).then(() => H._bo(M)); },
    cay: (c, q) => { const { H } = c, p = q.noi([0, q.diem.cao * .68, .45]); for (let i = 0; i < 5; i++) H._h('khoi', p.x + hiR(-.2, .2), p.y + hiR(-.1, .15), p.z + hiR(-.2, .2), hiR(-.5, .5), hiR(.3, .9), hiR(-.5, .5), hiR(.3, .46), HI_MAU.tro[i % 3], { g: -.4, can: 1.5, lon: 1.2, l: hiR(.45, .7), tre: i * .03 }); q.nhamT = 520; [14, -14, 10, 0].reduce((s, y) => s.then(() => q.song && q.dong({ dau: { r: [6 * (y ? 1 : 0), y, 0] } }, 85, 'io')), wait(80)); return wait(440); },
    uot: (c, q) => { const { H } = c, p = q.noi('dinh'), r = BEO(q); for (let i = 0; i < H._sl(10); i++) H._h('giot', p.x + hiR(-r, r), p.y + hiR(.4, .8), p.z + hiR(-r, r), 0, -1.2, 0, hiR(.18, .28), mauHe('nuoc', i), { keo: 1, l: .55, tre: i * .028, nay: 0 }); return wait(420); },
    bong: (c, q) => { const { H } = c, r = BEO(q) * .72, M = [0, 1, 2, 3].map(i => { const m = H._m('lua'); m.soi = .1; return [m, i * 1.6 + .4, i * 35]; }); return H._chay(480, t => { const p = q.noi('tam'); for (const [m, g, tre] of M) { const k = max(0, hiBat((t - tre) / 160)) * hiTeo((t - 330) / 150); m.x = p.x + cos(g) * r; m.z = p.z + sin(g) * r; m.y = p.y - .3 + .3 * sin(g * 3); H._goc(m, H._nhin(m.x, m.z), 0, sin(t * .02 + g) * .2); m.a = m.b = m.c = .5 * k; } }).then(() => H._bo(M.map(q => q[0]))); },
    nut: (c, q) => { const { H } = c, p = q.noi('tam'); H._hatNem('manh', HI_V(p), HI_MAU.manh, H._sl(7), 2.2, 2.6, .3, { l: .8 }); H.vet(p, 60 * q.s, '#e9d3b0', { to: .6, sao: 0, ms: 300 }); return wait(300); },
    nghen: (c, q) => { const { H } = c, m = H._m('dauson'), p0 = q.g.position, g = H._nhin(p0.x, p0.z); H._hatNem('giay', HI_V(q.noi('tam')), ['#f6e3a6', '#d2382a'], H._sl(7), 2, 2, .3, { l: .7 }); return H._chay(440, t => { const p = q.noi('tam'), k = min(1, t / 170), R = BEO(q) * .9 + 1.6 * (1 - k * k), e = .95 * hiBat(t / 150) * hiTeo((t - 340) / 100); m.x = p.x + sin(g) * R; m.y = p.y + .5 * (1 - k); m.z = p.z + cos(g) * R; H._goc(m, g, 0, -.1 - .6 * (1 - k)); m.a = m.b = m.c = e; }).then(() => H._bo([m])); },
    day: (c, q) => { const { H } = c, p = q.noi('tam'), s = q.s; for (let i = 0; i < H._sl(8); i++) H._h('con', p.x + s * .9, p.y + hiR(-.5, .6), p.z + hiR(-.5, .5), -s * hiR(4, 6), 0, hiR(-.5, .5), .42, i % 2 ? '#e9fbf5' : '#8fd9cc', { d: [.18, 1.5, .18], keo: 1, g: 0, nay: 0, l: .34, tre: i * .02 }); return wait(300); },
  };
  const dau = (c, ds = c.ds) => { const { d } = c; ds = [...new Set(ds)].filter(q => q.song); for (const q of ds) { const f = (d.gay || []).map(x => x[0]).find(x => q.u.fx[x]); if (f && DAU[f] && !c.chet.includes(q)) c.viec.push(DAU[f](c, q)); if (d.day && !c.chet.includes(q)) c.viec.push(DAU.day(c, q)); } if (ds.length && (d.cuop || d.hut || d.hoiM)) c.viec.push(keoVe(c, ds[0], d.hut ? ['#e85a4a', '#ff9c84', '#c4e09a'] : d.hoiM ? ['#8fca5c', '#c4e09a', '#fffaf0'] : ['#ffc531', '#fff3b8', '#f7992a'])); };
  const keoVe = (c, q, M) => { const { a, H } = c, n = H._sl(6), A = q.noi('tam'), V = [...Array(n)].map((_, i) => [H._m('vien', M[i % M.length], 1.25), i * 34, hiR(-1, 1), hiR(.5, 1.3)]); return H._chay(330 + n * 34, t => { const B = a.noi('tam'); for (const [m, tre, l, h] of V) { const k = (t - tre) / 330; if (k <= 0 || k >= 1) { m.a = 0; continue; } const e = k * k * (3 - 2 * k), b = sin(k * 3.14); m.x = hiL(A.x, B.x, e) + l * b * .7; m.y = hiL(A.y, B.y, e) + h * b; m.z = hiL(A.z, B.z, e) + l * b * .5; H._goc(m, t * .01, t * .012); m.a = m.b = m.c = .26 * min(1, hiBat(k / .2)) * (k > .85 ? hiTeo((k - .85) / .15) : 1); } }).then(() => H._bo(V.map(q => q[0]))); };

  // ---- đường đi của con đánh ----
  // chỗ đứng đánh q: lệch sang bên cho máy quay thấy cả hai, không giẫm lên con khác
  const choDanh = (c, q, { cach, goc, tu } = {}) => {
    const { a, S, cam } = c, p = q.nha, R = cach || clamp(BEO(a) * .72 + BEO(q) * .72 + .16, .95, 2.6), m = (goc == null ? cam.goc0().goc : goc) * RAD, mx = sin(m), mz = cos(m), o0 = tu || a.g.position, t = atan2(o0.x - p.x, o0.z - p.z), ds = S.cons.filter(o => o !== a && o !== q); let b, bd = 1e9;
    for (let i = -7; i <= 7; i++) { const g = t + i * .2, dx = sin(g) * R, dz = cos(g) * R, x = p.x + dx, z = p.z + dz, sau = dx * mx + dz * mz, ngang = abs(dx * mz - dz * mx); let d = abs(i) * .09 + max(0, 1.05 - ngang) * (sau > 0 ? 1.1 : .6); for (const o of ds) { const h = hypot(o.nha.x - x, o.nha.z - z), can = BEO(a) * .85 + BEO(o) * .9 + .22; if (h < can) d += (can - h) * (o.song ? 3 : 1.5); } if (d < bd) { bd = d; b = { x, z }; } }
    b.yaw = atan2(p.x - b.x, p.z - b.z) / RAD; return b;
  };
  // độ uốn của đường tới b sao cho ít đụng con khác nhất, ưu tiên thich. uonX trả thêm độ vướng còn lại
  const uonX = (c, b, thich = 0, bo = []) => { const { a, S } = c, p = a.g.position, ds = S.cons.filter(o => o !== a && o.song && !bo.includes(o)); let t = 0, bd = 1e9; for (const u of [thich, 0, -thich, .25, -.25, .42, -.42]) { const cx = (p.x + b.x) / 2 - (b.z - p.z) * u, cz = (p.z + b.z) / 2 + (b.x - p.x) * u; let d = abs(u - thich) * .5; for (let i = 1; i < 9; i++) { const k = i / 9, j = 1 - k, x = j * j * p.x + 2 * j * k * cx + k * k * b.x, z = j * j * p.z + 2 * j * k * cz + k * k * b.z; for (const o of ds) { const e = BEO(a) * .75 + BEO(o) * .75 - hypot(o.g.position.x - x, o.g.position.z - z); if (e > 0) d += e * 3; } } if (d < bd - .001) { bd = d; t = u; } } return [t, bd]; }, uon = (...x) => uonX(...x)[0];
  // di chuyển cả con: uốn cong, nhảy cao, lăn mấy vòng (quanh bụng), xoay tít mấy vòng
  const phi = (a, b, ms, { cao = 0, cong = 0, ease = 'io', lan = 0, xoay = 0, som = 1.7 } = {}) => {
    const n = ++a.n, p = a.g.position, x0 = p.x, y0 = p.y, z0 = p.z, w0 = a.yaw, w1 = b.yaw == null ? w0 : gan(w0, b.yaw), y1 = b.y || 0, cx = (x0 + b.x) / 2 - (b.z - z0) * cong, cz = (z0 + b.z) / 2 + (b.x - x0) * cong, h = a.diem.tam[1] * TO(a);
    return tw(ms, k => { if (a.n !== n) return; const j = 1 - k, e = clamp(k, 0, 1); let x = j * j * x0 + 2 * j * k * cx + k * k * b.x, z = j * j * z0 + 2 * j * k * cz + k * k * b.z, y = y0 * j + y1 * k + 4 * cao * e * (1 - e); a.yaw = w0 + (w1 - w0) * hiMem(e * som); if (lan) { const g = lan * PI2 * e, f = a.yaw * RAD; a.ng[0] = lan * 360 * e; y += h * (1 - cos(g)); x -= sin(f) * h * sin(g); z -= cos(f) * h * sin(g); } if (xoay) a.ng[1] = xoay * 360 * e; p.set(x, y, z); }, ease).then(() => { if (a.n === n) { if (lan) a.ng[0] = 0; if (xoay) a.ng[1] = 0; } });
  };
  // chạy qua một chuỗi điểm, tới gần điểm nào thì gọi toi(i)
  const theo = (a, P, ms, { xoay = 0, cao = 0, toi } = {}) => { const n = ++a.n, p = a.g.position, Q = [{ x: p.x, z: p.z }, ...P], m = Q.length - 1, L = [0]; for (let i = 1; i <= m; i++) L[i] = L[i - 1] + hypot(Q[i].x - Q[i - 1].x, Q[i].z - Q[i - 1].z); let da = 0; const w0 = a.yaw, w1 = a.yaw; const cr = (a0, a1, a2, a3, t) => .5 * (2 * a1 + (a2 - a0) * t + (2 * a0 - 5 * a1 + 4 * a2 - a3) * t * t + (3 * a1 - a0 - 3 * a2 + a3) * t * t * t); return tw(ms, k => { if (a.n !== n) return; const s = k * L[m]; let i = 1; while (i < m && L[i] < s) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), g = j => Q[clamp(j, 0, m)]; p.set(cr(g(i - 2).x, g(i - 1).x, g(i).x, g(i + 1).x, t), i === 1 ? 1.35 * Math.pow(abs(sin(t * 3.14)), .55) : cao * abs(sin(t * 3.14)), cr(g(i - 2).z, g(i - 1).z, g(i).z, g(i + 1).z, t)); if (xoay) a.ng[1] = xoay * 360 * k; while (da < m && s >= L[da + 1] - .12) { da++; toi && toi(da - 1); } }, 'lin').then(() => { if (a.n === n && xoay) a.ng[1] = 0; while (da < m) { da++; toi && toi(da - 1); } }); };
  const quaNhanh = (a, ds, ms, e) => ds.reduce((p, o) => p.then(() => a.dong(o, ms, e)), Promise.resolve());
  const rungMinh = (a, ms, k = 1.6) => { let x = 0; return tw(ms, t => { a.ng[2] = t < 1 ? sin(++x * 1.9) * k * min(1, t * 2) : 0; }, 'lin'); };
  // về chỗ: nhảy lùi, hoặc lộn ngược một vòng
  const veCho = async (c, { ms = 290, cao = .55, lan = 0 } = {}) => { const { a, cam } = c; if (c.gapVe) { ms = 180; cao = .9; lan = 0; } if (!a.song) { a.ng[0] = a.ng[1] = 0; a.ve(120); return a.veNha(220, 0); } a.yaw = gan(a.nha.yaw, a.yaw); if (!c.lon) cam.ve(420); a.dong({ goc: {}, than: { r: [lan ? 0 : -9, 0, 0] }, dau: {}, ...tay(20) }, 120); const [cong, vuong] = uonX(c, a.nha, 0); if (vuong > .2) cao = max(cao, 1.25); await phi(a, { x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, ms, { cao, lan, cong, ease: 'lin' }); if (!a.song) return; a.dong({ goc: bep(.87), than: { r: [5, 0, 0] }, tayT: {}, tayP: {} }, 55); c.H.bui(a.noi('chan'), 3); await wait(55); await a.ve(150, 'back'); };
  // địch có thể đánh trả ngay (sét giật, dội đòn), hoặc mình sắp nhận khiên: lúc nào nên đứng lại chờ
  const doiTra = c => c.ds.some(x => x.u.nt === 'coc' || x.u.nt === 'nieu2' || x.u.fx.gai || x.u.fx.gong && x.u.nt === 'coc');
  const nghi = (c, ms) => wait(c.gapVe ? min(ms, 15) : ms); // gapVe: đòn thường có khiên hoặc hồi cho chính mình thì bật về ngay, để cánh khiên nở đúng chỗ đứng
  const dung = (c, tr, ms) => c.gapVe ? wait(10) : doiTra(c) ? Promise.all([wait(ms), Promise.race([tr, wait(430)])]) : wait(ms);
  const nhich = (c, q, k = .34, g = 1.14) => c.cam.nhich({ ve: q, k, gan: g, goc: c.h % 2 ? 5 : -4, cao: -2 }, 360);
  // chạm: vỡ theo hệ, vết quệt, số máu. i: nhát thứ mấy
  const cham = (c, q, { luc = 1, huong, i, vet = 1, dat = 1 } = {}) => { const { a, H, cam, he } = c; no(c, he, q, luc, dat); if (vet) { const p = q.noi('tam').lerp(c.S.cam.c.position, .08); H.vet(p, huong || [a.s, -.4, 0], he === 'trang' ? '#fff6e0' : HE[he].c, { to: .85 + .3 * luc, sao: 0 }); } cam.rung(.05 * luc * luc); const tr = c.trung(i); dau(c, [q]); return tr; };

  // ===== ĐÁNH GẦN, một con =====
  const GAN = {
    async huc(c) { // lùi lấy đà rồi húc thẳng
      const { a, q, he } = c, b = choDanh(c, q), w = a.huongToi(q), u = w * RAD; a.di({ x: a.nha.x - sin(u) * .3, z: a.nha.z - cos(u) * .3, yaw: gan(a.yaw, w) }, 170, { ease: 'out' }); a.dong({ goc: bep(.84), than: { r: [-15, 0, 0] }, dau: { r: [-12, 0, 0] }, ...tay(-6, 0, 24) }, 160); await wait(175);
      const T = 150 + hypot(b.x - a.nha.x, b.z - a.nha.z) * 20; vetChay(c, he, T); a.dong({ goc: { s: [.94, .94, 1.16] }, than: { r: [24, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(-10, 0, 40) }, 110); await phi(a, b, T, { cong: uon(c, b, 0, [q]), ease: 'in' });
      a.dong({ goc: { s: [1.14, 1.04, .8] }, than: { r: [32, 0, 0] } }, 45); const tr = cham(c, q, { huong: [a.s, .15, 0] }); await nghi(c, 60); a.dong({ goc: bep(1.05), than: { r: [-10, 0, 0] }, dau: { r: [-6, 0, 0] } }, 90, 'out'); await dung(c, tr, 50); await veCho(c, { cao: .7 }); await tr;
    },
    async bo(c) { // nhảy vồng lên, bổ cả người xuống
      const { a, q, he } = c, b = choDanh(c, q), w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 140); a.dong({ goc: bep(.72), than: { r: [10, 0, 0] }, ...tay(-20, 0, 30) }, 150); await wait(170);
      a.dong({ goc: bep(1.18), than: { r: [-20, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(80, 20, -20) }, 120); c.H.bui(a.noi('chan'), 4); vetChay(c, he, 330); const p = phi(a, b, 350, { cao: 1.35 * TO(a), ease: 'lin' }); await wait(235); a.dong({ goc: bep(.96), than: { r: [34, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(-24, 60, -30) }, 110, 'in'); await p;
      a.nhun(.72, 45); const tr = cham(c, q, { luc: 1.1, huong: [a.s * .4, -1, 0] }); await nghi(c, 110); a.nhun(1.05, 100); await dung(c, tr, 60); await veCho(c, { cao: .6 }); await tr;
    },
    async xoay(c) { // vặn người rồi quay tít như con vụ
      const { a, q, he } = c, b = choDanh(c, q), v = c.h & 8 ? 1 : -1, w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 150); a.dong({ goc: bep(.86), than: { r: [4, -30 * v, 0] }, ...tay(10, -20) }, 160); tw(160, k => { a.ng[1] = -40 * v * k; }); await wait(170);
      a.dong({ goc: bep(1.04), than: { r: [6, 16 * v, 0] }, ...tay(64) }, 110); const T = 300; vetChay(c, he, T); await phi(a, b, T, { cong: uon(c, b, .18 * v, [q]), xoay: 2 * v, cao: .22, ease: 'io' }); const tr = cham(c, q, { huong: [a.s * v, .1, 0] }); const r = tw(230, k => { if (c.S.lanDien === c.lan) a.ng[1] = 360 * v * k; }, 'out').then(() => { if (c.S.lanDien === c.lan) a.ng[1] = 0; }); a.dong({ goc: bep(.93), than: {}, ...tay(40) }, 90); await dung(c, tr, 130); await r; await veCho(c); await tr;
    },
    async lan(c) { // cuộn tròn lăn tới, bật ngược về
      const { a, q, he } = c, b = choDanh(c, q), w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 150); a.dong({ goc: bep(.8), than: { r: [18, 0, 0] }, dau: { r: [16, 0, 0] }, ...tay(-30, 40) }, 160); await wait(165);
      a.dong({ goc: { s: [1.04, .86, 1.04] } }, 80); vetChay(c, he, 360); await phi(a, b, 360, { cong: uon(c, b, c.h & 8 ? .16 : -.16, [q]), lan: 2, ease: 'io' }); a.dong({ goc: { s: [1.16, 1, .8] }, than: { r: [14, 0, 0] }, dau: {}, ...tay(40) }, 50); const tr = cham(c, q, { luc: 1.05, vet: 0 }); await dung(c, tr, 85); await veCho(c, { cao: .8, lan: -1, ms: 330 }); await tr;
    },
    async de(c) { // nhảy tót lên đầu địch rồi ngồi phịch xuống
      const { a, q, he } = c, w = a.huongToi(q), yq = CAO(q) * .56; a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 130); a.dong({ goc: bep(.7), ...tay(-10, 0, 20) }, 150); await wait(165); c.H.bui(a.noi('chan'), 5);
      a.dong({ goc: bep(1.2), than: { r: [-6, 0, 0] }, ...tay(86) }, 110); vetChay(c, he, 380); const p = phi(a, { x: q.nha.x, z: q.nha.z, y: CAO(q) + .75, yaw: w }, 290, { cao: .75, ease: 'out' }); await wait(200); a.dong({ goc: bep(.94), than: { r: [4, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(60) }, 90); await p; await phi(a, { x: q.nha.x, z: q.nha.z, y: yq }, 95, { ease: 'in' });
      a.nhun(.7, 45); const tr = cham(c, q, { luc: 1.15, vet: 0 }); q.dong({ goc: { s: [1.32, .56, 1.32] } }, 60); await nghi(c, 110); a.nhun(1.1, 90); await dung(c, tr, 40); await veCho(c, { cao: .5, ms: 330, lan: c.h & 8 ? -1 : 0 }); await tr;
    },
    async quat(c) { // chạy vòng ra cạnh sườn, vung ngang một cái
      const { a, q, he } = c, b = choDanh(c, q), v = c.h & 8 ? 1 : -1, w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 130); a.dong({ goc: bep(.88), than: { r: [6, 0, 6 * v] }, ...tay(10) }, 130); await wait(120);
      vetChay(c, he, 280, .7); a.dong({ goc: bep(1), than: { r: [10, 42 * v, 0] }, dau: { r: [0, -20 * v, 0] }, tayT: { r: [0, 30 * v, 46] }, tayP: { r: [0, 30 * v, -46] } }, 230); await phi(a, b, 290, { cong: uon(c, b, .32 * v, [q]), ease: 'io' }); tw(110, k => { a.ng[1] = -26 * v * k; }, 'in'); a.dong({ goc: bep(.94), than: { r: [14, -52 * v, 0] }, dau: { r: [0, 14 * v, 0] }, tayT: { r: [0, -60 * v, 16] }, tayP: { r: [0, -60 * v, -16] } }, 105, 'in'); await wait(70);
      const tr = cham(c, q, { huong: [-v * .9, -.25, 0] }); await dung(c, tr, 170); tw(150, k => { a.ng[1] = -26 * v * (1 - k); }); await veCho(c, { cao: .45 }); a.ng[1] = 0; await tr;
    },
    async luot(c) { // lướt vụt qua bên hông địch rồi nhảy ngược về
      const { a, q, he } = c, w = a.huongToi(q), u = w * RAD, r = (BEO(a) + BEO(q)) * .62, dich = v => ({ x: q.nha.x + cos(u) * r * v + sin(u) * 1.05, z: q.nha.z - sin(u) * r * v + cos(u) * 1.05, yaw: w }), v0 = c.h & 8 ? 1 : -1, v = uonX(c, dich(-v0), 0, [q])[1] < uonX(c, dich(v0), 0, [q])[1] - .1 ? -v0 : v0, b = dich(v); a.di({ x: a.nha.x - sin(u) * .25, z: a.nha.z - cos(u) * .25, yaw: gan(a.yaw, w) }, 160, { ease: 'out' }); a.dong({ goc: bep(.78), than: { r: [14, 0, 0] }, ...tay(-10, 0, 30) }, 160); await wait(185);
      vetChay(c, he, 260, 1.1); a.dong({ goc: { s: [.88, .88, 1.3] }, than: { r: [26, 0, -14 * v] }, ...tay(40, -40) }, 80); const p = phi(a, b, 250, { ease: 'lin', cong: uon(c, b, 0, [q]) }); await wait(185); const tr = cham(c, q, { huong: [a.s, .35 * v, 0], luc: 1.05 }); await p; a.dong({ goc: bep(.84), than: { r: [-16, 0, 8 * v] }, ...tay(30) }, 80); c.H.bui(a.noi('chan'), 5); await dung(c, tr, 110); await veCho(c, { cao: 1.5 * TO(q), ms: 360, lan: c.h & 16 ? -1 : 0 }); await tr;
    },
    async mo(c) { // sáp tới, gật hai cái thật nhanh: mổ, gõ, cắn
      const { a, q, he } = c, b = choDanh(c, q), w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 120); a.dong({ goc: bep(.86), than: { r: [-8, 0, 0] } }, 120); await wait(115); vetChay(c, he, 240, .7); await phi(a, b, 260, { cao: .4, cong: uon(c, b, c.h & 8 ? .14 : -.14, [q]) });
      const gat = (k, ms) => a.dong({ goc: { s: [.96, .98, 1.08] }, than: { r: [30 * k, 0, 0] }, dau: { r: [24 * k, 0, 0] }, ...tay(26, 0, 30) }, ms, 'in'), nga = (k, ms) => a.dong({ goc: bep(1.06), than: { r: [-16 * k, 0, 0] }, dau: { r: [-22 * k, 0, 0] }, ...tay(14) }, ms); await nga(.8, 80); await gat(.8, 55); c.H.no(q.noi('tam').lerp(c.S.cam.c.position, .08), HE[he].va, { n: 6, luc: 1.6, len: 2, to: .55 }); q.dong({ goc: bep(.94) }, 40).then(() => q.song && q.dong({ goc: {} }, 90)); await nga(1.1, 85); await gat(1.15, 55); const tr = cham(c, q, { huong: [a.s * .3, -1, 0] }); await dung(c, tr, 110); await veCho(c); await tr;
    },
    async quanh(c) { // chạy một vòng quanh địch rồi siết vào
      const { a, q, he } = c, v = c.h & 8 ? 1 : -1, w = a.huongToi(q), R = (BEO(a) + BEO(q)) * .78 + .3, t0 = atan2(a.nha.x - q.nha.x, a.nha.z - q.nha.z); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 120); a.dong({ goc: bep(.84), than: { r: [12, 0, 0] } }, 120); await wait(125); a.dong({ goc: bep(1), than: { r: [16, 0, 16 * v] }, ...tay(34) }, 120);
      const A = { x: q.nha.x + sin(t0) * R, z: q.nha.z + cos(t0) * R, yaw: w }; vetChay(c, he, 560, 1.1); await phi(a, A, 210, { ease: 'in' }); const n = ++a.n, p = a.g.position, y0 = a.yaw, b = t0; await tw(350, k => { if (a.n !== n) return; const g = b + PI2 * v * k, r = R * (1 - .16 * k * k); p.set(q.nha.x + sin(g) * r, .1 * abs(sin(k * 12)), q.nha.z + cos(g) * r); a.yaw = y0 + 360 * v * k + 60 * v * sin(k * 3.14); }, 'lin'); p.y = 0; a.yaw = y0; a.dong({ goc: { s: [1.1, 1.02, .84] }, than: { r: [26, 0, 0] } }, 60); q.dong({ goc: bep(1.14) }, 50); const tr = cham(c, q, { luc: 1.05, huong: [v, .2, 0] }); await dung(c, tr, 120); await veCho(c, { cao: .6 }); await tr;
    },
    async do(c) { // tới đứng sững trước mặt rồi đổ ập cả người xuống
      const { a, q, he } = c, b = choDanh(c, q, { cach: clamp(CAO(a) * .62 + BEO(q) * .3, 1, 2.8) }), w = a.huongToi(q); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 120); a.dong({ goc: bep(.8) }, 120); await wait(125); vetChay(c, he, 280, .8); a.dong({ goc: bep(1.1), ...tay(30) }, 120); await phi(a, b, 290, { cao: .7, cong: uon(c, b, 0, [q]), ease: 'lin' }); a.dong({ goc: bep(.92), than: { r: [-4, 0, 0] } }, 60); await tw(130, k => { a.ng[0] = -14 * k; }); a.dong({ goc: bep(1.08), than: {}, ...tay(80) }, 90); await tw(170, k => { a.ng[0] = -14 + 88 * k * k; }, 'lin');
      const tr = cham(c, q, { luc: 1.2, vet: 0 }); c.H.bui(a.noi([0, a.diem.cao * .7, 0]), 6); q.dong({ goc: { s: [1.28, .62, 1.28] } }, 60); a.dong({ goc: { s: [1.08, .94, .9] } }, 50); await tw(90, k => { a.ng[0] = 74 - 9 * sin(k * 3.14); }, 'lin'); await dung(c, tr, 40); const n = a.song; tw(200, k => { if (a.song) a.ng[0] = 74 * (1 - k); }, 'out'); if (n) await wait(90); await veCho(c, { cao: .6 }); if (a.song) a.ng[0] = 0; await tr;
    },
  };

  // nhiều nhát vào cùng một con: trái, phải, húc, nhát cuối nhảy bổ
  const lienTay = async (c, n) => {
    const { a, q, he, lon } = c, b = choDanh(c, q, lon ? { goc: c.gocDich } : {}); vetChay(c, he, 250); await phi(a, b, lon ? 240 : 270, { cao: .5, cong: uon(c, b, 0, [q]), ease: 'in' }); const tr = [];
    for (let i = 0; i < n; i++) { const v = i % 2 ? -1 : 1, cuoi = i === n - 1 && n > 1; if (cuoi) { a.dong({ goc: bep(1.16), than: { r: [-18, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(84, 0, -20) }, 100); await a.di({ x: b.x, z: b.z, y: lon ? 1.1 : .6 }, lon ? 190 : 120, { ease: 'out' }); a.dong({ goc: bep(.98), than: { r: [36, 0, 0] }, ...tay(-20, 60, -30) }, 80, 'in'); await a.di({ x: b.x, z: b.z }, 80, { ease: 'in' }); a.nhun(.72, 40); tr.push(cham(c, q, { luc: lon ? 1.7 : 1.2, huong: [a.s * .3, -1, 0], i })); }
      else { a.dong({ goc: bep(1.03), than: { r: [2, 46 * v, 6 * v] }, tayT: { r: [0, 30 * v, 50] }, tayP: { r: [0, 30 * v, -50] } }, i ? 70 : 90); await wait(i ? 72 : 92); a.dong({ goc: { s: [1.02, .96, 1.06] }, than: { r: [16, -44 * v, -4 * v] }, tayT: { r: [0, -56 * v, 14] }, tayP: { r: [0, -56 * v, -14] } }, 65, 'in'); await wait(48); tr.push(cham(c, q, { luc: .85, huong: [-v, i % 3 === 2 ? .8 : -.3, 0], i, dat: i % 2 === 0 ? 1 : 0 })); await wait(lon ? 70 : 60); } }
    const x = Promise.all(tr); await dung(c, x, lon ? 240 : 130); return [x];
  };
  // nảy từ con này sang con kia, mỗi lần chạm là một nhát
  const nayQua = async (c, L) => {
    const { a, he } = c, tr = []; let T = L.length > 4 ? 178 : 205; for (const [i, q] of L.entries()) { const cu = i && L[i - 1] === q, b = choDanh(c, q, { goc: c.gocDich, tu: i ? a.g.position : null }), v = i % 2 ? 1 : -1; if (cu) { a.dong({ goc: bep(1.12), than: { r: [-16, 0, 0] }, ...tay(70) }, 70); const p = phi(a, { x: a.g.position.x, z: a.g.position.z, yaw: a.yaw }, T, { cao: .85, ease: 'lin' }); await wait(T - 70); a.dong({ goc: bep(.9), than: { r: [30, 0, 0] }, ...tay(-10, 50) }, 70, 'in'); await p; } else { a.dong({ goc: { s: [.92, .94, 1.16] }, than: { r: [22, 0, 12 * v] }, ...tay(50, 20 * v) }, 70); await phi(a, b, i ? T : 250, { cao: i ? .45 : .3, cong: uon(c, b, .2 * v, [q]), xoay: c.h & 16 ? v : 0, ease: i ? 'io' : 'in' }); } a.dong({ goc: { s: [1.14, .9, .92] }, than: { r: [28, 0, 0] } }, 40); tr.push(cham(c, q, { luc: i === L.length - 1 ? 1.45 : .95, huong: [v, i % 2 ? -.5 : .5, 0], i, dat: 1 })); await wait(42); } const x = Promise.all(tr); await dung(c, x, c.lon ? 320 : 130); return [x];
  };

  // ===== ĐÁNH GẦN, cả đám =====
  const truocDam = (c, ds, cach = 1.25) => { const p = tam(ds), n = c.a.nha, l = hypot(n.x - p.x, n.z - p.z) || 1; return { x: p.x + (n.x - p.x) / l * cach, z: p.z + (n.z - p.z) / l * cach, yaw: atan2(p.x - n.x, p.z - n.z) / RAD }; };
  const lanLuot = (c, ds, luc, cach = 60, o = {}) => Promise.all(ds.map((q, i) => wait(i * cach).then(() => { if (c.S.lanDien !== c.lan) return; no(c, c.he, q, luc); const tr = c.trung(i); dau(c, [q]); return tr; })));
  const DAM = {
    async dam(c) { // nhảy vào giữa đám, giậm một cái, vòng sóng đẩy ra
      const { a, ds, H, S, cam, he, lon } = c, K = lon ? 1.45 : 1, b = truocDam(c, ds, 1.2 + BEO(a) * .5); if (!lon) { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, b.yaw) }, 140); a.dong({ goc: bep(.72), ...tay(-10, 0, 20) }, 160); await wait(175); } a.dong({ goc: bep(1.2), than: { r: [-10, 0, 0] }, ...tay(86) }, 120); H.bui(a.noi('chan'), 5); vetChay(c, he, 380, K); const p = phi(a, b, lon ? 420 : 390, { cao: 1.7 * TO(a), xoay: c.h & 8 ? 1 : 0, ease: 'lin' }); await wait(lon ? 300 : 270); a.dong({ goc: bep(1.02), than: { r: [22, 0, 0] }, ...tay(-16, 0, -20) }, 110, 'in'); await p;
      a.nhun(.64, 45); const g = a.noi('chan'); H.bui(g, 9); S.canh.gach && S.canh.gach(g.x, g.z, K); cam.rung(.1 * K); H.vong(g, HE[he].c, 2.6 * K, { ms: 430, day: .2 * K, sang: HE[he].sang }); wait(60).then(() => H.vong(g, HE[he].s, 1.8 * K, { ms: 400, day: .13 * K, sang: HE[he].sang })); await wait(80); const tr = lanLuot(c, ds, lon ? 1.5 : 1, 55); if (lon) canhGiua(c, he); await wait(90); a.nhun(1.08, 110); await dung(c, tr, lon ? 430 : 150); return [tr];
    },
    async luot(c) { // quét dọc trước mặt cả đám, tới con nào trúng con đó
      const { a, ds, he, lon, H } = c, K = lon ? 1.4 : 1, u = truocDam(c, ds).yaw * RAD, w = u / RAD, tr = [], f = [-sin(u), -cos(u)], P = ds.map(q => { const r = (BEO(a) + BEO(q)) * .78 + .22; return { x: q.nha.x + f[0] * r, z: q.nha.z + f[1] * r }; }), v = c.h & 8 ? 1 : -1; if (!lon) { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 140); a.dong({ goc: bep(.8), than: { r: [10, -20 * v, 0] }, ...tay(-10) }, 150); await wait(155); } const e = P[P.length - 1], e0 = P[P.length - 2] || a.nha, l = hypot(e.x - e0.x, e.z - e0.z) || 1; P.push({ x: e.x + (e.x - e0.x) / l * .5, z: e.z + (e.z - e0.z) / l * .5 }); const T = lon ? 720 : 610; vetChay(c, he, T, K); if (lon) hao(c, he, T, { to: 1.3 }); a.dong({ goc: { s: [1.04, .96, 1.04] }, than: { r: [16, 10 * v, 10 * v] }, ...tay(66) }, 120); a.yaw = gan(w, a.yaw);
      await theo(a, P, T, { xoay: (lon ? 4 : 3) * v, cao: .12, toi: i => { if (i >= ds.length || c.S.lanDien !== c.lan) return; const q = ds[i]; tr.push(cham(c, q, { i, luc: lon ? 1.5 : 1, huong: [v, .2, 0] })); } }); a.dong({ goc: bep(.84), than: { r: [-12, 0, 0] }, ...tay(30) }, 80); H.bui(a.noi('chan'), 5); const x = Promise.all(tr); await dung(c, x, lon ? 330 : 110); return [x];
    },
    async giam(c) { // giậm chân tại chỗ, sức chạy dưới đất tới từng con
      const { a, ds, H, S, cam, he, lon } = c, K = lon ? 1.5 : 1, w = truocDam(c, ds).yaw, u = w * RAD; if (!lon) { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 140); a.dong({ goc: bep(.8), ...tay(20) }, 140); await wait(145); } a.dong({ goc: bep(1.18), than: { r: [-16, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(84, 0, -20) }, 130); const x = a.nha.x + sin(u) * .35, z = a.nha.z + cos(u) * .35, p = phi(a, { x, z, yaw: w }, lon ? 330 : 270, { cao: lon ? 1.1 : .75, ease: 'lin' }); await wait(lon ? 230 : 170); a.dong({ goc: bep(1), than: { r: [30, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(-20, 50, -30) }, 95, 'in'); await p; a.nhun(.66, 45); const g = a.noi('chan'); H.bui(g, 8); S.canh.gach && S.canh.gach(g.x, g.z, K); cam.rung(.09 * K); H.vong(g, HE[he].c, 1.5 * K, { ms: 340, day: .16 * K, sang: HE[he].sang }); wait(120).then(() => a.song && a.nhun(.96, 160)); const [tr] = await quet(c, he, [g.x + sin(u) * .7, .1, g.z + cos(u) * .7], ds, lon); await dung(c, tr, lon ? 300 : 120); return [tr];
    },
  };
  // đợt quét của từng hệ từ một điểm tới cả đám. Trả về lời hứa của trung
  const quet = async (c, he, tu, ds, lon) => {
    const { H, cam } = c, K = lon ? 1.4 : 1, dich = q => { const p = q.noi('chan'); return [p.x, 0, p.z]; };
    if (he === 'lua') { await H.songLua(tu, ds.map(dich), { ms: lon ? 520 : 430 }); } else if (he === 'nuoc') await songNuoc(c, tu, ds, { ms: lon ? 520 : 440, to: lon ? 1.45 : 1 });
    else if (he === 'gio') { const P = [tu, ...ds.map(dich)], n = P.length - 1, T = lon ? 760 : 480, tr = [], lan = c.S.lanDien; ds.forEach((q, i) => tr.push(wait(T * (i + 1) / n - 20).then(() => { if (c.S.lanDien !== lan) return; H.no(q.noi('tam'), 'gio', { n: 12, luc: 3 }); cam.rung(.05 * K); const x = c.trung(i); dau(c, [q]); return x; }))); await loc(c, k => { const s = min(n - 1e-6, k * n), i = s | 0, f = hiMem(s - i); return [hiL(P[i][0], P[i + 1][0], f), 0, hiL(P[i][2], P[i + 1][2], f)]; }, T, { to: lon ? 1.4 : 1.05, cao: lon ? 1.5 : 1.8, tan: 240 }); return [Promise.all(tr)]; }
    else { const T = lon ? 330 : 280; await Promise.all(ds.map(q => { const p = dich(q); return chayDat(c, he, tu, p, { ms: T, to: K }); })); if (he === 'dien' && ds.length > 1) for (let i = 0; i < ds.length - 1; i++) c.viec.push(tiaDien(c, ds[i].noi('tam'), ds[i + 1].noi('tam'), { ms: 260, day: .13 * K })); }
    cam.rung(.08 * K); if (lon) canhGiua(c, he); return [lanLuot(c, ds, lon ? 1.5 : 1, he === 'nuoc' || he === 'lua' ? 25 : 45)];
  };
  // chiêu cuối cả đám: thêm một cảnh lớn ở giữa đám
  const canhGiua = (c, he) => { const { ds, H } = c, p = tam(ds), at = [p.x, 0, p.z]; if (he === 'nuoc') cotNuoc(c, at, 1.2); else if (he === 'lua') c.viec.push(H.cotLua(at, { to: .8 })); else if (he === 'gio') loc(c, () => at, 620, { to: 1.6, cao: 1.5 }); else if (he === 'dien') c.viec.push(H.set(at, {})); else c.viec.push(moc(c, he, at, { n: 14, r: 1.25, s: 1.35, ms: 640, nga: .7 })); };

  // ===== ĐÁNH XA =====
  const BAY = ['cung', 'thang', 'xoan', 'nay', 'lieng'], kieuBay = (c, he) => he === 'dien' ? 'zic' : he === 'dat' ? c.h & 32 ? 'cung' : 'nay' : BAY[(c.h >> 5) % 5];
  const trenDau = a => () => a.noi([0, a.diem.cao + .3, .1]), dich = q => q.noi('tam');
  const thoi = (a, q, k) => { const l = hypot(q.nha.x - a.nha.x, q.nha.z - a.nha.z); return { thang: 150 + l * 16, cung: 210 + l * 22, xoan: 240 + l * 20, nay: 260 + l * 24, lieng: 230 + l * 22, zic: 130 + l * 14 }[k]; };
  const quayMat = (c, q, ms = 170) => { const { a } = c, w = gan(a.yaw, a.huongToi(q)); a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, ms); return w * RAD; };
  const thuXa = async (c, tr, giu = 70) => { const { a, cam } = c; await wait(giu); if (!c.lon) cam.ve(400); if (!a.song) { a.ng[0] = a.ng[1] = 0; a.ve(120); await a.veNha(180, 0); return tr; } a.yaw = gan(a.nha.yaw, a.yaw); a.dong({ goc: bep(.95), than: { r: [-4, 0, 0] }, dau: {}, ...tay(8) }, 90).then(() => a.song && a.ve(180, 'back')); await a.veNha(250, .1); if (!a.song) return tr; await wait(30); return tr; };
  const XA = {
    async nem(c) { // giơ quá đầu rồi ném
      const { a, q, he } = c, u = quayMat(c, q), k = kieuBay(c, he), T = thoi(a, q, k), giu = 270; a.dong({ goc: bep(.88) }, 100).then(() => a.dong({ goc: bep(1.08), than: { r: [-22, 0, 0] }, dau: { r: [-6, 0, 0] }, ...tay(84, 0, -20) }, 140)); const p = nem(c, he, trenDau(a), dich(q), { giu, ms: T, kieu: k, to: .74 * Math.sqrt(TO(a)), ben: c.h & 8 ? 1 : -1, cao: .9 }); await wait(giu - 40); a.dong({ goc: bep(.95), than: { r: [28, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(6, 66, -40) }, 90, 'in'); a.di({ x: a.nha.x + sin(u) * .35, z: a.nha.z + cos(u) * .35, yaw: a.yaw }, 130, { cao: .1 }); await p; return thuXa(c, cham(c, q, { vet: 0 }));
    },
    async phun(c) { // hít căng bụng, phùng má phun
      const { a, q, he, H } = c, u = quayMat(c, q); a.dong({ goc: { s: [1.12, 1.1, 1.12] }, than: { r: [-18, 0, 0] }, dau: { r: [-12, 0, 0] }, ...tay(26, -20) }, 230, 'io'); const p = a.noi('mieng'); for (let i = 0; i < H._sl(6); i++) { const g = hiR(0, 6.28); H._h('khoi', p.x + sin(u) * .9 + cos(g) * .5, p.y + sin(g) * .4, p.z + cos(u) * .9, -sin(u) * 2.6 - cos(g) * 1.4, -sin(g) * 1.2, -cos(u) * 2.6, .2, HE[he].s, { g: 0, l: .28, nay: 0, tre: i * .02 }); } await wait(250);
      a.dong({ goc: { s: [.94, .94, 1.12] }, than: { r: [18, 0, 0] }, dau: { r: [6, 0, 0] }, ...tay(10, 20, 20) }, 70, 'out'); await wait(45); const ph = phun(c, he, a.noi('mieng'), dich(q), { ms: 270, to: Math.sqrt(TO(a)) }); a.di({ x: a.nha.x - sin(u) * .16, z: a.nha.z - cos(u) * .16, yaw: a.yaw }, 200, { ease: 'out' }); await ph; const tr = cham(c, q, { vet: 0 }); await wait(130); return thuXa(c, tr, 40);
    },
    async xoaynem(c) { // quay một vòng lấy đà rồi quăng
      const { a, q, he } = c, v = c.h & 8 ? 1 : -1, k = kieuBay(c, he), T = thoi(a, q, k); quayMat(c, q); a.dong({ goc: bep(.86), than: { r: [4, -24 * v, 0] }, ...tay(20, -30) }, 120); const p = nem(c, he, () => a.noi([.5 * v + a.diem.beo * .7 * v, a.diem.tam[1] + .25, .1]), dich(q), { giu: 380, ms: T, kieu: k, to: .7 * Math.sqrt(TO(a)), ben: v, cao: .7 }); await wait(110); a.dong({ goc: bep(1.06), than: { r: [2, 14 * v, 0] }, ...tay(74) }, 120); const r = tw(270, x => { if (c.S.lanDien === c.lan) a.ng[1] = -360 * v * x; }, 'io').then(() => { if (c.S.lanDien === c.lan) a.ng[1] = 0; }); await wait(255); a.dong({ goc: bep(.92), than: { r: [18, -30 * v, 0] }, ...tay(30, 40) }, 90, 'in'); await r; await p; return thuXa(c, cham(c, q, { vet: 0 }));
    },
    async nhaynem(c) { // nhảy lên, tới đỉnh thì quật xuống
      const { a, q, he } = c, k = he === 'dien' ? 'zic' : 'thang', T = thoi(a, q, k), u = quayMat(c, q, 130); a.dong({ goc: bep(.74), ...tay(-10) }, 130); await wait(140); a.dong({ goc: bep(1.16), than: { r: [-18, 0, 0] }, ...tay(86, 0, -20) }, 120); c.H.bui(a.noi('chan'), 4); const p = nem(c, he, trenDau(a), dich(q), { giu: 190, ms: T, kieu: k, to: .74 * Math.sqrt(TO(a)) }), n = phi(a, { x: a.nha.x + sin(u) * .3, z: a.nha.z + cos(u) * .3, yaw: a.yaw }, 390, { cao: 1.05, ease: 'lin' }); await wait(160); a.dong({ goc: bep(.98), than: { r: [32, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(0, 60, -40) }, 90, 'in'); await Promise.all([p, wait(230)]); const tr = cham(c, q, { vet: 0 }); await n; a.nhun(.84, 50); return thuXa(c, tr, 60);
    },
    async lientiep(c) { // búng ba viên nhỏ nối nhau, viên cuối mới đau
      const { a, q, he } = c; quayMat(c, q); a.dong({ goc: bep(.86), than: { r: [-10, 0, 0] }, ...tay(40, -20) }, 170); await wait(170); const T = thoi(a, q, 'cung') * .86; let cuoi; for (let i = 0; i < 3; i++) { const v = i % 2 ? 1 : -1; a.dong({ goc: bep(1.05), than: { r: [14, 22 * v, 0] }, dau: { r: [6, 0, 0] }, tayT: { r: [0, v > 0 ? -60 : 20, 30] }, tayP: { r: [0, v > 0 ? -20 : 60, -30] } }, 75, 'out'); const b = dich(q).add(v3(0, (i - 1) * .22, 0)); cuoi = nem(c, he, () => a.noi([.32 * v, a.diem.tam[1] + .3, a.diem.beo * .8]), b, { ms: T, kieu: he === 'dien' ? 'zic' : i === 2 ? 'cung' : 'lieng', ben: v, to: i === 2 ? .58 : .42, cao: .55 }); if (i < 2) { cuoi.then(() => { if (c.S.lanDien !== c.lan) return; c.H.no(b, HE[he].va, { n: 6, luc: 1.6, len: 2, to: .55 }); q.dong({ than: { r: [-7, 0, 0] } }, 45).then(() => q.song && q.dong({ than: {} }, 100)); }); await wait(100); } } await cuoi; return thuXa(c, cham(c, q, { vet: 0 }));
    },
    async goi(c) { // giơ tay gọi: thứ của hệ rơi từ trên xuống đầu địch
      const { a, q, he, H } = c; quayMat(c, q); a.dong({ goc: bep(.84), than: { r: [10, 0, 0] }, ...tay(-10, 20) }, 140); gom(c, he, 330, { n: 7, to: .8, r: 1 }); await wait(150); a.dong({ goc: bep(1.16), than: { r: [-16, 0, 0] }, dau: { r: [-14, 0, 0] }, ...tay(88) }, 150, 'back'); H.vong(q.noi('chan'), HE[he].c, BEO(q) + .55, { ms: 420, day: .09 }); let p; if (he === 'dien') p = wait(60).then(() => H.set(q.noi('chan'), {})); else { const B = dich(q), A = [B.x - a.s * .7, B.y + 3.6, B.z]; p = wait(90).then(() => nem(c, he, () => v3(...A), B, { ms: 290, kieu: 'roi', to: .95 })); } await p; a.dong({ goc: bep(.9), than: { r: [14, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(0, 40) }, 70, 'in'); return thuXa(c, cham(c, q, { vet: 0, luc: 1.05 }), 130);
    },
    async dat(c) { // đập xuống đất, sức chạy ngầm tới trồi lên dưới chân địch
      const { a, q, he, H, S, cam } = c, u = quayMat(c, q, 130); a.dong({ goc: bep(1.14), than: { r: [-14, 0, 0] }, ...tay(80, 0, -20) }, 170); await a.di({ x: a.nha.x, z: a.nha.z, y: .3, yaw: a.yaw }, 190, { ease: 'out' }); a.dong({ than: { r: [30, 0, 0] }, dau: { r: [6, 0, 0] }, ...tay(-10, 56, -30) }, 80, 'in'); await a.di({ x: a.nha.x, z: a.nha.z, yaw: a.yaw }, 80, { ease: 'in' }); a.nhun(.7, 45); const g = a.noi('chan'); H.bui(g, 6); S.canh.gach && S.canh.gach(g.x, g.z, .7); cam.rung(.05); const l = hypot(q.nha.x - g.x, q.nha.z - g.z); await chayDat(c, he, [g.x + sin(u) * .6, .1, g.z + cos(u) * .6], q.noi('chan'), { ms: 130 + l * 28 }); return thuXa(c, cham(c, q, { vet: 0, luc: 1.1 }));
    },
  };
  // cả đám, từ xa
  const XADAM = {
    async song(c) { const { a, ds, he } = c, w = truocDam(c, ds).yaw, u = w * RAD; if (!c.lon) { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 170); a.dong({ goc: bep(1.1), than: { r: [-20, -16, 0] }, dau: { r: [-8, 0, 0] }, ...tay(60, -30) }, 220, 'io'); await wait(240); } a.dong({ goc: bep(.92), than: { r: [26, 14, 0] }, dau: { r: [6, 0, 0] }, ...tay(24, 66) }, 100, 'in'); await wait(60); const g = a.noi('chan'), [tr] = await quet(c, he, [g.x + sin(u) * .7, .1, g.z + cos(u) * .7], ds, c.lon); return thuXaDam(c, tr); },
    async mua(c) { // giơ tay gọi mưa của hệ xuống từng con
      const { a, ds, he, H, S, cam, lon } = c; if (!lon) { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, truocDam(c, ds).yaw) }, 170); a.dong({ goc: bep(.84), than: { r: [10, 0, 0] }, ...tay(-10, 20) }, 150); gom(c, he, 320, { n: 8 }); await wait(180); } a.dong({ goc: bep(1.18), than: { r: [-16, 0, 0] }, dau: { r: [-14, 0, 0] }, ...tay(88) }, 150, 'back'); const n = lon ? 2 : 1, tr = [], lan = S.lanDien; for (const q of ds) H.vong(q.noi('chan'), HE[he].c, BEO(q) + .6, { ms: 420, day: .1 });
      await Promise.all(ds.flatMap((q, i) => [...Array(n)].map((_, j) => wait(80 + i * 95 + j * (lon ? 250 : 0)).then(async () => { const cuoi = j === n - 1, l = cuoi ? 0 : .7; if (he === 'dien') { await (cuoi ? H.set(q.noi('chan'), {}) : tiaDien(c, q.noi('dinh').add(v3(l, 3, 0)), q.noi('dinh').add(v3(l, -1.4, .3)), { ms: 150 })); } else { const B = cuoi ? dich(q) : q.noi('chan').add(v3(hiR(-.8, .8), .2, hiR(-.8, .8))); await nem(c, he, () => v3(B.x - a.s, B.y + 4, B.z), B, { ms: 300, kieu: 'roi', to: lon ? cuoi ? 1.35 : .7 : .85 }); } if (S.lanDien !== lan) return; if (!cuoi) { H.no(q.noi('chan'), HE[he].va, { n: 8, luc: 2, len: 2.6, to: .7 }); return; } cam.rung(lon ? .12 : .06); no(c, he, q, lon ? 1.45 : 1); tr.push(c.trung(i)); dau(c, [q]); })))); a.dong({ goc: bep(.92), than: { r: [10, 0, 0] }, dau: { r: [6, 0, 0] }, ...tay(4, 30) }, 90, 'in'); return thuXaDam(c, Promise.all(tr)); },
    async vong(c) { // xoay một vòng, vòng sóng nở từ mình ra tới cả đám
      const { a, ds, he, H, S, cam, lon } = c, v = c.h & 8 ? 1 : -1, K = lon ? 1.5 : 1; if (!lon) { a.dong({ goc: bep(.8), than: { r: [8, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(-20, 30) }, 190); gom(c, he, 330, { n: 9 }); await wait(230); } a.dong({ goc: bep(1.16), than: { r: [-10, 0, 0] }, dau: { r: [-14, 0, 0] }, ...tay(82) }, 110, 'back'); tw(330, k => { if (S.lanDien === c.lan) a.ng[1] = 360 * v * k; }, 'out').then(() => { if (S.lanDien === c.lan) a.ng[1] = 0; }); const g = a.noi('chan'), xa = max(...ds.map(q => hypot(q.nha.x - g.x, q.nha.z - g.z))) + .4; for (let i = 0; i < 3; i++) wait(i * 85).then(() => S.lanDien === c.lan && H.vong([g.x, .06 + .5 * i, g.z], [HE[he].c, HE[he].s, HE[he].d][i], xa, { ms: lon ? 760 : 560, day: (.24 - i * .05) * K, sang: HE[he].sang, n: H.nhe ? 18 : 30 })); let da = 0; const tr = []; c.viec.push(H._chay(420, (t, k) => { while (da * (H.nhe ? 30 : 15) < t) { da++; const b = hiR(0, 6.28), r = xa * (.15 + .85 * (1 - Math.pow(1 - k, 2.6))); if (cos(b) * a.s > -.3) vun(H, he, [g.x + cos(b) * r, .25, g.z + sin(b) * r], [cos(b) * 2, hiR(1, 2.4), sin(b) * 2], K); } })); await wait(lon ? 400 : 230); cam.rung(.07 * K); tr.push(lanLuot(c, ds, lon ? 1.5 : 1, 45)); if (lon) canhGiua(c, he); return thuXaDam(c, Promise.all(tr), 160); },
  };
  const thuXaDam = async (c, tr, giu = 0) => { await wait(c.lon ? 330 + giu : 120 + giu); if (!c.lon) await thuXa(c, tr, 0); return [tr]; };

  // ===== GIÚP =====
  const mung = q => { if (!q.song) return; q.dong({ goc: bep(.86), ...tay(10) }, 80).then(() => { if (!q.song) return; q.dong({ goc: bep(1.08), ...tay(50) }, 110); return q.di({ x: q.nha.x, z: q.nha.z, yaw: q.nha.yaw }, 240, { cao: .3, ease: 'lin' }); }).then(() => q.song && q.ve(180, 'back')); };
  // phúc lộc theo nội dung (giữ màu chủ đạo hệ của chiêu kèm màu điểm nhấn theo hiệu ứng hỗ trợ)
  const phuc = (c, q) => {
    const { d, H, he } = c, E = HE[he] || HE.trang, p = q.noi('chan'), r = BEO(q), f = (d.cho || []).concat(d.to === 's' ? d.tu || [] : []).map(x => x[0]);
    if (he && he !== 'trang') H.vong([p.x, .12, p.z], E.c, r + .55, { ms: 380, day: .11, sang: E.sang || 1.1 });
    if (d.sach) [0, 1, 2].forEach(i => wait(i * 80).then(() => c.S.lanDien === c.lan && H.vong([p.x, .15 + i * .5, p.z], i === 0 ? E.c : i % 2 ? '#d9f1f6' : '#8fd0ea', r + .35, { ms: 330, day: .1 })));
    if (f.includes('hang')) c.viec.push(moc(c, 'lua', p, { n: 6, r: r + .15, s: .55, ms: 520 })); if (f.includes('nhanh') || d.nhanh) loc(c, () => [q.g.position.x, 0, q.g.position.z], 360, { to: .5 + r * .75, cao: 1.1 }); if (f.includes('ne')) H.khoi(p, 5);
    if (d.no || d.noM) for (let i = 0; i < H._sl(10); i++) { const g = hiR(0, 6.28); H._h('con', p.x + cos(g) * r, hiR(.1, .6), p.z + sin(g) * r, 0, hiR(2.4, 3.8), 0, hiR(.26, .4), [E.c, '#ffc531', '#fff3b8'][i % 3], { g: 1, d: [.3, 1.1, .3], l: hiR(.4, .6), tre: i * .02, sang: 1.35, xoay: 0 }); }
    if (d.hoi || d.hoiT && !d.suc) for (let i = 0; i < H._sl(8); i++) { const g = hiR(0, 6.28); H._h('la', p.x + cos(g) * r, 1.9, p.z + sin(g) * r, cos(g) * .4, .3, sin(g) * .4, .3, i % 2 ? E.c : HI_MAU.la[i % 4], { g: 1.6, can: 1.2, l: .8, tre: i * .02 }); }
  };
  const BAN = {
    async trao(c) { // tung món quà của hệ sang cho bạn (hoặc tung lên rồi hứng vào mình)
      const { a, q, he, H, cam } = c, minh = q === a, u = minh ? 0 : quayMat(c, q, 180); cam.nhich({ ve: q, k: .36, gan: 1.2, goc: 4, cao: -2 }, 360); a.dong({ goc: bep(.84), than: { r: [10, 0, 0] }, ...tay(-6, 40) }, 180); const giu = 260; const B = q.noi('dinh').add(v3(0, minh ? .1 : -.1, 0)), p = nem(c, he, () => a.noi([0, a.diem.tam[1] + .1, a.diem.beo + .28]), B, { giu, ms: minh ? 420 : 330, kieu: 'cung', cao: minh ? 1.5 : 1.25, to: .6 }); await wait(giu - 50); a.dong({ goc: bep(1.14), than: { r: [-12, 0, 0] }, dau: { r: [-10, 0, 0] }, ...tay(70, 30) }, 120, 'back'); if (minh) { const v = c.h & 8 ? 1 : -1; wait(80).then(() => c.S.lanDien === c.lan && tw(300, k => { if (c.S.lanDien === c.lan) a.ng[1] = 360 * v * k; }, 'io')).then(() => { if (c.S.lanDien === c.lan) a.ng[1] = 0; }); } await p; H.no(B, HE[he].va, { n: 12, luc: 2.2, len: 2.4, to: .8 }); if (minh) a.nhun(.88, 70).then(() => a.song && a.nhun(1.04, 130)); else mung(q); phuc(c, q); const tr = c.trung(); await wait(130); return thuXa(c, tr, 50);
    },
    async rai(c) { // chạy sang cạnh bạn, xoay quanh rắc lên
      const { a, q, he, H, cam } = c; if (q === a) return BAN.trao(c); cam.nhich({ ve: q, k: .4, gan: 1.22, goc: 4, cao: -2 }, 360); const v = c.h & 8 ? 1 : -1, R = BEO(a) + BEO(q) + .1, t0 = atan2(a.nha.x - q.nha.x, a.nha.z - q.nha.z), A = { x: q.nha.x + sin(t0) * R, z: q.nha.z + cos(t0) * R, yaw: a.huongToi(q) }; a.dong({ goc: bep(.84), ...tay(20) }, 110); await wait(110); a.dong({ goc: bep(1.05), than: { r: [8, 0, 0] }, ...tay(50) }, 120); await phi(a, A, 240, { cao: .5, cong: uon(c, A, 0, [q]), ease: 'io' }); const y0 = a.yaw; vetChay(c, he, 420, 1.2); a.dong({ goc: bep(1.1), than: { r: [14, 0, 0] }, dau: { r: [8, 0, 0] }, ...tay(66, 40) }, 120, 'back'); let da = 0; H._chay(330, t => { while (da * (H.nhe ? 36 : 18) < t) { da++; const p = a.noi([0, a.diem.cao * .8, a.diem.beo]), e = q.noi('dinh'); vun(H, he, p, [(e.x - p.x) * 2.2 + hiR(-.6, .6), hiR(1.6, 2.8), (e.z - p.z) * 2.2 + hiR(-.6, .6)], 1.1); } }); await quaNhanh(a, [{ than: { r: [14, 22 * v, 0] } }, { than: { r: [14, -22 * v, 0] } }], 130, 'io'); mung(q); phuc(c, q); const tr = c.trung(); H.no(q.noi('dinh'), HE[he].va, { n: 10, luc: 2, len: 2, to: .75 }); await wait(130); await veCho(c, { ms: 270, cao: .95 }); return tr;
    },
  };
  const DOI = {
    async vong(c) { // nhảy lên giậm xuống, vòng của hệ lan tới từng bạn
      const { a, ds, he, H, S, cam, lon } = c, K = lon ? 1.4 : 1; if (!lon) { cam.nhich({ ve: tam(ds), k: .3, gan: 1.12, cao: -1 }, 360); a.dong({ goc: bep(.74), ...tay(-14, 30) }, 170); gom(c, he, 300, { n: 8, to: .9 }); await wait(190); } a.dong({ goc: bep(1.16), than: { r: [-8, 0, 0] }, dau: { r: [-12, 0, 0] }, ...tay(86) }, 120); await phi(a, { x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, lon ? 340 : 290, { cao: lon ? 1.2 : .7, xoay: c.h & 8 ? 1 : 0, ease: 'lin' }); a.dong({ goc: bep(.72), than: { r: [6, 0, 0] }, dau: {}, ...tay(40) }, 50); const g = a.noi('chan'); H.bui(g, 6); S.canh.gach && S.canh.gach(g.x, g.z, .8 * K); H.vong(g, HE[he].c, 4.4, { ms: 620, day: .2 * K, sang: HE[he].sang, n: H.nhe ? 18 : 30 }); wait(90).then(() => H.vong(g, HE[he].s, 3.6, { ms: 600, day: .14 * K, sang: HE[he].sang, n: H.nhe ? 16 : 26 })); wait(60).then(() => a.song && a.nhun(1.06, 160));
      const lan = S.lanDien; await Promise.all(ds.map(q => wait(60 + hypot(q.nha.x - g.x, q.nha.z - g.z) * 42).then(() => { if (S.lanDien !== lan) return; c.viec.push(moc(c, he, q.noi('chan'), { n: 7, r: BEO(q) + .2, s: .6 * K, ms: 460 })); if (he === 'gio') loc(c, () => [q.nha.x, 0, q.nha.z], 340, { to: .55 + BEO(q) * .6, cao: 1.2 }); if (q !== a) mung(q); phuc(c, q); }))); const tr = c.trung(); await wait(lon ? 200 : 110); return ketDoi(c, tr);
    },
    async mua(c) { // tung một cục lên trời, vỡ ra rơi xuống cả đội
      const { a, ds, he, H, S, cam, lon } = c, K = lon ? 1.5 : 1, p0 = tam(ds), G = v3(p0.x, lon ? 3.5 : 3.1, p0.z); if (!lon) { cam.nhich({ ve: p0, k: .3, gan: 1.08, cao: -1 }, 360); a.dong({ goc: bep(.8), than: { r: [10, 0, 0] }, ...tay(-6, 40) }, 180); } const giu = lon ? 60 : 250, p = nem(c, he, trenDau(a), G, { giu, ms: 300, kieu: 'cung', cao: .5, to: .75 * K }); await wait(max(0, giu - 60)); a.dong({ goc: bep(1.2), than: { r: [-14, 0, 0] }, dau: { r: [-16, 0, 0] }, ...tay(88) }, 120, 'back'); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 260, { cao: .35, ease: 'lin' }); await p; H.no(G, HE[he].va, { n: 20, luc: 3.4 * K, len: 1.6, to: 1.1 * K }); a.dong({ goc: bep(.95), than: { r: [-6, 0, 0] }, dau: { r: [-10, 0, 0] }, ...tay(60) }, 150);
      let da = 0; H._chay(lon ? 420 : 300, t => { while (da * (H.nhe ? 26 : 12) < t) { da++; const q = ds[da % ds.length], g = hiR(0, 6.28), r = BEO(q) * hiR(.2, 1.2), x = q.nha.x + cos(g) * r, z = q.nha.z + sin(g) * r; H._h(he === 'co' ? 'la' : he === 'nuoc' ? 'giot' : he === 'gio' ? 'khoi' : he === 'dat' ? 'hat' : 'vien', hiL(G.x, x, .5), G.y, hiL(G.z, z, .5), (x - G.x) * .9, hiR(-1, 1), (z - G.z) * .9, (he === 'vien' ? .16 : .3) * hiR(.8, 1.2), he === 'dat' ? '#f3d56a' : mauHe(he, da), { g: 9, l: .8, keo: he === 'nuoc' ? 1 : 0, sang: HE[he].sang || 1.05, nay: 1 }); } }); await wait(240); for (const q of ds) { if (q !== a) mung(q); phuc(c, q); H.vong(q.noi('chan'), HE[he].c, BEO(q) + .5, { ms: 400, day: .1 * K }); } const tr = c.trung(); await wait(lon ? 200 : 100); return ketDoi(c, tr);
    },
    async tang(c) { // xoay người tung ba món quà, mỗi bạn một món
      const { a, ds, he, H, S, cam, lon } = c, K = lon ? 1.35 : 1, v = c.h & 8 ? 1 : -1; if (!lon) { cam.nhich({ ve: tam(ds), k: .3, gan: 1.1, cao: -1 }, 360); a.dong({ goc: bep(.82), than: { r: [6, -20 * v, 0] }, ...tay(0, 40) }, 180); await wait(180); } a.dong({ goc: bep(1.12), than: { r: [-6, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(78) }, 130, 'back'); const r = tw(lon ? 420 : 360, k => { if (S.lanDien === c.lan) a.ng[1] = 720 * v * k; }, 'io').then(() => { if (S.lanDien === c.lan) a.ng[1] = 0; }); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, lon ? 420 : 360, { cao: lon ? .9 : .5, ease: 'lin' }); await wait(80); const lan = S.lanDien, qua = ds.map((q, i) => wait(i * 50).then(() => nem(c, he, () => a.noi([.3 * v, a.diem.cao * .8, .3]), q.noi('dinh'), { ms: q === a ? 360 : 330, kieu: 'cung', cao: q === a ? 1.3 : 1.1, to: .52 * K })).then(() => { if (S.lanDien !== lan) return; H.no(q.noi('dinh'), HE[he].va, { n: 10, luc: 2, len: 2, to: .75 * K }); H.vong(q.noi('chan'), HE[he].c, BEO(q) + .5, { ms: 380, day: .1 * K }); if (q !== a) mung(q); phuc(c, q); })); await Promise.all(qua); const tr = c.trung(); await r; a.nhun(.9, 60); await wait(lon ? 180 : 80); return ketDoi(c, tr);
    },
  };
  const ketDoi = async (c, tr) => { const { a, cam } = c; if (c.lon) { await Promise.race([tr, wait(900)]); return [tr]; } await Promise.race([tr, wait(330)]); cam.ve(400); await a.ve(230, 'back'); return [tr]; };
  const MINH = {
    async thu(c) { // thủ: xuống tấn, đất của hệ đắp lên người
      const { a, he, H, S, cam } = c; await a.di({ x: a.nha.x, z: a.nha.z, y: .32 }, 130, { ease: 'out' }); a.dong({ goc: bep(1.08), ...tay(50) }, 90); await a.di({ x: a.nha.x, z: a.nha.z }, 90, { ease: 'in' }); a.dong({ goc: { s: [1.2, .8, 1.2] }, than: { r: [8, 0, 0] }, dau: { r: [6, 0, 0] }, ...tay(-8, 30) }, 55); const g = a.noi('chan'); H.bui(g, 7); S.canh.gach && S.canh.gach(g.x, g.z, .7); cam.rung(.05); gom(c, he, 360, { n: 12, to: 1.15, r: 1.1 }); await wait(120); a.dong({ goc: { s: [1.08, .92, 1.08] }, than: { r: [2, 0, 0] }, ...tay(20, 40) }, 160); await wait(170); a.dong({ goc: { s: [1.15, .9, 1.15] } }, 60); H.no(a.noi('tam'), HE[he].va, { n: 12, luc: 2.4, len: 2, to: .7, sao: 0 }); phuc(c, a); const tr = c.trung(); await wait(70); a.dong({ goc: bep(1.06), than: { r: [-8, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(30) }, 170, 'back'); await wait(260); cam.ve(400); await Promise.all([a.ve(240), tr]);
    },
    async phong(c) { // gồng: co lại rồi phồng to, hệ bốc quanh mình
      const { a, he, H, S, cam } = c, m = HE[he].d; a.dong({ goc: bep(.76), than: { r: [14, 0, 0] }, dau: { r: [14, 0, 0] }, ...tay(-24, 40) }, 210); a.nhuom(m, .22, 260); gom(c, he, 380, { n: 12 }); await wait(160); rungMinh(a, 200); await wait(200); a.dong({ goc: { s: [1.18, 1.2, 1.18] }, than: { r: [-14, 0, 0] }, dau: { r: [-16, 0, 0] }, ...tay(74) }, 110, 'back'); const g = a.noi('chan'); H.vong(g, HE[he].c, BEO(a) + 1, { ms: 380, day: .16, sang: HE[he].sang }); c.viec.push(moc(c, he, g, { n: 9, r: BEO(a) + .2, s: .75, ms: 560 })); H.no(a.noi('tam'), HE[he].va, { n: 12, luc: 3, len: 3, to: .8, sao: 0 }); cam.rung(.05); phuc(c, a); const tr = c.trung(); a.nhuom(null, 0, 420); await wait(330); cam.ve(400); await Promise.all([a.ve(260, 'back'), tr]);
    },
    async lach(c) { // lách: nhún qua trái qua phải rồi xoay một vòng
      const { a, he, H, cam } = c, m = cam.goc0().goc * RAD, x = cos(m), z = -sin(m), v = c.h & 8 ? 1 : -1; for (const k of [.55, -.6, .4]) { H.bui(a.noi('chan'), 3); a.dong({ goc: bep(.94), than: { r: [4, 0, -16 * k * v] }, ...tay(24) }, 90); vetChay(c, he, 90, .8); await a.di({ x: a.nha.x + x * k * v, z: a.nha.z + z * k * v }, 125, { cao: .14 }); } a.dong({ goc: bep(1.1), than: { r: [-6, 0, 0] }, ...tay(60) }, 110); await phi(a, { x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 260, { cao: .5, xoay: v, ease: 'lin' }); a.nhun(.84, 60); phuc(c, a); H.vong(a.noi('chan'), HE[he].c, BEO(a) + .8, { ms: 360, day: .12 }); const tr = c.trung(); await wait(120); cam.ve(400); await Promise.all([a.ve(230, 'back'), tr]);
    },
    async nuot(c) { // hít một hơi, nuốt ực, người tròn ra
      const { a, he, H, cam } = c; a.dong({ goc: bep(1.1), than: { r: [-14, 0, 0] }, dau: { r: [-14, 0, 0] }, ...tay(56) }, 200, 'io'); gom(c, he, 420, { n: 10, to: 1, r: 1.3 }); await wait(330); a.nham(1); a.dong({ goc: bep(.78), than: { r: [10, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(-20, 40) }, 90, 'in'); await wait(120); a.dong({ goc: { s: [1.2, 1.02, 1.2] }, than: {}, dau: { r: [-4, 0, 0] }, ...tay(24) }, 130, 'back'); H.no(a.noi('tam'), HE[he].va, { n: 9, luc: 2.2, len: 2, to: .65, sao: 0 }); phuc(c, a); const tr = c.trung(); await wait(150); rungMinh(a, 160, 2.4); await wait(180); a.nham(0); cam.ve(400); await Promise.all([a.ve(240, 'back'), tr]);
    },
    async gai(c) { // xù gai
      const { a, he, H, S, cam } = c; a.dong({ goc: bep(.78), than: { r: [12, 0, 0] }, dau: { r: [12, 0, 0] }, ...tay(-14, 30) }, 190); rungMinh(a, 240, 2.2); await wait(240); H.gai(a.noi('chan'), HE[he].s, { beo: BEO(a) + .15 }); a.dong({ goc: { s: [1.14, 1.14, 1.14] }, than: { r: [-8, 0, 0] }, dau: { r: [-10, 0, 0] }, ...tay(60) }, 110, 'back'); cam.rung(.05); phuc(c, a); const tr = c.trung(); await wait(330); cam.ve(400); await Promise.all([a.ve(250, 'back'), tr]);
    },
  };

  // ===== CHIÊU CUỐI ===== mở màn: tối sân, máy cận mặt, tụ sức; rồi tung ra; rồi thu về
  const gocMat = c => { const g = c.cam.goc0().goc; return c.a.s > 0 ? clamp(g, 10, 56) : clamp(g, -108, -64); };
  // máy cận mặt: tự lách khỏi con đứng chắn, nhưng không văng quá 74 độ khỏi góc người chơi; còn vướng thì ngước cao lên mà nhìn qua đầu
  const canMat = (c, xa, y, cao, ms) => { const { a, cam } = c, G = cam.goc0().goc, g = gocMat(c), p = a.noi('tam'); let g2 = clamp(g, G - 74, G + 74), vuong = 1; for (const l of [0, 24, 46]) { const x = cam.gocTrong(p, xa, g - l * a.s, cao, [a]); if (abs(x - G) <= 74) { g2 = x; vuong = 0; break; } } c.gocDau_ = g2; const w = a.nha.yaw + clamp(gan(0, g2 - a.nha.yaw), -90, 90) * .45; a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 260); /* quay mặt về phía máy */ return cam.canh({ con: a, xa: xa * (vuong ? 1.12 : 1), goc: g2, cao: vuong ? 27 : cao, y, tranh: 0 }, ms); };
  const moMan = async (c, ms = 640) => {
    const { a, S, he, H } = c; S.toi(.74, 300); canMat(c, 5.6 * max(1, CAO(a) / 1.75), .25 * TO(a), 13, 360); a.dong({ goc: bep(.8), than: { r: [12, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(-20, 40) }, 260, 'io'); a.nhuom(HE[he].d, .2, 420); gom(c, he, ms, { n: 22, to: 1.25, r: 1.7 }); await wait(ms * .45); hao(c, he, ms * .55, { to: .95, n: 7 }); rungMinh(a, ms * .5, 1.8); await wait(ms * .5);
  };
  const mayDich = (c, ds, ms = 420, o = {}) => { const { a, cam } = c, p = tam(ds), G = cam.goc0().goc, m = (G + (c.gocDau_ || G)) / 2, g = a.s > 0 ? clamp(m, -58, -14) : clamp(m, -36, 12), nhieu = ds.length > 1; c.gocDich = g; return cam.canh({ nhin: [p.x, (nhieu ? .85 : 1) + (o.y || 0), p.z], bo: [a, ...ds], xa: (nhieu ? 8.8 : 6.9) * (o.xa || 1) * max(1, ...ds.map(q => TO(q) * .92)), goc: g, cao: nhieu ? 19 : 14 }, ms); };
  const hetMan = async (c, tr, { o = 1 } = {}) => { const { a, S, cam } = c; a.nhuom(null, 0, 300); await Promise.race([Promise.resolve(tr), wait(c.d.khien || c.d.khienT ? 1500 : 620)]); if ((c.d.khien || c.d.khienT) && a.song) await wait(400); S.toi(0, 380); cam.ve(470); await veCho(c, { ms: 330, cao: .7 }); await tr; };
  const CUOI = {
    async troi(c) { // nhảy vọt khỏi khung rồi từ trên trời giáng xuống
      const { a, q, he, H, S, cam } = c, T = 720, D = 400; canhLon(c, he, q, T + D + 170, 1); await moMan(c, T); a.dong({ goc: bep(1.3), than: { r: [-10, 0, 0] }, dau: { r: [-12, 0, 0] }, ...tay(88) }, 110); H.bui(a.noi('chan'), 9); cam.rung(.06); vetChay(c, he, 420, 1.3); a.di({ x: a.nha.x, z: a.nha.z, y: 5.2 }, 230, { ease: 'out' }); await wait(130); mayDich(c, [q], 330, { y: .25 }); const b = choDanh(c, q, { goc: c.gocDich, cach: BEO(a) * .5 + BEO(q) * .5 + .15 }); H.vong(q.noi('chan'), HE[he].d, BEO(q) + .9, { ms: 380, day: .13 }); await wait(140); const w = b.yaw; a.n++; a.g.position.set(b.x - a.s * .5, 5.6, b.z); a.yaw = w; a.dong({ goc: bep(1.18), than: { r: [30, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(40, 0, 20) }, 80); hao(c, he, 330, { to: 1.2 }); await phi(a, b, 290, { ease: 'in' });
      a.nhun(.6, 45); S.chamLai(.2, 110); cam.rung(.2); const p = q.noi('tam').lerp(cam.c.position, .08); H.vet(p, [a.s * .2, -1, 0], HE[he].c, { to: 1.5 }); const tr = c.trung(); dau(c, [q]); q.dong({ goc: { s: [1.34, .6, 1.34] } }, 60); await wait(150); a.dong({ goc: bep(1.06), than: { r: [-6, 0, 0] }, dau: { r: [-4, 0, 0] }, ...tay(30) }, 160); await dung(c, tr, 180); return hetMan(c, tr);
    },
    async saochoi(c) { // bọc cả hệ quanh mình, lao vụt qua người địch
      const { a, q, he, H, S, cam } = c, T = 740, w = a.huongToi(q), u = w * RAD; canhLon(c, he, q, T + 60 + 330, 1); await moMan(c, T); a.di({ x: a.nha.x - sin(u) * .4, z: a.nha.z - cos(u) * .4, yaw: gan(a.yaw, w) }, 110, { ease: 'out' }); a.dong({ goc: { s: [.94, .84, 1.22] }, than: { r: [20, 0, 0] }, ...tay(-10, 0, 30) }, 100); mayDich(c, [q], 400); await wait(60); H.bui(a.noi('chan'), 9); hao(c, he, 440, { to: 1.5, n: 11 }); vetChay(c, he, 340, 1.5); const b = choDanh(c, q, { goc: c.gocDich }); a.dong({ goc: { s: [.88, .9, 1.32] }, than: { r: [28, 0, 0] }, dau: { r: [6, 0, 0] } }, 70); await phi(a, b, 330, { ease: 'in', cong: uon(c, b, 0, [q]), xoay: c.h & 16 ? 2 : 0, lan: c.h & 16 ? 0 : 1, cao: .25 });
      a.dong({ goc: { s: [1.24, 1.04, .72] }, than: { r: [30, 0, 0] } }, 45); S.chamLai(.2, 120); cam.rung(.2); H.vet(q.noi('tam').lerp(cam.c.position, .08), [a.s, .15, 0], HE[he].c, { to: 1.5 }); const tr = c.trung(); dau(c, [q]); await wait(130); a.dong({ goc: bep(1.08), than: { r: [-14, 0, 0] }, dau: { r: [-8, 0, 0] }, ...tay(40) }, 150); const l = a.g.position; a.di({ x: l.x - sin(b.yaw * RAD) * .5, z: l.z - cos(b.yaw * RAD) * .5 }, 200, { cao: .25, ease: 'out' }); await dung(c, tr, 390); return hetMan(c, tr);
    },
    async cauto(c) { // vê một cục thật to trên đầu rồi ném
      const { a, q, he, H, S, cam } = c, T = 760, B = 400, w = a.huongToi(q); canhLon(c, he, q, T + B, 1); S.toi(.68, 260); const to = 1.25 * Math.sqrt(TO(a)); canMat(c, 7.2 * max(1, CAO(a) / 1.75), 1.05 * TO(a), 7, 380); a.dong({ goc: bep(.86), than: { r: [6, 0, 0] }, ...tay(60) }, 200); a.nhuom(HE[he].d, .16, 400); H.vong(a.noi('chan'), HE[he].c, BEO(a) + 1.1, { ms: 520, day: .13, sang: HE[he].sang }); const R = tamCuc(c, he, T - 60, to), p = nem(c, he, () => a.noi([0, a.diem.cao + (.12 + .44 * to) / TO(a), .05]), q.noi('tam'), { giu: T, ms: B, kieu: 'cung', cao: 1, to }); await wait(200); a.dong({ goc: bep(1.08), than: { r: [-8, 0, 0] }, dau: { r: [-10, 0, 0] }, ...tay(88) }, 240, 'io'); rungMinh(a, 420, 1.4); await wait(420); a.dong({ goc: bep(.96), than: { r: [-22, 0, 0] } }, 100); await wait(T - 200 - 420 - 40); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 100); a.dong({ goc: bep(1), than: { r: [34, 0, 0] }, dau: { r: [10, 0, 0] }, ...tay(6, 66, -40) }, 100, 'in'); mayDich(c, [q], 400); await p; S.chamLai(.2, 120); cam.rung(.2); a.nhuom(null, 0, 300); const tr = c.trung(); dau(c, [q]); await wait(380); return hetXa(c, tr);
    },
    async gianglam(c) { // gọi hẳn một trận của hệ giáng xuống đầu địch
      const { a, q, he, H, S, cam } = c, T = 640, B = 620, w = a.huongToi(q); canhLon(c, he, q, T + B, 1.12); await moMan(c, T); a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, w) }, 160, { cao: .3 }); a.dong({ goc: bep(1.24), than: { r: [-16, 0, 0] }, dau: { r: [-16, 0, 0] }, ...tay(88) }, 150, 'back'); H.no(a.noi('dinh'), HE[he].va, { n: 14, luc: 3, len: 4, to: .9 }); await wait(130); mayDich(c, [q], 400, { y: .35, xa: 1.12 }); H.vong(q.noi('chan'), HE[he].c, 1.7, { ms: 480, day: .13 }); if (he !== 'dien') { const D = dich(q); for (let i = 0; i < 4; i++) { const l = i === 3; wait(i * 75).then(() => { if (S.lanDien !== c.lan) return; const g = i * 2.1 + 1, E = l ? D : v3(q.nha.x + cos(g) * 1, .25, q.nha.z + sin(g) * 1); return nem(c, he, () => v3(E.x - a.s * 1.2, 5, E.z), E, { ms: l ? 265 : 240, kieu: 'roi', to: l ? 1.5 : .72 }).then(() => { if (S.lanDien !== c.lan || l) return; H.no(E, HE[he].va, { n: 8, luc: 2.2, len: 2.8, to: .8 }); cam.rung(.05); }); }); } } await wait(B - 130); S.chamLai(.2, 120); cam.rung(.2); const tr = c.trung(); dau(c, [q]); a.dong({ goc: bep(.94), than: { r: [12, 0, 0] }, dau: { r: [4, 0, 0] }, ...tay(6, 30) }, 110, 'in'); await wait(380); return hetXa(c, tr);
    },
    async lientay(c) { await moMan(c, 580 + 50 * max(0, 4 - c.L.length)); mayDich(c, [c.q], 330); hao(c, c.he, 420, { to: 1.2 }); const [tr] = await lienTay(c, c.L.length); return hetMan(c, tr); },
    async nayqua(c) { await moMan(c, 580 + 70 * max(0, 5 - c.L.length)); mayDich(c, c.ds.length > 1 ? c.ds : [c.q], 360, { xa: .92 }); hao(c, c.he, 220 + c.L.length * 250, { to: 1.15 }); const [tr] = await nayQua(c, c.L); return hetMan(c, tr); },
    async trutxuong(c) { // nhiều nhát từ xa: tung một chùm lên trời, từng cục rơi vào từng con
      const { a, he, H, S, cam, L } = c; await moMan(c, 560); a.dong({ goc: bep(1.22), than: { r: [-14, 0, 0] }, dau: { r: [-14, 0, 0] }, ...tay(88) }, 130, 'back'); const G = a.noi('dinh'); for (let i = 0; i < L.length; i++) nem(c, he, () => G, G.clone().add(v3(a.s * (.6 + i * .4), 5, (i - 1) * .8)), { ms: 260 + i * 40, kieu: 'thang', to: .8 }); await wait(230); mayDich(c, [...new Set(L)].length > 1 ? c.ds : [L[0]], 360); await wait(150); const tr = []; await Promise.all(L.map((q, i) => wait(i * 230).then(() => { const B = dich(q).add(v3(hiR(-.15, .15), 0, hiR(-.15, .15))); return he === 'dien' ? H.set(q.noi('chan'), {}) : nem(c, he, () => v3(B.x - a.s * 1.3, B.y + 4.4, B.z), B, { ms: 270, kieu: 'roi', to: 1.25 }); }).then(() => { if (S.lanDien !== c.lan) return; cam.rung(.1); no(c, he, q, i === L.length - 1 ? 1.6 : 1.2); tr.push(c.trung(i)); dau(c, [q]); }))); await wait(200); return hetXa(c, Promise.all(tr)); },
    async dam(c) { const x = c.kieu2, { a } = c, choi = x === 'dam' || x === 'luot'; await moMan(c, choi ? 640 : 680); if (!choi && x !== 'giam') { a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, truocDam(c, c.ds).yaw) }, 200); a.dong({ goc: bep(1.12), than: { r: [-20, 0, 0] }, dau: { r: [-12, 0, 0] }, ...tay(70, -20) }, 170, 'back'); await wait(180); } wait(x === 'giam' ? 190 : 40).then(() => c.S.lanDien === c.lan && mayDich(c, c.ds, choi ? 400 : 430, { xa: choi ? 1 : 1.12 })); if (DAM[x]) { if (x === 'dam') hao(c, c.he, 460, { to: 1.3 }); const [tr] = await DAM[x](c); return x === 'giam' ? hetXa(c, tr) : hetMan(c, tr); } const [tr] = await XADAM[x](c); return hetXa(c, tr); },
    async doi(c) { // giúp cả đội, bản lớn
      const { a, S, cam, ds } = c; await moMan(c, 600); const p = tam(ds), G = cam.goc0(), g = a.s > 0 ? clamp((G.goc + c.gocDau_) / 2, -40, 40) : clamp(G.goc, -110, -50); cam.canh({ nhin: [p.x, 1, p.z], bo: ds, xa: 8.4 * max(1, ...ds.map(q => TO(q) * .9)), goc: g, cao: 17 }, 430); a.nhuom(null, 0, 500); const [tr] = await DOI[c.kieu2](c); await wait(120); S.toi(0, 380); cam.ve(470); await Promise.all([a.ve(280, 'back'), a.veNha(280, 0), wait(420)]); return tr; },
  };
  const tamCuc = (c, he, ms, to) => { const { a, H } = c, n = H._sl(20); let da = 0; return H._chay(ms, t => { while (da < n && da / n * ms * .85 < t) { da++; const p = a.noi([0, a.diem.cao + (.12 + .44 * to) / TO(a), .05]), g = hiR(0, 6.28), e = hiR(-.7, .9), r = 2, x = cos(g) * r * cos(e), y = sin(e) * r, z = sin(g) * r * cos(e), v = 5; H._h(HE[he].k[da % HE[he].k.length] === 'lua' ? 'vien' : HE[he].k[da % HE[he].k.length], p.x + x, p.y + y, p.z + z, -x * v / 2, -y * v / 2, -z * v / 2, .3, mauHe(he, da), { g: 0, l: .4, nay: 0, sang: HE[he].sang || 1.05, d: he === 'dien' ? [.3, 1, .3] : null }); } }); };
  const hetXa = async (c, tr) => { const { a, S, cam } = c; a.nhuom(null, 0, 300); await Promise.race([Promise.resolve(tr), wait(500)]); S.toi(0, 380); cam.ve(470); if (!a.song) { a.ng[0] = a.ng[1] = 0; a.ve(120); await a.veNha(200, 0); return tr; } a.yaw = gan(a.nha.yaw, a.yaw); a.dong({ goc: bep(.95), than: { r: [-4, 0, 0] }, dau: {}, ...tay(10) }, 110).then(() => a.song && a.ve(220, 'back')); await Promise.all([a.veNha(320, .12), wait(430)]); return tr; };

  // ===== CHỌN KIỂU =====
  // tên kỹ năng gợi sẵn dáng nào thì theo dáng đó; không có trong bảng thì băm tên ra số, lần nào cũng ra một kiểu
  const Y = {
    kepthan: 'mo', cangdo: 'bo', quaybun: 'xoay', phongvay: 'luot', nhaytrieu: 'bo', cangom: 'mo', hucnhe: 'huc', huccuon: 'lan', vachda: 'de', mo: 'mo', saicanh: 'luot', lanvuong: 'lan', buoclat: 'quanh', dapmai: 'bo', khacten: 'mo', biado: 'do', maicheo: 'quat', nemvo: 'quat', votron: 'luot', uimom: 'huc', luoidai: 'mo', lanlongloc: 'lan', nghienhat: 'mo', dethot: 'de', modong: 'mo', luonvong: 'quanh', rutrom: 'quat', ramrom: 'quanh', kepphoi: 'bo',
    monaplo: 'giam', giamsan: 'dam', lacthung: 'luot', quatla: 'luot', trongtroi: 'giam', songbuom: 'giam', quangluoi: 'dam', cayruong: 'luot', tebuot: 'giam', muatrut: 'mua', dapheo: 'dam', ngarom: 'dam',
    bemang: 'xoaynem', requan: 'dat', rere: 'phun', nhieusong: 'phun', quetduoi: 'xoaynem', thoidat: 'phun', nemtan: 'nem', vongkhoi: 'phun', govung: 'phun', phahoi: 'phun', xepgiay: 'lientiep', chammuc: 'nem', xinchu: 'goi', quetvoi: 'xoaynem', caymoi: 'phun', aloalo: 'phun', tiendien: 'goi', phephay: 'xoaynem', quatnguoc: 'dat', thagau: 'nhaynem', batnut: 'nhaynem', rotnuoc: 'goi', gonap: 'nhaynem', voianda: 'nem', votivi: 'lientiep', nhieuhat: 'phun',
    ranhe: 'mua', vaymuc: 'song', tiengvong: 'vong', hatkhuya: 'vong', baove: 'song', demruc: 'mua', khoimu: 'vong', nuongmuc: 'song', caphuong: 'vong', chintrau: 'song', soiuc: 'song', dovoi: 'mua',
    trungmat: 'thu', omthan: 'phong', dambun: 'thu', napsung: 'phong', nghiengnon: 'lach', nghienrang: 'gai', boong: 'nuot', trumrom: 'thu', mimmieng: 'nuot', giatkep: 'lach',
    nhumam: 'rai', goila: 'rai', xoicom: 'trao', thapnen: 'trao', moitrau: 'trao', keomo: 'rai', gautrong: 'trao', nuocmat: 'mua', upthung: 'vong', namgio: 'tang', trongdong: 'vong', giunhiet: 'tang', anten: 'vong', tiengsao: 'tang',
    nungchay: 'saochoi', menran: 'saochoi', trauve: 'saochoi', matthuyen: 'troi', kientroi: 'troi', dungneu: 'gianglam', samdau: 'gianglam', phonggiay: 'cauto', gionrum: 'cauto', muabut: 'cauto', quettrau: 'gianglam', dutsong: 'cauto',
    ralo: 'mua', luytre: 'vong', giucua: 'vong', ganhgao: 'tang', mobanh: 'tang', bangvang: 'mua', congthap: 'vong', daynieu: 'mua', lenden: 'tang', chonoi: 'tang', canhphuong: 'mua', banhkhuc: 'tang', chemua: 'vong', vottrang: 'mua',
  };
  const chon = (k, d) => {
    const h = bam(k), lon = !!d.ult, lay = (B, ds = Object.keys(B)) => B[Y[k]] ? Y[k] : ds[h % ds.length]; if (!d.suc) return d.to === 'A' ? lon ? ['doi', lay(DOI)] : ['A', lay(DOI)] : d.to === 's' ? ['s', Y[k] && MINH[Y[k]] ? Y[k] : (() => { const f = (d.tu || []).map(x => x[0]); return f.includes('gai') ? 'gai' : f.includes('ne') ? 'lach' : f.includes('hang') ? 'phong' : f.includes('gong') ? 'thu' : 'nuot'; })()] : ['a', lay(BAN)];
    const gan_ = d.k === 'c', t = String(d.to), n = d.lan > 1; if (t[0] === 'r' || t === '2') return ['r', gan_ ? 'nayqua' : 'trutxuong']; if (n) return ['lan', 'lientay']; if (t === 'E') { const B = { ...DAM, ...XADAM }; return ['E', Y[k] && B[Y[k]] ? Y[k] : lay({}, Object.keys(gan_ ? DAM : XADAM))]; } if (lon) return ['e', B2(k, h, gan_)]; return [gan_ ? 'c' : 'p', gan_ ? lay(GAN, d.khien || d.hoiM ? ['huc', 'bo', 'lan'] : Object.keys(GAN)) : lay(XA)];
  };
  const B2 = (k, h, g) => { const ds = g ? ['troi', 'saochoi'] : ['cauto', 'gianglam']; return ds.includes(Y[k]) ? Y[k] : ds[h % 2]; };
  // tên kiểu diễn, để soi và làm bảng
  const kieuChung = (d, k) => chon(k, d).join(':');

  // ===== 1.6 ĐẠO CỤ ĐẤT NẶN ĐÚNG TÊN CHIÊU (KICH-BAN.md) =====
  // Bảng VAT: mã kỹ năng -> { id (hoặc dan: [[id, số]...]), cach: nem|roi|chay|cam|dung|dua, n, s (tỉ lệ), xoay, cao, khop, to }
  const VAT = {
    quangluoi:  { id: 'dc_luoi',      cach: 'roi',  n: 1, s: 2.35, siet: 1 },
    hatkhuya:   { id: 'dc_notnhac',   cach: 'nem',  n: 3, s: .95, xoay: 1 },
    tiengsao:   { id: 'dc_sao',       cach: 'dua',  n: 1, s: 1.15 },
    phonggiay:  { id: 'dc_tengiay',   cach: 'nem',  n: 1, s: 1.15, thang: 1 },
    omthan:     { id: 'dc_than',      cach: 'cam',  n: 1, s: 1.15, tuDau: 1 },
    vongkhoi:   { id: 'dc_lat',       cach: 'nem',  n: 1, s: 1.1 },
    trauve:     { id: 'dc_trau',      cach: 'chay', n: 1, s: 1.05 },
    cayruong:   { id: 'dc_luoicay',   cach: 'chay', n: 1, s: 1.35 },
    vachda:     { id: 'dc_vachda',    cach: 'dung', n: 1, s: 1.35 },
    nghiengnon: { id: 'dc_non',       cach: 'cam',  n: 1, s: 1.1 },
    muathao:    { id: 'dc_non',       cach: 'cam',  n: 1, s: 1.25, quay: 1 },
    ganhgao:    { id: 'dc_ganh',      cach: 'dua',  n: 1, s: 1.05 },
    buoclat:    { id: 'dc_lat',       cach: 'nem',  n: 1, s: 1.15, siet: 1 },
    goila:      { id: 'dc_tauchuoi',  cach: 'dua',  n: 1, s: .85 },
    mobanh:     { id: 'dc_banhchung', cach: 'dua',  n: 1, s: .85 },
    catkhoanh:  { id: 'dc_khoanh',    cach: 'nem',  n: 3, s: .85, xoay: 1 },
    biado:      { id: 'dc_bia',       cach: 'roi',  n: 1, s: 1.3, doNga: 1 },
    bangvang:   { id: 'dc_bangvang',  cach: 'dung', n: 1, s: 1.35, doi: 1 },
    congthap:   { id: 'dc_thap',      cach: 'dung', n: 1, s: 1.3, doi: 1 },
    bongngua:   { id: 'dc_nguagiay',  cach: 'chay', n: 2, s: .95 },
    thapnen:    { id: 'dc_nen',       cach: 'dua',  n: 1, s: .95 },
    lenden:     { id: 'dc_denlong',   cach: 'dung', n: 3, s: .9, doi: 1 },
    maicheo:    { id: 'dc_maicheo',   cach: 'cam',  n: 1, s: 1.35 },
    upthung:    { id: 'dc_thung',     cach: 'roi',  n: 1, s: 1.35, doi: 1 },
    chonoi:     { id: 'dc_caybeo',    cach: 'dua',  n: 1, s: 1.1 },
    xinchu:     { id: 'dc_giaydo',    cach: 'nem',  n: 1, s: 1.35, xoay: 1 },
    muabut:     { id: 'dc_but',       cach: 'cam',  n: 1, s: 1.35, quay: 1 },
    nuongmuc:   { id: 'dc_vinuong',   cach: 'dung', n: 1, s: 1.35 },
    nemvo:      { id: 'dc_vochuoi',   cach: 'nem',  n: 1, s: .95, xoay: 1 },
    votron:     { id: 'dc_vochuoi',   cach: 'dung', n: 1, s: 1.15 },
    quatla:     { id: 'dc_tauchuoi',  cach: 'cam',  n: 1, s: 1.3, quay: 1 },
    rungbuong:  { id: 'dc_chuoi',     cach: 'roi',  n: 3, s: .9 },
    tebuot:     { id: 'dc_kem',       cach: 'cam',  n: 1, s: 1.25 },
    moitrau:    { id: 'dc_laphuong',  cach: 'dua',  n: 1, s: .9 },
    canhphuong: { id: 'dc_laphuong',  cach: 'dua',  n: 1, s: 1.25 },
    tiendien:   { id: 'dc_togiay',    cach: 'nem',  n: 1, s: 1.15, xoay: 1 },
    namgio:     { dan: [['dc_mattroi', 1], ['dc_ga', 1]], cach: 'dung', s: 1.2, doi: 1 },
    caphuong:   { id: 'dc_cotloa',    cach: 'dung', n: 2, s: 1.15 },
    banhkhuc:   { id: 'dc_banhkhuc',  cach: 'dua',  n: 1, s: 1.05 },
    phephay:    { id: 'dc_quatmo',    cach: 'cam',  n: 1, s: 1.15 },
    quatnguoc:  { id: 'dc_quatmo',    cach: 'cam',  n: 1, s: 1.25 },
    keomo:      { id: 'dc_quatmo',    cach: 'dua',  n: 1, s: 1.2 },
    chintrau:   { dan: [['dc_bo', 3], ['dc_trau', 9]], cach: 'chay', s: .82, bui: 1 }, // đủ 3 bò + 9 trâu = 12 con InstancedMesh
    chemua:     { id: 'dc_aotoi',     cach: 'roi',  n: 1, s: 1.3, doi: 1 },
    trongdong:  { id: 'dc_trongdong', cach: 'dung', n: 1, s: 1.3, doi: 1 },
    danchim:    { id: 'dc_chimlac',   cach: 'chay', n: 4, s: .88, bay: 1 },
    thagau:     { id: 'dc_gau',       cach: 'roi',  n: 1, s: 1.15 },
    gautrong:   { id: 'dc_gau',       cach: 'dua',  n: 1, s: 1.05 },
    vottrang:   { id: 'dc_trang',     cach: 'dua',  n: 1, s: 1.15 },
    batnut:     { id: 'dc_nutban',    cach: 'nem',  n: 1, s: 1.2, thang: 1 },
    trumrom:    { id: 'dc_rom',       cach: 'roi',  n: 1, s: 1.35, doi: 1 },
    ngarom:     { id: 'dc_rom',       cach: 'roi',  n: 1, s: 1.6, doNga: 1 },
    quetvoi:    { id: 'dc_quevoi',    cach: 'cam',  n: 1, s: 1.1 },
    dovoi:      { id: 'dc_quevoi',    cach: 'roi',  n: 1, s: 1.35 },
    kepphoi:    { id: 'dc_kep',       cach: 'nem',  n: 1, s: 1.25 },
    tayao:      { id: 'dc_ao',        cach: 'cam',  n: 1, s: 1.2 },
    bayday:     { id: 'dc_ao',        cach: 'chay', n: 4, s: .92, bay: 1 },
    xayhai:     { id: 'dc_thot',      cach: 'cam',  n: 1, s: 1.2, quay: 1 },
    dethot:     { id: 'dc_thot',      cach: 'roi',  n: 1, s: 1.45 },
    xaytoiben:  { id: 'dc_thot',      cach: 'cam',  n: 1, s: 1.3, quay: 1 },
    // 1.6 Đạo cụ bổ sung: phủ kín 100% kỹ năng toàn game (không còn chiêu nào rơi về hình chung trống trải!)
    setsung:    { id: 'dc_sungset',   cach: 'nem',  n: 2, s: 1.15, thang: 1 },
    batduoc:    { id: 'dc_luoi',      cach: 'nem',  n: 4, s: 1.05, xoay: 1 },
    demram:     { id: 'dc_denlong',   cach: 'nem',  n: 3, s: .95, xoay: 1 },
    xuban:      { id: 'dc_dongxu',    cach: 'nem',  n: 4, s: .95, xoay: 1 },
    rangno:     { id: 'dc_hatlac',    cach: 'nem',  n: 5, s: .9, xoay: 1 },
    luytre:     { id: 'dc_tre',       cach: 'dung', n: 3, s: 1.2, doi: 1 },
    dungneu:    { id: 'dc_tre',       cach: 'roi',  n: 1, s: 1.55 },
    bemang:     { id: 'dc_tre',       cach: 'nem',  n: 1, s: .95, thang: 1 },
    requan:     { id: 'dc_tre',       cach: 'dung', n: 2, s: 1.1 },
    nhumam:     { id: 'dc_tre',       cach: 'dua',  n: 1, s: .95 },
    rotnuoc:    { id: 'dc_amnuoc',    cach: 'cam',  n: 1, s: 1.15 },
    soiuc:      { id: 'dc_amnuoc',    cach: 'dung', n: 2, s: 1.3 },
    giunhiet:   { id: 'dc_amnuoc',    cach: 'dua',  n: 1, s: 1.05 },
    chammuc:    { id: 'dc_butmuc',    cach: 'nem',  n: 1, s: 1.0, xoay: 1 },
    vaymuc:     { id: 'dc_butmuc',    cach: 'dung', n: 2, s: 1.15 },
    anten:      { id: 'dc_anten',     cach: 'dung', n: 1, s: 1.25, doi: 1 },
    dutsong:    { id: 'dc_anten',     cach: 'roi',  n: 1, s: 1.45 },
    nhieuhat:   { id: 'dc_anten',     cach: 'cam',  n: 1, s: 1.05, quay: 1 },
    votivi:     { id: 'dc_anten',     cach: 'cam',  n: 1, s: 1.15 },
    nhieusong:  { id: 'dc_anten',     cach: 'nem',  n: 1, s: 1.0, xoay: 1 },
    ralo:       { id: 'dc_banhkhuc',  cach: 'dua',  n: 1, s: 1.15 },
    nemtan:     { id: 'dc_than',      cach: 'nem',  n: 1, s: 1.05, xoay: 1 },
    demruc:     { id: 'dc_bepthan',   cach: 'dung', n: 2, s: 1.25 },
    khoimu:     { id: 'dc_than',      cach: 'roi',  n: 3, s: 1.05 },
    samdau:     { id: 'dc_sungset',   cach: 'roi',  n: 1, s: 1.45 },
    napsung:    { id: 'dc_sungset',   cach: 'cam',  n: 1, s: 1.15, quay: 1 },
    ranhe:      { id: 'dc_notnhac',   cach: 'nem',  n: 3, s: .9, xoay: 1 },
    rere:       { id: 'dc_notnhac',   cach: 'cam',  n: 1, s: 1.05, quay: 1 },
    aloalo:     { id: 'dc_cotloa',    cach: 'cam',  n: 1, s: 1.1 },
    tiengvong:  { id: 'dc_notnhac',   cach: 'dua',  n: 1, s: 1.05 },
    xepgiay:    { id: 'dc_tengiay',   cach: 'nem',  n: 2, s: .95, thang: 1 },
    khacten:    { id: 'dc_bia',       cach: 'cam',  n: 1, s: 1.1 },
    dapmai:     { id: 'dc_bia',       cach: 'dung', n: 1, s: 1.25 },
    rutrom:     { id: 'dc_rom',       cach: 'nem',  n: 1, s: 1.05, xoay: 1 },
    ramrom:     { id: 'dc_rom',       cach: 'cam',  n: 1, s: 1.2 },
    giatkep:    { id: 'dc_kep',       cach: 'cam',  n: 1, s: 1.15, quay: 1 },
    voianda:    { id: 'dc_quevoi',    cach: 'nem',  n: 1, s: 1.05, xoay: 1 },
    gonap:      { id: 'dc_quevoi',    cach: 'cam',  n: 1, s: 1.1 },
    mimmieng:   { id: 'dc_vachda',    cach: 'dung', n: 1, s: 1.15, doi: 1 },
    lanvuong:   { id: 'dc_banhchung', cach: 'chay', n: 1, s: 1.15, bui: 1 },
    saicanh:    { id: 'dc_chimlac',   cach: 'chay', n: 2, s: .95, bay: 1 },
    luonvong:   { id: 'dc_chimlac',   cach: 'chay', n: 3, s: .9, bay: 1 },
    quettrau:   { id: 'dc_laphuong',  cach: 'roi',  n: 1, s: 1.4 },
    caymoi:     { id: 'dc_laphuong',  cach: 'nem',  n: 1, s: 1.05, xoay: 1 },
    nghienhat:  { id: 'dc_hatlac',    cach: 'cam',  n: 1, s: 1.15 },
    gionrum:    { id: 'dc_hatlac',    cach: 'roi',  n: 2, s: 1.25 },
    baove:      { id: 'dc_quatmo',    cach: 'dung', n: 2, s: 1.35 },
    thoidat:    { id: 'dc_quatmo',    cach: 'nem',  n: 1, s: 1.1, xoay: 1 },
    muatrut:    { id: 'dc_gau',       cach: 'roi',  n: 3, s: 1.1 },
    matthuyen:  { id: 'dc_thung',     cach: 'chay', n: 1, s: 1.25 },
    quaybun:    { id: 'dc_cucdat',    cach: 'nem',  n: 1, s: 1.05, xoay: 1 },
    modong:     { id: 'dc_dongxu',    cach: 'cam',  n: 1, s: 1.2, quay: 1 },
    huccuon:    { id: 'dc_trau',      cach: 'chay', n: 1, s: 1.0, bui: 1 },
    menran:     { id: 'dc_quyen',     cach: 'cam',  n: 1, s: 1.25 },
    phongvay:   { id: 'dc_quatdo',    cach: 'nem',  n: 1, s: 1.05, thang: 1 },
    quetduoi:   { id: 'dc_maicheo',   cach: 'cam',  n: 1, s: 1.15, quay: 1 },
    giatoi:     { id: 'dc_chay',      cach: 'roi',  n: 2, s: 1.35, toi: 1 },
  };
  let DC_MAT = null;
  const dcMat = () => DC_MAT || (DC_MAT = matDat({ vai: .75, luc: .48 }));
  const dcCo = v => v && (v.dan ? v.dan.every(([id]) => LUOI[id]) : !!LUOI[v.id]);
  const dcTao = (S, id) => { const m = new THREE.Mesh(hinhLuoi(id), dcMat()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.scale.setScalar(.001); return S.themVat ? S.themVat(m) : (S.s.add(m), m); };
  const dcBo = (S, ds) => { for (const m of ds) { if (S.boVat) S.boVat(m); else { if (m.parent) m.parent.remove(m); if (m.isInstancedMesh && m.dispose) m.dispose(); } } };

  // 6 cách dùng đạo cụ: nem, roi, chay (InstancedMesh tới 12 con), cam, dung, dua
  const DC_DIEN = {
    async nem(c, v) {
      const { a, ds, H, S, cam, he, lon } = c, n = v.n || 1, L = c.L && c.L.length ? c.L : [...Array(n)].map((_, i) => ds[i % ds.length]);
      if (lon) await moMan(c, 520); else { quayMat(c, L[0]); nhich(c, L[0], .32, 1.12); a.dong({ goc: bep(.84), than: { r: [-14, 0, 0] }, ...tay(64, -20) }, 160); await wait(160); }
      if (S.lanDien !== c.lan) return;
      const msds = [], tr = [];
      try {
        await Promise.all(L.slice(0, max(n, L.length)).map((q, i) => wait(i * 130).then(async () => {
          if (S.lanDien !== c.lan) return;
          const m = dcTao(S, v.id); msds.push(m);
          const A = a.noi('tay').toArray(), B = q.noi('tam').toArray(), T = thoi(a, q, v.thang ? 'thang' : 'cung');
          a.dong({ goc: bep(1.06), than: { r: [24, 0, 0] }, ...tay(10, 62, -30) }, 80, 'in');
          await H._chay(T, (t, k) => {
            const p = LOI[v.thang ? 'thang' : 'cung'](A, B, k, { cao: v.thang ? .12 : .95 });
            m.position.set(p[0], p[1], p[2]);
            m.rotation.set(v.xoay ? k * 9 : 0, atan2(B[0] - A[0], B[2] - A[2]), v.xoay ? k * 6 : 0);
            m.scale.setScalar((v.s || 1) * min(1, hiBat(k / .2)));
            if (Math.random() < .42) vun(H, he, p, [hiR(-.7, .7), hiR(.2, 1.3), hiR(-.7, .7)], .75);
          });
          if (S.lanDien !== c.lan) return;
          if (v.siet) {
            await H._chay(280, (t, k) => { m.position.set(B[0], B[1] * .8, B[2]); m.rotation.y += .22; m.scale.setScalar((v.s || 1) * (1 - .25 * k)); });
          }
          if (S.lanDien !== c.lan) return;
          H.vong(B, HE[he].c, lon ? 1.7 : 1.2, { dung: 1, ms: 260, gan: .22 });
          tr.push(cham(c, q, { i, luc: lon ? 1.5 : 1, vet: 0 }));
          await H._chay(140, (t, k) => m.scale.setScalar(max(.001, (v.s || 1) * (1 - k))));
        })));
        await Promise.all(tr);
      } finally { dcBo(S, msds); }
      if (S.lanDien !== c.lan) return;
      if (lon) await hetXa(c, Promise.resolve()); else await thuXa(c, Promise.resolve(), 40);
    },
    async roi(c, v) {
      const { a, ds, H, S, cam, he, lon } = c, doi = !!v.doi, n = v.n || 1, p0 = tam(ds);
      if (lon) { await moMan(c, 540); if (S.lanDien !== c.lan) return; mayDich(c, ds, 380); }
      else { if (!doi) quayMat(c, p0); nhich(c, p0, .3, 1.1); a.dong({ goc: bep(1.16), than: { r: [-14, 0, 0] }, ...tay(84) }, 180, 'back'); await wait(180); }
      if (S.lanDien !== c.lan) return;
      if (v.toi && !lon) S.toi(.55, 240);
      const msds = [], tr = [];
      try {
        const tgList = n > 1 ? [...Array(n)].map((_, i) => ds[i % ds.length]) : [ds[0]];
        await Promise.all(tgList.map((q, i) => wait(i * 160).then(async () => {
          if (S.lanDien !== c.lan) return;
          const m = dcTao(S, v.id); msds.push(m);
          const pos = n === 1 && ds.length > 1 ? p0 : q.nha;
          const s0 = v.s || 1;
          await H._chay(360, (t, k) => {
            const e = k * k;
            m.position.set(pos.x, hiL(4.4, .05, e), pos.z);
            m.rotation.set(v.doNga ? -1.1 * (1 - e) : 0, a.yaw * RAD, 0);
            m.scale.setScalar(s0 * (v.siet ? 1.15 - .28 * e : min(1, hiBat(k / .25))));
          });
          if (S.lanDien !== c.lan) return;
          S.canh.gach && S.canh.gach(pos.x, pos.z, lon ? 1.2 : .8);
          H.bui([pos.x, 0, pos.z], lon ? 9 : 6);
          cam.rung(lon ? .16 : .09);
          if (doi) { for (const x of ds) { if (x !== a) mung(x); phuc(c, x); } tr.push(c.trung()); }
          else if (n === 1 && ds.length > 1) tr.push(lanLuot(c, ds, lon ? 1.5 : 1, 35));
          else tr.push(cham(c, q, { i, luc: lon ? 1.5 : 1.1, vet: 0 }));
          await H._chay(340, (t, k) => { if (v.siet) m.scale.set(s0 * (.88 - .2 * k), s0 * (.9 + .15 * k), s0 * (.88 - .2 * k)); else m.scale.setScalar(max(.001, s0 * (k > .6 ? 1 - (k - .6) / .4 : 1))); });
        })));
        await Promise.all(tr);
      } finally { dcBo(S, msds); if (v.toi && !lon && S.lanDien === c.lan) S.toi(0, 320); }
      if (S.lanDien !== c.lan) return;
      if (lon) await hetXa(c, Promise.resolve()); else await thuXa(c, Promise.resolve(), 40);
    },
    async chay(c, v) {
      // InstancedMesh cho cả đàn chạy/bay qua địch (tới 12 con: 3 bò + 9 trâu giữ 60 FPS)
      const { a, ds, H, S, cam, he, lon } = c, p0 = tam(ds);
      if (lon) { await moMan(c, 580); if (S.lanDien !== c.lan) return; mayDich(c, ds, 420, { xa: 1.18 }); }
      else { quayMat(c, p0); nhich(c, p0, .28, 1.08); a.dong({ goc: bep(1.12), than: { r: [-12, 0, 0] }, ...tay(72) }, 160, 'back'); await wait(160); }
      if (S.lanDien !== c.lan) return;
      const nhomDan = v.dan || [[v.id, v.n || 1]];
      const tong = nhomDan.reduce((acc, [, sl]) => acc + sl, 0);
      const dir = [p0.x - a.nha.x, p0.z - a.nha.z], dl = hypot(dir[0], dir[1]) || 1;
      const fx = dir[0] / dl, fz = dir[1] / dl, sx = -fz, sz = fx, yaw = atan2(fx, fz);
      const msds = [], items = [], dummy = new THREE.Object3D();
      let idx = 0;
      for (const [id, sl] of nhomDan) {
        const im = new THREE.InstancedMesh(hinhLuoi(id), dcMat(), sl);
        im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
        if (S.themVat) S.themVat(im); else S.s.add(im);
        msds.push(im);
        for (let j = 0; j < sl; j++) {
          const hang = idx % 3, dot = (idx / 3 | 0);
          const ngang = (hang - 1) * (tong > 4 ? 1.25 : 1.05) + ((dot % 2) - .5) * .35;
          const tre = dot * .11 + (hang === 1 ? 0 : .04);
          items.push({ im, j, ngang, tre, pha: idx * 1.37, s: (v.s || 1) * (.92 + (idx % 3) * .08) });
          idx++;
        }
      }
      const tr = [], daTrung = new Set(), xa = q => (q.nha.x - a.nha.x) * fx + (q.nha.z - a.nha.z) * fz;
      const T = lon ? 1050 : 780, xBat = a.nha.x - fx * 3.8, zBat = a.nha.z - fz * 3.8, Lchay = dl + 7.2;
      let buiT = 0;
      try {
        await H._chay(T, (t, k) => {
          for (const it of items) {
            const u = clamp((k - it.tre * .65) / (1 - it.tre * .5), 0, 1);
            const d = Lchay * u;
            const x = xBat + fx * d + sx * it.ngang, z = zBat + fz * d + sz * it.ngang;
            const nhay = v.bay ? 1.15 + .28 * sin(u * 12 + it.pha) : abs(sin(u * 16 + it.pha)) * .22;
            const sc = it.s * min(1, u * 6) * min(1, (1 - u) * 6);
            dummy.position.set(x, nhay, z);
            dummy.rotation.set(v.bay ? .15 * sin(u * 10 + it.pha) : .08 * sin(u * 16 + it.pha), yaw, v.bay ? .22 * cos(u * 8 + it.pha) : 0);
            dummy.scale.setScalar(max(.001, sc));
            dummy.updateMatrix();
            it.im.setMatrixAt(it.j, dummy.matrix);
          }
          for (const im of msds) im.instanceMatrix.needsUpdate = true;
          const dauD = Lchay * k - 3.8;
          if ((v.bui || tong >= 3) && t > buiT * 70) {
            buiT++;
            const bx = a.nha.x + fx * clamp(dauD, -1, dl + 2) + sx * hiR(-1.6, 1.6);
            const bz = a.nha.z + fz * clamp(dauD, -1, dl + 2) + sz * hiR(-1.6, 1.6);
            H.bui([bx, 0, bz], 2);
          }
          ds.forEach((q, i) => {
            if (daTrung.has(q) || dauD < xa(q) - .4) return;
            daTrung.add(q);
            S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, lon ? 1 : .65);
            tr.push(cham(c, q, { i, luc: lon ? 1.55 : 1.1, vet: 0 }));
          });
        });
        if (S.lanDien !== c.lan) return;
        for (let i = 0; i < ds.length; i++) if (!daTrung.has(ds[i])) tr.push(cham(c, ds[i], { i, luc: lon ? 1.4 : 1, vet: 0 }));
        await Promise.all(tr);
      } finally { dcBo(S, msds); }
      if (S.lanDien !== c.lan) return;
      if (lon) await hetXa(c, Promise.resolve()); else await thuXa(c, Promise.resolve(), 40);
    },
    async cam(c, v) {
      // vật gắn theo tay/trước mặt thú trong lúc ra chiêu, xong cất gọn
      const { a, ds, q, H, S, cam, he, lon } = c, s0 = v.s || 1;
      if (lon) { await moMan(c, 500); if (S.lanDien !== c.lan) return; mayDich(c, ds, 360); }
      else { if (q && q !== a) quayMat(c, q); nhich(c, q || a, .34, 1.15); }
      if (S.lanDien !== c.lan) return;
      const m = dcTao(S, v.id);
      try {
        const co = !!(c.d.suc && c.d.k === 'c' && q && q !== a);
        const giuVat = (t, k, ang = 0) => {
          const p = a.noi('tay'), f = a.yaw * RAD;
          m.position.set(p.x + sin(f) * .35, p.y + .15, p.z + cos(f) * .35);
          m.rotation.set(0, f + ang, v.quay ? t * .018 : 0);
          m.scale.setScalar(max(.001, s0 * min(1, k * 4)));
        };
        if (co) {
          const b = choDanh(c, q);
          await H._chay(280, (t, k) => { giuVat(t, k); });
          if (S.lanDien !== c.lan) return;
          a.dong({ goc: bep(1.1), than: { r: [22, 0, 0] }, ...tay(64, 30) }, 120);
          await Promise.all([phi(a, b, 280, { cao: .35, ease: 'in' }), H._chay(280, (t, k) => giuVat(t, 1, v.quay ? k * 6.28 : 0))]);
          if (S.lanDien !== c.lan) return;
          const tr = ds.length > 1 ? lanLuot(c, ds, lon ? 1.5 : 1.05, 45) : cham(c, q, { luc: lon ? 1.5 : 1.1 });
          await H._chay(200, (t, k) => giuVat(t, 1 - k, v.quay ? k * 4 : 0));
          if (S.lanDien !== c.lan) return;
          await veCho(c); await tr;
        } else {
          await H._chay(420, (t, k) => { giuVat(t, k, v.quay ? k * 9 : sin(k * 6.28) * .6); });
          if (S.lanDien !== c.lan) return;
          if (v.tuDau) { a.nhuom('#ff4a12', .3, 220); H.no(a.noi('tam'), 'lua', { n: 10 }); }
          if (c.d.suc) {
            const tr = ds.length > 1 ? lanLuot(c, ds, lon ? 1.5 : 1, 50) : cham(c, q, { luc: lon ? 1.5 : 1, vet: 0 });
            await H._chay(220, (t, k) => giuVat(t, 1 - k));
            await tr;
          } else {
            for (const x of ds) phuc(c, x);
            const tr = c.trung();
            await H._chay(260, (t, k) => giuVat(t, 1 - k));
            await tr;
          }
          if (S.lanDien !== c.lan) return;
          if (v.tuDau) a.nhuom(null, 0, 220);
          if (lon) await hetXa(c, Promise.resolve()); else await thuXa(c, Promise.resolve(), 40);
        }
      } finally { dcBo(S, [m]); }
    },
    async dung(c, v) {
      // vật trồi lên từ sân (đỉnh đá, trống đồng, bảng vàng, tháp, cột loa, bếp than, vỏ chuối...), xong lặn xuống
      const { a, ds, H, S, cam, he, lon } = c, doi = !!v.doi, p0 = tam(ds);
      if (lon) { await moMan(c, 520); if (S.lanDien !== c.lan) return; mayDich(c, ds, 380); }
      else { if (!doi) quayMat(c, p0); nhich(c, p0, .3, 1.12); a.dong({ goc: bep(.84), than: { r: [10, 0, 0] }, ...tay(60) }, 160); await wait(160); }
      if (S.lanDien !== c.lan) return;
      const nhom = v.dan || [[v.id, v.n || 1]], msds = [], s0 = v.s || 1;
      let i0 = 0;
      for (const [id, sl] of nhom) for (let j = 0; j < sl; j++) {
        const m = dcTao(S, id);
        const dx = (sl > 1 ? (j - (sl - 1) / 2) * 1.65 : 0) + (v.dan ? (i0 ? .7 : -.7) : 0);
        const pos = [p0.x + dx, 0, p0.z + (doi ? -.65 : 0)];
        m.position.set(pos[0], -.9, pos[2]); m.rotation.y = a.yaw * RAD; m.scale.setScalar(.001);
        msds.push({ m, pos }); i0++;
      }
      try {
        await H._chay(340, (t, k) => {
          const e = hiBat(k);
          for (const { m, pos } of msds) { m.position.set(pos[0], hiL(-.7, 0, e), pos[2]); m.scale.setScalar(max(.001, s0 * e)); }
        });
        if (S.lanDien !== c.lan) return;
        for (const { pos } of msds) { H.bui(pos, 5); S.canh.gach && S.canh.gach(pos[0], pos[2], .7); }
        cam.rung(lon ? .14 : .07);
        let tr;
        if (doi || !c.d.suc) { for (const x of ds) { if (x !== a) mung(x); phuc(c, x); } tr = c.trung(); }
        else tr = ds.length > 1 ? lanLuot(c, ds, lon ? 1.5 : 1.05, 50) : cham(c, ds[0], { luc: lon ? 1.5 : 1.1, vet: 0 });
        await wait(320);
        if (S.lanDien !== c.lan) return;
        await H._chay(240, (t, k) => {
          for (const { m, pos } of msds) { m.position.set(pos[0], hiL(0, -.6, k), pos[2]); m.scale.setScalar(max(.001, s0 * (1 - k))); }
        });
        await tr;
      } finally { dcBo(S, msds.map(x => x.m)); }
      if (S.lanDien !== c.lan) return;
      if (lon) await hetXa(c, Promise.resolve()); else await thuXa(c, Promise.resolve(), 40);
    },
    async dua(c, v) {
      // vật tới từng đồng đội rồi tan vào họ (gánh gạo, nến, bánh chưng, gàu nước, vầng trăng, bánh khúc...)
      const { a, ds, H, S, cam, he, lon } = c, p0 = tam(ds);
      if (lon) { await moMan(c, 520); if (S.lanDien !== c.lan) return; mayDich(c, ds, 380); }
      else { nhich(c, p0, .3, 1.12); a.dong({ goc: bep(.84), ...tay(40) }, 160); await wait(160); }
      if (S.lanDien !== c.lan) return;
      const msds = [], s0 = v.s || 1;
      try {
        const thu = [];
        await Promise.all(ds.map((q, i) => wait(i * 110).then(async () => {
          if (S.lanDien !== c.lan) return;
          const m = dcTao(S, v.id); msds.push(m);
          const A = a.noi('tam').toArray(), B = q.noi('dinh').toArray();
          await H._chay(340, (t, k) => {
            const p = LOI.cung(A, B, k, { cao: q === a ? 1.2 : .95 });
            m.position.set(p[0], p[1], p[2]);
            m.rotation.y = a.yaw * RAD + k * 3.2;
            m.scale.setScalar(s0 * min(1, hiBat(k / .25)));
          });
          if (S.lanDien !== c.lan) return;
          H.no(B, HE[he].va, { n: 10, luc: 2, len: 2, to: .75 });
          if (q !== a) mung(q);
          phuc(c, q);
          thu.push(H._chay(160, (t, k) => m.scale.setScalar(max(.001, s0 * (1 - k)))));
        })));
        if (S.lanDien !== c.lan) return;
        const tr = c.trung();
        await Promise.all([Promise.race([tr, wait(320)]), Promise.all(thu)]);
      } finally { dcBo(S, msds); }
      if (S.lanDien !== c.lan) return;
      if (lon) await hetXa(c, Promise.resolve()); else await ketDoi(c, Promise.resolve());
    },
  };

  const dienChung = async c => {
    const { a, d, S, cam } = c, [nhom, kieu] = chon(c.k, d), lon = !!d.ult, elChieu = d.el || a.u.el; c.he = HE[elChieu] ? elChieu : 'trang'; c.h = bam(c.k); c.kieu2 = kieu; c.viec = []; c.va = false; c.gapVe = !lon && d.k === 'c' && !!(d.khien || d.khienT || d.hoiM != null); c.lan = S.lanDien; c.chet = c.chet || []; if (!c.ds.length) { await a.nhay(.3, 280); return; } // không còn ai để nhắm
    const t = String(d.to), so = d.lan > 1 ? d.lan : t[0] === 'r' ? +t[1] : t === '2' ? 2 : 1; c.L = (c.nhat || []).filter(Boolean); if (!c.L.length) c.L = [...Array(so)].map((_, i) => c.ds[i % c.ds.length]);
    try {
      const vt = VAT[c.k] || VAT[muonKN(c.k)];
      if (vt && DC_DIEN[vt.cach] && dcCo(vt)) {
        await DC_DIEN[vt.cach](c, vt);
      } else if (nhom === 'c') { nhich(c, c.q, .36); await GAN[kieu](c); } else if (nhom === 'p') { nhich(c, c.q, .3, 1.12); await XA[kieu](c); }
      else if (nhom === 'E') { if (lon) await CUOI.dam(c); else { nhich(c, tam(c.ds), .3, 1.1); if (DAM[kieu] && (d.k === 'c' || !XADAM[kieu])) { const [tr] = await DAM[kieu](c); await (kieu === 'giam' ? thuXa(c, tr) : veCho(c, { ms: 330, cao: .7 })); await tr; } else await (await XADAM[kieu](c))[0]; } }
      else if (nhom === 'r' || nhom === 'lan') { if (lon) await CUOI[kieu](c); else { nhich(c, c.q, .34); const v = d.k !== 'c'; if (v) await traNhieu(c); else { quayMat(c, c.L[0], 130); a.dong({ goc: bep(.82), than: { r: [10, 0, 0] } }, 130); await wait(130); const [tr] = await (nhom === 'lan' ? lienTay(c, c.L.length) : nayQua(c, c.L)); await veCho(c); await tr; } } }
      else if (nhom === 'e') await CUOI[kieu](c); else if (nhom === 'doi') await CUOI.doi(c); else if (nhom === 'A') await (await DOI[kieu](c))[0]; else if (nhom === 'a') await BAN[kieu](c); else { cam.nhich({ ve: a, k: .4, gan: 1.24, goc: 4, cao: -3 }, 340); await MINH[kieu](c); }
      await c.trung(); await Promise.all(c.viec);
    } finally { // dù lỡ nhịp ở đâu cũng trả con đánh về đúng chỗ, đúng dáng
      if (S.lanDien === c.lan) { a.nhamGiu = a.song ? 0 : 1; a.ng[0] = a.ng[1] = 0; if (a.song) a.ng[2] = 0; if (a.un && a.un.nhuomK && a.un.nhuomK.value > .01) a.nhuom(null, 0, 120); const p = a.g.position, lech = hypot(p.x - a.nha.x, p.y, p.z - a.nha.z) > .02 || abs(gan(0, a.yaw - a.nha.yaw)) > .5; a.yaw = gan(a.nha.yaw, a.yaw); a.ve(100); if (lech) await a.veNha(140, 0); else a.veNha(1, 0); }
    }
  };
  // vài cục nhỏ từ xa vào các con khác nhau (không phải chiêu cuối)
  const traNhieu = async c => { const { a, he, S, L } = c; quayMat(c, tam(L)); a.dong({ goc: bep(.84), than: { r: [-10, 0, 0] }, ...tay(50) }, 170); await wait(170); const tr = []; await Promise.all(L.map((q, i) => wait(i * 120).then(() => { const v = i % 2 ? 1 : -1; a.dong({ goc: bep(1.05), than: { r: [16, 24 * v, 0] }, ...tay(30, 40) }, 80); return nem(c, he, () => a.noi([.32 * v, a.diem.cao * .75, a.diem.beo * .7]), dich(q), { ms: thoi(a, q, 'cung'), kieu: he === 'dien' ? 'zic' : 'lieng', ben: v, to: .62 }); }).then(() => { if (S.lanDien === c.lan) tr.push(cham(c, q, { i, vet: 0 })); }))); return thuXa(c, Promise.all(tr)); };
  dienChung.Y = Y; dienChung.VAT = VAT; // muốn chỉ định dáng/đạo cụ cho kỹ năng mới
  return { dienChung, kieuChung };
})();
