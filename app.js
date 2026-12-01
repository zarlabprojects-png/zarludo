const $=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms)),dlg=id=>{const d=$('#'+id),was=d.classList.contains('hide');d.classList.remove('hide');if(was){const b=d.querySelector('.box');b&&b.focus({preventScroll:true})}};
const IC={u:'<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>',b:'<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><rect x="11" y="3" width="2" height="4"/><circle cx="12" cy="3" r="1.6"/><circle cx="9" cy="13" r="1.8" fill="#000" fill-opacity=".55"/><circle cx="15" cy="13" r="1.8" fill="#000" fill-opacity=".55"/></svg>',on:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',off:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',home:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',t:'<svg class="ic" viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="10.5" y="13" width="3" height="4"/><rect x="7" y="18" width="10" height="3" rx="1"/></svg>'};
/* ---- engine ---- */
const START=[0,13,26,39],SAFE=new Set([0,8,13,21,26,34,39,47]);
const newGame=cols=>({cols,p:cols.map(()=>[-1,-1,-1,-1]),turn:0,dice:0,sixes:0,rank:[],over:false,mv:null});
const ab=(g,i,x)=>(START[g.cols[i]]+x)%52;
const legal=g=>g.dice?[0,1,2,3].filter(k=>{const x=g.p[g.turn][k];return x<0?g.dice==6:x+g.dice<=56}):[];
const nextT=g=>{do g.turn=(g.turn+1)%g.cols.length;while(g.rank.includes(g.turn));g.dice=0;g.sixes=0};
function doRoll(g,d){if(g.dice||g.over)return;g.mv=null;if(d!=6)g.sixes=0;if(d==6&&++g.sixes==3&&R.tri)return nextT(g);g.dice=d;if(!legal(g).length)nextT(g)}
function doMove(g,k){if(!legal(g).includes(k))return;const i=g.turn,d=g.dice,f=g.p[i][k],t=f<0?0:f+d;g.p[i][k]=t;let cap=false;
if(t<=50&&!SAFE.has(ab(g,i,t)))g.p.forEach((q,j)=>{if(j!=i)q.forEach((y,m)=>{if(y>=0&&y<=50&&ab(g,j,y)==ab(g,i,t)){q[m]=-1;cap=true}})});
g.mv={i,k,f,t,cap};g.dice=0;
if(g.p[i].every(y=>y==56)){g.rank.push(i);if(g.rank.length>=g.cols.length-1){g.cols.forEach((_,j)=>g.rank.includes(j)||g.rank.push(j));g.over=true;return}return nextT(g)}
if(!((d==6&&R.six)||(cap&&R.cap)||t==56))nextT(g)}
function pick(g){const L=legal(g);if(DIFF==0)return L[Math.random()*L.length|0];return pickB(g)}
function pickB(g){const i=g.turn,d=g.dice;return legal(g).map(k=>{const x=g.p[i][k],t=x<0?0:x+d;let s=t;
if(t==56)s+=100;else if(x<0)s+=40;else if(t<=50&&SAFE.has(ab(g,i,t)))s+=15;
if(t<=50&&!SAFE.has(ab(g,i,t)))g.p.forEach((q,j)=>j!=i&&q.forEach(y=>{if(y>=0&&y<=50&&ab(g,j,y)==ab(g,i,t))s+=60}));
if(x>=0&&x<=50&&SAFE.has(ab(g,i,x)))s-=8;
if(DIFF==2&&t<=50&&!SAFE.has(ab(g,i,t))){const a=ab(g,i,t);g.p.forEach((q,j)=>j!=i&&q.forEach(y=>{if(y>=0&&y<=50){const df=(a-ab(g,j,y)+52)%52;if(df>=1&&df<=6)s-=25}}));if(x>=0&&x<=50&&!SAFE.has(ab(g,i,x)))g.p.forEach((q,j)=>j!=i&&q.forEach(y=>{if(y>=0&&y<=50){const df=(ab(g,i,x)-ab(g,j,y)+52)%52;if(df>=1&&df<=6)s+=20}}))}
return[s,k]}).sort((a,b)=>b[0]-a[0])[0][1]}
/* ---- geometry ---- */
const C=['#ff2f66','#00d68f','#ffd000','#1e9bf0'],CN=['লাল','সবুজ','হলুদ','নীল'],O=[[0,0],[9,0],[9,9],[0,9]];
const P=[[1,6],[5,6],[6,5],[6,0],[8,0],[8,1],[8,5],[9,6],[14,6],[14,8],[13,8],[9,8],[8,9],[8,14],[6,14],[6,13],[6,9],[5,8],[0,8],[0,6]];
const TRK=[P[0]];for(let j=1;j<P.length;j++){let[a,b]=TRK.at(-1),[e,f]=P[j];while(a!=e||b!=f){a+=Math.sign(e-a);b+=Math.sign(f-b);TRK.push([a,b])}}
const HC=[0,1,2,3].map(c=>[0,1,2,3,4].map(k=>[[1+k,7],[7,1+k],[13-k,7],[7,13-k]][c]));
const xy=(c,p,k)=>p<0?[O[c][0]+[2,4,2,4][k],O[c][1]+[2,2,4,4][k]]:p<=50?TRK[(START[c]+p)%52].map(v=>v+.5):p<=55?HC[c][p-51].map(v=>v+.5):[7.5+[-.4,0,.4,0][c],7.5+[0,-.4,0,.4][c]];
/* ---- state ---- */
let gid=0,g,snd=1,busy=false,dp,hl=[],ac,DIFF=1,R={six:1,cap:1,tri:1},snap=null,ol=null;
const beep=(f,d=.08)=>{if(!snd)return;try{ac??=new AudioContext();const o=ac.createOscillator(),v=ac.createGain();o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const AC=()=>{if(!snd)return 0;try{ac??=new AudioContext();if(ac.state!='running')ac.resume();return ac}catch{return 0}};
let NB;const tn=(c,t,f,d,v,y='sine',f2)=>{const o=c.createOscillator(),k=c.createGain();o.type=y;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(.0001,t);k.gain.exponentialRampToValueAtTime(v,t+.006);k.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(k);k.connect(c.destination);o.start(t);o.stop(t+d+.02)};
const nz=(c,t,d,v,f,q=1,f2)=>{if(!NB){NB=c.createBuffer(1,c.sampleRate>>1,c.sampleRate);const x=NB.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const s=c.createBufferSource(),b=c.createBiquadFilter(),k=c.createGain();s.buffer=NB;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(k);k.connect(c.destination);s.start(t,Math.random()*.3);s.stop(t+d+.02)};
const diceSnd=()=>{const c=AC();if(!c)return;const t=c.currentTime;[0,.314,.629,.943].forEach((o,n)=>{const v=.5-n*.1;nz(c,t+o,.05,v,1300+n*180,2.2);tn(c,t+o,180-n*20,.07,v*.6,'sine',90)});for(let i=0;i<9;i++)nz(c,t+.05+i*.085+Math.random()*.03,.025,.16*(1-i/10),2200+Math.random()*2200,1.5)};
const stepSnd=s=>{const c=AC();if(!c)return;const t=c.currentTime,r=1+(s%6)*.04;tn(c,t,330*r,.08,.34,'sine',120*r);nz(c,t,.02,.14,2300*r,1.5)};
const popSnd=()=>{const c=AC();if(!c)return;const t=c.currentTime;tn(c,t,380,.12,.3,'sine',900);tn(c,t+.06,1400,.1,.1,'triangle');nz(c,t,.03,.12,2600,1.2)};
const whoosh=()=>{const c=AC();if(!c)return;const t=c.currentTime;nz(c,t,.38,.45,3200,.9,260);tn(c,t,520,.4,.14,'sawtooth',110);tn(c,t+.02,130,.3,.3,'sine',60)};
const chimeSnd=()=>{const c=AC();if(!c)return;const t=c.currentTime;tn(c,t,1175,.28,.2,'triangle');tn(c,t+.09,1568,.34,.2,'triangle');tn(c,t+.09,3136,.2,.05)};
const jingle=()=>{const c=AC();if(!c)return;const t=c.currentTime;[523,659,784,1047].forEach((f,n)=>tn(c,t+n*.08,f,n==3?.5:.22,.22,'triangle'));tn(c,t+.24,2093,.4,.05)};
const zoneAt=(G,i,t)=>t>=0&&t<=50?SAFE.has(ab(G,i,t)):t>=51&&t<=55;
let tt;const toast=t=>{const e=$(gmode=='snake'?'#stoast':'#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),1300)};
const PIPS=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const RB_H='<button class="rb" type="button" aria-label="ছক্কা চালুন" title="ছক্কা চালুন" disabled></button>';let LR={};
const die=n=>{const P=PIPS[n]||[];let c='';for(const k of P)c+='<circle cx="'+(7+(k%3)*5)+'" cy="'+(7+((k/3)|0)*5)+'" r="1.9"/>';return'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="#fff"/><g style="fill:var(--c)">'+c+'</g></svg>'};
const keyOf=pc=>pc.id||'i'+Array.prototype.indexOf.call(pc.parentNode.children,pc);
function rbSync(root,roll){const on=!$(roll).disabled;root.querySelectorAll('.pc').forEach(pc=>{const b=pc.querySelector('.rb');if(!b)return;b.disabled=!(on&&pc.classList.contains('on'));const v=b.disabled&&LR[keyOf(pc)],f=String(v||0);if(b.dataset.f!==f){b.dataset.f=f;b.innerHTML=die(v||5)}b.classList.toggle('lr',!!v)})}
const setRoll=v=>{$('#roll').disabled=v;rbSync($('#game'),'#roll')},setSRoll=v=>{$('#sroll').disabled=v;rbSync($('#snake'),'#sroll')};
function lastRoll(d,q){const pc=document.querySelector(q);if(!pc)return;LR[keyOf(pc)]=d;pc.closest('#snake')?rbSync($('#snake'),'#sroll'):rbSync($('#game'),'#roll')}
const esc=s=>String(s).replace(/[<>&"']/g,''),cardNm=n=>n.startsWith('কম্পিউটার')?IC.b+n.replace(/^কম্পিউটার\s*/,''):n,turnLn=(n,c)=>/আপনি\)?$/.test(n)?`<b style="color:${c}">আপনার</b> চাল`:`<b style="color:${c}">${n}</b> এর চাল`,winLn=n=>/আপনি\)?$/.test(n)?'অভিনন্দন, আপনি জিতেছেন!':n+' জিতেছে';
const names=()=>ol?ol.names.map((n,i)=>esc(n)+(i==ol.you?' (আপনি)':'')):g.cols.map((c,i)=>H[i]?(H.filter(Boolean).length>1?CN[c]:esc(PF.name||'আপনি')):'কম্পিউটার '+CN[c]);
const isImg=s=>typeof s=='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]{16,5900}={0,2}$/.test(s),avH=s=>isImg(s)?`<img alt="" src="${s}">`:esc(s||'');
const avOf=i=>ol?avH(ol.avs&&ol.avs[i]):H[i]?(H.filter(Boolean).length>1?'🙂':avH(PF.photo||PF.av)):'🤖';
/* ---- 3D scene ---- */
const T=THREE,cv=$('#bd'),ren=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
const RP=()=>Math.min(3,Math.max(2,devicePixelRatio||1)),RPS=()=>Math.min(3,Math.max(2,devicePixelRatio||1));ren.outputEncoding=T.sRGBEncoding;
const scene=new T.Scene();
const cam=new T.PerspectiveCamera(40,1,8,100);cam.up.set(0,0,-1);
const resize=()=>{const w=$('#wrap').getBoundingClientRect().width;if(!w)return;const px=Math.max(2,Math.ceil(w*RP()));if(cv.width===px&&cv.height===px)return;ren.setPixelRatio(1);ren.setSize(px,px,false);DIRTY=1};addEventListener('resize',resize);new ResizeObserver(resize).observe($('#wrap'));
scene.add(new T.HemisphereLight(0xffffff,0xb8bce0,.25));
const pmg=new T.PMREMGenerator(ren),envS=new T.Scene();envS.background=new T.Color(0x232a29);
[[0,12,0,16,.5,16,0xffffff,2.6],[-14,6,0,.5,10,14,0xffe2b8,1.6],[14,6,2,.5,10,14,0xbfd8ff,1],[0,6,-14,14,10,.5,0xffffff,.8]].forEach(([x,y,z,w,h,d,c,i])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);envS.add(m)});
const ENV=pmg.fromScene(envS,.04).texture;pmg.dispose();
function rbox(s,r,n){const g=new T.BoxGeometry(s,s,s,n,n,n),p=g.attributes.position,nm=g.attributes.normal,h=s/2-r,v=new T.Vector3(),c=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.copy(v).clampScalar(-h,h);v.sub(c);v.divideScalar(v.length()||1);nm.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r)}return g}

const sun=new T.DirectionalLight(0xffffff,.35);sun.position.set(6,16,9);scene.add(sun);
const rim=new T.PointLight(0xffd9a0,.25,60);rim.position.set(-10,14,-8);scene.add(rim);
const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=ren.capabilities.getMaxAnisotropy();t.encoding=T.sRGBEncoding;return t};
const lin=h=>new T.Color(h).convertSRGBToLinear();
const slab=new T.Mesh(new T.BoxGeometry(15,1,15),(m=>[m,m,new T.MeshStandardMaterial({color:lin(0x0b1033),roughness:.9,metalness:0,envMapIntensity:0}),m,m,m])(new T.MeshStandardMaterial({color:lin(0x25347f),roughness:.5,envMapIntensity:0})));slab.position.y=-.2;scene.add(slab);
const TOP=.305,RB=new T.Group();scene.add(RB);
const GC={},MC={},gcG=(k,f)=>GC[k]||(GC[k]=f()),mcM=c=>MC[c]||(MC[c]=new T.MeshBasicMaterial({color:lin(c)}));
const bx=(w,h,d,x,y,z,c)=>{const m=new T.Mesh(gcG('b'+w+'_'+h+'_'+d,()=>new T.BoxGeometry(w,h,d)),mcM(c));m.position.set(x,y,z);RB.add(m);return m};
const cy=(r,h,x,y,z,c)=>{const m=new T.Mesh(gcG('c'+r+'_'+h,()=>new T.CylinderGeometry(r,r,h,64)),mcM(c));m.position.set(x,y,z);RB.add(m)};
const FMC={},flat=(geo,c,y)=>{const m=new T.Mesh(geo,FMC[c]||(FMC[c]=new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide})));m.position.y=y;RB.add(m);return m};
const starShape=(ro,ri)=>{const sp=new T.Shape();for(let i=0;i<10;i++){const r=i%2?ri:ro,t=Math.PI*i/5;i?sp.lineTo(r*Math.sin(t),r*Math.cos(t)):sp.moveTo(r*Math.sin(t),r*Math.cos(t))}return new T.ShapeGeometry(sp).rotateX(-Math.PI/2)};
[0,1,2,3].forEach(c=>{const x=O[c][0]+3-7.5,z=O[c][1]+3-7.5;bx(6,.16,6,x,TOP+.08,z,C[c]);bx(4.2,.08,4.2,x,TOP+.2,z,new T.Color(C[c]).lerp(new T.Color(0xffffff),.78).getHex());for(let k=0;k<4;k++){const[a,b]=xy(c,-1,k);bx(1.1,.07,1.1,a-7.5,TOP+.275,b-7.5,C[c])}});
const stG=starShape(.4,.18),stO=starShape(.47,.23);
const tileT=tex(512,512,k=>{k.fillStyle='#fff';k.fillRect(0,0,512,512);k.strokeStyle='rgba(8,14,48,.62)';k.lineWidth=18;k.strokeRect(9,9,494,494);});
const CMC={},cellM=c=>CMC[c]||(CMC[c]=new T.MeshBasicMaterial({color:lin(c),map:tileT})),cellG=new T.BoxGeometry(1,.22,1);
const cell=(x,z,c)=>{const m=new T.Mesh(cellG,cellM(c));m.position.set(x,TOP+.11,z);RB.add(m);return m};
TRK.forEach(([x,y],j)=>{const st=START.indexOf(j);cell(x-7,y-7,st>=0?C[st]:(j%2?0xffffff:0xdde1f0));if(SAFE.has(j)){flat(stO,st>=0?0x3a0f1f:0x5a3a00,TOP+.2225).position.set(x-7,TOP+.2225,y-7);flat(stG,st>=0?0xffffff:0xe39a00,TOP+.2265).position.set(x-7,TOP+.2265,y-7)}});
HC.forEach((h,c)=>h.forEach(([x,y])=>cell(x-7,y-7,C[c])));
bx(14.9,.1,2.9,0,TOP+.05,0,0xdde1f0);bx(2.9,.1,14.9,0,TOP+.05,0,0xdde1f0);
[[[6,6],[6,9]],[[6,6],[9,6]],[[9,6],[9,9]],[[6,9],[9,9]]].forEach((e,c)=>{const sh=new T.Shape();sh.moveTo(e[0][0]-7.5,e[0][1]-7.5);sh.lineTo(e[1][0]-7.5,e[1][1]-7.5);sh.lineTo(0,0);const g=new T.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:false});g.rotateX(Math.PI/2);g.translate(0,TOP+.14,0);const m=new T.Mesh(g,mcM(C[c]));RB.add(m)});
cy(.44,.2,0,TOP+.1,0,0xf2b632);flat(starShape(.34,.15),0xffffff,TOP+.205);
for(let c=0;c<4;c++){const[x,y]=TRK[(START[c]+50)%52],[hx2,hy2]=HC[c][0],dx=hx2-x,dy=hy2-y,cx=x+.5-7.5,cz=y+.5-7.5,px=-dy,py=dx,g=new T.BufferGeometry().setFromPoints([new T.Vector3(cx+dx*.34,0,cz+dy*.34),new T.Vector3(cx-dx*.2+px*.28,0,cz-dy*.2+py*.28),new T.Vector3(cx-dx*.2-px*.28,0,cz-dy*.2-py*.28)]);flat(g,C[c],TOP+.227)}
function mergeStatic(grp){try{const B=new Map(),out=[];grp.children.forEach(o=>{o.updateMatrix();const a=B.get(o.material);a?a.push(o):B.set(o.material,[o])});
B.forEach((ms,mat)=>{const uv=!!mat.map;let nv=0,ni=0;ms.forEach(o=>{const g=o.geometry,n=g.attributes.position.count;nv+=n;ni+=g.index?g.index.count:n});
const P=new Float32Array(nv*3),U=uv?new Float32Array(nv*2):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=new T.Vector3();let vo=0,io=0;
ms.forEach(o=>{const g=o.geometry,p=g.attributes.position,n=p.count,u=g.attributes.uv,x=g.index;for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);P[(vo+i)*3]=v.x;P[(vo+i)*3+1]=v.y;P[(vo+i)*3+2]=v.z;if(uv){U[(vo+i)*2]=u.getX(i);U[(vo+i)*2+1]=u.getY(i)}}
if(x){for(let i=0;i<x.count;i++)I[io+i]=x.getX(i)+vo;io+=x.count}else{for(let i=0;i<n;i++)I[io+i]=vo+i;io+=n}vo+=n});
const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));if(uv)G.setAttribute('uv',new T.BufferAttribute(U,2));G.setIndex(new T.BufferAttribute(I,1));
const M=new T.Mesh(G,mat);M.frustumCulled=false;M.matrixAutoUpdate=false;out.push(M)});
grp.children.slice().forEach(o=>grp.remove(o));out.forEach(o=>grp.add(o))}catch(e){}}
mergeStatic(RB);
const pawnGeo=new T.LatheGeometry(new T.SplineCurve([[.001,0],[.42,0],[.45,.04],[.42,.1],[.31,.17],[.21,.3],[.16,.48],[.17,.56],[.28,.61],[.3,.66],[.2,.71],[.001,.72]].map(([r,y])=>new T.Vector2(r,y))).getPoints(48),48),headGeo=new T.SphereGeometry(.26,28,20),ringGeo=new T.RingGeometry(.46,.56,40);
const baseG=new T.TorusGeometry(.34,.05,12,48),goldM=new T.MeshStandardMaterial({color:0xf0b830,metalness:.15,roughness:.5,envMapIntensity:0});
let TW=0;const tween=(ms,fn)=>new Promise(r=>{TW++;const t0=performance.now(),st=n=>{const u=Math.min(1,(n-t0)/ms);fn(u);if(u<1)requestAnimationFrame(st);else{TW--;r()}};requestAnimationFrame(st)});
const V3=(a,b,c)=>new T.Vector3(a,b,c),DN={1:[0,1,0],6:[0,-1,0],3:[1,0,0],4:[-1,0,0],2:[0,0,1],5:[0,0,-1]};
const restQ=(v,yaw=0)=>new T.Quaternion().setFromUnitVectors(V3(...DN[v]),V3(0,1,0)).premultiply(new T.Quaternion().setFromAxisAngle(V3(0,1,0),yaw));
const pipTex=n=>tex(512,512,k=>{k.scale(4,4);const l=k.createLinearGradient(0,0,128,128);l.addColorStop(0,'#fffdf6');l.addColorStop(1,'#d6cbb2');k.fillStyle=l;k.fillRect(0,0,128,128);k.fillStyle=n==1?'#d33':'#1b1410';PIPS[n].forEach(i=>{k.beginPath();k.arc(32+(i%3)*32,32+(i/3|0)*32,n==1?17:11,0,7);k.fill()})});
const dice=new T.Mesh(rbox(1.1,.16,8),[3,4,1,6,2,5].map(n=>new T.MeshStandardMaterial({map:pipTex(n),roughness:.6,metalness:0,envMap:ENV,envMapIntensity:.12})));dice.position.set(0,1.12,0);scene.add(dice);
let dv=1;
const diceTarget=()=>{const q=O[g.cols[g.turn]];return V3((q[0]-4.5)*.55,1.12,(q[1]-4.5)*.55)};
async function flyDice(){const tg=diceTarget();if(dice.position.distanceTo(tg)<1.6)return;const A=dice.position.clone();beep(260,.06);await tween(650,u=>{dice.position.lerpVectors(A,tg,u);dice.position.y=1.12+Math.sin(u*Math.PI)*2.8;dice.rotation.x+=.18*(1-u);dice.rotation.z+=.14*(1-u)});dice.quaternion.copy(restQ(dv,.4));dice.position.y=1.12;beep(220,.08)}
async function rollAnim(v){const S=dice.position.clone(),ax=V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),tq=restQ(v,Math.random()*6.28),ex=S.x+(Math.random()-.5)*.7,ez=S.z+(Math.random()-.5)*.7;diceSnd();
await tween(1100,u=>{const e=1-(1-u)**2.2;dice.quaternion.copy(tq).multiply(new T.Quaternion().setFromAxisAngle(ax,(1-e)*16));dice.position.set(S.x+(ex-S.x)*e,1.12+Math.abs(Math.sin(u*Math.PI*3.5))*(1-u)**1.5*2.6,S.z+(ez-S.z)*e)});dv=v}
const rpG=new T.RingGeometry(.3,.4,64),rpPool=[];
function ripple(x,z,c){const m=rpPool.pop()||(m=>(m.rotation.x=-Math.PI/2,m))(new T.Mesh(rpG,new T.MeshBasicMaterial({transparent:true,depthWrite:false})));m.material.color.set(C[c]);m.material.opacity=.85;m.scale.setScalar(1);m.position.set(x,.5,z);scene.add(m);DIRTY=1;tween(520,u=>{m.scale.setScalar(1+u*2.4);m.material.opacity=.85*(1-u)}).then(()=>{scene.remove(m);rpPool.push(m)})}
const glowT=tex(128,128,k=>{const r=k.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=r;k.fillRect(0,0,128,128)});
const dRing=new T.Mesh(new T.RingGeometry(.75,.95,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));dRing.rotation.x=-Math.PI/2;scene.add(dRing);


