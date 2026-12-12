(()=>{
'use strict';
const isRecord=!!document.getElementById('syncUC'),profile=()=>localStorage.getItem('uc.active.v1')||'default',id=profile(),keyName='uc.sync.enabled.'+id;
const validLessons=isRecord?new Set(window.ucLessonList):new Set(paths);
function cleanRecord(data){
 const fail=()=>{throw Error('invalid')};
 if(data?.format!=='UC1'||!Array.isArray(data.reviewed)||!data.assessments||typeof data.assessments!=='object'||Array.isArray(data.assessments)||data.reviewed.some(p=>!validLessons.has(p)))fail();
 const assessments={};
 for(const [key,v] of Object.entries(data.assessments)){
 const [p,l]=key.split('|');
 if(!validLessons.has(p)||!['en','es'].includes(l)||key!==p+'|'+l||!v)fail();
 const {best,latest,total,attempts,date}=v;
 if(![best,latest,total,attempts].every(Number.isSafeInteger)||latest<0||best<latest||best>total||total<1||attempts<1||typeof date!=='string'||!Number.isFinite(Date.parse(date)))fail();
 assessments[key]={best,latest,total,attempts,date};
 }
 return {format:'UC1',reviewed:[...new Set(data.reviewed)],assessments};
}
function combineRecords(a,b){
 const result=cleanRecord(a),incoming=cleanRecord(b);
 result.reviewed=[...new Set([...result.reviewed,...incoming.reviewed])];
 for(const [k,v] of Object.entries(incoming.assessments)){
 const old=result.assessments[k];
 if(!old)result.assessments[k]=v;
 else if(old.total===v.total)result.assessments[k]={...(Date.parse(v.date)>Date.parse(old.date)?v:old),best:Math.max(old.best,v.best),attempts:Math.max(old.attempts,v.attempts)};
 }
 return result;
}
const rk='uc_reviewed_modules_v1',ak='uc_self_assessment_v1';
function localRecord(){return cleanRecord({format:'UC1',reviewed:JSON.parse(window.ucStore.getItem(rk)||'[]'),assessments:JSON.parse(window.ucStore.getItem(ak)||'{}')})}

const root=document.createElement('div'),note=document.createElement('p'),off=document.createElement('button'),open=document.createElement('button');
root.style.cssText='padding:10px 0;display:none';note.setAttribute('role','status');off.type=open.type='button';const now=document.createElement('button');now.type='button';now.onclick=()=>tick();root.append(note,open,now,off);(document.getElementById('syncMsg')||document.getElementById('uc-student')).after(root);
const set=(es,en)=>{root.style.display='block';note.textContent=tr(es,en);now.textContent=tr('Comprobar ahora','Check now');off.textContent=tr('Desvincular equipo','Unlink device');open.textContent=tr('Permitir acceso','Allow access')};
function dbRun(mode,fn){return new Promise((ok,bad)=>{let req=indexedDB.open('uc-private-file',1);req.onupgradeneeded=()=>req.result.createObjectStore('profiles');req.onerror=()=>bad(req.error);req.onsuccess=()=>{const db=req.result,t=db.transaction('profiles',mode),a=fn(t.objectStore('profiles'));t.oncomplete=()=>{db.close();ok(a.result)};t.onabort=()=>{db.close();bad(t.error)}}})}
const connected=()=>profile()===id&&localStorage.getItem(keyName)==='1';
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const bytes=async f=>{if(f.size<49||f.size>550000)throw Error();let b=new Uint8Array(await f.arrayBuffer());if(new TextDecoder().decode(b.slice(0,4))!=='UCS1')throw Error();return b};
async function seal(record,key,salt){const iv=crypto.getRandomValues(new Uint8Array(12));return new Blob(['UCS1',salt,iv,await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(record)))])}
async function unseal(b,key){return cleanRecord(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(20,32)},key,b.slice(32)))))}
const sorted=r=>({format:'UC1',reviewed:[...r.reviewed].sort(),assessments:Object.fromEntries(Object.entries(r.assessments).sort(([a],[b])=>a.localeCompare(b)))});
async function mergeFile({handle,key}){
const f=await handle.getFile(),b=await bytes(f),remote=await unseal(b,key),before=localRecord(),merged=combineRecords(before,remote);
for(const k of Object.keys(remote.assessments))if(before.assessments[k]&&before.assessments[k].total!==remote.assessments[k].total)throw Error();
if(!equal(sorted(remote),sorted(merged))){
const blob=await seal(merged,key,b.slice(4,20)),latest=await handle.getFile();
if(!equal(Array.from(await bytes(latest)),Array.from(b))||!connected()||latest.lastModified!==f.lastModified||latest.size!==f.size||!equal(before,localRecord()))throw Error();
const writer=await handle.createWritable();try{await writer.write(blob);if(!connected()||!equal(before,localRecord()))throw Error();await writer.close()}catch(e){await writer.abort().catch(()=>{});throw e}
}
if(!connected()||!equal(before,localRecord()))throw Error();
if(!equal(sorted(before),sorted(merged))){
window.ucStore.setItem(rk,JSON.stringify(merged.reviewed));window.ucStore.setItem(ak,JSON.stringify(merged.assessments));
if(isRecord)render();else{reviewed=new Set(merged.reviewed);assessmentRecords=merged.assessments;updateProgress()}
}
}
let busy=false,current;
async function tick(){
if(!connected()){root.style.display='none';return}
if(busy)return;busy=true;
try{await navigator.locks.request('uc-file-'+id,{ifAvailable:true},async lock=>{
if(!lock||!connected())return;
current=await dbRun('readonly',s=>s.get(id));if(!current)throw Error();
open.hidden=(await current.handle.queryPermission({mode:'readwrite'}))==='granted';
if(!open.hidden)return set('Sincronización pausada. Autoriza el archivo privado.','Sync paused. Allow access to the private file.');
await mergeFile(current);if(connected()){const time=new Date().toLocaleTimeString(),record=localRecord(),n=record.reviewed.length,m=Object.keys(record.assessments).length;set('Archivo local actualizado · '+time+' · '+n+' módulos revisados · '+m+' autoevaluaciones. Antes de cambiar de equipo, espera a que tu nube termine de sincronizar.','Local file updated · '+time+' · '+n+' reviewed modules · '+m+' self-assessments. Wait for cloud sync before switching devices.')}
})}catch{open.hidden=true;set('No se sincronizó. Revisa permisos, clave y versión del archivo.','Sync failed. Check permissions, key and file version.')}finally{busy=false}}
open.onclick=async()=>{try{await current.handle.requestPermission({mode:'readwrite'});await tick()}catch{set('Acceso pendiente.','Access pending.')}};
async function unlink(){localStorage.removeItem(keyName);root.style.display='none';await dbRun('readwrite',s=>s.delete(id));current=null}
off.onclick=()=>unlink().catch(()=>set('Revisa los datos locales del sitio.','Check local site data.'));
addEventListener('uc-record-reset',()=>unlink().catch(()=>{}));
window.ucAutoLink=async(handle,key)=>{if(profile()!==id||!navigator.locks)throw Error();await dbRun('readwrite',s=>s.put({handle,key},id));localStorage.setItem(keyName,'1');await tick()};
addEventListener('focus',tick);addEventListener('storage',e=>{if(e.key===keyName)tick()});
setInterval(()=>{if(!document.hidden)tick()},30000);tick();
})();