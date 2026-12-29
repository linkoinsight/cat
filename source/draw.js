// ---------- pictures ----------
const D=/*SPRITES*/;const SP={},ANCH={cat:[117,548],fish:[580,211],cuke:[586,316],giant:[586,316],p0:[351,425],p1:[584,319],p2:[814,407],box:[1024,549],cloud:[290,155],sun:[1043,148],rays:[1043,148],heart:[1026,498],grass:[0,0]};
const cv=document.getElementById('c'),X=cv.getContext('2d');let W=1152,K=1,OY=0,DPR=1,TALL=false,T0=0,B0=648,CT=0,SB=0;
function size(){DPR=Math.min(2.5,devicePixelRatio||1);const w=innerWidth,h=innerHeight,was=TALL,cw=Math.round(w*DPR),ch=Math.round(h*DPR);if(cv.width!=cw||cv.height!=ch){cv.width=cw;cv.height=ch;old=null}cv.style.width=w+'px';cv.style.height=h+'px';SB=document.getElementById('sb').offsetHeight*DPR;
 // held upright: closer to the cat, and the page is laid out from top to bottom
 TALL=h>w*1.05;K=TALL?Math.min(cw/580,(ch-SB)/900):Math.min(cw/1040,ch/H);W=cw/K;place();if(S&&was!=TALL){LEAD=leadGoal();camx=camGoal()}}
// T0 and B0: top and bottom of the screen, CT: room under the grass
function place(){const U=(cv.height-SB)/K;if(!TALL){T0=0;B0=H;OY=Math.max(0,(cv.height/K-H)*(touch?.35:.5));return}
 CT=scene=='title'?(best>0?400:315):scene=='end'?265:touch?Math.max(215,Math.min(360,215+(U-900)*.4)):120;OY=U-CT-35-GY;T0=-OY;B0=U-OY}
let touch=matchMedia('(pointer:coarse)').matches;
addEventListener('resize',size);
function noise(seed,n){let s=seed*9301+7;const r=()=>(s=(s*16807+11)%2147483647)/2147483647*2-1;return Array.from({length:n},r)}
function boil(im,seed,amp){const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);if(!amp)return c;
 const s=x.getImageData(0,0,w,h),o=x.createImageData(w,h),q=34,gw=Math.ceil(w/q)+2,gh=Math.ceil(h/q)+2,nx=noise(seed*3+1,gw*gh),ny=noise(seed*5+2,gw*gh),a=s.data,b=o.data;
 const N=(n,u,v)=>{const i=u|0,j=v|0,f=u-i,g=v-j,F=f*f*(3-2*f),Q=g*g*(3-2*g),k=j*gw+i;return(n[k]*(1-F)+n[k+1]*F)*(1-Q)+(n[k+gw]*(1-F)+n[k+gw+1]*F)*Q};
 for(let y=0;y<h;y++)for(let i=0;i<w;i++){const u=i/q,v=y/q,sx=i+N(nx,u,v)*amp,sy=y+N(ny,u,v)*amp,x0=Math.floor(sx),y0=Math.floor(sy);if(x0<0||y0<0||x0>=w-1||y0>=h-1)continue;const fx=sx-x0,fy=sy-y0,p=(y0*w+x0)*4,z=(y*w+i)*4;
  const w0=(1-fx)*(1-fy)*a[p+3],w1=fx*(1-fy)*a[p+7],w2=(1-fx)*fy*a[p+w*4+3],w3=fx*fy*a[p+w*4+7],t=w0+w1+w2+w3;if(!t)continue;
  for(let e=0;e<3;e++)b[z+e]=(w0*a[p+e]+w1*a[p+4+e]+w2*a[p+w*4+e]+w3*a[p+w*4+4+e])/t;b[z+3]=t}
 x.putImageData(o,0,0);return c}
let alive=0,clock=0,BF=0;
function spr(n,x,y,o={}){const d=D.s[n],a=ANCH[n],s=o.s||1;X.save();X.translate(x,y);if(o.r)X.rotate(o.r);X.scale(s*(o.sx||1)*(o.f<0?-1:1),s*(o.sy||1));if(o.a!=null)X.globalAlpha*=o.a;
 X.drawImage(SP[n][alive?1+(BF+(o.k||0))%3:0],d.x-a[0],d.y-a[1],d.w,d.h);X.restore()}
