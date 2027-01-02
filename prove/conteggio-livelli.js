// Conteggio dei livelli: partite finte vinte, perse e interrotte su tutti i livelli; la scheda "Livelli" deve tornare. Uso: node prove/conteggio-livelli.js cartella
const fs=require('fs'),vm=require('vm'),{chromium}=require('playwright'),T=process.argv[2];
const fogli={},foglio=()=>{const d=[];return{d,appendRow:r=>d.push([...r]),getDataRange:()=>({getValues:()=>d.length?d.map(r=>[...r]):[['']]}),getRange:(r,c)=>({setNumberFormat(){},setValues:v=>v.forEach((q,i)=>{d[r-1+i]=d[r-1+i]||[];q.forEach((x,j)=>d[r-1+i][c-1+j]=x)})})}};
const c=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>fogli[n]||null,insertSheet:n=>fogli[n]=foglio()}),flush(){}},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},ContentService:{createTextOutput:t=>({setMimeType:()=>JSON.parse(t)}),MimeType:{}},Utilities:{formatDate:()=>'2027-01-02'}});
vm.runInContext(fs.readFileSync(__dirname+'/../classifica.gs','utf8'),c);
(async()=>{const b=await chromium.launch();fs.writeFileSync(T+'/conta2.html',fs.readFileSync(T+'/prova.html','utf8').replace('const URL_CLASSIFICA = ""','const URL_CLASSIFICA = "https://script.google.com/finto/exec"'));
const p=await b.newPage({viewport:{width:360,height:640}});p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/finto/**',r=>r.fulfill({json:r.request().method()==='POST'?c.doPost({postData:{contents:r.request().postData()}}):c.doGet({parameter:{}})}));
await p.goto('file://'+T+'/conta2.html');await p.waitForTimeout(500);
// per ogni livello: perde, interrompe, vince, poi lo rifà vincendo e perdendo
const out=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;const out=[];for(const i of[0,1,2,3,4,5,20,21,22,23,24,25,26,27,28,29,40]){const e=[];for(const come of['perde','interrompe','vince','vince','perde']){tries=5;runCompleta=true;tot=0;intro(i);[...document.querySelectorAll('#card button')].find(x=>x.textContent==='Inizia').click();let n=0;
 while(!['intro','over','menu'].includes(mode)&&n++<14000){if(mode==='play'&&ready&&n===60)tira(1.2,3,180);if(mode==='play'&&n===400){if(come==='vince'){pts=L.t;mode='vinto';grace=.2}else if(come==='interrompe')break;else time=.01}tick(1/120)}
 e.push(mode)}out.push([i,e.join()])}return out});await p.waitForTimeout(700);
const r=fogli.Livelli.d.slice(1);console.log(fogli.Livelli.d[0].join(' | '));const storti=r.filter(q=>q.slice(2).join()!=='3,1,1,1,50%,2');console.log('livelli',r.length,'sbagliati',storti.length);for(const q of storti)console.log(q.join(' | '),out.map(x=>x.join(' ')).join(' / ').slice(0,300));await b.close()})()
