
/* ================= V465 : NOËL AU ROYAUME — calendrier de l'Avent et petit événement de Noël =================
   Demandé par Raptor : « un calendrier de l'avent avec un petit event noël ».
   · Le sapin de Noël s'installe dans la Fête foraine du 1er décembre au 2 janvier.
   · Calendrier de l'Avent : 24 cases, une par jour. Une case ratée peut être rattrapée avec des Flocons.
     Le 25 décembre, si les 24 cases sont ouvertes : le grand cadeau, Grelot le renne (familier exclusif).
   · Flocons ❄️ : la chaussette du jour (+25), chaque victoire (+4, 100 par jour), chaque expédition au Donjon (+15).
   · Boutique de Noël : Grelot, un titre, des tickets, des éclats, des œufs, des gemmes, de l'or.
   · À la fin, les Flocons restants se changent en or. */
(function(){try{
const T=(fr,en)=>(typeof LANG!=='undefined'&&LANG&&LANG!=='fr')?en:fr;
const NOW=()=>window.__XNOW||Date.now();
const Y=2026;
const XS=new Date(Y,11,1).getTime(),XE=Date.UTC(Y+1,0,2,7,10);
const on=()=>NOW()>=XS&&NOW()<XE;
window.RDExmasOn=on;
const dnow=()=>new Date(NOW());
/* jour de l'Avent : 1 à 24 en décembre, 25+ ensuite (0 avant) */
const advDay=()=>{const d=dnow();if(d.getFullYear()<Y||(d.getFullYear()===Y&&d.getMonth()<11))return 0;if(d.getFullYear()===Y&&d.getMonth()===11)return d.getDate();return 99};
const dk=()=>{const d=dnow();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const X=()=>{S.xm26=S.xm26||{};const o=S.xm26;o.d=o.d||{};o.b=o.b||{};o.c=o.c|0;return o};
const CU=30,SOCK=25,WIN=4,WCAP=100,DGV=15;
const fdate=t=>{try{return new Date(t).toLocaleDateString(T('fr-FR','en-GB'),{day:'numeric',month:'long'})}catch(e){return''}};
const FL=()=>T('Flocons','Snowflakes');
const snd=k=>{try{if(!cSnd.ok())return;if(k==='big')UIS.ach();else if(k==='buy')UIS.buy();else if(k==='coin')UIS.coin(true);else UIS.tap()}catch(e){}};
const gold=()=>Math.round((40000+1500*(S.max||1))/1000)*1000;
const tix=n=>{INV().pt+=n;return T(`🎟️ +${n} ticket${n>1?'s':''} d'invocation`,`🎟️ +${n} summon ticket${n>1?'s':''}`)};
const gems=n=>{S.gems+=n;return`💎 +${n} ${T('gemmes','gems')}`};
const fl=n=>{X().c+=n;return`❄️ +${n} ${FL()}`};
const ber=n=>{try{const p=RDEpetState();p.b+=n}catch(e){}return T(`🫐 +${n} baies de familier`,`🫐 +${n} familiar berries`)};
const egg=r=>{try{RDEpetEgg(r)}catch(e){}return T(`🥚 Un œuf ${['commun','rare','épique','légendaire'][r]} (dans la Ménagerie)`,`🥚 A ${['common','rare','epic','legendary'][r]} egg (in the Menagerie)`)};
const shard=n=>{S.shards=(S.shards||0)+n;return T(`💠 +${n} éclat${n>1?'s':''} légendaire${n>1?'s':''}`,`💠 +${n} legendary shard${n>1?'s':''}`)};
const chest=r=>{const it=dropItem(r);return(r>=4?T('🎁 Coffre légendaire','🎁 Legendary chest'):T('🎁 Coffre épique','🎁 Epic chest'))+(it&&it.s!=null?' → '+itemName(it):'')};
const goldG=k=>{const g=gold()*k;S.gold+=g;return`🪙 +${fmt(g)} ${T('or','gold')}`};

/* ---------- les 24 cases ---------- */
const FRM={k:'guirlande',n:'Guirlande de Noël',nEn:'Christmas Lights'};
const TT1={k:'xm_lutin',n:'Lutin du Royaume',nEn:'Royal Elf',c:'#ff7a7a',d:"Calendrier de l'Avent (case 23)",dEn:'Advent calendar (door 23)'};
const TT2={k:'xm_esprit',n:'Esprit de Noël',nEn:'Spirit of Christmas',c:'#7affc8',d:'Boutique de Noël',dEn:'Christmas Shop'};
const DOORS={
 1:{ic:'💎',n:'50 gemmes',en:'50 gems',g:()=>gems(50)+' · '+fl(40)},
 2:{ic:'🪙',n:"Un sac d'or",en:'A bag of gold',g:()=>goldG(1)},
 3:{ic:'🎟️',n:"1 ticket d'invocation",en:'1 summon ticket',g:()=>tix(1)},
 4:{ic:'🫐',n:'30 baies de familier',en:'30 familiar berries',g:()=>ber(30)},
 5:{ic:'💠',n:'1 éclat légendaire',en:'1 legendary shard',g:()=>shard(1)},
 6:{ic:'🎅',n:'Saint-Nicolas : 3 tickets et 100 gemmes',en:'Saint Nicholas: 3 tickets and 100 gems',big:1,g:()=>tix(3)+' · '+gems(100)},
 7:{ic:'🪙',n:"Un sac d'or",en:'A bag of gold',g:()=>goldG(1)},
 8:{ic:'🥚',n:'Un œuf rare',en:'A rare egg',g:()=>egg(1)},
 9:{ic:'💎',n:'80 gemmes',en:'80 gems',g:()=>gems(80)},
 10:{ic:'⚔️',n:'Pack de combat',en:'Battle pack',g:()=>{const I=INV();I.rt+=2;I.at+=2;I.gt++;return T("⚔️ 2 tickets de raid, 2 tickets d'arène, 1 attaque de guilde","⚔️ 2 raid tickets, 2 arena tickets, 1 guild attack")}},
 11:{ic:'🎟️',n:"2 tickets d'invocation",en:'2 summon tickets',g:()=>tix(2)},
 12:{ic:'🖼️',n:'Cadre « Guirlande de Noël »',en:'“Christmas Lights” frame',big:1,g:()=>{S.evFrames=S.evFrames||[];if(!S.evFrames.includes(FRM.k))S.evFrames.push(FRM.k);return T('🖼️ Nouveau cadre : « Guirlande de Noël »','🖼️ New frame: “Christmas Lights”')}},
 13:{ic:'🪙',n:"Un gros sac d'or",en:'A big bag of gold',g:()=>goldG(2)},
 14:{ic:'💠',n:'2 éclats légendaires',en:'2 legendary shards',g:()=>shard(2)},
 15:{ic:'🫐',n:'50 baies de familier',en:'50 familiar berries',g:()=>ber(50)},
 16:{ic:'💎',n:'100 gemmes',en:'100 gems',g:()=>gems(100)},
 17:{ic:'🎁',n:'Coffre épique',en:'Epic chest',g:()=>chest(3)},
 18:{ic:'🎟️',n:'3 tickets et 60 Flocons',en:'3 tickets and 60 Snowflakes',big:1,g:()=>tix(3)+' · '+fl(60)},
 19:{ic:'🪙',n:"Un gros sac d'or",en:'A big bag of gold',g:()=>goldG(2)},
 20:{ic:'🥚',n:'Un œuf épique',en:'An epic egg',g:()=>egg(2)},
 21:{ic:'✨',n:"2 éclats d'ultra",en:'2 ultra shards',g:()=>{S.ush=(S.ush||0)+2;return T("✨ +2 éclats d'ultra","✨ +2 ultra shards")}},
 22:{ic:'💎',n:'150 gemmes',en:'150 gems',g:()=>gems(150)},
 23:{ic:'🏷️',n:'Titre « Lutin du Royaume »',en:'“Royal Elf” title',big:1,g:()=>{X().b.t1=1;S.titles=S.titles||[];if(!S.titles.includes(TT1.k))S.titles.push(TT1.k);return T('🏷️ Nouveau titre : « Lutin du Royaume » (à choisir sur ton profil)','🏷️ New title: “Royal Elf” (pick it on your profile)')}},
 24:{ic:'🎄',n:'Réveillon : 5 tickets, 200 gemmes et un coffre légendaire',en:'Christmas Eve: 5 tickets, 200 gems and a legendary chest',big:1,g:()=>tix(5)+' · '+gems(200)+' · '+chest(4)}};
const ORDER=[7,15,2,21,11,4,18,9,24,13,1,16,6,20,10,3,23,14,8,19,5,12,22,17];
const WRAP=[['#d8283c','#ffd45a'],['#1f8a4c','#ff4a5a'],['#e8b83a','#fff4d8'],['#2a5ab8','#dfe8ff'],['#f4f0ea','#d8283c'],['#8a2a9a','#ffd45a']];
const opened=n=>!!X().d[n];
const nOpen=()=>{let k=0;for(let i=1;i<=24;i++)if(X().d[i])k++;return k};
const dState=n=>opened(n)?'open':n>advDay()?'lock':n===advDay()?'today':'miss';

/* ---------- gagner des Flocons ---------- */
function earn(n,capped){const o=X();if(capped){const d=dk();if(!o.w||o.w.d!==d)o.w={d,n:0};n=Math.min(n,WCAP-o.w.n);if(n<=0)return 0;o.w.n+=n}o.c+=n;return n}
{const fi=finish;finish=function(res){let live=false;try{live=typeof B!=='undefined'&&B&&!B.done&&!B.skipEv}catch(e){}
  const r=fi.apply(this,arguments);
  try{if(on()&&live&&res===true){const n=earn(WIN,true);if(n){save();const rw=document.querySelector('#battle .result .rw');if(rw)rw.insertAdjacentHTML('beforeend',`<span class="xmrw">❄️ ${n} ${FL()}</span>`)}}}catch(e){}
  return r}}
if(typeof dgEnd==='function'){const de=dgEnd;dgEnd=function(win,rw){let had=false;try{had=!!DG().run}catch(e){}const out=de.apply(this,arguments);
  try{if(on()&&had){const n=earn(DGV,false);if(n){save();if(Array.isArray(out))out.push(`❄️ ${n} ${FL()}`)}}}catch(e){}return out}}

/* ---------- la boutique de Noël ---------- */
const hasPet=()=>{try{return!!RDEpetState().own.renne}catch(e){return false}};
function items(){const L=[];
  L.push({k:'pet',ic:'🦌',n:hasPet()?T('Une étoile pour Grelot','A star for Jingle'):T('Grelot, le renne de Noël','Jingle, the Christmas reindeer'),d:hasPet()?T('Grelot gagne une étoile (+6 % de force).','Jingle gains a star (+6 % power).'):T('Familier légendaire exclusif : une hotte de cadeaux pour toute ton équipe.','Exclusive legendary familiar: a sack of gifts for your whole team.'),c:1200,lim:hasPet()?3:1,big:1,
    give:()=>{const r=RDEpetGive('renne');return r&&r.kind==='new'?T('🦌 Grelot rejoint ta Ménagerie !','🦌 Jingle joins your Menagerie!'):T('🦌 Grelot gagne une étoile !','🦌 Jingle gains a star!')}});
  L.push({k:'title',ic:'🏷️',n:T(`Titre « ${TT2.n} »`,`Title “${TT2.nEn}”`),d:T('À afficher sur ton profil.','To show on your profile.'),c:250,lim:1,give:()=>{X().b.t2=1;S.titles=S.titles||[];if(!S.titles.includes(TT2.k))S.titles.push(TT2.k);return T(`🏷️ Nouveau titre : « ${TT2.n} »`,`🏷️ New title: “${TT2.nEn}”`)}});
  L.push({k:'tix',ic:'🎟️',n:T("Ticket d'invocation",'Summon ticket'),d:'',c:90,lim:10,give:()=>tix(1)});
  L.push({k:'egg',ic:'🥚',n:T('Œuf épique','Epic egg'),d:T('À faire éclore dans la Ménagerie.','To hatch in the Menagerie.'),c:160,lim:3,give:()=>egg(2)});
  L.push({k:'shard',ic:'💠',n:T('1 éclat légendaire','1 legendary shard'),d:'',c:130,lim:3,give:()=>shard(1)});
  L.push({k:'ber',ic:'🫐',n:T('40 baies de familier','40 familiar berries'),d:'',c:50,lim:6,give:()=>ber(40)});
  L.push({k:'gems',ic:'💎',n:T('60 gemmes','60 gems'),d:'',c:70,lim:6,give:()=>gems(60)});
  L.push({k:'gold',ic:'🪙',n:T("Sac d'or",'Bag of gold'),d:'',c:40,lim:10,give:()=>goldG(1)});
  for(const [f,at] of MORE){try{const it=f();if(it)L.splice(Math.min(at,L.length),0,it)}catch(e){}}
  return L}
const MORE=[];/* articles ajoutés par v467 : [fonction, position] */
try{TITLES.push({k:TT1.k,n:TT1.n,c:TT1.c,d:TT1.d,ok:()=>!!(S.xm26&&S.xm26.b&&S.xm26.b.t1)});TITLES.push({k:TT2.k,n:TT2.n,c:TT2.c,d:TT2.d,ok:()=>!!(S.xm26&&S.xm26.b&&S.xm26.b.t2)})}catch(e){}
try{FRAMES[FRM.k]=FRM.n;FHINT[FRM.k]=T("Calendrier de l'Avent (case 12)",'Advent calendar (door 12)')}catch(e){}
try{Object.assign(I18N_EN,{[FRM.n]:FRM.nEn,[TT1.n]:TT1.nEn,[TT2.n]:TT2.nEn,[TT1.d]:TT1.dEn,[TT2.d]:TT2.dEn,"Calendrier de l'Avent (case 12)":'Advent calendar (door 12)'})}catch(e){}

/* ---------- les dessins ---------- */
function tree(w,h,blink){/* sapin vu de face, base en (0,0) */
  const lay=[[1,0,-.26],[.82,-.22,-.48],[.62,-.44,-.7],[.42,-.64,-.9]];let s=`<rect x="${-w*.07}" y="${-h*.09}" width="${w*.14}" height="${h*.1}" rx="2" fill="#6a3e20" stroke="#140c24" stroke-width="1.6"/>`;
  for(const[f,y1,y2]of lay)s+=`<path d="M${-w/2*f} ${h*y1-h*.08}Q0 ${h*y1-h*.02} ${w/2*f} ${h*y1-h*.08}L0 ${h*y2-h*.12}Z" fill="#1f8a4c" stroke="#140c24" stroke-width="1.8" stroke-linejoin="round"/><path d="M${-w/2*f*.8} ${h*y1-h*.1}Q0 ${h*y1-h*.05} ${w/2*f*.8} ${h*y1-h*.1}" fill="none" stroke="#3ab86a" stroke-width="1.6" opacity=".7"/>`;
  /* guirlande et boules */
  const C=['#ff4a5a','#ffd45a','#5ac8ff','#ff8ad8','#ffffff'];let k=0;
  for(const[f,y1]of lay){const y=h*y1-h*.13;for(let i=-2;i<=2;i++){const x=i*w*.09*f*1.6;if(Math.abs(x)>w/2*f*.78)continue;const c=C[(k++)%C.length];
    s+=`<circle cx="${x.toFixed(1)}" cy="${(y+Math.abs(i)*1.4).toFixed(1)}" r="${(w*.028).toFixed(1)}" fill="${c}" stroke="#140c24" stroke-width=".9">${blink?`<animate attributeName="opacity" values="1;.35;1" dur="${(1.4+(k%4)*.35).toFixed(2)}s" begin="${(k*.23).toFixed(2)}s" repeatCount="indefinite"/>`:''}</circle>`}}
  const ty=-h*1.02;s+=`<path d="M0 ${ty-10}L3 ${ty-3}L10 ${ty-3}L4.5 ${ty+1.5}L6.5 ${ty+8.5}L0 ${ty+4.4}L-6.5 ${ty+8.5}L-4.5 ${ty+1.5}L-10 ${ty-3}L-3 ${ty-3}Z" fill="#ffd45a" stroke="#140c24" stroke-width="1.4" stroke-linejoin="round"/>`;
  return s}
function gift(x,y,w,h,c,r){return`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="2" fill="${c}" stroke="#140c24" stroke-width="1.6"/><rect x="${-w*.1}" y="${-h}" width="${w*.2}" height="${h}" fill="${r}"/><path d="M0 ${-h}q-8 -9 -11 -2q2 4 11 2q8 -9 11 -2q-2 4 -11 2" fill="${r}" stroke="#140c24" stroke-width="1.2"/></g>`}
function scene(){let fl='';for(let i=0;i<40;i++){const x=-150+(i*37)%700,d=(5+(i%5)).toFixed(1),b=((i*0.7)%6).toFixed(1);fl+=`<circle r="${1+(i%3)*.6}" fill="#fff" opacity=".85"><animateMotion dur="${d}s" begin="-${b}s" repeatCount="indefinite" path="M${x} -10q12 70 -6 130t6 120"/></circle>`}
  let pet='';try{pet=`<image href="${RDEpetImg('renne',2)}" x="318" y="118" width="82" height="82"/>`}catch(e){}
  const pine=(x,y,h)=>`<path d="M${x-h*.36} ${y}L${x} ${y-h}L${x+h*.36} ${y}Z" fill="#1d4a52"/><path d="M${x-h*.2} ${y-h*.45}L${x} ${y-h}L${x+h*.2} ${y-h*.45}Q${x} ${y-h*.55} ${x-h*.2} ${y-h*.45}Z" fill="#eef4ff"/>`;
  let side='';for(const [x,h] of [[-140,40],[-112,58],[-84,46],[-52,34],[-20,50],[420,48],[446,36],[474,60],[506,44],[534,52]])side+=pine(x,180,h);
  return`<svg viewBox="-150 0 700 220" preserveAspectRatio="xMidYMid slice" class="xmsc" role="img" aria-label="${T('Le sapin de Noël du royaume','The kingdom Christmas tree')}"><defs><linearGradient id="xmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1440"/><stop offset="1" stop-color="#2a2a70"/></linearGradient></defs>
   <rect x="-150" width="700" height="220" fill="url(#xmsky)"/>${[[40,30],[120,18],[330,26],[372,60],[210,14],[80,70],[-120,24],[-60,50],[-30,16],[430,20],[480,44],[530,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" opacity=".8"/>`).join('')}
   <circle cx="376" cy="30" r="13" fill="#fff6d8" opacity=".9"/>${side}<path d="M-150 178Q-50 164 0 178Q100 160 200 176T400 170Q470 160 550 176V220H-150Z" fill="#eef4ff"/><path d="M-150 194Q-40 182 0 192Q120 180 230 194T400 188Q480 180 550 192V220H-150Z" fill="#d8e4f6"/>
   <g transform="translate(282 194)">${tree(150,160,true)}</g>${gift(226,198,30,22,'#d8283c','#ffd45a')}${gift(252,203,22,16,'#2a5ab8','#dfe8ff')}${gift(306,204,18,13,'#1f8a4c','#ff4a5a')}
   <g transform="translate(470 200)">${tree(60,64,true)}</g>${gift(-80,204,20,15,'#e8b83a','#d8283c')}
   ${pet}${fl}</svg>`}
window.RDExmasScene=scene;

/* ---------- la page ---------- */
function doorHTML(n,i){const st=dState(n),w=WRAP[i%WRAP.length],R=DOORS[n];
  const inner=st==='open'?`<span class="xdi">${R.ic}</span><small>${esc(T(R.n,R.en))}</small>`:`<span class="xdn">${n}</span>${st==='miss'?`<small class="xdc">❄️ ${CU}</small>`:st==='lock'?`<small class="xdl">❄️</small>`:`<small class="xdt">${T("Aujourd'hui !",'Today!')}</small>`}`;
  return`<button class="xdoor ${st}${R.big?' big':''}" data-a="xmdoor" data-v="${n}" style="--w1:${w[0]};--w2:${w[1]}" ${st==='lock'||st==='open'?'aria-disabled="true"':''} aria-label="${T('Case','Door')} ${n}">${inner}</button>`}
/* v86 : la page est découpée en morceaux, que le Village de Noël (v467) range dans ses chalets */
function secHero(){const toX=new Date(Y,11,25).getTime()-NOW();
  return`<div class="card xmhero">${scene()}<div class="xmtt"><span class="xmtag">🎄 ${T('ÉVÉNEMENT DE NOËL','CHRISTMAS EVENT')}</span><div class="h">${T('Noël au Royaume','Christmas in the Kingdom')}</div>
    <p>${toX>0?T(`Noël dans <b>${dur(toX)}</b>`,`Christmas in <b>${dur(toX)}</b>`):T('Joyeux Noël ! 🎁','Merry Christmas! 🎁')} · ${T("jusqu'au","until")} ${fdate(XE)}</p></div></div>`}
function secCal(){const n=nOpen();
  return`<div class="card xmcal"><div class="row" style="justify-content:space-between;align-items:baseline"><div class="h3" style="margin:0">📅 ${T("Calendrier de l'Avent",'Advent calendar')}</div><span class="muted" style="font-size:12.5px">${n}/24 ${T('ouvertes','opened')}</span></div>
    <p class="muted" style="margin:4px 0 10px;font-size:12.5px">${T(`Une case par jour. Tu as raté un jour ? Rattrape-le pour ${CU} ❄️.`,`One door a day. Missed a day? Catch up for ${CU} ❄️.`)}</p>
    <div class="xgrid">${ORDER.map(doorHTML).join('')}</div></div>`}
function secGift(){const o=X(),ad=advDay(),n=nOpen(),giftReady=ad>=25&&n>=24&&!o.gift;let pimg='';try{pimg=RDEpetImg('renne',hasPet()?3:2)}catch(e){}
  return`<div class="card xmgift ${giftReady?'ready':''}"><img src="${pimg}" alt=""><div><div class="h3" style="margin:0">🎁 ${T('Le grand cadeau du 25 décembre','The big gift of December 25')}</div>
    <p class="muted" style="margin:3px 0 6px;font-size:12.5px">${o.gift?T('Ouvert ! Grelot est dans ta Ménagerie 🦌','Opened! Jingle is in your Menagerie 🦌'):T(`Ouvre les 24 cases et, le matin de Noël, Grelot le renne (familier légendaire exclusif) t'attend sous le sapin, avec 300 gemmes.`,`Open all 24 doors and on Christmas morning, Jingle the reindeer (exclusive legendary familiar) is waiting under the tree, with 300 gems.`)}</p>
    <div class="bar"><i style="width:${Math.round(100*n/24)}%"></i></div>
    ${o.gift?'':`<button class="btn ${giftReady?'p':''} sm" data-a="xmgift" ${giftReady?'':'disabled'} style="margin-top:8px">${giftReady?T('🎁 Ouvrir le grand cadeau','🎁 Open the big gift'):ad<25?T(`Le 25 décembre (${n}/24)`,`On December 25 (${n}/24)`):T(`Il manque ${24-n} case${24-n>1?'s':''}`,`${24-n} door${24-n>1?'s':''} missing`)}</button>`}</div></div>`}
const WAYS=[];/* d'autres façons de gagner des Flocons (ajoutées par v467) */
function secCur(){const o=X(),sockOk=o.sock!==dk()&&on(),wn=(o.w&&o.w.d===dk())?o.w.n:0;
  return`<div class="card hevcur"><div class="hevamt"><span>❄️</span><b class="num">${fmt(o.c)}</b><small>${FL()}</small></div>
    <div class="hevways"><button class="btn ${sockOk?'p':''} sm" data-a="xmsock" ${sockOk?'':'disabled'}>${sockOk?T(`🧦 La chaussette du jour : +${SOCK}`,`🧦 Today's stocking: +${SOCK}`):T("✓ Chaussette vidée aujourd'hui",'✓ Stocking emptied today')}</button>
      <span>⚔️ +${WIN} ${T('par victoire','per win')} (${wn}/${WCAP} ${T("aujourd'hui",'today')})</span><span>🏰 +${DGV} ${T('par expédition au Donjon des Échos','per Echo Dungeon run')}</span>${WAYS.map(f=>{try{return`<span>${f()}</span>`}catch(e){return''}}).join('')}</div></div>`}
function shopItem(it){const o=X(),k=o.b[it.k]|0,rest=it.lim-k,can=on()&&rest>0&&o.c>=it.c&&!(it.ok&&!it.ok());
  let ic=it.ic;if(it.k==='pet'){try{ic=`<img src="${RDEpetImg('renne',hasPet()?3:1)}" alt="" style="width:46px;height:46px;display:block">`}catch(e){}}else if(it.img){try{ic=it.img()}catch(e){}}
  return`<div class="hevit${it.big?' big':''}${rest<=0?' done':''}${it.cls?' '+it.cls:''}"><span class="hic">${ic}</span><div class="hin"><b>${esc(it.n)}</b>${it.d?`<small>${esc(it.d)}</small>`:''}<small class="hlim">${rest>0?(it.lim>=99?'':T(`Encore ${rest}`,`${rest} left`)):T('Épuisé','Sold out')}</small></div>
      <button class="btn ${it.big?'p':'g'} sm" data-a="xmbuy" data-v="${it.k}" ${can?'':'disabled'}>❄️ ${fmt(it.c)}</button></div>`}
function secShop(){
  return`<div class="card"><div class="h3">🛒 ${T('Boutique de Noël','Christmas Shop')}</div><p class="muted" style="margin:2px 0 8px">${T(`Ouverte jusqu'au ${fdate(XE)}. Les Flocons restants se changeront en or.`,`Open until ${fdate(XE)}. Leftover Snowflakes will turn into gold.`)}</p><div class="hevshop">${items().map(shopItem).join('')}</div></div>`}
function xmPage(){return`<div class="stack xmp">${secHero()}${secCal()}${secGift()}${secCur()}${secShop()}</div>`}
window.xmPage=xmPage;

/* ---------- ouvrir une case ---------- */
function openDoor(n,btn){const o=X(),st=dState(n);if(st==='open'||st==='lock'||!on())return;
  if(st==='miss'){if(o.c<CU){toast(T(`Il te faut ${CU} ❄️ pour rattraper cette case.`,`You need ${CU} ❄️ to catch up this door.`));return}}
  const go=()=>{const o2=X();if(o2.d[n])return;if(st==='miss')o2.c-=CU;o2.d[n]=dk();let msg='';try{msg=DOORS[n].g()}catch(e){console.warn(e)}save();try{ttCheck()}catch(e){}snd(DOORS[n].big?'big':'coin');
    const R=DOORS[n];
    modal(`<button class="x" data-a="close" aria-label="${T('Fermer','Close')}">×</button><div class="xmrev"><div class="xmrv">${R.ic}</div><div class="xmrn">${T('Case','Door')} ${n}</div><div class="h">${esc(T(R.n,R.en))}</div><p>${msg}</p>
      ${nOpen()===24?`<p class="muted">${T('🎄 Les 24 cases sont ouvertes ! Rendez-vous le 25 décembre pour le grand cadeau.','🎄 All 24 doors are open! See you on December 25 for the big gift.')}</p>`:''}
      <button class="btn p" data-a="close" style="width:100%">${T('Super !','Great!')}</button></div>`);
    render()};
  if(btn){btn.classList.add('opening');snd('tap');setTimeout(go,620)}else go()}

/* ---------- dans la Fête foraine ---------- */
const bld=()=>`<g>${tree(78,104,true)}${gift(-30,0,18,13,'#d8283c','#ffd45a')}${gift(28,0,16,11,'#2a5ab8','#dfe8ff')}</g>`;
try{evB.noel={b:bld,sn:'Noël',ic:'🎄',n:'Le sapin de Noël',d:"Calendrier de l'Avent et boutique",bh:112}}catch(e){}
const badge=()=>{if(!on())return 0;const o=X(),ad=advDay();let b=0;if(ad>=1&&ad<=24&&!o.d[ad])b++;if(o.sock!==dk())b++;if(ad>=25&&nOpen()>=24&&!o.gift)b++;return b||0};
{const et=evTabs;evTabs=function(){const a=et.apply(this,arguments);try{if(on()&&!a.some(x=>x[0]==='noel')){try{evB.noel.n=T('Le sapin de Noël','The Christmas tree');evB.noel.d=T("Calendrier de l'Avent et boutique",'Advent calendar and shop')}catch(er){}a.unshift(['noel','🎄 '+T('Noël','Christmas'),badge()])}}catch(e){}return a}}
{const pe=pEvents;pEvents=function(){try{if(on()&&UI.lz&&UI.lz.event==='noel')return`<div class="stack">${zoneBar('event','noel')}${xmPage()}</div>`}catch(er){console.warn(er)}return pe.apply(this,arguments)}}

/* ---------- les boutons ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-a^="xm"]');if(!b)return;const a=b.dataset.a;
  if(!['xmdoor','xmsock','xmbuy','xmgift','xmgo'].includes(a))return;ev.preventDefault();ev.stopImmediatePropagation();
  if(a==='xmgo'){closeModal();TAB='event';UI.lz=UI.lz||{};UI.lz.event='noel';UI.lz.noel=b.dataset.v||null;render();scrollTo(0,0);return}
  if(!on())return;const o=X();
  if(a==='xmdoor'){openDoor(+b.dataset.v,b);return}
  if(a==='xmsock'){if(o.sock===dk())return;o.sock=dk();o.c+=SOCK;save();snd('coin');toast(T(`🧦 +${SOCK} Flocons dans ta chaussette !`,`🧦 +${SOCK} Snowflakes in your stocking!`));render();return}
  if(a==='xmgift'){if(o.gift||advDay()<25||nOpen()<24)return;o.gift=1;let r=null;try{r=RDEpetGive('renne')}catch(e){}S.gems+=300;save();snd('big');
    let img='';try{img=RDEpetImg('renne',1)}catch(e){}
    modal(`<button class="x" data-a="close" aria-label="${T('Fermer','Close')}">×</button><div class="xmrev"><img class="xmgimg" src="${img}" alt=""><div class="h">${T('Joyeux Noël !','Merry Christmas!')}</div>
      <p>${r&&r.kind!=='new'?T('🦌 Grelot gagne une étoile','🦌 Jingle gains a star'):T('🦌 <b>Grelot le renne</b> rejoint ta Ménagerie !','🦌 <b>Jingle the reindeer</b> joins your Menagerie!')} · 💎 +300</p>
      <p class="muted">${T("Emmène-le au combat depuis la Ménagerie (Héros → Familiers) : il lâche une hotte de cadeaux sur toute ton équipe.","Take him into battle from the Menagerie (Heroes → Familiars): he drops a sack of gifts on your whole team.")}</p>
      <button class="btn p" data-a="close" style="width:100%">${T('Merci !','Thank you!')}</button></div>`);render();return}
  if(a==='xmbuy'){const it=items().find(x=>x.k===b.dataset.v);if(!it)return;const k=o.b[it.k]|0;if(k>=it.lim||o.c<it.c)return;
    o.c-=it.c;o.b[it.k]=k+1;const msg=it.give();save();try{ttCheck()}catch(er){}snd('buy');toast(msg);render()}},true);

/* ---------- l'annonce ---------- */
try{const al=annList;annList=function(){const L=al.apply(this,arguments);try{if(on()&&!L.some(a=>a.k==='xmas26'))L.splice(Math.min(1,L.length),0,{k:'xmas26',ac:'#ff5a5a',tag:T('ÉVÉNEMENT DE NOËL','CHRISTMAS EVENT'),t:T('🎄 Noël au Royaume','🎄 Christmas in the Kingdom'),
  x:T(`Le sapin est installé dans la <b>Fête foraine</b> ! Ouvre une case du <b>calendrier de l'Avent</b> chaque jour, récolte des <b>Flocons</b> ❄️ en jouant et fais tes achats dans la <b>Boutique de Noël</b>. Le 25 décembre, si les 24 cases sont ouvertes : <b>Grelot le renne</b>, un familier légendaire exclusif, t'attend sous le sapin.`,
    `The tree is up in the <b>Fair</b>! Open a door of the <b>Advent calendar</b> every day, collect <b>Snowflakes</b> ❄️ by playing and shop in the <b>Christmas Shop</b>. On December 25, if all 24 doors are open: <b>Jingle the reindeer</b>, an exclusive legendary familiar, is waiting under the tree.`),
  art:()=>`<div class="skann">${scene()}</div>`,go:T("🎄 Ouvrir le calendrier",'🎄 Open the calendar'),fn:()=>{TAB='event';try{UI.lz=UI.lz||{};UI.lz.event='noel'}catch(er){}UI.evt='noel'}})}catch(e){}return L}}catch(e){}

/* ---------- les bots fêtent Noël aussi ---------- */
try{if(on()){const W=["Vous avez ouvert la case du jour ? 🎄","Le calendrier de l'Avent m'a donné un œuf épique 😍","Qui va avoir Grelot le renne le 25 ? 🦌","J'ai rattrapé ma case d'hier avec des Flocons ❄️","Joyeuses fêtes à tout le royaume ! 🎁","La chaussette du jour, n'oubliez pas 🧦","Le cadre Guirlande de Noël est trop beau ✨","Encore quelques Flocons et je m'offre Grelot"];
  if(typeof WORLD_TPL!=='undefined')WORLD_TPL.push(...W);
  if(typeof TPL!=='undefined')for(const k of Object.keys(TPL)){if(Array.isArray(TPL[k]))TPL[k].push(pick(W),pick(W))}}}catch(e){}

/* ---------- fin de l'événement : Flocons → or ---------- */
setTimeout(()=>{try{const o=S.xm26;if(!o||o.done||NOW()<XE)return;const n=o.c|0;o.done=1;o.c=0;if(n>0){const g=n*300;S.gold+=g;save();toast(T(`🎄 Fin de Noël : ${n} Flocons changés en ${fmt(g)} or.`,`🎄 Christmas is over: ${n} Snowflakes turned into ${fmt(g)} gold.`))}else save()}catch(e){}},4500);

/* ---------- notes de version ---------- */
try{const it=["🎄 <b>Noël au Royaume</b> : le sapin est installé dans la Fête foraine jusqu'au 2 janvier.",
  "📅 <b>Calendrier de l'Avent</b> : une case par jour jusqu'au 24 décembre (gemmes, tickets, œufs, éclats, coffres, le cadre « Guirlande de Noël » et le titre « Lutin du Royaume »). Une case ratée se rattrape avec des Flocons.",
  "🦌 <b>Grelot le renne</b>, familier légendaire exclusif : le grand cadeau du 25 décembre si les 24 cases sont ouvertes, ou dans la Boutique de Noël. Il lâche une hotte de cadeaux sur toute ton équipe : de l'énergie et un bouclier.",
  "❄️ <b>Flocons</b> : la chaussette du jour, chaque victoire et chaque expédition au Donjon des Échos en donnent. À dépenser dans la Boutique de Noël."];
 const en=["🎄 <b>Christmas in the Kingdom</b>: the tree is up in the Fair until January 2.",
  "📅 <b>Advent calendar</b>: one door a day until December 24 (gems, tickets, eggs, shards, chests, the “Christmas Lights” frame and the “Royal Elf” title). A missed door can be caught up with Snowflakes.",
  "🦌 <b>Jingle the reindeer</b>, exclusive legendary familiar: the big gift of December 25 if all 24 doors are open, or in the Christmas Shop. He drops a sack of gifts on your whole team: energy and a shield.",
  "❄️ <b>Snowflakes</b>: today's stocking, every win and every Echo Dungeon run give some. Spend them in the Christmas Shop."];
 PATCH.unshift({v:85,d:'1er décembre 2026',t:'Noël au Royaume',items:it});it.forEach((x,i)=>{I18N_EN[x]=en[i];try{RDEput(x,en[i])}catch(e){}});
 Object.assign(I18N_EN,{'Noël au Royaume':'Christmas in the Kingdom','1er décembre 2026':'December 1, 2026','Le sapin de Noël':'The Christmas tree',"Calendrier de l'Avent et boutique":'Advent calendar and shop','Noël':'Christmas'})}catch(e){}

/* ---------- pour le Village de Noël (v467) ---------- */
window.RDExm={X,on,T,NOW,Y,XS,XE,advDay,dk,earn,FL,snd,gold,tix,gems,fl,ber,egg,shard,chest,goldG,items,MORE,WAYS,hasPet,tree,gift,scene,secHero,secCal,secGift,secCur,secShop,nOpen,fdate,badge,CU,SOCK,WIN,WCAP,DGV,TT1,TT2,FRM};

/* ---------- styles ---------- */
try{const st=document.createElement('style');st.id='v465css';st.textContent=`
.xmhero{padding:0!important;overflow:hidden;position:relative;border-color:#ff5a5a!important}
.xmsc{display:block;width:100%;height:auto;aspect-ratio:400/220}
@media(min-width:900px){.xmhero .xmsc{aspect-ratio:auto;height:300px}}
.xmtt{position:absolute;left:12px;top:10px;right:47%;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6)}
.xmtt .h{margin:6px 0 2px;font-size:22px}.xmtt p{margin:0;font-size:12.5px}
.xmtag{display:inline-block;font-size:10.5px;font-weight:900;letter-spacing:.6px;padding:3px 8px;border-radius:999px;background:#ff5a5a;color:#fff;text-shadow:none}
.xgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
@media(min-width:620px){.xgrid{grid-template-columns:repeat(6,1fr)}}
.xdoor{position:relative;aspect-ratio:1/1.05;border-radius:12px;border:2px solid #140c24;padding:4px;cursor:pointer;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:inherit;overflow:hidden;
 background:linear-gradient(90deg,transparent 42%,var(--w2) 42% 58%,transparent 58%),linear-gradient(0deg,transparent 42%,var(--w2) 42% 58%,transparent 58%),var(--w1);box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 2px 0 rgba(0,0,0,.25)}
.xdoor .xdn{font-size:20px;font-weight:900;background:#fff;color:#140c24;border-radius:999px;min-width:32px;height:32px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.xdoor small{font-size:10px;font-weight:800;line-height:1.1;text-align:center;text-shadow:0 1px 2px rgba(0,0,0,.7)}
.xdoor .xdc{background:rgba(20,12,36,.75);padding:1px 6px;border-radius:999px}
.xdoor.big::after{content:'★';position:absolute;top:3px;right:6px;font-size:12px;color:#fff6c0;text-shadow:0 0 4px #ffd45a}
.xdoor.lock{filter:saturate(.35) brightness(.7);cursor:default}
.xdoor.today{outline:3px solid #ffe27a;outline-offset:1px;animation:xdglow 1.6s ease-in-out infinite}
@keyframes xdglow{0%,100%{box-shadow:0 0 0 rgba(255,226,122,0),inset 0 -4px 0 rgba(0,0,0,.18)}50%{box-shadow:0 0 18px rgba(255,226,122,.85),inset 0 -4px 0 rgba(0,0,0,.18)}}
.xdoor.open{background:radial-gradient(circle at 50% 35%,rgba(255,255,255,.16),transparent 70%),#2a1f4a;border-color:color-mix(in srgb,var(--w1) 70%,#140c24);cursor:default}
.xdoor.open .xdi{font-size:24px}.xdoor.open small{font-size:9.5px;font-weight:700;opacity:.9;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.xdoor.opening{animation:xdopen .62s ease-in forwards}
@keyframes xdopen{0%{transform:scale(1)}30%{transform:scale(1.12) rotate(-4deg)}55%{transform:scale(1.05) rotate(4deg)}100%{transform:scale(1.3) rotateY(90deg);opacity:.2}}
.xmgift{display:flex;gap:10px;align-items:center}.xmgift img{width:84px;height:84px;flex:none}.xmgift>div{flex:1;min-width:0}
.xmgift.ready{border-color:#ffd45a!important;box-shadow:0 0 18px rgba(255,212,90,.35)}
.xmrev{text-align:center}.xmrv{font-size:56px;line-height:1.1;margin:4px 0}.xmrn{font-size:12px;font-weight:900;letter-spacing:.8px;color:#ff8a8a;text-transform:uppercase}
.xmrev .h{margin:4px 0 6px}.xmrev p{margin:0 0 10px}.xmgimg{width:140px;height:140px;display:block;margin:0 auto}
.xmrw{color:#cfeaff}
.fav.frm-guirlande{--fd:#0a0c18;--gc:#ff4a5a}
.fav.frm-guirlande::before{background:linear-gradient(160deg,rgba(255,255,255,.35),transparent 42%,rgba(0,0,0,.32)),repeating-conic-gradient(from var(--fa),#ff3a4a 0 12deg,#1f8a4c 12deg 24deg,#ffd45a 24deg 36deg,#1f8a4c 36deg 48deg,#5ac8ff 48deg 60deg,#1f8a4c 60deg 72deg);animation:fspin 9s linear infinite}
`;document.head.appendChild(st)}catch(e){}
}catch(e){console.warn('v465',e)}})();
