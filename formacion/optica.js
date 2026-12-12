(()=>{
const base=new URL('./renders-uc/',document.currentScript.src);
window.ucPlateUrl=(t,n)=>new URL(t+'-'+String(n).padStart(2,'0')+'.webp',base).href;
window.ucRendered=(t,n)=>'<svg class="uc-optic uc-render" viewBox="0 0 600 440" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image width="600" height="440" preserveAspectRatio="xMidYMid slice" href="'+ucPlateUrl(t,n)+'"/></svg>';
})();
// Minerva B. Escorza · Universo Creativo | Original procedural study illustrations
(()=>{
const names=['ivonne','sara','genoveva','aime','alejandro','estrellita','polo'];
const tones=['#ffaf65','#f8bd90','#ba9aff','#f4cf77','#49dfcc','#ee84bd','#b1a3ff'];
const tau=Math.PI*2,cos=Math.cos,sin=Math.sin,R=x=>Math.round(x*10)/10,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
window.ucOptics=function(t,n,uid,phase=0,turn=0,spread=false){
const topic=['016025613421351640632','151121513216415326121','226411153625062416631','326533042504335610253','401224401654253046421','504251652562564035641','613135610562463624216'],who=Math.max(0,names.indexOf(t)),k=Number(topic[who][n-1]??who),level=Math.floor((n-1)/7),seed=37*n+k*17+who*7,accent=tones[who],gold='#e9c888',steel='#8898ad',white='#fffbeb',q=uid+'u',g=id=>'url(#'+q+id+')',a=(turn-23+(n%5-1)*7)*Math.PI/180,spin=a+phase*.14,sep=spread?1:0;
const grad=(id,c,rad=false)=>{let tag=rad?'radialGradient':'linearGradient';return '<'+tag+' id="'+q+id+'" '+(rad?'cx=".48" cy=".44"':'x1="0" x2=".92" y2=".45"')+'>'+c.map((v,i)=>'<stop offset="'+i/(c.length-1)+'" stop-color="'+v+'"/>').join('')+'</'+tag+'>'};
let out='<svg xmlns="http://www.w3.org/2000/svg" class="uc-optic" viewBox="0 0 600 440" aria-hidden="true"><defs>'+grad('sky',['#22354b','#101e31','#060c17','#030710'],true)+grad('metal',['#091321','#455264','#b3bcc4','#2e415a','#0c1421','#495967','#020713'])+grad('gold',['#6c4425','#ffe7b7','#987041','#fff4ce','#a47036'])+grad('glass',['#0a1524','#263850','#101d2e','#39465a','#0b1521'])+grad('light',[white,accent,'#263342','#09101d'],true)+grad('black',['#151f2f','#050b14','#101b29'])+'</defs>';
const path=(d,f='none',s='none',w=1,o=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'" stroke-linejoin="round"/>',line=(p,s,w=1,o=1)=>path('M'+p.join('L'),'none',s,w,o),ell=(x,y,w,h,f,s='none',sw=1,o=1)=>'<ellipse cx="'+R(x)+'" cy="'+R(y)+'" rx="'+R(w)+'" ry="'+R(h)+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'" opacity="'+o+'"/>',dot=(x,y,r,c)=>ell(x,y,r*3,r*3,c,'none',0,.09)+ell(x,y,r,r,c),ring=(r,c,o=1,w=1)=>ell(300,214,r,r,'none',c,w,o);
out+=path('M0 0H600V440H0Z',g('sky'))+seq(19,i=>line([[0,i*25],[600,i*25]],steel,.5,.09))+seq(25,i=>line([[i*25,0],[i*25,440]],steel,.5,.09));
out+=ring(190,steel,.28,.65)+ring(177,accent,.28,.6)+seq(96,i=>{let b=i*tau/96+spin*.12;let pt=r=>[R(300+cos(b)*r),R(214+sin(b)*r)];return line([pt(184),pt(i%8?187:193)],i%8?steel:gold,i%8?.65:1.5,.64)});
out+=seq(12,i=>{let d=i<6?-1:1,j=i%6,h=112+j*41,xx=300+d*(215+((seed+j*7)%37));return line([[300+d*300,h],[xx,h],[xx-d*22,h+22],[300+d*127,h+22]],j%2?accent:steel,.8,.44)+dot(xx,h,j%3?1.3:2.2,j%2?accent:gold)});
out+=path('M22 44V22H46M554 22H578V44M22 396V418H46M554 418H578V396','none',gold,1.2,.8)+seq(21,i=>path('M'+(219+i*8)+' 416h5','none',i===n-1?accent:steel,i===n-1?5:1,i===n-1?1:.45));
const P=(x,z,h=0)=>[R(300+x*cos(spin)-z*sin(spin)),R(297+(x*sin(spin)+z*cos(spin))*.455-h)],poly=(p,f,s=steel,w=.8,o=1)=>path('M'+p.join('L')+'Z',f,s,w,o);
function box(x,z,h,w,d,y,fill,edge=steel){
let v=[[-1,-1],[1,-1],[1,1],[-1,1]],plane=l=>v.map(([i,j])=>P(x+i*w/2,z+j*d/2,l)),u=plane(h),b=plane(h-y);
return seq(4,i=>{let j=(i+1)%4;return u[j][0]<u[i][0]?poly([u[i],u[j],b[j],b[i]],i%2?g('metal'):g('black'),edge,.65):''})+poly(u,fill,edge,1);
}
function disk(y,r,h,face,edge=steel){let b=r*.29;return path('M'+(300-r)+' '+y+'a'+r+' '+b+' 0 0 0 '+2*r+' 0v'+h+'a'+r+' '+b+' 0 0 1 '+(-2*r)+' 0Z',g('metal'),steel,.5)+ell(300,y,r,b,face,edge,1.3)}
const orbit=(y,r,b,c,count)=>ell(300,y,r,b,'none',c,.7,.6)+seq(count,i=>{let theta=i*tau/count+spin;return dot(300+r*cos(theta),y+b*sin(theta),i%3?1.5:3,i%3?c:white)});
out+=ell(300,340,185,38,'#00040a','none',0,.6)+orbit(332,180,44,accent,12);
if(k===0||k===1){
const w=k?182:216,d=k?234:186,N=3+level,step=40+sep*10;
out+=box(0,0,8,w+16,d+14,14,g('metal'));
for(let i=0;i<N;i++){
let h=31+i*step;
out+=box(0,0,h,w-i*6,d-i*5,k?5:14,g(i===N-1?'glass':'black'),i===phase%N?accent:steel);
if(!k)out+=seq(15,j=>line([P(-86+j*12,86-i*3,h),P(-86+j*12,101-i*3,h)],g('gold'),3))+seq(9,j=>line([P(88-i*3,-60+j*14,h),P(106-i*3,-60+j*14,h)],gold,2));
if(i<N-1)out+=seq(4,j=>{let x=j%2?67:-67,z=j>1?70:-70;return line([P(x,z,h),P(x,z,h+step)],accent,1.1,.7)});
}
let h=31+(N-1)*step+1;
if(!k){
out+=seq(13,j=>seq(2,l=>{let side=l?-1:1;return line([P(side*26,(j-6)*5,h),P(side*(42+j%3*5),(j-6)*6,h),P(side*66,(j-6)*10,h),P(side*85,(j-6)*10,h)],j%4?steel:accent,1,.8)}));
out+=box(0,0,h+9,87,87,8,g('gold'),gold)+box(0,0,h+14,76,76,5,g('black'),white);
out+=seq(7,i=>seq(7,j=>{let x=(i-3)*9,z=(j-3)*9;return poly([P(x,z,h+15),P(x+7,z,h+15),P(x+7,z+7,h+15),P(x,z+7,h+15)],(i*3+j*7+seed)%11<3?accent:'#364760',steel,.4)}))
}else{
out+=seq(15,j=>{let z=-82+11*j;return line([P(-58,z,h),P(j===0?5:60-((j*23+seed)%44),z,h)],j%5?steel:gold,j%5?1.5:3)})+line([P(-72,-86,h),P(-72,85,h)],accent,2);
let z=35*sin(spin*2+n);out+=line([P(-100,z,h+4),P(100,z,h+4)],accent,9,.16)+line([P(-100,z,h+4),P(100,z,h+4)],white,1.7)
}
}else if(k===2||k===6){
out+=disk(314,141,16,g('black'),gold)+disk(306,116,6,g('glass'))+orbit(295,94,23,accent,16);
const cy=201-sep*22,r=105+level*5;
out+=ell(300,cy,r,r,g('glass'),accent,1.2);
if(k===2){
let pts=[];for(let i=0;i<92;i++){let z=1-2*i/91,x=Math.sqrt(1-z*z),b=i*2.39996+spin+n;pts.push([R(300+r*x*cos(b)),R(cy+r*z),x*sin(b)])}
for(let i=0;i<pts.length;i++){let p=pts[i];for(let j of [i+5,i+8,i+13])if(pts[j])out+=line([p.slice(0,2),pts[j].slice(0,2)],p[2]>0?accent:steel,.8,p[2]>0?.65:.23)}
out+=pts.map(p=>dot(p[0],p[1],p[2]>0?2.5:1,p[2]>.65?white:accent)).join('')
}else{
out+=seq(9+level,i=>ell(300,cy,r-i*6,r-i*6,'none',g(i%3?'metal':'gold'),i%3?3:2));
out+=seq(12,i=>{const b=spin+i*tau/12,pt=(rad,off)=>[R(300+rad*cos(b+off)),R(cy+rad*sin(b+off))];return poly([pt(86,0),pt(97,.21),pt(60,.93),pt(44,.84)],g('metal'),gold,.55)})+ell(300,cy,40,40,g('light'),white,1.3);
}
out+='<g transform="rotate('+R(-28+turn*.48)+' 300 '+cy+')">'+orbit(cy,156+sep*12,33,accent,9+level)+'</g>';
}else if(k===5){
let landscape=(x,z)=>P(x,z,58+32*cos((x+n*7)*.023)*sin(z*.027+spin)+66*Math.exp(-((x-31)**2+(z+26)**2)/5000));
for(let i=0;i<33;i++){let z=-135+i*8;let row=Array.from({length:36},(_,j)=>landscape(-140+j*8,z));out+=line(row,i%4?accent:white,i%4?.9:1.6,.8)+line(Array.from({length:36},(_,j)=>landscape(z,-140+j*8)),steel,.72,.7)}
for(let i=0;i<5+level;i++){let p=landscape(100*sin(i*7+n),99*cos(i*3+n));out+=line([p,[p[0],p[1]-48]],accent,1.3)+dot(p[0],p[1]-48,3.1,white)}
}else{
const N=k===3?4:3,space=k===3?55:74;
out+=box(0,0,0,246,246,11,g('glass'));
let cols=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){let x=(i-(N-1)/2)*space,z=(j-(N-1)/2)*space;cols.push([x,z,P(x,z)[1],(seed+i*13+j*11+i*j*3)%17])}
cols.sort((a,b)=>a[2]-b[2]);for(const [x,z,depth,m] of cols){
let h=32+Math.round((m/17)*127)+(depth<280?29:0);
if(k===3){out+=box(x,z,h,38,38,h,g('glass'))+box(x,z,h+4,39,39,4,m>11?g('gold'):g('metal'),accent)}
else{let count=2+(m%4);for(let i=0;i<count;i++){let y=28+i*(29+sep*8);out+=box(x,z,y,54,54,21,g('glass'),i===count-1?accent:steel)+line([P(x-18,z+27,y-7),P(x+18,z+27,y-7)],i%2?accent:gold,1.7)}}
}
}
return out+'</svg>';
};
})();