const J=(i,a)=>alive?Math.sin(i*12.9898+BF*78.233)*a:0;
function pen(w,c){X.lineWidth=w;X.strokeStyle=c||'#000';X.lineCap=X.lineJoin='round'}
function curve(p){X.beginPath();X.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){X.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2)}const e=p[p.length-1];X.lineTo(e[0],e[1]);X.stroke()}
function ground(a,b,x0,x1){a=Math.max(a,x0-40);b=Math.min(b,x1+40);if(a>=b)return;const n=D.line.length,P=1136;
 X.save();X.beginPath();X.rect(a,540,b-a,60);X.clip();const g=D.s.grass;for(let k=Math.floor(a/P);k<=b/P;k++)X.drawImage(SP.grass[alive?1+BF%3:0],k*P+g.x,g.y,g.w,g.h);X.restore();
 const ly=x=>{const u=(((x-8)%P)+P)%P/12,i=u|0,f=u-i;return D.line[i%n]*(1-f)+D.line[(i+1)%n]*f};
 const p=[[a,ly(a)]];for(let x=Math.ceil((a+1)/12)*12;x<b;x+=12)p.push([x,ly(x)+J(x,.6)]);p.push([b,ly(b)]);pen(5.4);curve(p)}
const TAIL=[[-56,-63],[-87,-69],[-91,-86],[-91,-108],[-79,-131],[-80,-138],[-91,-150]];
function cat(x,y,o){// o: s f fear run air blink happy r sx sy look white
 X.save();X.translate(x,y);if(o.r){X.translate(0,-60*o.s);X.rotate(o.r);X.translate(0,60*o.s)}
 const fe=o.fear||0,sh=fe>.3?Math.sin(clock*70)*1.8*fe:0;X.scale(o.s*(o.f<0?-1:1)*(o.sx||1),o.s*(o.sy||1));X.translate(sh,0);
 const T=TAIL.map((p,i)=>[p[0]+(alive?Math.sin(clock*(3+fe*6)+i*.7)*i*1.1:0)-fe*i*2,p[1]-fe*i*3]);
 pen(5.5);if(fe>.15){X.save();pen(4.5);for(let i=1;i<T.length-1;i++)for(const u of[0,.5]){const x0=T[i][0]*(1-u)+T[i+1][0]*u,y0=T[i][1]*(1-u)+T[i+1][1]*u,q=13*fe;X.beginPath();X.moveTo(x0-q,y0-q*.7);X.lineTo(x0,y0);X.lineTo(x0+q,y0-q*.7);X.stroke()}X.restore()}
 curve(T);
 const r=o.run||0,ph=clock*22,A=o.air?1:0;const leg=(hx,fx,k)=>{const sw=r?Math.sin(ph+k)*17*r:0,li=r?Math.max(0,Math.cos(ph+k))*11*r:0;const X1=A?fx+(k?13:-13):fx+sw,Y1=A?-5-(k?4:0):-2-li;curve([[hx,-36],[(hx+X1)/2+J(k+1,.8),(-36+Y1)/2],[X1,Y1]])};
 pen(5.5);leg(-25,-26,0);leg(20,22,3.14);
 if(fe>.1){pen(4.5);for(let i=0;i<26;i++){const a=i/26*6.283+.1;if(Math.abs(Math.sin(a))<.2)continue;const q=1+(.2+.05*((i*7)%3))*fe,cx=Math.cos(a),cy=Math.sin(a);X.beginPath();X.moveTo(cx*57,-83+cy*50);X.lineTo(cx*60*q,-83+cy*53*q);X.stroke()}}
 const d=D.s.cat,br=alive&&!r&&!A?Math.sin(clock*3)*.012:0;X.save();X.translate(0,-32);X.scale(1-br,1+br);X.translate(0,32);X.drawImage(SP.cat[alive?1+BF%3:0],d.x-117,d.y-548,d.w,d.h);
 const E=[[-22,-92],[19,-92]];
 if(o.happy||o.blink){for(const[e,g]of E){X.fillStyle='#ff7f27';X.beginPath();X.ellipse(e,g,19.5,20.5,0,0,7);X.fill();pen(5);curve(o.happy?[[e-12,g+5],[e,g-13],[e+12,g+5]]:[[e-13,g],[e,g+7],[e+13,g]])}}
 else if(fe>.25){const R=17+fe*6;for(const[e,g]of E){const lx=(o.look||0)*(o.f<0?-1:1)*7*fe;X.fillStyle='#fff';pen(5);X.beginPath();X.ellipse(e,g-2,R*.93,R,0,0,7);X.fill();X.stroke();X.fillStyle='#000';X.beginPath();X.arc(e+lx+J(3,1.2),g+J(5,1.2),6.5-fe*2.4,0,7);X.fill()}
  X.fillStyle='#ff7f27';X.fillRect(-19,-68,38,20);pen(5);if(o.air||o.r){X.fillStyle='#ed1c24';X.beginPath();X.ellipse(0,-54,9,9,0,0,7);X.fill();X.stroke()}else curve([[-15,-55],[-9,-61],[-3,-54],[3,-61],[9,-54],[15,-60]])}
 X.restore();X.restore()}
