(()=>{
function ivAmerican(v){
 const name=v.name||"";
 return /^en[-_]US$/i.test(v.lang)&&!(/\b(male|david|mark|guy|andrew|brian|eric|christopher|roger|steffan|brandon|ryan|james|alex)\b/i.test(name))&&(/\b(female|zira|jenny|aria|ava|emma|michelle|ana|sara|samantha|allison|susan|victoria|joanna|salli|kimberly|kendra|ivy|danielle|nancy|monica|karen|luna|joelle|sandy|shelley|nicky|zoe|ava multilingual)(?:multilingual|neural)?\b/i.test(name)||/^Google US English$/i.test(name))
}

const synth=window.speechSynthesis,box=$('saraBar'),work=$('saraWork'),drafts={},answers={};
let token=0,active=false,paused=false,advancing=false,utterance;
function add(parent,tag,text){const el=document.createElement(tag);el.textContent=text||'';parent.append(el);return el}
const approved=add(box,'a');approved.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 14px;border:2px solid #ffda89;border-radius:10px;background:linear-gradient(125deg,#ffe4a0,#ffa0cb);color:#172033;font-weight:800;text-decoration:none;margin:5px';const start=add(box,'button'),sample=add(box,'button'),pause=add(box,'button'),stop=add(box,'button'),picker=add(box,'select'),note=add(box,'span');
note.setAttribute('role','status');
const key=()=> 'uc_voice_'+lang+'_sara';
const locale=()=>lang==='es'?'es-MX':'en-US';
function available(){
 const all=synth?.getVoices()||[];
 const normal=v=>String(v.lang||'').replace('_','-').toLowerCase();
 const name=v=>String(v.name||'')+' '+String(v.voiceURI||'');
 const distinctSpanish=v=>normal(v)==='es-mx'&&!/dalia|alonso|jorge|raul|raúl|pablo|renata|candela|carlota|larissa|nuria|gerardo|liberto|luciano|pelayo|yago|cecilio|\bmale\b/i.test(name(v))&&/beatriz|marina|sabina|paulina|\bfemale\b|mujer/i.test(name(v));
 const distinctEnglish=v=>normal(v)==='en-us'&&ivAmerican(v)&&!/jenny|emma|michelle|\\bana\\b|allison|susan|victoria/i.test(name(v));
 const score=v=>(/natural|neural|premium|enhanced/i.test(name(v))?1000:0)+(lang==='es'?(/marina|beatriz/i.test(name(v))?100:/paulina|sabina/i.test(name(v))?40:0):(/\baria\b/i.test(name(v))?150:/ava|sara/i.test(name(v))?80:0));
 return all.filter(v=>lang==='es'?distinctSpanish(v):distinctEnglish(v)).sort((a,b)=>score(b)-score(a))
}
function buttons(){
 approved.href=$('back').href+'#sara-real-examples';approved.textContent=(data.path.includes('modulo-01-')?t('▶ Escuchar ejemplo con la nueva voz aprobada','▶ Listen to example with the newly approved voice'):t('▶ Escuchar ejemplo grabado','▶ Listen to recorded example'));start.textContent=t('Leer láminas · voz temporal','Read slides · temporary voice');sample.textContent=t('Probar voz temporal','Test temporary voice');pause.textContent=paused?t('Continuar','Resume'):t('Pausar','Pause');stop.textContent=t('Detener','Stop');pause.disabled=stop.disabled=!active;
}
function list(){
 let voices=available(),saved='';try{saved=localStorage.getItem(key())}catch{}
 picker.replaceChildren();picker.setAttribute('aria-label',t('Voz temporal del navegador','Temporary browser voice'));
 for(const v of voices)picker.add(new Option(v.name,v.voiceURI||v.name));
 if(voices.some(v=>(v.voiceURI||v.name)===saved))picker.value=saved;
 picker.disabled=start.disabled=sample.disabled=!voices.length;
 if(!voices.length){picker.add(new Option(t('Sin voz mexicana compatible','No compatible US voice'),''));note.textContent=t('No hay una voz femenina mexicana distinta de Dalia disponible aquí. Dalia queda reservada para Ivonne. Puedes leer la explicación o probar otro dispositivo con voces compatibles.','No separate US English voice is available. Try Microsoft Edge with Aria or another compatible voice; the transcript remains available.')}
 else if(!active)note.textContent=t('Voz temporal de lectura: ','Temporary reading voice: ')+(voices.find(v=>(v.voiceURI||v.name)===picker.value)?.name||voices[0].name)
}
function cancel(){
 token++;if(active){synth.cancel();if(synth.paused)synth.resume()}paused=active=false;buttons();note.textContent=''
}
function speak(){
 const id=++token,voice=available().find(v=>(v.voiceURI||v.name)===picker.value);
 if(!voice){cancel();list();return}
 const lines=$('script').textContent.trim().replace(/\bSARA\b/g,'Sara').replace(/\bIA\b/g,'inteligencia artificial').replace(/\bAI\b/g,'A I').split(/(?<=[.!?])\s+/);
 active=true;buttons();let pos=0;
 function next(){
 if(id!==token)return;
 const u=utterance=new SpeechSynthesisUtterance(lines[pos++]);u.lang=locale();u.voice=voice;u.rate=lang==='es'?.92:.96;
 note.textContent=t('Escena ','Scene ')+(i+1)+' / '+data.scenes.length;
 u.onend=()=>{if(id!==token)return;if(pos<lines.length){next();return}
 if(i+1===data.scenes.length){cancel();note.textContent=t('Módulo terminado','Module complete');return}
 advancing=true;i++;render();advancing=false;speak()};
 u.onerror=()=>{if(id!==token)return;cancel();note.textContent=t('No se pudo leer. Prueba otra voz.','Playback failed. Try another voice.')};synth.speak(u)
 }
 next()
}
start.onclick=()=>{cancel();speak()};
sample.onclick=()=>{cancel();const voice=available().find(v=>(v.voiceURI||v.name)===picker.value);if(!voice){list();return}const id=++token;const u=utterance=new SpeechSynthesisUtterance(t('Hola, soy Sara. Vamos a practicar la escritura profesional con claridad, confianza y respeto.','Hello, I’m Sara. Let’s practice professional writing with clarity, confidence, and respect.'));u.lang=locale();u.voice=voice;u.rate=lang==='es'?.92:.96;active=true;buttons();note.textContent=t('Probando voz temporal: ','Testing temporary voice: ')+voice.name;u.onend=()=>{if(id!==token)return;cancel();list()};u.onerror=()=>{if(id!==token)return;cancel();note.textContent=t('No se pudo reproducir la prueba.','Voice test could not play.')};synth.speak(u)};
pause.onclick=()=>{if(paused)synth.resume();else synth.pause();paused=!paused;buttons()};
stop.onclick=()=>{cancel();list()};
picker.onchange=()=>{try{localStorage.setItem(key(),picker.value)}catch{}if(active){cancel();speak()}else list()};
synth?.addEventListener?.('voiceschanged',list);
window.addEventListener('pagehide',cancel);
function activity(){
 work.replaceChildren();
 const back=add(work,'a',t('Abrir la clase, actividad y evaluación ↗','Open lesson, assignment and assessment ↗'));back.href=$('back').href;
 if(!data.path.includes('modulo-01-'))return;
 const current=lang;
 add(work,'h2',t('Tu presentación profesional','Your professional introduction'));
 add(work,'p',t('Escribe de 120 a 180 palabras para un perfil académico o laboral. Incluye tu función, dos habilidades demostrables, un ejemplo y la oportunidad que buscas. Usa datos reales. Prepara una segunda versión y explica tres cambios.','Write 120–180 words for a school or work profile. Include your role, two skills you can demonstrate, an example, and the opportunity you want. Use accurate information. Revise your draft and explain three changes.'));
 const key='sara-m01-notes-'+current;
 if(!drafts[current]){try{drafts[current]=JSON.parse(localStorage.getItem(key))}catch{}if(!Array.isArray(drafts[current]))drafts[current]=['','','']}
 const fields=drafts[current],labels=[t('Borrador','Draft'),t('Versión editada','Edited version'),t('Tres cambios y sus motivos','Three changes and why you made them')];
 labels.forEach((label,j)=>{const wrap=add(work,'label',label),a=add(wrap,'textarea'),counter=add(wrap,'small');a.value=fields[j]||'';a.rows=j===2?3:5;
 a.oninput=()=>{fields[j]=a.value;const count=a.value.trim().split(/\s+/).filter(Boolean).length;counter.textContent=j===2?'':count+t(' palabras',' words')+(count>=120&&count<=180?' ✓':' · 120–180')};a.oninput()});
 const save=add(work,'button',t('Guardar en este navegador','Save in this browser')),msg=add(work,'span');msg.setAttribute('role','status');save.onclick=()=>{try{localStorage.setItem(key,JSON.stringify(fields));msg.textContent=t(' Guardado en este dispositivo.',' Saved on this device.')}catch{msg.textContent=t(' No se pudo guardar.',' Could not save.')}};
 add(work,'h2',t('Comprueba tu aprendizaje','Check your understanding'));
 const qs=[[["¿Qué debe lograr un texto profesional?","Utilizar palabras difíciles.","Ayudar al lector a comprender y actuar.","Ser lo más largo posible."],["Si una cifra no está confirmada, ¿qué haces?","La presentas como cierta.","La eliminas o aclaras que falta verificar.","Pides a la IA que la invente."],["¿Quién responde por la versión final cuando se utiliza IA?","La herramienta.","La persona que revisa y publica el texto.","Nadie."]],[["What should professional writing achieve?","Use difficult words.","Help readers understand and act.","Be as long as possible."],["What should you do with an unverified figure?","Present it as true.","Remove it or state that it needs verification.","Ask AI to make one up."],["Who is responsible for the final version when AI is used?","The tool.","The person who reviews and publishes the text.","Nobody."]]][lang==='es'?0:1];
 const a=answers[current]??=[],feedback=[];
 qs.forEach(([q,...opts],j)=>{const field=add(work,'fieldset');add(field,'legend',(j+1)+'. '+q);
 opts.forEach((v,k)=>{const label=add(field,'label'),input=add(label,'input');input.type='radio';input.name='saraQ'+j;input.checked=a[j]===k;input.onchange=()=>{a[j]=k;feedback[j].textContent='';score.textContent=''};label.append(' '+String.fromCharCode(k+65)+') '+v)});
 feedback.push(add(field,'strong'))});
 const check=add(work,'button',t('Revisar respuestas','Check answers')),retry=add(work,'button',t('Volver a intentar','Try again')),score=add(work,'p');score.setAttribute('role','status');
 check.onclick=()=>{let n=0;qs.forEach((q,j)=>{if(a[j]===1)n++;feedback[j].textContent=a[j]===1?t('Correcto.','Correct.'):a[j]==null?t('Elige una opción.','Choose an option.'):t('Repasa la sección ','Review section ')+(j===2?4:2)+' · B) '+q[2]});score.textContent=t('Aciertos','Correct answers')+' · '+n+' / '+qs.length};
 retry.onclick=()=>{a.length=0;work.querySelectorAll('input').forEach(r=>r.checked=false);feedback.forEach(el=>el.textContent='');score.textContent='';work.querySelector('input').focus()}
}
let last='';
window.updateSara=()=>{if(!advancing)cancel();buttons();list();const state=data.path+lang;if(last!==state){last=state;activity()}};
window.updateSara()
})();