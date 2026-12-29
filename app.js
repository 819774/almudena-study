/* Almudena Study · app */
(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5;
const today=()=>new Date().toISOString().slice(0,10);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=n=>(Math.round(n*100)/100).toLocaleString('es-ES',{maximumFractionDigits:2});
const ROOM_DEFAULT='almudena-7kq39';

/* ================= CONTENIDO ================= */
const D=window.DATA,PCE=window.PCE,PSI=window.PSI,SF=window.SFPG,EX=window.EXPL||{},XT=window.EXTRA||{};
const SUBJ={
  sfpg:{id:'sfpg',code:'63202',short:'SFPG',name:'Sociedad, familia y procesos grupales',date:'2026-12-14T09:00:00',c:'var(--ariana)',
        exam:{n:20,opts:4,pen:1/3,formula:'(aciertos − errores ÷ 3) ÷ nº preguntas × 10'}},
  pce:{id:'pce',code:'63201',short:'PCE',name:'Procesos y contextos educativos',date:'2026-12-16T09:00:00',c:'var(--pce)',
        exam:{n:20,opts:4,pen:1/3,formula:'(aciertos − errores ÷ 3) ÷ nº preguntas × 10 (penalización supuesta)'}},
  psi:{id:'psi',code:'63200',short:'Psico',name:'Psicología del desarrollo y de la educación',date:'2026-12-18T09:00:00',c:'var(--psi)',
        exam:{n:22,opts:3,pen:0.5,formula:'(aciertos − errores × 0,5) ÷ 2,2'}},
  dci:{id:'dci',code:'',short:'Diseño',name:'Diseño curricular e instruccional',date:'2026-12-22T16:00:00',time:'16:00',c:'var(--dci)',
        exam:{n:20,opts:4,pen:0,formula:'Simulacro de práctica sin penalización: los apuntes no dicen cómo es la parte tipo test; sí que hay preguntas de desarrollo (pestaña Desarrollo)'}},
  ama:{id:'ama',code:'63200',short:'Amalia',name:'Psicología · parte de Amalia',date:'2026-12-22T16:00:00',time:'16:00',c:'var(--ama)',
        exam:{n:20,opts:4,pen:1/3,formula:'Cada error resta lo que vale una respuesta al azar: en verdadero/falso, 1 acierto; en test de 4, ⅓. Penalización supuesta (no viene en los apuntes)'}}
};
// tarjetas
const CARDS={pce:[],psi:[],joel:[],ariana:[],ama:[],dci:[]};
const DCI=window.DCI||{cards:[],vf:{},mc:{},aplica:[],autores:[],leyes:[],dev:[],esq:[],cheat:[]};
DCI.cards.forEach((c,i)=>CARDS.dci.push({id:'dci:c'+i,s:'dci',tag:c[0],f:c[1],b:c[2],x:c[3]}));
const AMA=window.AMA||{cards:[],vf:{},mc:{},aplica:[],autores:[],cases:[],esq:[],cheat:[]};
AMA.cards.forEach((c,i)=>CARDS.ama.push({id:'ama:c'+i,s:'ama',tag:c[0],f:c[1],b:c[2],x:c[3]}));
PCE.cards.forEach((c,i)=>CARDS.pce.push({id:'pce:c'+i,s:'pce',tag:c.t,f:c.f,b:c.b,x:(EX.pce||[])[i]}));
PSI.cards.forEach((c,i)=>CARDS.psi.push({id:'psi:c'+i,s:'psi',tag:c.t,f:c.f,b:c.b,x:(EX.psi||[])[i]}));
PSI.official.forEach((c,i)=>CARDS.psi.push({id:'psi:o'+i,s:'psi',tag:'Examen oficial P'+(i+1),f:c.q,b:c.a,x:'Por qué: '+c.e+' Esta pregunta cayó en el examen oficial, así que puede repetirse con otras palabras.'}));
SF.joel.forEach((c,i)=>CARDS.joel.push({id:'sf:j'+i,s:'sfpg',part:'joel',tag:'Joel · '+c.t,f:c.f,b:c.b,x:(EX.joel||[])[i]}));
SF.ariana.forEach((c,i)=>CARDS.ariana.push({id:'sf:a'+i,s:'sfpg',part:'ariana',tag:'Ariana · '+c.t,f:c.f,b:c.b,x:(EX.ariana||[])[i]}));
// tests
const TESTS={pce:[],psi:[],joel:[],ariana:[],ama:[],dci:[]};
const themes={T1:'Historia, currículum y autonomías',T2:'LOMLOE y enseñanzas',T3:'Centros y tutoría',T4:'Diversidad e inclusión',T5:'Metodologías y CDD',T6:'Evaluación'};
Object.keys(themes).forEach(t=>{
  const qs=PCE.test.map((q,i)=>Object.assign({id:'pce:q'+i,s:'pce'},q)).filter(q=>q.t===t);
  TESTS.pce.push({id:'pce-'+t,title:t+' · '+themes[t],qs});
});
D.psiTests.forEach(t=>{
  const ex=PSI.modelExpl[t.id];
  TESTS.psi.push({id:'psi-'+t.id,title:t.title,qs:t.qs.map((q,i)=>Object.assign({id:'psi:'+t.id+':'+(i+1),s:'psi'},q,{e:q.e||(ex?ex[i]:'')}))});
});
['joel','ariana'].forEach(p=>D.sfpg[p].forEach(t=>{
  TESTS[p].push({id:'sf-'+t.id,title:t.title,qs:t.qs.map((q,i)=>Object.assign({id:'sf:'+t.id+':'+(i+1),s:'sfpg',part:p},q))});
}));
const mk=(arr,pre,s,part)=>arr.map((q,i)=>({id:pre+':'+i,s,part,q:q[0],o:q[1],a:q[2],e:q[3]}));
if(XT.pce) Object.keys(themes).forEach(t=>{if(XT.pce[t]) TESTS.pce.push({id:'pce-x-'+t,title:t+' · '+themes[t]+' (a fondo)',qs:mk(XT.pce[t],'pce:x:'+t,'pce')});});
TESTS.pce.sort((a,b)=>a.title.localeCompare(b.title,'es'));
if(XT.psi) Object.keys(XT.psi).forEach((t,k)=>TESTS.psi.push({id:'psi-x-'+k,title:t,qs:mk(XT.psi[t],'psi:x:'+k,'psi')}));
const JR=window.JR||null;
if(JR) TESTS.psi.push({id:'psi-jr',title:'Prácticas de Juan Ramón (test)',qs:JR.test.map((q,i)=>({id:'psi:jr:'+i,s:'psi',q:q[0],o:q[1],a:q[2],e:q[3],src:q[4]}))});
Object.entries(AMA.vf).forEach(([t,arr],k)=>TESTS.ama.push({id:'ama-vf'+k,title:t,qs:arr.map((q,i)=>({id:'ama:vf'+k+':'+i,s:'ama',q:q[0],o:['Verdadero','Falso'],a:q[1]?0:1,e:q[2],vf:true}))}));
Object.entries(AMA.mc).forEach(([t,arr],k)=>TESTS.ama.push({id:'ama-mc'+k,title:t,qs:mk(arr,'ama:mc'+k,'ama')}));
if(AMA.aplica.length) TESTS.ama.push({id:'ama-ap',title:'¿Qué concepto explica esta situación?',qs:mk(AMA.aplica,'ama:ap','ama')});
if(AMA.autores.length) TESTS.ama.push({id:'ama-au',title:'Autor ↔ concepto',qs:AMA.autores.map((r,i)=>{const o=shuffle(r[2]);return {id:'ama:au:'+i,s:'ama',q:'¿Qué autor o autora va con esto? '+r[0],o,a:o.indexOf(r[1]),e:r[0]+' → '+r[1]+'.'}})});
Object.entries(DCI.vf).forEach(([t,arr],k)=>TESTS.dci.push({id:'dci-vf'+k,title:t,qs:arr.map((q,i)=>({id:'dci:vf'+k+':'+i,s:'dci',q:q[0],o:['Verdadero','Falso'],a:q[1]?0:1,e:q[2],vf:true}))}));
Object.entries(DCI.mc).forEach(([t,arr],k)=>TESTS.dci.push({id:'dci-mc'+k,title:t,qs:mk(arr,'dci:mc'+k,'dci')}));
if(DCI.aplica.length) TESTS.dci.push({id:'dci-ap',title:'¿Qué concepto es? (situaciones)',qs:mk(DCI.aplica,'dci:ap','dci')});
const pairQ=(rows,pre,qtxt)=>rows.map((r,i)=>{const o=shuffle(r[2]);return {id:pre+i,s:'dci',q:qtxt+r[0],o,a:o.indexOf(r[1]),e:r[0]+' → '+r[1]+'.'}});
if(DCI.autores.length) TESTS.dci.push({id:'dci-au',title:'Autor ↔ teoría',qs:pairQ(DCI.autores,'dci:au:','¿Qué autor o autora va con esto? ')});
if(DCI.leyes.length) TESTS.dci.push({id:'dci-le',title:'Ley ↔ qué regula',qs:pairQ(DCI.leyes,'dci:le:','¿Qué norma regula esto? ')});
if(XT.joel) TESTS.joel.push({id:'sf-xj',title:'Repaso de todo el temario de Joel',qs:mk(XT.joel,'sf:xj','sfpg','joel')});
if(XT.ariana) TESTS.ariana.push({id:'sf-xa',title:'Repaso de todo el temario de Ariana',qs:mk(XT.ariana,'sf:xa','sfpg','ariana')});
const allQ=k=>TESTS[k].flatMap(t=>t.qs);
// Test generado a partir de las tarjetas: cada tarjeta es una pregunta y las demás respuestas hacen de distractores.
function cardQuiz(s){
  const cs=cardsFor(s);const nOpt=s==='psi'?3:4;
  return shuffle(cs).map(c=>{
    const pool=cs.filter(o=>o!==c&&o.b!==c.b);
    const near=shuffle(pool.filter(o=>o.tag===c.tag)),far=shuffle(pool.filter(o=>o.tag!==c.tag));
    const wrong=near.concat(far).slice(0,nOpt-1).map(o=>o.b);
    const opts=shuffle([c.b].concat(wrong));
    return {id:'gen:'+c.id,s:c.s,part:c.part,q:c.f,o:opts,a:opts.indexOf(c.b),e:c.x||'',gen:true};
  });
}
const BANK=window.PCEBANK||{tests:{},devProf:[],cases:[],hot:[]};
TESTS.pcebank=Object.keys(BANK.tests).map((t,k)=>({id:'bank-'+k,title:t,qs:BANK.tests[t].map((q,i)=>({id:'bank:'+k+':'+i,s:'pce',q:q[0],o:q[1],a:q[2],e:q[3],note:q[4],bank:true}))}));
const DEV={pce:BANK.devProf.map(d=>Object.assign({s:'pce',kind:'dev'},d)).concat(PCE.dev.map(d=>Object.assign({s:'pce',kind:'dev'},d))),psi:PSI.cases.map(d=>Object.assign({s:'psi',kind:'case'},d)),ama:AMA.cases.slice().sort((a,b)=>b.ch-a.ch).map(d=>Object.assign({s:'ama',kind:'case'},d)),dci:DCI.dev.slice().sort((a,b)=>b.ch-a.ch).map(d=>Object.assign({s:'dci',kind:'case'},d))};
if(window.ESQ){ESQ.ama=AMA.esq;ESQ.dci=DCI.esq;}
const CHEAT={dci:DCI.cheat,ama:AMA.cheat,pce:PCE.cheat,psi:PSI.cheat,joel:D.sfpgTips.joel,ariana:D.sfpgTips.ariana};

/* ================= ESTADO ================= */
const KEY='almstudy:v1';
function blank(){return {v:1,user:null,room:ROOM_DEFAULT,cards:{},qs:{},dev:{},exams:[],xp:0,days:{},sfpgMode:'junto',pomo:25,u:Date.now()}}
let ST;
try{ST=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){ST=blank()}
if(ST.user&&!ST.user.uid) ST.user.uid=SYNC.keyOf(ST.user.name); // perfiles antiguos: mismo identificador que antes
let saveT=null;
function save(){
  ST.u=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}
  clearTimeout(saveT);saveT=setTimeout(()=>{if(ST.user) SYNC.publishProgress();},800);
}
const noOpo=o=>{const r={};for(const k in o)if(k.slice(0,4)!=='opo:')r[k]=o[k];return r};
function progressPayload(){return {cards:noOpo(ST.cards),qs:noOpo(ST.qs),dev:ST.dev,exams:ST.exams.slice(-60),xp:ST.xp,days:ST.days,u:ST.u}}
function boardPayload(){return {uid:ST.user.uid,dev:ST.user.alias||'',name:ST.user.name,xp:ST.xp,streak:streak(),m:{sfpg:mastery('sfpg'),pce:mastery('pce'),psi:mastery('psi'),ama:mastery('ama'),dci:mastery('dci')},ts:Date.now()}}
function mergeMap(a,b){const o=Object.assign({},a);for(const k in b){if(!o[k]||(b[k].u||0)>(o[k].u||0))o[k]=b[k]}return o}
function mergeRemote(r){
  if(!r||typeof r!=='object'||PROBING)return;
  const before=JSON.stringify([ST.cards,ST.qs,ST.dev,ST.xp]);
  ST.cards=mergeMap(ST.cards,r.cards||{});ST.qs=mergeMap(ST.qs,r.qs||{});ST.dev=mergeMap(ST.dev,r.dev||{});
  const seen=new Set(ST.exams.map(e=>e.t));(r.exams||[]).forEach(e=>{if(!seen.has(e.t))ST.exams.push(e)});ST.exams.sort((a,b)=>a.t-b.t);
  ST.xp=Math.max(ST.xp||0,r.xp||0);
  for(const d in (r.days||{})) ST.days[d]=Math.max(ST.days[d]||0,r.days[d]);
  if(JSON.stringify([ST.cards,ST.qs,ST.dev,ST.xp])!==before){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){};
    // Solo repintamos la portada (sin mover el scroll); en el resto de pantallas no interrumpimos.
    const [r0]=route();if(!busy()&&r0==='hoy'&&!document.querySelector('.modal')){const y=window.scrollY;render();window.scrollTo(0,y)}}
}
function addXP(n){ST.xp=(ST.xp||0)+n;ST.days[today()]=(ST.days[today()]||0)+n;}
function streak(){let n=0;let d=new Date();if(!ST.days[today()])d=new Date(Date.now()-DAY);
  while(ST.days[d.toISOString().slice(0,10)]){n++;d=new Date(d.getTime()-DAY)}return n}

/* ================= REPASO ESPACIADO ================= */
function daysLeft(s){if(!SUBJ[s])return 120;return Math.ceil((new Date(SUBJ[s].date)-Date.now())/DAY)}
function grade(card,g){
  const now=Date.now();const c=ST.cards[card.id]||{i:0,e:2.5,r:0,l:0};
  const cap=Math.max(1,Math.floor(daysLeft(card.s)/2));
  if(g===1){c.i=0;c.l=(c.l||0)+1;c.r=0;c.e=Math.max(1.3,c.e-.2);c.d=now+60e3;}
  else if(g===2){c.e=Math.max(1.3,c.e-.15);c.i=c.r?Math.max(1,c.i*1.2):0;c.d=c.i?now+Math.min(c.i,cap)*DAY:now+6*60e3;c.r++;}
  else if(g===3){c.i=c.r===0?0:c.r===1?1:Math.max(1,c.i*c.e);c.d=c.i?now+Math.min(c.i,cap)*DAY:now+10*60e3;c.r++;}
  else {c.e+=.15;c.i=c.r===0?1:Math.max(2,c.i*c.e*1.3);c.d=now+Math.min(c.i,cap)*DAY;c.r++;}
  c.u=now;ST.cards[card.id]=c;addXP(g===1?1:2);save();
}
const cardKnown=c=>{const s=ST.cards[c.id];return s&&s.r>0&&s.i>=1};
const cardDue=c=>{const s=ST.cards[c.id];return !s||s.d<=Date.now()};
function cardsFor(s,part){
  if(s==='sfpg'){const m=part||ST.sfpgMode;return m==='joel'?CARDS.joel:m==='ariana'?CARDS.ariana:CARDS.joel.concat(CARDS.ariana)}
  return CARDS[s];
}
function questionsFor(s,part){
  if(s==='sfpg'){const m=part||ST.sfpgMode;return m==='joel'?allQ('joel'):m==='ariana'?allQ('ariana'):allQ('joel').concat(allQ('ariana'))}
  if(s==='pce') return allQ('pce').concat(allQ('pcebank'));
  return allQ(s);
}
function recordQ(q,ok){const r=ST.qs[q.id]||{r:0,w:0};ok?r.r++:r.w++;r.last=ok?1:0;r.t=Date.now();r.u=Date.now();ST.qs[q.id]=r;addXP(ok?3:1);}
const qFailed=q=>{const r=ST.qs[q.id];return r&&r.last===0};
function mastery(s,part){
  const cs=cardsFor(s,part),qs=questionsFor(s,part);
  const ck=cs.length?cs.filter(cardKnown).length/cs.length:0;
  const qk=qs.length?qs.filter(q=>{const r=ST.qs[q.id];return r&&r.last===1}).length/qs.length:0;
  let dv=1,w=[.45,.55,0];
  if(DEV[s]){const ds=DEV[s];dv=ds.reduce((a,d)=>a+((ST.dev[d.id]&&ST.dev[d.id].score)||0),0)/ds.length;w=[.35,.45,.2];}
  return Math.round((ck*w[0]+qk*w[1]+dv*w[2])*100);
}
function testDone(t){const n=t.qs.filter(q=>ST.qs[q.id]).length;const ok=t.qs.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length;return {n,ok,total:t.qs.length}}

/* ================= ROUTER ================= */
let VIEW=null;const busy=()=>VIEW&&VIEW.busy;
function go(h){goTo(h)}
function reroute(){if(VIEW&&VIEW.cleanup)VIEW.cleanup();VIEW=null;render()}
window.addEventListener('hashchange',reroute);
// Si el enlace apunta a la misma dirección en la que ya estás, el navegador no dispara hashchange: lo forzamos.
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;
  if(a.getAttribute('href')===location.hash){e.preventDefault();reroute();}});
