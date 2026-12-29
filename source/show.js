// ---------- the show ----------
let scene='title',S=null,I={l:0,r:0,j:0,d:0},parts=[],acc=0,camx=0,wakeT=0,old=null,turn=1,shake=0,paused=false,btns=[],best=mem.get('open',0),got=mem.get('got',{}),grow=1,tipT=0,pal=0,LEAD=0,linkAt=null,linkHov=false;
function snap(){old=document.createElement('canvas');old.width=cv.width;old.height=cv.height;old.getContext('2d').drawImage(cv,0,0);turn=0;if(ac)for(let i=0;i<5;i++)tone(300+i*90,200,.05,.03,'sawtooth',i*.03)}
function begin(i,flip){wake();if(flip)snap();S=fresh(i);scene='game';alive=1;parts=[];paused=false;tipT=0;grow=(!flip&&i==0)?1:0;wakeT=0;LEAD=leadGoal();camx=camGoal();place();if(grow)setTimeout(()=>meow(560,.5,.3),250)}
function title(flip){if(flip)snap();scene='title';alive=0;S=fresh(0);parts=[];grow=1;LEAD=leadGoal();camx=camGoal();best=mem.get('open',0);place()}
function leadGoal(){return W*(S.big?.12:L[S.i].cukes.some(c=>c.k=='sneak')?.05*S.cat.face:.17*S.cat.face)}
function camGoal(){const w=L[S.i].w;if(TALL)return Math.max(-20,Math.min(w-W+20,S.cat.x-W/2+LEAD));if(w<=W+60)return(w-W)/2;return Math.max(-20,Math.min(w-W+20,S.cat.x-W*.42+(S.big?-60:S.cat.face*50)))}
function word(s,x,y,c,z=34){parts.push({k:'w',s,x,y,vy:-60,t:0,l:1.1,c,z,r:(Math.random()-.5)*.25})}
function ring(x,y,c,n=9){for(let i=0;i<n;i++){const a=i/n*6.283;parts.push({k:'l',x:x+Math.cos(a)*16,y:y+Math.sin(a)*16,vx:Math.cos(a)*170,vy:Math.sin(a)*170,t:0,l:.35,c})}}
function handle(e){const c=S.cat;
 if(e=='jump')tone(300,620,.13,.16);
 else if(e=='eek'){tone(420,1150,.2,.16);word('eek!',c.x,c.y-130,'#ed1c24',TALL?40:26)}
 else if(e=='land'){parts.push({k:'d',x:c.x-14,y:c.y,vx:-70,vy:-20,t:0,l:.3},{k:'d',x:c.x+14,y:c.y,vx:70,vy:-20,t:0,l:.3})}
 else if(e=='scream'){meow(900,.6,.5,120);shake=.3;word(S.hearts<=0?'Once more!':['MEOW!','MRRAOW!','NOPE!'][Math.random()*3|0],c.x-c.spin*150,c.y-125,'#ed1c24',54);ring(c.x,c.y-50,'#000',12)}
 else if(e=='fall'){meow(500,.7,.35,30)}
 else if(e=='boing')tone(140,300,.16,Math.abs(S.cukes.reduce((m,q,i)=>L[S.i].cukes[i].k=='hop'?q.x:m,0)-c.x)<600?.12:.0001,'sine');
 else if(e=='splat')tone(180,60,.12,.1,'square');
 else if(e.startsWith('fish')){const f=L[S.i].fish[+e.slice(4)];ring(f[0],f[1],'#00a2e8');const n=S.fish.filter(x=>x).length;tone(N(72+n*2),N(72+n*2),.12,.2);tone(N(79+n*2),N(79+n*2),.2,.2,'triangle',.08);if(n==S.fish.length&&!S.big){word('Now into the box!',c.x,c.y-150,'#000',34);[72,76,79,84].forEach((m,i)=>tone(N(m),N(m),.18,.14,'triangle',.2+i*.07))}}
 else if(e=='ask'){const n=S.fish.filter(x=>!x).length;word(n+' more fish!',L[S.i].box,390,'#000',34);tone(260,200,.15,.12)}
 else if(e=='win'){[60,64,67,72,76,79,84].forEach((m,i)=>tone(N(m),N(m),.3,.18,'triangle',i*.09));got[S.i]=Math.max(got[S.i]||0,S.fish.filter(x=>x).length);mem.set('got',got);if(S.i+1>mem.get('open',0)&&S.i<L.length-1)mem.set('open',S.i+1);if(S.i==L.length-1)mem.set('done',1)}
}
function world(a){const l=L[S.i],c=S.cat,x0=camx,x1=camx+W;
 X.save();X.translate(-camx,0);
 const wide=l.w>W+60;
 const up=TALL?Math.max(0,-T0-120)*.5:0,safe=TALL&&scene=='end',sx=safe?camx+95:wide?camx+W-109:1043,sy=safe?425:148-up;spr('rays',sx,sy,{r:alive?clock*.25:0});spr('sun',sx,sy);
 if(scene!='end')l.clouds.forEach(([x,y],i)=>spr('cloud',x+(wide?camx*.35:0)+(alive?Math.sin(clock*.35+i)*14:0),y-up,{k:i}));
 S.cukes.forEach((q,i)=>{if(l.cukes[i].k=='rain')spr('cloud',q.x,q.y,{k:i,sy:1+Math.max(0,q.n/l.cukes[i].p-.75)*.6})});
 if(scene=='game'&&S.t<2.4&&!grow){X.save();X.translate(x0,0);const z=TALL?56:46,y=TALL?T0+212:112;X.font=z+'px Hand';const w=X.measureText((S.i+1)+'.  '+l.name).width+60;blob(W/2,y,w,z*1.52,'#fff',7);txt((S.i+1)+'.  '+l.name,W/2,y+1,z);X.restore()}
 if(TALL&&touch&&scene=='game'&&S.t>=2.4&&S.t<8.5&&S.mode=='play')wrap(l.thint||l.hint,x0+W/2,T0+218,36,W-90,{back:'#fff'});
 // box behind, cat in it
 const win=S.mode=='win',inBox=win&&S.mt>.5;
 if(win){const t=Math.min(1,S.mt/.62),e=t;let y,x=c.wx+(l.box-c.wx)*e;if(t<1)y=c.wy+(560-c.wy)*e-4*150*e*(1-e);else y=562-(S.mt>.95?Math.min(1,(S.mt-.95)*5)*66:0)+Math.sin(clock*5)*2;
  if(t<.55)spr('box',l.box,549);X.save();if(t>=.55){X.beginPath();X.rect(x0-50,-300,W+100,846);X.clip()}
  cat(x,y,{s:CS,f:1,air:t<1,happy:1});X.restore();if(t>=.55)spr('box',l.box,549,{sx:1+Math.max(0,.75-S.mt)*.25,sy:1-Math.max(0,.75-S.mt)*.35});}
 else{const ready=S.fish.every(f=>f)||l.big;const u=ready?Math.abs(Math.sin(clock*5))*.045:0;spr('box',l.box,549,{sx:1-u*.5,sy:1+u});if(ready&&alive&&!S.big){X.save();const by=375+Math.sin(clock*6)*9;pen(6);curve([[l.box,by-50],[l.box,by]]);curve([[l.box-15,by-16],[l.box,by],[l.box+15,by-16]]);X.restore()}}
 l.plats.forEach((p,i)=>{const x=platX(p,S.t);if(x>x0-120&&x<x1+120)spr(p[0],x,p[2]+(c.on&&c.p==i?2:0),{k:i})});
 l.ground.forEach(g=>ground(g[0],g[1],x0,x1));
 S.cukes.forEach((q,i)=>{const d=l.cukes[i];if(d.k=='rain'||q.x<x0-120||q.x>x1+120)return;const n=alive&&Math.abs(q.x-c.x)<260;let o={k:i,f:q.d<0?-1:1},y=q.y-q.h;
   if(d.k=='roll'){o.r=Math.sin(clock*9+i)*.07;y-=Math.abs(Math.sin(clock*9+i))*4;o.f=-q.d}
   else if(d.k=='hop'){o.sy=q.h>0?1.08:1-.12*Math.max(0,Math.sin((S.t%d.p)/d.p*12.6-5));o.f=1}
   else if(d.k=='sneak'){if(q.mv){y-=15;pen(5);const h=clock*20;for(const k of[-34,-12,14,36]){const s=Math.sin(h+k)*7;curve([[q.x+k,q.y-18],[q.x+k+s*.4,q.y-9],[q.x+k+s,q.y-2]])}}o.f=-(q.d)}
   else if(n&&alive)o.r=Math.sin(clock*24)*.014;
   spr('cuke',q.x,y,o)});
 S.drops.forEach(d=>{let g=null;if(!d.land&&d.y<GY){X.save();X.globalAlpha=.18;X.fillStyle='#000';if(l.ground.some(g=>d.x>g[0]&&d.x<g[1])){let fy=GY;for(const p of l.plats){const P=PLAT[p[0]];if(Math.abs(d.x-platX(p,S.t))<(P.r-P.l)/2+30&&d.y<p[2])fy=Math.min(fy,p[2])}X.beginPath();X.ellipse(d.x,fy,20+d.y*.08,5,0,0,7);X.fill()}X.restore()}
   const q=d.land;spr('cuke',d.x,d.y,{r:q?0:Math.sin(d.y*.02)*.2,sx:q?1+Math.max(0,.15-q)*2:1,sy:q?1-Math.max(0,.15-q)*3:1,a:q>.3?Math.max(0,1-(q-.3)/.3):1})});
 l.fish.forEach((f,i)=>{if(!S.fish[i])spr('fish',f[0],f[1]+(alive?Math.sin(clock*2.6+i*1.7)*5:0),{k:i,r:alive?Math.sin(clock*2+i)*.06:0})});
 if(!win){const inv=c.inv>0&&c.stun<=0&&Math.sin(clock*40)>.2;
  if(!inv||S.mode=='lost'){const g=c.on?1:1+Math.min(.1,Math.abs(c.vy)*.00011);const s=CS+(1-CS)*grow;const ta=scene=='title';
   cat(c.x,c.y-(ta?1:0)-(grow&&!ta?Math.abs(Math.sin(wakeT*7))*30*(1-wakeT/.9):0),{s,f:c.face,fear:scene=='title'?0:grow?0:c.stun>0||S.mode=='lost'?1:c.fear,look:c.fl,run:c.on&&Math.abs(c.vx)>40?1:0,air:!c.on,r:c.stun>0?c.spin*(S.big?.35:.5-c.stun)*9:0,sx:1/g,sy:g,blink:ta?(clock%4>3.86):(clock%3.7>3.58)})}}
 if(S.big){const b=S.big,r=Math.sin(clock*7),z=5.4;X.save();X.translate(b.x-68*z+(b.stun>0?0:0),GY+4-Math.abs(r)*10);X.rotate(r*.03);X.scale(-z,z);X.imageSmoothingQuality='high';const d=D.s.cuke;X.drawImage(SP.big[BF%3],d.x-586,d.y-316,d.w,d.h);X.restore()}
 for(const p of parts){const u=p.t/p.l;X.globalAlpha=u>.7?(1-u)/.3:1;if(p.k=='w'){const w=X.measureText('').width;X.font=p.z+'px Hand';const hw=X.measureText(p.s).width/2+10;txt(p.s,Math.max(x0+hw,Math.min(x1-hw,p.x)),Math.max(TALL?T0+190:120,p.y),p.z,{c:p.c,w:8,r:p.r,s:Math.min(1,.4+u*7)})}
  else if(p.k=='l'){pen(5,p.c);X.beginPath();X.moveTo(p.x,p.y);X.lineTo(p.x-p.vx*.06,p.y-p.vy*.06);X.stroke()}
  else if(p.k=='h')spr('heart',p.x,p.y,{s:p.z,r:Math.sin(p.t*4+p.z*9)*.3});
  else{pen(4);X.beginPath();X.arc(p.x,p.y-5,4+u*7,0,7);X.stroke()}X.globalAlpha=1}
 X.restore()}
