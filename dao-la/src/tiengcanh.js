// ===== Tiếng theo từng cảnh chiêu =====
/* Trận 3D: mỗi chiêu có bảng tiếng riêng (tiengcanh_bang.js), móc vào đúng việc cảnh đang làm: lao tới, đồ đáp xuống, đòn chạm, nước trào...
   Chất liệu trong cảnh là gì thì kêu thứ đó, lấy từ tiếng thu thật CC0. Nguồn từng tệp: am-thu/canh/NGUON.md, cách ghép lớp: am-thu/canh/mon.py.
   Gói tiếng của cảnh chưa tải xong, hoặc trận 2D, thì TG (tieng.js) kêu như cũ. Nút tắt tiếng và thanh âm lượng dùng chung, không đổi.
   Phần này chỉ bọc quanh TiengThu, TG và sân 3D; không sửa luật trận, không đụng cảnh. */
const TC = {
  MUC: 2.8, // đưa tiếng cảnh về ngang mặt bằng của TG, đo ở am-thu/canh/do_to.cjs
  VANG: .3, L: null, xoay: {}, cuoi: {}, du: null, sau: 0, trongMot: 0, cham: -9, tach: new Map(), daMoc: new WeakSet(),
  CUE: 'no nem roi moc hien vat vanh set loc songNuoc lo voi suoi hangLua tia songAm chem hut tich lao vo len bonhao chui luon lon hat ban bong chum ao re vanhN songTrieu'.split(' '),
  // vật kim loại, trống chiêng, sấm ngân lâu hơn; tiếng sát tai thì gần như khô
  vang(t) { return /^(trong_|chieng|dong_boong|chuong|set_|sam_|bua_lon|trau_rong|nghe_gam|loa_|a_lo|coi_|tranh|sao_|no_lon|da_nang|go_sap|dat_rung)/.test(t) ? .5 : /^(nhai|giay|but|nut|khay|vai|la_|rom_|re_|xu_|day_|muc|gion|kep)/.test(t) ? .16 : this.VANG; },
  goi(con) { return 'canh_' + con; },
  chieu(c) { return TIENG_CANH.BANG[c]; },
  // 'mốc=tiếng+tiếng ...' thành bảng tra theo tên mốc, làm một lần cho mỗi chiêu
  doc(c) {
    let T = this.tach.get(c); if (T) return T; const s = this.chieu(c); if (!s) return null; T = { m: {}, ten: [], g: 1 }; const da = new Set();
    for (const r of s.split(' ')) { if (r[0] === '%') { T.g = +r.slice(1) || 1; continue; } const q = r.indexOf('='), a = /^(@?[a-zA-Z]+(?::[a-z]+\d?)?|0)(?:#?(\d+)(?:-(\d+)|(\+))?)?$/.exec(r.slice(0, q)); if (!a) continue; const tu = +a[2] || 0, l = r.slice(q + 1).split('+').map(t => { const x = /^(~?)([a-z_]+)(?:\*([\d.]+))?(?:!([\d.]+))?(?:@(-?\d+))?$/.exec(t); da.add(x[2]); return { ten: x[2], dau: !!x[1], nh: +x[3] || 1, v: +x[4] || 1, tre: +x[5] || 0 }; }); (T.m[a[1]] = T.m[a[1]] || []).push({ tu, den: a[3] ? +a[3] : a[4] ? 1e3 : tu, l }); }
    T.ten = [...da]; this.tach.set(c, T); return T;
  },
  // mọi bản thu mà chiêu này cần
  mau(c) { const T = this.doc(c), l = []; if (T) for (const t of T.ten.concat('dat_phich', 'dat_vo')) for (let i = 1; i <= TIENG_CANH.DO[t]; i++) l.push('c_' + t + i); return l; },
  goiCua(us) { const g = new Set(), ten = new Set(); for (const u of us) for (const k of u.kn || knOf(u.id, u.evo)) for (const t of this.mau(k)) ten.add(t); for (const u of us) if (TiengThu.TEP['canh_' + u.id]) g.add('canh_' + u.id); for (const t of ten) if (/^canh__/.test(TiengThu.cua[t])) g.add(TiengThu.cua[t]); return { g: [...g], ten: [...ten] }; },
  // tải gói rồi mở sẵn mẫu cho các con này; mẫu của trận trước không dùng nữa thì bỏ cho nhẹ máy
  san(us) {
    if (!Am.mucTieng()) return; const { g, ten } = this.goiCua(us), can = new Set(ten); this.du = can;
    for (const [q, b] of Am.kho) if (q.startsWith('tt c_') && !can.has(q.slice(3))) { Am.kho.delete(q); Am.nang -= b.length * b.numberOfChannels * 4; }
    for (const x of g) TiengThu.tai(x).then(() => { if (this.du === can) for (const t of ten) if (TiengThu.tho[t] !== undefined) TiengThu.xin(t); }, () => {});
  },
  // đủ tiếng để diễn cả chiêu chưa. Thiếu thì gọi tải, lượt này TG kêu như cũ
  sanSang(c, u) {
    const l = this.mau(c); if (!l.length) return false; let du = 1;
    for (const t of l) if (!Am.kho.has('tt ' + t) && !TiengThu.loi[t]) { du = 0; if (TiengThu.tho[t] !== undefined) TiengThu.xin(t); }
    if (!du) for (const g of this.goiCua([{ id: u.id, evo: u.evo, kn: [c] }]).g) TiengThu.tai(g).then(() => { for (const t of l) if (TiengThu.tho[t] !== undefined) TiengThu.xin(t); }, () => {});
    return !!du;
  },
  // kêu một tiếng ở mốc vừa tới. ben: bên nào của sân, -1 tới 1
  keu(x, ben, uu) {
    const n = TIENG_CANH.DO[x.ten]; if (!n) return; const g = Am.gio(), t = g + x.tre / 1e3 / TS; if (Math.abs(t - (this.cuoi[x.ten] == null ? -9 : this.cuoi[x.ten])) < .045) return; this.cuoi[x.ten] = t; if (!x.dau) this.cham = t;
    const i = this.xoay[x.ten] = ((this.xoay[x.ten] || 0) + 1) % n, b = Am.kho.get('tt c_' + x.ten + (i + 1)) || Am.kho.get('tt c_' + x.ten + '1'); if (!b) return;
    const nh = x.nh * (1 + (Math.random() - .5) * .05), dau = b.dau || 0, s = x.dau ? t : t - (b.moc || 0) / nh, bo = Math.max(0, g - s); if (dau + bo * nh > b.duration) return;
    Am.keu(b, { v: x.v * this.MUC * (this.L ? this.L.T.g : 1) * (.94 + Math.random() * .12), pan: ben, nhanh: nh, t: Math.max(s, g), tu: dau + bo * nh, vao: bo > .004 ? .004 : 0, vang: this.vang(x.ten), uu });
  },
  // cảnh vừa làm việc ten (đạo cụ id): tra bảng, mốc nào khớp thì kêu
  moc(ten, id, phia) {
    const L = this.L; if (!L || !Am.ac || Am.ac.state !== 'running' || !Am.mucTieng()) return;
    const mot = (k, c) => { const R = L.T.m[k]; if (R) for (const r of R) if (!r.tu || c >= r.tu && c <= r.den) for (const x of r.l) this.keu(x, phia == null ? L.ben * .7 : phia * .55, L.ult); };
    const c = L.dem[ten] = (L.dem[ten] || 0) + 1; mot(ten, c); if (id) { const k = ten + ':' + id; mot(k, L.dem[k] = (L.dem[k] || 0) + 1); }
    if (ten === 'ko' || ten === 'no' && c === 1) Am.nho(L.ult ? .3 : .5, L.ult ? .7 : .3, .014, .26);
  },
  an(f) { try { f(); } catch (e) { Am.ghiLoi('tiếng cảnh', e); } },
  // lớp đồ nghề của cảnh: bọc một lần, chỉ tính việc do cảnh gọi thẳng, không tính việc món này gọi món kia
  bocDo(m) {
    const P = Object.getPrototypeOf(m); if (!P || this.daMoc.has(P)) return; this.daMoc.add(P);
    for (const k of this.CUE) { const g = P[k]; if (typeof g !== 'function') continue; P[k] = function (...a) {
      const s = TC.sau; if (!s && TC.L) TC.an(() => {
        const o = a.find(x => x && typeof x === 'object' && x.u), ten = a.slice(0, 3).find(x => x != null && x !== '' && (typeof x !== 'object' && typeof x !== 'function' || x.u || Array.isArray(x))), id = typeof ten === 'string' && /^(hien|vat|nem|moc)$/.test(k) && /^[a-z]\w*$/.test(ten) ? ten : '';
        TC.moc(k, id, o ? TG.ben(o.u) / .42 : null);
        if (k === 'hat' && o && o.song !== false) { const q = a[1] || {}, cao = (q.cao || 1) / Math.max(1, o.to || 1); TC.keu({ ten: 'dat_phich', nh: .96 + Math.random() * .1, v: .5, tre: 2 * Math.sqrt(22 * cao) / 11 * 1e3 }, TG.ben(o.u) * 1.3, 0); } // bị hất lên thì lúc rơi xuống phải có tiếng
      });
      TC.sau = s + 1; try { return g.apply(this, a); } finally { TC.sau = s; }
    }; }
  },
  bocCanh(N, id) { const M = N.MUA && N.MUA[id]; if (!M) return; for (const k in M) { const f = M[k]; if (typeof f !== 'function' || this.daMoc.has(f)) continue; const g = function (m, ...a) { TC.an(() => TC.bocDo(m)); return f.call(this, m, ...a); }; this.daMoc.add(g); try { M[k] = g; } catch (e) {} } },
  noi(N) {
    const d = N.dienKN, m = N.mot, am = N.am;
    N.am = function (k) { if (TC.L && !TC.trongMot) TC.an(() => TC.moc(k)); return am.call(this, k); };
    N.mot = function (e, o) { if (TC.L) TC.an(() => { if (e.t === 'hit' || e.t === 'fx' || e.t === 'shield' || e.t === 'keo') TC.moc('@' + e.t, '', e.v ? TG.ben(e.v) / .42 : null); }); TC.trongMot++; try { return m.call(this, e, o); } finally { TC.trongMot--; } };
    const vao = N.vao; if (vao) N.vao = function (us, o) { if (this.xemThu) TC.an(() => { const u = (us || []).find(u => !u.side); if (u) TC.san([{ id: u.id, evo: u.evo }]); }); return vao.call(this, us, o); }; // màn xem trước chiêu: mở sẵn tiếng của con đang xem
    N.dienKN = function (e, s) {
      TC.an(() => { TC.bocCanh(N, e.u.id); TC.L = null; if (Am.ac && Am.ac.state === 'running' && Am.mucTieng() && TC.chieu(e.c) && TC.sanSang(e.c, e.u)) { const k = KN[e.c]; TC.L = { T: TC.doc(e.c), dem: {}, c: e.c, ult: !!k.ult, ben: TG.ben(e.u) }; } });
      const L = TC.L; let r; try { r = d.call(this, e, s); if (L) TC.an(() => TC.moc('0')); } catch (x) { TC.L = null; throw x; }
      const het = () => { if (TC.L === L) TC.L = null; }; if (r && r.then) r.then(het, het); return r;
    };
  },
};
Object.assign(TiengThu.TEP, TIENG_CANH.TEP); TiengThu.dung();
// tiếng cảnh đã trộn xong lúc dựng, không phủ thêm lớp chuông của dep
{ const dep = TiengThu.dep; TiengThu.dep = function (ten, b, m) { return ten.startsWith('c_') ? b : dep.call(this, ten, b, m); }; }
// TG nhường phần tiếng chiêu cho cảnh, chỉ giữ tiếng báo luật: hụt, chặn, chí mạng, khắc hệ, trạng thái, mà nhỏ hơn để không át tiếng thật
{
  const ra = TG.ra, trung = TG.trung, phu = TG.phu, dau = TG.dau, sanTran = TG.sanTran, truoc = TG.truoc, noi3d = TG.noi3d;
  TG.ra = function (e) { if (!(Am.t3 && TC.L && TC.L.c === e.c)) return ra.call(this, e); const d = KN[e.c]; this.L = { c: e.c, d, he: e.u.el, ky: null, t: Am.gio(), t3: 1, n: 0, da: {}, canh: 1 }; if (d.ult) Am.nho(.42, .9 / TS, .02, .4); };
  TG.dau = function (L, u) { if (L && L.canh) { L.xong = 1; return; } return dau.call(this, L, u); };
  TG.trung = function (e) {
    const L = this.L; if (!(L && L.canh)) return trung.call(this, e); const n = L.n++, v = e.v; if (e.mul === 0) { if (!n) this.f('khong', v, { den: 0, v: .8 }); return; }
    if (Math.abs(Am.gio() - TC.cham) > .07) TC.keu({ ten: 'dat_vo', nh: 1, v: .65 / (TC.L ? TC.L.T.g : 1), tre: 0 }, this.ben(v) * 1.3, 0); // máu trừ mà cảnh chưa có tiếng chạm nào sát lúc đó thì bù một cú
    if (!n) Am.nho(e.big || e.crit || e.mul > 1 ? .4 : .66, e.big || e.crit ? .5 : .24, .014, .24);
    if (!e.real && e.sh) this.f('do', v, { uu: 1, v: n ? .5 : .7 }); if (e.crit) this.f('chi', v, { tre: .03, uu: 1, pan: this.ben(v) * .58, v: n ? .42 : .58, vang: .5 }); if (e.mul > 1 && !L.da.khac) { L.da.khac = 1; this.f('khac', v, { tre: .06, uu: 1, pan: -this.ben(v) * .28, v: .5, vang: .45 }); }
  };
  TG.phu = function (ten, u, id) { const L = this.L; if (!(L && L.canh)) return phu.call(this, ten, u, id); if (L.da[id]) return; const sau = L.da.phu; L.da[id] = L.da.phu = 1; this.f(ten, u, { v: sau ? .4 : .55, tre: .1, vang: .4 }); };
  TG.sanTran = function (us) { sanTran.call(this, us); TC.an(() => TC.san(us)); };
  TG.truoc = function () { truoc.call(this); TC.an(() => { if (!Am.mucTieng()) return; const at = Math.min(S.clear, STAGES.length - 1); for (const g of TC.goiCua([...S.team.map(id => ({ id, evo: S.own[id].evo })), ...foesFor(at)]).g) TiengThu.tai(g).catch(() => {}); }); };
  TG.noi3d = function (N) { const moi = N && !N.coTieng; noi3d.call(this, N); if (moi) TC.an(() => TC.noi(N)); };
}