function goTo(h){if(location.hash===h)reroute();else location.hash=h}
function route(){const h=location.hash.replace(/^#\/?/,'')||'hoy';return h.split('/')}
const NAV=[['hoy','Hoy','★'],['sfpg','SFPG','◆'],['pce','PCE','▲'],['psi','Psico','●'],['ama','Amalia','■'],['dci','Diseño','✦'],['opo','Opos','⚑'],['grupo','Grupo','◎'],['datos','Datos','⇅']];
function shell(active,html){
  const navItems=NAV.map(([k,l,i])=>`<a href="#/${k}" ${active===k?'aria-current="page"':''}><span class="ic" aria-hidden="true">${i}</span>${l}</a>`).join('');
  const mobileItems=NAV.filter(n=>n[0]!=='datos').map(([k,l,i])=>`<a href="#/${k}" ${active===k?'aria-current="page"':''}><span class="ic" aria-hidden="true">${i}</span>${l}</a>`).join('');
  const st=SYNC.state;const dot=st.status==='on'?'on':st.status==='try'?'try':'';
  const online=SYNC.online().length;
  return `<div class="app">
   <nav class="rail" aria-label="Principal"><div class="brand">Almudena<br>Study<small>Máster de Profesorado · Unizar</small></div>
     <div class="nav">${navItems}</div>
     <div class="sync"><span class="dot ${dot}"></span>${st.status==='on'?`Sincronizado · ${online} en línea`:st.status==='try'?'Conectando…':'Sin sincronizar'}</div></nav>
   <main id="main"><div class="mobile-top"><div class="brand">Almudena Study</div><a href="#/datos" class="pill"><span class="dot ${dot}"></span>${online} en línea</a></div>${html}</main>
   <nav class="mobile-nav" aria-label="Principal">${mobileItems}</nav></div>`;
}
function render(){
  if(!unlocked()){renderLock();return}
  if(!ST.user||!sessionOK()){renderWelcome();return}
  const [r,a,b]=route();
  SYNC.setWhere(({hoy:'Inicio',grupo:'Grupo',datos:'Datos',opo:'Estudiando'})[r]||(SUBJ[r]?SUBJ[r].short:r));
  if(r==='hoy') return viewHoy();
  if(r==='opo') return viewOpo(a||'dia');
  if(SUBJ[r]) return viewSubject(r,a||'tarjetas');
  if(r==='grupo') return viewGrupo();
  if(r==='datos') return viewDatos();
  if(r==='sesion') return viewSession();
  go('#/hoy');
}
function mount(html){document.getElementById('root').innerHTML=html;window.scrollTo(0,0)}

/* ================= BIENVENIDA / ¿QUIÉN ERES? ================= */
// Se pregunta cada vez que se abre la app (no al recargar la misma pestaña). Nunca borra datos.
const SKEY='alm:who';let PROBING=false;
function sessionOK(){try{return sessionStorage.getItem(SKEY)===(ST.user&&ST.user.uid)}catch(e){return true}}
function markSession(){try{sessionStorage.setItem(SKEY,ST.user.uid)}catch(e){}}
const newUid=()=>'u'+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
const PSTASH='almstudy:p:';
// Guarda el progreso del perfil actual aparte y carga el del otro perfil (si existe). No se pierde nada.
function switchProfile(user){
  const old=ST.user;
  if(old&&old.uid&&old.uid!==user.uid){
    try{localStorage.setItem(PSTASH+old.uid,JSON.stringify(ST))}catch(e){}
    let prev=null;try{prev=JSON.parse(localStorage.getItem(PSTASH+user.uid)||'null')}catch(e){}
    const keep={room:ST.room,pomo:ST.pomo,sfpgMode:ST.sfpgMode};
    ST=Object.assign(blank(),prev||{},keep);
  }
  ST.user=user;
}
function sameName(name,uid){const k=SYNC.keyOf(name);return Object.entries(SYNC.state.board).filter(([id,b])=>id!==uid&&SYNC.keyOf(b.name)===k).map(([id,b])=>Object.assign({id},b))}
async function renderWelcome(msg,prefill){
  const dev=await SYNC.detectDevice();const u=ST.user;
  const root=document.getElementById('root');
  root.innerHTML=`<div class="modal" role="dialog" aria-labelledby="wt"><form class="box who" id="wf">
  <h2 id="wt">${u?`¿Eres ${esc(u.name)}?`:'Hola. ¿Quién va a estudiar?'}</h2>
  ${u?`<p class="muted" style="margin-top:0">Lo preguntamos cada vez que entras para no mezclar el progreso de dos personas. Tus datos de este dispositivo se quedan tal cual.</p>
   <button class="btn dark big" type="button" id="same">Sí, soy ${esc(u.name)}</button>
   <p class="small muted" style="text-align:center;margin:10px 0 2px">en ${esc(u.alias||dev.auto)}</p>
   <details class="other"${msg?' open':''}><summary>No, soy otra persona o quiero cambiar el dispositivo</summary>`:`<p class="muted">Tu nombre identifica tu progreso en la sala. Si lo pones igual en el móvil y en el portátil, se sincroniza solo.</p>`}
  <label class="field"><span>Tu nombre</span><input name="name" value="${esc(prefill||(u?u.name:''))}" placeholder="Almudena" required maxlength="30" autocomplete="name"></label>
  <label class="field"><span>Nombre de este dispositivo</span><input name="alias" value="${esc(u&&u.alias?u.alias:dev.auto)}" maxlength="40"></label>
  <p class="small muted">Detectado: ${esc(dev.auto)}. Cámbialo si quieres que salga otro nombre en el registro de conexiones.</p>
  ${msg?`<p class="tip warn" role="alert">${msg}</p>`:''}
  <button class="btn ${u?'':'dark'}" type="submit">${u?'Entrar con estos datos':'Empezar'}</button>${u?'</details>':''}</form></div>`;
  const same=$('#same');
  if(same) same.onclick=()=>{same.disabled=true;markSession();ST.user.alias=ST.user.alias||dev.auto;save();
    if(!SYNC.state.me) startSync(); else SYNC.refresh();toast('Pidiendo tu progreso a la sala…');render();};
  $('#wf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
    chooseIdentity((f.get('name')||'').trim()||'Almudena',(f.get('alias')||'').trim()||dev.auto)};
}
async function chooseIdentity(name,alias){
  const old=ST.user;const sameAsBefore=old&&SYNC.keyOf(old.name)===SYNC.keyOf(name);
  const uid=sameAsBefore?old.uid:newUid();
  document.getElementById('root').innerHTML=`<div class="modal"><div class="box who"><h2>Comprobando la sala…</h2><p class="muted">Miramos si ya hay alguien con el nombre «${esc(name)}» en otro dispositivo.</p></div></div>`;
  // Nos conectamos (o reconectamos) para ver quién hay en la sala antes de subir nada.
  PROBING=true;
  const probe={name,alias,uid,deviceId:(old&&old.deviceId)||Math.random().toString(36).slice(2,10)};
  if(SYNC.state.me) SYNC.reconnect(Object.assign({},probe),ST.room); else {SYNC.state.onProgress=r=>mergeRemote(r);SYNC.state.getPayload=()=>PROBING||!ST.user?null:[progressPayload(),boardPayload()];SYNC.subscribe(onSync);SYNC.connect(Object.assign({},probe),ST.room);}
  const online=await SYNC.whenSettled(6000);
  const dup=online?sameName(name,uid):[];
  if(!dup.length) return finishIdentity(probe);
  const d=dup.sort((a,b)=>(b.ts||0)-(a.ts||0))[0];
  document.getElementById('root').innerHTML=`<div class="modal" role="dialog" aria-labelledby="dt"><div class="box who">
   <h2 id="dt">Ya hay un «${esc(d.name)}» en la sala</h2>
   <p>Última actividad ${d.ts?ago(d.ts):'hace un tiempo'}${d.dev?` desde <b>${esc(d.dev)}</b>`:''}, con ${d.xp||0} puntos. ¿Eres tú en otro dispositivo?</p>
   <div class="stack" style="gap:10px"><button class="btn dark big" id="me">Sí, soy yo: juntar mi progreso</button>
   <button class="btn big" id="notme">No, soy otra persona</button></div>
   <p class="small muted">Si juntas, se suman las tarjetas y tests de los dos dispositivos; no se borra nada.</p></div></div>`;
  $('#me').onclick=()=>finishIdentity(Object.assign(probe,{uid:d.id}),true);
  $('#notme').onclick=()=>{PROBING=false;renderWelcome(`El nombre «${esc(name)}» ya lo usa otra persona. Añade tu apellido o una inicial, por ejemplo «${esc(name)} ${esc((alias||'X')[0].toUpperCase())}.».`,name+' ');};
}
function finishIdentity(user,merge){
  const old=ST.user;PROBING=false;
  // Si el nombre es el mismo que tenía este dispositivo, lo local es suyo y se mezcla con la sala.
  // Si es otra persona, lo de antes se guarda aparte (no se borra) y se carga lo suyo.
  if(!old||SYNC.keyOf(old.name)===SYNC.keyOf(user.name)) ST.user=user;
  else switchProfile(user);
  markSession();save();
  SYNC.reconnect(Object.assign({},ST.user),ST.room);
  toast(merge?'Progreso unido':'Hola, '+ST.user.name);render();
}

/* ================= HOY ================= */
function nextExam(){return Object.values(SUBJ).filter(s=>daysLeft(s.id)>=0).sort((a,b)=>new Date(a.date)-new Date(b.date))[0]}
function ticket(s){
  const d=daysLeft(s.id);const m=mastery(s.id);const date=new Date(s.date);
  const ds=date.toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'short'});
  return `<a class="ticket ${d<0?'past':''}" href="#/${s.id}" style="--c:${s.c}">
   <div class="top"><span class="date">${ds}, ${s.time||'9:00'}</span><span class="code">${s.code}</span></div>
   <div class="body"><div class="days">${d<0?'✓':d}<small>${d<0?'hecho':d===1?'día':'días'}</small></div>
   <div class="name">${esc(s.name)}</div>
   <div><div class="bar" style="--c:${s.c}"><i style="width:${m}%"></i></div><div class="barlbl"><span>Dominio</span><span>${m}%</span></div></div></div></a>`;
}
function viewHoy(){
  const ne=nextExam();const st=streak();
  const due=Object.keys(SUBJ).map(k=>({k,n:cardsFor(k,'junto').filter(cardDue).length,f:questionsFor(k,'junto').filter(qFailed).length}));
  const last14=[...Array(14)].map((_,i)=>new Date(Date.now()-(13-i)*DAY).toISOString().slice(0,10));
  const h=new Date().getHours();const hi=h<13?'Buenos días':h<21?'Buenas tardes':'Buenas noches';
  mount(shell('hoy',`
   <section class="hero">
     <div><h1 class="hello">${hi}, ${esc(ST.user.name)}.</h1>
     <p class="lead">${ne?`El próximo examen es <b>${esc(ne.short)}</b> ${daysLeft(ne.id)===0?'hoy':daysLeft(ne.id)===1?'mañana':'en '+daysLeft(ne.id)+' días'}. Pulsa el botón negro y la app decide por ti qué toca.`:(()=>{try{if(opoOpen()&&opoDays('uz')>=0){const d=opoDays('uz');return `Tu próximo examen es la <b>oposición de Unizar</b> ${d===0?'hoy':d===1?'mañana':'en '+d+' días'}. Tu test de hoy está en Opos → Plan de cada día.`}}catch(e){}return 'Exámenes del máster terminados.'})()}</p></div>
     <button class="go" id="go"><span class="mins">unos 15 min</span><b>Estudiar ahora</b><span>Tarjetas que tocan, tus fallos y preguntas nuevas, mezclado.</span></button>
   </section>
   <div class="tickets">${(()=>{try{if(!opoOpen()||!OP)return '';const d=opoDays('uz');if(d===null||d<0)return '';const P=planSt();const t=lday();const td=OPLAN.days.find(x=>x[0]===t);return `<a class="ticket" href="#/opo/dia" style="--c:var(--opo)"><div class="top"><span class="date">sáb 23 ene, 10:30</span><span class="code">OPO</span></div><div class="body"><div class="days">${d}<small>${d===1?'día':'días'}</small></div><div class="name">Oposición Unizar</div><div class="barlbl"><span>${td?(P[t]&&P[t].done?'Test de hoy hecho ✓':'Te toca: '+esc(td[3])):''}</span></div></div></a>`}catch(e){return ''}})()}${['sfpg','pce','psi','ama','dci'].map(k=>ticket(SUBJ[k])).join('')}</div>
   <div class="grid2">
     <div class="box"><h3>Lo pendiente</h3><ul class="list">
       ${due.map(d=>`<li class="row" style="justify-content:space-between"><span><b>${SUBJ[d.k].short}</b> · ${d.n} tarjetas por repasar${d.f?` · ${d.f} fallos`:''}</span><a class="btn" href="#/${d.k}">Abrir</a></li>`).join('')}
     </ul></div>
     <div class="box"><h3>Racha: ${st} ${st===1?'día':'días'} · ${ST.xp||0} puntos</h3>
       <div class="streak" aria-label="Últimos 14 días">${last14.map(d=>`<i class="${ST.days[d]?'on':''} ${d===today()?'today':''}" title="${d}"></i>`).join('')}</div>
       <p class="small muted" style="margin-top:12px">Con 15 minutos al día basta para no perder la racha. Mejor poco y cada día que una panzada la víspera.</p>
       <div class="row"><button class="btn y" id="pomo">Pomodoro de ${ST.pomo} min</button></div></div>
   </div>
   <div class="sec"><h2>Cómo estudia esta app</h2></div>
   <div class="grid2">${methodBoxes()}</div>`));
  $('#go').onclick=()=>go('#/sesion');$('#pomo').onclick=()=>Pomo.start();
}
function methodBoxes(){
  const m=[
   ['var(--pce)','↻','Repaso espaciado','Cada tarjeta vuelve justo cuando estás a punto de olvidarla. Tú solo dices si te la sabías. Es el método con más evidencia para memorizar.'],
   ['var(--psi)','?','Recuperar, no releer','Contestar de memoria fija mucho más que subrayar o releer (efecto de examinarse, Tema 5 de Psico).'],
   ['var(--ariana)','⇄','Mezclar temas','Las sesiones intercalan asignaturas y temas: cuesta un poco más y se aprende más (práctica intercalada).'],
   ['var(--joel)','✎','Escribir y comparar','En desarrollo: escribes lo que recuerdas, lo comparas con la respuesta modelo y marcas lo que te faltó.']];
  return m.map(([c,i,t,d])=>`<div class="box method" style="--c:${c}"><div class="ico" aria-hidden="true">${i}</div><div><h3>${t}</h3><p style="margin:0">${d}</p></div></div>`).join('');
}

/* ================= SESIÓN "ESTUDIAR AHORA" ================= */
function buildSession(){
  const order=Object.keys(SUBJ).filter(k=>daysLeft(k)>=0).sort((a,b)=>daysLeft(a)-daysLeft(b));
  if(!order.length) order.push('sfpg','pce','psi');
  const weights=order.map((k,i)=>i===0?.6:.2);
  const items=[];
  order.forEach((k,i)=>{
    const nCards=Math.round(12*weights[i]/.6*(i===0?1:.6));const nQ=Math.round(10*weights[i]/.6*(i===0?1:.6));
    const cs=cardsFor(k,'junto');
    const dueC=shuffle(cs.filter(c=>ST.cards[c.id]&&cardDue(c)));const newC=cs.filter(c=>!ST.cards[c.id]);
    dueC.concat(newC).slice(0,nCards).forEach(c=>items.push({type:'card',x:c}));
    const qs=questionsFor(k,'junto');
    const fails=shuffle(qs.filter(qFailed));const unseen=shuffle(qs.filter(q=>!ST.qs[q.id]));const rest=shuffle(qs);
    const pick=[];[fails,unseen,rest].forEach(arr=>arr.forEach(q=>{if(pick.length<nQ&&!pick.includes(q))pick.push(q)}));
    pick.forEach(q=>items.push({type:'q',x:q}));
  });
  return shuffle(items);
}
function viewSession(){
  const items=buildSession();let i=0,ok=0,flipped=false,answered=null;
  VIEW={busy:true};
  const draw=()=>{
    if(i>=items.length){VIEW.busy=false;SYNC.event({type:'session',n:items.length});
      mount(shell('hoy',`<div class="stage"><div class="box result"><p class="bignum">✓</p><h2>Sesión terminada</h2><p class="lead" style="margin:10px auto">${items.length} pasos, ${ok} preguntas acertadas. Mañana te esperan las que han salido regular.</p><div class="row" style="justify-content:center;margin-top:18px"><button class="btn dark" id="again">Otra ronda</button><a class="btn" href="#/hoy">Volver a hoy</a></div></div></div>`));
      $('#again').onclick=()=>{VIEW=null;viewSession()};return;}
    const it=items[i];const s=SUBJ[it.x.s];
    const head=`<div class="progress-top"><a href="#/hoy" class="btn">Salir</a><div style="flex:1"><div class="bar w" style="--c:#000"><i style="width:${i/items.length*100}%"></i></div></div><b>${i+1}/${items.length}</b></div>`;
    if(it.type==='card'){
      mount(shell('hoy',`<div class="stage">${head}${cardHTML(it.x,flipped)}<div id="gr"></div></div>`));
      bindCard(it.x,()=>{flipped=false;i++;draw()});
    } else {
      mount(shell('hoy',`<div class="stage">${head}<div class="qcard" style="border-top:12px solid ${s.c}">${qHTML(it.x,answered)}</div>${answered!==null?`<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn dark" id="nx">Siguiente</button></div>`:''}</div>`));
      if(answered===null) bindOpts(k=>{answered=k;const good=k===it.x.a;if(good)ok++;recordQ(it.x,good);save();draw()});
      else {$('#nx').onclick=()=>{answered=null;i++;draw()};$('#nx').focus();}
    }
  };
  draw();
}

/* ---- piezas reutilizables ---- */
function fmtX(t){return esc(t).replace(/(Ejemplo( aragonés| de [a-zá-ú]+)?:|Truco:|Ojo( técnico| trampa)?:|Trampa( típica)?:|Por qué:|Regla:)/g,'<b class="k">$1</b>')}
function cardHTML(c,flipped){
  const s=SUBJ[c.s]||{c:'var(--opo)'};const col=c.part==='joel'?'var(--joel)':c.part==='ariana'?'var(--ariana)':s.c;
  return `<div class="fc ${flipped?'flip':''}" id="fc" role="button" tabindex="0" aria-label="Tarjeta. Pulsa para darle la vuelta" style="--c:${col}">
    <div class="fc-inner"><div class="face front"><span class="tag">${esc(c.tag)}</span><div class="q">${esc(c.f)}</div><span class="hint">Piensa la respuesta y toca para ver</span></div>
    <div class="face back"><span class="tag">${esc(c.tag)}</span><div class="a">${esc(c.b).replace(/\n/g,'<br>')}</div>${c.x?`<div class="xpl"><b>Explicado fácil</b><p>${fmtX(c.x)}</p></div>`:''}${c.ej?`<div class="xpl ej"><b>Ejemplo</b><p>${esc(c.ej)}</p></div>`:''}</div></div></div>`;
}
function bindCard(c,next){
  const fc=$('#fc');let flipped=false;
  const showGrades=()=>{$('#gr').innerHTML=`<div class="grades" role="group" aria-label="¿Te la sabías?">
    <button class="g1" data-g="1">Ni idea<small>vuelve en 1 min</small></button><button class="g2" data-g="2">Me costó<small>pronto</small></button>
    <button class="g3" data-g="3">Bien<small>más tarde</small></button><button class="g4" data-g="4">Fácil<small>en días</small></button></div>`;
    $('#gr').querySelectorAll('button').forEach(b=>b.onclick=()=>{grade(c,+b.dataset.g);next()});};
  const flip=()=>{if(flipped)return;flipped=true;fc.classList.add('flip');showGrades();};
  fc.onclick=flip;fc.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
  VIEW.key=e=>{if(!flipped&&(e.key===' '||e.key==='Enter')){e.preventDefault();flip()}else if(flipped&&/^[1-4]$/.test(e.key)){grade(c,+e.key);next()}};
}
function qHTML(q,answered,examMode,sel){
  const L='abcd';
  const opts=q.o.map((o,k)=>{
    let cls='';if(answered!==null&&answered!==undefined&&!examMode){if(k===q.a)cls='right';else if(k===answered)cls='wrong';}
    if(examMode&&sel===k)cls='sel';
    return `<button class="opt ${cls}" data-k="${k}" ${answered!==null&&answered!==undefined&&!examMode?'disabled':''}><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`;}).join('');
  let ex='';
  if(answered!==null&&answered!==undefined&&!examMode){const good=answered===q.a;
    ex=`<div class="expl ${good?'ok':'ko'}" role="status"><b>${good?'¡Bien!':'Era la '+L[q.a]+'.'}</b> ${esc(q.e||'')}${q.note?`<p class="small" style="margin:8px 0 0"><b class="k">Ojo</b> ${esc(q.note)}</p>`:''}</div>`;}
  const tag=q.part==='joel'?'Joel':q.part==='ariana'?'Ariana':(SUBJ[q.s]?SUBJ[q.s].short:(OP&&OP.blocks[q.blk]?OP.blocks[q.blk].t:'Opos'));
  return `<div class="row"><span class="pill">${tag}</span>${q.real?'<span class="real">Pregunta real</span>':''}${q.bank?'<span class="real">Exámenes anteriores</span>':''}${q.src?`<span class="real">De la ${q.src==='Extra'?'Individual extra':q.src}</span>`:''}${qFailed(q)&&(answered===null||answered===undefined)?'<span class="pill" style="background:#FFC2BD">La fallaste</span>':''}</div>
   ${q.gen?'<p class="small muted" style="margin:12px 0 -8px">¿Qué opción explica bien esto?</p>':''}<p class="qtext">${esc(q.q)}</p><div class="opts">${opts}</div>${ex}`;
}
function bindOpts(cb){
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>cb(+b.dataset.k));
  VIEW.key=e=>{const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&document.querySelectorAll('.opt')[k])cb(k)};
}
document.addEventListener('keydown',e=>{if(VIEW&&VIEW.key&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))VIEW.key(e)});