function button(id,x,y,w,h,draw,fill='#fff'){const hov=mouse&&Math.abs(mouse[0]-x)<w/2+4&&Math.abs(mouse[1]-y)<h/2+4;btns.push([id,x,y,w,h]);const g=hov?1.06:1;blob(x,y,w*g,h*g,hov?'#ffc90e':fill,x);draw(x,y);return hov}
function big(id,x,y,s,f){button(id,x,y,s,s,(x,y)=>{X.save();X.translate(x,y);X.scale(s/44,s/44);f(0,0);X.restore()})}
function icons(){const s=TALL?70:44,iy=TALL?T0+48:34,ix=TALL?W-46:W-34,ig=TALL?82:54;
 if(TALL&&scene=='game')big('pause',ix-ig*2,iy,s,()=>{pen(5.5);X.beginPath();X.moveTo(-6,-9);X.lineTo(-6,9);X.moveTo(6,-9);X.lineTo(6,9);X.stroke()});
 big('mute',ix,iy,s,(x,y)=>{X.fillStyle='#000';X.beginPath();X.moveTo(x-13,y-5);X.lineTo(x-7,y-5);X.lineTo(x+1,y-12);X.lineTo(x+1,y+12);X.lineTo(x-7,y+5);X.lineTo(x-13,y+5);X.fill();pen(3.5);if(mute){X.beginPath();X.moveTo(x+6,y-6);X.lineTo(x+14,y+6);X.moveTo(x+14,y-6);X.lineTo(x+6,y+6);X.stroke()}else{X.beginPath();X.arc(x+2,y,8,-.8,.8);X.stroke();X.beginPath();X.arc(x+2,y,14,-.8,.8);X.stroke()}});
 if(scene!='title')big('home',ix-ig,iy,s,(x,y)=>{pen(3.5);curve([[x-13,y],[x,y-12],[x,y-12],[x+13,y]]);X.strokeRect(x-9,y-1,18,13)})}
