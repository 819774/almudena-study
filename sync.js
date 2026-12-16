/* Almudena Study · sincronización sin base de datos propia.
   Usa un broker MQTT público y gratuito por WebSocket (mensajes "retained").
   No hay que crear nada: basta con abrir la app. */
(function(){
const BROKERS=[
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
  'wss://test.mosquitto.org:8081/mqtt'
];
const MQTT_CDN=['https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js','https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js'];
const PREFIX='almstudy/v1/';

const S={progReady:false,getPayload:null,client:null,status:'off',broker:'',room:'',me:null,presence:{},hist:{},board:{},feed:[],listeners:new Set(),onProgress:null,ip:'',city:'',started:Date.now()};
const emit=()=>S.listeners.forEach(f=>{try{f(S)}catch(e){console.error(e)}});

function loadScript(srcs){
  return new Promise((res,rej)=>{
    let i=0;const next=()=>{
      if(i>=srcs.length) return rej(new Error('No se pudo cargar mqtt.js'));
      const s=document.createElement('script');s.src=srcs[i++];s.async=true;
      s.onload=()=>res();s.onerror=()=>{s.remove();next()};document.head.appendChild(s);
    };next();
  });
}

/* ---- Dispositivo e IP ---- */
async function detectDevice(){
  const ua=navigator.userAgent;let os='Dispositivo',model='',br='Navegador';
  if(/iPhone/.test(ua)) os='iPhone';
  else if(/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)) os='iPad';
  else if(/Android/.test(ua)){os='Android';const m=ua.match(/Android [\d.]+; ([^;)]+)/);if(m&&!/^K$/.test(m[1].trim()))model=m[1].trim();}
  else if(/Windows/.test(ua)) os='Windows';
  else if(/Mac OS X/.test(ua)) os='Mac';
  else if(/CrOS/.test(ua)) os='Chromebook';
  else if(/Linux/.test(ua)) os='Linux';
  if(/Edg\//.test(ua)) br='Edge';else if(/OPR\//.test(ua)) br='Opera';else if(/SamsungBrowser/.test(ua)) br='Samsung Internet';
  else if(/Firefox|FxiOS/.test(ua)) br='Firefox';else if(/CriOS|Chrome/.test(ua)) br='Chrome';else if(/Safari/.test(ua)) br='Safari';
  try{
    if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){
      const h=await navigator.userAgentData.getHighEntropyValues(['model','platform','platformVersion']);
      if(h.model) model=h.model;
      if(h.platform==='Windows'&&h.platformVersion){os=parseInt(h.platformVersion)>=13?'Windows 11':'Windows 10';}
      if(h.platform==='macOS') os='Mac';
    }
  }catch(e){}
  const w=Math.round(screen.width),h=Math.round(screen.height);
  return {auto:[os,model,br].filter(Boolean).join(' '),os,model,browser:br,screen:w+'×'+h};
}
async function detectIP(){
  const tries=[
    async()=>{const r=await fetch('https://ipapi.co/json/');const j=await r.json();if(!j.ip)throw 0;return {ip:j.ip,city:[j.city,j.country_name].filter(Boolean).join(', ')}},
    async()=>{const r=await fetch('https://api.ipify.org?format=json');const j=await r.json();return {ip:j.ip,city:''}},
    async()=>{const r=await fetch('https://api64.ipify.org?format=json');const j=await r.json();return {ip:j.ip,city:''}}
  ];
  for(const t of tries){try{return await t()}catch(e){}}
  return {ip:'desconocida',city:''};
}

