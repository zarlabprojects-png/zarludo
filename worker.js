import {newGame,colorsFor,legal,doRoll,doMove} from '../public/engine.js';
const TURN_MS=30e3,AWAY_MS=2500,IDLE=10*60e3,MAX_SOCKETS=12,MAX_MSG=8000,JOIN_MS=15000;
const SEC={'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'",'Strict-Transport-Security':'max-age=31536000'};
const reply=(body,status)=>new Response(body,{status,headers:SEC});
const AV=/^data:image\/jpeg;base64,[A-Za-z0-9+/]{16,5900}={0,2}$/;
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f<>&"'`\\]/g,'').trim().slice(0,n);
const die=()=>{const b=new Uint8Array(1);do crypto.getRandomValues(b);while(b[0]>=252);return b[0]%6+1};
const open=p=>p?.ws?.readyState==1;
export class Room{
  constructor(state){this.st=state;this.pl=[];this.g=null;this.n=0;this.tm=0;this.dl=0}
  touch(){try{this.st.storage.setAlarm(Date.now()+IDLE)}catch{}}
  async alarm(){if(this.pl.some(open))return this.touch();clearTimeout(this.tm);this.pl=[];this.g=null;this.dl=0}
  arm(){clearTimeout(this.tm);const g=this.g;if(!g||g.over){this.dl=0;return}const ms=open(this.pl[g.turn])?TURN_MS:AWAY_MS;this.dl=Date.now()+ms;this.tm=setTimeout(()=>this.auto(),ms)}
  auto(){const g=this.g;if(!g||g.over)return;if(!g.dice)doRoll(g,die());else{const p=g.p[g.turn],l=legal(g).sort((a,b)=>p[b]-p[a]);if(l.length)doMove(g,l[0])}this.push()}
  push(av){this.arm();this.sync(av)}
  sync(av){const A=av?this.pl.map(q=>q.av||''):undefined;this.pl.forEach((p,i)=>open(p)&&p.ws.send(JSON.stringify({t:'room',you:i,names:this.pl.map(q=>q.name),avs:A,g:this.g,left:this.dl?Math.max(0,this.dl-Date.now()):null})))}
  fetch(){
    if(this.n>=MAX_SOCKETS)return reply('Busy',503);
    const[c,s]=Object.values(new WebSocketPair());s.accept();this.n++;
    let me,w0=0,k=0,done=false;this.touch();
    const jt=setTimeout(()=>{if(!me){try{s.close(1008,'join')}catch{}}},JOIN_MS);
    const bye=()=>{clearTimeout(jt);if(!done){done=true;this.n--}if(this.g&&me&&this.pl[this.g.turn]===me&&me.ws===s)this.arm();this.touch()};
    s.addEventListener('close',bye);s.addEventListener('error',bye);
    s.addEventListener('message',ev=>{
      const now=Date.now();if(now-w0>1000){w0=now;k=0}if(++k>15)return;
      if(typeof ev.data!='string'||ev.data.length>MAX_MSG)return;
      let m;try{m=JSON.parse(ev.data)}catch{return}
      if(!m||typeof m!='object'||Array.isArray(m)||typeof m.t!='string')return;
      this.touch();
      if(m.t=='ping')return s.send('{"t":"pong"}');
      if(m.t=='join'){
        if(typeof m.id!='string'||!/^[A-Za-z0-9_-]{1,40}$/.test(m.id))return;
        const id=m.id,av=typeof m.av=='string'&&AV.test(m.av)?m.av:clean(m.av,8);
        me=this.pl.find(p=>p.id==id);
        if(!me){
          if(this.g||this.pl.length>=4)return s.send(JSON.stringify({t:'err',m:'রুম ফুল বা গেম শুরু হয়ে গেছে'}));
          me={id,av,name:clean(m.name,14)||'খেলোয়াড়'};this.pl.push(me);
        }else{me.av=av;if(me.ws&&me.ws!==s){try{me.ws.close()}catch{}}}
        me.ws=s;this.pl.forEach(p=>p!==me&&open(p)&&p.ws.send(JSON.stringify({t:'joined',i:this.pl.indexOf(me)})));return this.sync(1);
      }
      const i=this.pl.indexOf(me);if(i<0||me.ws!==s)return;const g=this.g;
      if(m.t=='start'&&i==0&&!g&&this.pl.length>1){this.g=newGame(colorsFor(this.pl.length));this.push(1)}
      else if(g&&g.turn==i&&m.t=='roll'&&!g.dice&&!g.over){doRoll(g,die());this.push()}
      else if(g&&g.turn==i&&m.t=='move'&&g.dice&&!g.over&&Number.isInteger(m.p)&&m.p>=0&&m.p<4){doMove(g,m.p);this.push()}
    });
    return new Response(null,{status:101,webSocket:c});
  }
}
export default{fetch(req,env){
  const u=new URL(req.url);
  if(!u.pathname.startsWith('/ws/'))return reply('Not found',404);
  if(req.method!='GET'||req.headers.get('Upgrade')?.toLowerCase()!='websocket')return reply('Bad request',400);
  let host='';try{host=new URL(req.headers.get('Origin')||'').host}catch{}
  if(!host||host!==u.host)return reply('Forbidden',403);
  const code=u.pathname.slice(4).toUpperCase();
  if(!/^[A-Z0-9]{4,8}$/.test(code))return reply('Bad room',400);
  return env.ROOM.get(env.ROOM.idFromName(code)).fetch(req);
}};