function hud(){if(TALL)return tallHud();const l=L[S.i];for(let i=0;i<3;i++){const on=i<S.hearts;spr('heart',40+i*50,38,{s:on?.82*(S.hearts==1?1+Math.sin(clock*9)*.08:1):.6,a:on?1:.18})}
 const n=l.fish.length,z=.55;for(let i=0;i<n;i++){const have=i<S.fish.filter(f=>f).length;spr('fish',206+i*48,38,{s:z,a:have?1:.2})}
 const cap=touch&&l.thint||l.hint;if(!touch||S.t<8&&S.t>2.4)txt(cap,W/2,touch?100:614,27,{c:'#000',w:6,wc:l.bg});
 
 if(touch){const y=H-58;for(const[id,x,a]of[['l',62,-1],['r',172,1],['j',W-76,0]]){btns.push([id,x,y,104,104]);X.globalAlpha=.75;blob(x,y,92,92,I[id]?'#ffc90e':'#fff',x);pen(7);if(a)curve([[x-a*12,y-20],[x+a*14,y],[x+a*14,y],[x-a*12,y+20]]);else curve([[x-20,y+10],[x,y-16],[x,y-16],[x+20,y+10]]);X.globalAlpha=1}}}
// ---------- held upright ----------
function wrap(s,x,y,z,max,o){X.font=z+'px Hand,"Segoe Print","Comic Sans MS",cursive';const out=[''];for(const w of s.split(' ')){const t=(out[out.length-1]+' '+w).trim();if(X.measureText(t).width>max)out.push(w);else out[out.length-1]=t}
 if(out.length==2){const ws=s.split(' ');let b=null;for(let i=1;i<ws.length;i++){const p=ws.slice(0,i).join(' '),q=ws.slice(i).join(' '),m=Math.max(X.measureText(p).width,X.measureText(q).width);if(!b||m<b[0])b=[m,p,q]}out[0]=b[1];out[1]=b[2]}
 if(o&&o.back){const w=Math.max(...out.map(t=>X.measureText(t).width))+36,h=out.length*z*1.12+16;y-=(out.length-1)*z*.56;blob(x,y+(out.length-1)*z*.56,w+24,h+22,o.back,7)}
 out.forEach((t,i)=>txt(t,x,y+i*z*1.12,z,o));return out.length}
