// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[99064,"4033b687"],"thu/chung1":[121230,"c7ee6af5"],"thu/chung2":[113892,"37db01aa"],"thu/chuoi":[144290,"b19eb1ce"],"thu/chuoi1":[147414,"4bcbc399"],"thu/chuoi2":[142351,"eb62fc77"],"thu/co":[92721,"63f56429"],"thu/co1":[115089,"de13be74"],"thu/co2":[111621,"1e3c7d9e"],"thu/coc":[279777,"663a1ba2"],"thu/coc1":[147881,"5796923b"],"thu/coc2":[144119,"6fd27586"],"thu/coi":[121658,"b35f039a"],"thu/coi1":[140111,"11f5397f"],"thu/coi2":[149952,"62118596"],"thu/cualo":[169460,"bc0ecae7"],"thu/cualo1":[147582,"e0e6ac4d"],"thu/cualo2":[139917,"fbbbe651"],"thu/culi":[122089,"e7cca666"],"thu/culi1":[127511,"92e25b2c"],"thu/culi2":[124961,"81df07e5"],"thu/de":[113095,"56b92e1e"],"thu/de1":[114393,"ef737f2f"],"thu/de2":[115868,"3484070c"],"thu/den":[75173,"cd41d764"],"thu/den1":[89714,"6142cbef"],"thu/den2":[79354,"602750a7"],"thu/dieu":[136977,"0bc7b676"],"thu/dieu1":[144190,"d7494dd0"],"thu/dieu2":[139099,"ee2c0620"],"thu/gieng":[92735,"b7a07191"],"thu/heo":[235862,"8b70ec1d"],"thu/heo1":[138234,"4b5e41fe"],"thu/heo2":[136711,"c8cc1ea0"],"thu/kemdao":[75085,"81859019"],"thu/kemdao1":[80326,"a08b1c9c"],"thu/kemdao2":[98580,"5726fe50"],"thu/lac":[105654,"977f4a96"],"thu/lac1":[113746,"1f679fa9"],"thu/lac2":[102925,"6a0579b2"],"thu/loa":[89465,"227a0342"],"thu/loa1":[114299,"ec941474"],"thu/loa2":[111055,"79e22d2d"],"thu/mang":[274452,"d3ebeb21"],"thu/mang1":[131583,"200435f6"],"thu/mang2":[137416,"91893d61"],"thu/matna":[96701,"881cfdfe"],"thu/matna1":[120040,"c69e1fff"],"thu/matna2":[113419,"0feabeb1"],"thu/mocau":[108808,"c81df692"],"thu/mocau1":[107247,"fcea48c2"],"thu/mocau2":[110421,"eaaad6ad"],"thu/muc":[166503,"c3c09937"],"thu/muc1":[171714,"1f78c42f"],"thu/muc2":[147874,"fca54d6a"],"thu/nghe":[227561,"33469e44"],"thu/nghe1":[129901,"10a12dc5"],"thu/nghe2":[132963,"cbeefc27"],"thu/ngheo":[126249,"bfb040ce"],"thu/ngheo1":[124207,"9a71d35a"],"thu/ngheo2":[124368,"ce791963"],"thu/nieu":[192536,"d522f127"],"thu/nieu1":[134621,"b7d65add"],"thu/nieu2":[136363,"00a02449"],"thu/phich":[80442,"86e567f6"],"thu/phoi":[103353,"9c7e94a5"],"thu/phongdat":[72577,"72befa89"],"thu/phongdat1":[98499,"bab48250"],"thu/phongdat2":[88977,"e158852d"],"thu/roinuoc":[86629,"b0a672b3"],"thu/roinuoc1":[102364,"a8e29695"],"thu/roinuoc2":[87977,"ac07fcef"],"thu/rom":[101858,"3e4f8e6c"],"thu/rua":[117080,"75e8ab08"],"thu/rua1":[109995,"39957dbf"],"thu/rua2":[119969,"7b2ce6af"],"thu/sieuthuoc":[78687,"306cb310"],"thu/sieuthuoc1":[95450,"d439038d"],"thu/sieuthuoc2":[91340,"e3117f0d"],"thu/taudien":[88111,"4008078d"],"thu/taudien1":[96199,"26ffb372"],"thu/taudien2":[80356,"0e38a7cd"],"thu/thoiloi":[122915,"6539e6de"],"thu/thoiloi1":[127588,"c4f059f8"],"thu/thoiloi2":[132697,"27b9c147"],"thu/thung":[100926,"6473e32b"],"thu/thung1":[100369,"c55e08b0"],"thu/thung2":[116647,"bb51975c"],"thu/tivi":[103432,"6d34b5ea"],"thu/trau":[107841,"78175a4d"],"thu/trau1":[111410,"0cb2a74c"],"thu/trau2":[126465,"4b068a03"],"thu/vere":[87125,"7a07abed"],"thu/vere1":[105060,"3e13c237"],"thu/vere2":[77678,"1241139b"],"thu/voi":[100466,"12d6f46c"],"dc":[5478547,"13b78b63"],"san/da":[255900,"20a7bfc7"],"san/suong":[237514,"2b8310bd"],"san/nom":[244895,"2d15dc07"],"san/sam":[224439,"3fa36431"],"ma":[1858382,"38ce48fe"],"dao":[1022394,"8ff71953"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
