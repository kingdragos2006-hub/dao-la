// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[77770,"dd317c43"],"thu/chung1":[99940,"9652df4c"],"thu/chung2":[92602,"ef5eb175"],"thu/chuoi":[105613,"9ddfc537"],"thu/chuoi1":[108735,"4353c4d0"],"thu/chuoi2":[103674,"7e95686e"],"thu/co":[71756,"796345bd"],"thu/co1":[94119,"bf3686ec"],"thu/co2":[90652,"3d464d97"],"thu/coc":[249833,"05270e60"],"thu/coc1":[117937,"704be263"],"thu/coc2":[114175,"6e678d0b"],"thu/coi":[92813,"a4a3787b"],"thu/coi1":[111268,"33b9ff90"],"thu/coi2":[101248,"450858ad"],"thu/cualo":[256965,"66b9ce1b"],"thu/cualo1":[123690,"20f05522"],"thu/cualo2":[116916,"b2d8d215"],"thu/culi":[101722,"05d0ceb9"],"thu/culi1":[107148,"2738dab2"],"thu/culi2":[104598,"0ac4aca9"],"thu/de":[97482,"9b440701"],"thu/de1":[98883,"f04d8771"],"thu/de2":[100197,"cdfc1791"],"thu/den":[54212,"389d261b"],"thu/den1":[68760,"e94d7ea9"],"thu/den2":[58397,"5c5f78bf"],"thu/dieu":[94914,"0a1c2ed3"],"thu/dieu1":[102127,"004f8302"],"thu/dieu2":[97036,"485d3dd5"],"thu/gieng":[82497,"1ad274a4"],"thu/heo":[214569,"fcd1b4bd"],"thu/heo1":[116943,"e111a2b3"],"thu/heo2":[115424,"dded11c8"],"thu/lac":[81128,"008998b4"],"thu/lac1":[89222,"22e85506"],"thu/lac2":[78394,"3c1e7a78"],"thu/loa":[53268,"bc3d17a8"],"thu/loa1":[78100,"e68831d7"],"thu/loa2":[74856,"bf0c8a3c"],"thu/mang":[255787,"2d4c7ec0"],"thu/mang1":[112924,"c0383f95"],"thu/mang2":[118757,"72134112"],"thu/mocau":[82406,"a9d9c084"],"thu/mocau1":[80843,"582c9f95"],"thu/mocau2":[84019,"39b59060"],"thu/muc":[81600,"bd5ac94d"],"thu/muc1":[86811,"e87b74ef"],"thu/muc2":[61901,"f417cd11"],"thu/nghe":[210201,"2d28a5e9"],"thu/nghe1":[112546,"9e3fd242"],"thu/nghe2":[115606,"646ac666"],"thu/ngheo":[103000,"a271926e"],"thu/ngheo1":[100960,"a902160a"],"thu/ngheo2":[101118,"78c176d1"],"thu/nieu":[167168,"75d1924e"],"thu/nieu1":[109253,"abb314cb"],"thu/nieu2":[110994,"2232ef96"],"thu/phich":[72048,"1dd6e564"],"thu/phoi":[90095,"1a473d0e"],"thu/rom":[88942,"c0dd9cb3"],"thu/rua":[95743,"01c4afd4"],"thu/rua1":[88659,"aa5fbb24"],"thu/rua2":[98638,"f3c11b93"],"thu/thoiloi":[101433,"6f8503af"],"thu/thoiloi1":[106105,"8cc1232a"],"thu/thoiloi2":[111214,"35e19179"],"thu/thung":[68857,"2041727c"],"thu/thung1":[68302,"edf57a06"],"thu/thung2":[84578,"936c0360"],"thu/tivi":[92568,"d12951fb"],"thu/trau":[82131,"e5882fef"],"thu/trau1":[85702,"8927b456"],"thu/trau2":[100754,"22399af5"],"thu/vere":[68100,"2fb4a07f"],"thu/vere1":[86042,"522035ff"],"thu/vere2":[58655,"a08546d2"],"thu/voi":[86724,"935b685e"],"san/da":[255856,"83c33663"],"san/suong":[237212,"d500aeed"],"san/nom":[244621,"a16ec7a7"],"san/sam":[224014,"0850c4ae"],"ma":[966310,"73c8fa8f"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
  can(sc, units) { const s = 'san/' + this.sanCua(sc)[0], l = ['ma', this.TEP[s] ? s : 'san/da']; for (const u of units) { const k = 'thu/' + u.id + (+u.evo || ''); if (this.TEP[k] && !l.includes(k)) l.push(k); } return l; },
  // tải đủ file rồi dựng sẵn mọi thứ cho trận f. bao(phần đã xong, 0 tới 1)
  async sanSang(f, bao) {
    const T = this.TEP, l = this.can(f.sc, f.b.units), tong = l.reduce((a, k) => a + T[k][0], 0); let co = 0; const them = k => { co += T[k][0]; bao(co / tong * .8); };
    await Promise.all(l.map(k => this.tep(k).catch(e => { if (k.startsWith('thu/')) return; if (k !== 'ma' && k !== 'san/da') return this.tep('san/da'); throw e; }).then(() => them(k))));
    const v = this.viec.then(() => f.bo3 ? 0 : this.M.chuan(f, this.sanCua(f.sc), p => bao(.8 + p * .2))); this.viec = v.catch(() => {}); return v;
  },
  // lúc rảnh ở ngoài menu: tải trước file của trận kế tiếp, từng file một, chưa chạy gì nên không làm giật menu
  async truoc() {
    const n = navigator.connection; if (n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; if (!this.duoc()) return; const at = Math.min(S.clear, STAGES.length - 1), l = this.can(scOf(at), [...S.team.map(id => ({ id, evo: S.own[id].evo })), ...foesFor(at)]);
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