function tallHud(){const l=L[S.i];for(let i=0;i<3;i++){const on=i<S.hearts;spr('heart',42+i*62,T0+50,{s:on?1.08*(S.hearts==1?1+Math.sin(clock*9)*.08:1):.8,a:on?1:.18})}
 const h=S.fish.filter(f=>f).length;l.fish.forEach((f,i)=>spr('fish',46+i*72,T0+128,{s:.84,a:i<h?1:.2}));
 const cap=touch&&l.thint||l.hint;if(!touch)wrap(cap,W/2,GY+62,32,W-50,{w:8,wc:l.bg});
 if(!touch)return;
 const bh=Math.min(180,CT-50),y=B0-Math.max(bh/2+20,CT*.47),g=14,u=(W-g*4)/100,bw=[29*u,29*u,42*u],top=GY+42;let x=g;
 ['l','r','j'].forEach((id,k)=>{const w=bw[k],cx=x+w/2,z0=k?x-g/2:-60,z1=k<2?x+w+g/2:W+60;btns.push([id,(z0+z1)/2,(top+B0+80)/2,z1-z0-8,B0+80-top-8]);
  const dn=I[id];blob(cx,y+(dn?5:0),w,bh,dn?'#ffc90e':k==2?'#b5e61d':'#fff',cx,6);const yy=y+(dn?5:0);pen(10);
  if(k<2){const a=k?1:-1;curve([[cx-a*17,yy-32],[cx+a*22,yy],[cx+a*22,yy],[cx-a*17,yy+32]])}else{curve([[cx-36,yy-6],[cx,yy-46],[cx,yy-46],[cx+36,yy-6]]);txt('Jump',cx,yy+34,46)}x+=w+g})}
