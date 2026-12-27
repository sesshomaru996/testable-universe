// node checks.js 0|1|2      0: same seed, same universe. 1: nothing lost, 49 settings (about ten seconds). 2: a touch changes only what comes after
const fs=require('fs'),path=require('path');const src=['model.js','net.js','uni.js'].map(f=>fs.readFileSync(path.join(__dirname,'parts',f),'utf8')).join('\n');
const {Universe}=new Function('module','crypto',src+';return {Universe}')({},require('crypto').webcrypto);
const base={seed:'2026',level:1,change:0,surplus:1,ties:6,same:true,local:true,decay:true,truly:false,bounce:false};
 const mk=(o,q)=>new Universe({...base,...o},q).finish(); let bad=0; const ok=(c,m)=>{if(!c)bad++;console.log((c?'ok  ':'SAI ')+m);};
const part=+(process.argv[2]||0);
if(part===0){ // lặp lại
 for(const o of [{},{change:-50},{change:50},{level:0},{surplus:0},{ties:4},{ties:8},{same:false},{local:false},{decay:false}]){const a=mk(o),b=mk(o);ok(a.code===b.code&&a.frames.every((f,i)=>f.S===b.frames[i].S&&f.n===b.frames[i].n),'lặp lại '+JSON.stringify(o)+' '+a.code);}
 ok(mk({seed:'7'}).code!==mk({}).code,'hạt khác ra khác'); ok(mk({truly:true}).code!==mk({truly:true}).code,'ngẫu nhiên thật ra khác');
 const t=mk({truly:true}),t2=mk({truly:true},{tape:t.tape.slice()});ok(t.code===t2.code,'băng ghi lại đúng');
}
if(part===1){ // khối lượng bảo toàn, kết thúc theo luật
 for(const l of [-1,-.5,0,.5,1,1.5,2])for(const c of [-100,-50,-10,0,10,50,100]){const U=mk({level:l,change:c,seed:'x'+l+c},{keep:false});let M=0;U.net.m.forEach((m,i)=>M+=U.net.alive[i]?m:0);const F=U.frames[U.frames.length-1];
  const mono=U.frames.every((f,i)=>!i||f.y>=U.frames[i-1].y), fin=U.frames.every(f=>isFinite(f.S)&&isFinite(f.lna));const S=U.frames.every((f,i)=>!i||f.S>=U.frames[i-1].S-1e-9);
  const w=Math.abs(M-676)<1e-6&&mono&&fin&&S&&(U.fate!=='crunch'||F.n===1)&&(U.fate!=='rip'||F.torn===5);if(!w||c===0||l===1)ok(w,`mức ${l} đổi ${c}: ${U.fate} hết ${U.end===Infinity?'-':U.end.toFixed(1)} n=${F.n} khối=${M.toFixed(3)} last=${U.life&&U.life.last?U.life.last.toFixed(1):'-'} S↑${S} mono ${mono}`);else console.log('ok   ',l,c,U.fate,U.end.toFixed(1));}
}
if(part===2){ // cửa hậu
 const A=mk({}); for(const f of [150,330,700,1000,1120]){const s=A.shots[A.frames[f].shot],i=s.ids[5];const B=mk({},{drops:[{f:f+1,i,m:12,x:0,y:0}]});const pre=A.frames.slice(0,f+1).every((q,k)=>q.n===B.frames[k].n&&q.S===B.frames[k].S);ok(pre,'trước lúc can thiệp y nguyên, f='+f+' y='+A.frames[f].y.toExponential(1)+' last '+A.life.last.toFixed(1)+' -> '+B.life.last.toFixed(1)+' n '+A.frames[1100].n+'->'+B.frames[1100].n);}
 for(const o of [{surplus:3},{surplus:3,level:0,same:false},{surplus:.25}]){const U=mk(o);console.log('last',JSON.stringify(o),U.life.last.toFixed(1),'min',Math.min(...U.life.gone.filter(v=>v)).toFixed(1));}
}
console.log('lỗi',bad); process.exit(bad?1:0);
