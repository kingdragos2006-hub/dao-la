// Hệ của từng chiêu: dạng nào cũng còn ít nhất một chiêu hệ gốc; đòn đánh không dồn hết vào một hệ có kẻ vô hiệu được; khắc hệ và nội tại tính theo hệ của chiêu
const env=require('./env.cjs');
(async()=>{const e=env({w:926,h:418,dpr:1,seed:3}),g=e.X._ev;await e.tick(200);
const R=JSON.parse(g(`(()=>{const loi=[],dem={},doi=[];let dang=0;const khoi=k=>khoiCua(KN[k]);
for(const id of SP_IDS)for(const v of SPECIES[id].mot?[0]:[0,1,2]){dang++;const s=SPECIES[id],l=knOf(id,v),ten=tenThu(id,v);
  for(const k of l){if(!KN[k].el||!EL[KN[k].el])loi.push(ten+': '+k+' chưa có hệ');for(const x of khoi(k))if(x.el!==KN[k].el)loi.push(k+': khối con khác hệ');if(!nhanKN(k,s.el,0).includes('Hệ '+EL[KN[k].el].ten))loi.push(k+': nhãn không ghi hệ')}
  if(!l.some(k=>KN[k].el===s.el))loi.push(ten+': không còn chiêu hệ gốc');
  const danh=[...new Set(l.filter(k=>khoi(k).some(x=>x.suc)).map(k=>KN[k].el))];
  for(const d in EL)if(danh.length&&danh.every(h=>elMul(h,d)===0))loi.push(ten+': mọi đòn đều bị hệ '+EL[d].ten+' vô hiệu');
  for(const k of l)if(!doi.includes(k)&&KN[k].el!==s.el)doi.push(k);for(const k of l)dem[KN[k].el]=(dem[KN[k].el]||0)+1}
for(const h in HE_CHIEU)for(const m of HE_CHIEU[h].split(' '))if(!KN[m])loi.push('bảng hệ có mã lạ '+m);
// trong trận thật: sát thương nhân theo hệ của chiêu, hệ con dùng không dính vào
const tr=(a,k,d)=>{const b=new Battle([[{id:a,lv:20,evo:0}],[{id:d,lv:20,evo:0}]],rngFrom(5),null),u=b.units[0],v=b.units[1];return b.calc(u,v,k)};
const cap=[['de','huccuon'],['thoiloi','quaybun'],['mang','bemang'],['ngheo','hucnhe'],['muc','xinchu']];
for(const [a,k] of cap)for(const d of SP_IDS){const e1=KN[k].el,w=elMul(e1,SPECIES[d].el,SPECIES[d].el2),x=tr(a,k,d);KN[k].el=null;const n0=KN[k].n;KN[k].n=1;const y=tr(a,k,d);KN[k].el=e1;KN[k].n=n0;if(Math.abs(x-y*w)>y*.02+1)loi.push(k+' vào '+d+': '+x+' khác '+y+'×'+w)}
return JSON.stringify({loi,dem,doi:doi.length,dang})})()`));
for(const l of R.loi)console.log('SAI',l);console.log(`${R.dang} dạng, ${R.doi} chiêu khác hệ gốc, chia hệ ${JSON.stringify(R.dem)}. Lỗi: ${R.loi.length}`);process.exit(R.loi.length?1:0)})().catch(x=>{console.log(x);process.exit(1)});
