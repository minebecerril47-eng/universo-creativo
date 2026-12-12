const quietUC=matchMedia('(prefers-reduced-motion: reduce)');
window.stopArtUC=()=>disposeUC();let pausedUC=quietUC.matches,disposeUC=()=>{};
function sculptureUC(host,teacher,n,control,tr,metal=false){
 if(!metal&&teacher==='estrellita')return orbitGame(host,n,tr,document.getElementById('motionToggle'));
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return false;
 canvas.width=1080;canvas.height=792;canvas.style.cssText='display:block;width:100%;height:auto;max-height:60vh;object-fit:contain';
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
 ctx.scale(1.8,1.8);
 const sky=ctx.createRadialGradient(300,203,15,300,220,342);
 sky.addColorStop(0,tint+'65');sky.addColorStop(.62,'#09152b');sky.addColorStop(1,'#020510');
 const renderMetal=metal?metalStudio(ctx,teacher,n,control):null;
 let time=0,last=0,frame=0,visible=true;
 function paint(){if(renderMetal)return renderMetal(time);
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

function metalStudio(c,teacher,n,knob){
 const models={
 ivonne:'cpu files vault gear globe lens audio files bars server gear book clock clock crate vault drive shield lens bars tower',
 sara:'book files pen mail bars coin audio audio mail globe medal audio files clock cpu book pen mail files medal book',
 genoveva:'lens book lens prism files book lens files grid balance clock tower ring files book grid gear bars vault globe book',
 aime:'bars target gem lens coin balance crate grid coin ring gear crate bars target coin grid files gear tower bars cup',
 alejandro:'cpu drive files globe grid cpu vault cpu drive gear gear crate grid server tower gear tower audio vault drive server',
 estrellita:'gem tower coin crate globe grid gear clock drive tower prism lens audio lens cpu drive balance audio gear planet planet',
 polo:'shield files grid lens bars pen medal book cpu gear audio grid lens balance ring shield grid globe clock files cup'};
 const kind=models[teacher].split(' ')[n-1],id=Object.keys(models).indexOf(teacher);
 const {cos:C,sin:S,PI,abs,max,min,pow}=Math,T=2*PI;
 const colors=[[255,170,54],[180,209,240],[54,72,99],[[25,212,255],[255,57,127],[159,91,255],[255,120,32],[20,255,186],[250,51,209],[81,152,255]][(id+n-1)%7],[7,15,31]];
 const sky=c.createRadialGradient(300,190,12,300,210,340);sky.addColorStop(0,'rgb('+colors[3].map(a=>a*.37)+')');sky.addColorStop(.7,'#081125');sky.addColorStop(1,'#01040c');
 let faces=[],yaw,tilt,time;
 const w=900,h=660,depth=new Float32Array(w*h),src=document.createElement('canvas');src.width=w;src.height=h;
 const out=src.getContext('2d'),im=out.createImageData(w,h),pixels=im.data;
 function triangle(a,b,d,m,X,Y,Z){
 const ax=a[0]*1.5,ay=a[1]*1.5,bx=b[0]*1.5,by=b[1]*1.5,dx=d[0]*1.5,dy=d[1]*1.5;
 const den=(by-dy)*(ax-dx)+(dx-bx)*(ay-dy);if(abs(den)<.001)return;
 const left=max(0,Math.floor(min(ax,bx,dx))),right=min(w-1,Math.ceil(max(ax,bx,dx))),bottom=min(h-1,Math.ceil(max(ay,by,dy))),color=colors[m];
 let base=X*.7+Y*.54+Z*.18+.08*S(time),edge=pow(1-abs(Z),3);
 for(let y=max(0,Math.floor(min(ay,by,dy)));y<=bottom;y++)for(let x=left;x<=right;x++){
 let u=((by-dy)*(x-dx)+(dx-bx)*(y-dy))/den,v=((dy-ay)*(x-dx)+(ax-dx)*(y-dy))/den,l=1-u-v;
 if(u<-.0001||v<-.0001||l<-.0001)continue;
 let z=u*a[2]+v*b[2]+l*d[2],i=y*w+x;if(z<depth[i])continue;depth[i]=z;
 const r=base+x*.00079+y*.00145,phase=abs((r+4)%1-.5),glint=1/(1+((phase-.21)*65)**2),beam=1/(1+((phase-.35)*15)**2),grain=((x*13+y*47)%19)*.002;
 let lum=m===3?1.04:.13+.15*abs(Y)+.36*phase+.42*beam+.53*glint+.46*edge+grain+(phase<.105?.48:0);
 let shine=(glint*165+beam*64+edge*43)*(m===4?.27:1);
 i*=4;pixels[i]=color[0]*lum+shine;pixels[i+1]=color[1]*lum+shine;pixels[i+2]=color[2]*lum+shine+edge*31;pixels[i+3]=255
 }}

 function P(x,y,z){let a=x*C(yaw)+z*S(yaw),b=z*C(yaw)-x*S(yaw),d=b*C(tilt)+y*S(tilt),k=146/(1-d*.095);return [300+k*a,212-k*(y*C(tilt)-b*S(tilt)),d]}
 function face(v,m){
 const [a,b,d]=v,x=b[0]-a[0],y=b[1]-a[1],z=146*(b[2]-a[2]),u=d[0]-a[0],w=d[1]-a[1],h=146*(d[2]-a[2]);
 let X=y*h-z*w,Y=z*u-x*h,Z=x*w-y*u,L=Math.hypot(X,Y,Z)||1;
 if(Z>0)L=-L;X/=L;Y/=L;Z/=L;
 for(let i=1;i<v.length-1;i++)triangle(v[0],v[i],v[i+1],m,X,Y,Z)
 }
 function box(x,y,z,a,b,d,m=0,rz=0,ry=0){
 let v=[];for(let i=0;i<8;i++){let U=(i&1?.5:-.5)*a,V=(i&2?.5:-.5)*b,W=(i&4?.5:-.5)*d,A=U*C(ry)+W*S(ry);v.push(P(x+A*C(rz)-V*S(rz),y+A*S(rz)+V*C(rz),z+W*C(ry)-U*S(ry)))}
 for(let l of [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]])face(l.map(i=>v[i]),m)
 }
 function hoop(x,y,z,r,t,m,angle=0,spin=0,count=52){
 let last;for(let i=0;i<=count;i++){let a=T*i/count,U=C(a),V=S(a),A=U*C(spin)+V*S(angle)*S(spin),B=V*C(angle),D=V*S(angle)*C(spin)-U*S(spin);
 let row=[[r-t,-t*.6],[r+t,-t*.6],[r+t,t*.6],[r-t,t*.6]].map(([R,H])=>P(x+A*R+H*C(angle)*S(spin),y+B*R-H*S(angle),z+D*R+H*C(angle)*C(spin)));
 if(last)for(let j=0;j<4;j++){let k=(j+1)%4;face([last[j],last[k],row[k],row[j]],m)}last=row}
 }
 function gear(x,y,r,s,m){hoop(x,y,0,.74*r,.18*r,m);hoop(x,y,.11,.71*r,.035*r,3);hoop(x,y,0,.23*r,.09*r,1);
 for(let j=0;j<16;j++){let a=s+j*T/16;box(x+.95*r*C(a),y+.95*r*S(a),0,.24*r,.19*r,.22*r,m,a);if(j%4===0)box(x+.42*r*C(a),y+.42*r*S(a),0,.43*r,.11*r,.13*r,1,a)}}
 function piece(t){
 const f=S(t*1.1),q=.5+.5*f;
 switch(kind){
 case 'gear':gear(-.43,.24,.83,t*.38,0);gear(.83,-.51,.61,-t*.51,1);break;
 case 'planet':case 'globe':
 for(let j=-3;j<=3;j++)hoop(0,j*.27,0,Math.sqrt(1-j*j*.27*.27),.017,1,PI/2);
 for(let j=0;j<9;j++)hoop(0,0,0,1,.014,0,0,j*PI/9+t*.3);
 hoop(0,0,0,1.23,.028,3,1.1,t*.24);if(kind==='planet')hoop(0,0,0,1.41,.064,0,1.16,t*.24);break;
 case 'book':case 'files':case 'mail':
 if(kind==='book'){for(let s of [-1,1]){let a=s*(.29+.28*q);for(let j=0;j<7;j++){let b=a+s*j*.039;box(s*.64*C(b),0,.64*S(abs(b))+j*.024,1.28,1.65,.05,j===0?0:j===6?1:2,0,-b)}for(let j=0;j<7;j++)box(s*.64*C(a+s*.234),.53-j*.16,.64*S(abs(a)+.234)+.19,.84,.022,.02,j?2:3,0,-a-s*.234)}box(0,0,0,.1,1.76,.19,0)}
 else {for(let j=0;j<5;j++)box((j-2)*.1,(j-2)*.14,j*.082,1.86,1.35,.07,[2,0,2,1,4][j],(j-4)*.08*q);
 if(kind==='mail'){for(let s of [-1,1])box(.2+s*.46,.58,.42,1.11,.07,.06,0,s*.62)}
 else for(let j=0;j<6;j++)box(.17,.69-j*.17,.401,j?1.34:.74,.046,.025,j?1:3)}
 break;
 case 'pen':for(let j=0;j<20;j++)hoop(0,j*.115-.94,0,.155,.065,j%7===0?0:2,PI/2,0,24);for(let j=0;j<8;j++)hoop(0,-.96-j*.045,0,.155-j*.019,.032,0,PI/2,0,24);box(.2,.77,0,.08,.94,.06,0);break;
 case 'bars':case 'tower':case 'audio':
 for(let i=-4;i<=4;i++){let h=kind==='audio'?.25+1.6*abs(S(i*.84+t*1.9)): .35+(i+4)*.19+.21*S(t+i);box(i*.3,kind==='audio'?0:h/2-1,0,.23,h,.47,i%2?1:0);box(i*.3,kind==='audio'?h/2:h-1,0,.22,.04,.48,3)}
 break;
 case 'lens':case 'target':case 'clock':case 'ring':case 'coin':case 'medal':case 'vault':
 for(let i=0;i<4;i++)hoop(0,0,i*.06,1-i*.08,.045,i===2?3:i%2,kind==='ring'?t*.38+i*.7:0);
 for(let j=0;j<48;j++){let a=j*T/48+t*.12;box(.9*C(a),.9*S(a),.23,j%4?.07:.17,.025,.04,j%4?1:0,a)}
 if(kind==='clock'){for(let a of [-t,.8-t/12])box(.32*C(a),.32*S(a),.27,.7,.054,.06,0,a)}
 if(kind==='lens'){box(.76,-.82,0,.21,1.16,.22,0,.74);hoop(0,0,0,.62,.08,1)}
 if(kind==='target')for(let j=1;j<5;j++)hoop(0,0,.12,j*.15,.037,j%2?0:3);
 if(['coin','medal','vault'].includes(kind)){for(let i=1;i<=8;i++)hoop(0,0,0,i*.092,.049,kind==='vault'?2:0,0,0,36);for(let j=0;j<6;j++){let a=j*T/6+t*.28;box(.3*C(a),.3*S(a),.17,.51,.105,.15,kind==='vault'?1:2,a)}hoop(0,0,.22,.14,.06,3)}
 break;
 case 'cpu':case 'drive':case 'server':
 if(kind==='cpu'){for(let i=0;i<5;i++)box(0,0,i*(.07+.06*q),2-i*.21,2-i*.21,.075,[2,0,4,1,2][i]);for(let j=-6;j<=6;j++)for(let s of [-1,1]){box(j*.144,1.09*s,0,.064,.25,.065,0);box(1.09*s,j*.144,0,.25,.064,.065,0)}hoop(0,0,.66,.38,.027,3,0,0,6)}
 else for(let j=-2;j<=2;j++){let y=j*(.38+.068*q);box(0,y,0,2.14,.32,1,2);box(0,y,.51,2.11,.27,.05,1);for(let k=0;k<12;k++)box(k*.105-.91,y,.55,.056,.18,.025,4);box(.74,y,.56,.33,.07,.035,j===Math.round(f*2)?3:0)}
 break;
 case 'balance':box(0,0,0,.14,1.9,.15,0);box(0,-1,0,1.38,.12,.57,1);box(0,.64,0,2.32,.085,.12,0,f*.21);for(let s of [-1,1]){let h=s*.23*f;box(s,.23+h,0,.035,.83,.035,1);hoop(s,-.2+h,0,.42,.075,0,PI/2)}break;
 case 'cup':for(let j=0;j<13;j++)hoop(0,j*.075-.16,0,.27+.47*Math.sqrt(j/12),.055,0,PI/2,0,32);for(let s of [-1,1])hoop(s*.71,.42,0,.33,.065,1);box(0,-.55,0,.19,.74,.2,0);box(0,-.99,0,1.28,.22,.75,2);box(0,-.96,.39,.82,.14,.03,0);break;
 case 'shield':case 'gem':case 'prism':{
 let N=kind==='shield'?5:kind==='gem'?8:3;
 let row=[];for(let i=0;i<N;i++){let a=i*T/N+(kind==='shield'?-PI/2:t*.37);row.push(P(C(a)*1.17,S(a)*1.17,0))}
 for(let i=0;i<N;i++)face([row[i],row[(i+1)%N],P(0,0,.87)],i%3?1:3);
 hoop(0,0,0,1.31,.036,0,0,t*.46);break}
 default:for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){let d=.61+.14*q;box(i*d,j*d,k*d,.55,.55,.55,(i+j+k+4)%4,0,.23*f)}
 }
 }
 return t=>{
 time=t;yaw=.62*S(t*.65+id*.24)+Number(knob?.value||0)*.042;tilt=.29+.13*C(t*.57+n);faces=[];
 c.fillStyle=sky;c.fillRect(0,0,600,440);
 for(let j=0;j<3;j++){c.beginPath();c.ellipse(300,396,146+j*29,19+j*6,0,0,T);c.strokeStyle=j===0?'#ffd08799':'#92dfff42';c.lineWidth=1;c.stroke()}
 depth.fill(-100);pixels.fill(0);piece(t);out.putImageData(im,0,0);c.drawImage(src,0,0,600,440)
 }
}