/* ================= ASIGNATURA ================= */
function viewSubject(s,tab){
  const S=SUBJ[s];const d=daysLeft(s);
  const tabs=[['tarjetas','Tarjetas'],['tests','Tests'],...(s==='psi'&&JR?[['practicas','Prácticas de Juan Ramón']]:[]),...(['psi','ama','dci'].includes(s)?[['videos','Vídeos con las chicas']]:[]),...(s==='pce'?[['posibles','Posibles preguntas'],['casos','Casos prácticos']]:[]),...(DEV[s]?[['desarrollo',s==='pce'?'Desarrollo':s==='dci'?'Preguntas de desarrollo':'Casos prácticos']]:[]),...(window.ESQ&&ESQ[s]?[['esquemas','Esquemas']]:[]),['examen','Simulacro de examen'],['chuleta','Chuleta']];
  if(!tabs.find(t=>t[0]===tab)) tab='tarjetas';
  const partSel=s==='sfpg'?`<div class="chips" role="group" aria-label="Parte" style="margin-top:14px">${[['joel','Parte de Joel'],['ariana','Parte de Ariana'],['junto','Las dos juntas']].map(([k,l])=>`<button class="chip" data-mode="${k}" aria-pressed="${ST.sfpgMode===k}">${l}</button>`).join('')}</div>`:'';
  const col=s==='sfpg'?(ST.sfpgMode==='joel'?'var(--joel)':ST.sfpgMode==='ariana'?'var(--ariana)':S.c):S.c;
  const examInfo={sfpg:'Test de 20 preguntas, 4 opciones; cada error resta ⅓.',pce:'Medio test y medio desarrollo: dan 3 preguntas de desarrollo y eliges una.',psi:'Test de 22 preguntas con 3 opciones (el error resta 0,5) y casos prácticos.',dci:(window.DCI?DCI.info:''),ama:'Verdadero o falso, test de 4 alternativas y casos prácticos parecidos a los de clase. Hay que aplicar los conceptos a situaciones reales y saber qué autor va con cada uno. Usa lenguaje no sexista.'}[s];
  let body='';
  if(tab==='tarjetas') body=tabCards(s);
  if(tab==='tests') body=tabTests(s);
  if(tab==='desarrollo') body=tabDev(s);
  if(tab==='examen') body=tabExam(s);
  if(tab==='chuleta') body=tabCheat(s);
  if(tab==='posibles') body=tabPosibles();
  if(tab==='casos') body=tabCasos();
  if(tab==='esquemas') body=tabEsquemas(s);
  if(tab==='practicas') body=tabJR(s);
  if(tab==='videos') body=tabVideos(s);
  mount(shell(s,`<header class="subhead" style="--c:${col}"><h1>${esc(S.name)}</h1>
   <div class="meta"><span class="pill ink">${d<0?'Examen hecho':d===0?'Examen hoy':d===1?'Examen mañana, '+(S.time||'9:00'):`Examen en ${d} días`}</span><span class="pill">${new Date(S.date).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</span><span class="pill">Dominio ${mastery(s)}%</span></div>
   <p style="margin:12px 0 0;max-width:60ch">${examInfo}</p>${partSel}</header>
   <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${k===tab}" data-tab="${k}">${l}</button>`).join('')}</div>
   <div id="tabbody">${body}</div>`));
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(`#/${s}/${b.dataset.tab}`));
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{ST.sfpgMode=b.dataset.mode;save();render()});
  bindTab(s,tab);
}
function tabCards(s){
  const cs=cardsFor(s);const due=cs.filter(cardDue);const known=cs.filter(cardKnown).length;
  const tags=[...new Set(cs.map(c=>c.tag.split(' · ')[0]==='Joel'||c.tag.split(' · ')[0]==='Ariana'?c.tag:c.tag.replace(/ P\d+$/,'')))];
  return `<div class="grid2"><div class="box"><h3>${due.length} tarjetas para hoy</h3><p class="muted" style="margin-top:0">${known} de ${cs.length} ya están en la memoria larga.</p>
    <div class="bar" style="--c:${SUBJ[s].c}"><i style="width:${cs.length?known/cs.length*100:0}%"></i></div>
    <div class="row" style="margin-top:16px"><button class="btn dark" id="cardsgo" ${due.length?'':'disabled'}>Repasar ${Math.min(due.length,20)} tarjetas</button><button class="btn" id="cardsall">Repasar todas mezcladas</button></div></div>
    <div class="box"><h3>Cómo funciona</h3><p style="margin:0">Lee la pregunta, di la respuesta en voz alta o en tu cabeza y toca la tarjeta. Luego elige cuánto te costó: la app la volverá a enseñar en el momento justo. Teclado: espacio para girar, 1-4 para puntuar.</p></div></div>
    <div class="sec"><h2>Por bloques</h2></div><div class="tiles">${tags.map(t=>{const sub=cs.filter(c=>c.tag===t||c.tag.replace(/ P\d+$/,'')===t);const k=sub.filter(cardKnown).length;
      return `<button class="tile" data-tag="${esc(t)}"><span class="t">${esc(t)}</span><span class="n">${sub.length} tarjetas · ${sub.filter(cardDue).length} pendientes</span><div class="bar" style="--c:${SUBJ[s].c}"><i style="width:${k/sub.length*100}%"></i></div></button>`}).join('')}</div>`;
}
function tabTests(s){
  const groups=s==='sfpg'?(ST.sfpgMode==='junto'?['joel','ariana']:[ST.sfpgMode]):[s];
  const fails=questionsFor(s).filter(qFailed);
  const allqs=groups.flatMap(g=>TESTS[g].flatMap(t=>t.qs));const done=allqs.filter(q=>ST.qs[q.id]).length;const okk=allqs.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length;
  let html=`<div class="box" style="margin-bottom:18px"><h3>Llevas ${done} de ${allqs.length} preguntas hechas</h3><p class="muted" style="margin-top:0">${okk} bien a la primera o tras repasarlas. Si haces todos los tests de esta página, has pasado por todo el temario.</p><div class="bar" style="--c:${SUBJ[s].c}"><i style="width:${allqs.length?done/allqs.length*100:0}%"></i></div></div>
  <div class="tiles"><button class="tile feature" data-special="fails" ${fails.length?'':'disabled'}><span class="t">Mis fallos</span><span class="n">${fails.length} preguntas que fallaste la última vez</span></button>
    <button class="tile feature" data-special="mix"><span class="t">Mezcla aleatoria</span><span class="n">15 preguntas de todos los temas, con corrección al momento</span></button>
    <button class="tile feature" data-special="cards"><span class="t">Test de todas las tarjetas</span><span class="n">${cardsFor(s).length} preguntas: cada tarjeta convertida en pregunta de opciones</span></button></div>`;
  groups.forEach(g=>{
    const label=g==='joel'?'Parte de Joel · psicología social':g==='ariana'?'Parte de Ariana · sociología (temario de Nacho)':'Tests por tema';
    html+=`<div class="sec"><h2>${label}</h2></div><div class="tiles">${TESTS[g].map(t=>{const d=testDone(t);
      return `<button class="tile" data-test="${t.id}"><span class="t">${esc(t.title)}</span><span class="n">${t.qs.length} preguntas · ${d.n?`${d.ok} bien de ${d.n} hechas`:'sin empezar'}</span><div class="bar" style="--c:${g==='joel'?'var(--joel)':g==='ariana'?'var(--ariana)':SUBJ[s].c}"><i style="width:${d.ok/d.total*100}%"></i></div></button>`}).join('')}</div>`;
  });
  return html;
}
function tabDev(s){
  const ds=DEV[s];
  const intro=s==='dci'?'Preguntas de desarrollo con la respuesta sacada solo de tus apuntes, ordenadas por la probabilidad que les doy según lo que marcan los apuntes (pregunta de examen, pregunta típica, media página…). Cita siempre la ley. Escribe, compara y marca lo que cubriste.':s==='ama'?'Los casos de clase de Amalia resueltos y los dos ejemplos que dio del examen, ordenados por la probabilidad que les doy de salir. Para cada uno: datos, lo que no podemos suponer, concepto con su autor y qué harías. Escribe, compara y marca lo que cubriste.':s==='pce'?'En el examen dan 3 preguntas y eliges una. Aquí tienes los 6 simulacros del Gran Premio con su respuesta modelo y 2 extra. Escribe de memoria, compara y marca lo que te faltó.':'El práctico vale hasta 3,5 y son 2 casos del mismo valor. Escribe tu respuesta, compárala con el modelo y marca lo que has cubierto.';
  return `<p class="lead" style="margin:0 0 18px">${intro}</p><div class="tiles">${ds.map(d=>{const st=ST.dev[d.id];
    return `<button class="tile" data-dev="${d.id}"><span class="row" style="gap:6px"><span class="pill" style="align-self:flex-start">${esc(d.tag||(d.id.startsWith('x')?'Pregunta extra':'Simulacro '+d.id[1]))}</span>${d.ch?`<span class="pill ink">${d.ch}% de que salga</span>`:''}</span><span class="t">${esc(d.title)}</span><span class="n">${st?`Última vez: ${Math.round(st.score*100)}% cubierto`:'Sin practicar'}</span><div class="bar" style="--c:${SUBJ[s].c}"><i style="width:${st?st.score*100:0}%"></i></div></button>`}).join('')}</div>`;
}
function tabExam(s){
  const E=SUBJ[s].exam;const hist=ST.exams.filter(e=>e.s===s).slice(-6).reverse();
  return `<div class="grid2"><div class="box"><h3>Simulacro como el de verdad</h3>
   <p style="margin-top:0">${E.n} preguntas al azar${s==='sfpg'?` de ${ST.sfpgMode==='joel'?'la parte de Joel':ST.sfpgMode==='ariana'?'la parte de Ariana':'las dos partes'}`:''}, sin corrección hasta el final. Puedes dejarlas en blanco.</p>
   <dl class="kv small"><dt>Nota</dt><dd>${esc(E.formula)}</dd><dt>Tiempo</dt><dd>${s==='psi'?'35 min':'30 min'} orientativo</dd></dl>
   <div class="row" style="margin-top:16px"><button class="btn dark" id="exgo">Empezar simulacro</button></div></div>
   <div class="box"><h3>Tus últimos simulacros</h3>${hist.length?`<ul class="list">${hist.map(e=>`<li class="row" style="justify-content:space-between"><span>${new Date(e.t).toLocaleDateString('es-ES',{day:'numeric',month:'short'})} ${e.mode&&e.mode!=='-'?'· '+e.mode:''} · ${e.a} bien, ${e.w} mal, ${e.b} en blanco</span><b style="font-size:20px">${fmt(e.score)}</b></li>`).join('')}</ul>`:`<div class="empty">Aún no has hecho ninguno. El primero sirve para saber dónde estás.</div>`}</div></div>
   ${s==='pce'?`<div class="box" style="margin-top:20px"><h3>Para la parte de desarrollo</h3><p style="margin:0">El formato exacto del test de PCE no viene en los apuntes: el simulacro usa 4 opciones y penalización de ⅓. Después del test, elige una de las preguntas de la pestaña Desarrollo y escríbela en 30-40 minutos.</p></div>`:''}`;
}
function tabCheat(s){
  if(s==='sfpg'){
    const parts=ST.sfpgMode==='junto'?['joel','ariana']:[ST.sfpgMode];
    return parts.map(p=>`<div class="box" style="margin-bottom:20px;border-top:12px solid ${p==='joel'?'var(--joel)':'var(--ariana)'}"><h3>${p==='joel'?'Joel · trucos para memorizar':'Ariana · el cubo resuelto'}</h3><ul class="list">${CHEAT[p].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')
     +`<div class="box ink"><h3>La frase comodín de Nacho</h3><p style="margin:0">La escuela puede reproducir las desigualdades, pero también es una de las herramientas más poderosas para la inclusión, la equidad y la transformación social.</p></div>`;
  }
  return `<div class="box"><h3>Léela justo antes de entrar</h3><ul class="list">${CHEAT[s].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`;
}
/* ---- Posibles preguntas (PCE) ---- */
function tabPosibles(){
  const L='abcd';
  const done=allQ('pcebank').filter(q=>ST.qs[q.id]).length,total=allQ('pcebank').length;
  return `<div class="grid2"><div class="box"><h3>Cómo es el examen</h3><p style="margin-top:0">${esc(BANK.info)}</p>
    <div class="row"><button class="btn dark" id="bankall">Test de 20 al azar</button><span class="small muted">${done} de ${total} hechas</span></div></div>
   <div class="box"><h3>Lo que dijo en clase que entra</h3><ul class="list small">${BANK.hot.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div></div>
   <div class="sec"><h2>Preguntas largas que dijo el profesor</h2><span class="small muted">Eliges una en el examen</span></div>
   <div class="tiles">${BANK.devProf.map(d=>{const st=ST.dev[d.id];return `<button class="tile" data-devp="${d.id}"><span class="pill" style="align-self:flex-start">${esc(d.tag)}</span><span class="t">${esc(d.title)}</span><span class="n">${st?`Última vez: ${Math.round(st.score*100)}% cubierto`:'Escribir y comparar con el modelo'}</span></button>`}).join('')}</div>
   <div class="sec"><h2>Preguntas tipo test por tema</h2><span class="small muted">Pulsa para practicar o abre la lista para ver las respuestas</span></div>
   <div class="stack">${TESTS.pcebank.map(t=>{const d=testDone(t);return `<div class="box"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(t.title)}</h3><span class="small">${t.qs.length} preguntas · ${d.ok} bien</span></div>
     <div class="bar" style="--c:var(--pce);margin:10px 0 12px"><i style="width:${d.ok/d.total*100}%"></i></div>
     <div class="row"><button class="btn dark" data-bank="${t.id}">Practicar como test</button></div>
     <details class="ans"><summary>Ver preguntas con respuestas explicadas</summary><ol class="qa">${t.qs.map(q=>`<li><p class="qq">${esc(q.q)}</p><p class="aa"><b>${L[q.a]}) ${esc(q.o[q.a])}</b></p><p class="ee">${esc(q.e)}${q.note?` <b class="k">Ojo</b> ${esc(q.note)}`:''}</p></li>`).join('')}</ol></details></div>`}).join('')}</div>`;
}
/* ---- Casos prácticos resueltos (PCE) ---- */
function tabCasos(){
  return `<p class="lead" style="margin:0 0 18px">Casos como los del examen, resueltos paso a paso. Piensa tu respuesta antes de abrir la solución.</p>
  <div class="stack">${BANK.cases.map((c,i)=>`<article class="box case"><div class="row">${c.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</div>
    <h3 style="margin:10px 0 6px">${i+1}. ${esc(c.title)}</h3><p style="margin:0 0 8px">${esc(c.sit)}</p><p class="prompt" style="margin:0">${esc(c.ask)}</p>
    <details class="ans"><summary>Ver solución explicada</summary>
      <div class="sol"><b class="k">Respuesta</b><p>${esc(c.ans)}</p></div>
      <b>Por qué, paso a paso</b><ol class="steps">${c.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
      <p class="tip"><b>Cómo escribirlo en el examen:</b> ${esc(c.write)}</p>${c.warn?`<p class="tip warn"><b>Ojo:</b> ${esc(c.warn)}</p>`:''}
    </details></article>`).join('')}</div>`;
}
/* ---- Esquemas ---- */
const TONE={old:'#BDBDBD',cons:'#FFE600',ucd:'#7CC6FF',psoe:'#FF6B6B',pp:'#4D8BFF'};
function wrapLines(t){return esc(t).replace(/\n/g,'<br>')}
function diagram(e,s){
  const d=e.d,c=(SUBJ[s]||{c:'var(--opo)'}).c;
  if(e.k==='timeline') return `<div class="dg-tl">${d.map(([y,t,x,k])=>`<div class="tl-row"><div class="tl-y">${esc(y)}</div><div class="tl-dot" style="background:${TONE[k]||c}"></div><div class="tl-card" style="border-left-color:${TONE[k]||c}"><b>${esc(t)}</b><span>${esc(x)}</span></div></div>`).join('')}</div>
    <div class="legend"><span><i style="background:${TONE.old}"></i>Antes de 1978</span><span><i style="background:${TONE.ucd}"></i>UCD</span><span><i style="background:${TONE.psoe}"></i>PSOE</span><span><i style="background:${TONE.pp}"></i>PP</span></div>`;
  if(e.k==='steps'||e.k==='cycle') return `<div class="dg-steps ${e.k}">${d.map(([t,x],i)=>`<div class="st"><b>${esc(t)}</b><span>${esc(x)}</span></div>${i<d.length-1?'<div class="arr" aria-hidden="true">→</div>':''}`).join('')}${e.k==='cycle'?'<div class="loop" aria-hidden="true">↺ y vuelta a empezar</div>':''}</div>`;
  if(e.k==='pyramid') return `<div class="dg-pyr">${d.map(([t,x],i)=>`<div class="lv" style="width:${46+i*(54/Math.max(1,d.length-1))}%;background:color-mix(in srgb, ${c} ${100-i*12}%, #fff)"><b>${esc(t)}</b><span>${esc(x)}</span></div>`).join('')}</div>`;
  if(e.k==='funnel') return `<div class="dg-pyr funnel">${d.map(([t,x],i)=>`<div class="lv" style="width:${100-i*22}%;background:color-mix(in srgb, ${c} ${60+i*20}%, #fff)"><b>${esc(t)}</b><span>${esc(x)}</span></div>`).join('')}</div>`;
  if(e.k==='cols') return `<div class="dg-cols" style="--n:${Math.min(d.length,4)}">${d.map(([t,x])=>`<div class="col"><b style="background:${c}">${esc(t)}</b><span>${wrapLines(x)}</span></div>`).join('')}</div>`;
  if(e.k==='matrix') return `<div class="dg-mx"><div></div>${d.x.map(h=>`<div class="hx">${esc(h)}</div>`).join('')}
    ${[0,1].map(r=>`<div class="hy">${esc(d.y[r])}</div>${[0,1].map(k=>{const [t,x,tone]=d.cells[r*2+k];return `<div class="cell ${tone}"><b>${esc(t)}</b><span>${esc(x)}</span>${tone==='best'?'<em>la mejor</em>':tone==='worst'?'<em>la peor</em>':''}</div>`}).join('')}`).join('')}</div>`;
  if(e.k==='tree') return `<div class="dg-tree"><div class="root"><b>${esc(d.root[0])}</b>${d.root[1]?`<span>${esc(d.root[1])}</span>`:''}</div><div class="kids" style="--n:${d.kids.length}">${d.kids.map(([t,x,g])=>`<div class="kid"><div class="kh" style="background:${c}"><b>${esc(t)}</b>${x?`<span>${esc(x)}</span>`:''}</div><ul>${g.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div></div>`;
  if(e.k==='circles') return `<div class="dg-circ"><div class="c3"><span class="lbl">${esc(d[2][0])}</span><div class="c2" style="background:color-mix(in srgb, ${c} 45%, #fff)"><span class="lbl">${esc(d[1][0])}</span><div class="c1" style="background:${c}"><span class="lbl">${esc(d[0][0])}</span></div></div></div>
    <ul class="list small">${d.map(([t,x])=>`<li><b>${esc(t)}:</b> ${esc(x)}</li>`).join('')}</ul></div>`;
  if(e.k==='curve') return `<svg class="dg-svg" viewBox="0 0 640 300" role="img" aria-label="Curva de búsqueda de sensaciones y de autorregulación según la edad">
    <rect x="1" y="1" width="638" height="298" rx="14" fill="#fff" stroke="#000" stroke-width="3"/>
    <line x1="60" y1="250" x2="610" y2="250" stroke="#000" stroke-width="2.5"/><line x1="60" y1="250" x2="60" y2="30" stroke="#000" stroke-width="2.5"/>
    ${[10,13,16,19,22,25].map((a,i)=>`<text x="${80+i*100}" y="275" font-size="16" font-family="Atkinson Hyperlegible" text-anchor="middle">${a} años</text>`).join('')}
    <rect x="${80+300}" y="30" width="${230}" height="220" fill="#FFE600" opacity=".35"/><text x="495" y="52" font-size="15" font-weight="700" text-anchor="middle" font-family="Atkinson Hyperlegible">hueco de riesgo</text>
    <path d="M80 220 C 200 210, 260 120, 360 60 S 520 110, 600 150" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
    <path d="M80 235 C 220 225, 360 190, 460 120 S 560 75, 600 72" fill="none" stroke="#000" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>
    <text x="300" y="58" font-size="18" font-weight="700" font-family="Atkinson Hyperlegible" fill="#000">Acelerador: sensaciones (pico ~19)</text>
    <text x="395" y="185" font-size="18" font-weight="700" font-family="Atkinson Hyperlegible">Freno: autorregulación (23-25)</text></svg>`;
  return '';
}
function tabEsquemas(s){
  const list=ESQ[s];
  return `<p class="lead" style="margin:0 0 14px">Los esquemas clave del temario, dibujados para verlos de un vistazo. Debajo de cada uno tienes la explicación y un truco para memorizarlo.</p>
   <div class="chips esq-index" style="margin-bottom:20px">${list.map((e,i)=>`<button class="chip" data-jump="esq-${i}">${esc(e.t)}</button>`).join('')}</div>
   <div class="stack">${list.map((e,i)=>`<section class="box esq" id="esq-${i}"><h3>${esc(e.t)}</h3>${diagram(e,s)}<p class="xp">${esc(e.x)}</p>${e.tr?`<p class="tip"><b class="k">Truco</b> ${esc(e.tr)}</p>`:''}</section>`).join('')}</div>`;
}
function bindTab(s,tab){
  if(tab==='tarjetas'){
    const go1=$('#cardsgo');if(go1)go1.onclick=()=>runCards(s,shuffle(cardsFor(s).filter(cardDue)).slice(0,20));
    $('#cardsall').onclick=()=>runCards(s,shuffle(cardsFor(s)).slice(0,25));
    document.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>{const t=b.dataset.tag;const sub=cardsFor(s).filter(c=>c.tag===t||c.tag.replace(/ P\d+$/,'')===t);const due=sub.filter(cardDue);runCards(s,due.length?due:sub)});
  }
  if(tab==='tests'){
    document.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>{const g=['pce','psi','joel','ariana','ama','dci'].map(k=>TESTS[k].find(t=>t.id===b.dataset.test)).find(Boolean);runQuiz(s,g.title,g.qs)});
    document.querySelectorAll('[data-special]').forEach(b=>b.onclick=()=>{
      if(b.dataset.special==='fails') runQuiz(s,'Mis fallos',shuffle(questionsFor(s).filter(qFailed)));
      else if(b.dataset.special==='cards') runQuiz(s,'Test de todas las tarjetas',cardQuiz(s));
      else runQuiz(s,'Mezcla aleatoria',shuffle(questionsFor(s)).slice(0,15));});
  }
  if(tab==='desarrollo') document.querySelectorAll('[data-dev]').forEach(b=>b.onclick=()=>runDev(s,DEV[s].find(d=>d.id===b.dataset.dev)));
  if(tab==='examen') $('#exgo').onclick=()=>runExam(s);
  if(tab==='posibles'){
    document.querySelectorAll('[data-bank]').forEach(b=>b.onclick=()=>{const t=TESTS.pcebank.find(x=>x.id===b.dataset.bank);runQuiz(s,t.title,shuffle(t.qs),'posibles')});
    const all=$('#bankall');if(all)all.onclick=()=>runQuiz(s,'Banco de exámenes: 20 al azar',shuffle(allQ('pcebank')).slice(0,20),'posibles');
    document.querySelectorAll('[data-devp]').forEach(b=>b.onclick=()=>runDev(s,DEV.pce.find(d=>d.id===b.dataset.devp),'posibles'));
  }
  if(tab==='practicas') bindJR(s);
  if(tab==='videos') bindVideos(s);
  if(tab==='esquemas') document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.jump);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})});
}

/* ---- Prácticas de Juan Ramón ---- */
const JRCAT={tutoria:['Tutorías con familias','bubble'],aula:['Situaciones de aula','board'],diseno:['Diseñar clases','pencil'],teoria:['Teoría corta','bulb']};
function doodle(k,size){size=size||46;const st='stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const g={bubble:`<path d="M6 10h26a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H18l-8 7v-7H6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#FF4FA0" ${st}/><path d="M22 18h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-2v6l-7-6h-9" fill="#FFE600" ${st}/><circle cx="11" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><circle cx="23" cy="20" r="1.6"/>`,
   board:`<rect x="4" y="6" width="40" height="26" rx="3" fill="#5BD32F" ${st}/><path d="M10 14h14M10 21h22M10 26h8" ${st}/><path d="M16 32l-5 10M32 32l5 10" ${st}/><circle cx="38" cy="12" r="0" />`,
   pencil:`<path d="M10 38l4-12 20-20 8 8-20 20z" fill="#FFE600" ${st}/><path d="M30 10l8 8" ${st}/><path d="M10 38l12-4" ${st}/><path d="M6 44h36" ${st}/>`,
   bulb:`<path d="M24 4a13 13 0 0 0-8 23c2 2 3 4 3 7h10c0-3 1-5 3-7a13 13 0 0 0-8-23z" fill="#FFE600" ${st}/><path d="M19 38h10M20 43h8" ${st}/><path d="M24 14v8M20 18h8" ${st}/>`,
   star:`<path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="#FFE600" ${st}/>`};
  return `<svg class="doodle" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${g[k]||''}</svg>`}
const jrSrcs=it=>it.src.flatMap(x=>x.split(' · '));
const jrDone=it=>ST.dev['jr:'+it.id]&&ST.dev['jr:'+it.id].score===1;
// Pone en negrita los rótulos en mayúsculas del principio de línea (PREPARACIÓN →, PROFESORA:, EN EL MOMENTO…)
function fmtAns(t){return esc(t).split('\n').map(l=>l.replace(/^((?:[A-ZÁÉÍÓÚÑ0-9][A-ZÁÉÍÓÚÑ0-9 ()'.,/-]*?){1}(?:[A-ZÁÉÍÓÚÑ]{2,}[A-ZÁÉÍÓÚÑ0-9 ()'.,/-]*))(:|\s→|$)/,'<b class="lab">$1</b>$2')).join('\n')}
function chanceCls(c){return c>=70?'hot':c>=45?'warm':'cool'}
function tabJR(s){
  const its=JR.items.slice().sort((a,b)=>b.ch-a.ch);const done=its.filter(jrDone).length;
  const top=its.slice(0,3);
  const srcs=['P1','P2','P3','P4','P5','P6','P7','Individual','Extra'];
  const card=it=>{const cat=JRCAT[it.cat];const fr=jrSrcs(it);const ok=jrDone(it);
    return `<article class="jr ${ok?'done':''}" id="jr-${it.id}" data-cat="${it.cat}" data-src="${fr.join(' ')}">
     <div class="jr-head"><div class="chance ${chanceCls(it.ch)}" style="--p:${it.ch}" title="Probabilidad estimada"><b>${it.ch}%</b></div>
      <div class="jr-meta"><div class="row" style="gap:6px">${fr.map(x=>`<span class="src">De ${x==='Individual'?'la Individual':x==='Extra'?'la Individual extra':'la '+x}</span>`).join('')}</div>
      <div class="small muted" style="margin-top:6px">${cat[0]} · <b style="color:#000">${it.ch}%</b> de que salga</div></div>${doodle(cat[1],40)}</div>
     <h3>${esc(it.title)}</h3><p class="jr-q">${esc(it.q)}</p>
     <div class="jr-write" hidden><label class="field"><span>Tu respuesta (aunque sean palabras clave)</span><textarea rows="5"></textarea></label></div>
     <details class="jr-sol" id="sol-${it.id}"><summary>Ver la respuesta resuelta</summary>
      <div class="jr-ans">${fmtAns(it.ans)}</div>
      ${it.esq&&JR.esq[it.esq]?`<div class="jr-esq"><p class="small"><b class="k">Esquema</b> ${esc(JR.esq[it.esq].t)}</p>${diagram(JR.esq[it.esq],s)}</div>`:''}
      ${it.why&&it.why.length?`<h4>Por qué puntúa</h4><ul class="list small">${it.why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}
      ${it.errs&&it.errs.length?`<h4>Lo que se quedó cojo en las prácticas</h4><ul class="list small">${it.errs.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}
      <p class="small muted jr-from">Fuente: ${fr.map(x=>x==='Individual'?'Práctica individual':x==='Extra'?'Práctica individual extra':'Práctica '+x.slice(1)).join(' y ')}, contrastado con la guía de estudio.</p>
     </details>
     ${it.truco?`<p class="tip"><b class="k">Truco</b> ${esc(it.truco)}</p>`:''}
     <div class="row jr-actions"><button class="btn" data-jrw="${it.id}">Intentarlo yo primero</button><button class="btn ${ok?'dark':'y'}" data-jrok="${it.id}" aria-pressed="${ok}">${ok?'¡Me lo sé!':'Ya me lo sé'}</button></div></article>`};
  return `<section class="jr-hero">
    <div class="jr-hero-txt">${doodle('star',58)}<h2>Juan Ramón repite sus prácticas en el examen</h2>
    <p>En el examen oficial cayeron <b>Ismael</b> (Individual extra, pregunta 5) y <b>la delegada Elisa</b> (Práctica 3). Aquí tienes todas sus prácticas resueltas, ordenadas por la probabilidad que les doy de salir. Cada respuesta dice de qué práctica sale.</p>
    <div class="jr-prog"><div class="bar" style="--c:#000"><i style="width:${done/its.length*100}%"></i></div><span><b>${done}</b> de ${its.length} dominadas${done>=its.length?' · ¡todas! 🎉':done>=its.length/2?' · ya llevas más de la mitad':''}</span></div></div>
    <div class="jr-top">${top.map(it=>`<a href="#jr-${it.id}" data-go="${it.id}" class="jr-pick"><span class="chance ${chanceCls(it.ch)}" style="--p:${it.ch}"><b>${it.ch}%</b></span><span><b>${esc(it.title)}</b><small>${jrSrcs(it).join(' · ')}</small></span></a>`).join('')}</div>
   </section>
   <div class="box" style="margin-top:18px"><h3 style="margin-top:0">La receta para cualquier caso práctico</h3>${diagram({k:'steps',d:JR.receta},s)}
    <p class="small muted" style="margin:10px 0 0">${esc(JR.intro)}</p></div>
   <div class="row" style="margin:18px 0 6px"><button class="btn dark" id="jrtest">Test de las prácticas · ${JR.test.length} preguntas</button><span class="small muted">Incluye las preguntas tipo test de la Individual, la Extra y la P6.</span></div>
   <div class="jr-filters"><div class="chips" role="group" aria-label="Tipo">${[['all','Todo']].concat(Object.entries(JRCAT).map(([k,v])=>[k,v[0]])).map(([k,l],i)=>`<button class="chip" data-jrc="${k}" aria-pressed="${i===0}">${l}</button>`).join('')}</div>
    <div class="chips" role="group" aria-label="Práctica">${['Todas'].concat(srcs).map((k,i)=>`<button class="chip" data-jrs="${k}" aria-pressed="${i===0}">${k==='Todas'?'Todas las prácticas':k==='Extra'?'Individual extra':k}</button>`).join('')}</div>
    <label class="small"><input type="checkbox" id="jrpend"> Solo las que aún no domino</label></div>
   <div class="jr-list" id="jrlist">${its.map(card).join('')}</div>
   <p class="empty" id="jrnone" hidden>No hay nada con esos filtros.</p>`;
}
function bindJR(s){
  let fc='all',fs='Todas';
  const apply=()=>{const pend=$('#jrpend').checked;let n=0;
    document.querySelectorAll('.jr').forEach(a=>{const show=(fc==='all'||a.dataset.cat===fc)&&(fs==='Todas'||a.dataset.src.split(' ').includes(fs))&&(!pend||!a.classList.contains('done'));a.hidden=!show;if(show)n++});
    $('#jrnone').hidden=n>0;};
  document.querySelectorAll('[data-jrc]').forEach(b=>b.onclick=()=>{fc=b.dataset.jrc;document.querySelectorAll('[data-jrc]').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()});
  document.querySelectorAll('[data-jrs]').forEach(b=>b.onclick=()=>{fs=b.dataset.jrs;document.querySelectorAll('[data-jrs]').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()});
  $('#jrpend').onchange=apply;
  document.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();const el=document.getElementById('jr-'+a.dataset.go);if(el){el.hidden=false;el.scrollIntoView({behavior:'smooth',block:'start'})}});
  document.querySelectorAll('[data-jrw]').forEach(b=>b.onclick=()=>{const art=b.closest('.jr');const w=art.querySelector('.jr-write');
    if(w.hidden){w.hidden=false;w.querySelector('textarea').focus();b.textContent='Comparar con la resuelta';}
    else{art.querySelector('details').open=true;art.querySelector('details').scrollIntoView({behavior:'smooth',block:'start'});b.textContent='Comparada';b.disabled=true;addXP(4);save();}});
  document.querySelectorAll('[data-jrok]').forEach(b=>b.onclick=()=>{const id=b.dataset.jrok;const k='jr:'+id;const was=ST.dev[k]&&ST.dev[k].score===1;
    ST.dev[k]={score:was?0:1,u:Date.now()};if(!was)addXP(6);save();
    const art=b.closest('.jr');art.classList.toggle('done',!was);b.className='btn '+(was?'y':'dark');b.textContent=was?'Ya me lo sé':'¡Me lo sé!';b.setAttribute('aria-pressed',!was);
    const done=JR.items.filter(jrDone).length;const pr=document.querySelector('.jr-prog');if(pr)pr.innerHTML=`<div class="bar" style="--c:#000"><i style="width:${done/JR.items.length*100}%"></i></div><span><b>${done}</b> de ${JR.items.length} dominadas${done>=JR.items.length?' · ¡todas! 🎉':done>=JR.items.length/2?' · ya llevas más de la mitad':''}</span>`;
    if(!was&&done%5===0)toast(['¡Vas como un tiro!','Juan Ramón estaría orgulloso','Otra más en la saca','Eso ya no te lo quita nadie'][done/5%4|0]);});
  $('#jrtest').onclick=()=>{const t=TESTS.psi.find(x=>x.id==='psi-jr');runQuiz(s,t.title,shuffle(t.qs),'practicas')};
}

