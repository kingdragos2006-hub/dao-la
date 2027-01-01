// Leo Cây Đa bằng máy sau khi phá đảo: cành cao nhất theo số trận
const fs=require('fs'),vm=require('vm'),path=require('path');const S0=process.env.SRC?path.resolve(process.env.SRC)+'/':path.join(__dirname,'../src/');const ctx={console,Math,process};vm.createContext(ctx);
const camp=fs.readFileSync(path.join(__dirname,'campaign.cjs'),'utf8');const run=camp.slice(camp.indexOf('// KBO=1'),camp.indexOf('this.run=run'));
vm.runInContext(['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','progress'].map(f=>fs.readFileSync(S0+f+'.js','utf8')).join('\n')+'\n'+run+`
function care(S,rnd){for(const id of Object.keys(S.own))if(canEvo(S,id))evolve(S,id,rnd()<.5?2:1);S.team=Object.keys(S.own).sort((a,b)=>powerOfU(unitOf(S,b))-powerOfU(unitOf(S,a))).slice(0,3);autoEquip(S);
 for(const g of S.bag.slice())if(!wornBy(S,g.id)&&S.bag.length>20&&g.q<3)raGear(S,g);
 for(const id of S.team)for(const g of gearOf(S,id))if(g){const l=ghepDuoc(S,g).slice(0,2);if(l.length===2&&g.q<4&&S.xu>=ghepGia(g).xu&&S.ho>=ghepGia(g).ho)ghepGear(S,g,l,rnd);while(nangGear(S,g,rnd));}}
const cp=[25,50,100,200],R=cp.map(()=>[]),LV=cp.map(()=>[]),GM=[];for(let s=1;s<=24;s++){const o=run(s,.2),S=o.S,rnd=rngFrom(s+999);let f=0;for(let k=1;k<=200;k++){care(S,rnd);const up=f<2,n=up?S.tang+1:Math.max(1,S.tang-1);const foes=daFoes(n),b=danh(S,{canh:n},foes,rnd,daNoise(n),.1,canhOf(n).luat);const w=b.over===1;settle(S,{canh:n},w,foes,rnd,b.tk);f=up?(w?0:f+1):f>4?0:f+1;const i=cp.indexOf(k);if(i>=0){R[i].push(S.tang);LV[i].push(S.own[S.team[0]].lv)}}GM.push([Object.keys(S.own).length,S.xu,S.mai,S.ho,gearOf(S,S.team[0]).map(g=>g?'q'+g.q+'+'+g.lv:'-').join(' ')])}
const md=a=>a.sort((x,y)=>x-y)[a.length>>1];cp.forEach((k,i)=>console.log('sau',k,'trận: cành giữa',md(R[i]),'thấp',R[i][0],'cao',R[i][R[i].length-1],'cấp',md(LV[i])));console.log(GM.slice(0,5).map(x=>x.join(',')).join(' | '))
`,ctx);
