const {chromium}=require('playwright'),[,,T,F]=process.argv;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+T+'/'+F);await p.waitForTimeout(400);
await p.evaluate(()=>{window.requestAnimationFrame=()=>0});
for(const [ritmo,start,pt] of[[.2,8,8],[.2,9,9],[.2,10,9],[.2,12,9],[1.2,9,9],[2.5,11,9],[.2,20,29]]){
console.log('--- '+F+' pausa',ritmo,'tiro',start,'punti',pt);console.log(await p.evaluate(([ritmo,start,pt])=>{intro(MARE);document.querySelector('#over .go').click();tiriMare=start;pts=pt;let att=pt;const out=[];let t=0,v=null,v0=0,mosso=0,torna=0,ass=null,pr=0;
for(let i=0;i<120*26;i++){tick(1/120);t+=1/120;difese=0;if(mode!=='play')return out.join('\n')+' MODE '+mode;
 if(voce!==v){if(v&&t-v0<2.5)out.push('   ^ tagliata dopo '+(t-v0).toFixed(1)+'s');if(voce)out.push(t.toFixed(1)+' '+voce.s);v=voce;v0=t}
 if(assente&&!ass){ass=assente;window.x0=ass.d.x;out.push(t.toFixed(1)+' * piove')}
 if(ass&&!mosso&&Math.abs(ass.d.x-window.x0)>.01&&!ass.torna){mosso=1;out.push(t.toFixed(1)+' * esce')}
 if(ass&&ass.torna&&!torna){torna=1;out.push(t.toFixed(1)+' * rientra')}
 pts=att;if(ready){pr+=1/120;if(pr>ritmo){pr=0;tira(.1,VREF,180);if(att<12||att===29)att++}}
}return out.join('\n')},[ritmo,start,pt]))}
await b.close()})().catch(e=>console.log('TEST',e.message.slice(0,300)))