window.ucStudyVector=function(xml,t,n,lang){
const allowed=['ivonne','sara','genoveva','aime','alejandro','estrellita','polo'],tr=(es,en)=>lang==='en'?en:es;
function localSheet(xml,n){
 const pairs=[[],[2,5,7,9,11,14,18],[2,4,6,8,10,13,15],[2,5,7,10,12,14],[2,6,9],[2,14,16],[2,5,8,10],[2,6,9,12,15]][n];
 const special={5:{6:tr('Wi-Fi o cable','Wi-Fi or cable'),8:tr('Router o punto de acceso','Router or access point')},6:{4:tr('01 / CASO','01 / CASE'),7:tr('02 / APLICACIÓN','02 / APPLICATION'),8:tr('¿Falla el router? · Hipótesis','Router failure? · Hypothesis')}}[n]||{};
 const nodes=[...xml.matchAll(/<text\b([^>]*)>(.*?)<\/text>/gs)];
 if(nodes.length!==[0,23,17,16,12,18,12,18][n])return null;
 let j=0;
 const spoken=[];return xml.replace(/<text\b([^>]*)>(.*?)<\/text>/gs,(_,attrs,value)=>{
 const i=j++;
 if(pairs.includes(i-1))return '';
 if(pairs.includes(i)){
 const second=nodes[i+1];
 value=tr(value,second[2]);
 const y=Number(attrs.match(/\by="(\d+)"/)[1]),y2=Number(second[1].match(/\by="(\d+)"/)[1]);
 attrs=attrs.replace(/\by="\d+"/,'y="'+Math.round((y+y2)/2)+'"');
 if(lang==='en')attrs=attrs.replace(/font-size="\d+"/,'font-size="'+Math.min(+attrs.match(/font-size="(\d+)"/)[1],+second[1].match(/font-size="(\d+)"/)[1]+(i===2?5:1))+'"')
 }else if(i>1&&value.includes(' / '))value=value.split(' / ')[lang==='en'?1:0];
 if(special[i])value=special[i];
 if(n===5&&i===8)attrs=attrs.replace('font-size="19"','font-size="16"');
 if(i>1)spoken.push(value);return '<text'+attrs+'>'+value+'</text>'
 }).replace(/<(title|desc)\b([^>]*)>(.*?)<\/\1>/gs,(_,tag,a,v)=>'<'+tag+a+'>'+(tag==='desc'?spoken.join('. '):v.split(' / ')[lang==='en'?1:0]||v)+'</'+tag+'>')
}
function plan(i,r){
let pairs=[2],extra=[],over={};
function pair(...a){pairs.push(...a)}
if(i%21>=11){
let starts=['01','02','03','04'].map(x=>r.indexOf(x,5));
let en=[];
starts.forEach((j,k)=>{let end=starts[k+1]??(i===36||i===38||i===54?j+6:j+5);pair(j+1,end-2);if(end-j===6)extra.push(j+3);en.push(r[j+2])});
let c=r.findIndex(x=>x.startsWith('CASO PR'));
pair(c+1,r.length-3);
if(i===104){pairs.splice(pairs.indexOf(c+1),1,c+2);extra.push(c+1)}
if([18,20,39,40,41,60,62,102,103,104,123,124,125,145].includes(i))pair(26,28,30,32);
if([16,17,37,38,58,59,80,100,142,143].includes(i))en.forEach((v,j)=>over[c-4+j]=v);
if(i===78)pair(c-2);
if(i===141)pair(27,30);
}else{
let m={106:[],7:[7,11,15,22],21:[6,9,12,15],22:[4,6,8,10,13,15],23:[5,7,10,12,14],24:[5,7,10],25:[14,16],26:[10],27:[15],42:[5,7,9,11,14,16,18],44:[6,9,11,13],48:[6,9,12,15],63:[6,9,12,15,18],65:[5,7,10,12,14],67:[14,16],68:[10],71:[7,11,18],84:[8,10,12,14,16,18],85:[19,21],87:[6,9],88:[16],92:[11,18],105:[11,14,17],108:[6,9],110:[8,10],111:[9,12,15],115:[11,18],126:[5,7,9,11,13,15,17,19],128:[10],135:[7,11,15,18],136:[7,15,18]};
for(let [a,set] of [[[7,11,15,18],[8,9,10,29,30,31,50,51,72,113,114]],[[15],[28,49,70,91,112,133]],[[18],[52,73,93,94,134]],[[4,6,8,10,13,15],[43,64,127]],[[5,7,10],[45,66]],[[14,16],[46,109,130]],[[10],[47,86,89,131]],[[6,9,12,15],[69,90,132]],[[6,9,11,13],[107]],[[6,9],[129]]])if(set.includes(i))m[i]=a;
if(!m[i])throw Error(i);
pair(...m[i]);}
return {pairs,extra,over}}
function adapt(xml,i){
const re=/<text\b([^>]*)>(.*?)<\/text>/gs;
const rows=[...xml.matchAll(re)].map(m=>m[2].replace(/<[^>]+>/g,''));
const {pairs,extra,over}=plan(i,rows);
const en=lang==='en';
const custom={
14:{27:['v2 · Aprobado','v2 · Approved'],28:['Licencia propia','Owned license'],29:['Responsable: equipo de diseño','Owner: Design team']},
21:{18:['«No funciona, revísalo».','“It’s broken. Check it.”'],24:['Claridad','Clarity']},
36:{28:['Documento original','Original document'],30:['Fuente independiente','Independent source']},
57:{28:['Fecha: 2026-12-10','Date: 2026-12-10'],30:['Autor: Equipo A','Author: Team A'],31:['Estado: Revisado','Status: Reviewed']},
71:{6:['Canal A','Channel A'],10:['Canal B','Channel B'],16:['Costo/venta: 50 / 60 MXN','Cost/sale: 50 / 60 MXN']},
99:{29:['Revisar → aprobar → aplicar → verificar','Review → approve → apply → verify']},
105:{5:['I','S'],6:['S','E'],7:['I = Inicio','S = Start'],8:['S = Salida','E = Exit'],9:['◆ Semilla','◆ Seed']},
134:{12:['Evitar división por cero','Avoid division by zero']},
140:{47:['18 aprobadas · 2 fallidas','18 passed · 2 failed']}
};
function label(x,j){
 if(custom[i]?.[j])return custom[i][j][+en];
 if(j<=1)return x;
 if(en&&over[j])return over[j];
 if(i===67&&en&&x.includes("c/u"))return x.replace('c/u','each');
 if(i===33&&x.startsWith('18 DIC'))return tr('18 DIC · 10:00 AM','DEC 18 · 10:00 AM');
 if(/^\d+ \/ \d+$|^GET →/.test(x))return x;
 if(/^\d+ \/ .* · /.test(x))return x.slice(0,2)+' / '+x.slice(5).split(' · ')[+en];
 if(x.startsWith('18 aprobadas /'))return tr('18 aprobadas · 2 fallidas','18 passed · 2 failed');
 const a=x.split(/ \/ *(?=[^ ])/);
 if(a.length!==2)return x;
 if(x.startsWith('PUNTUACIÓN /'))return tr('PUNTUACIÓN · 0–4',a[1]);
 if(!en)return a[0];
 if(/^\d+ min restantes/.test(x))return a[0].split(' restantes')[0]+' left';
 if(/^\d+ /.test(x)&&!/^\d/.test(a[1]))return a[0].split(' ')[0]+' '+a[1];
 if(/^(150 USD|POSIX|ESCORZALUZ|TERMINAL) ·/.test(x))return a[0].split(' ·')[0]+' · '+a[1];
 return a[1]
}
let j=-1,spoken=[];
let result=xml.replace(re,(all,attrs,raw)=>{
 j++;
 if((en&&(pairs.includes(j)||extra.includes(j)))||(!en&&pairs.includes(j-1)))return '';
 if(i===21&&(en?[19,20,21]:[22,23]).includes(j))return '';
 let x=rows[j],v=pairs.includes(j)||pairs.includes(j-1)||extra.includes(j)?x:label(x,j);
 if(j>1)spoken.push(v);
 if(j===3&&en)attrs=attrs.replace(/fill="[^"]*"/,'fill="white"');
 if(v!==x){
 const t=raw.match(/^<tspan[^>]*>/);
 raw=t?t[0]+v+'</tspan>':v;
 if(v.length>x.length*1.08)attrs=attrs.replace(/font-size="(\d+)"/,(_,s)=>'font-size="'+Math.max(12,Math.round(s*x.length/v.length))+'"');
 }
 return '<text'+attrs+'>'+raw+'</text>'
});
return result.replace(/<(title|desc)\b([^>]*)>(.*?)<\/\1>/gs,(_,tag,a)=>'<'+tag+a+'>'+(tag==='title'?rows[en?3:2]:spoken.join('. '))+'</'+tag+'>')
}

const base=t==='ivonne'&&n<=7?localSheet(xml,n):adapt(xml,allowed.indexOf(t)*21+n-1);
if(!base)return null;
const theme=['#ffaf65','#f8bd90','#ba9aff','#f4cf77','#49dfcc','#ee84bd','#b1a3ff'][allowed.indexOf(t)];
const h=Number(base.match(/viewBox="0 0 1000 (\d+)"/)?.[1]);if(!h)return base;
const border='<g fill="none" stroke="'+theme+'" stroke-width="2"><path d="M15 65V15H38 M962 15H985V65 M15 '+(h-65)+'V'+(h-15)+'H38 M962 '+(h-15)+'H985V'+(h-65)+'"/>'+Array.from({length:21},(_,i)=>'<path d="M19 '+(h/2-100+i*10)+'h'+(i===n-1?14:5)+'" opacity="'+(i===n-1?1:.4)+'"/>').join('')+'</g>';
return base.replace(/#30375d/ig,'#243752').replace(/#252d4a/ig,'#15243c').replace(/#b9bbfa/ig,theme).replace(/#080e19/ig,'#030812').replace(/#182b43/ig,'#0a1526').replace(/<\/svg>\s*$/,border+'</svg>');
};
window.ucStudyPanel=function(left,teacher,n,lang){
const t=teacher.toLowerCase(),english=lang==='en',fig=left.querySelector('figure'),im=fig?.querySelector('img');if(!im)return;
const holder=document.createElement('div'),switcher=document.createElement('button'),panel=document.createElement('div'),zoom=document.createElement('input');
holder.className='optics-panel';panel.className='optics-stage';switcher.type='button';panel.hidden=true;
zoom.type='range';zoom.min=-65;zoom.max=110;zoom.value=0;zoom.setAttribute('aria-label',english?'Rotate the model':'Girar el modelo');
const graphic=document.createElement('div'),poster=document.createElement('button'),still=document.createElement('div');
poster.type='button';poster.textContent=english?'3D illustration':'Ilustración 3D';poster.setAttribute('aria-pressed','false');still.hidden=true;still.className='uc-still';
panel.append(graphic,zoom);holder.append(poster,switcher,still,panel);fig.before(holder);
poster.onclick=()=>{const next=still.hidden;toggle(false);still.hidden=!next;fig.hidden=next;poster.setAttribute('aria-pressed',String(next));poster.textContent=next?(english?'View study sheet':'Ver ficha de estudio'):(english?'3D illustration':'Ilustración 3D');if(next)still.innerHTML=ucRendered(t,n)};
const paint=()=>graphic.innerHTML=ucOptics(t,n,'lesson'+t+n,0,Number(zoom.value));
zoom.oninput=paint;let down=null;
graphic.onpointerdown=e=>{down=[e.clientX,+zoom.value];graphic.setPointerCapture(e.pointerId)};
graphic.onpointermove=e=>{if(!down)return;zoom.value=down[1]+(e.clientX-down[0])*165/graphic.clientWidth;paint()};
graphic.onlostpointercapture=()=>down=null;
const toggle=on=>{still.hidden=true;poster.textContent=english?'3D illustration':'Ilustración 3D';poster.setAttribute('aria-pressed','false');panel.hidden=!on;fig.hidden=on;switcher.setAttribute('aria-pressed',String(on));switcher.textContent=on?(english?'View study sheet':'Ver ficha de estudio'):(english?'Explore interactive model':'Explorar modelo interactivo');if(on)paint()};
switcher.onclick=()=>toggle(panel.hidden);toggle(false);
const original=im.src;
fetch(original).then(r=>{if(!r.ok)throw Error();return r.text()}).then(xml=>{
if(!left.isConnected||im.src!==original)return;
const v=ucStudyVector(xml,t,n,lang);if(!v)return;
const parsed=new DOMParser().parseFromString(v,'image/svg+xml');if(parsed.querySelector('parsererror'))return;
const caption=fig.querySelector('figcaption');im.alt=parsed.querySelector('title')?.textContent||im.alt;
im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(v);
const anchor=im.closest('a');if(anchor){anchor.onclick=e=>{e.preventDefault();const u=URL.createObjectURL(new Blob([v],{type:'image/svg+xml'}));window.open(u,'_blank','noopener,noreferrer');setTimeout(()=>URL.revokeObjectURL(u),120000)}}
if(caption)caption.textContent=english?'Study sheet · Select to enlarge':'Ficha de estudio · Pulsa para ampliar';
}).catch(()=>{});
};

window.ucLibraryOptics=()=>{
 const cards=[...document.querySelectorAll('#uc-visual-library .ucv-card')],en=()=>document.documentElement.lang.toLowerCase().startsWith('en');
 const init=card=>{
 const img=card.querySelector('img'),m=img?.src.match(/formacion\/(\w+)\/disenos\/modulo-(\d+)\.svg/);if(!m||card.dataset.optic)return;
 card.dataset.optic='1';const t=m[1],n=Number(m[2]),src=img.src,art=document.createElement('div'),btn=document.createElement('button');
 art.className='optic-cover';art.innerHTML=ucRendered(t,n);btn.type='button';btn.className='optic-toggle';
 let xml,view=false;const flip=()=>{art.hidden=view;img.hidden=!view;btn.textContent=view?(en()?'View technical cover':'Ver portada técnica'):(en()?'View study sheet':'Ver ficha de estudio');btn.setAttribute('aria-pressed',String(view));
 if(xml){const v=ucStudyVector(xml,t,n,en()?'en':'es');if(v)img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(v)}};
 img.before(art);img.after(btn);btn.onclick=()=>{view=!view;flip()};flip();
 fetch(src).then(r=>r.ok?r.text():'').then(v=>{if(v){xml=v;flip()}}).catch(()=>{});
 card.refreshVisual=flip;
 };
 if('IntersectionObserver' in window){const ob=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){init(e.target);ob.unobserve(e.target)}},{rootMargin:'320px'});cards.forEach(c=>ob.observe(c))}else cards.forEach(init);
 new MutationObserver(()=>cards.forEach(c=>c.refreshVisual?.())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
};
