const quietUC=matchMedia('(prefers-reduced-motion: reduce)');
window.stopArtUC=()=>disposeUC();let pausedUC=quietUC.matches,disposeUC=()=>{};
function sculptureUC(host,teacher,n,control,tr,metal=false){
 if(metal==="studio")return studioFilm(host,teacher,n,control,tr);
 if(!metal&&teacher==='estrellita')return orbitGame(host,n,tr,document.getElementById('motionToggle'));
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return false;
 canvas.width=metal?600:1080;canvas.height=metal?440:792;canvas.style.cssText='display:block;width:100%;height:auto;max-height:60vh;object-fit:contain';
 canvas.setAttribute('aria-hidden','true');host.replaceChildren(canvas);
 const id=['ivonne','sara','genoveva','aime','alejandro','estrellita','polo'].indexOf(teacher),
 kind=(n-1+id*4)%21,button=document.getElementById('motionToggle'),
 {cos:C,sin:S,PI,abs}=Math, tau=PI*2;
 const paintSet=['#00dfff','#ff477f','#aa61ff','#ffb21f','#08ffc1','#ff50df','#4f8aff'];
 const tint=paintSet[(id+Math.floor((n-1)/3))%7];
 const sprites=[tint,paintSet[(id+Math.floor((n-1)/3)+2+n%4)%7],'#ffca60'].map(color=>{
 let tile=document.createElement('canvas');tile.width=tile.height=96;
 let g=tile.getContext('2d'),shine=g.createRadialGradient(35,24,1,48,48,47);
 ['white',color,color+'de','#10163c',color,'#fff'].forEach((c,i)=>shine.addColorStop([0,.29,.51,.69,.94,1][i],c));
 g.fillStyle=shine;g.beginPath();g.arc(48,48,47,0,tau);g.fill();return tile});
 if(!metal)ctx.scale(1.8,1.8);const drawForge=metal?jewelry(ctx,id,n,control):null;
 const sky=ctx.createRadialGradient(300,203,15,300,220,342);
 sky.addColorStop(0,tint+'65');sky.addColorStop(.62,'#09152b');sky.addColorStop(1,'#020510');
 
 let time=0,last=0,frame=0,visible=true;
 function paint(){if(drawForge)return drawForge(time);
 ctx.fillStyle='#030718';ctx.fillRect(0,0,600,440);ctx.fillStyle=sky;ctx.fillRect(0,0,600,440);
 for(let i=1;i<145;i++){ctx.fillStyle=i%3?tint+'66':'#fff9';ctx.fillRect(i*173%599,i*i*37%439,i%2+1,1)}
 const t=time+id*.37,rot=t*.31+control.value*.04,tilt=.34+.19*S(t*.47),pts=[];
 function dot(x,y,z,r,m){
 let a=x*C(rot)-z*S(rot),b=z*C(rot)+x*S(rot),h=y*C(tilt)-b*S(tilt),d=b*C(tilt)+y*S(tilt),p=4.9/(5.2-d);
 pts.push([d,300+a*p*124,218+h*p*124,r*p,m])}
 for(let j=0;j<3;j++)for(let i=0;i<260;i++){
 const u=i*tau/260,v=t*.6+j*tau/3,w=u+v,f=i/130-1,k=1+j*.15,q=3+id%4;
 let x,y,z,r=6+(id%3),m=j,R;
 switch(kind){
 case 0:R=.96+.37*C(3*u+v);x=R*C(2*u);z=R*S(2*u);y=.58*S(3*u+v);break;
 case 1:x=.72*C(8*f+v);y=f*1.3;z=.72*S(8*f+v);r=9;break;
 case 2:x=C(w)*1.36;y=S(w)*C(v)*1.36;z=S(w)*S(v)*1.36;r=5+5*Math.pow(C(u/2),18);break;
 case 3:x=f*1.54;y=.55*S(7*f+v);z=.77*C(4*f+v);break;
 case 4:R=1+.36*C(q*u);x=R*C(w);z=R*S(w);y=.5*S(q*u+t);break;
 case 5:x=C(w)*1.26;y=S(w)*1.12;z=.56*S(5*w+v);break;
 case 6:x=S(3*u+v);y=S(2*u);z=C(u+v);break;
 case 7:R=1.35*Math.sqrt(i/260);x=R*C(u*3+v);z=R*S(u*3+v);y=.6*C(u+t);r=3+u;break;
 case 8:x=C(w);y=S(w);z=f*1.1;x*=1-abs(f);y*=1-abs(f);z*=1.31;r=10;break;
 case 9:x=1.3*C(u);y=.65*S(2*u+v);z=.55*S(3*u+t);break;
 case 10:x=C(9*u+v)*S(u);y=C(u)*1.36;z=S(9*u+v)*S(u);break;
 case 11:x=1.27*C(u)*C(v);y=.94*S(3*u+t);z=1.27*C(u)*S(v);break;
 case 12:R=.7+.5*f*f;x=R*C(14*f+v);z=R*S(14*f+v);y=f;break;
 case 13:x=C(w)*1.3;y=S(w)*.35+.65*S(v);z=S(w)*C(v);break;
 case 14:R=.84+.5*S(7*u+v);x=R*C(u);y=R*S(u);z=.36*C(7*u+v);break;
 case 15:x=Math.tanh(3*C(u));z=Math.tanh(3*S(u));y=.65*C(4*u+v);break;
 case 16:x=.95*S(4*u+t);y=1.17*C(w);z=.85*S(w);break;
 case 17:R=1.35*Math.sin(u/2);x=R*C(u*4+v);y=f;z=R*S(u*4+v);break;
 case 18:x=1.23*C(u);y=.87*S(u)*C(2*u+v);z=.87*S(u)*S(2*u+v);break;
 case 19:x=1.31*f;y=.86*C(13*f+v)*(1-f*f);z=.86*S(13*f+v)*(1-f*f);break;
 case 20:R=.81+.4*C(5*u+v);x=R*C(3*u);y=R*S(3*u);z=.65*S(5*u+v)
 }
 dot(x,y,z,r*(.88+.22*C(u*3+v)),m)}
 pts.sort((a,b)=>a[0]-b[0]);
 for(const [d,x,y,r,m] of pts){ctx.globalAlpha=Math.min(1,.86+.18*d);ctx.drawImage(sprites[m],x-r,y-r,r*2,r*2)}
 ctx.globalAlpha=1;
 }
 function tick(now){if(now-last>=33){time+=Math.min(70,now-last)/1000;last=now;paint()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);button.textContent=pausedUC?tr('Reproducir','Play'):tr('Pausar','Pause');if(visible&&!pausedUC&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}}
 button.onclick=()=>{pausedUC=!pausedUC;sync()};
 const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});obs.observe(canvas);
 const pref=()=>{pausedUC=quietUC.matches;sync()};
 quietUC.addEventListener('change',pref);document.addEventListener('visibilitychange',sync);
 disposeUC=()=>{cancelAnimationFrame(frame);obs.disconnect();quietUC.removeEventListener('change',pref);document.removeEventListener('visibilitychange',sync);disposeUC=()=>{}};
 canvas.repaint=paint;paint();sync();return true
}