let introT=0,sh=0;
function burst(x,z,col,n=28){const P=new Float32Array(n*3),Vv=[];for(let i=0;i<n;i++){P.set([x,.5,z],i*3);const a=Math.random()*6.28,sp=1.5+Math.random()*3;Vv.push([Math.cos(a)*sp,2.5+Math.random()*3.5,Math.sin(a)*sp])}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));const pm=new T.PointsMaterial({map:glowT,color:col,size:.5,transparent:true,depthWrite:false}),pts=new T.Points(geo,pm);pts.frustumCulled=false;scene.add(pts);let last=0;
tween(900,u=>{const dt=(u-last)*.9;last=u;for(let i=0;i<n;i++){Vv[i][1]-=9*dt;P[i*3]+=Vv[i][0]*dt;P[i*3+1]=Math.max(.3,P[i*3+1]+Vv[i][1]*dt);P[i*3+2]+=Vv[i][2]*dt}geo.attributes.position.needsUpdate=true;pm.opacity=1-u}).then(()=>{scene.remove(pts);geo.dispose();pm.dispose()})}
const beamG=new T.CylinderGeometry(.3,.12,3,32,1,true);
const mk=[0,1,2,3].map(()=>{const m=new T.Mesh(new T.RingGeometry(.3,.42,64),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m});

let pawns=[];
const ringM=new T.MeshBasicMaterial({color:0xffc84a,transparent:true,opacity:.95}),beamM=C.map(c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}));
function buildBoard(){pawns.forEach(p=>{scene.remove(p);p.userData.m.dispose()});pawns=[];
g.cols.forEach((c,i)=>{for(let k=0;k<4;k++){const m=new T.MeshStandardMaterial({color:lin(C[c]),roughness:.75,metalness:0,envMapIntensity:0,emissive:lin(C[c]),emissiveIntensity:.3}),gr=new T.Group(),b=new T.Mesh(pawnGeo,m),h=new T.Mesh(headGeo,m),r=new T.Mesh(ringGeo,ringM);
h.position.y=.88;r.rotation.x=-Math.PI/2;r.position.y=.02;r.visible=false;r.raycast=()=>{};const bs=new T.Mesh(baseG,goldM);bs.rotation.x=Math.PI/2;bs.position.y=.09;const cl=new T.Mesh(baseG,goldM);cl.scale.setScalar(.6);cl.rotation.x=Math.PI/2;cl.position.y=.66;const bm=new T.Mesh(beamG,beamM[c]);bm.position.y=1.7;bm.visible=false;bm.raycast=()=>{};gr.add(b,h,r,bs,cl,bm);gr.userData={i,k,m,r,bm,c,t:new T.Vector3(),s:1,can:false,dy:6+k*1.4+i*1.1};const[x,y]=xy(c,-1,k);gr.position.set(x-7.5,.6,y-7.5);gr.userData.t.copy(gr.position);scene.add(gr);pawns.push(gr)}});dice.position.copy(diceTarget());dice.quaternion.copy(restQ(1,.4));dv=1;introT=performance.now();resize()}
function draw(){DIRTY=1;const m={};g.cols.forEach((c,i)=>dp[i].forEach((p,k)=>{const[x,y]=xy(c,p,k);(m[x+','+y]??=[]).push([i,k,x,y])}));
Object.values(m).forEach(a=>a.forEach(([i,k,x,y],n)=>{const d=pawns[i*4+k].userData;d.t.set(x-7.5+(a.length>1?(n-(a.length-1)/2)*.3:0),dp[i][k]<0?.6:.45,y-7.5);d.s=a.length>1?.8:1;d.can=g.turn==i&&hl.includes(k)}));
g.cols.forEach((c,i)=>{const e=$('#s'+c),h=`<i style="--c:${C[c]}">${avOf(i)}</i><div class="inf"><span class="nm">${cardNm(names()[i])}</span><div class="mt"><div class="bar"><u style="width:${Math.round(g.p[i].reduce((a,y)=>a+y+1,0)/228*100)}%"></u></div><small style="color:${C[c]}">${g.p[i].filter(y=>y==56).length}/4</small></div></div>`;if(e._h!==h){e._h=h;e.innerHTML=h+RB_H}e.style.setProperty('--c',C[c]);e.classList.toggle('on',g.turn==i&&!g.over)});if(g.over)GM.style.removeProperty('--turn');else GM.style.setProperty('--turn',C[g.cols[g.turn]]);rbSync(GM,'#roll');
mk.forEach((m,n)=>{const k=hl[n];m.visible=k!=null;if(k!=null){const c=g.cols[g.turn],p=g.p[g.turn][k],[x,y]=xy(c,p<0?0:p+g.dice,k);m.position.set(x-7.5,.5,y-7.5);m.material.color.set(C[c])}})}
const GM=$('#game');let ACT=0,AMB=0,DIRTY=1;(function frame(t){requestAnimationFrame(frame);if(t-(frame.c||0)<5)return;frame.c=t;const D=Math.min(50,t-(frame.p||t))/16.667,K=1-Math.pow(.75,D);if(GM.classList.contains('hide'))return;ACT=TW>0||sh>.001||t-introT<1900?1:0;AMB=hl.length?1:0;
pawns.forEach(gr=>{const d=gr.userData,dx=d.t.x-gr.position.x,dz=d.t.z-gr.position.z,s=Math.sin(t/180);if(d.fly){const w=Math.min(1,(t-d.fly.t0)/800);gr.position.lerpVectors(d.fly.a,d.t,w);gr.position.y+=Math.sin(w*Math.PI)*3.2;gr.rotation.y=w*12;if(w==1){d.fly=null;gr.rotation.y=0;ripple(d.t.x,d.t.z,d.c)}}else{gr.position.x+=dx*K;gr.position.z+=dz*K;gr.position.y=d.t.y+Math.min(.7,Math.hypot(dx,dz)*.9)+(d.can?.12+s*.1:0);gr.rotation.z=-Math.max(-.35,Math.min(.35,dx*.5));gr.rotation.x=Math.max(-.35,Math.min(.35,dz*.5))}d.sc=(d.sc==null?1:d.sc)+(d.s-(d.sc==null?1:d.sc))*(1-Math.pow(.8,D));const mv=Math.min(1,Math.hypot(dx,dz));gr.scale.set(d.sc*(1-.09*mv),d.sc*(1+.2*mv),d.sc*(1-.09*mv));gr.position.y+=d.dy;d.dy*=Math.pow(.86,D);if(d.fly||d.dy>.02||dx*dx+dz*dz>1e-5)ACT=1;if(d.can)AMB=1;d.m.emissiveIntensity=d.can?.4+.25*s:.04;d.r.visible=d.bm.visible=d.can;if(d.can)d.r.scale.setScalar(1+.12*s)});
const k=Math.min(1,(t-introT)/1800),e=1-(1-k)**3;sh*=Math.pow(.9,D);cam.position.set((Math.random()-.5)*sh,22.2+10*(1-e)+(Math.random()-.5)*sh,0);cam.lookAt(0,0,0);
if(g){const w=!busy&&!g.dice&&!g.over&&human(),q=Math.sin(t/220);dRing.position.set(dice.position.x,.55,dice.position.z);dRing.material.color.set(C[g.cols[g.turn]]);dRing.material.opacity+=((w?.75+.25*q:0)-dRing.material.opacity)*.15;if(w)AMB=1;else if(dRing.material.opacity>.01)ACT=1;dRing.scale.setScalar(1+.1*q);mk.forEach(m=>m.scale.setScalar(1+.15*q))}
{const P=dice.position,Q=dice.quaternion,L=frame.L||(frame.L={x:9,y:9,z:9,q:new T.Quaternion()});if(Math.abs(P.x-L.x)+Math.abs(P.y-L.y)+Math.abs(P.z-L.z)>.002||Math.abs(Q.dot(L.q))<.99999){L.x=P.x;L.y=P.y;L.z=P.z;L.q.copy(Q);ACT=1}}if(t-(frame.r||0)>=(ACT?0:AMB?30:DIRTY?0:1e9)){frame.r=t;DIRTY=0;ren.render(scene,cam)}
frame.p=t;})(0);
const rcs=new T.Raycaster();
cv.onclick=e=>{if(busy||!g)return;const r=cv.getBoundingClientRect();rcs.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);if(rcs.intersectObject(dice)[0]){if(human()&&!g.dice)roll();return}const h=rcs.intersectObjects(pawns,true)[0];if(!h)return;let o=h.object;while(!o.userData.m&&o.parent)o=o.parent;const{i,k}=o.userData;if(g.turn==i&&hl.includes(k))move(k)};
const okG=o=>!!o&&Array.isArray(o.cols)&&o.cols.length>=2&&o.cols.length<=4&&o.cols.every((c,i)=>Number.isInteger(c)&&c>=0&&c<4&&o.cols.indexOf(c)==i)&&Array.isArray(o.p)&&o.p.length==o.cols.length&&o.p.every(q=>Array.isArray(q)&&q.length==4&&q.every(y=>Number.isInteger(y)&&y>=-1&&y<=56))&&Number.isInteger(o.turn)&&o.turn>=0&&o.turn<o.cols.length&&Number.isInteger(o.dice)&&o.dice>=0&&o.dice<=6&&Number.isInteger(o.sixes)&&Array.isArray(o.rank)&&o.rank.every(r=>Number.isInteger(r)&&r>=0&&r<o.cols.length)&&o.over===false;
/* ---- flow ---- */
const human=()=>H[g.turn];
function setHint(){const i=g.turn;$('#hint').innerHTML=turnLn(names()[i],C[g.cols[i]])}
async function loop(){const id=gid;draw();if(g.over)return end();sv();setHint();busy=true;await flyDice();if(id!=gid)return;busy=false;if(human()){setRoll(false)}else{setRoll(true);await sleep(750);if(id!=gid)return;await roll()}}
async function roll(){if(ol){if(!busy&&!g.over&&g.turn==ol.you&&!g.dice){busy=true;setRoll(true);olSend({t:'roll'})}return}if(busy||g.over)return;busy=true;const id=gid;setRoll(true);const d=1+Math.random()*6|0,s0=g.sixes;await rollAnim(d);if(id!=gid)return;rollFx(d);doRoll(g,d);
if(!g.dice){toast(d==6&&s0==2&&R.tri?'তিন ছক্কা! চাল বাতিল':'কোনো চাল নেই');await sleep(1000);if(id!=gid)return;busy=false;return loop()}
const L=legal(g);
if(!human()){await sleep(550);if(id!=gid)return;return move(pick(g))}
if(L.length==1||new Set(L.map(k=>g.p[g.turn][k])).size==1){await sleep(350);if(id!=gid)return;return move(L[0])}
hl=L;busy=false;draw();$('#hint').textContent='যে গুটি চালাবেন সেটিতে ট্যাপ করুন'}
async function move(k){if(ol){if(!busy&&g.turn==ol.you&&g.dice&&hl.includes(k)){busy=true;hl=[];draw();olSend({t:'move',p:k})}return}snap=human()?{g:JSON.stringify(g),dp:JSON.stringify(dp),c:PF.caps,h:PF.home}:null;busy=true;const id=gid;const i=g.turn,f=g.p[i][k];hl=[];doMove(g,k);const m=g.mv;
if(f<0){dp[i][k]=0;draw();popSnd();ripple(...xy(g.cols[i],0,k).map(v=>v-7.5),g.cols[i]);await sleep(300)}else for(let s=f+1;s<=m.t;s++){if(id!=gid)return;dp[i][k]=s;draw();stepSnd(s);ripple(...xy(g.cols[i],s,k).map(v=>v-7.5),g.cols[i]);await sleep(140)}
g.p.forEach((r,j)=>r.forEach((y,n)=>{if(y<0&&dp[j][n]>=0){const w=pawns[j*4+n];w.userData.fly={a:w.position.clone(),t0:performance.now()};burst(w.position.x,w.position.z,C[g.cols[j]]);sh=.5}}));dp=g.p.map(a=>[...a]);draw();
if(m.cap){capFx(g.cols[i],H[i]);toast('কেটে দিলেন!');await sleep(700)}else if(m.t==56){homeFx(H[i]);if(g.p[i].every(y=>y==56))mp3(['n4','n5','n6'][Math.min(Math.max(0,g.rank.indexOf(i)),2)]);burst(0,0,'#f7d77a',60);toast('ঘরে পৌঁছেছে!');await sleep(700)}else if(zoneAt(g,i,m.t))chimeSnd();else if(m.t>0&&m.t<56&&g.p[i].some((y,n)=>n!=m.k&&y==m.t))mp3('n7');
if(id!=gid)return;busy=false;loop()}
const confetti=()=>{for(let n=0;n<44;n++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:${C[n%4]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.8}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),5500)}};
function end(){clrSv();const _w=ol?g.rank[0]==ol.you:H.filter(Boolean).length==1&&H[g.rank[0]];if(_w){stat('wins');if(ol)stat('ow')}vib([100,60,100,60,200]);for(let n=0;n<6;n++)setTimeout(()=>burst((Math.random()-.5)*10,(Math.random()-.5)*10,C[n%4],40),n*250);const box=g.rank.map((i,n)=>`<div class="rk" style="--c:${C[g.cols[i]]}"><span>${['১ম','২য়','৩য়','৪র্থ'][n]}</span><b>${names()[i]}</b></div>`).join('');
$('#over').innerHTML=`<div class="box"><h2>${IC.t} খেলা শেষ!</h2><p class="sub win">${winLn(names()[g.rank[0]])}</p>${box}<button class="pri" id="again">আবার খেলুন</button><button id="toMenu">মেনুতে ফিরুন</button></div>`;$('#over').classList.remove('hide');
$('#again').onclick=()=>start();$('#toMenu').onclick=()=>show('menu');
confetti()}
function show(id){if(id=='menu')setTimeout(rsUpd,0);$('#snake').classList.toggle('hide',id!='snake');$('#menu').classList.toggle('hide',id!='menu');$('#game').classList.toggle('hide',id!='game');$('#over').classList.add('hide');LR={};wlOn()}
function start(){snap=null;gid++;sid++;CAPC={};played();gmode='ludo';const cl=[0,1,2,3].filter(c=>ST[c]);H=cl.map(c=>ST[c]==1);g=newGame(cl);dp=g.p.map(a=>[...a]);hl=[];busy=false;show('game');for(let c=0;c<4;c++)$('#s'+c).classList.toggle('off',!g.cols.includes(c));buildBoard();loop()}
const ST=(()=>{try{const a=JSON.parse(localStorage.getItem('ludo_seats'));if(Array.isArray(a)&&a.length==4&&a.every(v=>v===0||v===1||v===2)&&a.filter(Boolean).length>=2&&a.includes(1))return a}catch{}return[1,2,2,2]})();let H=[];
function seats(){try{localStorage.setItem('ludo_seats',JSON.stringify(ST))}catch{}$('#seats').innerHTML=[0,1,2,3].map(c=>`<button class="seat ${ST[c]?'':'off'}" data-c="${c}" style="--c:${C[c]}"><i></i><div><b>${CN[c]}</b><span>${['বন্ধ',IC.u+' মানুষ',IC.b+' কম্পিউটার'][ST[c]]}</span></div></button>`).join('')}
$('#seats').onclick=e=>{const b=e.target.closest('.seat');if(!b)return;const c=+b.dataset.c;for(let n=1;n<=3;n++){const v=(ST[c]+n)%3,t=[...ST];t[c]=v;if(t.filter(Boolean).length>=2&&t.includes(1)){ST[c]=v;break}}seats()};seats();
/* ---- snake and ladder ---- */
const LAD={1:38,4:14,9:31,21:42,28:84,36:44,51:67,71:91,80:100},SNK={16:6,47:26,49:11,56:53,62:19,64:60,87:24,93:73,95:75,98:78};

