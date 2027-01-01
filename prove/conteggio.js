// Conteggio delle partite: script con un foglio finto, poi il gioco con un indirizzo finto (niente arriva al foglio vero). Uso: node prove/conteggio.js cartella
const fs=require('fs'),vm=require('vm'),{chromium}=require('playwright'),T=process.argv[2];
const fogli={},foglio=()=>{const d=[];return{d,appendRow:r=>d.push([...r]),getDataRange:()=>({getValues:()=>d.length?d.map(r=>[...r]):[['']]}),getRange:(r,c,n=1,m=1)=>({setNumberFormat(){},setValues:v=>v.forEach((q,i)=>{d[r-1+i]=d[r-1+i]||[];q.forEach((x,j)=>d[r-1+i][c-1+j]=x)})})}};
let giorno='2027-01-01';const c=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>fogli[n]||null,insertSheet:n=>fogli[n]=foglio()}),flush(){}},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},ContentService:{createTextOutput:t=>({setMimeType:()=>JSON.parse(t)}),MimeType:{}},Utilities:{formatDate:()=>giorno}});
vm.runInContext(fs.readFileSync(__dirname+'/../classifica.gs','utf8'),c);const manda=o=>c.doPost({postData:{contents:JSON.stringify(o)}});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}}),posta=[];p.on('pageerror',e=>console.log('ERR',e.message));
 fs.writeFileSync(T+'/conta.html',fs.readFileSync(T+'/prova.html','utf8').replace('const URL_CLASSIFICA = ""','const URL_CLASSIFICA = "https://script.google.com/finto/exec"'));
 await p.route('**/finto/**',r=>{if(r.request().method()==='POST'){const d=JSON.parse(r.request().postData());posta.push(d);return r.fulfill({json:manda(d)})}return r.fulfill({json:c.doGet({parameter:{}})})});
 await p.goto('file://'+T+'/conta.html');await p.waitForTimeout(600);
 const gioca=async(i,tiri)=>{await p.evaluate(i=>{tries=5;intro(i)},i);await p.waitForTimeout(200);await p.evaluate(()=>{[...document.querySelectorAll('#card button')].find(x=>/^(Inizia|Ci provo)$/.test(x.textContent)).click()});
  for(let k=0;k<tiri;k++){await p.waitForFunction(()=>ready,null,{timeout:6000});await p.waitForTimeout(700);await p.mouse.move(180,560);await p.mouse.down();await p.mouse.move(182,400,{steps:4});await p.mouse.move(184,300,{steps:3});await p.mouse.up();await p.waitForTimeout(300)}};
 await gioca(1,2);await gioca(1,0);await gioca(21,1);await gioca(40,1);await gioca(6,2);await p.waitForTimeout(400);
 console.log('inviati',posta.map(d=>JSON.stringify(d)).join(' '));giorno='2027-01-02';manda({conta:'rimini'});console.log('sconosciuto',JSON.stringify(manda({conta:'x'})));
 console.log(JSON.stringify(fogli.Partite.d));console.log('punteggio',JSON.stringify(manda({nome:'Prova Uno',punti:50,livello:2,gara:'serio',codice:'abc'})));await b.close()})()