function orbitGame(host,n,tr,button){
 const wrap=document.createElement('div'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return false;
 host.replaceChildren(wrap);wrap.style.cssText='width:100%;text-align:center;background:#05091c;color:white;box-sizing:border-box;padding:6px;border-radius:18px';
 wrap.onpointerdown=e=>e.stopPropagation();
 const status=document.createElement('div'),help=document.createElement('div'),keys=document.createElement('div');
 help.textContent=tr('Recoge los 3 cristales y entra al portal. Toca una plataforma vecina o usa las flechas.','Collect 3 crystals and enter the portal. Tap a neighboring tile or use the arrow keys.');
 status.setAttribute('role','status');help.style.cssText=status.style.cssText='font:500 14px/1.4 system-ui;padding:4px;color:#ffdf99';
 wrap.append(help,canvas,status,keys);canvas.width=960;canvas.height=576;canvas.tabIndex=0;canvas.setAttribute('role','group');canvas.setAttribute('aria-label',help.textContent);
 canvas.style.cssText='display:block;width:100%;max-width:640px;margin:auto;cursor:pointer;touch-action:manipulation;border-radius:14px';
 ctx.scale(1.6,1.6);
 const {sin,cos,PI}=Math,colors=['#41eaff','#ff81c6','#9a91ff','#ffc34f','#4affc6','#ff8d52','#80afff'],accent=colors[(n-1)%7];
 let seed=971*n,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const adjacent=i=>[i-5,i+5,i-1,i+1].filter(j=>j>=0&&j<25&&Math.abs(i%5-j%5)<=1);
 const cells=new Set([20]);while(cells.size<21-Math.floor((n-1)/4)){let pool=[...cells].flatMap(adjacent).filter(i=>!cells.has(i));cells.add(pool[Math.floor(rand()*pool.length)])}
 const tiles=[...cells].sort((a,b)=>a-b),end=tiles[0],gems=[...cells].filter(i=>i!==20&&i!==end).filter((_,i)=>[3,8,12].includes(i));
 const stars=Array.from({length:115},()=>[rand()*600,rand()*320,rand()*1.7]);
 let pos,prev,left,steps,won,clock=0,last=0,start=-1,frame,visible=true;
 function report(extra=''){status.textContent=(won?tr('¡Portal abierto!','Portal unlocked!'):tr('Cristales ','Crystals ')+(3-left.size)+'/3')+'  ·  '+tr('Pasos ','Moves ')+steps+'  '+extra}
 function reset(){prev=pos=20;left=new Set(gems);steps=0;won=false;start=-1;report();paint()}
 function move(j){if(won)return;if(!cells.has(j)||!adjacent(pos).includes(j)){report(tr('Elige una casilla contigua.','Choose an adjacent tile.'));return}
 prev=pos;pos=j;steps++;start=clock;left.delete(j);won=j===end&&!left.size;
 report(j===end&&!won?tr('Faltan cristales.','Crystals remaining.'):'');paint()}
 function point(i){let r=Math.floor(i/5),k=.76+r*.08;return [300+(i%5-2)*97*k,99+43*r+2.8*r*r,k]}
 function polygon(points,c,stroke){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.45;ctx.stroke()}}
 function oval(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,PI*2);ctx.fillStyle=c;ctx.fill()}
 function paint(){
 const t=clock,sky=ctx.createRadialGradient(310,112,14,300,150,350);sky.addColorStop(0,accent+'60');sky.addColorStop(.6,'#12163d');sky.addColorStop(1,'#02061a');ctx.fillStyle='#060821';ctx.fillRect(0,0,600,360);ctx.fillStyle=sky;ctx.fillRect(0,0,600,360);
 for(let [x,y,r] of stars)oval(x,y,r,r,'#d9eaffaa');
 ctx.save();ctx.translate(70,53);ctx.rotate(-.29);const world=ctx.createRadialGradient(-13,-14,0,0,0,31);world.addColorStop(0,'#ffeecc');world.addColorStop(.45,accent);world.addColorStop(1,'#101138');oval(0,0,31,31,world);ctx.strokeStyle='#ffdb99';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,56,10,0,0,PI);ctx.stroke();ctx.restore();
 for(let i of tiles){
 const [x,y,k]=point(i);ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 const rim=i===pos?'#fff4b9':adjacent(pos).includes(i)?accent:'#708ac4';
 polygon([[-44,18],[44,18],[41,29],[-41,29]],'#121733',rim);
 polygon([[-40,-18],[40,-18],[44,18],[-44,18]],i===pos?'#695532':adjacent(pos).includes(i)?'#31517a':'#1a2b51',rim);
 ctx.fillStyle=rim;ctx.fillRect(-11,22,22,2);
 if(i===end){for(let a=0;a<32;a++){let u=a*PI/16+t;oval(25*cos(u),-28+31*sin(u),3,3,a%3?'#ffd47a':'white')}oval(0,-28,20,25,left.size?'#21224b99':accent+'99')}
 if(left.has(i)){ctx.translate(0,-24+4*sin(t*2+i));ctx.scale(.75+.22*cos(t*2+i),1);ctx.shadowBlur=14;ctx.shadowColor=accent;polygon([[0,-20],[17,-5],[0,18],[-17,-5]],accent,'white');ctx.shadowBlur=0;polygon([[0,-20],[0,-4],[-17,-5]],'white');polygon([[0,18],[0,-4],[17,-5]],'#5027a6');polygon([[0,-20],[17,-5],[0,-4]],'#ffdf96')}
 ctx.restore()}
 const a=point(prev),b=point(pos),u=pausedUC?1:Math.min(1,(t-start)*4.5);
 ctx.save();ctx.translate(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u);ctx.scale(b[2],b[2]);oval(0,3,22,6,'#050b22aa');ctx.translate(0,-31*sin(u*PI)+2*sin(t*3));
 for(let d of [-1,1]){oval(d*9,-3,8,5,'#f5b359');oval(d*16,-16,5,8,'#91a4df')}
 oval(0,-15,13,12,'#f8fcff');oval(0,-15,6,5,'#283968');oval(0,-15,3,3,accent);
 oval(0,-34,22,16,'#c5d5f7');oval(0,-37,20,13,'white');oval(0,-33,18,11,'#07142a');for(let d of [-1,1])oval(d*7,-33,3,5,accent);ctx.restore();
 if(won){for(let i=0;i<45;i++)oval(i*137%600,(i*57+t*57)%350,3,5,colors[i%7])}
 }
 let dirs=[['←',-1,'Izquierda','Left'],['↑',-5,'Arriba','Up'],['↓',5,'Abajo','Down'],['→',1,'Derecha','Right'],['↺',0,'Reiniciar','Restart']];
 for(let [icon,d,es,en] of dirs){let b=document.createElement('button');b.type='button';b.textContent=icon;b.style.cssText='min-width:36px;padding:6px 9px;margin:2px;border-radius:10px;background:#182748;color:white;border:1px solid #8197cc;font-size:20px';b.setAttribute('aria-label',tr(es,en));b.onclick=()=>d?move(pos+d):reset();keys.append(b)}
 wrap.onkeydown=e=>{let k=dirs.find(d=>'Arrow'+d[3]===e.key);if(k){e.preventDefault();e.stopPropagation();move(pos+k[1])}};
 canvas.onclick=e=>{let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*360/r.height;
 let j=tiles.find(i=>{let [a,b,k]=point(i);return Math.abs(x-a)<45*k&&Math.abs(y-b)<23*k});if(j!=null)move(j);canvas.focus({preventScroll:true})};
 function tick(now){if(now-last>=33){clock+=Math.min(70,now-last)/1000;last=now;paint()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);button.textContent=pausedUC?tr('Reproducir','Play'):tr('Pausar','Pause');if(visible&&!pausedUC&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}}
 button.onclick=()=>{pausedUC=!pausedUC;start=-1;sync();paint()};
 const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});obs.observe(canvas);
 const pref=()=>{pausedUC=quietUC.matches;sync()};quietUC.addEventListener('change',pref);document.addEventListener('visibilitychange',sync);
 disposeUC=()=>{cancelAnimationFrame(frame);obs.disconnect();quietUC.removeEventListener('change',pref);document.removeEventListener('visibilitychange',sync);disposeUC=()=>{}};
 canvas.repaint=paint;reset();sync();return true
}


