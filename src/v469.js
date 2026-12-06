
/* ================= V469 : FLUIDITÉ 3 — les décors des lieux redeviennent des photos =================
   Raptor : « lag de foufou… trouve un moyen d'enlever tous les magasins du jeu, compresse ou trouve une solution ».
   Ce qui se passait : depuis la v86, une petite erreur (dans v466) empêchait de faire la « photo » des décors
   (bâtiments, boutiques, chalets). Le téléphone affichait donc le GROS dessin (des centaines de formes) et devait
   le redessiner en entier à chaque changement de page. Corrigé dans v466, et ici :
   1. le ciel des décors suit 5 moments de la journée (nuit, aube, jour, coucher, crépuscule) au lieu de changer
      toutes les 10 minutes : chaque décor n'est photographié qu'une fois par moment, puis gardé dans le téléphone ;
   2. le gros dessin n'est plus jamais affiché : en attendant sa photo, on montre la dernière photo du lieu (ou un ciel) ;
   3. les photos se font une par une, seulement quand le joueur ne touche pas l'écran ;
   4. faire défiler une page, ouvrir une fenêtre ou écrire dans le chat ne force plus le téléphone à recalculer
      le style de TOUTE la page (ces règles « tout mettre en pause » coûtaient plus cher que les animations elles-mêmes) ;
   5. nouveau réglage : « Décors illustrés des lieux » (affichés ou masqués) pour les téléphones les plus lents ;
   6. ménage : les vieilles photos de décors (une toutes les 10 minutes, jusqu'à 1600) sont effacées du téléphone ;
   7. le fond violet de l'écran devient une couche fixe dessinée une seule fois (avant : repeint à chaque image du défilement). */