function tallTitle(){const room=GY-(T0+262),up=Math.max(0,room-330),cx=W/2,c=Math.max(105,W*.18),bx=W-Math.max(106,W*.18),m=(c+bx)/2-8;
 // the drawing, stacked up to fit a tall sheet
 if(room>260){spr('rays',W-100,GY-262-up*.62);spr('sun',W-100,GY-262-up*.62)}
 if(room>330)spr('cloud',112,GY-250-up*.75);
 ground(-40,W+40,0,W);spr('box',bx,GY);spr('cuke',m,GY);
 if(room>200){const y=GY-165-up*.1;spr('p1',m,y);if(room>250)spr('cuke',m,y-3,{f:-1,k:1});if(room>330)spr('fish',m,y-112,{k:1})}
 if(up>190){const y=GY-330-up*.28;spr('p0',m+6,y);spr('fish',m+4,y-62);}
 cat(c,GY-1,{s:1,f:1,fear:0,blink:clock%4>3.86});
 const e=Math.min(40,up*.2);txt('Cat and',cx,T0+72+e,112);txt('cucumbers',cx,T0+178+e,112);
 wrap('The cat is scared of cucumbers. Collect the fish and hide in the box.',cx,GY+62,33,W-30);
 const lv=best>0?85:0,py=B0-lv-125;button('play',cx,py,Math.min(420,W*.72),118,(x,y)=>txt('Play',x,y+2,78),'#b5e61d');
 if(lv)L.forEach((_,i)=>{const q=(W-40)/6,x=20+q*(i+.5),y=B0-100,ok=i<=best;if(ok)button('lv'+i,x,y,Math.min(80,q-10),70,(x,y)=>txt(i+1,x,y+1,44));else txt(i+1,x,y+1,44,{c:'#aaa'})});
 credit(cx,B0-32,26)}
function credit(x,y,z,al){const s='Made by Windfall from a doodle and a few words';X.font=z+'px Hand,"Segoe Print","Comic Sans MS",cursive';const w=X.measureText(s).width;if(al=='right')x-=w/2;const c=linkHov?'#ed1c24':'#444';txt(s,x,y,z,{c});pen(1.6,c);X.beginPath();X.moveTo(x-w/2,y+z*.52);X.lineTo(x+w/2,y+z*.52);X.stroke();linkAt=[x,y,w,z]}
// a real link lies over the drawn line, so that every phone and screen reader knows it for one
const made=document.getElementById('made');let linkWas='';
function putLink(){let s='none';if(linkAt&&!old&&!paused){const q=K/DPR,[x,y,w,z]=linkAt,h=Math.max(z*1.5*q,TALL?42:22);s=[(x-w/2)*q-6,(y+OY)*q-h/2,w*q+12,h].map(v=>v.toFixed(1)+'px').join()}
 if(s!=linkWas){linkWas=s;if(s=='none'){made.style.display='none';linkHov=false}else{const[a,b,c,d]=s.split(',');Object.assign(made.style,{display:'block',left:a,top:b,width:c,height:d})}}}
