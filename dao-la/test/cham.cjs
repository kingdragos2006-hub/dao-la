// Đường từ bản đồ vào trận: mất lúc nhấc tay, ngón thừa, chuyển ứng dụng, khung thấp, lỗi giữa trận, mở lại bằng bản lưu thật
process.env.STEP='16';// phép canh chừng 6 giây cần khung hình đều
const env=require('./env.cjs');let ok=0,bad=0;const T=(n,v)=>{v?ok++:(bad++,console.log('HỎNG:',n))};
const mai={bag:[],clear:0,dev:'x',gid:1,ho:0,la:5,opt:{snd:0,spd:1},own:{cualo:{evo:0,exp:0,g:{},lv:1},mang:{evo:0,exp:0,g:{},lv:1},nghe:{evo:0,exp:0,g:{},lv:1}},t:1798158138921,team:['cualo','mang','nghe'],tut:{},v:1,wins:0,xu:60};
const danh=async(e,f)=>{const X=e.X,m=f.b.think(0),d=X.KN[f.b.cur.kn[m.i]];await e.tap('k'+m.i);await e.tick(80);if(d.to==='e'||d.to==='a')await e.tap('u'+m.v.side+m.v.i);else await e.tap('dung')};
const vao=async e=>{const X=e.X;await e.tick(500);await e.tap('go');await e.tick(1900);if(e.zone('cgm')){await e.tap(e.zone('cgm2')?'cgm2':'cgm');await e.tick(250)}};
(async()=>{
 for(const [w,h,x] of [[800,360],[794,285],[926,340],[1357,870],[1357,760],[361,790,1],[412,840,1]]){const T=(n,v)=>{v?ok++:(bad++,console.log('HỎNG:',n,w+'x'+h))};const e=env({w,h,dpr:1,nhe:1,seed:3,save:mai});const X=e.X;await e.tick(400);
  if(x){T('dựng dọc thì hiện lời nhắc xoay',X.DOC&&!!e.zone('ngang')&&e.X.zones.length===1);await e.tap('ngang');await e.tick(300);T('bấm xong thì vẽ nằm ngang',!X.DOC&&X.ROT===1&&X.W>X.H)}
  await e.tap('go');await e.tick(1900);T('người mới thấy đúng tờ ít chữ, một lần',X.modals.length===1&&X.modals[0].title==='Ít chữ hơn rồi');await e.tap('cgm');await e.tick(1500);T('không bảng nào chắn đường',!X.modals.length);T('có nút vào trận',!!e.zone('fight'));T('có nút tròn, không còn cột mục',!!e.zone('fab')&&!X.zones.some(z=>/^nv/.test(z.id)));await e.moHang();{const z=e.zone('fight'),a=[z.x+z.w/2,z.y+z.h/2],q=X.zoneAt(...a);await e.tapXY(...(q&&q.id==='fabx'?a:[X.W*.4,X.H*.3]));await e.tick(300)}T('đang bung hàng mục mà chạm ra ngoài thì chỉ đóng hàng',X.scr.name==='map'&&!X.trans&&!X.fab.mo);
  // mất pointerup rồi chạm tiếp vẫn ăn
  e.ev('pointerdown',X.W/2,X.H*.4);await e.tick(300);await e.tap('fight');await e.until(()=>X.scr.name==='battle',3000);T('kẹt tay vẫn vào trận',true);await e.tick(600);T('trong trận không có nút tròn',!e.zone('fab')&&!X.zones.some(z=>/^nv/.test(z.id)));
  await e.until(()=>X.scr.mine,15000);const f=X.scr;e.ev('pointerdown',5,X.H-3);await e.tick(100);await danh(e,f);await e.tick(300);T('dùng được kỹ năng sau khi kẹt tay',f.used>0);
  // chuyển ứng dụng giữa lúc đang đè
  await e.until(()=>f.mine||f.dead,20000);if(f.mine){const z=e.zone('k0');e.ev('pointerdown',z.x+z.w/2,z.y+z.h/2);await e.tick(60);X.buong();await e.tick(100);T('buông khi mất tay',!X.P);T('vẫn tới lượt',f.mine);await danh(e,f);await e.tick(200);T('đánh tiếp được',f.used>1)}
  // chạm nút khoá, chạm lung tung
  await e.until(()=>f.mine||f.dead,20000);if(f.mine){await e.tap('k3');await e.tick(100);T('chiêu cuối chưa đủ nộ thì báo, không dùng',f.mine);await e.tapXY(X.W/2,X.H*.45);await e.tick(60);await e.tap('nk');await e.tick(200);T('mở nhật ký',f.nk.mo);await e.tick(1200);T('mở nhật ký không mất lượt',f.mine);await e.tapXY(20,X.H*.5);await e.tick(80);T('chạm ngoài thì đóng nhật ký',!f.nk.mo)}
  await e.tap('ba');await e.until(()=>X.scr.name==='result',240000);T('hết trận',X.S.nk.vao===1&&!X.S.nk.n);T('không lỗi',!e.errs.length);
  // đổi cỡ và xoay máy giữa trận
  await e.tick(2600);await e.tap('ag');await e.until(()=>X.scr.name==='battle',3000);X.S.opt.auto=0;X.scr.auto=false;await e.until(()=>X.scr.mine,20000);const g=X.scr;X.datXoay(0);e.resize(400,800);await e.tick(400);T('dựng máy giữa trận: nhắc xoay, trận dừng chờ',X.DOC&&g.mine);await e.tick(9000);T('chờ lâu cũng không báo lỗi',!X.modals.length&&!X.S.nk.n);e.resize(800,360);await e.tick(400);T('xoay lại thì chơi tiếp',!X.DOC&&X.scr===g&&g.mine);await danh(e,g);await e.tick(300);T('xoay xong vẫn đánh được',g.used>0)}
 // lỗi giữa trận: hiện bảng, đánh lại được
 {const e=env({w:800,h:360,dpr:1,nhe:1,seed:3,save:mai});const X=e.X;await vao(e);await e.tap('fight');await e.until(()=>X.scr.mine,20000);const f=X.scr;f.b.play=()=>{throw new Error('thu loi')};await e.tap('ba');await e.tick(1200);T('hiện bảng khi lỗi',X.modals.length===1&&!!e.zone('yes'));T('ghi lại lỗi',/thu loi/.test(X.S.nk.loi));await e.tap('yes');await e.tick(900);T('đánh lại được',X.scr.name==='battle'&&X.scr!==f&&!X.modals.length);await e.until(()=>X.scr.name==='result',240000);T('trận sau lỗi chạy hết',true);e.errs.length=0}
 // đứng trận: canh chừng 6 giây
 {const e=env({w:800,h:360,dpr:1,nhe:1,seed:3,save:mai});const X=e.X;await vao(e);await e.tap('fight');await e.until(()=>X.scr.mine,20000);X.scr.input=null;await e.tick(9000);T('đứng trận thì báo',X.modals.length===1);await e.tap('no');await e.tick(900);T('về bản đồ được',X.scr.name==='map')}
 // chạm sớm ngay lúc chuyển màn
 {const e=env({w:800,h:360,dpr:1,nhe:1,seed:9});const X=e.X;await e.tick(500);await e.tap('go');await e.tick(800);for(const i of ['cualo','mang','dieu'])await e.tap('s'+i);await e.tap('ok');await e.tick(520);await e.tap('fight');await e.tick(1500);T('chạm sớm: vào trận, không bị bảng che',X.scr.name==='battle'&&!X.modals.length)}
 // bỏ trận
 {const e=env({w:800,h:360,dpr:1,nhe:1,seed:9,save:mai});const X=e.X;await vao(e);await e.tap('fight');await e.until(()=>X.scr.mine,20000);await e.tap('bq');await e.tick(250);T('nút góc trái mở cài đặt có thoát trận',!!e.zone('thoat')&&!!e.zone('tiep'));await e.tap('thoat');await e.tick(250);await e.tap('yes');await e.tick(900);T('bỏ trận về bản đồ',X.scr.name==='map'&&X.S.nk.roi===1);await e.tick(3000);T('bỏ rồi không báo lỗi',!X.modals.length&&!e.errs.length)}
 console.log('đường vào trận:',ok,'đạt,',bad,'hỏng');process.exit(bad?1:0)
})().catch(x=>{console.error('HONG',x);process.exit(1)});
