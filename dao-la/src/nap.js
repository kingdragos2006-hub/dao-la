// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[99053,"6b87d581"],"thu/chung1":[121219,"cc940438"],"thu/chung2":[113881,"970050c8"],"thu/chuoi":[143574,"32c14be1"],"thu/chuoi1":[146698,"ee8912b2"],"thu/chuoi2":[141635,"473cd0dc"],"thu/co":[92710,"ad3a6b0e"],"thu/co1":[115078,"a15dc132"],"thu/co2":[111610,"6e668216"],"thu/coc":[279838,"0ecf88f3"],"thu/coc1":[147942,"9d55ff4b"],"thu/coc2":[144180,"d9efcd55"],"thu/coi":[121664,"5e23d92c"],"thu/coi1":[140117,"2bd61e2e"],"thu/coi2":[149958,"206409b0"],"thu/cualo":[169437,"9e1a7e6f"],"thu/cualo1":[147559,"eb7e42d0"],"thu/cualo2":[139894,"83f9d4b1"],"thu/culi":[122089,"e7cca666"],"thu/culi1":[127511,"92e25b2c"],"thu/culi2":[124961,"81df07e5"],"thu/de":[112933,"b3a9a1e5"],"thu/de1":[114231,"71b8ee23"],"thu/de2":[115706,"50416522"],"thu/den":[80970,"114133b2"],"thu/den1":[95508,"2b4b9ff0"],"thu/den2":[85148,"f294b7fa"],"thu/dieu":[136987,"b07b9880"],"thu/dieu1":[144200,"24d4fa97"],"thu/dieu2":[139109,"1fcb68b3"],"thu/gieng":[92793,"a6288535"],"thu/heo":[235803,"ef1410d2"],"thu/heo1":[138175,"fb503930"],"thu/heo2":[136652,"fb7454a8"],"thu/kemdao":[75085,"b97fc06d"],"thu/kemdao1":[80326,"c52bc52f"],"thu/kemdao2":[98580,"98efba81"],"thu/lac":[113203,"4aa35fed"],"thu/lac1":[121295,"60656512"],"thu/lac2":[110474,"91172c09"],"thu/loa":[88738,"688f636c"],"thu/loa1":[113572,"b5f2aa2e"],"thu/loa2":[110328,"c6021060"],"thu/mang":[274440,"3477852f"],"thu/mang1":[131571,"06c175b1"],"thu/mang2":[137404,"486ea856"],"thu/matna":[96967,"f46d8278"],"thu/matna1":[120306,"993e21a6"],"thu/matna2":[113685,"b359d562"],"thu/mocau":[108808,"c81df692"],"thu/mocau1":[107247,"fcea48c2"],"thu/mocau2":[110421,"eaaad6ad"],"thu/muc":[165473,"ad8804c8"],"thu/muc1":[170684,"bd34b52b"],"thu/muc2":[146844,"785a2204"],"thu/nghe":[227605,"7e8b4673"],"thu/nghe1":[129945,"4ac02010"],"thu/nghe2":[133007,"c669dd6c"],"thu/ngheo":[126249,"bfb040ce"],"thu/ngheo1":[124207,"9a71d35a"],"thu/ngheo2":[124368,"ce791963"],"thu/nieu":[194397,"645a1ae1"],"thu/nieu1":[136482,"db139fbe"],"thu/nieu2":[138224,"ab6fd4ed"],"thu/phich":[80442,"86e567f6"],"thu/phoi":[103353,"9c7e94a5"],"thu/phongdat":[72581,"bb0262a4"],"thu/phongdat1":[98503,"bc73365e"],"thu/phongdat2":[88981,"ba8b16bd"],"thu/roinuoc":[86582,"091a8243"],"thu/roinuoc1":[102317,"d0d07feb"],"thu/roinuoc2":[161596,"5aabe5a0"],"thu/rom":[101861,"2d5915da"],"thu/rua":[117097,"1aa4d2bb"],"thu/rua1":[110012,"ffe8ad45"],"thu/rua2":[119986,"fb8ab6f3"],"thu/sieuthuoc":[78690,"c0fc4380"],"thu/sieuthuoc1":[95453,"5a3f03b3"],"thu/sieuthuoc2":[91343,"b9946ec7"],"thu/taudien":[88172,"2ec000c8"],"thu/taudien1":[96260,"002cbdbf"],"thu/taudien2":[80417,"118d754e"],"thu/thoiloi":[123185,"b8104f9c"],"thu/thoiloi1":[127858,"61d8ca81"],"thu/thoiloi2":[132967,"e4497229"],"thu/thung":[101776,"d3c4ef5d"],"thu/thung1":[101219,"50e07816"],"thu/thung2":[117497,"f6effca2"],"thu/tivi":[103432,"6d34b5ea"],"thu/trau":[115469,"4098193b"],"thu/trau1":[119038,"1eeb075f"],"thu/trau2":[134093,"e120e26c"],"thu/vere":[87294,"69b7bc90"],"thu/vere1":[105229,"6c6c42da"],"thu/vere2":[77847,"dc79f00f"],"thu/voi":[100466,"12d6f46c"],"dc":[5902419,"afe1a23a"],"san/da":[255900,"20a7bfc7"],"san/suong":[237514,"2b8310bd"],"san/nom":[244900,"f4d6624d"],"san/sam":[228455,"3ef1af1d"],"ma":[1962442,"1864ab2a"],"dao":[1665630,"3f85c896"],"troi":[111320,"28bd8d25"],"cay":[123309,"07ff722d"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