(function(){try{
const IMG=window.RDEIMG;
if(typeof lbScene!=='function'||typeof LBST==='undefined'||typeof LBIMG==='undefined'||typeof LSC2==='undefined'||!IMG)return;
const T=(fr,en)=>(typeof LANG!=='undefined'&&LANG&&LANG!=='fr')?en:fr;
/* ---------- 0. réglage : décors affichés ou masqués ---------- */
const deco=()=>{try{return OPT().deco!==false}catch(e){return true}};
const applyDeco=()=>{try{document.body.classList.toggle('rdnodeco',!deco())}catch(e){}};
/* ---------- 1. le ciel des décors : 5 moments de la journée ---------- */
/* minute représentative de chaque moment : le soleil de l'après-midi est un peu à droite (pas caché derrière les tours du milieu) */
const PHM=[60,435,870,1110,1200];
const phaseOf=m=>m<390||m>=1230?0:m<480?1:m<1050?2:m<1170?3:4;
function skyAt(m){let i=0;while(i<SKYK.length-2&&SKYK[i+1][0]<=m)i++;const a=SKYK[i],b=SKYK[i+1],t=(m-a[0])/Math.max(1,b[0]-a[0]);
  return{m,top:rgbh(mixc(hex2rgb(a[1]),hex2rgb(b[1]),t)),bot:rgbh(mixc(hex2rgb(a[2]),hex2rgb(b[2]),t)),dark:a[3]+(b[3]-a[3])*t,warm:a[4]+(b[4]-a[4])*t,__q:1}}
const skyQ=()=>{try{return skyAt(PHM[phaseOf(skyNow().m)])}catch(e){return null}};
{const l2=lbScene2;lbScene2=function(tab,places,E){try{if(E&&typeof E.m==='number'&&!E.__q)E=skyAt(PHM[phaseOf(E.m)])}catch(e){}return l2.call(this,tab,places,E)}}
/* la mémoire des décors déjà dessinés : une case par moment de la journée (et plus une toutes les 10 minutes) */
{const norm=k=>{if(typeof k!=='string')return k;const i=k.lastIndexOf('|'),t=k.slice(i+1);return i>0&&/^\d+$/.test(t)?k.slice(0,i)+'|p'+phaseOf(+t*10):k};
 const g0=LSC2.get.bind(LSC2),s0=LSC2.set.bind(LSC2),h0=LSC2.has.bind(LSC2);LSC2.get=k=>g0(norm(k));LSC2.set=(k,v)=>s0(norm(k),v);LSC2.has=k=>h0(norm(k));LSC2.clear()}
/* ---------- 2. la photo du décor : une à la fois, quand le joueur ne touche pas l'écran ---------- */
const CW=900,Q=[],HOT=new Set();let running=0,lastIn=0;
['pointerdown','touchstart','keydown','wheel'].forEach(ev=>addEventListener(ev,()=>{lastIn=Date.now()},{passive:true,capture:true}));
const idle=()=>{try{return!document.hidden&&!(typeof B!=='undefined'&&B&&!B.done)&&!(typeof scrollBusy==='function'&&scrollBusy())&&Date.now()-lastIn>1600}catch(e){return true}};
const ric=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:2500}):f=>setTimeout(f,50);
/* sur téléphone, le décor se fond en haut et en bas de l'écran : ce fondu est cuit dans la photo
   (au lieu d'un masque que le téléphone recalculait à chaque affichage) */
const MOBQ='not all and (min-width:900px) and (min-aspect-ratio:5/4)',BAKED=new Set();
const mob=()=>{try{return matchMedia(MOBQ).matches}catch(e){return true}};
function convert(j){return new Promise(res=>{let own=null,done=0,to=0;const fin=ok=>{if(done)return;done=1;clearTimeout(to);try{if(own)URL.revokeObjectURL(own)}catch(e){}res(!!ok)};to=setTimeout(()=>fin(false),12000);
  try{own=URL.createObjectURL(new Blob([j.txt],{type:'image/svg+xml'}));const im=new Image();
    im.onload=()=>{try{const c=document.createElement('canvas');c.width=CW;c.height=j.ch;const x=c.getContext('2d');x.drawImage(im,0,0,CW,j.ch);
      if(j.mask){x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,j.ch);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.11,'rgba(0,0,0,1)');g.addColorStop(.7,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,CW,j.ch);x.globalCompositeOperation='source-over'}
      c.toBlob(b=>{let ok=false;try{if(b){const p=IMG.put(j.k,b);if(j.mask)BAKED.add(p);LBST.set(j.u,p);ok=true}}catch(e){}fin(ok)},'image/webp',.82)}catch(e){fin(false)}};
    im.onerror=()=>fin(false);im.src=own}catch(e){fin(false)}})}
/* une photo qui n'arrive pas à se faire sur ce téléphone : on réessaie une fois, puis on montre le dessin comme avant
   (jamais de décor vide) */
const FAIL=new Set();
function showAnim(u){try{if(LBST.get(u)||strOf(u)==null)return;document.querySelectorAll('.lobby>[data-lbu]').forEach(el=>{if(el.getAttribute('data-lbu')!==u||!el.classList.contains('lbph'))return;
  const im=new Image();im.className='lbimg lbanim';im.setAttribute('data-lbu',u);im.alt='';im.setAttribute('aria-hidden','true');im.draggable=false;im.src=u;el.replaceWith(im)})}catch(e){}}
function fail(j){j.tries=(j.tries||0)+1;if(j.tries<2)Q.push(j);else{FAIL.add(j.u);showAnim(j.u)}}
const busyB=()=>{try{return typeof B!=='undefined'&&!!B&&!B.done}catch(e){return false}};
/* le décor que le joueur regarde se fait tout de suite ; les autres attendent qu'il ne touche plus l'écran */
function pump(){if(running||!Q.length)return;Q.sort((a,b)=>b.pri-a.pri);const j0=Q[0];
  if(document.hidden||busyB()||(!j0.pri&&!idle())){setTimeout(pump,j0.pri?400:900);return}
  const j=Q.shift();running=1;const go=()=>{convert(j).then(ok=>{running=0;if(!ok)fail(j);setTimeout(pump,j.pri?60:1500)})};
  if(j.pri)setTimeout(go,30);else ric(go)}
