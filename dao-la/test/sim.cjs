const fs=require('fs'),vm=require('vm'),path=require('path');
const S=path.join(__dirname,'../src/');
const ctx={console,Math};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(S+'data.js','utf8')+fs.readFileSync(S+'data2.js','utf8')+fs.readFileSync(S+'data3.js','utf8')+['skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26'].map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+fs.readFileSync(S+'engine.js','utf8')+`;this.X={donNgan,donVan,fxDu,vanNet,KHIEN_TRAN,KEO_TRAN,MAT_TRAN,TANG_TRAN,mucOf,tangOf,phanSuc,CS,keKN,knEff,gocKN,DUYEN,QUA,BAU,SUU_LOAI,suuCua,suuTong,moSuu,VAI_TRO,VT_IDS,vaiTroOf,SPECIES,SP_IDS,KN,NET,netK,knOf,dongKN,moTa,DEM,LUAT,SETS,STAGES,Battle,rngFrom,BANG_HE,HE_IDS,HE_CO,heCo,heThu,heChong,EL,statsOf,powerOf,el1,elMul,expNeed,FX,r2}`,ctx);
module.exports=ctx.X;
const {SP_IDS,SPECIES,Battle,rngFrom,STAGES}=ctx.X;
function fight(A,B,seed,nA=0,nB=0){const b=new Battle([A,B],rngFrom(seed));let n=0;while(b.next()){b.auto(b.cur.side?nB:nA);b.take();if(++n>600)return{w:0,r:b.luotSo}}return{w:b.over,r:b.luotSo,b}}
module.exports.fight=fight;
if(require.main!==module)return;
const pick=(r,n)=>{const a=SP_IDS.filter(i=>!SPECIES[i].mot);const o=[];while(o.length<n)o.push(a.splice(Math.floor(r()*a.length),1)[0]);return o};
const r=rngFrom(42);
for(const [lv,evo] of [[3,0],[10,0],[10,1],[18,1]]){
  const W={},N={};let wins=0,rs=[],to=0;const T=6000;
  for(let i=0;i<T;i++){const a=pick(r,3),b=pick(r,3);const f=fight(a.map(id=>({id,lv,evo})),b.map(id=>({id,lv,evo})),i+1);rs.push(f.r);if(!f.w)to++;if(f.w==1)wins++;
    a.forEach(id=>{N[id]=(N[id]||0)+1;W[id]=(W[id]||0)+(f.w==1)});b.forEach(id=>{N[id]=(N[id]||0)+1;W[id]=(W[id]||0)+(f.w==2)})}
  rs.sort((x,y)=>x-y);
  console.log('lv',lv,evo?'evo':'','bên trái thắng',(wins/T*100).toFixed(1)+'%','vòng p10/50/90',rs[T*.1|0],rs[T*.5|0],rs[T*.9|0],'max',rs[T-1],'treo',to);
  console.log('  ',SP_IDS.filter(i=>!SPECIES[i].mot).map(id=>id+' '+(W[id]/N[id]*100).toFixed(0)).join('  '));
}
for(const g of [1,2,3,5]){let w=0;const T=3000;for(let i=0;i<T;i++){const a=pick(r,3),b=pick(r,3);w+=fight(a.map(id=>({id,lv:10+g,evo:0})),b.map(id=>({id,lv:10,evo:0})),i+9).w==1}console.log('hơn',g,'cấp: thắng',(w/T*100).toFixed(1)+'%')}
