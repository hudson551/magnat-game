const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const {R,CAP,CO,EV,ROLES,risk,calc}=require('./public/game.js');
const HOST_KEY=process.env.HOST_KEY||'boshlovchi';
const PUB=path.join(__dirname,'public');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'};

const srv=http.createServer((q,s)=>{
 let f=q.url.split('?')[0];if(f==='/')f='/index.html';
 const p=path.join(PUB,path.normalize(f));
 if(!p.startsWith(PUB)){s.writeHead(403);return s.end()}
 fs.readFile(p,(e,d)=>{if(e){s.writeHead(404);return s.end('Not found')}
  s.writeHead(200,{'Content-Type':TYPES[path.extname(p)]||'text/plain','Cache-Control':'no-cache'});s.end(d)})});

let G={phase:'lobby',round:0},P={},DR={},D={},T={};
const clients=new Set();
const members=k=>Object.values(P).filter(x=>x.team===k);
const used=()=>Object.keys(CO).filter(k=>members(k).length);

function view(ws){
 const my=P[ws.pid],done=G.phase==='done',t={},d={};
 for(const k in T){const x={...T[k]};
  if(my&&my.team===k)x.sh=x.tf?x.hid/x.tf:0;
  if(!ws.host&&!done){delete x.hid;delete x.tf;delete x.p}
  t[k]=x}
 for(const k in D)if(ws.host||(my&&k.startsWith(my.team+'_')))d[k]=D[k];
 return JSON.stringify({t:'state',G,P,T:t,DR,D:d,host:!!ws.host});
}
function bc(){for(const ws of clients)if(ws.readyState===1)ws.send(view(ws))}

function hostAct(m){
 if(m.t==='start'&&G.phase==='lobby'&&used().length){
  for(const k of used())T[k]={cash:CO[k].s,rev:0,hid:0,tf:0,hist:[],caught:null,pen:0,final:0};
  G={phase:'play',round:1};
 }else if(m.t==='close'&&G.phase==='play'){
  const r=G.round,ev=EV[r-1];
  for(const k of used()){const t=T[k],d=D[k+'_'+r]||{lvl:1,ev:0},x=calc(k,d.lvl,ev,d.ev/100);
   T[k]={...t,cash:t.cash+x.pre-x.paid,rev:t.rev+x.rev,tf:t.tf+x.tax,hid:t.hid+x.hid,
    hist:[...t.hist,{r,rev:x.rev,net:x.pre-x.paid,tax:x.paid}]}}
  G=r>=R?{phase:'ready',round:r}:{phase:'play',round:r+1};
 }else if(m.t==='audit'&&G.phase==='ready'){
  for(const k of used()){const t=T[k],p=t.hid>0?risk(t.hid/t.tf):0,c=Math.random()<p,pen=c?t.hid*3:0;
   T[k]={...t,caught:c,p,pen,cash:t.cash-pen,final:1}}
  G={phase:'done',round:R};
 }else if(m.t==='reset'){G={phase:'lobby',round:0};P={};DR={};D={};T={}}
}

function act(ws,m){
 if(['start','close','audit','reset'].includes(m.t)){if(ws.host)hostAct(m);return}
 const id=ws.pid,p=P[id];
 if(m.t==='join'){
  const n=String(m.name||'').trim().slice(0,24);
  if(!id||p||!n||!CO[m.k]||G.phase!=='lobby'||members(m.k).length>=CAP)return;
  P[id]={name:n,team:m.k,role:''};
 }else if(!p)return;
 else if(m.t==='role'&&(m.r===''||ROLES.includes(m.r)))p.role=m.r;
 else if(m.t==='ap'&&P[m.id]&&P[m.id].team===p.team&&G.phase!=='done')DR[p.team]=m.id;
 else if(m.t==='sub'&&G.phase==='play'&&DR[p.team]===id)
  D[p.team+'_'+G.round]={lvl:[0,1,2].includes(m.lvl)?m.lvl:1,ev:[0,25,50].includes(m.ev)?m.ev:0};
}

const wss=new WebSocketServer({server:srv});
wss.on('connection',ws=>{
 clients.add(ws);ws.pid='';ws.host=false;
 ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
  if(!m||typeof m.t!=='string')return;
  if(m.t==='hello')ws.pid=String(m.id||'').slice(0,40);
  else if(m.t==='host')ws.host=m.key===HOST_KEY;
  else act(ws,m);
  bc()});
 ws.on('close',()=>clients.delete(ws));
 ws.on('error',()=>{});
 ws.send(view(ws));
});
srv.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Resurs Magnati ishga tushdi'));
module.exports={act,hostAct,view,state:()=>({G,P,T,DR,D})};
