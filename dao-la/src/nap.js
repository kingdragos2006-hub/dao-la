// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[90302,"53c58410"],"thu/chung1":[112468,"4dacbefa"],"thu/chung2":[105130,"ffcdd75c"],"thu/chuoi":[119294,"da0ff840"],"thu/chuoi1":[122418,"ea19b864"],"thu/chuoi2":[117355,"355c3a46"],"thu/co":[81543,"db3b5afb"],"thu/co1":[103906,"c827a615"],"thu/co2":[100441,"0f90fe0b"],"thu/coc":[266579,"2e09b51d"],"thu/coc1":[134683,"24325861"],"thu/coc2":[130921,"01e3cb0d"],"thu/coi":[105400,"67cd44dc"],"thu/coi1":[123853,"1e16376c"],"thu/coi2":[113833,"61507b8a"],"thu/cualo":[187767,"665018f9"],"thu/cualo1":[148251,"93d5dd14"],"thu/cualo2":[135665,"7d16847b"],"thu/culi":[116118,"1c966bd2"],"thu/culi1":[121543,"8ce13bbc"],"thu/culi2":[118993,"02f07e4c"],"thu/de":[107751,"28b74ef1"],"thu/de1":[109152,"5494cb16"],"thu/de2":[110464,"f27c73c5"],"thu/den":[66783,"e64f11bb"],"thu/den1":[81326,"b9c0ebc0"],"thu/den2":[70966,"a6f7814b"],"thu/dieu":[132992,"21991653"],"thu/dieu1":[140205,"1cf1e960"],"thu/dieu2":[135114,"4f338ba2"],"thu/gieng":[88757,"b9f5085c"],"thu/heo":[225719,"e66979ab"],"thu/heo1":[128091,"789653dd"],"thu/heo2":[126568,"1c490a63"],"thu/kemdao":[55039,"5f8dbd0c"],"thu/kemdao1":[60958,"e87472a3"],"thu/kemdao2":[79517,"cb48d6ad"],"thu/lac":[90678,"d8273057"],"thu/lac1":[98770,"0efb2646"],"thu/lac2":[87949,"2e17b072"],"thu/loa":[69206,"e0c5cfa7"],"thu/loa1":[94040,"5b46d4f1"],"thu/loa2":[90796,"d85576ab"],"thu/mang":[270419,"f924258b"],"thu/mang1":[127550,"8de67590"],"thu/mang2":[133383,"04779db3"],"thu/matna":[73176,"3ed558d2"],"thu/matna1":[93429,"a82e633a"],"thu/matna2":[88910,"4094a1dc"],"thu/mocau":[94361,"d8e456a9"],"thu/mocau1":[92800,"9a260665"],"thu/mocau2":[95974,"453baea0"],"thu/muc":[151071,"cd7a0930"],"thu/muc1":[156282,"dc94720b"],"thu/muc2":[131375,"6333f731"],"thu/nghe":[221701,"56e41075"],"thu/nghe1":[124046,"86a4d53b"],"thu/nghe2":[127103,"8c0d2417"],"thu/ngheo":[119395,"962a585d"],"thu/ngheo1":[117353,"b67d0dae"],"thu/ngheo2":[117511,"239d0298"],"thu/nieu":[181230,"8c6a7cfa"],"thu/nieu1":[123315,"f764b5e6"],"thu/nieu2":[125056,"bfd4a9e9"],"thu/phich":[76843,"8be8c2c6"],"thu/phoi":[93431,"033e0200"],"thu/phongdat":[59326,"afec2c7b"],"thu/phongdat1":[85246,"d9409f35"],"thu/phongdat2":[75726,"f124810d"],"thu/roinuoc":[74897,"7bb06362"],"thu/roinuoc1":[90629,"7c6febe1"],"thu/roinuoc2":[76245,"87f0eb78"],"thu/rom":[95702,"650f7789"],"thu/rua":[108186,"71a820e3"],"thu/rua1":[101103,"ad6c26ad"],"thu/rua2":[111077,"9005f78a"],"thu/sieuthuoc":[57336,"24089d0c"],"thu/sieuthuoc1":[74938,"7b738622"],"thu/sieuthuoc2":[70944,"82ccf494"],"thu/taudien":[74050,"5ca4e7a2"],"thu/taudien1":[82142,"70db1d68"],"thu/taudien2":[66297,"942148d3"],"thu/thoiloi":[122203,"53e69eca"],"thu/thoiloi1":[126873,"d4c32cc0"],"thu/thoiloi2":[131985,"2ae97efb"],"thu/thung":[93808,"8bea1f6b"],"thu/thung1":[93249,"3adf99aa"],"thu/thung2":[109529,"114da67e"],"thu/tivi":[98207,"a516804d"],"thu/trau":[94018,"6ee4ca54"],"thu/trau1":[97587,"c25eabfb"],"thu/trau2":[112642,"2684f057"],"thu/vere":[83903,"4cab835f"],"thu/vere1":[101838,"8226ca45"],"thu/vere2":[74456,"80671880"],"thu/voi":[91956,"74ecb8ec"],"dc":[2503992,"f3921aaa"],"san/da":[255873,"c5895700"],"san/suong":[237423,"59ad7c04"],"san/nom":[244809,"9e1958cc"],"san/sam":[224258,"e905f3fb"],"ma":[1638249,"de569123"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