const studioRoot=new URL('.',document.currentScript.src);
const ucTakes={
 ivonne:'014726213471624047637',
 sara:'161238126219120612191',
 genoveva:'621641613617064376421',
 aime:'329683742974838517238',
 alejandro:'104270471674734076044',
 estrellita:'908752970501690436729',
 polo:'613632910627633427169'
};
function studioShine(ctx,take,n){
 const layer=document.createElement('canvas');layer.width=300;layer.height=220;
 const g=layer.getContext('2d',{willReadFrequently:true}),cache=[];
 const bloom=document.createElement('canvas');bloom.width=75;bloom.height=55;
 const b=bloom.getContext('2d');
 return function(k,phase){
 if(!cache[k]){
 g.drawImage(ctx.canvas,0,0,300,220);
 const mask=g.getImageData(0,0,300,220),p=mask.data;
 for(let y=0,i=0;y<220;y++)for(let x=0;x<300;x++,i+=4){
 const l=(p[i]*.3+p[i+1]*.58+p[i+2]*.12)/255;
 const d=((x-150)/129)**2+((y-108)/99)**2;
 const power=Math.max(0,Math.min(1,(l-.19)*1.65))*Math.max(0,Math.min(1,(1-d)*4));
 p[i+3]=Math.round(255*power);
 p[i]=Math.min(255,p[i]*1.45+22);p[i+1]=Math.min(255,p[i+1]*1.36+20);p[i+2]=Math.min(255,p[i+2]*1.31+12)
 }
 cache[k]=mask
 }
 g.putImageData(cache[k],0,0);
 const center=140+158*Math.sin(phase+n*.81+Number(take)*.46);
 const sweep=g.createLinearGradient(center-77,70,center+61,116);
 for(const [pos,a] of [[0,.08],[.29,.23],[.46,.78],[.5,1],[.54,.78],[.71,.23],[1,.08]])sweep.addColorStop(pos,'rgba(255,255,255,'+a+')');
 g.globalCompositeOperation='destination-in';g.fillStyle=sweep;g.fillRect(0,0,300,220);
 b.clearRect(0,0,75,55);b.drawImage(layer,0,0,75,55);
 ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.76;ctx.drawImage(layer,0,0,600,440);
 ctx.globalAlpha=.39;ctx.drawImage(bloom,0,0,600,440);ctx.restore()
 }
}
function studioFilm(host,teacher,n,control,tr){
 const take=ucTakes[teacher][n-1],canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),button=document.getElementById('motionToggle');
 if(!ctx)return false;
 canvas.width=600;canvas.height=440;canvas.style.cssText='display:block;width:100%;height:auto;max-height:60vh;object-fit:contain;background:#07101d';
 canvas.setAttribute('aria-hidden','true');host.replaceChildren(canvas);
 const still=new Image(),sheet=new Image(),shine=studioShine(ctx,take,n);let phase=0;
 let loaded=false,ended=false,visible=false,frame=0,last=0,previous=-1,position=(n*7+teacher.length)%24,dir=n%2?1:-1;
 function paint(){
 if(!loaded||ended)return;
 const k=Math.round(position);
 if(k===previous)return;
 ctx.drawImage(sheet,k%6*600,Math.floor(k/6)*440,600,440,0,0,600,440);shine(k,phase);previous=k
 }
 function tick(now){
 phase+=Math.min(95,now-last)*.00142;position+=dir*Math.min(95,now-last)*.012;last=now;
 if(position>=23||position<=0){position=Math.min(23,Math.max(0,position));dir=-dir}
 paint();frame=requestAnimationFrame(tick)
 }
 function sync(){
 cancelAnimationFrame(frame);
 button.textContent=pausedUC?tr('Reproducir','Play'):tr('Pausar','Pause');
 if(!ended&&loaded&&visible&&!pausedUC&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 button.onclick=()=>{pausedUC=!pausedUC;sync()};
 canvas.repaint=()=>{position=23*(Number(control.value)-Number(control.min))/(Number(control.max)-Number(control.min));paint()};
 still.onload=()=>{if(!loaded&&!ended)ctx.drawImage(still,0,0,600,440)};
 sheet.onload=()=>{if(ended)return;loaded=true;paint();sync()};
 sheet.onerror=()=>{if(!ended)still.src=new URL('renders-uc/'+teacher+'-'+String(n).padStart(2,'0')+'.webp',studioRoot)};
 ctx.fillStyle='#ffda91';ctx.font='18px system-ui';ctx.textAlign='center';ctx.fillText(tr('Cargando metal 3D…','Loading 3D metal…'),300,220);
 const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!sheet.src)sheet.src=new URL('studio'+take+'.webp',studioRoot);sync()});obs.observe(canvas);
 const pref=()=>{pausedUC=quietUC.matches;sync()};
 quietUC.addEventListener('change',pref);document.addEventListener('visibilitychange',sync);
 disposeUC=()=>{ended=true;cancelAnimationFrame(frame);obs.disconnect();quietUC.removeEventListener('change',pref);document.removeEventListener('visibilitychange',sync);sheet.onload=still.onload=null;disposeUC=()=>{}};
 sync();return true
}