let gmode='ludo',sg=null,sid=0,sdp=[],SHum=[],SCV=$('#sbd'),sctx=SCV.getContext('2d',{desynchronized:true}),CS=40,SW=400,SHT=436,SF=14,STY=440,bake=null;
const bnum=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const cellXY=n=>{const i=n-1,r=Math.floor(i/10);let c=i%10;if(r%2)c=9-c;return[SF+(c+.5)*CS,SF+(9-r+.5)*CS]};
const trayXY=i=>[SF+(.75+i)*CS,STY];
const posXY=(i)=>sg.pos[i]?cellXY(sg.pos[i]):trayXY(i);
const sNames=()=>sg.cols.map((c,i)=>SHum[i]?(SHum.filter(Boolean).length>1?CN[c]:'আপনি'):'কম্পিউটার '+CN[c]);
function sResize(){const w=Math.min($('#swrap').clientWidth||360,520),dpr=Math.min(3,Math.max(2,(devicePixelRatio||1)*1.25));SF=w*.035;CS=(w-2*SF)/10;SW=w;STY=SF+10*CS+SF*.6+CS*.425;SHT=STY+CS*.425+SF;SCV.width=Math.round(SW*dpr);SCV.height=Math.round(SHT*dpr);SCV.style.height=SHT+'px';sctx.setTransform(dpr,0,0,dpr,0,0);bakeBoard();sdResize();if(sg)sdp=sg.cols.map((_,i)=>{const[x,y]=posXY(i);return{x,y}})}
addEventListener('resize',()=>{if(!$('#snake').classList.contains('hide'))sResize()});
function sCards(){const h=sg.cols.map((c,i)=>`<div class="pc${sg.turn==i&&!sg.over?' on':''}" style="--c:${C[c]}"><i></i><div class="inf"><span class="nm">${cardNm(sNames()[i])}</span><div class="mt"><div class="bar"><u style="width:${sg.pos[i]}%"></u></div><small style="color:${C[c]}">${bnum(sg.pos[i])}</small></div></div>${RB_H}</div>`).join(''),e=$('#scards');if(e._h!==h){e._h=h;e.innerHTML=h}if(sg.over)SNE.style.removeProperty('--turn');else SNE.style.setProperty('--turn',C[sg.cols[sg.turn]]);rbSync(SNE,'#sroll')}
/* ---- 3D dice (snake) ---- */
const SDC=$('#sdc');let sren,sscn,scam,sli,sdice,sdsh,sdr,sdirty=1;
function sdInit(){if(sdice)return;sren=new T.WebGLRenderer({canvas:SDC,antialias:true,alpha:true,powerPreference:'high-performance'});sscn=new T.Scene();scam=new T.PerspectiveCamera(30,1,10,6000);sli=new T.DirectionalLight(0xffffff,.8);sren.outputEncoding=T.sRGBEncoding;const pg2=new T.PMREMGenerator(sren),ENV2=pg2.fromScene(envS,.04).texture;pg2.dispose();sscn.add(new T.HemisphereLight(0xffffff,0x2a1a10,.55),sli,sli.target);
sdice=new T.Mesh(rbox(1,.145,12),[3,4,1,6,2,5].map(n=>new T.MeshStandardMaterial({map:pipTex(n),roughness:.6,metalness:0,envMap:ENV2,envMapIntensity:.12})));sdsh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glowT,color:0x000000,transparent:true,opacity:.5,depthWrite:false}));sdr=new T.Mesh(new T.RingGeometry(.62,.8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));sdsh.rotation.x=sdr.rotation.x=-Math.PI/2;sdsh.position.y=1;sscn.add(sdice,sdsh,sdr)}
const sdRestXY=()=>[SF+6.8*CS,STY],sdRestS=()=>CS*.74,sdMidXY=()=>[SW/2,SF+4.6*CS],sdMidS=()=>CS*1.5;
function sdSet(x,h,z,s){sdice.position.set(x,h+s/2,z);sdice.scale.setScalar(s);sdsh.position.set(x+h*.12+s*.06,1,z+h*.18+s*.08);sdsh.scale.setScalar(s*(1.5+h/(CS*5)));sdsh.material.opacity=.55/(1+h/(CS*2.2))}
function sdPlace(){const[x,z]=sdRestXY();sdSet(x,0,z,sdRestS())}
function sdReset(){sdice.quaternion.copy(restQ(1,.4));sdPlace()}
function sdResize(){sren.setPixelRatio(RPS());sdirty=1;sren.setSize(SW,SHT,false);SDC.style.height=SHT+'px';scam.aspect=SW/SHT;const H=SHT/(2*Math.tan(Math.PI/12));scam.position.set(SW/2,H,SHT/2);scam.up.set(0,0,-1);scam.lookAt(SW/2,0,SHT/2);scam.updateProjectionMatrix();sli.position.set(SW*.35,H*.9,SHT*.1);sli.target.position.set(SW/2,0,SHT/2);if(!sg||!sg.busy)sdPlace()}
async function sdFly(a,b,ms,arc,spin){await tween(ms,u=>{const e=u<.5?2*u*u:1-(2-2*u)**2/2;sdSet(a[0]+(b[0]-a[0])*e,Math.sin(u*Math.PI)*arc,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e);if(spin){sdice.rotation.x+=.2*(1-u);sdice.rotation.z+=.15*(1-u)}})}
async function sdTumble(v){const[mx,mz]=sdMidXY(),s=sdMidS(),ax=V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),tq=restQ(v,Math.random()*6.28),ex=mx+(Math.random()-.5)*CS*.8,ez=mz+(Math.random()-.5)*CS*.8;
 await tween(1000,u=>{const e=1-(1-u)**2.2;sdice.quaternion.copy(tq).multiply(new T.Quaternion().setFromAxisAngle(ax,(1-e)*16));sdSet(mx+(ex-mx)*e,Math.abs(Math.sin(u*Math.PI*3.5))*(1-u)**1.5*CS*2.6,mz+(ez-mz)*e,s)});return[ex,ez]}