made.addEventListener('pointerenter',e=>linkHov=e.pointerType=='mouse');made.addEventListener('pointerleave',()=>linkHov=false);
function draw(){place();linkAt=null;X.setTransform(1,0,0,1,0,0);const l=L[S.i];X.fillStyle=l.bg;X.fillRect(0,0,cv.width,cv.height);X.setTransform(K,0,0,K,0,OY*K);if(shake>0)X.translate(Math.sin(clock*90)*shake*22,Math.cos(clock*77)*shake*16);
 btns=[];if(TALL&&scene=='title')tallTitle();else world(1);X.setTransform(K,0,0,K,0,OY*K);
 if(scene=='title'&&!TALL){const cx=W/2+50;txt('Cat and cucumbers',cx,52,66);const h=button('play',cx-1,122,150,60,(x,y)=>txt('Play',x,y+1,42),'#b5e61d');
  const n=L.length;txt('The cat is scared of cucumbers. Collect the fish and hide in the box.',W/2,H-52,26);
  if(best>0)for(let i=0;i<n;i++){const x=48+i*54,y=H-17;const ok=i<=best;if(ok)btns.push(['lv'+i,x,y,46,30]);txt(i+1,x,y,30,{c:ok?(mouse&&Math.abs(mouse[0]-x)<23&&Math.abs(mouse[1]-y)<15?'#ed1c24':'#000'):'#bbb'})}
  if(best>0)credit(W-24,H-19,22,'right');else credit(W/2,H-19,22)}
 if(scene=='game')hud();
 if(scene=='end')finale();
 icons();
 if(paused){X.fillStyle='rgba(255,255,255,.8)';X.fillRect(-50,-OY-50,W+100,cv.height/K+100);if(TALL){const m=(T0+B0)/2;txt('Paused',W/2,m-60,120);button('go',W/2,m+80,W*.76,120,(x,y)=>txt('Keep playing',x,y+1,58),'#b5e61d')}else{txt('Paused',W/2,250,80);button('go',W/2,345,240,62,(x,y)=>txt('Keep playing',x,y,34),'#b5e61d')}}
 if(old){const e=turn*turn*(3-2*turn);X.setTransform(1,0,0,1,0,0);const x=-e*(cv.width+60);X.fillStyle='rgba(0,0,0,.10)';X.fillRect(x+cv.width,0,26*DPR,cv.height);X.drawImage(old,x,0);X.fillStyle='#000';X.fillRect(x+cv.width,0,4*DPR,cv.height)}putLink()}
function finale(){const t=S.mt;const tot=L.reduce((s,l)=>s+l.fish.length,0),g=L.reduce((s,l,i)=>s+(got[i]||0),0),late=t>3.6;
 if(TALL){const o={w:16,wc:L[S.i].bg},e=Math.min(60,Math.max(0,-T0-120)*.3),y=T0+165+e;txt('The cat',W/2,y,116,o);txt('is safe!',W/2,y+108,116,o);txt(g+' of '+tot+' fish.',W/2,y+200,44,{w:10,wc:L[S.i].bg});txt('No cucumbers were eaten.',W/2,y+250,44,{w:10,wc:L[S.i].bg});
  if(late){button('title',W/2,B0-140,W*.76,120,(x,y)=>txt('Play again',x,y+2,66),'#b5e61d');credit(W/2,B0-32,26)}return}
 txt('The cat is safe!',W/2,120,92,{w:14,wc:L[S.i].bg});txt(g+' of '+tot+' fish. No cucumbers were eaten.',W/2,195,36,{w:8,wc:L[S.i].bg});if(late){button('title',W/2,262,220,60,(x,y)=>txt('Play again',x,y,36),'#b5e61d');credit(W/2,H-30,24)}}
let last=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||0);last=now;adv(dt);draw()}
function adv(dt){if(paused)return;clock+=dt;BF=Math.floor(clock*6);shake=Math.max(0,shake-dt);if(old){turn+=dt/.75;if(turn>=1)old=null;return}
 music();
 parts=parts.filter(p=>{p.t+=dt;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;return p.t<p.l});
 if(scene=='title')return;
 if(grow){wakeT+=dt;grow=Math.max(0,1-Math.max(0,wakeT-.25)/.6);if(wakeT>.9)grow=0;return}
 pads();
 acc+=dt;while(acc>1/120){acc-=1/120;const ev=[];step(S,I,1/120,ev);ev.forEach(handle)}
 LEAD+=(leadGoal()-LEAD)*Math.min(1,dt*2.8);const g=camGoal();camx+=(g-camx)*Math.min(1,dt*6);
 if(S.mode=='win'&&Math.random()<dt*9&&S.mt>.6)parts.push({k:'h',x:L[S.i].box+(Math.random()-.5)*150,y:440,vy:-90-Math.random()*60,vx:(Math.random()-.5)*40,t:0,l:1.6,z:.3+Math.random()*.4});
 if(scene=='game'){if(S.mode=='win'&&S.mt>2.7){if(S.i<L.length-1)begin(S.i+1,1);else scene='end'}
  else if(S.mode=='lost'&&S.mt>1.5)begin(S.i,1)}}