// Parametric metal collection. Each course uses all 21 profiles, in a different construction.
function ucForge(id,n){
 const {PI,sin:S,cos:C,sqrt,abs,pow,max,min,hypot}=Math,T=PI*2;
 const mode=(id+n-1)%7,k=(n-1+id*5)%21,seed=id*21+n,q=3+(id*3+n)%5;
 const verts=[],faces=[];
 function path(a){const [x,y,z]=profile(a),d=1+.12*S((3+id)*a+id);return [x*d,y*(1+.13*C((id+2)*a)),z+.13*S(a*(id+4)+id)]}
 function profile(a){
 const c=C(a),s=S(a),u=C(q*a),v=S(q*a),r=1+.29*u;
 switch(k){
 case 0:return [c*(1+.42*C(3*a)),s*(1+.42*C(3*a)),.53*S(3*a)];
 case 1:return [1.3*S(2*a),C(a),.56*S(a)];
 case 2:return [r*c,r*s,.65*v];
 case 3:return [C(2*a)*(1+.46*C(3*a)),S(2*a)*(1+.46*C(3*a)),.61*S(3*a)];
 case 4:return [1.17*Math.tanh(c*2.6),Math.tanh(2.6*s),.47*S(4*a)];
 case 5:return [c*(1+.5*C(2*a)),s*(1+.5*C(2*a)),.71*S(2*a)];
 case 6:return [1.25*c,1.06*S(3*a),.96*s];
 case 7:return [S(a)*C(2*a),S(a)*S(2*a),C(a)];
 case 8:return [1.1*c+.42*C(4*a),1.1*s-.42*S(4*a),.4*S(5*a)];
 case 9:return [c*.96+s*.4,1.48*s,.72*S(q*a)];
 case 10:return [C(3*a)*(1+.47*C(2*a)),S(3*a)*(1+.47*C(2*a)),.63*S(2*a)];
 case 11:return [1.4*c,1.02*s,.9*(.65*C(2*a)+.35*S(4*a))];
 case 12:return [c+.51*C(2*a),s+.51*S(2*a),.58*S(3*a)];
 case 13:return [1.3*S(2*a),1.06*S(3*a),C(a)];
 case 14:return [C(2*a)*(.95+.37*C(5*a)),S(2*a)*(.95+.37*C(5*a)),.53*S(5*a)];
 case 15:return [c*(.91+.48*C(4*a)),s*(.91+.48*C(4*a)),.39*S(4*a)];
 case 16:return [1.46*c,1.15*s*s*s,.66*S(2*a)];
 case 17:return [1.17*C(3*a),1.17*S(2*a),.68*S(a+.6)];
 case 18:return [1.5*c*c*c,1.5*s*s*s,.47*S(4*a+.4)];
 case 19:return [1.3*C(a)*C(3*a),1.3*S(a)*C(3*a),.88*S(3*a)];
 default:return [1.27*c,1.27*s,.65*S((3+id%4)*a)]
 }}
 const add=(a,b,r=1)=>a.map((x,i)=>x+b[i]*r),unit=a=>a.map(x=>x/(hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function surface(N,M,fn,material){
 let start=verts.length;
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
 const a=i*T/N,b=j*T/M,p=fn(a,b),da=add(fn(a+.0001,b),fn(a-.0001,b),-1),db=add(fn(a,b+.0001),fn(a,b-.0001),-1);
 verts.push([...p,...unit(cross(da,db))]);
 if(i&&j){let h=start+i*(M+1)+j,d=h-M-1,m=material(i,j,a,b);faces.push([d-1,d,h,m],[d-1,h,h-1,m])}
 }}
 function frame(a){
 const p=path(a),t=unit(add(path(a+.001),path(a-.001),-1)),x=unit(cross(t,[.013,.009,1])),y=cross(t,x);
 return [p,x,y,t]
 }
 function pipe(radius,offset,twist,phase,mat,flatten=1){
 surface(156,12,(a,b)=>{
 let [p,x,y]=frame(a),d=twist*a+phase,F=radius*(1+.1*S(3*a)),R=offset+F*C(b),H=F*S(b)*flatten;
 return add(add(p,x,R*C(d)-H*S(d)),y,R*S(d)+H*C(d))
 },(i,j)=>mat===4?(j===3||j===9?0:1):mat)
 }
 function bead(p,x,y,t,w,h,d,mat){
 surface(10,6,(a,b)=>add(add(add(p,x,w*C(a)*C(b/2)),y,h*S(a)*C(b/2)),t,d*S(b/2)),()=>mat)
 }
 function band(N,depth,width,mat){
 for(let i=0;i<N;i++){
 let a=i*T/N,[p,x,y,t]=frame(a),A=depth*(1+.46*S(q*a)),B=width*(1+.32*C(3*a)),d=.7*S(2*a)+a;
 const u=add(x.map(z=>z*C(d)),y,S(d)),v=cross(t,u);
 surface(8,8,(a,b)=>{
 const rounded=z=>Math.sign(z)*pow(abs(z),.38);
 return add(add(add(p,u,A*rounded(C(a))*rounded(C(b/2))),v,B*rounded(S(a))*rounded(C(b/2))),t,.057*rounded(S(b/2)))
 },()=>i%5===0?0:mat)
 }}
 switch(mode){
 case 0:pipe(.205,0,0,0,4);pipe(.048,.219,5,0,0);break;
 case 1:for(let i=0;i<3;i++)pipe(.085,.174,3,i*T/3,i);break;
 case 2:pipe(.077,0,0,0,0);band(40,.36,.18,1);break;
 case 3:pipe(.38,0,2,0,1,.14);for(let s of [0,PI])pipe(.032,.38,2,s,0);break;
 case 4:pipe(.12,0,0,0,2);for(let i=0;i<30;i++){let a=T*i/30,[p,x,y,t]=frame(a);bead(p,x,y,t,.21+.07*S(5*a),.23,.13,i%3?0:1)}break;
 case 5:for(let i=-2;i<=2;i++)pipe(.045,i*.134,1,0,i===0?0:i%2?2:1);break;
 case 6:pipe(.146,0,0,0,0);for(let i=0;i<18;i++){let a=T*i/18,[p,x,y,t]=frame(a);bead(p,x,y,t,.13,.36+.13*C(q*a),.115,i%2?2:1)}break
 }
 let radius=0;for(let v of verts)radius=max(radius,hypot(...v.slice(0,3)));
 for(let v of verts)for(let i=0;i<3;i++)v[i]/=radius;
 return {verts,faces,seed,mode,k}
}
function jewelry(ctx,id,n,control){
 const {verts,faces,seed}=ucForge(id,n),{floor,min,max,sin:S,cos:C,abs,sqrt,pow}=Math;
 const w=600,h=440,img=ctx.createImageData(w,h),px=img.data,depth=new Float32Array(w*h),screen=verts.map(()=>new Float32Array(6));
 const tint=[[36,170,255],[255,90,66],[171,82,255],[255,154,53],[17,236,192],[246,54,149],[71,119,255]][id];
 const materials=[[1,.652,.235],[.77,.86,1],[.22,.335,.48]],maps=materials.map(()=>new Uint8ClampedArray(256*256*4));
 for(let i=0;i<256;i++)for(let j=0;j<256;j++){
 let u=(i-128)/128,v=(j-128)/128,z=sqrt(max(0,1-u*u-v*v)),x=2*u*z,y=2*v*z,f=2*z*z-1;
 let t=y+.26*x-.14*f,r=x+.17*y+.31*f;
 const strip=(x,a,d)=>1/(1+pow((x-a)/d,6));
 let cool=strip(r,-.57,.1)+.58*strip(t,.38,.14),hot=strip(r,.65,.066)+.48*strip(t,-.29,.038);
 let white=strip(t,-.67,.147)*1.13+strip(t,-.44,.022)*.76+strip(t,.7,.045)+strip(r,-.8,.02);
 let edge=pow(1-z,3),ambient=.098+.36*abs(f)+.11*C(t*15)+.075*C(r*17);
 for(let m=0;m<3;m++)for(let k=0;k<3;k++){
 let c=materials[m][k],light=ambient+white*1.2+cool*[.39,.72,1.29][k]+hot*[1.51,.88,.38][k];
 maps[m][4*(i+j*256)+k]=c*216*light+white*43+edge*(78+tint[k]*.63)+tint[k]*strip(t,.09,.046)*.48
 }}
 const bg=ctx.createRadialGradient(300,190,0,300,210,372);
 bg.addColorStop(0,'rgb('+tint.map(x=>floor(x*.22))+')');bg.addColorStop(.65,'#071021');bg.addColorStop(1,'#010309');
 ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(300,408,103+j*31,11+j*4,0,0,Math.PI*2);ctx.lineWidth=.75;ctx.strokeStyle=j===2?'#ffd48988':'#71adff42';ctx.stroke()}
 const back=ctx.getImageData(0,0,w,h);
 function tri(a,b,c,m){
 let x=a[0],y=a[1],u=b[0]-x,v=b[1]-y,r=c[0]-x,s=c[1]-y,d=u*s-v*r;
 if(abs(d)<.001)return;
 const x0=max(0,floor(min(x,b[0],c[0]))),x1=min(w-1,max(x,b[0],c[0])),y1=min(h-1,max(y,b[1],c[1])),map=maps[m];
 for(let j=max(0,floor(min(y,b[1],c[1])));j<=y1;j++)for(let i=x0;i<=x1;i++){
 let p=((i-x)*s-(j-y)*r)/d,q=((j-y)*u-(i-x)*v)/d,l=1-p-q;
 if(p<-.00001||q<-.00001||l<-.00001)continue;
 let loc=j*w+i,z=l*a[2]+p*b[2]+q*c[2];if(depth[loc]>=z)continue;depth[loc]=z;
 let X=l*a[3]+p*b[3]+q*c[3],Y=l*a[4]+p*b[4]+q*c[4],Z=l*a[5]+p*b[5]+q*c[5],f=(Z<0?-127:127)/sqrt(.00001+X*X+Y*Y+Z*Z);
 let ix=4*(floor(128+X*f)+256*floor(128+Y*f)),o=loc*4,shade=.85+.23*z;
 px[o]=map[ix]*shade;px[o+1]=map[ix+1]*shade;px[o+2]=map[ix+2]*shade
 }}
 return time=>{
 const yaw=.41*S(seed)+time*.46+Number(control.value)*.044,tilt=.47+.29*S(time*.61+seed),co=C(yaw),si=S(yaw),ct=C(tilt),st=S(tilt);
 px.set(back.data);depth.fill(-2);
 for(let i=0;i<verts.length;i++){
 let v=verts[i],a=screen[i];
 for(let j=0;j<=3;j+=3){let x=v[j]*co+v[j+2]*si,z=v[j+2]*co-v[j]*si,y=v[j+1]*ct-z*st;
 a[j+2]=v[j+1]*st+z*ct;a[j]=x;a[j+1]=y}
 let scale=185/(1-.14*a[2]);a[0]=300+scale*a[0];a[1]=205+scale*a[1]
 }
 for(let [a,b,c,m] of faces)tri(screen[a],screen[b],screen[c],m);
 ctx.putImageData(img,0,0)
 }
}