async function sdRoll(v){const id=sid,[rx,rz]=sdRestXY(),rs=sdRestS(),[mx,mz]=sdMidXY(),ms=sdMidS();beep(260,.06);
 await sdFly([rx,rz,rs],[mx,mz,ms],380,CS*2.2,true);if(id!=sid)return;
 [250,520,760].forEach(d=>setTimeout(()=>beep(150-d/10,.05),d));
 const e=await sdTumble(v);if(id!=sid)return;beep(520,.12);await sleep(380);if(id!=sid)return;
 await sdFly([e[0],e[1],ms],[rx,rz,rs],380,CS*1.6,false)}
function sdFrame(t){if(!sdice)return;const q=Math.sin(t/220),w=sg&&!sg.over&&!sg.busy&&SHum[sg.turn];
if(w||sdr.material.opacity>.01){const[x,z]=sdRestXY();sdr.position.set(x,2,z);sdr.scale.setScalar(sdRestS()*(1+.1*q));if(sg)sdr.material.color.set(C[sg.cols[sg.turn]]);sdr.material.opacity+=((w?.75+.25*q:0)-sdr.material.opacity)*.15;sdirty=1}
const P=sdice.position,Q=sdice.quaternion,L=sdFrame.L||(sdFrame.L={x:9,y:9,z:9,q:new T.Quaternion()});if(Math.abs(P.x-L.x)+Math.abs(P.y-L.y)+Math.abs(P.z-L.z)>.002||Math.abs(Q.dot(L.q))<.99999){L.x=P.x;L.y=P.y;L.z=P.z;L.q.copy(Q);sdirty=1}
if(sdirty){sdirty=0;sren.render(sscn,scam)}}
const mix=(h1,h2,p)=>{const a=parseInt(h1.slice(1),16),b=parseInt(h2.slice(1),16);return'#'+[16,8,0].map(k=>Math.round(((a>>k)&255)*(1-p)+((b>>k)&255)*p).toString(16).padStart(2,'0')).join('')};
const shade=(h,a)=>mix(h,a<0?'#000000':'#ffffff',Math.abs(a));
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const dot=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const starPath=(x,cx,cy,ro,ri)=>{x.beginPath();for(let i=0;i<10;i++){const r=i%2?ri:ro,t=Math.PI*i/5;i?x.lineTo(cx+r*Math.sin(t),cy-r*Math.cos(t)):x.moveTo(cx+r*Math.sin(t),cy-r*Math.cos(t))}x.closePath()};
function drawLadder(x,a,b){const[ax,ay]=cellXY(+a),[bx,by]=cellXY(+b),dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,w=CS*.15,px=-uy*w,py=ux*w,
 ln=(ox,oy,x1,y1,x2,y2,col,lw)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1+ox,y1+oy);x.lineTo(x2+ox,y2+oy);x.stroke()},rungs=[];
 for(let q=CS*.28;q<L-CS*.12;q+=CS*.3)rungs.push([ax+ux*q,ay+uy*q]);
 x.lineCap='round';
 [1,-1].forEach(k=>ln(CS*.05,CS*.07,ax+px*k,ay+py*k,bx+px*k,by+py*k,'rgba(0,0,0,.35)',CS*.1));
 rungs.forEach(([mx,my])=>ln(CS*.05,CS*.07,mx+px,my+py,mx-px,my-py,'rgba(0,0,0,.3)',CS*.07));
 [1,-1].forEach(k=>ln(0,0,ax+px*k,ay+py*k,bx+px*k,by+py*k,'#4a2608',CS*.115));
 rungs.forEach(([mx,my])=>ln(0,0,mx+px,my+py,mx-px,my-py,'#4a2608',CS*.085));
 rungs.forEach(([mx,my])=>ln(0,0,mx+px,my+py,mx-px,my-py,'#e6b25a',CS*.05));
 [1,-1].forEach(k=>ln(0,0,ax+px*k,ay+py*k,bx+px*k,by+py*k,'#c98a3c',CS*.078));
 [1,-1].forEach(k=>ln(-CS*.012,-CS*.012,ax+px*k,ay+py*k,bx+px*k,by+py*k,'#f3cf8d',CS*.022));
 [[ax,ay],[bx,by]].forEach(([ex,ey])=>[1,-1].forEach(k=>{dot(x,ex+px*k,ey+py*k,CS*.05,'#4a2608');dot(x,ex+px*k,ey+py*k,CS*.03,'#f3cf8d')}))}