let mouse=null;const pt=e=>[e.clientX*DPR/K,e.clientY*DPR/K-OY],hit=p=>{for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(Math.abs(p[0]-b[1])<b[3]/2+4&&Math.abs(p[1]-b[2])<b[4]/2+4)return b[0]}};
function press(id){wake();if(id=='mute'){mute=!mute;mem.set('mute',mute);if(out)out.gain.value=mute?0:.5}else if(id=='home')title(1);else if(id=='title')title(1);else if(id=='go')paused=false;else if(id=='pause'){if(scene=='game')paused=true}else if(id=='play'){const i=mem.get('done',0)?0:Math.min(best,L.length-1);begin(i,i>0||TALL)}else if(id&&id.startsWith('lv')){const i=+id.slice(2);begin(i,i>0||TALL)}}
const fing=new Map();function fingers(){if(!touch)return;I.l=I.r=I.j=0;for(const v of fing.values())if(v in I)I[v]=1}
cv.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&!touch){touch=true;size()}const id=hit(pt(e));fing.set(e.pointerId,id);if(id&&!(id in I))press(id);fingers();e.preventDefault()});
cv.addEventListener('pointermove',e=>{mouse=e.pointerType=='mouse'?pt(e):null;if(fing.has(e.pointerId)&&touch){fing.set(e.pointerId,hit(pt(e)));fingers()}cv.style.cursor=mouse&&hit(mouse)?'pointer':'default'});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(n=='pointerup')wake();fing.delete(e.pointerId);fingers()});
const KEY={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',KeyW:'j',Space:'j',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',e=>{if(e.target==made&&e.code=='Enter')return;if(e.ctrlKey||e.altKey||e.metaKey)return;const k=KEY[e.code];if(k||e.code=='Enter')e.preventDefault();if(e.repeat)return;
 if(e.code=='KeyM')return press('mute');if(e.code=='Escape'||e.code=='KeyP'){if(scene=='game'){paused=!paused;I.l=I.r=I.j=I.d=0}return}
 if(paused){if(e.code=='Enter'||e.code=='Space')paused=false;return}
 if(scene=='title'&&(k||e.code=='Enter')&&!old){press('play');if(k!='j')I[k]=1;return}
 if(scene=='end'&&e.code=='Enter')return press('title');
 if(k)I[k]=1});
addEventListener('keyup',e=>{const k=KEY[e.code];if(k)I[k]=0});
const rest=()=>{fing.clear();I.l=I.r=I.j=I.d=0;if(scene=='game'&&S.mode=='play')paused=true};addEventListener('blur',rest);document.addEventListener('visibilitychange',()=>{if(document.hidden)rest()});
let padWas={};function pads(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(!p)return;const b=i=>p.buttons[i]&&p.buttons[i].pressed,v={l:p.axes[0]<-.35||b(14),r:p.axes[0]>.35||b(15),j:b(0)||b(1),d:p.axes[1]>.6||b(13)};for(const k in v)if(v[k]!=padWas[k])I[k]=v[k]?1:0;padWas=v}
async function boot(){size();const f=new FontFace('Hand','url(data:font/ttf;base64,/*FONT*/)');try{document.fonts.add(await f.load())}catch(e){}
 await Promise.all(Object.keys(D.s).map(async n=>{const im=new Image();im.src=D.s[n].d;await im.decode();SP[n]=[0,1,2,3].map(i=>boil(im,i*7+n.length,i?(n=='grass'?1.5:2.6):0));if(n=='giant')SP.big=[1,2,3].map(i=>boil(im,i*5,4))}));
 title();requestAnimationFrame(tick)}
boot();