const ready=IMG.ready&&IMG.ready.then?IMG.ready:Promise.resolve();
/* le texte du dessin est déjà en mémoire (pas besoin de le relire : plus rapide, et ça marche partout) */
const strOf=u=>{try{for(const [v,x] of LBIMG)if(x===u)return v}catch(e){}return null};
const K2=new Map();let LSK={};try{LSK=JSON.parse(localStorage.getItem('rde-lastscn')||'{}')||{}}catch(e){LSK={}}
lbStatic=function(u){LBST.set(u,null);const mem=strOf(u);
  Promise.all([mem!=null?Promise.resolve(mem):fetch(u).then(r=>r.text()),ready]).then(([txt])=>{const mask=mob(),k=(mask?'nm':'n')+IMG.hash(txt),hit=IMG.get(k);K2.set(u,k);if(hit){if(mask)BAKED.add(hit);LBST.set(u,hit);return}
    const vb=/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(txt),ch=vb?Math.round(CW*vb[2]/vb[1]):675;
    Q.push({u,txt,k,ch,mask,pri:HOT.has(u)?1:0});pump()}).catch(()=>{FAIL.add(u);showAnim(u)})};
/* ---------- 3. jamais le gros dessin : la photo, sinon la dernière photo du lieu, sinon un ciel ---------- */
const U2=new Map(),LASTP={};let inR=0,bg=0;
{const r0=render;render=function(){inR++;try{return r0.apply(this,arguments)}finally{inR--;applyDeco()}}}
applyDeco();
const imgH=(p,u)=>`<img class="lbimg lbst${BAKED.has(p)?' lbk':''}"${u?` data-lbu="${u}"`:''} src="${p}" alt="" aria-hidden="true" draggable="false">`;
const LQ=new Set();let lt=0;
function later(tab){if(!deco()||!tab)return;LQ.add(tab);if(!lt)lt=setTimeout(prep,6000)}
/* préparation en avance des autres lieux, un par un, quand le joueur ne fait rien */
function prep(){lt=0;if(!LQ.size)return;if(!idle()||Date.now()-lastIn<4000||running||Q.length){lt=setTimeout(prep,3000);return}
  const tab=LQ.values().next().value;LQ.delete(tab);
  try{if(LOBS[tab]){inR++;bg=1;try{lbScene(tab,lbPlaces(tab))}finally{inR--;bg=0}}}catch(e){}
  if(LQ.size)lt=setTimeout(prep,4000)}
{const ls=lbScene;lbScene=function(tab,places){
  if(!deco())return'';
  /* appelé hors de l'affichage (l'ancienne préparation de tous les lieux d'un coup) : on le fera plus tard, au calme */
  if(!inR){later(tab);return''}
  const h=ls.apply(this,arguments);
  try{if(typeof h!=='string')return h;const a=/class="lbimg lbanim" src="([^"]+)"/.exec(h);if(!a)return h;const u=a[1];U2.set(u,tab);
    const st=LBST.get(u);if(st){LASTP[tab]=st;return imgH(st)}
    if(FAIL.has(u))return h;
    if(!bg){HOT.add(u);let f=0;for(const j of Q)if(j.u===u){j.pri=1;f=1}if(f)setTimeout(pump,0)}
    /* en attendant : la dernière photo de ce lieu (même d'une autre heure, même d'une partie précédente) */
    const old=/class="lbimg lbst" src="([^"]+)"/.exec(h);let prev=LASTP[tab];
    if(!prev&&LSK[tab]){prev=IMG.get(LSK[tab]);if(prev&&LSK[tab].slice(0,2)==='nm')BAKED.add(prev)}
    if(!prev&&old)prev=old[1];
    if(prev)return imgH(prev,u);
    if(!bg)setTimeout(()=>showAnim(u),8000);
    const E=skyQ();return`<div class="lbimg lbph" data-lbu="${u}" aria-hidden="true"${E?` style="background:linear-gradient(180deg,${E.top},${E.bot})"`:''}></div>`}catch(e){return h}}}
