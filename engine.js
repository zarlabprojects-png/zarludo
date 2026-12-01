const START=[0,13,26,39],SAFE=new Set([0,8,13,21,26,34,39,47]);
export const colorsFor=n=>n==2?[0,2]:n==3?[0,1,2]:[0,1,2,3];
export const newGame=cols=>({cols,p:cols.map(()=>[-1,-1,-1,-1]),turn:0,dice:0,last:0,sixes:0,rank:[],over:false,mv:null,seq:0});
const ab=(g,i,x)=>(START[g.cols[i]]+x)%52;
export const legal=g=>g.dice?[0,1,2,3].filter(k=>{const x=g.p[g.turn][k];return x<0?g.dice==6:x+g.dice<=56}):[];
const next=g=>{do g.turn=(g.turn+1)%g.cols.length;while(g.rank.includes(g.turn));g.dice=0;g.sixes=0};
export function doRoll(g,d){
  if(g.dice||g.over)return;
  g.last=d;g.seq++;g.mv=null;
  if(d!=6)g.sixes=0;if(d==6&&++g.sixes==3)return next(g);
  g.dice=d;
  if(!legal(g).length)next(g);
}
export function doMove(g,k){
  if(!legal(g).includes(k))return;
  const i=g.turn,d=g.dice,f=g.p[i][k],t=f<0?0:f+d;
  g.p[i][k]=t;let cap=false;
  if(t<=50&&!SAFE.has(ab(g,i,t)))g.p.forEach((q,j)=>{if(j!=i)q.forEach((y,m)=>{if(y>=0&&y<=50&&ab(g,j,y)==ab(g,i,t)){q[m]=-1;cap=true}})});
  g.mv={i,k,f,t,cap};g.seq++;g.dice=0;
  if(g.p[i].every(y=>y==56)){
    g.rank.push(i);
    if(g.rank.length>=g.cols.length-1){g.cols.forEach((_,j)=>g.rank.includes(j)||g.rank.push(j));g.over=true;return}
    return next(g);
  }
  if(!(d==6||cap||t==56))next(g);
}
