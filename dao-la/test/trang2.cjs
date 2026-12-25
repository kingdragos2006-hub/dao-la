// Bấm thử mọi nút của trang thú. node test/trang2.cjs <cỡ>
process.env.STEP='16';process.env.OUT=process.env.OUT||require('path').join(__dirname,'../out');
const fs=require('fs'),path=require('path'),env=require('./env.cjs');const SZ={phone:[800,360,.25],thap:[794,285,.25],x7:[926,340,1],pad:[1357,870,.6]}[process.argv[2]||'phone'];
(async()=>{let n=0;const loi=[],ok=(c,t)=>{n++;if(!c)loi.push(t)};
 for(const [ten,sv] of [['moi',null],['that3',JSON.parse(fs.readFileSync(path.join(__dirname,'v4/save_that3.json')))],['het',JSON.parse(fs.readFileSync(path.join(__dirname,'v4/save_het.json')))]].filter(a=>!process.argv[3]||a[0]===process.argv[3])){
  const e=env({w:SZ[0],h:SZ[1],dpr:SZ[2],nhe:1,save:sv,seed:3}),X=e.X;await e.tick(500);if(!sv)X._ev("S=newSave();for(const i of ['cualo','mang','nghe']){addThu(S,i,1);S.team.push(i)}");e.daXem();const goc=JSON.stringify(X.S),mo=async(id,o)=>{X._ev(`modals=[];trans=null;scr=new Detail('${id}',()=>new DuyenScr(0,null),${o||'{}'});nudge(500)`);await e.tick(48)};
  const den=async(z,man,t)=>{if(!e.zone(z)){ok(0,t+' thiếu nút '+z);return}await e.tap(z);await e.tick(1300);ok(X.scr.name===man,t+' '+z+' tới '+X.scr.name+' thay vì '+man)};
  for(const id of X.SP_IDS.filter((_,i)=>i%2===(+process.argv[4]||0))){const co=!!X.S.own[id],mot=X.SPECIES[id].mot,t=ten+' '+id;await mo(id);const D=X.scr;
   if(!mot)for(const f of [1,2,0]){await e.tap('f'+f);await e.tick(32);ok(D.dang().f===f,t+' không sang dạng '+f)}
   if(!co){const a=D.dang().lv;await e.tap(a<30?'lvt':'lvb');ok(D.dang().lv!==a,t+' cấp không đổi');for(let i=0;i<10;i++)await e.tap('lvt');ok(D.dang().lv===30,t+' không tới 30');for(let i=0;i<10;i++)await e.tap('lvb');ok(D.dang().lv===1,t+' không về 1');ok(!e.zone('tm')&&!e.zone('than')&&!e.zone('gao'),t+' còn nút của con đã có')}
   if(D.sr)D.sr.y=0;for(let i=0;i<4;i++){await e.tap('k'+i);await e.tick(300);ok(X.scr.xem===i&&!X.modals.length,t+' k'+i+' không đọc được');await e.tick(64)}
   await mo(id);await e.tap('suc');await e.tick(300);ok(X.modals.length===1,t+' suc');X.modals.length=0;
   await mo(id);X.scr.sr.y=X.scr.sr.max;X._ev('nudge(500)');await e.tick(48);for(const z of [...new Set(X.zones.filter(z=>z.id.startsWith('ln')).map(z=>z.id))]){await mo(id);const c=X.scr,z1=X.zones.find(q=>q.id===z);ok(z1,t+' '+z);if(!z1)continue;z1.fn();await e.tick(1300);ok(X.modals.length||X.scr!==c,t+' '+z+' không đi đâu');if(X.scr!==c&&!X.modals.length){const b=e.zone('bk');if(b){await e.tap('bk');await e.tick(1300);ok(X.scr===c,t+' '+z+' lùi về '+X.scr.name)}}}
   await mo(id);if(!co&&mot){await e.tap('cau');await e.tick(300);ok(X.modals.length===1,t+' cau')}else if(!co){const T=X.scr;await den('ev','nhanh',t);ok(!e.zone('nh1')&&!e.zone('nh2'),t+' còn nút chọn nhánh');await e.tap('bk');await e.tick(1300);ok(X.scr===T,t+' nhánh không lùi về trang');X._ev('nudge(500)');await e.tick(32);await e.tap('di');await e.tick(1300);ok(['bat','map'].includes(X.scr.name),t+' di tới '+X.scr.name)}
   await mo(id);await den('bk','duyen',t)}
  ok(JSON.stringify(X.S)===goc,ten+' bản lưu bị đổi');ok(!e.errs.length,ten+' lỗi '+(e.errs[0]||'').slice(0,300));
  if(sv&&ten==='that3'){ // tiến hoá thật vẫn chạy, xem thử rồi quay về vẫn đúng dạng
   await mo('mang','{f:2}');ok(X.scr.dang().thu,'mang f2 phải là xem thử');await e.tap('ven');ok(!X.scr.dang().thu,'ven');await e.tap('ev');await e.tick(1300);const st=X.S.ho;await e.tap('nh2');await e.tick(300);const z=X.zones.map(q=>q.id);await e.tap(z.includes('yes')?'yes':z.filter(q=>/ok|co|yes|dong|as/.test(q)).pop());await e.tick(6500);ok(X.S.own.mang.evo===2&&X.S.ho===st-3,'tiến hoá: '+JSON.stringify(X.S.own.mang)+' nút '+z);ok(X.scr.name==='evo','màn '+X.scr.name);await e.tap('k');await e.tick(1300);ok(X.scr.name==='detail'&&X.scr.dang().f===2,'sau tiến hoá');await e.tap('bk');await e.tick(1300);ok(X.scr.name==='duyen','lùi sau tiến hoá '+X.scr.name);ok(!e.errs.length,'lỗi '+(e.errs[0]||''))}
 }
 console.log(process.argv[2]||'phone','phép thử',n,'hỏng',loi.length);loi.slice(0,25).forEach(l=>console.log(' -',l))
})().catch(x=>{console.log('HONG',x.stack.slice(0,900));process.exit(1)});
