// Hàng lọc của mục Thú và tờ xếp chỗ đứng: đổi đủ kiểu, lưu rồi đọc lại, đóng đủ cách, chữ và vùng chạm ở 4 cỡ máy. node test/xepcho.cjs [cỡ]
const env=require('./env.cjs'),fs=require('fs');const V={phone:[800,360],thap:[794,285],x7:[926,340],pad:[1357,870]};let ok=0;const L=new Map();const doc=n=>JSON.parse(fs.readFileSync(`${__dirname}/v4/save_${n}.json`));
(async()=>{for(const co of process.argv[2]?[process.argv[2]]:Object.keys(V))for(const luu of ['giua','het','dau']){const [w,h]=V[co];const T=(n,v,them='')=>{if(v)ok++;else{const k=n+(them!==''?' ('+them+')':'');L.set(k,(L.get(k)||new Set()).add(co+'/'+luu))}};
  const mo=async(save,o={})=>{const e=env({w,h,dpr:.5,seed:3,save,...o}),X=e.X;await e.tick(400,40);await e.tap('go');await e.tick(1900,40);X.modals.length=0;Object.assign(X.S.tut,{v2:1,v3:1,v4:1,v5:1,v6:1,tron:1,ht:1,da:1});X.go(new X.ThuScr());await e.tick(900,40);return e};
  const e=await mo(doc(luu)),X=e.X,S=X.S,ten=id=>X.tenThu(id,S.own[id].evo),luuLai=()=>JSON.parse(e.store['daola.save.v1']).team.join(),mang=()=>X.scr.name==='thu'&&!X.modals.length;let chu=[];X.audit((s,z,x,ww,al,y,kep,op,a)=>chu.push({s,z,x:al==='center'?x-ww/2:al==='right'?x-ww:x,w:ww,y,a,kep,mo:!!(X.zones[0]&&X.zones[0].id==='mbg')}));
  // tên đọc được khi giữ tay ở một vùng: hình không có chữ thì phải có cái này
  const goi=z=>[...(X.zones.goi||[]),...X.zones].filter(g=>g.ten&&g.x+g.w/2>=z.x&&g.x+g.w/2<=z.x+z.w&&g.y+g.h/2>=z.y&&g.y+g.h/2<=z.y+z.h).map(g=>g.ten),dangChon=()=>[0,1,2].filter(i=>/Chạm là đổi chỗ/.test((e.zone('cho'+i)||{}).cau||'')).length;
  const nhin=async()=>{X._ev('nudge(400)');chu=[];await e.tick(40,40);const n=chu.map(c=>c.s).lastIndexOf(chu[0]&&chu[0].s);return n>0?chu.slice(n):chu};
  const soiChu=(ds,cho)=>{for(const c of ds){if(c.a<.3)continue;T('chữ không dưới 12 px',c.z*X.U>=11.95,cho+': '+c.s+' '+(c.z*X.U).toFixed(1));T('chữ nằm trong màn',c.x>=0&&c.x+c.w<=X.W+.5&&c.y-c.z/2>=0&&c.y+c.z/2<=X.H+1,cho+': '+c.s)}
    for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const a=ds[i],b=ds[j];if(a.x<b.x+b.w-1&&b.x<a.x+a.w-1&&Math.abs(a.y-b.y)<(a.z+b.z)*.42)T('chữ không chồng lên nhau',false,cho+': '+a.s+' / '+b.s)}};
  const to=z=>z&&z.w>=39.9&&z.h>=39.9,trong=z=>z.x>=-.5&&z.y>=-.5&&z.x+z.w<=X.W+2&&z.y+z.h<=X.H+2,de=(a,b)=>a.x<b.x+b.w-.6&&b.x<a.x+a.w-.6&&a.y<b.y+b.h-.6&&b.y<a.y+a.h-.6;
  // ---- khung đội hình ----
  {const ds=(await nhin()).filter(c=>!c.kep),z=['xc','t0','t1','t2'].map(i=>e.zone(i));T('có nút Xếp chỗ và ba thẻ',z.every(Boolean));T('vùng chạm từ 40 trở lên',z.every(to));T('nút và thẻ không đè nhau',z.every((a,i)=>z.every((b,j)=>j<=i||!de(a,b))));['Đứng bên trái','Đứng ở giữa','Đứng bên phải'].forEach((t,i)=>{const c=(X.zones.goi||[]).find(c=>c.ten===t);T('hình chỗ đứng nằm dưới đúng thẻ',c&&Math.abs(c.x+c.w/2-z[1+i].x-z[1+i].w/2)<1.5&&c.y>z[1+i].y+z[1+i].h/2&&c.y+c.h/2<z[1+i].y+z[1+i].h+1,t)});soiChu(ds.filter(c=>c.y<90),'đầu màn')}
  // ---- thanh lọc gọn & bảng lọc đa chọn ----
  const HE_NUT=X._ev('heCo()').map(k=>'le'+k),KH_NUT=['l0','l1','l2','l4','lco','lchua'],NUT=[...HE_NUT,...KH_NUT];
  {const ml=e.zone('mo_loc'),xl=e.zone('xep_lc');T('có nút Lọc thú và nút Sắp xếp',!!ml&&!!xl);T('thanh lọc đủ to, không đè khung đội hình',to(ml)&&to(xl)&&!de(ml,xl)&&ml.x>=e.zone('t2').x+e.zone('t2').w-1);
    await e.tap('mo_loc');await e.tick(260,40);
    const zH=HE_NUT.map(i=>e.zone(i)),zK=KH_NUT.map(i=>e.zone(i)),z=[...zH,...zK];T('bảng lọc đủ nút hệ và quê/có-chưa',z.every(Boolean));T('các nút trong bảng lọc nằm trong màn, không đè nhau',z.every(q=>trong(q)&&q.w>=30&&q.h>=30)&&z.every((a,i)=>z.every((b,j)=>j<=i||!de(a,b))));
    for(const q of z)T('nút lọc nào cũng có tên khi giữ tay',!!q.ten,q.id);
    await e.tap('loc_ok');await e.tick(120,40)}
  // mọi kiểu lọc đa chọn: mở bảng -> chọn nhiều -> đóng -> kiểm tra nút Bỏ lọc ngoài thanh
  for(const bo of [['lenuoc'],['lenuoc','lelua','leco','ledat','ledien'],['l0','l2'],['l4'],['lco'],['lchua'],['lenuoc','lelua','leco','ledat','ledien','l0','l1','l4','lchua'],['lelua','l1','l2','l4','lco']]){
    await e.tap('mo_loc');await e.tick(200,40);for(const i of bo)await e.tap(i);await e.tick(60,40);await e.tap('loc_ok');await e.tick(100,40);
    const lx=e.zone('lx');T('có nút Bỏ lọc, giữ tay thì đọc được đang lọc gì',lx&&/^Đang lọc: /.test(lx.cau||''),bo.join());
    if(lx){const TU={lenuoc:X.EL.nuoc.ten,lelua:X.EL.lua.ten,leco:X.EL.co.ten,ledat:X.EL.dat.ten,ledien:X.EL.dien.ten,l4:'thú câu đố',lco:'chỉ con đã có',lchua:'chỉ con chưa có'};T('câu đang lọc kể đủ điều kiện',bo.every(i=>!TU[i]||lx.cau.includes(TU[i])),lx.cau);T('nút Bỏ lọc đủ to, không đè nút Lọc/Sắp xếp',to(lx)&&!de(e.zone('mo_loc'),lx)&&!de(e.zone('xep_lc'),lx));await e.tap('lx');await e.tick(60,40)}T('bỏ lọc là hết lọc',!e.zone('lx'))}
  await e.tap('mo_loc');await e.tick(200,40);for(const i of HE_NUT)await e.tap(i);await e.tap('loc_ok');await e.tick(80,40);T('chọn đủ các hệ thì như không lọc',!e.zone('lx'));
  await e.tap('mo_loc');await e.tick(200,40);for(const i of ['l0','l1','l2','l4'])await e.tap(i);await e.tap('loc_ok');await e.tick(80,40);T('chọn đủ các vùng và câu đố thì như không lọc',!e.zone('lx'));
  // kiểm tra xoay vòng sắp xếp theo lực chiến (Lực ↓ -> Lực ↑ -> Cấp ↓ -> Mặc định)
  await e.tap('xep_lc');await e.tick(60,40);T('bấm sắp xếp lần 1 là Lực ↓',X.ThuScr.loc.xep==='lc');
  await e.tap('xep_lc');await e.tick(60,40);T('bấm sắp xếp lần 2 là Lực ↑',X.ThuScr.loc.xep==='lct');
  await e.tap('xep_lc');await e.tick(60,40);T('bấm sắp xếp lần 3 là Cấp ↓',X.ThuScr.loc.xep==='lv');
  await e.tap('xep_lc');await e.tick(60,40);T('bấm sắp xếp lần 4 về Mặc định',X.ThuScr.loc.xep==='');
  // ---- tờ xếp chỗ ----
  const moTo=async()=>{await e.tap('xc');await e.tick(420,40);T('nút Xếp chỗ mở được tờ',X.modals.length===1&&!!e.zone('cho0'))};await moTo();
  {const z=[0,1,2].map(i=>e.zone('cho'+i)),mx=e.zone('mx');T('ba ô đủ to, trong màn',z.every(q=>to(q)&&trong(q)));T('ba ô từ trái sang phải, không đè nhau, không đè nút x',z[0].x+z[0].w<=z[1].x+.6&&z[1].x+z[1].w<=z[2].x+.6&&z.every(q=>!de(q,mx)));const d=(await nhin()).filter(c=>c.mo);soiChu(d,'tờ xếp chỗ');['Bên trái','Ở giữa','Bên phải'].forEach((t,i)=>{const q=z[i],o=d.filter(c=>c.x+c.w/2>q.x&&c.x+c.w/2<q.x+q.w).map(c=>c.s);T('ô ghi đúng chỗ, tên, hệ và cấp',q.ten===t&&o.includes(ten(S.team[i]))&&o.includes(''+S.own[S.team[i]].lv)&&goi(q).includes('Hệ '+X.EL[X.SPECIES[S.team[i]].el].ten),t+': '+o.join(' | ')+' / '+goi(q).join(' | '))});const cm=e.zone('chom');T('có nút nói rõ là chưa ảnh hưởng tới trận, không đè ô nào',cm&&to(cm)&&/chưa ảnh hưởng/.test(cm.cau)&&z.every(q=>!de(q,cm))&&!de(mx,cm));if(cm){await e.tap('chom');await e.tick(60,40);T('chạm nút đó thì hiện câu',/chưa ảnh hưởng/.test((X.toastS||{}).s||''));await e.tick(2700,40)}}
  // đổi mọi cặp, cả hai chiều
  for(const [a,b] of [[0,1],[1,0],[0,2],[2,0],[1,2],[2,1],[0,1],[2,0]]){const t=S.team.slice(),lucTruoc=S.t;await e.tap('cho'+a);T('chạm một con thì chưa đổi gì',S.team.join()===t.join());{const d=await nhin();T('chọn rồi thì đọc lời nhắc chạm con khác',e.live.textContent==='Chạm con muốn đổi chỗ với '+ten(t[a]),e.live.textContent);T('hai chỗ kia thành nút đổi',dangChon()===2);soiChu(d.filter(c=>c.mo),'đang chọn')}await e.tap('cho'+b);[t[a],t[b]]=[t[b],t[a]];T('hai con đổi chỗ, con thứ ba đứng yên',S.team.join()===t.join(),a+' '+b);T('lưu ngay',luuLai()===t.join()&&S.t>lucTruoc);T('đọc thành tiếng đúng chỗ mới',e.live.textContent.includes('Bên trái '+ten(t[0])));await e.tick(500,40);T('đổi xong hết chuyển động',!X.anims.length)}
  // chạm lại chính nó thì thôi
  for(const i of [0,1,2]){const t=S.team.join(),s=e.store['daola.save.v1'];await e.tap('cho'+i);await e.tap('cho'+i);await nhin();T('chạm đúp một con là bỏ chọn, không đổi, không ghi lưu',S.team.join()===t&&e.store['daola.save.v1']===s&&!dangChon());}
  {const t=S.team.slice();await e.tap('cho0');await e.tap('cho0');await e.tap('cho1');T('bỏ chọn rồi chạm con khác thì là chọn mới',S.team.join()===t.join());await e.tap('cho2');T('rồi đổi đúng cặp mới',S.team.join()===[t[0],t[2],t[1]].join())}
  // chạm dồn lúc hai con đang chạy qua nhau
  {let t=S.team.slice();for(const [a,b] of [[0,2],[2,1],[1,0],[0,2],[1,2]]){await e.tap('cho'+a);await e.tap('cho'+b);[t[a],t[b]]=[t[b],t[a]]}T('chạm dồn giữa chừng vẫn đổi đúng',S.team.join()===t.join()&&luuLai()===t.join());await e.tick(600,40);T('chạm dồn xong không kẹt chuyển động',!X.anims.length)}
  // chọn dở rồi đóng: không đổi gì, mở lại là sạch
  const DONG={x:()=>e.tap('mx'),ngoài:()=>e.tapXY(4,X.H/2),lùi:async()=>e.key('Escape')};
  for(const k in DONG){if(!X.modals.length)await moTo();const t=S.team.join();await e.tap('cho1');await DONG[k]();await e.tick(200,40);T('đóng được tờ, vẫn ở mục Thú',mang(),k);T('chọn dở rồi đóng thì không đổi gì',S.team.join()===t,k);await moTo();await nhin();T('mở lại thì chưa chọn con nào',!dangChon(),k);await DONG[k]();await e.tick(200,40)}
  {await moTo();await e.tapXY(X.W/2,e.zone('mbd').y+e.zone('mbd').h-8);await e.tick(80,40);T('chạm vào mép tờ thì không đóng',X.modals.length===1);await e.tap('mx');await e.tick(100,40)}
  // hàm gọi lại lúc đóng: đúng một lần, cách đóng nào cũng vậy; bỏ trống không lỗi
  X._ev('window.__n=0');const dem=()=>X._ev('window.__n');for(const k in DONG){const n=dem();X._ev('choSheet(()=>{window.__n++})');await e.tick(400,40);T('đang mở thì chưa gọi lại',dem()===n);await DONG[k]();await e.tick(400,40);T('đóng thì gọi lại đúng một lần',dem()===n+1,k)}
  // thẻ trong khung mở đúng trang, đúng con sau khi đổi
  for(const i of [0,1,2]){await e.tap('t'+i);await e.tick(900,40);T('chạm thẻ mở trang của đúng con đang đứng đó',X.scr.name!=='thu'&&X.scr.id===S.team[i],i+' '+X.scr.id);await e.tap('bk');await e.tick(900,40);T('lùi ra lại mục Thú',X.scr.name==='thu')}
  // đọc lại bản lưu ở một lần mở mới
  {const sv=JSON.parse(e.store['daola.save.v1']),g=await mo(sv);T('mở lại game vẫn đúng chỗ đứng',g.X.S.team.join()===S.team.join());T('dọn bản lưu không đảo thứ tự',X.cleanSave(sv).team.join()===S.team.join());g.X.S.opt.auto=0;const f=new g.X.Fight(0),u=f.b.units.filter(u=>!u.side);T('vào trận đúng chỗ đứng',u.every(u=>S.team[u.cho]===u.id));T('không lỗi khi mở lại',!g.errs.length,String(g.errs[0]||'').split('\n')[0])}
  // máy đặt giảm chuyển động: đổi xong ngay
  if(luu==='giua'){const g=await mo(doc(luu),{diu:1}),t=g.X.S.team.slice();await g.tap('xc');await g.tick(420,40);await g.tap('cho0');await g.tap('cho2');T('giảm chuyển động: đổi ngay, không chạy',g.X.S.team.join()===[t[2],t[1],t[0]].join()&&!g.X.anims.length)}
  // đổi cỡ lúc tờ đang mở
  await moTo();for(const [a,b] of [[926,340],[1357,870],[640,360],[794,285]]){e.resize(a,b);await e.tick(120,40);T('đổi cỡ thì ba ô vẫn trong màn',[0,1,2].every(i=>trong(e.zone('cho'+i))&&to(e.zone('cho'+i))),a+'x'+b)}
  T('không lỗi mã',!e.errs.length,String(e.errs[0]||'').split('\n').slice(0,2).join(' ').slice(0,200))}
 console.log('xếp chỗ:',ok,'đạt,',L.size,'loại hỏng');for(const [k,s] of L)console.log('  HỎNG: '+k+'  ['+[...s].join(' ')+']');process.exit(L.size?1:0)})().catch(x=>{console.error('HONG',(x.stack||String(x)).slice(0,900));process.exit(2)});