function drawSnake(x,a,b,k,tm=0){const[hx,hy]=cellXY(+a),[tx,ty]=cellXY(+b),dx=tx-hx,dy=ty-hy,L=Math.hypot(dx,dy),px=-dy/L,py=dx/L,am=CS*.9*(k%2?1:-1),
 c1=[hx+dx*.33+px*am,hy+dy*.33+py*am],c2=[hx+dx*.66-px*am,hy+dy*.66-py*am],col=['#b8863b','#3fae3a','#d8322a','#8a8a2e','#2a9d8f','#3a6fb5','#c9a35a','#8a5aa8','#e8741f','#1fbf6a'][k%10],
 B=t=>{const u=1-t;return[u*u*u*hx+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*tx,u*u*u*hy+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*ty]},
 wv=CS*.22*(k%2?-1:1),nw=3+(k%3),N=Math.max(40,Math.ceil(L*1.7/(CS*.1))),P=[];
 for(let i=0;i<=N;i++){const t=i/N,[X,Y]=B(t),[X2,Y2]=B(Math.min(1,t+.004)),[X1,Y1]=B(Math.max(0,t-.004));let ux=X2-X1,uy=Y2-Y1;const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;const nx=-uy,ny=ux,off=Math.sin(t*Math.PI*nw-tm*(1.7+k%3*.45))*wv*Math.sin(Math.PI*t),w=CS*(.035+.145*Math.pow(1-t,.65))*(t<.07?.72+.28*t/.07:1);
  P.push({X:X+nx*off,Y:Y+ny*off,r:w,ux,uy,nx,ny,i})}
 const pass=(f,dx,dy,ex,ey,rm,ra,w)=>{x.fillStyle=f;x.beginPath();for(let i=0;i<P.length;i++){const p=P[i];if(w!=null&&(p.i%12<6)!=w)continue;const cx=p.X+dx+p.r*ex,cy=p.Y+dy+p.r*ey,r=p.r*rm+ra;x.moveTo(cx+r,cy);x.arc(cx,cy,r,0,7)}x.fill()};
 pass('rgba(0,0,0,.45)',CS*.05,CS*.08,0,0,1.12,0);pass(shade(col,-.72),0,0,0,0,1,CS*.022);pass(shade(col,-.32),0,0,0,0,1,0);pass(col,0,0,-.06,-.08,.86,0,true);pass(shade(col,-.1),0,0,-.06,-.08,.86,0,false);pass(shade(col,.28),0,0,-.2,-.26,.5,0);P.forEach(p=>{const m=k%5,u=p.i;if(u<7)return;if(m==0){if(u%9<3){x.strokeStyle=shade(col,-.6);x.lineWidth=p.r*.5;x.beginPath();x.moveTo(p.X+p.nx*p.r*.9,p.Y+p.ny*p.r*.9);x.lineTo(p.X-p.nx*p.r*.9,p.Y-p.ny*p.r*.9);x.stroke()}}else if(m==1){if(u%8==3){x.fillStyle=shade(col,-.55);x.beginPath();x.ellipse(p.X,p.Y,p.r*.6,p.r*.42,Math.atan2(p.uy,p.ux),0,7);x.fill();x.strokeStyle=shade(col,.55);x.lineWidth=p.r*.1;x.stroke()}}else if(m==2){dot(x,p.X,p.Y,p.r*.3,shade(col,.55));dot(x,p.X+p.nx*p.r*.62,p.Y+p.ny*p.r*.62,p.r*.12,shade(col,-.5));dot(x,p.X-p.nx*p.r*.62,p.Y-p.ny*p.r*.62,p.r*.12,shade(col,-.5))}else if(m==3){if(u%12<6){const s=((u/6|0)%2?1:-1)*.42;dot(x,p.X+p.nx*p.r*s,p.Y+p.ny*p.r*s,p.r*.45,shade(col,-.45))}}else{if(u%6<2){dot(x,p.X,p.Y,p.r*.78,shade(col,.5));dot(x,p.X,p.Y,p.r*.42,shade(col,-.5))}}});
 x.lineCap='round';
 P.forEach(p=>{if(p.i>10&&p.i<N-6&&p.i%7==3){x.save();x.translate(p.X,p.Y);x.rotate(Math.atan2(p.uy,p.ux));const s=p.r;x.beginPath();x.moveTo(-s*.7,0);x.lineTo(0,-s*.52);x.lineTo(s*.7,0);x.lineTo(0,s*.52);x.closePath();x.fillStyle=shade(col,-.5);x.fill();x.scale(.55,.55);x.beginPath();x.moveTo(-s*.7,0);x.lineTo(0,-s*.52);x.lineTo(s*.7,0);x.lineTo(0,s*.52);x.closePath();x.fillStyle=shade(col,.4);x.fill();x.restore()}
  if(p.i>8&&p.i%7==0){[1,-1].forEach(e=>dot(x,p.X+p.nx*p.r*.64*e,p.Y+p.ny*p.r*.64*e,p.r*.14,shade(col,-.55)))}});
 const q=P[7],fl=Math.hypot(P[0].X-q.X,P[0].Y-q.Y)||1,fx=(P[0].X-q.X)/fl,fy=(P[0].Y-q.Y)/fl,ang=Math.atan2(fy,fx),hc=[P[0].X+fx*CS*.06,P[0].Y+fy*CS*.06],hl=CS*.27,hw=CS*.2;
 dot(x,hc[0]+CS*.05,hc[1]+CS*.08,hw*1.05,'rgba(0,0,0,.3)');
 x.save();x.translate(hc[0],hc[1]);x.rotate(ang+Math.sin(tm*2+k)*.1);
 x.save();x.scale(Math.sin(tm*7+k*2)>.2?1:.3,1);x.strokeStyle='#e0143c';x.lineWidth=CS*.028;x.beginPath();x.moveTo(hl*.9,0);x.quadraticCurveTo(hl*1.25,hw*.18,hl*1.55,0);x.stroke();x.lineWidth=CS*.02;x.beginPath();x.moveTo(hl*1.55,0);x.lineTo(hl*1.88,-hw*.34);x.moveTo(hl*1.55,0);x.lineTo(hl*1.88,hw*.34);x.stroke();
 x.restore();const hp=()=>{x.beginPath();x.moveTo(hl,0);x.bezierCurveTo(hl*.95,-hw*.55,hl*.2,-hw,-hl*.35,-hw);x.bezierCurveTo(-hl*.8,-hw,-hl*1.0,-hw*.55,-hl*1.05,-hw*.4);x.lineTo(-hl*1.05,hw*.4);x.bezierCurveTo(-hl*1.0,hw*.55,-hl*.8,hw,-hl*.35,hw);x.bezierCurveTo(hl*.2,hw,hl*.95,hw*.55,hl,0);x.closePath()};
 hp();const hg=x.createRadialGradient(-hl*.1,-hw*.35,hw*.1,0,0,hl*1.4);hg.addColorStop(0,shade(col,.4));hg.addColorStop(.5,col);hg.addColorStop(1,shade(col,-.4));x.fillStyle=hg;x.fill();x.strokeStyle=shade(col,-.72);x.lineWidth=CS*.022;x.lineJoin='round';x.stroke();
 x.strokeStyle=shade(col,-.5);x.lineWidth=CS*.028;x.beginPath();x.moveTo(-hl*.65,-hw*.55);x.lineTo(-hl*.05,0);x.lineTo(-hl*.65,hw*.55);x.stroke();
 x.lineWidth=CS*.01;x.strokeStyle='rgba(0,0,0,.5)';[1,-1].forEach(e=>{x.beginPath();x.moveTo(hl*.92,e*hw*.08);x.quadraticCurveTo(hl*.3,e*hw*.7,-hl*.3,e*hw*.88);x.stroke()});
 [1,-1].forEach(e=>{const ex=hl*.3,ey=e*hw*.6;dot(x,ex,ey,CS*.064,shade(col,-.75));dot(x,ex,ey,CS*.052,'#ffcf2e');dot(x,ex+CS*.01,ey,CS*.03,'#e08a00');x.fillStyle='#000';x.beginPath();x.ellipse(ex,ey,CS*.011,CS*.04,0,0,7);x.fill();dot(x,ex-CS*.012,ey-CS*.016,CS*.011,'#fff');x.strokeStyle=shade(col,-.6);x.lineWidth=CS*.014;x.beginPath();x.arc(ex,ey,CS*.07,-2.4,-.7);if(e<0){x.stroke();x.beginPath();x.arc(ex,ey,CS*.07,.7,2.4)}x.stroke();dot(x,hl*.82,e*hw*.17,CS*.012,'#1a0a0a')});
 x.restore()}
