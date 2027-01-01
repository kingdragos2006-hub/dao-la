// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[90297,"9bbe088d"],"thu/chung1":[112463,"074feee7"],"thu/chung2":[105125,"4e70bea6"],"thu/chuoi":[119366,"a3f01ec9"],"thu/chuoi1":[122490,"2a768472"],"thu/chuoi2":[117427,"0f242d00"],"thu/co":[81546,"3e3919b3"],"thu/co1":[103909,"f3a213fc"],"thu/co2":[100444,"8b1d0214"],"thu/coc":[266531,"28accbaa"],"thu/coc1":[134633,"d1aa6227"],"thu/coc2":[130873,"72dde382"],"thu/coi":[105379,"87c980cd"],"thu/coi1":[123830,"57ef1e72"],"thu/coi2":[113812,"c99d6dda"],"thu/cualo":[187699,"9056d74b"],"thu/cualo1":[148183,"ae84f6c9"],"thu/cualo2":[135597,"6497b81e"],"thu/culi":[116098,"59cd9d54"],"thu/culi1":[121525,"36878165"],"thu/culi2":[118975,"422bff50"],"thu/de":[107757,"225b3389"],"thu/de1":[109158,"70ce1b37"],"thu/de2":[110470,"3a9fee5c"],"thu/den":[66833,"57bb8f66"],"thu/den1":[81376,"87fcebf9"],"thu/den2":[71016,"b9592c67"],"thu/dieu":[132949,"28c19a9d"],"thu/dieu1":[140160,"dbbb7429"],"thu/dieu2":[135071,"ce34ac62"],"thu/gieng":[88745,"c5df1338"],"thu/heo":[225682,"bfa4bde5"],"thu/heo1":[128054,"e5a807b1"],"thu/heo2":[126531,"b81a03e0"],"thu/kemdao":[55008,"c62a7c86"],"thu/kemdao1":[60927,"c96dcc8c"],"thu/kemdao2":[79486,"5e502ea6"],"thu/lac":[90681,"084659ad"],"thu/lac1":[98773,"b827d8a4"],"thu/lac2":[87952,"a9594100"],"thu/loa":[69194,"779a3628"],"thu/loa1":[94028,"9ec46611"],"thu/loa2":[90784,"c3a162ef"],"thu/mang":[270418,"29d82328"],"thu/mang1":[127549,"5323bead"],"thu/mang2":[133382,"920f8b4c"],"thu/matna":[73150,"4eadfde1"],"thu/matna1":[93403,"1418cb80"],"thu/matna2":[88882,"68bbc16f"],"thu/mocau":[94339,"6e7a5146"],"thu/mocau1":[92778,"f05c183e"],"thu/mocau2":[95952,"0f99289b"],"thu/muc":[150953,"c3863ddd"],"thu/muc1":[156164,"9e703f8a"],"thu/muc2":[131257,"a87c0ece"],"thu/nghe":[221690,"8d57725f"],"thu/nghe1":[124035,"1785822a"],"thu/nghe2":[127092,"aa3c39b5"],"thu/ngheo":[119393,"d00aba59"],"thu/ngheo1":[117351,"640c8916"],"thu/ngheo2":[117509,"d25ac8fe"],"thu/nieu":[181529,"f814485f"],"thu/nieu1":[123614,"b6d9c035"],"thu/nieu2":[125355,"8bc884b2"],"thu/phich":[76829,"37d60189"],"thu/phoi":[93418,"25f909c1"],"thu/phongdat":[59292,"c48bd07d"],"thu/phongdat1":[85212,"52d20ef5"],"thu/phongdat2":[75690,"7d213faa"],"thu/roinuoc":[74912,"4b29204a"],"thu/roinuoc1":[90644,"f214c098"],"thu/roinuoc2":[76260,"c7447718"],"thu/rom":[95687,"ca1e54c0"],"thu/rua":[108185,"5f939027"],"thu/rua1":[101102,"5d6ae702"],"thu/rua2":[111076,"69bd7619"],"thu/sieuthuoc":[57300,"9b981363"],"thu/sieuthuoc1":[74902,"4279cd7d"],"thu/sieuthuoc2":[70908,"6b767093"],"thu/taudien":[74042,"7436bf27"],"thu/taudien1":[82134,"87b11eb1"],"thu/taudien2":[66289,"0ce89cb7"],"thu/thoiloi":[122186,"40a078d5"],"thu/thoiloi1":[126856,"0528efad"],"thu/thoiloi2":[131968,"0850bdf2"],"thu/thung":[93636,"0a27b241"],"thu/thung1":[93077,"defd776b"],"thu/thung2":[109355,"fbc16f21"],"thu/tivi":[98201,"aae0fef1"],"thu/trau":[94572,"c62a1985"],"thu/trau1":[98139,"e9e00aba"],"thu/trau2":[113196,"7643eaee"],"thu/vere":[83906,"45ce1e9c"],"thu/vere1":[101841,"9e6647a4"],"thu/vere2":[74459,"31dd3872"],"thu/voi":[91949,"3d3b1611"],"dc":[2685927,"b37717d2"],"san/da":[255875,"84b17205"],"san/suong":[237419,"671e7db1"],"san/nom":[244800,"fb0d788b"],"san/sam":[224272,"eb51d367"],"ma":[1637322,"68cd5eda"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
