// Tờ "Có gì mới" đợt 8 và tờ "Ít chữ hơn rồi" đợt 9 với mọi loại bản lưu: mỗi tờ hiện đúng một lần, không chồng nhau, đúng phần, trả hổ phách đúng số, chữ không tràn, không nhỏ dưới 12. node test/baomoi.cjs [cỡ] [thư mục ảnh]
const fs=require('fs'),path=require('path'),env=require('./env.cjs');const SZ={phone:[800,360,2],thap:[794,285,2],x7:[926,340,2],pad:[1357,870,1.2],hep:[640,360,1]},ra=process.argv[3];
const doc=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f))),them=(s,t,k)=>{s.tut=Object.assign({},s.tut,t);if(k)s.k=k;return s},V=(...n)=>Object.fromEntries(n.map(i=>['v'+i,1]));
const con=(s,id,lv)=>{s.own[id]={lv,exp:0,evo:1,tm:4,g:{}};return s};
const HET8=['Ít chữ hơn rồi','Giữ tay lên hình nào là hiện tên hình đó','Máu','Chí mạng','Số lượt','Cả ba con địch','Rõ rồi'];
const BL={ // tên: [bản lưu, số hổ phách phải trả, chữ phải có, chữ không được có]. v8: đã xem tờ 8, chỉ còn tờ 9
 v8:[()=>them(doc('v4/save_that3.json'),V(6,7,8),5),0,HET8,['Bỏ độ hiếm','ba chỗ đứng']],
 v7:[()=>them(doc('v4/save_that3.json'),V(6,7),5),0,['Bỏ độ hiếm','ba chỗ đứng'],['Duyên chỉ giúp','Thứ chưa có','nón lá','phần chênh']],
 v7tra:[()=>con(them(doc('v4/save_that3.json'),V(6,7),5),'chung',9),3,['Bỏ độ hiếm','phần chênh: +3'],['Thứ chưa có']],
 v6:[()=>them(doc('v4/save_that3.json'),V(6),5),0,['Bỏ độ hiếm','nút nón lá','Thứ chưa có'],['Duyên chỉ giúp','phần chênh']],
 v4:[()=>doc('v4/save_giua.json'),0,['Bỏ độ hiếm','nút nón lá','Thứ chưa có','Duyên chỉ giúp'],['phần chênh']],
 v4tra:[()=>con(doc('v4/save_het.json'),'rua',10),5,['Bỏ độ hiếm','nút nón lá','Trả lại 5 hổ phách'],['Duyên chỉ giúp']],
 v3:[()=>doc('v3/save_manh.json'),null,['Bỏ độ hiếm','Bắt thú thành trốn tìm','đổi miễn phí','Trả lại 15'],['ba chỗ đứng']],
 v2:[()=>doc('v2/save_dau.json'),0,['Bỏ độ hiếm','Nút menu','Chỉ khác nhau cách đánh'],['Trả lại']],
 v1:[()=>doc('v1/save_giua.json'),2,['Bỏ độ hiếm','Trả lại 2'],[]]};