function bakeBoard(){const dpr=Math.max(1,Math.min((devicePixelRatio||1)*1.5,3));bake=$('#sbk');bake.width=Math.round(SW*dpr);bake.height=Math.round(SHT*dpr);bake.style.height=SHT+'px';const x=bake.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 let g=x.createLinearGradient(0,0,SW,SHT);g.addColorStop(0,'#ffe08a');g.addColorStop(.5,'#ffc03a');g.addColorStop(1,'#b8800f');
 rr(x,0,0,SW,SHT,CS*.36);x.fillStyle=g;x.fill();
 rr(x,SF*.38,SF*.38,SW-SF*.76,SHT-SF*.76,CS*.3);x.fillStyle='#25347f';x.fill();
 {const pg=x.createRadialGradient(SW/2,SHT/2,CS,SW/2,SHT/2,SW*.75);pg.addColorStop(0,'#1f2760');pg.addColorStop(1,'#090c26');rr(x,SF*.68,SF*.68,SW-SF*1.36,SHT-SF*1.36,CS*.22);x.fillStyle=pg;x.fill();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=3;x.stroke();const bv=x.createLinearGradient(0,0,0,SHT);bv.addColorStop(0,'rgba(0,0,0,0)');bv.addColorStop(.5,'rgba(0,0,0,0)');bv.addColorStop(1,'rgba(0,0,0,.4)');rr(x,3,3,SW-6,SHT-6,CS*.34);x.strokeStyle=bv;x.lineWidth=3;x.stroke();rr(x,SF*.38,SF*.38,SW-SF*.76,SHT-SF*.76,CS*.3);x.strokeStyle='rgba(255,217,120,.7)';x.lineWidth=2;x.stroke();[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b],i)=>{const jx=a>0?SF*.19:SW-SF*.19,jy=b>0?SF*.19:SHT-SF*.19,r=Math.min(CS*.17,SF*.17);dot(x,jx+1,jy+2,r*1.2,'rgba(0,0,0,.45)');dot(x,jx,jy,r*1.15,'#6b4408');const jg=x.createRadialGradient(jx-r*.3,jy-r*.35,r*.1,jx,jy,r);jg.addColorStop(0,shade(C[i],.45));jg.addColorStop(.35,C[i]);jg.addColorStop(1,shade(C[i],-.55));x.fillStyle=jg;x.beginPath();x.arc(jx,jy,r,0,7);x.fill()})}
 for(let n=1;n<=100;n++){const[cx,cy]=cellXY(n),r=Math.floor((n-1)/10),c=(n-1)%10,dc=r%2?9-c:c,qd=(r>=5?2:0)+(dc>=5?1:0),tx=cx-CS/2,ty=cy-CS/2,ins=CS*.04,sz=CS-2*ins,
  base=n==100?'#f2b632':n==1?'#1fb957':mix((r+dc)%2?'#ffffff':'#e2e5f1',C[qd],.38);
  rr(x,tx+ins,ty+ins+CS*.04,sz,sz,CS*.14);x.fillStyle='rgba(0,0,0,.45)';x.fill();
  rr(x,tx+ins,ty+ins,sz,sz,CS*.14);x.fillStyle=base;x.fill();
  x.font=`700 ${CS*.27}px "Hind Siliguri",sans-serif`;x.textAlign='left';x.textBaseline='top';x.fillStyle=n==100||n==1?'#1b1410':'#2b3158';x.fillText(bnum(n),tx+CS*.1,ty+CS*.08);
  if(n==100){starPath(x,cx,cy+CS*.1,CS*.25,CS*.11);x.fillStyle='#fff6d0';x.fill();x.strokeStyle='#b57812';x.lineWidth=CS*.03;x.stroke()}
  if(n==1){x.font=`700 ${CS*.22}px "Hind Siliguri",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#0b4a22';x.fillText('শুরু',cx,cy+CS*.22)}}
 Object.entries(LAD).forEach(([a,b])=>drawLadder(x,a,b));
 
 const ty0=STY-CS*.425;rr(x,SF,ty0,10*CS,CS*.85,CS*.2);x.fillStyle='#0e1538';x.fill();x.strokeStyle='#34448c';x.lineWidth=2;x.stroke();
 x.font=`700 ${CS*.26}px "Hind Siliguri",sans-serif`;x.textAlign='right';x.textBaseline='middle';x.fillStyle='#7b87c9';x.fillText('শুরুর ঘর',SF+10*CS-CS*.25,STY)}
function drawPawn(x,px,py,R,c,on,t){const col=C[c];
 x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(px+R*.18,py+R*.2,R*1.1,R*.45,0,0,7);x.fill();
 if(on){const s=Math.sin(t/200),gl=x.createRadialGradient(px,py,R*.3,px,py,R*2.4);gl.addColorStop(0,col+'88');gl.addColorStop(1,col+'00');x.fillStyle=gl;x.beginPath();x.arc(px,py-R*.6,R*2.4,0,7);x.fill();
  x.strokeStyle=col;x.lineWidth=R*.22;x.beginPath();x.ellipse(px,py,R*(1.35+.15*s),R*(.62+.07*s),0,0,7);x.stroke();x.strokeStyle='#fff';x.lineWidth=R*.07;x.stroke()}
 const bg=x.createLinearGradient(px-R,0,px+R,0);bg.addColorStop(0,shade(col,.3));bg.addColorStop(.45,col);bg.addColorStop(1,shade(col,-.4));
 x.fillStyle='#8a5a0a';x.beginPath();x.ellipse(px,py+R*.06,R*1.05,R*.44,0,0,7);x.fill();
 x.fillStyle='#e0a82a';x.beginPath();x.ellipse(px,py,R*1.05,R*.42,0,0,7);x.fill();
 x.fillStyle=bg;x.beginPath();x.moveTo(px-R*.88,py-R*.05);x.quadraticCurveTo(px-R*.7,py-R*.55,px-R*.36,py-R*1.05);x.lineTo(px+R*.36,py-R*1.05);x.quadraticCurveTo(px+R*.7,py-R*.55,px+R*.88,py-R*.05);x.quadraticCurveTo(px,py+R*.38,px-R*.88,py-R*.05);x.fill();
 x.fillStyle='#f2b632';x.beginPath();x.ellipse(px,py-R*1.05,R*.5,R*.17,0,0,7);x.fill();
 const hg=x.createRadialGradient(px-R*.22,py-R*1.72,R*.05,px,py-R*1.55,R*.7);hg.addColorStop(0,shade(col,.55));hg.addColorStop(.5,col);hg.addColorStop(1,shade(col,-.4));
 x.fillStyle=hg;x.beginPath();x.arc(px,py-R*1.5,R*.62,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=R*.07;x.stroke();
 dot(x,px-R*.2,py-R*1.72,R*.15,'rgba(255,255,255,.65)')}
let SL=null;function sDraw(t){const x=sctx;x.clearRect(0,0,SW,SHT);{const dr=Math.max(1,Math.min((devicePixelRatio||1)*1.1,2.2));if(!SL||SL.width!=Math.round(SW*dr)||SL.height!=Math.round(SHT*dr)){SL=document.createElement('canvas');SL.width=Math.round(SW*dr);SL.height=Math.round(SHT*dr);SL.t=-1e9}if(t-SL.t>66){SL.t=t;const c=SL.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,SL.width,SL.height);c.setTransform(dr,0,0,dr,0,0);Object.entries(SNK).forEach(([a,b],k)=>drawSnake(c,a,b,k,t/1000))}x.drawImage(SL,0,0,SW,SHT)}
 const cl=sg?sg.cols:[];
 for(let i=0;i<4;i++){const[tx,ty]=trayXY(i);dot(x,tx,ty,CS*.33,'#070a20');if(cl[i]!=null){x.strokeStyle=C[cl[i]];x.globalAlpha=.85;x.lineWidth=CS*.06;x.beginPath();x.arc(tx,ty,CS*.33,0,7);x.stroke();x.globalAlpha=1}}
 const[wx,wy]=cellXY(100),gp=.22+.14*Math.sin(t/300),gg=x.createRadialGradient(wx,wy,0,wx,wy,CS*.9);gg.addColorStop(0,`rgba(255,226,120,${gp})`);gg.addColorStop(1,'rgba(255,226,120,0)');x.fillStyle=gg;x.fillRect(wx-CS,wy-CS,CS*2,CS*2);{const T0=t/1000;[[LAD,'80,255,150',.8],[SNK,'255,70,90',.65]].forEach(([M,rgb,sp],m)=>Object.keys(M).forEach((a,k)=>{const[ax,ay]=cellXY(+a),p=(T0*sp+k*.31)%1;x.strokeStyle=`rgba(${rgb},${.6*(1-p)})`;x.lineWidth=CS*.05;x.beginPath();x.arc(ax,ay,CS*(.18+.38*p),0,7);x.stroke()}));}
 if(!sg)return;
 sg.cols.map((c,i)=>({c,i,p:sdp[i]})).filter(o=>o.p).map(o=>{const near=sg.cols.map((_,j)=>j).filter(j=>sdp[j]&&Math.hypot(sdp[j].x-o.p.x,sdp[j].y-o.p.y)<2),k=near.indexOf(o.i),off=near.length>1?[[-.22,-.12],[.22,-.12],[-.22,.2],[.22,.2]][k]:[0,0];
  return{c:o.c,i:o.i,px:o.p.x+off[0]*CS,py:o.p.y+off[1]*CS+CS*.22,R:CS*(near.length>1?.15:.2)}}).sort((a,b)=>a.py-b.py).forEach(o=>drawPawn(x,o.px,o.py,o.R,o.c,sg.turn==o.i&&!sg.over,t))}
const SNE=$('#snake');(function sLoop(t){requestAnimationFrame(sLoop);if(t-(sLoop.c||0)<(TW>0?8:30))return;sLoop.c=t;if(SNE.classList.contains('hide'))return;sDraw(t);sdFrame(t)})(0);
async function sMoveTo(i,n,ms=170){const a={...sdp[i]},[bx,by]=n?cellXY(n):trayXY(i);await tween(ms,u=>{sdp[i].x=a.x+(bx-a.x)*u;sdp[i].y=a.y+(by-a.y)*u-Math.sin(u*Math.PI)*CS*.18})}
async function sTurn(){const id=sid;sCards();if(sg.over)return;const i=sg.turn;$('#shint').innerHTML=turnLn(sNames()[i],C[sg.cols[i]]);if(SHum[i]){setSRoll(false)}else{setSRoll(true);await sleep(800);if(id!=sid)return;sRoll()}}
async function sRoll(){if(sg.busy||sg.over)return;sg.busy=true;const id=sid,i=sg.turn;setSRoll(true);const d=1+Math.random()*6|0;await sdRoll(d);if(id!=sid)return;if(d==1)mp3('n1');lastRoll(d,'#scards .pc.on');
 const p=sg.pos[i],extra=d==6&&p+d<=100;let t=p+d;
 if(t>100){toast('ঠিক '+bnum(100-p)+' লাগবে');await sleep(900);if(id!=sid)return}
 else{for(let q=p+1;q<=t;q++){await sMoveTo(i,q);if(id!=sid)return;stepSnd(q)}sg.pos[i]=t;sCards();
  const to=LAD[t]||SNK[t];if(to){const up=!!LAD[t];toast(up?'মই! উপরে উঠলেন':'সাপ! নিচে নামলেন');if(up)beep(880,.3);else mp3('n9');await sleep(350);if(id!=sid)return;await sMoveTo(i,to,750);if(id!=sid)return;sg.pos[i]=to;t=to;sCards()}
  if(t==100){sg.over=true;sg.winner=i;return sEnd()}}
 if(extra){toast('ছক্কা! আরেকবার');await sleep(700);if(id!=sid)return}else sg.turn=(sg.turn+1)%sg.cols.length;
 sg.busy=false;sTurn()}
function sEnd(){mp3('n4');sCards();const w=sg.winner,order=[w,...sg.cols.map((_,i)=>i).filter(i=>i!=w).sort((a,b)=>sg.pos[b]-sg.pos[a])],box=order.map((i,n)=>`<div class="rk" style="--c:${C[sg.cols[i]]}"><span>${['১ম','২য়','৩য়','৪র্থ'][n]}</span><b>${sNames()[i]}</b></div>`).join('');
 $('#over').innerHTML=`<div class="box"><h2>${IC.t} খেলা শেষ!</h2><p class="sub win">${winLn(sNames()[w])}</p>${box}<button class="pri" id="again">আবার খেলুন</button><button id="toMenu">মেনুতে ফিরুন</button></div>`;$('#over').classList.remove('hide');$('#again').onclick=()=>startSnake();$('#toMenu').onclick=()=>show('menu');confetti()}
function startSnake(){sid++;gmode='snake';const cl=[0,1,2,3].filter(c=>ST[c]);SHum=cl.map(c=>ST[c]==1);sg={cols:cl,pos:cl.map(()=>0),turn:0,over:false,busy:false};show('snake');sdInit();sResize();sdp=cl.map((_,i)=>{const[x,y]=trayXY(i);return{x,y}});sdReset();sTurn()}
$('#gsel').onclick=e=>{const b=e.target.closest('.gm');if(!b)return;gmode=b.dataset.g;$('#gear').classList.toggle('hide',gmode=='snake');document.querySelectorAll('.gm').forEach(x=>x.classList.toggle('on',x==b))};
$('#swrap').onclick=e=>{if(!sg||sg.over||sg.busy||!SHum[sg.turn])return;const r=SCV.getBoundingClientRect(),k=SW/r.width,[x,z]=sdRestXY();if(Math.hypot((e.clientX-r.left)*k-x,(e.clientY-r.top)*k-z)<CS*.8)sRoll()};
$('#sroll').onclick=()=>{if(sg&&SHum[sg.turn]&&!sg.busy&&!sg.over)sRoll()};
$('#shome').innerHTML=IC.home;$('#ssnd').innerHTML=IC.on;
$('#ssnd').onclick=()=>{snd^=1;$('#ssnd').innerHTML=snd?IC.on:IC.off;$('#snd').innerHTML=snd?IC.on:IC.off};
$('#shome').onclick=()=>{const go=()=>{sid++;show('menu')};sg&&!sg.over?ask(go):go()};

$('#dsel').onclick=e=>{const b=e.target.closest('button');if(!b)return;DIFF=+b.dataset.d;document.querySelectorAll('#dsel button').forEach(x=>x.classList.toggle('on',x==b))};
$('#rsel').onclick=e=>{const b=e.target.closest('button');if(!b)return;R[b.dataset.r]^=1;b.classList.toggle('on',!!R[b.dataset.r])};
$('#hintB').onclick=()=>{if(!g||g.over||!human()||!g.dice||!hl.length)return;const k=pickB(g),i=g.turn,c=g.cols[i];toast('💡 সেরা চাল: উজ্জ্বল গুটি');let n=0;const t=setInterval(()=>{ripple(...xy(c,Math.max(dp[i][k],0),k).map(v=>v-7.5),c);if(++n>5)clearInterval(t)},350)};
$('#undoB').onclick=()=>{if(!snap||ol||!g||g.over||gmode!='ludo')return;gid++;g=JSON.parse(snap.g);dp=JSON.parse(snap.dp);PF.caps=snap.c;PF.home=snap.h;pfSave();snap=null;hl=legal(g);busy=false;setRoll(true);setHint();draw();toast('↩ আনডু করা হলো')};
$('#gear').onclick=$('#gearG').onclick=()=>dlg('set');$('#setX').onclick=()=>$('#set').classList.add('hide');$('#set').onclick=e=>{if(e.target.id=='set')$('#set').classList.add('hide')};
const olId=(()=>{try{let v=sessionStorage.getItem('lid');if(!v){v=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');sessionStorage.setItem('lid',v)}return v}catch{return Math.random().toString(36).slice(2,12)}})();
let olQ=Promise.resolve(),olSeq=0;
const cf=n=>n==2?[0,2]:n==3?[0,1,2]:[0,1,2,3],olOpen=()=>dlg('onl');
const olSend=o=>{try{ol&&ol.ws&&ol.ws.readyState==1&&ol.ws.send(JSON.stringify(o))}catch{}};
function olLeave(){if(ol){ol.closed=true;clearInterval(ol.hb);try{ol.ws.close()}catch{}}ol=null;olQ=Promise.resolve();gid++;$('#onL').classList.add('hide');$('#onF').classList.remove('hide');$('#onE').textContent=''}
function olConnect(code,name){
  olLeave();$('#onE').textContent='সংযোগ হচ্ছে...';
  const url=(location.protocol=='https:'?'wss:':'ws:')+'//'+location.host+'/ws/'+code,o=ol={code,name,names:[],you:-1,started:false,tries:0,closed:false,opened:false,raw:''};
  const open=()=>{let ws;try{ws=new WebSocket(url)}catch{$('#onE').textContent='অনলাইন চালু নেই';return}o.ws=ws;
    ws.onopen=()=>{o.opened=true;o.tries=0;o.pong=Date.now();clearInterval(o.hb);o.hb=setInterval(()=>{if(ol!==o||o.closed||o.ws!==ws){clearInterval(o.hb);return}if(Date.now()-o.pong>55000){try{ws.close()}catch{}return}if(ws.readyState==1)ws.send('{"t":"ping"}')},20000);ws.send(JSON.stringify({t:'join',id:olId,name,av:PF.photo||PF.av}))};
    ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}olMsg(m)};
    ws.onclose=()=>{clearInterval(o.hb);if(ol!==o||o.closed)return;if(!o.opened){$('#onE').textContent='সংযোগ হয়নি। অনলাইনের জন্য Cloudflare-এ deploy করা সংস্করণ লাগবে।';ol=null;return}
      if(++o.tries>6){$('#onE').textContent='সংযোগ বিচ্ছিন্ন';return}setTimeout(()=>ol===o&&!o.closed&&open(),900*o.tries)}};
  open()}
function olMsg(m){
  if(m.t=='pong'){if(ol)ol.pong=Date.now();return}
  if(m.t=='err'){$('#onE').textContent=m.m;olOpen();const w=ol;if(w){w.closed=true;try{w.ws.close()}catch{}}ol=null;return}
  if(m.t!='room'||!ol)return;
  ol.you=m.you;ol.names=(Array.isArray(m.names)?m.names:[]).map(n=>esc(n));if(Array.isArray(m.avs))ol.avs=m.avs;ol.tl=typeof m.left=='number'?Date.now()+m.left:0;
  if(!m.g){olLobby();return}
  olQ=olQ.then(()=>olStep(m.g)).catch(()=>{})}
function olLobby(){$('#onE').textContent='';$('#onF').classList.add('hide');$('#onL').classList.remove('hide');olOpen();
  $('#onC').textContent=ol.code;const cl=cf(ol.names.length);
  $('#onP').innerHTML=ol.names.map((n,i)=>`<div class="op"><i style="background:${C[cl[i]]}">${avOf(i)}</i><b>${esc(n)}</b>${i==ol.you?' (আপনি)':''}${i==0?' ★':''}</div>`).join('');
  const host=ol.you==0;$('#onStart').classList.toggle('hide',!host);$('#onS').textContent=host?(ol.names.length>1?'':'কমপক্ষে ২ জন লাগবে'):'হোস্ট খেলা শুরু করার অপেক্ষায়...';$('#onStart').disabled=ol.names.length<2}
async function olStep(ng){
  const raw=JSON.stringify(ng);if(!ol||raw==ol.raw)return;ol.raw=raw;
  if(!ol.started){ol.started=true;played();gid++;sid++;CAPC={};gmode='ludo';H=ng.cols.map((_,i)=>i==ol.you);g=ng;dp=g.p.map(a=>[...a]);hl=[];snap=null;busy=false;olSeq=ng.seq;$('#onl').classList.add('hide');show('game');for(let c=0;c<4;c++)$('#s'+c).classList.toggle('off',!g.cols.includes(c));buildBoard();return olSettle()}
  const id=gid;busy=true;hl=[];setRoll(true);
  if(ng.seq==olSeq+1&&!ng.mv){await rollAnim(ng.last);if(id!=gid)return;rollFx(ng.last);g=ng}
  else if(ng.seq==olSeq+1&&ng.mv){const m=ng.mv,i=m.i,k=m.k,c=ng.cols[i];
    if(m.f<0){dp[i][k]=0;draw();popSnd();ripple(...xy(c,0,k).map(v=>v-7.5),c);await sleep(300)}
    else for(let s=m.f+1;s<=m.t;s++){if(id!=gid)return;dp[i][k]=s;draw();stepSnd(s);ripple(...xy(c,s,k).map(v=>v-7.5),c);await sleep(140)}
    if(id!=gid)return;g.p.forEach((r,j)=>r.forEach((y,n)=>{if(ng.p[j][n]<0&&dp[j][n]>=0){const w=pawns[j*4+n];w.userData.fly={a:w.position.clone(),t0:performance.now()};burst(w.position.x,w.position.z,C[ng.cols[j]]);sh=.5}}));if(m.cap)capFx(c,i==ol.you);else if(m.t==56){homeFx(i==ol.you);burst(0,0,'#f7d77a',60);if(ng.p[i].every(y=>y==56))mp3(['n4','n5','n6'][Math.min(Math.max(0,ng.rank.indexOf(i)),2)])}else if(zoneAt(ng,i,m.t))chimeSnd();else if(m.t>0&&m.t<56&&ng.p[i].some((y,n)=>n!=m.k&&y==m.t))mp3('n7');g=ng;dp=g.p.map(a=>[...a])}
  else{g=ng;dp=g.p.map(a=>[...a])}
  olSeq=ng.seq;return olSettle()}
async function olSettle(){const id=gid,cur=g;draw();
  if(g.over){busy=false;end();$('#again').onclick=$('#toMenu').onclick=()=>{olLeave();show('menu')};return}
  setHint();busy=true;await flyDice();if(id!=gid)return;busy=false;
  const my=g.turn==ol.you;setRoll(!(my&&!g.dice));
  if(my&&g.dice){const L=legal(g);hl=L;draw();if(L.length==1||new Set(L.map(k=>g.p[g.turn][k])).size==1){await sleep(350);if(id!=gid||g!==cur)return;busy=true;hl=[];draw();olSend({t:'move',p:L[0]})}}else{hl=[];draw()}}
$('#bOn').onclick=()=>{$('#onName').value=PF.name||localStorage.getItem('lname')||'';olOpen()};
$('#onX').onclick=()=>{olLeave();$('#onl').classList.add('hide')};
const olName=()=>{const n=($('#onName').value.trim()||PF.name||'খেলোয়াড়').slice(0,11);try{localStorage.setItem('lname',n)}catch{}return PF.av+' '+n};
$('#onNew').onclick=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';olConnect(Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>a[v%32]).join(''),olName())};
$('#onJoin').onclick=()=>{const c=$('#onCode').value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);if(c.length<4){$('#onE').textContent='সঠিক রুম কোড দিন';return}olConnect(c,olName())};
$('#onStart').onclick=()=>olSend({t:'start'});
$('#onShare').onclick=async()=>{const u=location.origin+location.pathname+'?room='+ol.code,t='আমার সাথে ROMJAN LUDO KING খেলুন! রুম: '+ol.code;try{if(navigator.share)await navigator.share({title:'ROMJAN LUDO KING',text:t,url:u});else{await navigator.clipboard.writeText(t+' '+u);$('#onS').textContent='লিংক কপি হয়েছে'}}catch{}};
{const q=new URLSearchParams(location.search).get('room');if(q){$('#onCode').value=q.toUpperCase();olOpen()}}

const THEMES={blue:'radial-gradient(120% 80% at 50% 0%,#2a2f86 0%,#141a5a 45%,#080b24 100%)',neon:'radial-gradient(120% 80% at 50% 0%,#5b1b8f 0%,#2a0f5e 45%,#0b0420 100%)',forest:'radial-gradient(120% 80% at 50% 0%,#1f6b4a 0%,#0f3d2c 45%,#04150f 100%)',sunset:'radial-gradient(120% 80% at 50% 0%,#c2410c 0%,#7c1d4a 45%,#1e0a2e 100%)',dark:'radial-gradient(120% 80% at 50% 0%,#33363d 0%,#16181d 45%,#050507 100%)'};
const FX={t:'blue',b:1,f:1};
try{Object.assign(FX,JSON.parse(localStorage.getItem('lfx')||'{}'))}catch{}
const fxSave=()=>{try{localStorage.setItem('lfx',JSON.stringify(FX))}catch{}};
function fxApply(){$('#bg').style.background=THEMES[FX.t]||THEMES.blue;document.querySelectorAll('#tsel button').forEach(b=>b.classList.toggle('on',b.dataset.t==FX.t));document.querySelectorAll('#xsel button').forEach(b=>b.classList.toggle('on',!!FX[b.dataset.x]))}
$('#tsel').onclick=e=>{const b=e.target.closest('button');if(!b)return;FX.t=b.dataset.t;fxSave();fxApply()};
$('#xsel').onclick=e=>{const b=e.target.closest('button');if(!b)return;FX[b.dataset.x]^=1;fxSave();fxApply();if(b.dataset.x=='b'&&FX.b)vib(60)};
fxApply();
const seq=(a,d=90,l=.12)=>a.forEach((f,n)=>setTimeout(()=>beep(f,l),n*d));
const homeSnd=()=>seq([660,880,1100],110,.14);
let CAPC={};const SB={};let curS=null;function mp3(n){if(!snd)return;if(!SB[n]){try{unlock()}catch{}return}try{ac??=new AudioContext();const go=()=>{if(curS){try{curS.stop()}catch{}}const s=ac.createBufferSource();s.buffer=SB[n];s.connect(ac.destination);s.start();curS=s};ac.state=='running'?go():ac.resume().then(go).catch(go)}catch{}}
let SBD=0;const unlock=()=>{try{ac??=new AudioContext();if(ac.state!='running')ac.resume();dec()}catch{}};const dec=()=>{if(SBD||!window.B64)return;SBD=1;Object.entries(window.B64).forEach(([k,v],i)=>setTimeout(()=>{try{ac??=new AudioContext();const u=Uint8Array.from(atob(v),c=>c.charCodeAt(0)).buffer;window.B64[k]=0;const p=ac.decodeAudioData(u,x=>{SB[k]=x},()=>{});p&&p.catch&&p.catch(()=>{})}catch{}},i*300))};addEventListener('load',()=>setTimeout(dec,1500));['pointerdown','touchend','click','keydown'].forEach(e=>addEventListener(e,unlock,{passive:true,capture:true}));
const vib=p=>{try{FX.b&&navigator.vibrate&&navigator.vibrate(p)}catch{}};

const addFx=(cls,txt,col,ms)=>{if(!FX.f)return;const e=document.createElement('div');e.className=cls;if(txt)e.textContent=txt;e.style.setProperty('--fc',col);e.style.color=col;document.body.appendChild(e);setTimeout(()=>e.remove(),ms)};
const rollFx=d=>{lastRoll(d,'#game .pc.on');vib(25);if(d==6&&mine())stat('sixes');if(d==1)mp3('n2');if(d==6){mp3('n1');addFx('pop','৬!','#ffd000',1100);}};
const capFx=(c,me)=>{if(me)stat('caps');whoosh();{const n=CAPC[c]=(CAPC[c]||0)+1;mp3(['n3','n0','n12'][(n-1)%3])}vib([60,40,90]);addFx('flash','',C[c],500);addFx('pop','কাটা!',C[c],1100)};
const homeFx=me=>{if(me)stat('home');homeSnd();jingle();vib(80);addFx('pop','ঘরে!','#7CFFB2',1100)};

const PF={name:'',av:'😎',games:0,wins:0,ow:0,caps:0,sixes:0,home:0,streak:0,last:'',bd:[]};
try{Object.assign(PF,JSON.parse(localStorage.getItem('lprof')||'{}'))}catch{}
const pfSave=()=>{try{localStorage.setItem('lprof',JSON.stringify(PF))}catch{}};
const AVS=['😎','🦁','🐯','🦊','🐼','🐸','🦅','🐲','🤖','👑','🌟','🎲'];
const BADGES=[['🎯','প্রথম জয়',p=>p.wins>=1],['👑','১০ জয়',p=>p.wins>=10],['⚔️','শিকারি (১০ কাটা)',p=>p.caps>=10],['🎲','ছক্কা রাজা (২৫ ছক্কা)',p=>p.sixes>=25],['🏠','ঘরের মানুষ (২০ গুটি ঘরে)',p=>p.home>=20],['🔥','৩ দিনের ধারা',p=>p.streak>=3],['🌐','অনলাইন যোদ্ধা',p=>p.ow>=1],['🏅','৫০ খেলা',p=>p.games>=50]];
const mine=()=>ol?g.turn==ol.you:H[g.turn];
const xpOf=()=>PF.games*10+PF.wins*30+PF.caps*2+PF.sixes+PF.home*3,lvOf=()=>Math.floor(Math.sqrt(xpOf()/25))+1;
function chk(){BADGES.forEach((b,n)=>{if(!PF.bd.includes(n)&&b[2](PF)){PF.bd.push(n);pfSave();try{toast('🏅 নতুন ব্যাজ: '+b[1]);homeSnd()}catch{}}})}
function stat(k,n=1){PF[k]+=n;pfSave();chk()}
function played(){PF.games++;const t=new Date().toLocaleDateString('en-CA');if(PF.last!=t){PF.streak=PF.last&&Math.round((new Date(t)-new Date(PF.last))/864e5)==1?PF.streak+1:1;PF.last=t}pfSave();chk()}
function pfRender(){paintProf();$('#pfName').value=PF.name;
  $('#pfAv').innerHTML=AVS.map(a=>`<button data-a="${a}" class="${a==PF.av?'on':''}">${a}</button>`).join('');
  const lv=lvOf(),x=xpOf(),wr=PF.games?Math.round(PF.wins*100/PF.games):0;
  {const lo=(lv-1)*(lv-1)*25,hi=lv*lv*25,pr=Math.max(0,Math.min(100,Math.round((x-lo)/(hi-lo)*100)));$('#pfLv').innerHTML=`<div class="lvr"><span class="lvb">লেভেল ${lv}</span><span>${x}/${hi} XP</span><span>🔥 ${PF.streak} দিন</span></div><div class="xp"><u style="width:${pr}%"></u></div>`}
  $('#pfSt').innerHTML=[['খেলা',PF.games],['জয়',PF.wins],['জয়ের হার',wr+'%'],['কাটা',PF.caps],['ছক্কা',PF.sixes],['ঘরে পৌঁছেছে',PF.home]].map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('');
  $('#pfBd').innerHTML=BADGES.map((b,n)=>`<div class="${PF.bd.includes(n)?'':'lk'}">${b[0]} ${b[1]}</div>`).join('')}
$('#prof').onclick=()=>{pfRender();dlg('pf')};
$('#pfX').onclick=()=>$('#pf').classList.add('hide');
$('#pf').onclick=e=>{if(e.target.id=='pf')$('#pf').classList.add('hide')};
$('#pfName').oninput=e=>{PF.name=e.target.value.trim().slice(0,11);pfSave()};
$('#pfAv').onclick=e=>{const b=e.target.closest('button');if(!b)return;PF.av=b.dataset.a;PF.photo='';pfSave();paintProf();pfRender()};
function paintProf(){$('#prof').innerHTML=PF.photo?`<img alt="" src="${PF.photo}">`:PF.av;$('#pfRm').classList.toggle('hide',!PF.photo)}paintProf();
$('#pfFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=64;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,64,64);URL.revokeObjectURL(u);PF.photo=c.toDataURL('image/jpeg',.7);pfSave();paintProf();pfRender()};im.onerror=()=>URL.revokeObjectURL(u);im.src=u};
$('#pfRm').onclick=()=>{PF.photo='';pfSave();paintProf();pfRender()};
function sv(){if(ol||gmode!='ludo'||!g||g.over)return;try{localStorage.setItem('lsave',JSON.stringify({g,H}))}catch{}}
function clrSv(){try{localStorage.removeItem('lsave')}catch{}}
function rsUpd(){let v=null;try{v=localStorage.getItem('lsave')}catch{}$('#bRes').classList.toggle('hide',!v)}
$('#bRes').onclick=()=>{try{const o=JSON.parse(localStorage.getItem('lsave'));if(!okG(o&&o.g)||!Array.isArray(o.H)||o.H.length!=o.g.cols.length)throw 0;gid++;gmode='ludo';g=o.g;H=o.H;dp=g.p.map(a=>[...a]);hl=[];snap=null;busy=false;show('game');for(let c=0;c<4;c++)$('#s'+c).classList.toggle('off',!g.cols.includes(c));buildBoard();loop()}catch{}};
rsUpd();

$('#bGo').onclick=()=>gmode=='snake'?startSnake():start();
$('#roll').onclick=()=>{if(g&&human()&&!busy&&!g.dice)roll()};
$('#snd').onclick=()=>{snd^=1;$('#snd').innerHTML=snd?IC.on:IC.off};$('#home').onclick=()=>{const go=()=>{if(ol)olLeave();busy=true;show('menu')};g&&!g.over?ask(go):go()};

/* ---- app shell: dialogs, wake lock, native feel ---- */
const cfEl=$('#cf');let cfOk=null,wl=null;cfEl.onclick=e=>{if(e.target===cfEl||e.target.id=='cfNo')cfEl.classList.add('hide');else if(e.target.id=='cfYes'){cfEl.classList.add('hide');cfOk&&cfOk()}};
const ask=ok=>{cfOk=ok;dlg('cf')},ESC={cf:'cfNo',dv:'dvX',set:'setX',pf:'pfX',onl:'onX'};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;Object.keys(ESC).some(id=>{const d=$('#'+id);if(d&&!d.classList.contains('hide')){$('#'+ESC[id]).click();return true}})});
document.addEventListener('click',e=>{const b=e.target.closest('.mx');if(b){const t=document.getElementById(b.dataset.for);t&&t.click()}});
$('#onC').onclick=async()=>{try{await navigator.clipboard.writeText(ol.code);$('#onS').textContent='কোড কপি হয়েছে'}catch{}};
[[GM,'#roll'],[SNE,'#sroll']].forEach(([r,q])=>r.addEventListener('click',e=>{const b=e.target.closest('.rb');if(b&&!b.disabled)$(q).click()}));
const dvEl=$('#dv'),dvOpen=()=>dlg('dv'),dvShut=()=>dvEl.classList.add('hide');
$('#devB').onclick=dvOpen;$('#devB').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();dvOpen()}};
$('#dvX').onclick=dvShut;dvEl.onclick=e=>{if(e.target===dvEl)dvShut()};
setInterval(()=>{const e=$('#tmr'),s=ol&&ol.tl?Math.max(0,Math.ceil((ol.tl-Date.now())/1000)):-1;e.classList.toggle('hide',s<0);if(s>=0){e.textContent=s+'s';e.classList.toggle('lo',s<=5)}},300);
const wlOn=async()=>{try{if(wl||document.hidden||!navigator.wakeLock)return;const l=await navigator.wakeLock.request('screen');wl=l;l.addEventListener('release',()=>{if(wl===l)wl=null})}catch{}};
document.addEventListener('visibilitychange',wlOn);
['pointerdown','touchend','click','keydown','focus','pageshow'].forEach(e=>addEventListener(e,wlOn,{passive:true,capture:true}));
wlOn();
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
['touchstart','touchmove'].forEach(n=>document.addEventListener(n,e=>{if(e.touches.length>1)e.preventDefault()},{passive:false}));
['dblclick','dragstart'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
document.addEventListener('selectstart',e=>{if(!(e.target.parentElement||e.target).closest('input'))e.preventDefault()});
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&'+-=_0'.indexOf(e.key)>=0)e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
document.addEventListener('click',e=>{if(e.target.closest('button'))vib(10)},true);

{const l=document.getElementById('load');if(l)l.remove()}