/* ---- Conexión ---- */
let hb=null,brokerIdx=0,pubTimer=null,pendingProgress=false,curDevice=null,readyT=null;
function topic(t){return PREFIX+S.room+'/'+t}
function pub(t,obj,retain=true){
  if(!S.client||!S.client.connected) return;
  const payload=obj===null?'':JSON.stringify(obj);
  S.client.publish(topic(t),payload,{qos:0,retain});
}
function presencePayload(){
  return {id:S.me.deviceId,uid:S.me.uid,name:S.me.name,device:S.me.alias||curDevice.auto,auto:curDevice.auto,screen:curDevice.screen,
    ip:S.ip,city:S.city,since:S.started,ts:Date.now(),where:S.me.where||'Inicio'};
}
function myHistoryEntry(){
  return {name:S.me.name,device:S.me.alias||curDevice.auto,ip:S.ip,city:S.city,start:S.started,last:Date.now()};
}
let myHist=null;
function pushHistory(){
  if(!myHist) return;
  const e=myHistoryEntry();
  const i=myHist.findIndex(x=>x.start===S.started);
  if(i>=0) myHist[i]=e; else myHist.unshift(e);
  myHist=myHist.slice(0,40);
  pub('hist/'+S.me.deviceId,{id:S.me.deviceId,items:myHist});
}
async function connect(me,room){
  S.me=me;S.room=room;
  S.status='try';emit();
  if(!curDevice) curDevice=await detectDevice();
  if(!S.ip){const r=await detectIP();S.ip=r.ip;S.city=r.city;}
  try{ if(!window.mqtt) await loadScript(MQTT_CDN); }catch(e){S.status='off';S.error='No se pudo cargar la librería de sincronización. Revisa la conexión.';emit();return;}
  open();
}
function open(){
  if(S.client){try{S.client.end(true)}catch(e){}}
  const url=BROKERS[brokerIdx%BROKERS.length];S.broker=url;
  const clientId='alm_'+S.me.deviceId+'_'+Math.random().toString(36).slice(2,6);
  const c=window.mqtt.connect(url,{clientId,clean:true,keepalive:30,reconnectPeriod:4000,connectTimeout:8000,
    will:{topic:topic('presence/'+S.me.deviceId),payload:'',qos:0,retain:true}});
  S.client=c;myHist=null;
  let opened=false;
  const failTimer=setTimeout(()=>{if(!opened){brokerIdx++;open();}},10000);
  c.on('connect',()=>{
    opened=true;clearTimeout(failTimer);S.status='on';S.error='';emit();
    S.progReady=false;
    c.subscribe([topic('presence/+'),topic('hist/+'),topic('board/+'),topic('ev'),topic('prog/'+uidOf())],{qos:0},()=>{
      // Los mensajes guardados llegan justo después de suscribirse: esperamos un poco antes de subir nada,
      // para no pisar con datos vacíos el progreso que ya hay en la sala.
      clearTimeout(readyT);readyT=setTimeout(markReady,2500);
      S.boardAt=Date.now()+1500;
    });
    pub('presence/'+S.me.deviceId,presencePayload());
    // historial: esperamos un momento a recibir el nuestro (retained) antes de escribir
    setTimeout(()=>{if(!myHist) myHist=[];pushHistory();},2500);
    pub('ev',{type:'join',name:S.me.name,device:S.me.alias||curDevice.auto,ts:Date.now()},false);
    clearInterval(hb);
    hb=setInterval(()=>{pub('presence/'+S.me.deviceId,presencePayload());pushHistory();},30000);
  });
  c.on('reconnect',()=>{S.status='try';emit();});
  c.on('close',()=>{if(S.status==='on'){S.status='try';emit();}});
  c.on('error',e=>{S.error=String(e&&e.message||e);emit();});
  c.on('message',(t,buf)=>{
    const rest=t.slice((PREFIX+S.room+'/').length);const txt=buf.toString();
    let data=null;if(txt){try{data=JSON.parse(txt)}catch(e){return}}
    const [kind,id]=rest.split('/');
    if(kind==='presence'){ if(data) S.presence[id]=data; else delete S.presence[id]; }
    else if(kind==='hist'){ if(data){S.hist[id]=data.items||[]; if(id===S.me.deviceId&&!myHist){myHist=data.items||[];pushHistory();}} }
    else if(kind==='board'){ if(data) S.board[id]=data; }
    else if(kind==='ev'){ if(data){S.feed.unshift(data);S.feed=S.feed.slice(0,50);} }
    else if(kind==='prog'){ if(data&&S.onProgress) S.onProgress(data); clearTimeout(readyT);readyT=setTimeout(markReady,300); }
    emit();
  });
}
function keyOf(name){return (name||'anon').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'anon'}
function uidOf(){return S.me.uid||keyOf(S.me.name)}
function markReady(){S.progReady=true;emit();if(pendingProgress){pendingProgress=false;publishProgress();}}
// Sube el progreso. Siempre se lee el estado más reciente (ya mezclado con lo que haya en la sala).
function publishProgress(){
  if(!S.client||!S.client.connected||!S.progReady){pendingProgress=true;return;}
  clearTimeout(pubTimer);
  pubTimer=setTimeout(()=>{
    if(!S.getPayload||!S.progReady){pendingProgress=true;return;}
    const pl=S.getPayload();if(!pl){pendingProgress=true;return;}
    const [state,board]=pl;
    pub('prog/'+uidOf(),state);
    pub('board/'+uidOf(),board);
  },1500);
}
// Vuelve a pedir a la sala el progreso guardado (sin borrar nada local) y anuncia que estás aquí.
function refresh(){
  if(!S.client||!S.client.connected) return false;
  S.progReady=false;
  const t=topic('prog/'+uidOf());
  S.client.unsubscribe(t,()=>S.client.subscribe(t,{qos:0},()=>{clearTimeout(readyT);readyT=setTimeout(markReady,2500);}));
  pub('presence/'+S.me.deviceId,presencePayload());
  return true;
}
// Espera a que lleguen los datos guardados de la sala (clasificación incluida) o a que pase el tiempo.
function whenSettled(ms){return new Promise(res=>{const t0=Date.now();const f=()=>{
  if((S.status==='on'&&S.boardAt&&Date.now()>S.boardAt)||Date.now()-t0>ms) return res(S.status==='on');
  if(S.status==='off'&&S.error&&Date.now()-t0>400) return res(false);setTimeout(f,200)};f();});}
function setWhere(w){if(!S.me||!curDevice)return;S.me.where=w;pub('presence/'+S.me.deviceId,presencePayload());}
function event(ev){pub('ev',Object.assign({name:S.me&&S.me.name,ts:Date.now()},ev),false);}
function reconnect(me,room){
  if(S.client&&S.client.connected){pub('presence/'+S.me.deviceId,null);}
  S.presence={};S.hist={};S.board={};S.feed=[];myHist=null;S.progReady=false;S.boardAt=0;
  connect(me,room);
}
window.SYNC={state:S,connect,reconnect,publishProgress,refresh,whenSettled,setWhere,event,keyOf,detectDevice,
  subscribe(f){S.listeners.add(f);return()=>S.listeners.delete(f)},
  online(){const now=Date.now();return Object.values(S.presence).filter(p=>now-p.ts<95000)}};
})();