/* la photo est prête : elle remplace en douceur ce qui attendait à sa place */
let lsT=0;
{const os=LBST.set.bind(LBST);LBST.set=function(u,p){const r=os(u,p);if(p)try{const t=U2.get(u);if(t){LASTP[t]=p;const k=K2.get(u);if(k&&LSK[t]!==k){LSK[t]=k;clearTimeout(lsT);lsT=setTimeout(()=>{try{localStorage.setItem('rde-lastscn',JSON.stringify(LSK))}catch(e){}},1500)}}
  document.querySelectorAll('.lobby>[data-lbu]').forEach(el=>{if(el.getAttribute('data-lbu')!==u)return;
    const im=new Image();im.className='lbimg lbst lbin'+(BAKED.has(p)?' lbk':'');im.alt='';im.setAttribute('aria-hidden','true');im.draggable=false;
    const swap=()=>{try{if(el.isConnected)el.replaceWith(im)}catch(e){}};im.src=p;if(im.decode)im.decode().then(swap,swap);else swap()})}catch(e){}return r}}
/* ---------- 4. plus de « tout mettre en pause » sur toute la page ---------- */
const BAD=/(html\.(scrl|chatty|mdlo)|body\.rdmodal)( #(app|main))? \*(?![\w.#-])|body\.rdmodal \.nav \*/;
function dropRules(list){let n=0;for(let i=list.length-1;i>=0;i--){const r=list[i];try{
    if(r.cssRules&&!r.selectorText){n+=dropRules(r.cssRules);continue}
    if(r.selectorText&&BAD.test(r.selectorText)&&r.style&&r.style.length<=2&&/animation-play-state/.test(r.cssText)){(r.parentRule||r.parentStyleSheet).deleteRule(i);n++;continue}
    /* « en pause pendant le défilement » : retiré aussi (chaque début et fin de défilement recalculait le style de la page,
       alors que ces petites animations ne coûtent presque rien au téléphone) */
    if(r.selectorText&&r.selectorText.indexOf('html.scrl')>=0&&r.style&&r.style.length<=2&&/animation-play-state/.test(r.cssText)){
      const keep=r.selectorText.split(',').map(x=>x.trim()).filter(x=>x.indexOf('html.scrl')!==0);
      if(!keep.length)(r.parentRule||r.parentStyleSheet).deleteRule(i);else r.selectorText=keep.join(', ');n++}}catch(e){}}return n}
function dropAll(){let n=0;for(const sh of [...document.styleSheets]){try{n+=dropRules(sh.cssRules)}catch(e){}}return n}
const DROPPED=dropAll();setTimeout(dropAll,4000);
/* pendant qu'on écrit dans le chat, les animations de la page s'arrêtent quand même, mais une par une (sans tout recalculer) */
{const H=document.documentElement,PA=new Set();let was=false;
 try{new MutationObserver(()=>{const on=H.classList.contains('chatty');if(on===was)return;was=on;
   try{if(on){const app=document.getElementById('app');for(const a of document.getAnimations()){const t=a.effect&&a.effect.target;if(t&&app&&app.contains(t)&&a.playState==='running'){a.pause();PA.add(a)}}}
     else{for(const a of PA)try{a.play()}catch(e){}PA.clear()}}catch(e){}}).observe(H,{attributes:true,attributeFilter:['class']})}catch(e){}}
/* ---------- 5. le réglage dans ⚙️ Paramètres ---------- */
{const sm=settingsModal;settingsModal=function(){const r=sm.apply(this,arguments);try{const ov=document.querySelector('#ovl .modal');
  if(ov&&!ov.querySelector('[data-deco]')){const html=`<label class="setm rddeco"><input type="checkbox" data-deco="1" ${deco()?'checked':''}> <span>${T('🏘️ Décors illustrés des lieux','🏘️ Illustrated place backgrounds')}</span></label><p class="muted rddecot">${T("Décoche-le si ton téléphone rame : les lieux s'affichent alors en simple liste.","Untick it if your phone struggles: places are then shown as a simple list.")}</p>`;
    const an=ov.querySelector('.setm');if(an)an.insertAdjacentHTML('afterend',html);else ov.insertAdjacentHTML('beforeend',html)}}catch(e){}return r}}
document.addEventListener('change',e=>{const el=e.target&&e.target.closest&&e.target.closest('[data-deco]');if(!el)return;try{OPT().deco=!!el.checked;save()}catch(er){}applyDeco();try{render()}catch(er){}},true);
/* ---------- 6. ménage des vieilles photos de décors ---------- */
function purge(){try{if(localStorage.getItem('rde-scn-purge')==='1')return}catch(e){return}
  try{const rq=indexedDB.open('rde-img',1);rq.onsuccess=()=>{const db=rq.result;try{const tx=db.transaction('i','readwrite');tx.objectStore('i').delete(IDBKeyRange.bound('l','l￿'));
    tx.oncomplete=()=>{try{localStorage.setItem('rde-scn-purge','1')}catch(e){}try{db.close()}catch(e){}};tx.onerror=tx.onabort=()=>{try{db.close()}catch(e){}}}catch(e){try{db.close()}catch(er){}}}}catch(e){}}
{const iv=setInterval(()=>{try{if(typeof BOOT!=='undefined'&&BOOT.done){clearInterval(iv);applyDeco();setTimeout(()=>ric(purge),20000)}}catch(e){clearInterval(iv)}},1000)}
/* le moment de la journée change : les décors se mettent à jour à la prochaine page */
{let ph=-1;setInterval(()=>{try{const p=phaseOf(skyNow().m);if(ph>=0&&p!==ph){for(const t of Object.keys(LOBS))later(t)}ph=p}catch(e){}},120000)}
try{const st=document.createElement('style');st.textContent=`.lobby>.lbph{position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none}
.lobby>img.lbin{animation:rdlbin .45s ease-out both}@keyframes rdlbin{from{opacity:0}to{opacity:1}}
#main .lobby>img.lbimg.lbk{-webkit-mask-image:none!important;mask-image:none!important}
html.rdbg{background:var(--bg,#14102a)!important;background-attachment:scroll!important}
html.rdbg body{background:transparent!important;background-attachment:scroll!important}
#rdbgl{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100lvh;z-index:-1;pointer-events:none;contain:strict;transform:translateZ(0);
 background:radial-gradient(120% 60% at 50% -10%,#3a2a7a 0%,transparent 60%),radial-gradient(80% 50% at 100% 100%,rgba(192,58,255,.14),transparent 60%),radial-gradient(70% 40% at 0% 70%,rgba(88,228,211,.08),transparent 60%),var(--bg,#14102a)}
body.rdnodeco #main .lobby{display:none!important}
body.rdnodeco #main .stack.haslb>div:first-child{margin-top:6px!important}
body.rdnodeco #main .stack.dkhub{grid-template-columns:minmax(0,1fr)!important}
body.rdnodeco #main .stack.dkhub>.lplaces{grid-column:1/-1!important;grid-row:auto!important;display:grid!important;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))!important;gap:10px!important;max-height:none!important;overflow:visible!important}
body.rdnodeco #main .stack.dkhub>.lplaces::before{grid-column:1/-1}
.rddecot{font-size:12px;margin:2px 0 4px 30px}`;document.head.appendChild(st)}catch(e){}
/* ---------- 7. le fond violet de l'écran : une seule couche fixe, dessinée une fois ----------
   Avant, le fond (3 grands halos de couleur) était « collé » à l'écran sur la page elle-même : le téléphone devait
   le repeindre à chaque image pendant le défilement (mesuré : 4 fois plus de travail de dessin). */
try{const bgl=document.createElement('div');bgl.id='rdbgl';bgl.setAttribute('aria-hidden','true');document.body.prepend(bgl);document.documentElement.classList.add('rdbg')}catch(e){}
window.RDEscn={Q,LBST,phaseOf,dropped:()=>DROPPED};
try{PATCH.unshift({v:88,d:'2 décembre 2026',t:'Beaucoup plus fluide',items:[
 "⚡ <b>Fini les gros lags</b> : depuis la v86, les décors des lieux (bâtiments, boutiques, chalets du village de Noël) n'étaient plus transformés en image légère à cause d'une erreur, et le téléphone redessinait tout le grand dessin à chaque page. C'est réparé : chaque décor devient une petite photo, faite une seule fois puis gardée dans le téléphone.",
 "🌅 Le ciel des décors suit maintenant 5 moments de la journée (nuit, aube, jour, coucher du soleil, crépuscule) au lieu de changer toutes les 10 minutes : beaucoup moins de travail pour le téléphone.",
 "📜 Faire défiler une page, ouvrir une fenêtre ou écrire dans le chat ne force plus le téléphone à tout recalculer.",
 "🏘️ Nouveau réglage dans ⚙️ Paramètres : <b>Décors illustrés des lieux</b>. Décoche-le si ton téléphone rame encore : les lieux s'affichent en simple liste.",
 "🧹 Le jeu fait le ménage dans les vieilles images de décors gardées dans ton téléphone : il démarre plus vite."]});
 const en=["⚡ <b>No more big lag</b>: since v86, place backgrounds (buildings, shops, the Christmas village chalets) were no longer turned into a light image because of a bug, and the phone redrew the whole big drawing on every page. Fixed: each background becomes a small picture, made only once and kept on the phone.",
  "🌅 Background skies now follow 5 times of day (night, dawn, day, sunset, dusk) instead of changing every 10 minutes: much less work for the phone.",
  "📜 Scrolling a page, opening a window or typing in the chat no longer forces the phone to recalculate everything.",
  "🏘️ New option in ⚙️ Settings: <b>Illustrated place backgrounds</b>. Untick it if your phone still struggles: places are shown as a simple list.",
  "🧹 The game cleans up old background pictures kept on your phone: it starts faster."];
 PATCH[0].items.forEach((x,i)=>{I18N_EN[x]=en[i];try{RDEput(x,en[i])}catch(e){}});I18N_EN['Beaucoup plus fluide']='Much smoother'}catch(e){}
/* v89 : Raptor « Bugggg » — sur son téléphone, les décors restaient vides : la photo attendait qu'il arrête de toucher
   l'écran, et chaque toucher repoussait l'attente. Maintenant le décor regardé se fait tout de suite, la dernière photo
   du lieu reste affichée en attendant (même d'une partie à l'autre), et si la photo n'arrive pas, le dessin s'affiche. */
try{PATCH.unshift({v:89,d:'6 décembre 2026',t:'Les décors des lieux reviennent',items:[
 "🐞 <b>Correctif</b> : sur certains téléphones, les décors des lieux (Fête foraine, Village de Noël, Quartier des artisans, Grand-Place…) restaient vides avec seulement les boutons. Le décor que tu regardes s'affiche maintenant tout de suite, et la dernière image du lieu reste visible en attendant la nouvelle.",
 "🛟 Si ton téléphone n'arrive pas à préparer l'image d'un décor, le jeu affiche le dessin comme avant : plus jamais de décor vide."]});
 const en2=["🐞 <b>Fix</b>: on some phones, place backgrounds (Funfair, Christmas Village, Artisans' Quarter, Grand Square…) stayed empty with only the buttons. The background you look at now shows right away, and the last picture of the place stays visible while the new one is made.",
  "🛟 If your phone can't prepare a background picture, the game shows the drawing as before: never an empty background again."];
 PATCH[0].items.forEach((x,i)=>{I18N_EN[x]=en2[i];try{RDEput(x,en2[i])}catch(e){}});I18N_EN['Les décors des lieux reviennent']='Place backgrounds are back'}catch(e){}
}catch(e){console.warn('v469',e)}})();
