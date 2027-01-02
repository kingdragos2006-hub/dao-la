// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[99053,"6b87d581"],"thu/chung1":[121219,"cc940438"],"thu/chung2":[113881,"970050c8"],"thu/chuoi":[143574,"32c14be1"],"thu/chuoi1":[146698,"ee8912b2"],"thu/chuoi2":[141635,"473cd0dc"],"thu/co":[92710,"ad3a6b0e"],"thu/co1":[115078,"a15dc132"],"thu/co2":[111610,"6e668216"],"thu/coc":[279838,"0ecf88f3"],"thu/coc1":[147942,"9d55ff4b"],"thu/coc2":[144180,"d9efcd55"],"thu/coi":[121664,"5e23d92c"],"thu/coi1":[140117,"2bd61e2e"],"thu/coi2":[149958,"206409b0"],"thu/cualo":[169437,"9e1a7e6f"],"thu/cualo1":[147559,"eb7e42d0"],"thu/cualo2":[139894,"83f9d4b1"],"thu/culi":[122089,"e7cca666"],"thu/culi1":[127511,"92e25b2c"],"thu/culi2":[124961,"81df07e5"],"thu/de":[112933,"b3a9a1e5"],"thu/de1":[114231,"71b8ee23"],"thu/de2":[115706,"50416522"],"thu/den":[80994,"71e65c89"],"thu/den1":[95532,"369fa076"],"thu/den2":[85172,"c0f37330"],"thu/dieu":[136987,"b07b9880"],"thu/dieu1":[144200,"24d4fa97"],"thu/dieu2":[139109,"1fcb68b3"],"thu/gieng":[92793,"a6288535"],"thu/heo":[235803,"ef1410d2"],"thu/heo1":[138175,"fb503930"],"thu/heo2":[136652,"fb7454a8"],"thu/kemdao":[75116,"1a5fc7da"],"thu/kemdao1":[80357,"5066a36f"],"thu/kemdao2":[98611,"f5b52099"],"thu/lac":[113322,"f7e23536"],"thu/lac1":[121414,"34854da6"],"thu/lac2":[110593,"101bebc4"],"thu/loa":[88738,"688f636c"],"thu/loa1":[113572,"b5f2aa2e"],"thu/loa2":[110328,"c6021060"],"thu/mang":[274444,"128346d9"],"thu/mang1":[131575,"c73eea50"],"thu/mang2":[137408,"1e2acee0"],"thu/matna":[116539,"6b1bc484"],"thu/matna1":[139880,"80a31184"],"thu/matna2":[133258,"661da202"],"thu/mocau":[108809,"c5777338"],"thu/mocau1":[107248,"ef4b4e89"],"thu/mocau2":[110422,"5b238b2a"],"thu/muc":[165473,"7adab6e9"],"thu/muc1":[170684,"37c66c27"],"thu/muc2":[146844,"1b9bd05b"],"thu/nghe":[227719,"d2f832c4"],"thu/nghe1":[130059,"ca7e9096"],"thu/nghe2":[133121,"57c5b108"],"thu/ngheo":[126375,"3259b6c6"],"thu/ngheo1":[124333,"ce07a386"],"thu/ngheo2":[124494,"604a3705"],"thu/nieu":[194397,"645a1ae1"],"thu/nieu1":[136482,"db139fbe"],"thu/nieu2":[138224,"ab6fd4ed"],"thu/phich":[80442,"86e567f6"],"thu/phoi":[103353,"9c7e94a5"],"thu/phongdat":[72581,"bb0262a4"],"thu/phongdat1":[98503,"bc73365e"],"thu/phongdat2":[88981,"ba8b16bd"],"thu/roinuoc":[86582,"091a8243"],"thu/roinuoc1":[102317,"d0d07feb"],"thu/roinuoc2":[161596,"5aabe5a0"],"thu/rom":[101861,"2d5915da"],"thu/rua":[117063,"42b64ac6"],"thu/rua1":[109978,"c50ceb6f"],"thu/rua2":[119952,"3249698f"],"thu/sieuthuoc":[78690,"c0fc4380"],"thu/sieuthuoc1":[95453,"5a3f03b3"],"thu/sieuthuoc2":[91343,"b9946ec7"],"thu/taudien":[88172,"2ec000c8"],"thu/taudien1":[96260,"002cbdbf"],"thu/taudien2":[80417,"118d754e"],"thu/thoiloi":[123185,"b8104f9c"],"thu/thoiloi1":[127858,"61d8ca81"],"thu/thoiloi2":[132967,"e4497229"],"thu/thung":[101813,"1e5706a6"],"thu/thung1":[101256,"0b4db7e5"],"thu/thung2":[117534,"bf183ae3"],"thu/tivi":[103432,"6d34b5ea"],"thu/trau":[115469,"4098193b"],"thu/trau1":[119038,"1eeb075f"],"thu/trau2":[134093,"e120e26c"],"thu/vere":[87294,"69b7bc90"],"thu/vere1":[105229,"6c6c42da"],"thu/vere2":[77847,"dc79f00f"],"thu/voi":[100466,"12d6f46c"],"san/da":[255900,"20a7bfc7"],"san/suong":[237514,"2b8310bd"],"san/nom":[244900,"f4d6624d"],"san/sam":[228764,"5a8094ef"],"ma":[1679523,"8f99cb19"],"dao":[1666476,"e11aee5f"],"troi":[189731,"45ea6472"],"cay":[138277,"a85d96ce"],"tet":[50787,"62deb36e"],"dc/b_am":[58030,"802fec17"],"dc/b_duoc":[60571,"4c0b66e5"],"dc/b_khanh":[104894,"0f4a2e1c"],"dc/b_kieu":[138765,"343d601d"],"dc/b_mo":[134961,"176bb84b"],"dc/chung":[89110,"5da34a82"],"dc/chung_":[15737,"700af677"],"dc/chuoi":[167607,"baf9a402"],"dc/co":[148701,"e5d2d0ee"],"dc/coc":[194230,"28bb0dbf"],"dc/coi":[79975,"8dff9dad"],"dc/cualo":[70390,"627d1e55"],"dc/culi":[62667,"b1f93494"],"dc/de":[201663,"74d3f7ad"],"dc/den":[173812,"ddb7af3f"],"dc/dieu":[76099,"a7814342"],"dc/gieng":[5468,"c7abbc45"],"dc/heo":[22926,"ca5d64db"],"dc/k_buitre_dem":[49446,"0d3d0ae6"],"dc/k_caycau_dem":[53125,"4de775fc"],"dc/k_chongtre":[26568,"296d290a"],"dc/k_khungcong":[47274,"28d061a5"],"dc/k_long":[35213,"a6e8252e"],"dc/k_nhatranh_dem":[26317,"2a3cec78"],"dc/k_rongdau":[122725,"baccabd5"],"dc/k_trang":[21762,"6b45022b"],"dc/kemdao":[181491,"fbfb29a9"],"dc/lac":[175643,"d8a7bb5d"],"dc/le_":[972311,"3a71e226"],"dc/loa":[261148,"c491054c"],"dc/luat_":[45095,"7098b45c"],"dc/mang":[110907,"b38e5d97"],"dc/matna":[306973,"a793e1dc"],"dc/mocau":[222676,"8cb06211"],"dc/muc":[298483,"8999816a"],"dc/nghe":[100658,"8705f27b"],"dc/ngheo":[61114,"968db6d3"],"dc/nieu":[120827,"cfbcd99b"],"dc/phich":[16776,"7d81b699"],"dc/phoi":[57669,"1156ebfa"],"dc/phongdat":[129364,"e8be23c3"],"dc/q_bong":[117062,"59b73986"],"dc/q_chao":[86634,"120a4aab"],"dc/q_che":[59765,"0db31e9e"],"dc/q_khoai":[55331,"2d98a139"],"dc/q_nha":[52771,"7088df34"],"dc/q_omai":[78410,"d1f33b08"],"dc/q_ot":[107950,"3b73b4ee"],"dc/q_voi":[37867,"7a560151"],"dc/roinuoc":[179810,"20a5a3f2"],"dc/rom":[252437,"2a4f4986"],"dc/rua":[81381,"bea54c77"],"dc/sieuthuoc":[140790,"b621b261"],"dc/taudien":[176429,"23f34956"],"dc/thoiloi":[11031,"11636d57"],"dc/thung":[240758,"e4666301"],"dc/tivi":[59433,"0857e2a4"],"dc/trau":[188545,"da193a30"],"dc/vere":[288801,"957a6afd"],"dc/voi":[26561,"cc812cfd"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
  KEM: {"b_am":["k_chongtre"],"b_kieu":["k_long"],"coc":["k_khungcong","k_trang"],"coi":["k_buitre_dem","k_caycau_dem","k_nhatranh_dem","k_trang"],"den":["k_buitre_dem","k_caycau_dem","k_long","k_nhatranh_dem","k_trang"],"gieng":["k_buitre_dem","k_caycau_dem","k_nhatranh_dem","k_trang"],"loa":["k_trang"],"matna":["k_buitre_dem","k_caycau_dem","k_long","k_nhatranh_dem","k_rongdau","k_trang"],"muc":["k_rongdau","k_trang"],"nghe":["k_khungcong"],"q_chao":["k_chongtre"],"q_che":["k_chongtre"],"q_omai":["k_chongtre"],"q_voi":["k_chongtre"],"trau":["k_trang"],"vere":["k_trang"]}, // chủ nào cần kèm gói đạo cụ dùng chung nào, build_ghep.py điền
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
  // gói đạo cụ của từng chủ: con thú, món Hành trang, 'luat_' là đồ bày theo luật sân, 'chung_' ai cũng cần
  goiDC(chu) { const l = []; for (const c of ['chung_', ...chu]) for (const k of [c, ...this.KEM[c] || []]) { const t = 'dc/' + k; if (this.TEP[t] && !l.includes(t)) l.push(t); } return l; },
  LUAT_DC: new Set(['Trống hội', 'Đêm hội']), // luật khác thì đồ trong sân nằm ở troi.js
  can(sc, units, luat) { const s = 'san/' + this.sanCua(sc)[0], l = ['ma', this.TEP[s] ? s : 'san/da']; for (const u of units) { const k = 'thu/' + u.id + (+u.evo || ''); if (this.TEP[k] && !l.includes(k)) l.push(k); } return [...l, ...this.goiDC([...units.map(u => u.id), ...luat && this.LUAT_DC.has(luat.ten) ? ['luat_'] : []])]; },
  // chưa cần ngay lúc mở màn thì để trận bắt đầu rồi mới tải dần, từng file một: quái đợt sau, quà và bảo vật hai bên, đồ Tết bày quanh sân
  sau(units, qua) { const l = []; if (this.TEP.troi) l.push('troi'); for (const u of units) { const k = 'thu/' + u.id + (+u.evo || ''); if (this.TEP[k] && !l.includes(k)) l.push(k); } const s = this.goiDC([...units.map(u => u.id), ...qua.filter(Boolean)]); if (this.TEP.tet && (typeof tetOn !== 'function' || tetOn())) s.push('tet'); return [...new Set([...l, ...s])]; },
  quaCua(b) { return [...(b.qua2 || []).flat(), ...(b.bau2 || []).map(x => x && x.k)]; },
  async taiSau(f) { for (const k of this.sau(f.tran && f.tran.dots ? f.tran.dots.flat() : [], this.quaCua(f.b))) { if (this.da.has(k)) continue; if (f.dead) return; await this.tep(k).catch(() => {}); } },
  // chờ cho có đủ mấy gói này, quá giờ thì thôi, diễn với những gì đang có
  du(l, ms = 6000) { l = l.filter(k => this.TEP[k] && !this.da.has(k)); return l.length ? Promise.race([Promise.all(l.map(k => this.tep(k).catch(() => {}))), new Promise(r => setTimeout(r, ms))]) : Promise.resolve(); },
  // tải đủ file rồi dựng sẵn mọi thứ cho trận f. bao(phần đã xong, 0 tới 1)
  async sanSang(f, bao) {
    const T = this.TEP, l = this.can(f.sc, f.b.units, f.luat), tong = l.reduce((a, k) => a + T[k][0], 0); let co = 0; const them = k => { co += T[k][0]; bao(co / tong * .8); };
    await Promise.all(l.map(k => this.tep(k).catch(e => { if (/^(thu|dc)\//.test(k)) return; if (k !== 'ma' && k !== 'san/da') return this.tep('san/da'); throw e; }).then(() => them(k))));
    const v = this.viec.then(() => f.bo3 ? 0 : this.M.chuan(f, this.sanCua(f.sc), p => bao(.8 + p * .2))); this.viec = v.catch(() => {}); v.then(() => { if (!f.bo3) this.taiSau(f); }, () => {}); return v;
  },
  // lúc rảnh ở ngoài menu: tải trước file của trận kế tiếp, từng file một, chưa chạy gì nên không làm giật menu
  async truoc() {
    const n = navigator.connection; if (n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; if (!this.duoc()) return; const at = Math.min(S.clear, STAGES.length - 1), ht = S.ht || {}, l = (() => { const f2 = foesFor(at), u = [...S.team.map(id => ({ id, evo: S.own[id].evo })), ...f2, ...doiTruoc(S, at, f2).flat()]; return [...new Set([...this.can(scOf(at), u, tranOf(S, at).luat), ...this.sau([], [...ht.q || [], ht.b])])]; })();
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
