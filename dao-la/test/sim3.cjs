// Cân bằng của mọi dạng lớn: 24 con x 2 nhánh + 6 thú câu đố. node test/sim3.cjs [cấp] [số trận]
const X=require('./sim.cjs'),{SP_IDS,SPECIES,rngFrom,fight}=X;
const lv=+process.argv[2]||12,T=+process.argv[3]||6000,r=rngFrom(+process.argv[4]||77);
const F=[];for(const id of SP_IDS){if(SPECIES[id].mot)F.push([id,0]);else F.push([id,1],[id,2]);}
const team=()=>{const o=[];while(o.length<3){const f=F[Math.floor(r()*F.length)];if(!o.some(x=>x[0]===f[0]))o.push(f);}return o;};
const W={},N={};let rs=[],to=0,l=0;
for(let i=0;i<T;i++){const a=team(),b=team(),mk=t=>t.map(([id,evo])=>({id,lv,evo})),f=fight(mk(a),mk(b),i*13+5);rs.push(f.r);if(!f.w)to++;l+=f.w===1;
 for(const [t,w] of [[a,1],[b,2]])for(const [id,e] of t){const k=id+e;N[k]=(N[k]||0)+1;W[k]=(W[k]||0)+(f.w===w);}}
rs.sort((a,b)=>a-b);console.log('lv',lv,'trái',(l/T*100).toFixed(1),'vòng',rs[T*.1|0],rs[T*.5|0],rs[T*.9|0],rs[T-1],'treo',to);
const p=k=>(W[k]/N[k]*100).toFixed(0);
console.log(SP_IDS.map(id=>SPECIES[id].mot?`${id} ${p(id+0)}`:`${id} ${p(id+1)}/${p(id+2)}`).join('  '));
