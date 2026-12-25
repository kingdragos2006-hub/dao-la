// dựng đường tiếng đúng như trên điện thoại: máy chạy 48000 mẫu một giây. node may48.cjs [tốc độ]
const fs=require('fs'),{OfflineAudioContext}=require('node-web-audio-api');const G=__dirname+'/../../src/';const SRm=+process.argv[2]||48000;
const src='let scr={name:"map"},S={opt:{}};const HOT_ROUND=99,STAGES=[],AREAS=[],document={addEventListener(){}},Tran3D={mo(){}};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));'+['am','tiengthu','tieng','nhac'].map(f=>fs.readFileSync(G+f+'.js','utf8')).join('\n')+';return {Am,Nhac,TG,sfx,audioWake}';
const ac=new OfflineAudioContext(2,SRm*2,SRm);const win={AudioContext:function(){return ac}};const {Am}=new Function('window',src)(win);
console.warn=(...a)=>console.log('CẢNH BÁO',...a.map(x=>x&&x.message||x));console.log('mở',Am.mo(),'| hỏng',Am.hong,'| ac',!!Am.ac,'| đường nhạc',!!Am.nhac,'| đường tiếng',!!Am.tieng,'| mở lần hai',Am.mo());
