const fs=require('fs'),vm=require('vm'),path=require('path');const S0=process.env.SRC?path.resolve(process.env.SRC)+'/':path.join(__dirname,'../src/'); // SRC=<thư mục src>: đo bản khác
const ctx={console,Math,process};vm.createContext(ctx);
vm.runInContext(['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','progress'].map(f=>fs.readFileSync(S0+f+'.js','utf8')).join('\n')+`;
// KBO=1: không tính bộ sưu tập; QUA=1: có ăn quà
function anQua(b){const q=b.thinkQua();if(q){b.an(q[0],q[1]);b.take()}}
function danh(S,at,foes,rnd,nf,skill,luat){const h=hoTro(S,at);if(process.env.KBO){h.rieng={};h.bau=null}if(!process.env.QUA)h.qua=[];const b=new Battle([teamFor(S,at),foes],rnd,luat||null,h);while(b.next()){if(!b.cur.side&&process.env.QUA){anQua(b);if(b.over)continue}b.auto(b.cur.side?nf:skill);b.take()}for(let j=0;j<3&&process.env.QUA;j++)if(h.qua[j]&&!b.qua[j])S.qua[h.qua[j]]--;return b}
function run(seed,skill,log){const rnd=rngFrom(seed),S=newSave();const st=SP_IDS.filter(i=>SPECIES[i].starter);while(S.team.length<3){const id=st[Math.floor(rnd()*st.length)];if(!S.own[id]){addThu(S,id,1);S.team.push(id)}}
 let n=0,i=0;const per=Array(12).fill(0),win=Array(12).fill(0),dau=Array(12).fill(0);
 while(i<12&&n<400){n++;per[i]++;autoEquip(S);
   for(const id of S.team)if(canEvo(S,id))evolve(S,id,rnd()<.5?2:1);
   for(const g of S.bag.slice().sort((a,b)=>b.q-a.q))if(wornBy(S,g.id)&&S.team.includes(wornBy(S,g.id)))while(g.lv<GEAR_CAP&&S.xu>=upCost(g)+80){S.xu-=upCost(g);g.lv++}
   const foes=foesFor(i),b=danh(S,i,foes,rnd,foeNoise(i),skill);
   // mỗi trận chơi kèm một ván trốn tìm, úp được 6 trên 10 con
   if(!process.env.KTRON&&n%2){const a=Math.min(2,Math.floor(i/4)),t=tronBa(S,a,rnd),up=t.filter(()=>rnd()<.6);settleTron(S,a,up,t.filter(k=>!up.includes(k)),rnd)}
   const w=b.over===1;if(!per['l'+i])per['l'+i]=S.team.map(t=>S.own[t].lv).join('/');
   settle(S,i,w,foes,rnd,b.tk);if(w){win[i]++;if(per[i]===1)dau[i]=1;
     // thay doi bang con manh hon
     const all=Object.keys(S.own).sort((a,b)=>powerOfU(unitOf(S,b))-powerOfU(unitOf(S,a)));S.team=all.slice(0,3);i++}else if(i>0&&S.team.every(t=>S.own[t].lv<stageLv(i))){ // cay lai ai truoc
     const j=i-1;n++;per[j]=per[j];const f2=foesFor(j),b2=danh(S,j,f2,rnd,foeNoise(j),skill);settle(S,j,b2.over===1,f2,rnd,b2.tk)}
 }
 return{n,per,i,dau,own:Object.keys(S.own).length,S}}
this.run=run;this.STAGES=STAGES;`,ctx);
// node test/campaign.cjs [số lượt chơi]. KTRON=1: chỉ nuôi 3 con đầu. CT=1: in thêm cấp lúc tới từng ải
const N=+process.argv[2]||300;for(const sk of [0,.5]){const tot=[],per=Array(12).fill(0),dau=Array(12).fill(0);let own=0,fin=0;const lv={};for(let s=1;s<=N;s++){const r=ctx.run(s,sk);tot.push(r.n);r.per.forEach((x,i)=>{per[i]+=x;dau[i]+=r.dau[i]});own+=r.own;fin+=r.i===12;for(let i=0;i<12;i++)(lv[i]=lv[i]||[]).push(r.per['l'+i])}
tot.sort((a,b)=>a-b);console.log(sk?'chơi vừa':'chơi giỏi','(ngẫu hứng '+sk+') số trận phá đảo p10/50/90',tot[N*.1|0],tot[N*.5|0],tot[N*.9|0],'phá đảo',(fin/N*100).toFixed(0)+'%','thú',(own/N).toFixed(1));
console.log(' thắng ngay lần đầu:',dau.map((x,i)=>ctx.STAGES[i].ten+' '+(x/N*100).toFixed(0)).join(', '));console.log(' lần thử mỗi ải:',per.map(x=>(x/N).toFixed(2)).join(' '));if(process.env.CT)console.log(' cấp lúc tới:',Object.keys(lv).map(i=>lv[i].slice(3,8).join(' ')).join(' | '))}