/* ---- Vídeos resumen (Psico) con contraseña propia ---- */
const VIDS=[{"n": 1, "t": "Motivación", "sub": "Por qué estudia (o no) tu alumnado", "d": 164}, {"n": 2, "t": "Gestión del aula", "sub": "Tiempos, conducta y mínima intervención", "d": 174}, {"n": 3, "t": "Comunicación", "sub": "Hablar con familias y alumnado", "d": 134}, {"n": 4, "t": "Instrucción explícita", "sub": "Enseñar paso a paso para que todo el mundo aprenda", "d": 153}, {"n": 5, "t": "Aprendizaje y memoria", "sub": "Lo que parece que funciona y lo que funciona", "d": 119}, {"n": 6, "t": "Constructivismo", "sub": "El conocimiento se construye, no se transmite", "d": 143}, {"n": 7, "t": "Adolescencia", "sub": "Cerebro, identidad y moral", "d": 142}];
const VKEY='almstudy:vids',VHASH='50ttw8';
const vidsOpen=()=>{try{return localStorage.getItem(VKEY)===VHASH}catch(e){return false}};
const mmss=d=>Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
/* ---- Episodios con personajes y voz ---- */
const EPIS=window.EPIS||{cast:{},eps:[]};
const CASTK=['pau','alm','raq','mar','bel'];
function avatar(k){
  const sk={pau:'#F2C7A5',alm:'#F5D0B5',raq:'#E9B48F',mar:'#F3CDB0',bel:'#D9A27E'}[k];
  const st='stroke="#000" stroke-width="3" stroke-linejoin="round"';
  const head=`<circle cx="60" cy="68" r="32" fill="${sk}" ${st}/>`;
  const eyes=`<g class="eyes"><ellipse cx="48" cy="66" rx="3.6" ry="4.6"/><ellipse cx="72" cy="66" rx="3.6" ry="4.6"/></g><circle cx="42" cy="78" r="5" fill="#FF8FB8" opacity=".55"/><circle cx="78" cy="78" r="5" fill="#FF8FB8" opacity=".55"/>`;
  const mouth=(c)=>`<g class="mouth"><path d="M50 82 Q60 ${k==='pau'?94:90} 70 82 Z" fill="${c||'#7A1F2B'}" stroke="#000" stroke-width="2.5"/></g>`;
  const neck=`<rect x="52" y="96" width="16" height="12" fill="${sk}" ${st}/>`;
  let back='',body='',front='',top='';
  if(k==='pau'){ back=[[30,44],[44,30],[62,26],[80,30],[92,46],[28,64],[94,64],[26,84],[96,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#4A2A1A" ${st}/>`).join('');
    body=`<path d="M22 160 Q24 110 60 106 Q96 110 98 160 Z" fill="#FF7A00" ${st}/>`;
    front=`<g transform="translate(60 134)"><circle r="11" fill="#fff" ${st}/><circle r="4" fill="#FF7A00" stroke="#000" stroke-width="2"/>${[0,60,120,180,240,300].map(a=>`<rect x="-3" y="-17" width="6" height="7" fill="#fff" stroke="#000" stroke-width="2" transform="rotate(${a})"/>`).join('')}</g>`;
    top=[[38,40],[56,34],[76,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#4A2A1A" stroke="#000" stroke-width="3"/>`).join('');}
  if(k==='alm'){ back=`<path d="M26 70 Q24 30 60 30 Q96 30 94 70 L98 124 L22 124 Z" fill="#6B3F22" ${st}/>`;
    body=`<path d="M22 160 Q24 110 60 106 Q96 110 98 160 Z" fill="#111" ${st}/><text x="60" y="142" text-anchor="middle" font-family="Archivo Black,Arial" font-size="15" fill="#FFE600">&lt;/&gt;</text>`;
    top=`<path d="M28 62 Q36 34 60 34 Q84 34 92 62 Q74 50 60 52 Q44 52 28 62 Z" fill="#6B3F22" ${st}/>`;
    const cols=['#FF2E2E','#FFE600','#2E7BFF','#5BD32F','#FF8A00','#fff','#2E7BFF','#FF2E2E','#5BD32F'];
    front=`<g transform="translate(84 118) rotate(-12)"><rect x="-2" y="-2" width="34" height="34" rx="4" fill="#000"/>${cols.map((c,i)=>`<rect x="${(i%3)*10+1}" y="${Math.floor(i/3)*10+1}" width="9" height="9" rx="1.5" fill="${c}"/>`).join('')}</g><circle cx="82" cy="146" r="7" fill="${sk}" ${st}/>`;}
  if(k==='raq'){ back=`<path d="M26 72 Q24 34 60 34 Q96 34 94 72 L94 100 Q78 104 76 92 L44 92 Q42 104 26 100 Z" fill="#A0412D" ${st}/>`;
    body=`<path d="M22 160 Q24 110 60 106 Q96 110 98 160 Z" fill="#fff" ${st}/><circle cx="44" cy="132" r="5" fill="#FF4FA0"/><circle cx="72" cy="140" r="6" fill="#00B4FF"/><circle cx="60" cy="124" r="4" fill="#FFE600" stroke="#000" stroke-width="1.5"/><circle cx="80" cy="124" r="3.5" fill="#5BD32F"/>`;
    top=`<path d="M30 58 Q40 40 60 40 Q80 40 90 58 Q76 50 60 50 Q44 50 30 58 Z" fill="#A0412D" ${st}/><ellipse cx="54" cy="36" rx="30" ry="11" fill="#E02E2E" ${st} transform="rotate(-10 54 36)"/><circle cx="52" cy="24" r="4" fill="#E02E2E" ${st}/>`;
    front=`<g transform="translate(92 120) rotate(30)"><rect x="-3" y="-30" width="6" height="34" fill="#C9874A" stroke="#000" stroke-width="2.5"/><path d="M-4 -30 Q0 -44 4 -30 Z" fill="#FF4FA0" stroke="#000" stroke-width="2.5"/></g>`;}
  if(k==='mar'){ back=`<circle cx="60" cy="30" r="16" fill="#2B1B17" ${st}/><path d="M28 70 Q26 38 60 38 Q94 38 92 70 L90 84 L30 84 Z" fill="#2B1B17" ${st}/>`;
    body=`<path d="M22 160 Q24 110 60 106 Q96 110 98 160 Z" fill="#8B5CFF" ${st}/><path d="M48 108 L60 134 L72 108 Z" fill="#fff" ${st}/><rect x="70" y="128" width="28" height="22" rx="2" fill="#FFE600" ${st}/><text x="84" y="143" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="8">TESIS</text>`;
    top=`<path d="M30 60 Q38 42 60 42 Q82 42 90 60 Q72 52 60 54 Q46 54 30 60 Z" fill="#2B1B17" ${st}/><g fill="none" stroke="#000" stroke-width="2.5"><circle cx="48" cy="66" r="9"/><circle cx="72" cy="66" r="9"/><path d="M57 66 H63"/></g><circle cx="29" cy="80" r="3.5" fill="#FFC83D" stroke="#000" stroke-width="1.5"/><circle cx="91" cy="80" r="3.5" fill="#FFC83D" stroke="#000" stroke-width="1.5"/>`;}
  if(k==='bel'){ back=`<path d="M86 50 Q112 56 106 104 Q100 82 88 76 Z" fill="#E8B44A" ${st}/><path d="M28 68 Q26 36 60 36 Q94 36 92 68 Z" fill="#E8B44A" ${st}/>`;
    body=`<path d="M22 160 Q24 110 60 106 Q96 110 98 160 Z" fill="#5BD32F" ${st}/><path d="M46 106 L60 128 L74 106" fill="none" stroke="#000" stroke-width="3"/><circle cx="60" cy="134" r="9" fill="#FFC83D" ${st}/><text x="60" y="138" text-anchor="middle" font-family="Archivo Black,Arial" font-size="10">1</text>`;
    top=`<path d="M30 56 Q40 40 60 40 Q80 40 90 56 L90 64 Q60 52 30 64 Z" fill="#E8B44A" ${st}/><path d="M27 54 Q60 42 93 54 L93 62 Q60 50 27 62 Z" fill="#00B4FF" ${st}/>`;}
  return `<svg viewBox="0 0 120 160" class="ava" aria-hidden="true">${back}${body}${neck}${head}${top}${eyes}${mouth(k==='mar'?'#D0183A':0)}${front}</svg>`;
}
function epBoard(b,s){
  if(!b) return '';
  const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  if(b.k==='title') return `<div class="eb-title"><p>${esc(b.t)}</p><h2>${esc(b.s)}</h2></div>`;
  if(b.k==='vs') return `<div class="eb-vs"><div><h3>${esc(b.a[0])}</h3><p>${esc(b.a[1])}</p></div><span class="eb-x">vs</span><div class="dark"><h3>${esc(b.b[0])}</h3><p>${esc(b.b[1])}</p></div></div>`;
  if(b.k==='trick') return `<div class="eb-trick"><p class="small">Truco para memorizar</p><div class="tiles">${b.l.map((l,i)=>`<div class="lt" style="--i:${i}"><b>${esc(l)}</b><span>${esc(b.m[i])}</span></div>`).join('')}</div></div>`;
  if(b.k==='case') return `<div class="eb-case"><div class="row" style="gap:8px"><span class="pill">${esc(b.src)}</span><span class="pill ink">${b.ch}% de que caiga</span></div><p>${esc(b.text)}</p></div>`;
  if(b.k==='note') return `<div class="eb-note">${b.h?`<h3>${esc(b.h)}</h3>`:''}<p>${md(b.text)}</p></div>`;
  if(b.k==='tip') return `<div class="eb-tip"><p class="small">Truco para recordarlo</p><h3>${esc(b.text)}</h3></div>`;
  if(b.k==='think') return `<div class="eb-think"><h3>${esc(b.text)}</h3><b class="cd big" id="thk">${b.sec}</b><p class="small">Pausa para pensar. Pulsa ▶▶ si ya lo tienes.</p></div>`;
  if(b.k==='list') return `<ol class="eb-list">${b.d.map(([h,t])=>`<li><b>${esc(h)}</b>${t?` <span>${esc(t)}</span>`:''}</li>`).join('')}</ol>`;
  if(b.k==='matrix') return `<div class="eb-dg">${diagram({k:'matrix',d:{x:b.x,y:b.y,cells:b.cells}},s)}</div>`;
  return `<div class="eb-dg">${diagram({k:b.k,d:b.d},s)}</div>`;
}
let epVoices=[];
function loadEpVoices(){try{const all=speechSynthesis.getVoices();epVoices=all.filter(v=>/^es(-|_|$)/i.test(v.lang)).sort((a,b)=>(/es-ES/i.test(b.lang)-/es-ES/i.test(a.lang))||(b.localService-a.localService))}catch(e){epVoices=[]}}
if('speechSynthesis' in window){loadEpVoices();try{speechSynthesis.onvoiceschanged=loadEpVoices}catch(e){}}
function runEpisode(s,ep,list,back){list=list||EPIS.eps;back=back||'videos';const lab=ep.lab||('Capítulo '+ep.n);
  VIEW={busy:true};const C=EPIS.cast;const L=ep.lines;let i=0,playing=false,token=0,timer=null,qtimer=null,qgen=0,board=null,speed=+(ST.epSpeed||1);
  let voiceOn=('speechSynthesis' in window)&&ST.epVoice!==false;
  const hasTTS='speechSynthesis' in window;
  mount(shell(s,`<div class="epi" id="epi">
   <div class="epi-top"><a class="btn" href="#/${s}/${back}" id="epx">Salir</a><b>${esc(lab)} · ${esc(ep.t)}</b><span class="small" id="epc"></span><button class="btn" id="epfs" title="Pantalla completa">⛶</button></div>
   <div class="epi-board" id="epb"></div>
   <div class="epi-bub" id="epbub"><span class="who" id="epwho"></span><p id="eptxt"></p></div>
   <div class="epi-cast">${CASTK.map(k=>`<figure class="cm" data-k="${k}">${avatar(k)}<figcaption>${esc(C[k].name)}</figcaption></figure>`).join('')}</div>
   <div class="epi-ctrl"><button class="btn" id="epprev" aria-label="Anterior">◀◀</button><button class="btn dark" id="epplay">▶ Play</button><button class="btn" id="epnext" aria-label="Siguiente">▶▶</button>
    <button class="btn" id="epvoice" ${hasTTS?'':'disabled'}>${voiceOn?'Voz: sí':'Voz: no'}</button><button class="btn" id="epspd">${speed}×</button></div>
   <div class="epi-start" id="epstart"><div><p class="small">${esc(lab)}${ep.ch?` · <b>${ep.ch}% de que caiga</b>`:''}</p><h2>${esc(ep.t)}</h2><p>${esc(ep.sub)}</p><button class="btn dark big" id="epgo">▶ Empezar</button>
    ${hasTTS?'':'<p class="small">Este navegador no puede leer en voz alta: verás los bocadillos con subtítulos.</p>'}</div></div>
  </div>`));
  const stage=$('#epi');
  const stop=()=>{token++;qgen++;clearTimeout(timer);clearTimeout(qtimer);try{speechSynthesis.cancel()}catch(e){};document.querySelectorAll('.cm').forEach(c=>c.classList.remove('talk'))};
  VIEW.cleanup=()=>{stop()};
  const setPlay=p=>{playing=p;$('#epplay').textContent=p?'❚❚ Pausa':'▶ Play'};
  const clean=t=>t.replace(/\*\*/g,'').replace(/[«»]/g,'').replace(/\(T(\d)(?:-T?(\d))?\)/g,(m,a,b)=>b?`, temas ${a} y ${b},`:`, tema ${a},`).replace(/\s*→\s*/g,', ').replace(/\s*·\s*/g,', ').replace(/≠/g,' no es ').replace(/\s\+\s/g,' más ').replace(/×/g,' por ').replace(/…/g,'.').replace(/\s*\/\s*/g,' o ');
  function say(text,who,cb){
    const my=++token;clearTimeout(timer);
    const words=clean(text).split(/\s+/).length;const est=Math.max(2.4,words/2.5+0.8)/speed;
    const t0=Date.now();
    // Si la voz termina sospechosamente rápido (navegador sin voces), se respeta el tiempo de lectura.
    const done=()=>{if(my!==token)return;clearTimeout(timer);const left=Math.max(0,est*1000*0.75-(Date.now()-t0));
      timer=setTimeout(()=>{if(my!==token)return;document.querySelectorAll('.cm').forEach(c=>c.classList.remove('talk'));timer=setTimeout(()=>{if(my===token&&playing)cb()},450/speed)},left)};
    const ws=who==='all'?CASTK:[who];ws.forEach(k=>{const el=document.querySelector(`.cm[data-k="${k}"]`);if(el)el.classList.add('talk')});
    if(voiceOn){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(clean(text));const vk=who==='all'?'pau':who;const vc=C[vk].voice;
      u.lang='es-ES';if(epVoices.length)u.voice=epVoices[CASTK.indexOf(vk)%epVoices.length];u.pitch=vc.pitch;u.rate=Math.min(2,vc.rate*speed);
      u.onend=done;u.onerror=done;speechSynthesis.speak(u);timer=setTimeout(done,est*2600+3000);return}catch(e){}}
    timer=setTimeout(done,est*1000);
  }
  function show(k,auto){
    stop();i=Math.max(0,Math.min(k,L.length));
    if(i>=L.length) return finish();
    $('#epc').textContent=`${i+1}/${L.length}`;
    // pizarra vigente: la última definida hasta esta línea
    let b=null;for(let j=0;j<=i;j++){const l=L[j];if(l[0]!=='quiz'&&l[2])b=l[2]}
    const line=L[i];
    document.querySelectorAll('.cm').forEach(c=>c.classList.remove('on','cheer'));
    if(line[0]==='quiz') return quiz(line,auto);
    if(line[0]==='think') return think(line,auto);
    if(b!==board){board=b;const el=$('#epb');el.innerHTML=epBoard(b,s);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
    const who=line[0];const name=(who==='all'?'Todas':C[who].name)+(line[3]?' · '+line[3]:'');
    (who==='all'?CASTK:[who]).forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('on'));
    if(who==='all'||/¡/.test(line[1]))CASTK.filter(k=>k!==who).forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('cheer'));
    const idx=who==='all'?2:CASTK.indexOf(who);
    const bub=$('#epbub');bub.style.setProperty('--x',((idx+.5)/CASTK.length*100)+'%');bub.className='epi-bub c-'+(who==='all'?'all':who);
    $('#epwho').textContent=name;$('#eptxt').innerHTML=esc(line[1]).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
    if(auto) say(line[1],who,()=>show(i+1,true));
  }
  function quiz(line,auto){
    const [_,q,opts,ans,who,expl]=line;board='quiz';let picked=null,left=6;
    const el=$('#epb');
    const draw=(rev)=>{el.innerHTML=`<div class="eb-quiz"><p class="small">¿Te lo sabes? ${rev?'':`<b class="cd">${left}</b>`}</p><h3>${esc(q)}</h3><div class="opts">${opts.map((o,k)=>`<button class="opt ${rev&&k===ans?'right':''} ${rev&&k===picked&&k!==ans?'wrong':''}" data-o="${k}" ${rev?'disabled':''}><span class="L">${'abc'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div></div>`;
      el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{picked=+b.dataset.o;reveal()})};
    $('#epwho').textContent='Todas';$('#eptxt').textContent='¡Pausa! Contesta tú antes de que lo digamos.';$('#epbub').className='epi-bub c-all';$('#epbub').style.setProperty('--x','50%');
    CASTK.forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('on'));
    draw(false);
    const g=qgen;let revd=false;
    if(auto) say('¿Te lo sabes? '+q,'all',()=>{});
    const tick=()=>{if(g!==qgen||revd)return;left--;const c=el.querySelector('.cd');if(c)c.textContent=left;if(left<=0)reveal();else qtimer=setTimeout(tick,1000)};
    function reveal(){if(revd||g!==qgen)return;revd=true;stop();draw(true);
      document.querySelectorAll('.cm').forEach(c=>c.classList.remove('on'));document.querySelector(`.cm[data-k="${who}"]`).classList.add('on');
      if(picked===ans)CASTK.forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('cheer'));
      const idx=CASTK.indexOf(who);$('#epbub').style.setProperty('--x',((idx+.5)/CASTK.length*100)+'%');$('#epbub').className='epi-bub c-'+who;
      $('#epwho').textContent=C[who].name;const pre=picked===null?'':picked===ans?'¡Bien! ':'Casi. ';$('#eptxt').textContent=pre+expl;
      if(playing) say(pre+expl,who,()=>show(i+1,true));}
    // la cuenta atrás empieza cuando termina de leerse la pregunta (o ya, sin voz)
    qtimer=setTimeout(tick,1000+(voiceOn&&auto?Math.max(2500,q.split(' ').length*380/speed):0));
  }
  function think(line,auto){
    const sec=line[2]||8;board={k:'think'};$('#epb').innerHTML=epBoard({k:'think',text:line[1],sec},s);
    CASTK.forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('on'));
    $('#epwho').textContent='Todas';$('#eptxt').textContent=line[1];$('#epbub').className='epi-bub c-all';$('#epbub').style.setProperty('--x','50%');
    if(!auto) return;
    const g=qgen;let left=sec;
    say(line[1],'all',()=>{});
    const tick=()=>{if(g!==qgen)return;left--;const c=$('#thk');if(c)c.textContent=left;if(left<=0){if(playing)show(i+1,true)}else qtimer=setTimeout(tick,1000)};
    qtimer=setTimeout(tick,1000+(voiceOn?1800/speed:0));
  }
  function finish(){stop();setPlay(false);
    const seen=Object.assign({},ST.dev['epi:seen']||{});if(!seen[ep.n]){seen[ep.n]=1;seen.u=Date.now();ST.dev['epi:seen']=seen;addXP(8);save()}
    const nx=list[list.indexOf(ep)+1];
    $('#epb').innerHTML=`<div class="eb-title"><p>${esc(lab)} terminado</p><h2>¡Bien hecho!</h2><div class="row" style="justify-content:center;margin-top:16px">${nx?`<button class="btn dark" id="epnx">Siguiente: ${esc(nx.t)}</button>`:''}<a class="btn" href="#/${s}/${back}">Volver a la lista</a></div></div>`;
    CASTK.forEach(k=>document.querySelector(`.cm[data-k="${k}"]`).classList.add('on','cheer'));
    $('#epwho').textContent='Todas';$('#eptxt').textContent=nx?'¡Uno menos! ¿Seguimos?':'¡Lo tienes todo visto! Ahora a hacer preguntas, que es lo que fija.';
    if(nx)$('#epnx').onclick=()=>runEpisode(s,nx,list,back);
  }
  $('#epgo').onclick=()=>{$('#epstart').remove();setPlay(true);
    if(voiceOn){try{loadEpVoices();speechSynthesis.cancel()}catch(e){}}
    show(0,true)};
  $('#epplay').onclick=()=>{if(playing){setPlay(false);stop()}else{setPlay(true);show(i,true)}};
  $('#epnext').onclick=()=>show(i+1,playing);
  $('#epprev').onclick=()=>show(i-1,playing);
  $('#epvoice').onclick=()=>{voiceOn=!voiceOn;ST.epVoice=voiceOn;save();$('#epvoice').textContent=voiceOn?'Voz: sí':'Voz: no';if(playing)show(i,true)};
  $('#epspd').onclick=()=>{speed=speed>=1.25?0.85:speed<1?1:1.25;ST.epSpeed=speed;save();$('#epspd').textContent=speed+'×';if(playing)show(i,true)};
  $('#epfs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():(stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage)}catch(e){}};
  VIEW.key=e=>{if($('#epstart'))return;if(e.key===' '){e.preventDefault();$('#epplay').click()}if(e.key==='ArrowRight')$('#epnext').click();if(e.key==='ArrowLeft')$('#epprev').click()};
  // portada: muestra a las cinco
  $('#epb').innerHTML=epBoard(L[0][2],s);board=L[0][2];
}
/* ---- Casos prácticos convertidos en episodios ---- */
const SRCNAME=x=>x==='Individual'?'la práctica individual':x==='Extra'?'la individual extra':/^P\d/.test(x)?'la práctica '+x.slice(1):x;
function chunks(t,max){max=max||170;const out=[];
  t=t.replace(/(^|\s)(\d+)\.\s/g,'$1$2) ').replace(/\.(?=º|ª|\d)/g,'\u2024');
  const sents=t.replace(/\s+/g,' ').trim().match(/[^.!?;]+[.!?;]*[»"]?\s*/g)||[t];let cur='';
  sents.forEach(se=>{se=se.trim();if(!se)return;
    if(se.length>max){se.split(/,\s+(?![^()]*\))/).forEach((p,k,arr)=>{p=p+(k<arr.length-1?',':'');if((cur+' '+p).length>max&&cur){out.push(cur.trim());cur=p}else cur=(cur+' '+p).trim()})}
    else if((cur+' '+se).length>max&&cur){out.push(cur.trim());cur=se}else cur=(cur+' '+se).trim()});
  if(cur)out.push(cur.trim());
  // último recurso: cortar por palabras si algo sigue siendo demasiado largo
  return out.flatMap(c=>{if(c.length<=max+30)return [c];const w=c.split(' ');const r=[];let x='';w.forEach(v=>{if((x+' '+v).length>max&&x){r.push(x);x=v}else x=(x+' '+v).trim()});if(x)r.push(x);return r}).map(c=>c.replace(/\u2024/g,'.'))}
const HOOKS={
 dci:[['alm','Pregunta de desarrollo. Como en una oposición: estructura clara y la ley citada.'],['pau','Pregunta de desarrollo. Respira, esquema mental, y a escribir con buena letra.'],['bel','Pregunta de desarrollo: esto es una carrera de media distancia, ritmo constante.']],
 tutoria:[['pau','¡Tutoría con familia! Café, sonrisa y guion bajo el brazo. Vamos allá.'],['alm','Tutoría: aquí se aprueba con un guion bien montado, como un cable bien crimpado.'],['bel','Tutoría: esto es como una carrera de fondo, se gana con estrategia, no con prisa.']],
 aula:[['pau','Esto me pasó a mí el martes. Bueno, casi igual. Vamos a ver qué falla.'],['bel','Situación de aula. Calentamos y vamos a por ella.'],['alm','Situación de aula: como depurar una red, primero localizamos dónde falla.']],
 diseno:[['raq','Diseñar una clase: mi parte favorita, esto es pura creatividad.'],['alm','Esto es como montar un PC: cada pieza en su sitio y todo encaja.']],
 ama:[['mar','Caso de Amalia. Recordad el método: datos, lo que no podemos suponer, concepto con autor y actuación.'],['pau','Caso de Amalia. Aquí lo que puntúa es no inventarse nada. ¡Que yo me lo invento todo!']]};
const ROLE={PROFESORA:'alm',PROFESOR:'alm','TUTORA':'alm',MADRE:'pau',PADRE:'pau',ALUMNO:'bel',ALUMNA:'bel',MÉDICO:'mar',PACIENTE:'bel'};
function caseEpisode(it,k,amalia){
  const mode=amalia===true?'ama':amalia||'jr';amalia=mode!=='jr';
  const L=[];const cat=mode==='jr'?it.cat:mode;const hk=HOOKS[cat]||HOOKS.aula;const h=hk[k%hk.length];
  const src=amalia?(it.tag||'Amalia'):(it.src||[]).flatMap(x=>x.split(' · ')).map(x=>x==='Individual'?'Individual':x==='Extra'?'Individual extra':x).join(' · ');
  const ch=it.ch;
  L.push([h[0],h[1],{k:'title',t:`${mode==='dci'?'Pregunta de desarrollo':amalia?'Caso de Amalia':'Caso práctico'} · ${ch}% de que caiga`,s:it.title}]);
  if(mode==='dci') L.push(['mar',`Sale de tus apuntes del ${it.tag}. Le doy un ${ch} por ciento de que caiga. ${it.why}`]);
  else L.push(['mar',`Sale de ${amalia?'los casos de clase de Amalia':(it.src||[]).flatMap(x=>x.split(' · ')).map(SRCNAME).join(' y ')}. Le damos un ${ch} por ciento de que caiga: ${ch>=75?'atención máxima.':ch>=55?'merece mucho la pena.':'repásalo con calma.'}`]);
  const qc=chunks(it.q,180);const board={k:'case',src:src,ch,text:it.q};
  qc.forEach((c,j)=>L.push([j%2?'raq':'mar',c,j===0?board:null]));
  L.push(['think',mode==='dci'?'¿Qué pondrías tú? Piensa los puntos clave.':'¿Qué harías tú? Piénsalo antes de verlo.',8]);
  const esqB=!amalia&&it.esq&&JR.esq[it.esq]?Object.assign({},JR.esq[it.esq]):null;
  if(esqB) L.push(['raq',`Os lo he dibujado: ${JR.esq[it.esq].t.toLowerCase()}.`,esqB.k==='matrix'?{k:'matrix',x:esqB.d.x,y:esqB.d.y,cells:esqB.d.cells}:{k:esqB.k,d:esqB.d}]);
  const ans=amalia?it.model:it.ans;const rot=['alm','mar','bel','raq','pau'];let r=0;let lastH='';
  ans.split('\n').map(x=>x.trim()).filter(Boolean).forEach(line=>{
    const dm=line.match(/^([A-ZÁÉÍÓÚÑ]+):\s*(.*)$/);
    if(dm&&ROLE[dm[1]]){ // diálogo actuado
      let body=dm[2];const notes=[];body=body.replace(/\[([^\]]+)\]/g,(_,n)=>{notes.push(n);return ''}).trim();
      const who=ROLE[dm[1]];const name=dm[1][0]+dm[1].slice(1).toLowerCase();
      chunks(body,170).forEach((c,j)=>L.push([who,c,j===0&&lastH!=='dlg'?{k:'note',h:'Lo representamos',text:'Almudena hace de docente y Paula de familia. Escucha cómo suena una tutoría que puntúa.'}:null,'hace de '+name.toLowerCase()]));lastH='dlg';
      notes.forEach(n=>L.push(['mar','Fíjate: '+n]));return;}
    const hm=line.match(/^([A-ZÁÉÍÓÚÑ0-9 ()'.,/«»-]{3,}?)(?:\s*→\s*|:\s+|$)(.*)$/);
    let head='',body=line;
    if(hm&&hm[1].replace(/[^A-ZÁÉÍÓÚÑ]/g,'').length>=3&&hm[1]===hm[1].toUpperCase()){head=hm[1].trim();body=hm[2].trim()}
    body=body.replace(/^•\s*/,'');
    const who=rot[r++%rot.length];
    const spokenHead=head?head.charAt(0)+head.slice(1).toLowerCase():'';
    if(!body){lastH=head;L.push([who,spokenHead+'.',{k:'note',h:spokenHead,text:'…'}]);return}
    const cs=chunks(body,170);
    cs.forEach((c,j)=>L.push([j===0?who:rot[r++%rot.length],(j===0&&head?spokenHead+': ':'')+c,j===0?{k:'note',h:head?spokenHead:(lastH?lastH.charAt(0)+lastH.slice(1).toLowerCase():'La respuesta'),text:body}:null]));
  });
  const why=amalia?it.check:it.why;
  if(why&&why.length){L.push(['mar','¿Por qué puntúa esto? Por lo que hay que nombrar en el examen.',{k:'list',d:why.slice(0,4).map((w,j)=>[String(j+1),w])}]);
    why.slice(0,amalia?5:4).forEach((w,j)=>chunks(w,170).forEach(c=>L.push([['alm','bel','raq','pau'][j%4],c])));}
  if(it.errs&&it.errs.length){L.push(['pau','Y ojo, que esto es lo que se quedó cojo en las prácticas.']);it.errs.forEach(e=>chunks(e,170).forEach(c=>L.push(['pau',c])));}
  if(it.truco){L.push(['raq','Truco para recordarlo: '+it.truco,{k:'tip',text:it.truco}])}
  L.push([['bel','pau','alm'][k%3],ch>=70?'¡Caso resuelto! Este es de los que más pueden caer, así que repásalo una vez más.':'¡Caso resuelto! A por el siguiente.']);
  return {n:(mode==='dci'?'d-':amalia?'a-':'c-')+it.id,lab:(mode==='dci'?'Pregunta ':amalia?'Caso de Amalia ':'Caso ')+(k+1),t:it.title,sub:src,ch,lines:L};
}
let CASE_EPS=null,AMA_EPS=null;
function caseEps(){if(!CASE_EPS)CASE_EPS=(JR?JR.items:[]).filter(x=>['tutoria','aula','diseno'].includes(x.cat)).slice().sort((a,b)=>b.ch-a.ch).map((it,k)=>caseEpisode(it,k,false));return CASE_EPS}
let DCI_EPS=null;
function dciEps(){if(!DCI_EPS)DCI_EPS=(window.DCI?DCI.dev:[]).slice().sort((a,b)=>b.ch-a.ch).map((it,k)=>caseEpisode(it,k,'dci'));return DCI_EPS}
function chapList(s){if(s==='psi')return EPIS.eps;const m=(window.EPIS_MORE||{})[s]||[];return m.map(e=>Object.assign(e,{n:typeof e.n==='string'?e.n:s+'-'+e.n,lab:e.lab||'Capítulo '+(typeof e.n==='string'?e.n.split('-')[1]:e.n)}))}
function amaEps(){if(!AMA_EPS)AMA_EPS=(window.AMA?AMA.cases:[]).slice().sort((a,b)=>b.ch-a.ch).map((it,k)=>caseEpisode(it,k,true));return AMA_EPS}
const epMin=e=>Math.max(1,Math.round(e.lines.reduce((a,l)=>a+(l[0]==='quiz'?14:l[0]==='think'?10:String(l[1]).split(' ').length/2.5+1.2),0)/60));
function caseTiles(list,seenE){return `<div class="vgrid">${list.map(e=>`<button class="tile epi-tile" data-cep="${e.n}"><span class="row" style="gap:6px"><span class="pill ink">${e.ch}% de que caiga</span>${seenE[e.n]?'<span class="pill">Visto</span>':''}</span><span class="t">${esc(e.t)}</span><span class="n">${esc(e.sub)} · unos ${epMin(e)} min</span></button>`).join('')}</div>`}
function tabVideos(s){
  if(!vidsOpen()) return `<div class="box vlock" style="max-width:520px"><h3 style="margin-top:0">Vídeos protegidos</h3>
   <p style="margin-top:0">Escribe la contraseña de los vídeos. Este dispositivo la recordará.</p>
   <form id="vf" class="row" style="gap:10px;align-items:flex-end"><label class="field" style="flex:1;margin:0"><span>Contraseña</span><input id="vpw" type="password" inputmode="numeric" autocomplete="off" required></label><button class="btn dark" type="submit">Ver vídeos</button></form>
   <p class="tip warn" id="vbad" hidden role="alert">Esa no es.</p></div>`;
  const seenE=ST.dev['epi:seen']||{},seen=ST.dev['vid:seen']||{};
  const chaps=chapList(s);const cases=s==='psi'?caseEps():s==='ama'?amaEps():dciEps();
  const heroT={psi:'Paula, Almudena, Raquel, María y Belén te explican el temario',ama:'Las chicas te explican el temario de Amalia',dci:'Las chicas te explican Diseño curricular'}[s];
  const heroP={psi:'Siete capítulos cortos, uno por tema, con voz, pizarras dibujadas por Raquel y una pregunta tipo examen en cada uno. Mejor en horizontal y con sonido.',ama:'Cinco capítulos con su teoría y, debajo, los casos de clase resueltos en voz alta, ordenados por probabilidad.',dci:'Un capítulo por tema, sacado solo de tus apuntes, y debajo las preguntas de desarrollo resueltas en voz alta, ordenadas por probabilidad.'}[s];
  const minsOf=e=>Math.max(1,Math.round(e.lines.reduce((a,l)=>a+(l[0]==='quiz'?14:String(l[1]).split(' ').length/2.5+1.2),0)/60));
  return `<section class="epi-hero"><div class="epi-hero-cast">${CASTK.map(k=>`<figure class="cm mini">${avatar(k)}<figcaption>${esc(EPIS.cast[k].name)}</figcaption></figure>`).join('')}</div>
    <div><h2>${heroT}</h2><p>${heroP}</p></div></section>
   <div class="vgrid" style="margin-top:20px">${chaps.map(e=>`<button class="tile epi-tile" data-ep="${e.n}"><span class="row" style="gap:6px"><span class="pill">${esc(e.lab||'Capítulo '+e.n)}</span>${seenE[e.n]?'<span class="pill ink">Visto</span>':''}</span><span class="t">${esc(e.t)}</span><span class="n">${esc(e.sub)} · ${e.lines.length} escenas · unos ${minsOf(e)} min</span></button>`).join('')}</div>
   <div class="sec"><h2>${s==='dci'?'Preguntas de desarrollo en vídeo':s==='ama'?'Casos de Amalia en vídeo':'Casos prácticos en vídeo'}</h2><span class="small muted">Ordenados por probabilidad de que caigan</span></div>
   ${caseTiles(cases,seenE)}
   ${s==='psi'?`<details class="box" style="margin-top:24px"><summary><b>Versión pizarra sin voz (MP4 para descargar)</b></summary>
   <div class="vgrid" style="margin-top:16px">${VIDS.map(v=>`<article class="vcard"><div class="vwrap"><video controls preload="none" playsinline poster="videos/psico-tema${v.n}.jpg" data-n="${v.n}"><source src="videos/psico-tema${v.n}.mp4" type="video/mp4"></video></div>
    <div class="vmeta"><span class="pill">Tema ${v.n}</span><span class="small muted">${mmss(v.d)}</span>${seen[v.n]?'<span class="pill ink">Visto</span>':''}</div><h3>${esc(v.t)}</h3></article>`).join('')}</div></details>`:''}`;
}
function bindVideos(s){
  const f=$('#vf');
  if(f){$('#vpw').focus();f.onsubmit=e=>{e.preventDefault();if(fnv(norm($('#vpw').value))===VHASH){try{localStorage.setItem(VKEY,VHASH)}catch(e){};render()}else $('#vbad').hidden=false};return}
  const ch=chapList(s);
  document.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>runEpisode(s,ch.find(e=>String(e.n)===b.dataset.ep),ch,'videos'));
  const cl=s==='ama'?amaEps():s==='dci'?dciEps():caseEps();
  document.querySelectorAll('[data-cep]').forEach(b=>b.onclick=()=>runEpisode(s,cl.find(e=>e.n===b.dataset.cep),cl,'videos'));
  document.querySelectorAll('video[data-n]').forEach(vd=>{
    vd.onplay=()=>document.querySelectorAll('video[data-n]').forEach(o=>{if(o!==vd)o.pause()});
    vd.onended=()=>{const m=Object.assign({},(ST.dev['vid:seen']||{}));if(!m[vd.dataset.n]){m[vd.dataset.n]=1;m.u=Date.now();ST.dev['vid:seen']=m;addXP(5);save()}};});
}

/* ---- Tarjetas en bucle ---- */
function runCards(s,list){
  if(!list.length) return toast('No hay tarjetas pendientes. ¡Bien!');
  let i=0;VIEW={busy:true};const queue=list.slice();
  const draw=()=>{
    if(i>=queue.length){VIEW.busy=false;toast('Tarjetas terminadas');go(`#/${s}/tarjetas`);return}
    const c=queue[i];
    mount(shell(s,`<div class="stage"><div class="progress-top"><a href="#/${s}/tarjetas" class="btn">Salir</a><div style="flex:1"><div class="bar w" style="--c:#000"><i style="width:${i/queue.length*100}%"></i></div></div><b>${i+1}/${queue.length}</b></div>${cardHTML(c,false)}<div id="gr"></div></div>`));
    bindCard(c,()=>{const st=ST.cards[c.id];if(st&&st.i===0&&queue.length<60)queue.push(c);i++;draw()});
  };draw();
}
/* ---- Test con corrección inmediata ---- */
function runQuiz(s,title,qs,back){back=back||'tests';
  if(!qs.length) return toast('No hay preguntas aquí');
  let i=0,ans=null,ok=0;VIEW={busy:true};
  const draw=()=>{
    if(i>=qs.length){VIEW.busy=false;addXP(5);save();
      mount(shell(s,`<div class="stage"><div class="box result"><p class="bignum">${ok}/${qs.length}</p><h2>${esc(title)}</h2><p class="lead" style="margin:10px auto">Las que has fallado quedan en "Mis fallos" para repasarlas otro día.</p><div class="row" style="justify-content:center;margin-top:18px"><a class="btn dark" href="#/${s}/${back}">Volver</a></div></div></div>`));return}
    const q=qs[i];
    mount(shell(s,`<div class="stage"><div class="progress-top"><a href="#/${s}/${back}" class="btn">Salir</a><div style="flex:1"><div class="bar w" style="--c:#000"><i style="width:${i/qs.length*100}%"></i></div></div><b>${i+1}/${qs.length}</b></div>
      <div class="qcard" style="border-top:12px solid ${q.part==='joel'?'var(--joel)':q.part==='ariana'?'var(--ariana)':SUBJ[s].c}"><p class="small muted" style="margin:0 0 6px">${esc(title)}</p>${qHTML(q,ans)}</div>
      ${ans!==null?`<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn dark" id="nx">${i+1<qs.length?'Siguiente':'Ver resultado'}</button></div>`:''}</div>`));
    if(ans===null) bindOpts(k=>{ans=k;const good=k===q.a;if(good)ok++;recordQ(q,good);save();draw()});
    else{$('#nx').onclick=()=>{ans=null;i++;draw()};$('#nx').focus();VIEW.key=e=>{if(e.key==='Enter'){ans=null;i++;draw()}}}
  };draw();
}
/* ---- Simulacro de examen ---- */
function runExam(s){
  const E=SUBJ[s].exam;const qs=shuffle(questionsFor(s)).slice(0,E.n);const sel=new Array(qs.length).fill(null);
  let i=0;const t0=Date.now();VIEW={busy:true};
  const draw=()=>{
    const q=qs[i];
    mount(shell(s,`<div class="stage"><div class="progress-top"><button class="btn" id="quit">Abandonar</button><b id="clock">0:00</b><button class="btn dark" id="finish">Entregar</button></div>
     <div class="qcard"><p class="small muted" style="margin:0 0 6px">${ttl?esc(ttl)+' · ':''}Pregunta ${i+1} de ${qs.length}</p>${qHTML(q,null,true,sel[i])}
     <div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn" id="prev" ${i?'':'disabled'}>Anterior</button><button class="btn" id="blank">Dejar en blanco</button><button class="btn y" id="next" ${i<qs.length-1?'':'disabled'}>Siguiente</button></div>
     <div class="qnav">${qs.map((_,k)=>`<button data-j="${k}" class="${sel[k]!==null?'ans':''} ${k===i?'cur':''}" aria-label="Pregunta ${k+1}">${k+1}</button>`).join('')}</div></div></div>`));
    document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{sel[i]=+b.dataset.k;if(i<qs.length-1)i++;draw()});
    VIEW.key=e=>{const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&k<q.o.length){sel[i]=k;if(i<qs.length-1)i++;draw()}};
    $('#prev').onclick=()=>{i--;draw()};$('#next').onclick=()=>{i++;draw()};$('#blank').onclick=()=>{sel[i]=null;if(i<qs.length-1)i++;draw()};
    document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{i=+b.dataset.j;draw()});
    $('#quit').onclick=()=>{if(confirm('¿Abandonar el simulacro? No se guardará la nota.')){VIEW.busy=false;go(`#/${s}/examen`)}};
    $('#finish').onclick=finish;
  };
  const tick=setInterval(()=>{const el=$('#clock');if(el){const sec=Math.floor((Date.now()-t0)/1000);el.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}},1000);
  VIEW.cleanup=()=>clearInterval(tick);
  function finish(){
    const blanks=sel.filter(x=>x===null).length;
    if(blanks&&!confirm(`Tienes ${blanks} en blanco. ¿Entregar igualmente?`))return;
    clearInterval(tick);VIEW.busy=false;
    let a=0,w=0,b=0;qs.forEach((q,k)=>{if(sel[k]===null)b++;else if(sel[k]===q.a){a++;recordQ(q,true)}else{w++;recordQ(q,false)}});
    const pen=s==='ama'?qs.reduce((t,q,k)=>t+(sel[k]!==null&&sel[k]!==q.a?1/(q.o.length-1):0),0):w*E.pen;
    const score=s==='psi'?Math.max(0,(a-pen)/(qs.length/10)):Math.max(0,(a-pen)/qs.length*10);
    const mode=s==='sfpg'?({joel:'Joel',ariana:'Ariana',junto:'Joel + Ariana'})[ST.sfpgMode]:'-';
    ST.exams.push({s,mode,score,a,w,b,n:qs.length,t:Date.now(),u:Date.now()});addXP(10);save();
    SYNC.event({type:'exam',s:SUBJ[s].short,score:fmt(score)});
    const L='abcd';
    mount(shell(s,`<div class="stage"><div class="box result" style="--c:${SUBJ[s].c}"><p class="bignum">${fmt(score)}</p><h2>${score>=9.5?'Matrícula a la vista':score>=7?'Muy bien encaminada':score>=5?'Aprobado, a por más':'Hoy toca repasar fallos'}</h2>
     <p class="lead" style="margin:10px auto">${a} bien · ${w} mal · ${b} en blanco. Sin penalización serían ${fmt(a/qs.length*10)}.</p>
     <div class="row" style="justify-content:center;margin-top:14px"><button class="btn dark" id="retry">Otro simulacro</button><a class="btn" href="#/${s}/tests">Repasar fallos</a></div></div>
     <div class="sec"><h2>Corrección</h2></div>
     <div class="stack">${qs.map((q,k)=>`<div class="qcard"><p class="small muted" style="margin:0">${k+1}. ${sel[k]===null?'En blanco':sel[k]===q.a?'Bien':'Mal'}</p><p class="qtext" style="font-size:18px;margin:6px 0 10px">${esc(q.q)}</p>
       <div class="opts">${q.o.map((o,j)=>`<div class="opt ${j===q.a?'right':j===sel[k]?'wrong':''}"><span class="L">${L[j]}</span><span>${esc(o)}</span></div>`).join('')}</div>${q.e?`<div class="expl">${esc(q.e)}</div>`:''}</div>`).join('')}</div></div>`));
    $('#retry').onclick=()=>runExam(s);
  }
  draw();
}
/* ---- Desarrollo / casos ---- */
function runDev(s,d,back){back=back||'desarrollo';
  VIEW={busy:true};const prev=ST.dev[d.id];
  const words=txt=>{const m=txt.match(/[A-ZÁÉÍÓÚÑ][\wáéíóúñü-]+(?: y [A-ZÁÉÍÓÚÑ][\wáéíóúñü-]+)?|\b(?:19|20)\d\d\b|\bart\. ?\d+|\b\d+\/\d{4}\b/g)||[];return [...new Set(m.filter(w=>!/^(Defino|Relaciono|Prescriptivo|Propuesta|Reflexión|Primero|Técnicas|Evaluación|Crítica|Mejora|Datos|Pregunta|Apertura|Cierre|Antes|Durante|Final|Regulación|Rendimiento|Diagnóstico|Mostrar|Grupos|Sesión|Obstáculos|Aplicación|Actividad|Arts|Composición|Ciclo|Artículos|Problemas|Técnica|Riesgos|Comparación|Concepto|Pruebas|Hetero|Evidencia|Cuándo|Lo|La|El|Los|Las|Mis|Es|No|Con|Sin|Si|Yo|Tú|En|Un|Una|Y)$/.test(w)))]};
  mount(shell(s,`<div class="stage" style="max-width:900px"><div class="progress-top"><a href="#/${s}/${back}" class="btn">Salir</a><button class="btn y" id="pomo2">Pomodoro</button></div>
   <div class="box" style="border-top:12px solid ${SUBJ[s].c}"><h2>${esc(d.title)}</h2><p class="prompt" style="margin-top:14px">${esc(d.q)}</p></div>
   <div class="box" style="margin-top:20px"><h3>1. Escribe lo que recuerdes</h3><p class="small muted" style="margin-top:0">Sin mirar nada. Vale con un esquema: lo que cuenta es sacarlo de la memoria.</p>
   <label class="sr" for="ans">Tu respuesta</label><textarea id="ans" placeholder="Empieza por definir con autor y normativa…">${esc(prev&&prev.txt||'')}</textarea>
   <div class="row" style="margin-top:12px;justify-content:space-between"><span class="small muted" id="wc"></span><button class="btn dark" id="cmp">Comparar con el modelo</button></div></div>
   <div id="after"></div></div>`));
  const ta=$('#ans');const wc=()=>{$('#wc').textContent=(ta.value.trim().split(/\s+/).filter(Boolean).length)+' palabras'};wc();ta.oninput=wc;
  $('#pomo2').onclick=()=>Pomo.start();
  $('#cmp').onclick=()=>{
    const txt=ta.value.toLowerCase();
    const items=d.check.map((c,k)=>{const ws=words(c);const hits=ws.filter(w=>txt.includes(w.toLowerCase()));const auto=ws.length&&hits.length>=Math.ceil(ws.length/2);return {c,k,hits,auto,ws}});
    $('#after').innerHTML=`<div class="grid2" style="margin-top:20px"><div class="box"><h3>2. Marca lo que has cubierto</h3><p class="small muted" style="margin-top:0">Hemos premarcado lo que parece que aparece en tu texto (autores, leyes, años). Revísalo tú.</p>
     <div class="check">${items.map(it=>`<label><input type="checkbox" data-k="${it.k}" ${it.auto?'checked':''}><span>${esc(it.c)}${it.hits.length?` <span class="small">(${it.hits.map(h=>`<span class="hit">${esc(h)}</span>`).join(' ')})</span>`:''}</span></label>`).join('')}</div>
     <div class="row" style="margin-top:12px"><button class="btn dark" id="savedev">Guardar y terminar</button></div></div>
     <div class="box"><h3>3. Respuesta modelo</h3><div class="model">${esc(d.model)}</div></div></div>`;
    $('#after').scrollIntoView({behavior:'smooth'});
    $('#savedev').onclick=()=>{const n=document.querySelectorAll('.check input:checked').length;const score=n/d.check.length;
      ST.dev[d.id]={txt:ta.value,score,t:Date.now(),u:Date.now()};addXP(15);save();VIEW.busy=false;
      toast(`Guardado: ${Math.round(score*100)}% cubierto`);go(`#/${s}/${back}`);};
  };
}

/* ================= GRUPO ================= */
function ago(ts){const s=Math.round((Date.now()-ts)/1000);if(s<60)return 'ahora';if(s<3600)return `hace ${Math.round(s/60)} min`;if(s<86400)return `hace ${Math.round(s/3600)} h`;return new Date(ts).toLocaleDateString('es-ES',{day:'numeric',month:'short'})}
function dur(a,b){const m=Math.round((b-a)/60000);return m<60?`${m} min`:`${Math.floor(m/60)} h ${m%60} min`}
const COLORS=['var(--pce)','var(--psi)','var(--joel)','var(--ariana)','var(--violet)','var(--yellow)'];
const colorOf=n=>COLORS[[...String(n)].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
function viewGrupo(){
  mount(shell('grupo',`<h1>Grupo</h1><p class="lead">Quién está estudiando ahora, desde dónde se ha conectado cada uno y cómo va la clasificación. Sala: <b>${esc(ST.room)}</b>.</p>
   <div id="grupo-live">${grupoInner()}</div>`));
  lastGrupo=null;
}
// Se actualiza solo esta parte, como mucho cada 2 s y sin mover el scroll ni rehacer el menú.
let lastGrupo=null,grupoT=null;
function updateGrupo(){if(grupoT)return;grupoT=setTimeout(()=>{grupoT=null;const el=document.getElementById('grupo-live');if(!el)return;
  const html=grupoInner();if(html===lastGrupo)return;lastGrupo=html;
  const open=[...el.querySelectorAll('details[open]')].map(d=>d.id);el.innerHTML=html;open.forEach(id=>{const d=document.getElementById(id);if(d)d.open=true});},2000);}
function grupoInner(){
  const st=SYNC.state;const on=SYNC.online().sort((a,b)=>a.since-b.since);
  const hist=Object.entries(st.hist).flatMap(([id,items])=>items.map(x=>Object.assign({id},x))).sort((a,b)=>b.start-a.start).slice(0,80);
  const board=Object.values(st.board).sort((a,b)=>(b.xp||0)-(a.xp||0));
  return `${st.status!=='on'?`<div class="box" style="margin-top:18px;background:#FFE9E6"><h3>${st.status==='try'?'Conectando con el servidor…':'Sin conexión de sincronización'}</h3><p style="margin:0">${esc(st.error||'Tu progreso se guarda en este dispositivo igualmente y se subirá en cuanto vuelva la conexión.')}</p></div>`:''}
   <div class="sec"><h2>Conectados ahora · ${on.length}</h2></div>
   ${on.length?`<div class="people">${on.map(p=>`<div class="person"><div class="row" style="flex-wrap:nowrap"><div class="avatar" style="--c:${colorOf(p.name)}">${esc((p.name||'?')[0].toUpperCase())}</div><div><div class="nm">${esc(p.name)}${p.id===ST.user.deviceId?' (tú)':''}</div><div class="dv">${esc(p.device)}</div></div></div>
     <dl class="kv small" style="margin-top:10px"><dt>IP</dt><dd>${esc(p.ip||'—')}${p.city?` · ${esc(p.city)}`:''}</dd><dt>Está en</dt><dd>${esc(p.where||'—')}</dd><dt>Desde</dt><dd>${new Date(p.since).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})} (${dur(p.since,Date.now())})</dd></dl></div>`).join('')}</div>`:`<div class="empty">Nadie conectado ahora mismo${st.status==='on'?' aparte de ti… o la conexión aún está cargando.':'.'}</div>`}
   <div class="grid2" style="margin-top:30px"><div><div class="sec" style="margin-top:0"><h2>Clasificación</h2></div>
     ${board.length?`<div class="box"><ol class="list board">${board.map((b,k)=>`<li><span class="pos">${k+1}</span><div class="avatar" style="--c:${colorOf(b.name)}">${esc((b.name||'?')[0].toUpperCase())}</div><div style="flex:1"><b>${esc(b.name)}</b>${b.dev&&board.filter(x=>SYNC.keyOf(x.name)===SYNC.keyOf(b.name)).length>1?` <span class="small muted">(${esc(b.dev)})</span>`:''}${b.uid&&b.uid===ST.user.uid?' <span class="pill" style="padding:2px 8px">tú</span>':''}<div class="small">${b.xp||0} puntos · racha ${b.streak||0} · SFPG ${b.m?b.m.sfpg:0}% · PCE ${b.m?b.m.pce:0}% · Psico ${b.m?b.m.psi:0}% · Amalia ${b.m&&b.m.ama?b.m.ama:0}% · Diseño ${b.m&&b.m.dci?b.m.dci:0}%</div></div></li>`).join('')}</ol></div>`:'<div class="empty">La clasificación aparece cuando alguien estudia con la sincronización activa.</div>'}</div>
     <div><div class="sec" style="margin-top:0"><h2>Actividad</h2></div><div class="box">${st.feed.length?`<ul class="list">${st.feed.slice(0,12).map(e=>`<li><b>${esc(e.name)}</b> ${e.type==='join'?`se ha conectado desde ${esc(e.device)}`:e.type==='exam'?`ha sacado un ${esc(e.score)} en el simulacro de ${esc(e.s)}`:e.type==='session'?`ha terminado una sesión de ${e.n} pasos`:'está estudiando'} <span class="small muted">${ago(e.ts)}</span></li>`).join('')}</ul>`:'<p class="muted" style="margin:0">Aquí verás en directo lo que va haciendo la gente de la sala mientras tienes la app abierta.</p>'}</div></div></div>
   <div class="sec"><h2>Historial de conexiones</h2><span class="small muted">Últimas ${hist.length}</span></div>
   ${hist.length?`<div class="tablewrap"><table><thead><tr><th>Quién</th><th>Dispositivo</th><th>IP</th><th>Entró</th><th>Duración</th></tr></thead><tbody>${hist.map(h=>`<tr><td><b>${esc(h.name)}</b></td><td>${esc(h.device)}</td><td>${esc(h.ip)}${h.city?`<br><span class="small muted">${esc(h.city)}</span>`:''}</td><td>${new Date(h.start).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td>${dur(h.start,h.last)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">El historial se rellena solo cada vez que alguien abre la app.</div>'}
   <p class="small muted" style="margin-top:18px;max-width:70ch">El nombre del dispositivo se detecta del navegador (sistema, modelo si el navegador lo da, y navegador); los navegadores no dejan leer el nombre real del ordenador, así que cada persona puede cambiarlo en Datos. Todo esto viaja por un servidor MQTT público y gratuito: cualquiera que conozca el código de sala podría verlo.</p>`;
}

/* ================= DATOS ================= */
function viewDatos(){
  const st=SYNC.state;
  mount(shell('datos',`<h1>Datos</h1><p class="lead">Tu progreso vive en este navegador y se copia solo a la sala. Además puedes guardarlo en un archivo.</p>
   <div class="grid2" style="margin-top:22px">
   <form class="box" id="pf"><h3>Tú y este dispositivo</h3>
     <label class="field"><span>Tu nombre</span><input name="name" value="${esc(ST.user.name)}" maxlength="30"></label>
     <label class="field"><span>Nombre de este dispositivo</span><input name="alias" value="${esc(ST.user.alias)}" maxlength="40"></label>
     <label class="field"><span>Código de sala</span><input name="room" value="${esc(ST.room)}" maxlength="40" pattern="[a-zA-Z0-9_-]+"></label>
     <p class="small muted">Todos los que pongáis el mismo código os veis en Grupo. Si cambias el nombre y ya existe en la sala, te preguntará si eres la misma persona antes de juntar nada.</p>
     <label class="field"><span>Duración del pomodoro</span><select name="pomo">${[15,20,25,30,45].map(m=>`<option ${ST.pomo===m?'selected':''} value="${m}">${m} min</option>`).join('')}</select></label>
     <button class="btn dark" type="submit">Guardar cambios</button></form>
   <div class="stack"><div class="box"><h3>Copia en archivo</h3><p style="margin-top:0">Descarga un JSON con todo tu progreso. Para recuperarlo, impórtalo aquí (se mezcla con lo que ya tengas).</p>
     <div class="row"><button class="btn y" id="exp">Exportar JSON</button><label class="btn" for="imp">Importar JSON</label><input type="file" id="imp" accept="application/json,.json" class="sr"></div></div>
   <div class="box"><h3>Sincronización</h3><dl class="kv small"><dt>Estado</dt><dd>${st.status==='on'?'Conectada':st.status==='try'?'Conectando':'Desconectada'}</dd><dt>Servidor</dt><dd>${esc(st.broker||'—')}</dd><dt>Tu IP</dt><dd>${esc(st.ip||'—')}</dd><dt>Dispositivo detectado</dt><dd id="autodev">—</dd></dl>
     <div class="row" style="margin-top:12px"><button class="btn y" id="pull">Pedir mi progreso a la sala</button><button class="btn" id="resync">Reconectar</button></div></div>
   <div class="box"><h3>Empezar de cero</h3><p style="margin-top:0">Borra el progreso de este navegador. Lo que ya esté en la sala volverá a bajar si mantienes el mismo nombre.</p><button class="btn" id="reset" style="background:#FFC2BD">Borrar progreso local</button></div></div></div>`));
  SYNC.detectDevice().then(d=>{const el=$('#autodev');if(el)el.textContent=d.auto+' · '+d.screen});
  $('#pf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const room=(f.get('room')||ROOM_DEFAULT).trim().replace(/[^a-zA-Z0-9_-]/g,'')||ROOM_DEFAULT;
    const nm=(f.get('name')||'').trim()||ST.user.name;const nameChanged=SYNC.keyOf(nm)!==SYNC.keyOf(ST.user.name);
    const changed=room!==ST.room||nm!==ST.user.name||f.get('alias').trim()!==ST.user.alias;
    ST.room=room;ST.pomo=+f.get('pomo');
    if(nameChanged){save();chooseIdentity(nm,f.get('alias').trim());return}
    ST.user.name=nm;ST.user.alias=f.get('alias').trim();save();
    if(changed) SYNC.reconnect(Object.assign({},ST.user),ST.room);toast('Cambios guardados');render();};
  $('#exp').onclick=()=>{const blob=new Blob([JSON.stringify(ST,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`almudena-study-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('JSON descargado')};
  $('#imp').onchange=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);mergeRemote(j);if(j.exams)ST.exams=ST.exams;ST.xp=Math.max(ST.xp,j.xp||0);save();toast('Progreso importado');render()}catch(err){toast('Ese archivo no es un JSON de Almudena Study')}};r.readAsText(file)};
  $('#resync').onclick=()=>{SYNC.reconnect(Object.assign({},ST.user),ST.room);toast('Reconectando')};
  $('#pull').onclick=()=>{toast(SYNC.refresh()?'Pidiendo tu progreso; se mezcla con el de aquí':'Sin conexión: lo pedirá al reconectar')};
  $('#reset').onclick=()=>{if(confirm('¿Seguro? Se borrará el progreso de este navegador.')){const u=ST.user,room=ST.room;ST=blank();ST.user=u;ST.room=room;try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){};SYNC.refresh();toast('Progreso local borrado; lo de la sala vuelve a bajar');render()}};
}

/* ================= UTILIDADES ================= */
function toast(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
const Pomo={el:null,end:0,rest:false,timer:null,
  start(){this.rest=false;this.end=Date.now()+ST.pomo*60e3;this.show()},
  show(){if(!this.el){this.el=document.createElement('div');this.el.className='pomo';document.body.appendChild(this.el)}
    this.el.innerHTML=`<span>${this.rest?'Descanso':'Foco'}</span><span class="time" aria-live="off"></span><button aria-label="Parar pomodoro">Parar</button>`;
    this.el.classList.toggle('rest',this.rest);this.el.querySelector('button').onclick=()=>this.stop();
    clearInterval(this.timer);this.timer=setInterval(()=>this.tick(),500);this.tick()},
  tick(){const left=Math.max(0,this.end-Date.now());const m=Math.floor(left/60000),s=Math.floor(left/1000)%60;this.el.querySelector('.time').textContent=m+':'+String(s).padStart(2,'0');
    if(!left){if(!this.rest){this.rest=true;this.end=Date.now()+5*60e3;toast('Descanso de 5 minutos. Levántate y bebe agua.');addXP(10);save();this.show()}else{toast('Vuelta al foco');this.start()}}},
  stop(){clearInterval(this.timer);if(this.el)this.el.remove();this.el=null}};

/* ================= ARRANQUE ================= */
let subscribed=false;
function onSync(){const [r]=route();if(!busy()&&r==='grupo')updateGrupo();updateDots();}
function startSync(){
  SYNC.state.onProgress=r=>mergeRemote(r);
  SYNC.state.getPayload=()=>PROBING||!ST.user?null:[progressPayload(),boardPayload()];
  if(!subscribed){subscribed=true;SYNC.subscribe(onSync);}
  SYNC.connect(Object.assign({},ST.user),ST.room);
  save(); // queda en espera hasta recibir lo que hay en la sala
}
// Al volver a la app (otra pestaña, móvil desbloqueado…) se vuelve a pedir el progreso.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ST.user&&SYNC.state.me)SYNC.refresh()});
function updateDots(){const st=SYNC.state;const dot=st.status==='on'?'on':st.status==='try'?'try':'';const on=SYNC.online().length;
  const rs=document.querySelector('.rail .sync');if(rs)rs.innerHTML=`<span class="dot ${dot}"></span>${st.status==='on'?`Sincronizado · ${on} en línea`:st.status==='try'?'Conectando…':'Sin sincronizar'}`;
  const mt=document.querySelector('.mobile-top .pill');if(mt)mt.innerHTML=`<span class="dot ${dot}"></span>${on} en línea`;}
const params=new URLSearchParams(location.search);
if(params.get('sala')){ST.room=params.get('sala').replace(/[^a-zA-Z0-9_-]/g,'')||ROOM_DEFAULT;try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
/* ================= OPOSICIONES (candado propio) ================= */
const OKEY='almstudy:opo',OHASH='1xb6u6q';
const opoOpen=()=>{try{return localStorage.getItem(OKEY)===OHASH}catch(e){return false}};
const OP=window.OPO||null;
const OCX=window.OPO_CARDX||[];
const OCARDS=OP?OP.cards.map((c,i)=>{const X=OCX[i]||[];return {id:'opo:c'+i,s:'opo',blk:c[0],tag:OP.blocks[c[0]].t,f:c[1],b:c[2],x:(X[0]||'')+(c[3]&&c[3]!=='—'?(X[0]?'\n':'')+'Truco: '+c[3]:''),ej:X[1]||''}}):[];
const OQS=OP?OP.qs.map((q,i)=>({id:'opo:q'+i,s:'opo',blk:q[0],q:q[1],o:q[2],a:q[3],e:q[4]&&q[4]!=='—'?q[4]:''})):[];
const OR=window.OPO_REAL||{qs:[],style:[]};
const OREAL=OR.qs.map((q,i)=>({id:'opo:r'+i,s:'opo',blk:q[0],q:q[1],o:q[2],a:q[3],e:q[4],note:q[5]||'',real:true,n:i<64?String(i+1):'R'+(i-63)}));
OR.style.forEach((q,i)=>OQS.push({id:'opo:s'+i,s:'opo',blk:q[0],q:q[1],o:q[2],a:q[3],e:q[4]}));
OREAL.forEach(q=>OQS.push(q));
const GENB=['ce','igual','proc','l40','empleo','local','uzesp'];
function opoState(){ST.opo=ST.opo||{seen:{},dates:{},upd:{}};return ST.opo}
function opoDate(k){return opoState().dates[k]||OP.tracks[k].exam1||''}
function opoDays(k){const d=opoDate(k);return d?Math.ceil((new Date(d+'T09:00:00')-Date.now())/DAY):null}
const ofmt=d=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'});
function opoBlocksFor(k){return Object.entries(OP.blocks).filter(([b,v])=>v[k].length)}
function blkScore(b){const cs=OCARDS.filter(c=>c.blk===b),qs=OQS.filter(q=>q.blk===b);const n=cs.length+qs.length;if(!n)return 0;
  return Math.round((cs.filter(cardKnown).length+qs.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length)/n*100)}
function temasSeen(k){const s=opoState().seen;return OP.temario[k].filter((_,i)=>s[k+(i+1)]).length}
function viewOpo(tab){
  if(!OP){mount(shell('opo','<div class="box">Falta el archivo opo.js.</div>'));return}
  if(!opoOpen()){
    mount(shell('opo',`<div class="stage" style="max-width:520px"><form class="box who" id="opf"><h2 style="margin-top:0">Oposiciones</h2>
     <p class="muted" style="margin-top:0">Esta parte tiene su propia contraseña. Lo que estudies aquí no se comparte con el grupo.</p>
     <label class="field"><span>Contraseña</span><input id="opw" type="password" autocomplete="off" required></label>
     <p class="tip warn" id="opbad" role="alert" hidden>Esa no es. Prueba otra vez.</p>
     <button class="btn dark big" type="submit">Entrar</button></form></div>`));
    $('#opw').focus();
    $('#opf').onsubmit=e=>{e.preventDefault();if(fnv(norm($('#opw').value))===OHASH){try{localStorage.setItem(OKEY,OHASH)}catch(e){};render()}else $('#opbad').hidden=false};return;
  }
  const tabs=[['dia','Plan de cada día'],['clases','Clases para tontos'],['resumen','Resumen y novedades'],['uz','Unizar A1'],['ay','Ayuntamiento (en espera)'],['plan','Bloques'],['esquemas','Esquemas'],['tarjetas','Tarjetas'],['tests','Tests y simulacros'],['nota','Calcular nota']];
  if(!tabs.find(t=>t[0]===tab))tab='dia';
  let body='';
  if(tab==='dia')body=opoDia();
  if(tab==='clases')body=opoClases();
  if(tab==='esquemas')body=opoEsq();
  if(tab==='resumen')body=opoResumen();
  if(tab==='uz'||tab==='ay')body=opoTrack(tab);
  if(tab==='plan')body=opoPlan();
  if(tab==='tarjetas')body=opoCardsTab();
  if(tab==='tests')body=opoTestsTab();
  if(tab==='nota')body=opoNota();
  mount(shell('opo',`<header class="subhead" style="--c:var(--opo)">${(()=>{const d=opoDays('uz');return d===null||d<0?'':`<div class="opcount"><b>${d===0?'¡Hoy!':d}</b><span>${d===0?'es el examen':d===1?'día para Unizar':'días para Unizar'}</span><small>sábado 23 ene · 10:30</small></div>`})()}<h1>Oposiciones TIC</h1>
   <div class="meta"><span class="pill ink">Unizar A1 · OPO-06/2026</span><span class="pill">Ayuntamiento de Zaragoza A2 · en espera</span></div>
   <p style="margin:12px 0 0;max-width:64ch">Objetivo: Unizar, 23 de enero. El Ayuntamiento queda en espera y la app avisa si salen plazas. 24 años y la plaza antes de los 25: a por ello.</p></header>
   <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${k===tab}" data-tab="${k}">${l}</button>`).join('')}</div>
   <div id="tabbody">${body}</div>`));
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(`#/opo/${b.dataset.tab}`));
  bindOpo(tab);
}
function opoUpdBox(k){
  const u=opoState().upd[k]||{};const T=OP.tracks[k];
  const when=u.t?new Date(u.t).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'nunca';
  let st='';
  if(u.err) st=`<p class="small" style="margin:6px 0 0">La última comprobación (${when}) no pudo leer la web oficial. Ábrela tú con el botón.</p>`;
  else if(u.news&&u.news.length) st=`<div class="tip warn" style="margin-top:8px"><b>¡Hay novedades!</b> ${OP.tracks[k].kw?'Aparece en la web de empleo:':'Fechas nuevas en la web oficial:'} ${u.news.map(n=>`<br>· <b>${esc(n.d)}</b> ${esc(n.ctx)}`).join('')}<div class="row" style="margin-top:8px"><button class="btn" data-seen="${k}">Ya lo he visto</button></div></div>`;
  else st=`<p class="small" style="margin:6px 0 0">Comprobado ${when}: ${u.t?'sin novedades nuevas.':'todavía no se ha comprobado.'}</p>`;
  return `<div class="box" style="border-top:10px solid ${T.color}"><h3 style="margin-top:0">${esc(T.short)} · ${T.standby?'en espera':esc(T.code)}</h3>
   <p style="margin:0 0 6px"><b>${T.standby?'Estado':'Siguiente paso'}:</b> ${esc(T.next)}</p>
   ${(()=>{const d=opoDays(k);return d===null?'':`<p style="margin:0"><span class="pill ink">${d<0?'Fecha pasada':d===0?'¡Es hoy!':'Faltan '+d+' días'}</span> ${ofmt(opoDate(k))}</p>`})()}
   ${st}<div class="row" style="margin-top:10px"><a class="btn dark" href="${T.page}" target="_blank" rel="noopener">Abrir web oficial</a><button class="btn" data-chk="${k}">Comprobar ahora</button></div></div>`;
}
function opoResumen(){
  const tot=(k)=>OP.temario[k].length;
  return `<div class="grid2">${opoUpdBox('uz')}${opoUpdBox('ay')}</div>
   <div class="box" style="margin-top:16px"><h3 style="margin-top:0">Mis fechas</h3><p class="muted" style="margin-top:0">Cuando salga una fecha (por ejemplo, el primer ejercicio de Unizar), apúntala y la app cuenta los días.</p>
    <div class="grid2"><label class="field"><span>Próximo examen Unizar</span><input type="date" data-date="uz" value="${opoDate('uz')}"></label><label class="field"><span>Próximo examen Ayuntamiento</span><input type="date" data-date="ay" value="${opoState().dates.ay||''}"></label></div></div>
   <div class="sec"><h2>Cómo vas</h2></div>
   <div class="tiles">${['uz','ay'].map(k=>{const n=temasSeen(k);return `<a class="tile" href="#/opo/${k}"><span class="t">${esc(OP.tracks[k].short)}: temas vistos</span><span class="n">${n} de ${tot(k)}</span><div class="bar" style="--c:${OP.tracks[k].color}"><i style="width:${n/tot(k)*100}%"></i></div></a>`}).join('')}
    <a class="tile" href="#/opo/tarjetas"><span class="t">Tarjetas sabidas</span><span class="n">${OCARDS.filter(cardKnown).length} de ${OCARDS.length}</span><div class="bar" style="--c:var(--opo)"><i style="width:${OCARDS.filter(cardKnown).length/OCARDS.length*100}%"></i></div></a>
    <a class="tile" href="#/opo/tests"><span class="t">Preguntas acertadas</span><span class="n">${OQS.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length} de ${OQS.length}</span><div class="bar" style="--c:var(--opo)"><i style="width:${OQS.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length/OQS.length*100}%"></i></div></a></div>
   <p class="small muted" style="margin-top:18px">La app mira las dos webs oficiales al entrar aquí (como mucho cada 6 horas) y avisa si aparece una fecha nueva en sus anuncios. Si la web no deja leerla, te lo dice y puedes abrirla con el botón. Datos comprobados por última vez a mano el 27/12/2026.</p>`;
}
function opoTrack(k){
  const T=OP.tracks[k];const seen=opoState().seen;
  const blkOf=n=>Object.entries(OP.blocks).filter(([b,v])=>v[k].includes(n)).map(([b,v])=>({b,both:v.uz.length&&v.ay.length}));
  return `${opoUpdBox(k)}
   <div class="sec"><h2>El proceso</h2></div><div class="box"><dl class="olist">${T.facts.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
   <div class="sec"><h2>Cómo es el examen</h2></div><div class="tiles">${T.exam.map(e=>`<div class="tile" style="cursor:default"><span class="t">${esc(e.k)}</span><span>${esc(e.d)}</span>${e.pen?`<span class="pill ink" style="align-self:flex-start">Cada error resta ${e.pen===1/3?'⅓':'¼'}</span>`:''}</div>`).join('')}</div>
   <div class="sec"><h2>Calendario oficial</h2></div><div class="box"><ol class="otl">${T.timeline.map(([d,t])=>`<li><b>${ofmt(d)}</b><span>${esc(t)}</span></li>`).join('')}<li class="nx"><b>Lo siguiente</b><span>${esc(T.next)}</span></li></ol></div>
   <div class="sec"><h2>Temario: ${OP.temario[k].length} temas</h2><span class="muted small">Marca los que ya has estudiado. ★ = también entra en la otra oposición.</span></div>
   <div class="box"><ol class="otem">${OP.temario[k].map((t,i)=>{const n=i+1,bs=blkOf(n);const both=bs.some(x=>x.both);
     return `<li><label><input type="checkbox" data-seen="${k}${n}" ${seen[k+n]?'checked':''}> <span><b>${n}.</b> ${esc(t)} ${both?'<b title="También entra en la otra oposición">★</b>':''}</span></label></li>`}).join('')}</ol></div>
   <div class="sec"><h2>Enlaces oficiales y exámenes</h2></div><div class="box"><ul>${T.links.map(([l,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(l)}</a></li>`).join('')}</ul></div>`;
}
function opoPlan(){
  const rows=Object.entries(OP.blocks).map(([b,v])=>({b,v,both:v.uz.length>0&&v.ay.length>0,n:v.uz.length+v.ay.length,sc:blkScore(b)}));
  rows.sort((a,b)=>(b.both-a.both)||(b.n-a.n));
  return `<div class="box"><h3 style="margin-top:0">La idea</h3><p style="margin:0">Estudia por bloques, no por temas sueltos. Cada bloque te sirve para los temas que pone de cada oposición. Hasta el 23 de enero, prioriza los bloques de Unizar y deja «Solo Ayuntamiento» para cuando salgan plazas. Los ★ te servirán también para la próxima del Ayuntamiento. Repasa cada bloque con sus tarjetas y su test. En los test, deja en blanco si dudas entre más de dos opciones: en Unizar un error resta ⅓ y en el Ayuntamiento ¼.</p></div>
   <div class="sec"><h2>Bloques en orden</h2></div><div class="tiles">${rows.map(r=>`<div class="tile" style="cursor:default"><span class="t">${r.both?'★ ':''}${esc(r.v.t)}</span>
    <span class="n">Unizar: ${r.v.uz.length?'temas '+r.v.uz.join(', '):'no entra'}<br>Ayuntamiento: ${r.v.ay.length?'temas '+r.v.ay.join(', '):'no entra'}</span>
    <div class="bar" style="--c:var(--opo)"><i style="width:${r.sc}%"></i></div>
    <div class="row"><button class="btn" data-bc="${r.b}">Tarjetas</button><button class="btn" data-bq="${r.b}">Test</button></div></div>`).join('')}</div>
   <div class="sec"><h2>Para el práctico y el oral</h2></div><div class="box"><ul style="margin:0">
    <li>Unizar: el 2.º y el 3.º ejercicio son de hasta 5 horas y por escrito. Practica escribir respuestas ordenadas: contexto, solución, justificación con normativa (ENS, RGPD, LCSP) y riesgos.</li>
    <li>El supuesto de Unizar se lee en público: lee tus respuestas en voz alta mientras practicas.</li>
    <li>Ayuntamiento: el supuesto práctico es el mismo día que el test y solo se corrige si apruebas el test. El 2.º ejercicio es oral: practica exponer un tema en voz alta con reloj.</li>
    <li>Tu experiencia dando Redes Locales, Montaje y Sistemas Operativos en Red te da ventaja en la parte de sistemas y redes: úsala para ir rápida ahí y gastar tiempo en la normativa.</li></ul></div>`;
}
function opoCardsTab(){
  const due=OCARDS.filter(cardDue);const tags=Object.keys(OP.blocks).filter(b=>OCARDS.some(c=>c.blk===b));
  return `<div class="grid2"><div class="box"><h3>${due.length} tarjetas para hoy</h3><p class="muted" style="margin-top:0">${OCARDS.filter(cardKnown).length} de ${OCARDS.length} ya en la memoria larga.</p>
   <div class="row"><button class="btn dark" id="ocgo" ${due.length?'':'disabled'}>Repasar ${Math.min(due.length,20)}</button><button class="btn" id="ocall">Todas mezcladas</button></div></div>
   <div class="box"><h3>Ojo</h3><p style="margin:0">Las tarjetas son datos de ley y de técnica que caen mucho en test. Comprueba siempre la última versión de cada norma: las leyes cambian.</p></div></div>
   <div class="sec"><h2>Por bloques</h2></div><div class="tiles">${tags.map(b=>{const sub=OCARDS.filter(c=>c.blk===b);return `<button class="tile" data-bc="${b}"><span class="t">${esc(OP.blocks[b].t)}</span><span class="n">${sub.length} tarjetas · ${sub.filter(cardDue).length} pendientes</span><div class="bar" style="--c:var(--opo)"><i style="width:${sub.filter(cardKnown).length/sub.length*100}%"></i></div></button>`}).join('')}</div>`;
}
function opoTestsTab(){
  const tags=Object.keys(OP.blocks).filter(b=>OQS.some(q=>q.blk===b));const fails=OQS.filter(qFailed);
  const nR=OREAL.filter(q=>OP.blocks[q.blk].uz.length).length;const nU=Math.min(100,OQS.filter(q=>OP.blocks[q.blk].uz.length).length),nA=Math.min(64,OQS.filter(q=>OP.blocks[q.blk].ay.length).length);
  return `<div class="grid2"><div class="box" style="border-top:10px solid ${OP.tracks.uz.color}"><h3 style="margin-top:0">Simulacro Unizar</h3><p style="margin-top:0">${nU} preguntas como en el real: 20 % general y el resto específica, 4 opciones, 90 minutos, cada error resta ⅓. Nota sobre 25.</p><button class="btn dark" data-sim="uz">Empezar</button></div>
   <div class="box" style="border-top:10px solid ${OP.tracks.ay.color}"><h3 style="margin-top:0">Simulacro Ayuntamiento (para cuando vuelva a salir)</h3><p style="margin-top:0">${nA} preguntas, 4 opciones, 69 minutos, cada error resta ¼, en blanco no resta. Nota sobre 10 (aprobado con 5).</p><button class="btn dark" data-sim="ay">Empezar</button></div></div>
   <div class="box" style="margin-top:16px;border-top:10px solid var(--opo)"><h3 style="margin-top:0">Examen real · Ayuntamiento de Zaragoza, 17/12/2026</h3>
   <p style="margin-top:0">Las 64 preguntas y las 5 de reserva del examen de Técnica/o Medio Informática/o, con la plantilla provisional del Tribunal. Muchas valen también para Unizar, y por eso entran en su simulacro, marcadas como «Pregunta real».</p>
   <div class="row"><button class="btn dark" id="oreal">Hacerlo como el día del examen (64 preguntas, 69 min, −¼)</button><button class="btn" id="orealuz">Solo las que entran en Unizar (${nR})</button></div></div>
   <div class="row" style="margin-top:16px"><button class="btn" id="oqmix">20 preguntas al azar</button><button class="btn" id="oqf" ${fails.length?'':'disabled'}>Mis fallos (${fails.length})</button></div>
   <p class="small muted">Las preguntas sin la marca «Pregunta real» las he escrito a partir del temario y la normativa, algunas imitando el estilo del examen real del Ayuntamiento.</p>
   <div class="sec"><h2>Por bloques</h2></div><div class="tiles">${tags.map(b=>{const sub=OQS.filter(q=>q.blk===b);const ok=sub.filter(q=>ST.qs[q.id]&&ST.qs[q.id].last===1).length;return `<button class="tile" data-bq="${b}"><span class="t">${esc(OP.blocks[b].t)}</span><span class="n">${sub.length} preguntas · ${ok} bien</span><div class="bar" style="--c:var(--opo)"><i style="width:${ok/sub.length*100}%"></i></div></button>`}).join('')}</div>`;
}
function opoNota(){
  return `<div class="grid2">${['uz','ay'].map(k=>{const e=OP.tracks[k].exam[0];return `<div class="box" style="border-top:10px solid ${OP.tracks[k].color}"><h3 style="margin-top:0">${esc(OP.tracks[k].short)} · test</h3>
   <div class="grid2"><label class="field"><span>Aciertos</span><input type="number" min="0" max="${e.n}" data-n="${k}a" value="0"></label><label class="field"><span>Errores</span><input type="number" min="0" max="${e.n}" data-n="${k}e" value="0"></label></div>
   <p class="bignum" id="nt${k}" style="font-size:44px;margin:8px 0">0</p><p class="small muted" style="margin:0">Fórmula: (aciertos − errores × ${k==='uz'?'⅓':'¼'}) ÷ ${e.n} × ${e.max}. En blanco no resta. ${k==='uz'?'Para pasar hay que superar la nota de corte que fije el Tribunal.':'Mínimo 5 para aprobar la prueba.'}</p></div>`}).join('')}</div>
   <div class="box" style="margin-top:16px"><h3 style="margin-top:0">¿Arriesgo o la dejo en blanco?</h3><p style="margin:0">Con 4 opciones, si puedes descartar 1 opción con seguridad, contestar sale a cuenta en las dos oposiciones (la esperanza es positiva). Si no puedes descartar ninguna, contestar al azar da de media 0 en Unizar y algo positivo en el Ayuntamiento, pero con riesgo: mejor en blanco salvo que vayas justa.</p></div>`;
}
function opoCheck(k,force){
  const u=opoState().upd[k]||(opoState().upd[k]={});
  if(!force&&u.t&&Date.now()-u.t<6*3600e3)return Promise.resolve(false);
  const url=OP.tracks[k].watch[0];
  const prox=[x=>'https://api.allorigins.win/raw?url='+encodeURIComponent(x),x=>'https://corsproxy.io/?url='+encodeURIComponent(x)];
  const tryN=i=>i>=prox.length?Promise.reject(new Error('sin acceso')):fetch(prox[i](url),{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(()=>tryN(i+1));
  return tryN(0).then(html=>{
    const txt=html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
    if(OP.tracks[k].kw){const kw=OP.tracks[k].kw.toLowerCase();const low=txt.toLowerCase();const hits=[];let p=0;
      while((p=low.indexOf(kw,p))>=0){hits.push(txt.slice(Math.max(0,p-60),p+90).trim());p+=kw.length}
      const sig=hits.map(h=>h.replace(/\s+/g,' '));
      if(!u.base){u.base=sig;u.news=[]}else{const nw=sig.filter(h=>!u.base.includes(h)&&!(u.news||[]).find(n=>n.ctx===h));u.news=(u.news||[]).concat(nw.map(h=>({iso:h,d:'Nueva oferta',ctx:h}))).slice(-8)}
      u.t=Date.now();u.err=false;save();return true}
    const known=new Set(OP.tracks[k].timeline.map(([d])=>d));if(OP.tracks[k].exam1)known.add(OP.tracks[k].exam1);(u.base||[]).forEach(d=>known.add(d));
    const last=OP.tracks[k].timeline.map(x=>x[0]).sort().pop();
    const found=[];const re=/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](20\d\d)\b/g;let m;
    while((m=re.exec(txt))){const iso=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;if(iso>last&&!known.has(iso)&&!found.find(f=>f.iso===iso))found.push({iso,d:m[0],ctx:(()=>{let c=txt.slice(m.index+m[0].length,m.index+m[0].length+140);const n=c.search(/\d{1,2}[\/.-]\d{1,2}[\/.-]20\d\d/);if(n>=0)c=c.slice(0,n);c=c.trim();return c||txt.slice(Math.max(0,m.index-80),m.index).trim()})()})}
    if(!u.base)u.base=[];
    u.news=(u.news||[]).concat(found.filter(f=>!(u.news||[]).find(n=>n.iso===f.iso))).slice(-8);
    u.t=Date.now();u.err=false;save();return true;
  }).catch(()=>{u.t=Date.now();u.err=true;save();return true});
}
function bindOpo(tab){
  document.querySelectorAll('[data-chk]').forEach(b=>b.onclick=()=>{b.disabled=true;b.textContent='Comprobando…';opoCheck(b.dataset.chk,true).then(()=>render())});
  document.querySelectorAll('button[data-seen]').forEach(b=>b.onclick=()=>{const u=opoState().upd[b.dataset.seen];u.base=(u.base||[]).concat((u.news||[]).map(n=>n.iso));u.news=[];save();render()});
  document.querySelectorAll('input[data-seen]').forEach(i=>i.onchange=()=>{opoState().seen[i.dataset.seen]=i.checked;save()});
  document.querySelectorAll('[data-date]').forEach(i=>i.onchange=()=>{opoState().dates[i.dataset.date]=i.value;save();render()});
  document.querySelectorAll('[data-bc]').forEach(b=>b.onclick=()=>{const sub=OCARDS.filter(c=>c.blk===b.dataset.bc);const due=sub.filter(cardDue);opoRunCards(shuffle(due.length?due:sub))});
  document.querySelectorAll('[data-bq]').forEach(b=>b.onclick=()=>opoRunQuiz(OP.blocks[b.dataset.bq].t,shuffle(OQS.filter(q=>q.blk===b.dataset.bq))));
  document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>runDay(b.dataset.day));
  document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const eps=leccEps();runEpisode('opo',eps.find(e=>e.n==='l-'+b.dataset.lv),eps,'clases')});
  document.querySelectorAll('[data-lr]').forEach(b=>b.onclick=()=>opoRead([b.dataset.lr],0,'#/opo/clases'));
  document.querySelectorAll('[data-dlv]').forEach(b=>b.onclick=()=>{const bs=b.dataset.dlv.split(',');const eps=bs.map(x=>leccEps().find(e=>e.n==='l-'+x)).filter(Boolean);if(eps.length)runEpisode('opo',eps[0],eps,'dia')});
  document.querySelectorAll('[data-dlr]').forEach(b=>b.onclick=()=>opoRead(b.dataset.dlr.split(',').filter(x=>OLECC[x]),0,'#/opo/dia'));
  document.querySelectorAll('[data-esq]').forEach(b=>b.onclick=()=>{go('#/opo/esquemas');setTimeout(()=>{const el=document.getElementById('oesq-'+b.dataset.esq);if(el)el.scrollIntoView({behavior:'smooth'})},80)});
  document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.jump);if(el)el.scrollIntoView({behavior:'smooth'})});
  document.querySelectorAll('[data-sim]').forEach(b=>b.onclick=()=>opoSim(b.dataset.sim));
  const g=id=>$(id);
  if(g('#ocgo'))g('#ocgo').onclick=()=>opoRunCards(shuffle(OCARDS.filter(cardDue)).slice(0,20));
  if(g('#ocall'))g('#ocall').onclick=()=>opoRunCards(shuffle(OCARDS).slice(0,25));
  if(g('#oreal'))g('#oreal').onclick=()=>opoSim('ay',OREAL.slice(0,64),'Examen real Ayuntamiento 17/12/2026');
  if(g('#orealuz'))g('#orealuz').onclick=()=>opoRunQuiz('Examen real · lo que entra en Unizar',OREAL.filter(q=>OP.blocks[q.blk].uz.length));
  if(g('#oqmix'))g('#oqmix').onclick=()=>opoRunQuiz('20 al azar',shuffle(OQS).slice(0,20));
  if(g('#oqf'))g('#oqf').onclick=()=>opoRunQuiz('Mis fallos',shuffle(OQS.filter(qFailed)));
  const calc=()=>['uz','ay'].forEach(k=>{const el=$('#nt'+k);if(!el)return;const e=OP.tracks[k].exam[0];const a=+($(`[data-n="${k}a"]`).value||0),er=+($(`[data-n="${k}e"]`).value||0);
    const v=Math.max(0,(a-er*e.pen)/e.n*e.max);el.textContent=(Math.round(v*100)/100).toLocaleString('es-ES')+' / '+e.max+(a+er>e.n?' (te pasas de preguntas)':'')});
  document.querySelectorAll('[data-n]').forEach(i=>i.oninput=calc);
  if(tab==='resumen'||tab==='uz'||tab==='ay'){const ks=tab==='resumen'?['uz','ay']:[tab];Promise.all(ks.map(k=>opoCheck(k,false))).then(ch=>{if(!ch.some(Boolean))return;const [r,a]=route();if(r==='opo'&&(a||'dia')===tab&&!busy()){const y=window.scrollY;render();window.scrollTo(0,y)}})}
}
function opoRunCards(list,done){
  if(!list.length){if(done)return done();return toast('No hay tarjetas aquí')}
  let i=0;VIEW={busy:true};const q=list.slice();
  const draw=()=>{if(i>=q.length){VIEW.busy=false;if(done)return done();toast('Tarjetas terminadas');go('#/opo/tarjetas');return}
    const c=q[i];mount(shell('opo',`<div class="stage"><div class="progress-top"><a href="#/opo/tarjetas" class="btn">Salir</a><div style="flex:1"><div class="bar w" style="--c:#000"><i style="width:${i/q.length*100}%"></i></div></div><b>${i+1}/${q.length}</b></div>${cardHTML(c,false)}<div id="gr"></div></div>`));
    bindCard(c,()=>{const st=ST.cards[c.id];if(st&&st.i===0&&q.length<60)q.push(c);i++;draw()})};draw();
}
function opoRunQuiz(title,qs,onEnd,back){back=back||'#/opo/tests';
  if(!qs.length)return toast('No hay preguntas aquí');
  let i=0,ans=null,ok=0;VIEW={busy:true};
  const draw=()=>{if(i>=qs.length){VIEW.busy=false;addXP(5);if(onEnd)onEnd(ok,qs.length);save();mount(shell('opo',`<div class="stage"><div class="box result"><p class="bignum">${ok}/${qs.length}</p><h2>${esc(title)}</h2>${onEnd?'<p class="lead">Día completado. ¡Mañana más!</p>':''}<div class="row" style="justify-content:center;margin-top:18px"><a class="btn dark" href="${back}">Volver</a></div></div></div>`));return}
    const q=qs[i];mount(shell('opo',`<div class="stage"><div class="progress-top"><a href="${back}" class="btn">Salir</a><div style="flex:1"><div class="bar w" style="--c:#000"><i style="width:${i/qs.length*100}%"></i></div></div><b>${i+1}/${qs.length}</b></div>
     <div class="qcard" style="border-top:12px solid var(--opo)"><p class="small muted" style="margin:0 0 6px">${esc(OP.blocks[q.blk].t)}</p>${qHTML(q,ans)}</div>
     ${ans!==null?`<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn dark" id="nx">${i+1<qs.length?'Siguiente':'Ver resultado'}</button></div>`:''}</div>`));
    if(ans===null)bindOpts(k=>{ans=k;const g=k===q.a;if(g)ok++;recordQ(q,g);save();draw()});
    else{$('#nx').onclick=()=>{ans=null;i++;draw()};$('#nx').focus();VIEW.key=e=>{if(e.key==='Enter'){ans=null;i++;draw()}}}};draw();
}
function opoSim(k,fixed,ttl,onEnd){
  const E=OP.tracks[k].exam[0];const pool=OQS.filter(q=>OP.blocks[q.blk][k].length);
  let qs;
  if(fixed)qs=fixed.slice();
  else if(k==='uz'){const gen=shuffle(pool.filter(q=>GENB.includes(q.blk))),esp=shuffle(pool.filter(q=>!GENB.includes(q.blk)));const n=Math.min(E.n,pool.length);const ng=Math.min(gen.length,Math.round(n*.2));qs=gen.slice(0,ng).concat(esp.slice(0,n-ng));}
  else qs=shuffle(pool).slice(0,E.n);
  const sel=new Array(qs.length).fill(null);let i=0;const t0=Date.now();VIEW={busy:true};
  const lim=E.min*60*qs.length/E.n;
  const fin=()=>{clearInterval(VIEW.tm);VIEW.busy=false;let a=0,e=0;qs.forEach((q,j)=>{if(sel[j]===null)return;const g=sel[j]===q.a;g?a++:e++;recordQ(q,g)});save();
    const v=Math.max(0,(a-e*E.pen)/qs.length*E.max);const b=qs.length-a-e;if(onEnd)onEnd(v,E.max);
    mount(shell('opo',`<div class="stage"><div class="box result"><p class="bignum">${(Math.round(v*100)/100).toLocaleString('es-ES')}<small style="font-size:.4em"> / ${E.max}</small></p><h2>${esc(ttl||'Simulacro '+OP.tracks[k].short)}</h2><p class="lead" style="margin:10px auto">${a} bien · ${e} mal · ${b} en blanco. ${k==='ay'?(v>=5?'Aprobado. ¡Así se hace!':'Aún no llega al 5: repasa los fallos.'):'Recuerda que en Unizar pasa quien supera la nota de corte del Tribunal.'}</p>
     <div class="row" style="justify-content:center;margin-top:18px"><button class="btn dark" id="rev">Ver correcciones</button><a class="btn" href="${onEnd?'#/opo/dia':'#/opo/tests'}">Volver</a></div></div><div id="revb"></div></div>`));
    $('#rev').onclick=()=>{$('#revb').innerHTML=qs.map((q,j)=>`<div class="qcard" style="margin-top:14px;border-top:8px solid ${sel[j]===null?'#999':sel[j]===q.a?'#1b8a3a':'#d32f2f'}"><p class="small muted" style="margin:0">${j+1}. ${esc(OP.blocks[q.blk].t)}${sel[j]===null?' · en blanco':''}</p>${qHTML(q,sel[j]===null?q.a:sel[j])}</div>`).join('');document.querySelectorAll('#revb .opt').forEach(o=>o.disabled=true)};};
  const draw=()=>{const q=qs[i];
    mount(shell('opo',`<div class="stage"><div class="progress-top"><button class="btn" id="quit">Abandonar</button><b id="clock">0:00</b><button class="btn dark" id="finish">Entregar</button></div>
     <div class="qcard" style="border-top:12px solid ${OP.tracks[k].color}"><p class="small muted" style="margin:0 0 6px">${ttl?esc(ttl)+' · ':''}Pregunta ${i+1} de ${qs.length} · ${sel.filter(x=>x!==null).length} contestadas</p>${qHTML(q,null,true,sel[i])}
     <div class="row" style="margin-top:12px"><button class="btn" id="blank">Dejar en blanco</button></div></div>
     <div class="row" style="margin-top:14px;justify-content:space-between"><button class="btn" id="pv" ${i?'':'disabled'}>Anterior</button><button class="btn dark" id="nx2">${i+1<qs.length?'Siguiente':'Entregar'}</button></div></div>`));
    bindOpts(kk=>{sel[i]=kk;draw()});
    $('#blank').onclick=()=>{sel[i]=null;draw()};$('#pv').onclick=()=>{i--;draw()};$('#nx2').onclick=()=>{if(i+1<qs.length){i++;draw()}else fin()};
    $('#finish').onclick=fin;$('#quit').onclick=()=>{clearInterval(VIEW.tm);VIEW.busy=false;go(onEnd?'#/opo/dia':'#/opo/tests')};tick()};
  const tick=()=>{const el=$('#clock');if(!el)return;const left=Math.max(0,lim-(Date.now()-t0)/1000);el.textContent=Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0');if(left<=0)fin()};
  VIEW.tm=setInterval(tick,1000);VIEW.cleanup=()=>clearInterval(VIEW.tm);draw();
}

/* ---- Clases para tontos (texto y vídeo) ---- */
const OLECC=window.OPO_LECC||{};
function leccEp(b,k){
  const L=OLECC[b];if(!L)return null;const out=[];const rot=['alm','mar','raq','bel','pau'];let r=k||0;const nx=()=>rot[r++%rot.length];
  const hooks=[['pau','¡Hola! Clase exprés, sin rollos. Hoy toca '+L.t.toLowerCase()+'.'],['bel','Calentamos y al lío: '+L.t.toLowerCase()+'.'],['alm','Esto lo explico yo, que es lo mío: '+L.t.toLowerCase()+'.']];
  const h=hooks[(k||0)%hooks.length];out.push([h[0],h[1],{k:'title',t:'Clase para la oposición',s:L.t}]);
  out.push(['mar','La idea en una frase: '+L.idea,{k:'note',h:'La idea',text:L.idea}]);
  L.parts.forEach(p=>{const w=nx();const cs=chunks(p.t,170);
    cs.forEach((c,j)=>out.push([j?nx():w,(j===0?p.h+'. ':'')+c,j===0?(p.b?(p.b.k==='vs'?{k:'vs',a:p.b.a,b:p.b.b}:{k:p.b.k,d:p.b.d}):{k:'note',h:p.h,text:p.t}):null]));
    if(p.ej)out.push(['bel','Ejemplo: '+p.ej,{k:'note',h:'Ejemplo',text:p.ej}]);});
  out.push(['mar','Esto es lo que cae en el examen.',{k:'list',d:L.ex.map((e,i)=>[String(i+1),e])}]);
  out.push(['mar',L.ex.join('. ')+'.']);
  if(L.trampa&&L.trampa.length){out.push(['pau','Y ojo, trampas típicas.',{k:'note',h:'Trampas',text:L.trampa.join(' · ')}]);L.trampa.forEach(t=>out.push(['pau',t]))}
  if(L.truco)out.push(['raq','Truco para recordarlo: '+L.truco,{k:'tip',text:L.truco}]);
  (L.q||[]).forEach((q,j)=>out.push(['quiz',q[0],q[1],q[2],['alm','bel','pau'][j%3],q[3]]));
  out.push([['bel','pau','alm'][(k||0)%3],'¡Clase hecha! Ahora tarjetas y test, que es donde se queda.']);
  return {n:'l-'+b,lab:'Clase',t:L.t,sub:OP.blocks[b].t,lines:out};
}
let LECC_EPS=null;
function leccEps(){if(!LECC_EPS)LECC_EPS=Object.keys(OLECC).map((b,k)=>leccEp(b,k));return LECC_EPS}
function leccHTML(b){const L=OLECC[b];if(!L)return '';
  return `<section class="box lecc" style="border-top:12px solid var(--opo)"><p class="small muted" style="margin:0">${esc(OP.blocks[b].t)}</p><h2 style="margin:4px 0 10px">${esc(L.t)}</h2>
   <p class="tip"><b class="k">La idea</b> ${esc(L.idea)}</p>
   ${L.parts.map(p=>`<div class="lp"><h3>${esc(p.h)}</h3><p>${esc(p.t)}</p>${p.b?`<div class="eb-dg">${p.b.k==='vs'?`<div class="eb-vs"><div><h3>${esc(p.b.a[0])}</h3><p>${esc(p.b.a[1])}</p></div><span class="eb-x">vs</span><div class="dark"><h3>${esc(p.b.b[0])}</h3><p>${esc(p.b.b[1])}</p></div></div>`:diagram({k:p.b.k,d:p.b.d},'opo')}</div>`:''}${p.ej?`<p class="ej"><b>Ejemplo</b> ${esc(p.ej)}</p>`:''}</div>`).join('')}
   <div class="grid2" style="margin-top:14px"><div class="lbox"><h3>Lo que cae</h3><ul>${L.ex.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div><div class="lbox warnb"><h3>Trampas</h3><ul>${(L.trampa||[]).map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div></div>
   ${L.truco?`<p class="tip" style="margin-top:12px"><b class="k">Truco</b> ${esc(L.truco)}</p>`:''}</section>`}
function opoRead(list,i,back){
  VIEW={busy:false};const b=list[i];
  mount(shell('opo',`<div class="stage" style="max-width:860px"><div class="progress-top"><a class="btn" href="${back}">Volver</a><b>${list.length>1?`Clase ${i+1} de ${list.length}`:'Clase'}</b><button class="btn y" id="rdv">▶ Verla en vídeo</button></div>
   ${leccHTML(b)}<div class="row" style="margin-top:16px;justify-content:space-between">${i>0?'<button class="btn" id="rdp">Anterior</button>':'<span></span>'}${i+1<list.length?'<button class="btn dark" id="rdn">Siguiente clase</button>':`<a class="btn dark" href="${back}">Hecho</a>`}</div></div>`));
  window.scrollTo(0,0);
  if($('#rdp'))$('#rdp').onclick=()=>opoRead(list,i-1,back);if($('#rdn'))$('#rdn').onclick=()=>opoRead(list,i+1,back);
  $('#rdv').onclick=()=>{const eps=list.map(x=>leccEps().find(e=>e.n==='l-'+x));runEpisode('opo',eps[i],eps,back.split('/').pop())};
}
function opoClases(){
  const groups=[['Normativa general',['ce','proc','l40','empleo','igual','uzesp']],['Normativa TIC',['ens','eni','rgpd','lcsp','libre']],['Administración electrónica',['eadm','crypto']],['Gestión',['gest']],['Sistemas',['cpd','virt','so','ha']],['Redes y servicios',['redes','serv']],['Seguridad e identidad',['seg','idm']],['Desarrollo, web y datos',['dev','web','datos','ia']]];
  return `<section class="epi-hero" style="margin-bottom:18px"><div class="epi-hero-cast">${CASTK.map(k=>`<figure class="cm mini">${avatar(k)}<figcaption>${esc(EPIS.cast[k].name)}</figcaption></figure>`).join('')}</div>
   <div><h2 style="margin:0 0 6px">Clases para tontos</h2><p style="margin:0">Una clase por bloque, explicada fácil y con ejemplos. Puedes verla en vídeo con las chicas (con voz) o leerla. Cada una acaba con preguntas rápidas. Unos 4-6 minutos.</p></div></section>
   ${groups.map(([g,bs])=>`<div class="sec"><h2>${esc(g)}</h2></div><div class="tiles">${bs.filter(b=>OLECC[b]).map(b=>`<div class="tile" style="cursor:default"><span class="t">${esc(OLECC[b].t)}</span><span class="n">${esc(OLECC[b].idea)}</span><div class="row"><button class="btn dark" data-lv="${b}">▶ Vídeo</button><button class="btn" data-lr="${b}">Leer</button></div></div>`).join('')}</div>`).join('')}`;
}

/* ---- Plan diario y esquemas de oposiciones ---- */
const OPLAN=window.OPO_PLAN||{days:[]},OESQ=window.OPO_ESQ||[];
const lday=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const UZQ=()=>OQS.filter(q=>OP.blocks[q.blk].uz.length);
function planSt(){const o=opoState();o.plan=o.plan||{};return o.plan}
function qAge(q){const r=ST.qs[q.id];return r?(r.u||r.t||0):-1}
function pickFocus(qs,n){const un=shuffle(qs.filter(q=>!ST.qs[q.id])),fa=qs.filter(qFailed).sort((a,b)=>qAge(a)-qAge(b)),ok=qs.filter(q=>ST.qs[q.id]&&!qFailed(q)).sort((a,b)=>qAge(a)-qAge(b));
  const out=[];for(const q of un.concat(fa,ok)){if(out.length>=n)break;if(!out.includes(q))out.push(q)}return out}
function weakBlocks(n){return Object.keys(OP.blocks).filter(b=>OP.blocks[b].uz.length&&OQS.some(q=>q.blk===b)).map(b=>({b,s:blkScore(b)})).sort((a,b)=>a.s-b.s).slice(0,n).map(x=>x.b)}
function buildDay(e){
  const [d,kind,focus]=e;const pool=UZQ();let fb=focus;
  if(kind==='weak')fb=weakBlocks(3);
  if(kind==='sim'){const n=d===OPLAN.days[OPLAN.days.length-3][0]?50:40;const gen=shuffle(pool.filter(q=>GENB.includes(q.blk))),esp=shuffle(pool.filter(q=>!GENB.includes(q.blk)));
    const ng=Math.round(n*.2);const fails=shuffle(pool.filter(qFailed)).slice(0,Math.round(n*.25));const rest=gen.slice(0,ng).concat(esp).filter(q=>!fails.includes(q));
    return {kind,qs:shuffle(fails.concat(rest.slice(0,n-fails.length))),cards:[],fb:[]}}
  if(kind==='fin'){const f=pool.filter(qFailed).sort((a,b)=>qAge(a)-qAge(b)).slice(0,15);const extra=pickFocus(pool.filter(q=>!f.includes(q)),15-f.length);return {kind,qs:f.concat(extra),cards:[],fb:[]}}
  const fbq=pool.filter(q=>fb.includes(q.blk));
  const rev=pool.filter(q=>!fb.includes(q.blk)&&ST.qs[q.id]);const rv=rev.filter(qFailed).sort((a,b)=>qAge(a)-qAge(b)).concat(rev.filter(q=>!qFailed(q)).sort((a,b)=>qAge(a)-qAge(b))).slice(0,10);
  let fq=pickFocus(fbq,25-rv.length);
  if(fq.length+rv.length<22){const more=pickFocus(pool.filter(q=>!fq.includes(q)&&!rv.includes(q)),22-fq.length-rv.length);fq=fq.concat(more)}
  const cards=OCARDS.filter(c=>fb.includes(c.blk)&&cardDue(c)).slice(0,8);
  return {kind,qs:fq.concat(shuffle(rv)),cards,fb};
}
function opoDia(){
  const t=lday();const P=planSt();const days=OPLAN.days;const idx=days.findIndex(x=>x[0]===t);
  const done=days.filter(x=>P[x[0]]&&P[x[0]].done).length;const missed=days.filter(x=>x[0]<t&&!(P[x[0]]&&P[x[0]].done));
  const cur=idx>=0?days[idx]:null;const ex=opoDays('uz');
  const kname={n:'Test del día',sim:'Mini simulacro',weak:'Tus puntos flojos',fin:'Repaso suave'};
  const dl=d=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'short'});
  const desc=e=>{if(e[1]==='sim')return e[0]===days[days.length-3][0]?'50 preguntas cronometradas (45 min), con −⅓ por error, como el examen.':'40 preguntas cronometradas (36 min), con −⅓ por error. Mezcla de todo y de tus fallos.';
    if(e[1]==='weak')return 'La app elige los 3 bloques donde vas peor ese día: '+weakBlocks(3).map(b=>OP.blocks[b].t).join(', ')+'.';
    if(e[1]==='fin')return 'Tus fallos más antiguos y un repaso de los esquemas. Nada nuevo.';
    return 'Primero la clase del día y luego tarjetas y unas 25 preguntas, sobre todo de '+e[2].map(b=>OP.blocks[b].t).join(', ')+', más repaso de tus fallos.'};
  let hero='';
  if(cur){const st=P[cur[0]];hero=`<div class="box opday" style="border-top:12px solid var(--opo)"><p class="small muted" style="margin:0">Hoy · ${dl(cur[0])} · día ${idx+1} de ${days.length}</p><h2 style="margin:4px 0 6px">${esc(cur[3])}</h2>
    <p style="margin:0 0 12px">${esc(desc(cur))} Unos 25 minutos.</p>
    ${st&&st.done?`<p class="tip"><b class="k">Hecho</b> ${esc(st.score||'')}. Si te sobra tiempo, repite o haz el día que te falte.</p>`:''}
    ${(()=>{const lb=(cur[1]==='weak'?weakBlocks(3):cur[2]).filter(b=>OLECC[b]);return lb.length?`<ol class="dsteps"><li><b>Aprende</b> (unos 10 min): ${lb.map(b=>esc(OLECC[b].t)).join(' · ')}<div class="row" style="margin-top:8px"><button class="btn y" data-dlv="${lb.join(',')}">▶ Ver la clase en vídeo</button><button class="btn" data-dlr="${lb.join(',')}">Leerla</button></div></li><li><b>Practica</b> (unos 15 min): tarjetas y test.<div class="row" style="margin-top:8px"><button class="btn dark" data-day="${cur[0]}">${st&&st.done?'Repetir el test':'Empezar tarjetas y test'}</button></div></li></ol>`:`<div class="row"><button class="btn dark big" data-day="${cur[0]}">${st&&st.done?'Repetir':'Empezar'}</button></div>`})()}
    ${cur[2].length?`<div class="row" style="margin-top:10px">${OESQ.filter(e=>e.blk.some(b=>cur[2].includes(b))).slice(0,2).map(e=>`<button class="btn" data-esq="${OESQ.indexOf(e)}">Esquema: ${esc(e.t)}</button>`).join('')}</div>`:''}</div>`}
  else if(t>=OPLAN.exam) hero=`<div class="box"><h2 style="margin-top:0">${t===OPLAN.exam?'¡Hoy es el examen! Mucha suerte, Almudena.':'Examen hecho. Ya solo queda esperar la nota de corte.'}</h2></div>`;
  else hero=`<div class="box"><h2 style="margin-top:0">El plan empieza el 28 de diciembre.</h2></div>`;
  return `<div class="grid2" style="align-items:start">${hero}
   <div class="box"><h3 style="margin-top:0">Cómo funciona</h3><p style="margin:0">Cada día unos 25 minutos: primero la clase (en vídeo o leída) y luego tarjetas y test. Todo lo que necesitas está en la app. Las primeras dos semanas ves todos los bloques de Unizar una vez, con lo nuevo primero. Luego una segunda vuelta, y los últimos días la app te pone tus bloques más flojos. Los domingos, mini simulacro cronometrado. Lo que fallas vuelve en los días siguientes hasta que lo aciertas.</p>
   <p style="margin:10px 0 0"><b>${done} de ${days.length}</b> días hechos${ex!==null&&ex>=0?` · faltan <b>${ex}</b> días`:''}.</p><div class="bar" style="--c:var(--opo);margin-top:8px"><i style="width:${done/days.length*100}%"></i></div></div></div>
   ${missed.length?`<p class="tip warn" style="margin-top:16px"><b>Te has saltado ${missed.length} ${missed.length===1?'día':'días'}.</b> No pasa nada: puedes recuperarlos abajo cuando tengas un rato. No hace falta hacerlos todos; lo que más rinde es no saltarse el de hoy.</p>`:''}
   <div class="sec"><h2>Calendario hasta el 23 de enero</h2></div>
   <ol class="opcal">${days.map((e,i)=>{const st=P[e[0]];const cls=e[0]===t?'today':st&&st.done?'done':e[0]<t?'miss':'next';
     return `<li class="${cls}"><span class="dd">${dl(e[0])}</span><span class="tt"><b>${esc(e[3])}</b><small>${kname[e[1]]}${st&&st.done?' · '+esc(st.score||''):''}</small></span>${e[0]<=t?`<button class="btn" data-day="${e[0]}">${st&&st.done?'Repetir':e[0]===t?'Hacer':'Recuperar'}</button>`:''}</li>`}).join('')}
    <li class="exam"><span class="dd">sáb 23 ene</span><span class="tt"><b>EXAMEN · 10:30 · Aula Magna, Facultad de Ciencias</b><small>Lleva DNI y bolígrafo azul o negro. Llega con tiempo.</small></span></li></ol>`;
}
function runDay(d){
  const e=OPLAN.days.find(x=>x[0]===d);if(!e)return;const S=buildDay(e);const P=planSt();
  const fin=score=>{P[d]={done:true,score,at:Date.now()};save()};
  if(e[1]==='sim'){const n=S.qs.length;return opoSim('uz',S.qs,e[3],(v,max)=>fin(`${(Math.round(v*100)/100).toLocaleString('es-ES')} / ${max}`))}
  const quiz=()=>opoRunQuiz(e[3],S.qs,(ok,n)=>fin(`${ok}/${n} bien`),'#/opo/dia');
  if(S.cards.length)opoRunCards(S.cards,quiz);else quiz();
}
function opoEsq(){
  const groups=[...new Set(OESQ.map(e=>e.g))];
  return `<p class="lead" style="margin:0 0 14px">Lo más preguntado de cada bloque, en esquema. Míralo antes del test del día.</p>
   <div class="chips esq-index" style="margin-bottom:20px">${groups.map(g=>`<button class="chip" data-jump="og-${groups.indexOf(g)}">${esc(g)}</button>`).join('')}</div>
   ${groups.map((g,gi)=>`<div class="sec" id="og-${gi}"><h2>${esc(g)}</h2></div><div class="stack">${OESQ.map((e,i)=>e.g!==g?'':`<section class="box esq" id="oesq-${i}"><h3>${esc(e.t)}</h3>${diagram(e,'opo')}<p class="xp">${esc(e.x)}</p>${e.tr?`<p class="tip"><b class="k">Truco</b> ${esc(e.tr)}</p>`:''}<div class="row"><button class="btn" data-bq="${e.blk[0]}">Test de este bloque</button></div></section>`).join('')}</div>`).join('')}`;
}

/* ---- Contraseña de acceso ---- */
// Candado sencillo: la contraseña no está escrita tal cual en el código, solo su huella.
const LOCK='almstudy:unlock';
const norm=t=>String(t||'').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function fnv(t){let h=0x811c9dc5;for(const c of 'alm#'+t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
const PASS_H='klbkko';
function unlocked(){try{return localStorage.getItem(LOCK)===PASS_H}catch(e){return false}}
function boot(){render();if(ST.user&&sessionOK()) startSync();}
function renderLock(err){
  document.getElementById('root').innerHTML=`<div class="modal lock" role="dialog" aria-labelledby="lt"><form class="box who" id="lf">
   <div class="brand" style="color:#000;margin:0 0 10px">Almudena<br>Study</div>
   <h2 id="lt">Contraseña</h2><p class="muted" style="margin-top:0">Escríbela una vez y este dispositivo la recordará.</p>
   <label class="field"><span>Contraseña</span><input name="pw" type="password" autocomplete="current-password" required autofocus></label>
   ${err?'<p class="tip warn" role="alert">Esa no es. Prueba otra vez.</p>':''}
   <button class="btn dark big" type="submit">Entrar</button></form></div>`;
  const i=$('#lf input');i.focus();
  $('#lf').onsubmit=e=>{e.preventDefault();if(fnv(norm(i.value))===PASS_H){try{localStorage.setItem(LOCK,PASS_H)}catch(e){};boot()}else renderLock(true)};
}
if(unlocked()) boot(); else renderLock();
window.ALM={ST:()=>ST,SUBJ,TESTS,CARDS,caseEps:()=>caseEps(),amaEps:()=>amaEps(),dciEps:()=>dciEps(),chapList,runDay:d=>runDay(d),buildDay:d=>buildDay(OPLAN.days.find(x=>x[0]===d))};
})();
