// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[97532,"021e42a5"],"thu/chung1":[119698,"f88847b3"],"thu/chung2":[112360,"a22b1fb9"],"thu/chuoi":[143729,"dedc273d"],"thu/chuoi1":[146853,"b96512b2"],"thu/chuoi2":[141790,"65fb3630"],"thu/co":[92632,"2780e773"],"thu/co1":[114997,"3d3e75fd"],"thu/co2":[111532,"9a5b2865"],"thu/coc":[278345,"2c51f8d3"],"thu/coc1":[146449,"c62ce2f7"],"thu/coc2":[142687,"44359fd9"],"thu/coi":[119737,"d31d9da6"],"thu/coi1":[138190,"74dd7cdf"],"thu/coi2":[148031,"f8b2ac37"],"thu/cualo":[168979,"dee12eb5"],"thu/cualo1":[147101,"0dce70a9"],"thu/cualo2":[139436,"751f598a"],"thu/culi":[121448,"d42c4943"],"thu/culi1":[126873,"210c316a"],"thu/culi2":[124323,"b2a85c62"],"thu/de":[112639,"c26ec36c"],"thu/de1":[113937,"0d789b05"],"thu/de2":[115412,"06bcfe5a"],"thu/den":[75021,"389962e1"],"thu/den1":[89562,"28c7c63e"],"thu/den2":[79202,"7d983f28"],"thu/dieu":[136818,"0504218d"],"thu/dieu1":[144031,"d39ebafb"],"thu/dieu2":[138940,"e314590d"],"thu/gieng":[92657,"dfc70ed5"],"thu/heo":[234163,"6494e6b2"],"thu/heo1":[136535,"ad1cbb5b"],"thu/heo2":[135012,"a1b5fc9b"],"thu/kemdao":[74878,"e41dc4ef"],"thu/kemdao1":[80122,"6b563250"],"thu/kemdao2":[98373,"6a61da03"],"thu/lac":[105449,"8e9a6943"],"thu/lac1":[113541,"763e36f0"],"thu/lac2":[102720,"ab27f393"],"thu/loa":[89326,"db462370"],"thu/loa1":[114160,"8bfac237"],"thu/loa2":[110916,"18d3dfe1"],"thu/mang":[274344,"9d92fe08"],"thu/mang1":[131475,"fd4a693f"],"thu/mang2":[137308,"b61f8e86"],"thu/matna":[96438,"4602e653"],"thu/matna1":[119777,"d9d2ac75"],"thu/matna2":[113156,"304b6098"],"thu/mocau":[108606,"b3b89115"],"thu/mocau1":[107045,"550a8546"],"thu/mocau2":[110219,"cd91fc7e"],"thu/muc":[165288,"76798957"],"thu/muc1":[170499,"06806043"],"thu/muc2":[146659,"3f4397ee"],"thu/nghe":[227459,"6b5b032a"],"thu/nghe1":[129802,"4e3a61ec"],"thu/nghe2":[132861,"25cc0122"],"thu/ngheo":[126179,"6bc75d9c"],"thu/ngheo1":[124137,"541d8e94"],"thu/ngheo2":[124295,"d88edda3"],"thu/nieu":[192349,"33f3dab7"],"thu/nieu1":[134434,"7d9a9af2"],"thu/nieu2":[136176,"bc8054eb"],"thu/phich":[80390,"e1230df4"],"thu/phoi":[103275,"ded2bf56"],"thu/phongdat":[72637,"0f0af966"],"thu/phongdat1":[98559,"1739887c"],"thu/phongdat2":[89037,"048926b1"],"thu/roinuoc":[86450,"6b987c29"],"thu/roinuoc1":[102185,"54470047"],"thu/roinuoc2":[87798,"4bef5745"],"thu/rom":[102357,"727acd1f"],"thu/rua":[116832,"0eda72db"],"thu/rua1":[109747,"25afe257"],"thu/rua2":[119721,"fb42bafe"],"thu/sieuthuoc":[78438,"24c476cb"],"thu/sieuthuoc1":[95201,"332e1aaf"],"thu/sieuthuoc2":[91091,"ddc3cea0"],"thu/taudien":[86177,"80488ede"],"thu/taudien1":[94265,"2e770a19"],"thu/taudien2":[78422,"cecad0fe"],"thu/thoiloi":[122802,"91faab99"],"thu/thoiloi1":[127475,"b870c35e"],"thu/thoiloi2":[132584,"1c378e63"],"thu/thung":[100793,"d9b02990"],"thu/thung1":[100236,"b60ed1cb"],"thu/thung2":[116514,"f8de1ed8"],"thu/tivi":[103380,"2247486c"],"thu/trau":[107216,"e4956434"],"thu/trau1":[110785,"ea379352"],"thu/trau2":[125840,"ba727894"],"thu/vere":[85889,"c86bc787"],"thu/vere1":[103824,"469242b0"],"thu/vere2":[76442,"f143b3b5"],"thu/voi":[100386,"c872a35a"],"dc":[5478522,"d445e741"],"san/da":[255891,"63a9fc4c"],"san/suong":[237481,"4d5a3d09"],"san/nom":[244857,"3e4512e4"],"san/sam":[224384,"939be7e4"],"ma":[1695878,"4bfe3211"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
  goc: '3d/', da: new Set(), cu: new Set(), cho: new Map(), hang: [], M: null, loi: 0, gl: null, viec: Promise.resolve(), CHO: 20000,
  // máy có mở được WebGL2 không, thử một lần
  coGL() { if (this.gl === null) try { const g = mkCanvas(4, 4).getContext('webgl2'); this.gl = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { this.gl = false; } return this.gl; },
  // trận sắp vào có đánh 3D không
  duoc() { return S.opt.b3 !== 0 && this.loi < 2 && !!this.TEP.ma && this.coGL(); },
  // chữ nhỏ dưới nút bật tắt ở Cài đặt
  chu() { return !this.coGL() ? 'Máy này không mở được 3D' : this.loi > 1 ? 'Đang tắt vì tải mãi không được' : 'Tắt nếu máy nóng hoặc giật'; },

  // ---- các file 3D gọi vào đây ----
  // file tới nơi thì báo tên và mã. Bản cũ còn trong bộ nhớ đệm hoặc tới lần hai thì không dùng
  nhan(ten, ma) { const t = this.TEP[ten]; if (t && t[1] !== ma) { this.cu.add(ten); return false; } if (this.da.has(ten)) return false; this.da.add(ten); return true; },
  them(f) { if (this.M) f(this.M); else this.hang.push(f); },
  mo(M) { this.M = M; for (const f of this.hang.splice(0)) f(M); },

  // ---- tải ----
  tep(ten) {
    if (this.da.has(ten)) return Promise.resolve(); if (this.cho.has(ten)) return this.cho.get(ten);
    const thu = lan => new Promise((ok, hong) => { const s = document.createElement('script'); let h = 0; const xong = () => { clearTimeout(h); s.onload = s.onerror = null; if (s.remove) s.remove(); if (this.da.has(ten)) ok(); else hong(new Error('không tải được ' + ten)); }; h = setTimeout(xong, this.CHO); s.async = true; s.onload = s.onerror = xong; s.src = this.goc + ten + '.js' + (lan && this.cu.has(ten) ? '?v=' + this.TEP[ten][1] : ''); document.head.appendChild(s); });
    const p = thu(0).catch(() => thu(1)); this.cho.set(ten, p); const bo = () => this.cho.delete(ten); p.then(bo, bo); return p;
  },
  // cảnh 2D của trận ứng với sân nào: [sân, có phải ban đêm]
  sanCua(sc) { const m = /^(suong|nom|sam)(_d)?$/.exec(sc); return m ? [m[1], m[2] ? 1 : 0] : ['da', /_d$/.test(sc) ? 1 : 0]; },
  // những file một trận cần. Con nào chưa có bản nặn thì thôi, trong trận nó là hình đất cắt
  can(sc, units) { const s = 'san/' + this.sanCua(sc)[0], l = ['ma', this.TEP[s] ? s : 'san/da']; if (this.TEP.dc) l.push('dc'); for (const u of units) { const k = 'thu/' + u.id + (+u.evo || ''); if (this.TEP[k] && !l.includes(k)) l.push(k); } return l; },
  // tải đủ file rồi dựng sẵn mọi thứ cho trận f. bao(phần đã xong, 0 tới 1)
  async sanSang(f, bao) {
    const T = this.TEP, l = this.can(f.sc, f.tran && f.tran.dots ? [...f.b.units, ...f.tran.dots.flat()] : f.b.units), tong = l.reduce((a, k) => a + T[k][0], 0); let co = 0; const them = k => { co += T[k][0]; bao(co / tong * .8); };
    await Promise.all(l.map(k => this.tep(k).catch(e => { if (k.startsWith('thu/')) return; if (k !== 'ma' && k !== 'san/da') return this.tep('san/da'); throw e; }).then(() => them(k))));
    const v = this.viec.then(() => f.bo3 ? 0 : this.M.chuan(f, this.sanCua(f.sc), p => bao(.8 + p * .2))); this.viec = v.catch(() => {}); return v;
  },
  // lúc rảnh ở ngoài menu: tải trước file của trận kế tiếp, từng file một, chưa chạy gì nên không làm giật menu
  async truoc() {
    const n = navigator.connection; if (n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; if (!this.duoc()) return; const at = Math.min(S.clear, STAGES.length - 1), l = this.can(scOf(at), (() => { const f2 = foesFor(at); return [...S.team.map(id => ({ id, evo: S.own[id].evo })), ...f2, ...doiTruoc(S, at, f2).flat()]; })());
    for (const k of l) { if (this.da.has(k) || this.cho.has(k)) continue; if (scr.name === 'battle') return; await new Promise(ok => { const a = document.createElement('link'); a.rel = 'preload'; a.as = 'script'; a.href = this.goc + k + '.js'; a.onload = a.onerror = ok; document.head.appendChild(a); setTimeout(ok, 30000); }); }
  },
  rinh() { let n = 0; const h = setInterval(() => { try { if (S && S.team && S.team.length === 3 && scr.name !== 'title' && scr.name !== 'boot' && scr.name !== 'battle' && !document.hidden && ++n >= 3) { clearInterval(h); this.truoc().catch(() => {}); } } catch (e) { clearInterval(h); } }, 1200); },
};

// một trận mới: 3D được thì qua màn chờ, không thì vẫn là trận 2D cũ
function tranMoi(at) { const f = new Fight(at); if (Tran3D.duoc()) return new Cho3D(f); if (S.opt.b3 !== 0 && !Tran3D.noi && (!Tran3D.coGL() || Tran3D.loi > 1)) { Tran3D.noi = 1; setTimeout(() => toast(Tran3D.coGL() ? 'Phần 3D tải không được nên đánh 2D. Tải lại trang để thử lại' : 'Máy này không mở được 3D nên trận đánh 2D'), 700); } return f; }

// màn chờ: hai đội đứng sẵn hai bên, thanh nạp ở giữa. File có sẵn rồi thì chưa kịp hiện đã vào trận
class Cho3D {
  constructor(f) {
    this.name = 'battle'; this.f = f; this.at = f.at; this.t = 0; this.p = 0; this.d = 0; this.xg = 0;
    Tran3D.sanSang(f, p => { this.d = Math.max(this.d, p); nudge(400); }).then(() => { Tran3D.loi = 0; this.vao(); }, e => { console.warn('trận 3D', e); if (this.xg) return; Tran3D.loi++; if (e && e.gl) Tran3D.gl = false; this.vao(e && e.gl ? 'Máy không mở được 3D, trận này đánh 2D' : 'Chưa tải được phần 3D, trận này đánh 2D'); });
  }
  // vào trận: màn lá đang khép dở thì đổi luôn đích, còn đang ở màn chờ thì khép lá lần nữa
  vao(loi) { if (this.xg) return; this.xg = 1; if (loi) toast(loi); if (trans && !trans.done && trans.next === this) trans.next = this.f; else if (scr === this) go(this.f); }
  bo(x) { if (this.xg) return; this.xg = 1; this.f.bo3 = 1; go(x); }
  danh2D() { this.bo(this.f); }
  draw(dt) {
    this.t += dt; nudge(300); this.p += (Math.max(this.d, .06 + .06 * Math.min(1, this.t / 2500)) - this.p) * Math.min(1, dt / 180); drawScene(G, this.f.sc, 0, 0, W, H); G.fillStyle = 'rgba(12,30,38,.62)'; G.fillRect(0, 0, W, H); const L = this.f.b.units, y = H * .4, z = Math.min(76, W * .085), cy = y - z / 2;
    tx(this.f.st.ten + (this.f.tr.kieu === 'dem' ? ' ban đêm' : ''), W / 2, H * .17, 26, PAPER, { f: 'd', al: 'center', out: INK, max: W - 120 });
    for (const u of L) { const s = u.side ? 1 : -1, k = clamp((this.t - 60 * u.i) / 260, 0, 1), to = u.boss ? 1.3 : 1, b = z * to, x = W / 2 + s * (46 + z / 2 + (L.filter(v => v.side === u.side).length > 1 ? u.i : 0) * (z + 10)) - b / 2; G.save(); G.globalAlpha = k; mat(u.id, u.evo, x, cy - (b - z) / 2 + (1 - EASE.back(k)) * 18 + (calm() ? 0 : Math.sin(this.t * .004 + u.i * 1.6 + u.side) * 2), b); G.restore(); }
    tx('gặp', W / 2, y, 17, '#ffe9a3', { f: 'd', al: 'center', out: INK }); const w = Math.min(330, W * .5), x = (W - w) / 2, q = H * .62; bar(x, q, w, 16, clamp(this.p, 0, 1), GOLD); tx(this.d < .8 ? 'Đang chuyển thú và sân tới' : 'Đang bày sân', W / 2, q + 32, 13.5, '#dfeeee', { al: 'center', f: 'b' });
    ibtn('bk', 9, 6, 32, 'la-chay', () => this.bo(veScr(this.at))); if (this.t > 2600) btn('c2d', W / 2 - 80, H - 58, 160, 42, 'Đánh 2D luôn', () => this.danh2D(), { size: 14.5, c: '#2b6a78' });
  }
}
Tran3D.rinh();