(async()=>{let hong=0,ok=0;const T=(n,v,them='')=>{if(v)ok++;else{hong++;console.log('  HỎNG:',n,them)}};
 {const X=env({}).X,l=X._ev('SP_IDS.flatMap(id=>[SPECIES[id].st,SPECIES[id].st2].filter(Boolean).map((s,i)=>[id+(i||""),Math.round(diemSt(s)*10)/10]))').filter(a=>Math.abs(a[1]-340)>.6);if(l.length)console.log('  CHÚ Ý: tờ này nói con nào cũng 340 điểm mà số thật của',l.length,'dạng chưa bằng 340, ví dụ',l.slice(0,6).join(' '))}
 for(const n of process.argv[2]&&SZ[process.argv[2]]?[process.argv[2]]:Object.keys(SZ)){const [w,h,d]=SZ[n];for(const [t,[f,tra,co,khong]] of Object.entries(BL)){
  const e=env({w,h,dpr:d,save:f(),seed:7}),X=e.X,C=n+' '+t;await e.tick(500);const ho0=X.S.ho,t0=X.S.tra||0;if(tra!=null)T(C+': số trả lại',t0===tra,t0);await e.tap('go');await e.tick(1500);const soat=async(C,co,khong)=>{T(C+': tờ có hiện, chỉ một tờ',X.modals.length===1&&!!e.zone('cgm'),X.modals.length);const m=X.modals[0];if(!m)return;const chu=[];X.audit((s,z,x,ww,al,y,kep,op,a)=>{const x0=al==='center'?x-ww/2:al==='right'?x-ww:x;chu.push([s,z*X.U,x0,ww,y,z])});await e.tick(60);
  const w0=Math.min(m.w,X.W-16),h0=Math.min(typeof m.h==='function'?m.h(w0):m.h,X.H-12),x0=(X.W-w0)/2,y0=(X.H-h0)/2,i=chu.map(c=>c[0]).lastIndexOf(m.title),tr=chu.slice(i),s=tr.map(c=>c[0]).join(' ');
  for(const k of co)T(C+': có chữ',s.includes(k),k);for(const k of khong)T(C+': không có chữ',!s.includes(k),k);
  for(const [q,z,X0,W0,Y] of tr){T(C+': chữ đủ lớn',z>=11.7||X.U<1&&z>=12*X.U-.3,q+' '+z.toFixed(1));T(C+': chữ nằm trong tờ',X0>=x0+6&&X0+W0<=x0+w0-6&&Y>=y0&&Y<=y0+h0-4,q)}
  for(const id of ['cgm','cgc','mx']){const z=e.zone(id);if(z)T(C+': nút trong màn, đủ to',z.x>=0&&z.y+z.h<=X.H&&z.h>=40,id)}
  // chữ của tờ không chồng nhau
  for(let a=0;a<tr.length;a++)for(let b=a+1;b<tr.length;b++){const p=tr[a],q=tr[b];if(p[2]+p[3]>q[2]+2&&q[2]+q[3]>p[2]+2&&Math.abs(p[4]-q[4])<(p[5]+q[5])*.45)T(C+': chữ chồng nhau',false,p[0]+' | '+q[0])}
  };await soat(C,co,khong);if(!X.modals.length)continue;T(C+': cờ',X.S.tut.v8===1&&X.S.tut.v7===1);T(C+': S.tra đã xoá, hổ phách giữ',X.S.tra===undefined&&X.S.ho===ho0&&!JSON.parse(e.store['daola.save.v1']).tra);
  if(ra){for(const k of [0,1])if(!k){X._ev('now=3400');await e.tick(32);e.shot(`${ra}/${n}_${t}.png`)}}
  // đóng, đi vòng quanh rồi mở lại từ bản đã lưu: không hiện nữa
  await e.tap('cgm');await e.tick(300);T(C+': đóng được',!X.modals.length&&X.scr.name==='map');{const con9=t!=='v8';await e.tick(1100);if(con9){await soat(C+', tờ 9',HET8,['Bỏ độ hiếm']);await e.tap('cgm');await e.tick(300)}T(C+': tờ 9 xem rồi thì có cờ',X.S.tut.v9===1&&!X.modals.length&&JSON.parse(e.store['daola.save.v1']).tut.v9===1)}X.go(new X.MapScr());await e.tick(1900);T(C+': không hiện lại',X.modals.every(m=>m.title==='Có gì mới'));if(e.zone('cnok')){await e.tap('cnok');await e.tick(300)}const e2=env({w,h,dpr:.5,save:JSON.parse(e.store['daola.save.v1']),seed:7});await e2.tick(500,40);await e2.tap('go');await e2.tick(1500,40);T(C+': mở lại trang không hiện, không trả thêm',!e2.X.modals.length&&e2.X.S.ho===ho0&&!e2.X.S.tra);T(C+': không lỗi mã',!e.errs.length&&!e2.errs.length,e.errs[0]||e2.errs[0])}
  // nút Xếp chỗ, có và không có tờ xếp chỗ
  for(const coTo of [0,1]){const e=env({w,h,dpr:.5,save:BL.v7[0](),seed:7}),X=e.X;const thu=X._ev("typeof choSheet==='function'");if(coTo&&!thu)X._ev("this.moCho_=0;globalThis.choSheet=()=>{globalThis.moCho_=(globalThis.moCho_||0)+1;openModal(sheet(300,200,'thu',()=>{}))}");await e.tick(500);await e.tap('go');await e.tick(1500);await e.tap('cgc');await e.tick(1600);T(n+': Xếp chỗ sang mục Thú',X.scr.name==='thu');T(n+': tờ xếp chỗ',X.modals.length===(coTo||thu?1:0),X.modals.length);T(n+': không lỗi',!e.errs.length,e.errs[0])}
  // chơi mới từ đầu: không hiện
  {const e=env({w,h,dpr:.5,seed:7}),X=e.X;await e.tick(500);await e.tap('go');await e.tick(900);for(const i of ['cualo','mang','dieu'])await e.tap('s'+i);await e.tap('ok');await e.tick(2200);T(n+': chơi mới chỉ thấy tờ ít chữ, không thấy tờ cũ',X.scr.name==='map'&&X.modals.length===1&&X.modals[0].title==='Ít chữ hơn rồi'&&X.S.tut.v8===1&&X.S.tut.v9===1&&X.S.k===6);await e.tap('cgm');await e.tick(1500);T(n+': chơi mới đóng rồi thì thôi',!X.modals.length);T(n+': thứ tự chọn là chỗ đứng',X.S.team.join()==='cualo,mang,dieu')}
 }console.log('báo mới:',ok,'đạt,',hong,'hỏng');process.exit(hong?1:0)})().catch(x=>{console.log('HONG',x.stack.slice(0,900));process.exit(2)});