function txt(s,x,y,z,o={}){X.font=z+'px Hand,"Segoe Print","Comic Sans MS",cursive';X.textAlign=o.al||'center';X.textBaseline='middle';X.save();X.translate(x,y);if(o.r)X.rotate(o.r);if(o.s)X.scale(o.s,o.s);if(o.w){X.lineWidth=o.w;X.lineJoin='round';X.strokeStyle=o.wc||'#fff';X.strokeText(s,0,0)}X.fillStyle=o.c||'#000';X.fillText(s,0,0);X.restore()}
function blob(x,y,w,h,fill,k=0,lw=5){X.beginPath();const n=20;for(let i=0;i<=n;i++){const a=i/n*6.2832,c=Math.cos(a),s=Math.sin(a),m=Math.pow(Math.abs(c)**4+Math.abs(s)**4,-.25);X[i?'lineTo':'moveTo'](x+c*m*w/2+J(i%n+k,.9),y+s*m*h/2+J(i%n+k+40,.9))}X.closePath();if(fill){X.fillStyle=fill;X.fill()}pen(lw);X.stroke()}
// ---------- sound, made on the spot ----------
let ac=null,out=null,mute=false,mus=0,beat=0;const mem={get(k,d){try{return JSON.parse(localStorage.getItem('catcuke.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('catcuke.'+k,JSON.stringify(v))}catch(e){}}};mute=mem.get('mute',false);
function wake(){if(!ac){try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=mute?0:.5;const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination)}catch(e){}}if(ac&&ac.state!='running')ac.resume()}
function tone(f0,f1,d,v,type='triangle',at=0){if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
function meow(p,d,v,wob=0){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),b=ac.createBiquadFilter(),b2=ac.createBiquadFilter(),m=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(p*.75,t);o.frequency.linearRampToValueAtTime(p*1.25,t+d*.3);o.frequency.linearRampToValueAtTime(p*.7,t+d);
 if(wob){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=19;lg.gain.value=wob;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d)}
 b.type='bandpass';b.Q.value=4;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1900,t+d*.35);b.frequency.linearRampToValueAtTime(600,t+d);b2.type='bandpass';b2.Q.value=6;b2.frequency.value=2900;m.gain.value=.4;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.setValueAtTime(v,t+d*.6);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(b);o.connect(b2);b2.connect(m);b.connect(g);m.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
const N=m=>440*2**((m-69)/12),TUNE=[60,64,67,64,65,69,72,69,67,71,74,71,72,67,64,62,57,60,64,60,65,69,65,62,67,65,62,59,60,0,67,0],BASS=[48,53,55,48,45,50,43,48];
function music(){if(!ac||mute||scene!='game'&&scene!='end')return;const fast=S&&L[S.i].big&&scene=='game',sp=fast?.135:.2;if(mus<ac.currentTime)mus=ac.currentTime+.05;while(mus<ac.currentTime+.2){const at=mus-ac.currentTime,n=TUNE[beat%32];if(n)tone(N(n+(fast?-3:0)),N(n+(fast?-3:0)),.17,.09,'triangle',at);if(beat%4==0)tone(N(BASS[(beat>>2)%8]+(fast?-3:0)),N(BASS[(beat>>2)%8]+(fast?-3:0)),.3,.13,'triangle',at);beat++;mus+=sp}}
