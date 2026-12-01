
/* ================= V467 : NOËL 2.0 — le Village de Noël, Krampus le Voleur de Cadeaux, Séraphine Ange de Noël =================
   Demandé par Raptor : « améliore l'event parce que bon c'est pas si foufou » → Village de Noël, Boss de Noël, tenue de Noël.
   1. Le Village de Noël (Fête foraine → Noël) : un vrai village sous la neige, la nuit, avec l'aurore boréale.
      Six lieux : le Grand Sapin (calendrier de l'Avent et grand cadeau), le Marché de Noël (boutique),
      l'Atelier des lutins (3 quêtes de Noël par jour, la chaussette, Lutine Cannelle), l'Antre de Krampus (boss),
      la Chapelle de l'Ange (Séraphine, Ange de Noël) et le Kiosque (la boîte à musique).
   2. Krampus, le Voleur de Cadeaux : boss commun à tout le royaume jusqu'au réveillon. 3 attaques par jour.
      Paliers communs (25, 50, 75, 100 %), paliers personnels, top 10. Quand il tombe, il est enchaîné
      dans la glace éternelle pour de bon et la hotte volée est rendue.
   3. Séraphine, Ange de Noël : apparence légendaire exclusive, avec ses propres animations de combat.
   4. Deux mélodies traditionnelles (domaine public) en boîte à musique : « Vive le vent » (James Lord Pierpont, 1857)
      et « Douce nuit » (Franz Xaver Gruber, 1818). Seules les notes sont jouées, sans paroles. */
(function(){try{
const XM=window.RDExm;if(!XM)return;
const {X,on,T,NOW,Y,XS,XE,advDay,dk,earn,FL,snd,tix,gems,fl,ber,egg,shard,chest,goldG,MORE,WAYS,secHero,secCal,secGift,secCur,secShop,nOpen,fdate,CU}=XM;
const O='#140c24',f1=v=>(+v).toFixed(1);
const OL=`stroke="${O}" stroke-width="1.4" stroke-linejoin="round"`;
const BULB=['#ff3a4a','#ffd84a','#58e4d3','#ff8ad8','#7aff8a','#ffffff'];
const SKK='se_noel';
const pc=p=>(Math.floor(p*1000)/10).toLocaleString(T('fr-FR','en-GB'),{minimumFractionDigits:1,maximumFractionDigits:1})+' %';

/* =====================================================================================
   1. LES DESSINS
   ===================================================================================== */
function lights(pts,sag,n,k0=0){let s='',k=k0;for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],mx=(x1+x2)/2,my=Math.max(y1,y2)+sag;
  s+=`<path d="M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="#1a2a1a" stroke-width=".8"/>`;
  for(let j=1;j<n;j++){const t=j/n,x=(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2,y=(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2,c=BULB[(k++)%BULB.length];
   s+=`<circle cx="${f1(x)}" cy="${f1(y+1.4)}" r="1.5" fill="${c}" class="vb" style="animation-delay:${((k*.37)%2.2).toFixed(2)}s"/>`}}return s}
function snowCap(d,ic){let s=`<path d="${d}" fill="#f4f8ff" ${OL}/><path d="${d}" fill="url(#vSnS)"/>`;if(ic)for(const [x,y,h] of ic)s+=`<path d="M${f1(x-1.3)} ${f1(y)}L${f1(x)} ${f1(y+h)}L${f1(x+1.3)} ${f1(y)}Z" fill="#dff2ff" stroke="${O}" stroke-width=".6"/>`;return s}
const GIFT=(x,y,w,h,c,r)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="1.5" fill="${c}" ${OL}/><rect x="${f1(-w*.1)}" y="${-h}" width="${f1(w*.2)}" height="${h}" fill="${r}"/><rect x="${-w/2}" y="${f1(-h*.62)}" width="${w}" height="${f1(h*.16)}" fill="${r}" opacity=".9"/><path d="M0 ${-h}q-6 -7 -9 -2q2 3 9 2q6 -7 9 -2q-2 3 -9 2" fill="${r}" stroke="${O}" stroke-width=".9"/></g>`;
/* ---------- le grand sapin (base en 0,0) ---------- */
function bigTree(){let s=`<ellipse cx="0" cy="2" rx="52" ry="7" fill="#000" opacity=".25"/><circle cx="0" cy="-70" r="78" fill="url(#vGlow)" opacity=".55"/>`;
  s+=`<rect x="-7" y="-16" width="14" height="17" rx="2" fill="#6a3e20" ${OL}/>`;
  const L=[[46,-12,-46],[39,-36,-70],[32,-60,-92],[25,-82,-112],[17,-102,-130]];
  for(const [w,y0,y1] of L){s+=`<path d="M${-w} ${y0}Q${-w*.5} ${y0+5} 0 ${y0+3}Q${w*.5} ${y0+5} ${w} ${y0}L${f1(w*.24)} ${y1+8}Q0 ${y1-2} ${f1(-w*.24)} ${y1+8}Z" fill="url(#vTree)" ${OL}/>`;
    s+=`<path d="M${-w+2} ${y0-1}Q${-w*.5} ${y0+3} 0 ${y0+1}Q${w*.5} ${y0+3} ${w-2} ${y0-1}Q${w*.5} ${y0-4} 0 ${y0-3}Q${-w*.5} ${y0-4} ${-w+2} ${y0-1}Z" fill="#f4f8ff" stroke="${O}" stroke-width=".9"/>`;
    s+=`<path d="M${f1(-w*.62)} ${y0-8}Q0 ${y0-14} ${f1(w*.55)} ${y0-22}" stroke="#3ab86a" stroke-width="1.4" fill="none" opacity=".5"/>`}
  let k=0;L.forEach(([w,y0,y1],i)=>{const n=7-i;for(let j=0;j<=n;j++){const t=j/n,x=-w*.84+t*w*1.68,y=y0-6-t*((y0-y1)*.42)+Math.sin(t*Math.PI)*3,c=BULB[(k++)%BULB.length],dl=((k*.41)%2.2).toFixed(2);
      s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="2.2" fill="${c}" class="vb" style="animation-delay:${dl}s"/><circle cx="${f1(x)}" cy="${f1(y)}" r="4.4" fill="${c}" opacity=".25" class="vb" style="animation-delay:${dl}s"/>`}
    s+=`<path d="M${f1(-w*.84)} ${y0-6}Q0 ${f1(y0-6-(y0-y1)*.21+5)} ${f1(w*.84)} ${f1(y0-6-(y0-y1)*.42)}" stroke="#ffe9a8" stroke-width=".7" fill="none" opacity=".7"/>`});
  for(const [x,y,c] of [[-28,-22,'#d8283c'],[22,-28,'#ffd45a'],[-14,-48,'#2a6ad8'],[16,-52,'#d8283c'],[-8,-76,'#ffd45a'],[10,-96,'#2a6ad8'],[-30,-40,'#ff8ad8'],[30,-14,'#2a6ad8']])s+=`<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" ${OL}/><circle cx="${f1(x-1.2)}" cy="${f1(y-1.2)}" r="1.1" fill="#ffffff" opacity=".75"/>`;
  s+=`<g transform="translate(0 -136)"><circle r="16" fill="url(#vGlow)"><animate attributeName="r" values="13;18;13" dur="2.6s" repeatCount="indefinite"/></circle><path d="M0 -11L3.2 -3.4L11 -3.4L4.8 1.6L7 9.6L0 5L-7 9.6L-4.8 1.6L-11 -3.4L-3.2 -3.4Z" fill="#ffd84a" stroke="${O}" stroke-width="1.3" stroke-linejoin="round"/><path d="M0 -7L1.6 -2.2L-1.6 -2.2Z" fill="#fff6c0"/></g>`;
  s+=GIFT(-30,2,16,12,'#d8283c','#ffd45a')+GIFT(-15,2,12,9,'#2a5ab8','#ffffff')+GIFT(17,2,14,11,'#1f8a4c','#ff4a5a')+GIFT(33,2,11,8,'#e8b83a','#d8283c')+GIFT(2,2,10,7,'#8a2a9a','#ffd45a');
  return s}
/* ---------- le marché de Noël ---------- */
function market(){let s=`<ellipse cx="0" cy="2" rx="50" ry="5" fill="#000" opacity=".22"/>`;
  s+=`<path d="M-40 0V-34H40V0Z" fill="url(#vWood)" ${OL}/>`+[-28,-21,-14,-7].map(y=>`<path d="M-39 ${y}H39" stroke="#5a3418" stroke-width="1" opacity=".55"/>`).join('');
  s+=`<path d="M-31 -10V-31H31V-10Z" fill="#2a1a24" ${OL}/><path d="M-31 -31H31V-24H-31Z" fill="#ffd87a" opacity=".25"/><rect x="-34" y="-12" width="68" height="5" rx="1" fill="#8a5a34" ${OL}/>`;
  s+=[[-24,'#d8283c'],[-18,'#ffd45a'],[-12,'#2a6ad8'],[-6,'#1f8a4c']].map(([x,c])=>`<circle cx="${x}" cy="-15.6" r="2.6" fill="${c}" stroke="${O}" stroke-width=".8"/>`).join('')+`<path d="M2 -12V-20H6V-12ZM8 -12V-23H12V-12Z" fill="#fff6e8" stroke="${O}" stroke-width=".8"/><path d="M4 -20.5q-.6 -2 .4 -3q1 1 .2 3M10 -23.5q-.6 -2 .4 -3q1 1 .2 3" fill="#ffb84a"/>`;
  s+=`<g transform="translate(22 -14)"><path d="M-4 0V-6Q-4 -10 0 -10Q4 -10 4 -6V0Z" fill="#c8823a" stroke="${O}" stroke-width=".9"/><circle cx="-1.4" cy="-6.4" r=".7" fill="${O}"/><circle cx="1.4" cy="-6.4" r=".7" fill="${O}"/><path d="M-1.4 -4q1.4 1 2.8 0" stroke="#fff" stroke-width=".7" fill="none"/><path d="M-3 -2.4h6" stroke="#fff" stroke-width=".8" stroke-dasharray="1 1"/></g>`;
  for(let i=0;i<8;i++){const x=-38+i*9.5;s+=`<path d="M${f1(x)} -31L${f1(x+3)} -42H${f1(x+12.5)}L${f1(x+9.5)} -31Q${f1(x+4.75)} -27 ${f1(x)} -31Z" fill="${i%2?'#ffffff':'#d8283c'}" stroke="${O}" stroke-width="1"/>`}
  s+=`<path d="M-46 -40L0 -66L46 -40Z" fill="url(#vRoof)" ${OL}/>`+snowCap('M-49 -38L0 -68L49 -38L45 -35L0 -61L-45 -35Z',[[-36,-40,4],[-20,-49,5],[20,-49,4.4],[34,-41,3.6]]);
  s+=lights([[-46,-37],[-23,-50],[0,-62]],2,5)+lights([[0,-62],[23,-50],[46,-37]],2,5,3);
  s+=`<path d="M-11 -55H11V-46H-11Z" fill="#6a3e20" ${OL}/><circle cx="-4.6" cy="-50.4" r="2.6" fill="#d8283c" stroke="${O}" stroke-width=".7"/><circle cx="4.6" cy="-50.4" r="2.6" fill="#ffd45a" stroke="${O}" stroke-width=".7"/><path d="M0 -53l.8 1.8h1.9l-1.5 1.2.6 1.9L0 -49.2l-1.8 1.1.6-1.9-1.5-1.2h1.9z" fill="#ffffff"/>`;
  s+=[-42,42].map(x=>`<path d="M${x} -36V-30" stroke="${O}" stroke-width=".8"/><rect x="${x-2.6}" y="-30" width="5.2" height="6.4" rx="1" fill="#ffd87a" ${OL}/><circle cx="${x}" cy="-26.8" r="6" fill="#ffd87a" opacity=".3"/>`).join('');
  return s}
/* ---------- l'atelier des lutins ---------- */
function workshop(){let s=`<ellipse cx="0" cy="2" rx="50" ry="5" fill="#000" opacity=".22"/>`;
  s+=`<path d="M-42 0V-42H42V0Z" fill="url(#vWood2)" ${OL}/>`+[-34,-26,-18,-10].map(y=>`<path d="M-41 ${y}H41" stroke="#4a2a14" stroke-width="1" opacity=".45"/>`).join('');
  s+=`<rect x="-36" y="-34" width="34" height="24" rx="2" fill="#ffd87a" ${OL}/><rect x="-36" y="-34" width="34" height="24" rx="2" fill="url(#vWin)"/>`;
  s+=`<path d="M-31 -12Q-30 -20 -24 -20Q-22 -26 -18 -22L-16 -24L-17 -19Q-14 -16 -16 -12Z" fill="#a8582a" stroke="${O}" stroke-width=".8"/><path d="M-32 -12Q-24 -9 -15 -12" stroke="#6a3418" stroke-width="1.2" fill="none"/>`;
  s+=`<circle cx="-8.6" cy="-20" r="3.4" fill="#c8823a" stroke="${O}" stroke-width=".8"/><circle cx="-8.6" cy="-14.4" r="4" fill="#c8823a" stroke="${O}" stroke-width=".8"/><circle cx="-11" cy="-22.6" r="1.3" fill="#c8823a" stroke="${O}" stroke-width=".6"/><circle cx="-6.2" cy="-22.6" r="1.3" fill="#c8823a" stroke="${O}" stroke-width=".6"/>`;
  s+=`<path d="M-36 -22H-2M-19 -34V-10" stroke="#6a3e20" stroke-width="1.6"/><rect x="-38" y="-11" width="38" height="3" rx="1" fill="#f4f8ff" ${OL}/>`;
  s+=`<path d="M8 0V-24Q8 -31 17 -31Q26 -31 26 -24V0Z" fill="#1f6a44" ${OL}/><path d="M17 -30V0" stroke="#0f3a24" stroke-width="1"/><circle cx="23" cy="-13" r="1.1" fill="#ffd45a"/>`;
  s+=`<circle cx="17" cy="-22" r="4.4" fill="none" stroke="#1f7a48" stroke-width="2.6"/><circle cx="14.4" cy="-24.4" r=".9" fill="#ff3a4a"/><circle cx="19.8" cy="-20.6" r=".9" fill="#ff3a4a"/><path d="M17 -17.6l-1.6 3M17 -17.6l1.6 3" stroke="#d8283c" stroke-width="1.2"/>`;
  s+=`<circle cx="34" cy="-28" r="5" fill="#ffd87a" ${OL}/><path d="M34 -33V-23M29 -28H39" stroke="#6a3e20" stroke-width="1.2"/>`;
  s+=`<path d="M-31 -52V-74H-22V-58Z" fill="#a8988e" ${OL}/><rect x="-32.5" y="-77" width="12" height="4" rx="1.4" fill="#7a6e72" ${OL}/>`;
  s+=`<g opacity=".7">${[0,1,2].map(i=>`<circle cx="-26.5" cy="-80" r="${3+i}" fill="#e8eef8"><animate attributeName="cy" values="-80;-104" dur="3.6s" begin="${i*1.2}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="3.6s" begin="${i*1.2}s" repeatCount="indefinite"/><animate attributeName="cx" values="-26.5;-32" dur="3.6s" begin="${i*1.2}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;
  s+=`<path d="M-50 -40L0 -70L50 -40Z" fill="url(#vRoof2)" ${OL}/>`+snowCap('M-53 -38L0 -72L53 -38L49 -35L0 -65L-49 -35Z',[[-40,-39,4],[-26,-47,5],[-8,-58,3.6],[30,-49,4.6],[42,-41,3.4]]);
  s+=snowCap('M-33 -76H-20V-79Q-26.5 -83 -33 -79Z');
  s+=lights([[-50,-37],[-25,-52],[0,-66]],2,5,1)+lights([[0,-66],[25,-52],[50,-37]],2,5,4);
  s+=`<path d="M30 -46H42" stroke="#5a3a1a" stroke-width="1.6"/><rect x="28" y="-45" width="12" height="9" rx="1.5" fill="url(#vWood)" ${OL}/><path d="M31 -38.6l4.6 -4.6M34.4 -44.6l3 3" stroke="#d8d8e8" stroke-width="1.6" stroke-linecap="round"/>`;
  return s}
/* ---------- la chapelle de l'Ange ---------- */
function chapel(){let s=`<ellipse cx="0" cy="2" rx="34" ry="4" fill="#000" opacity=".2"/>`;
  s+=`<path d="M-26 0V-36H26V0Z" fill="url(#vStone)" ${OL}/>`+[[-24,-30,10],[-10,-24,8],[6,-32,9],[14,-14,7],[-20,-12,8]].map(([x,y,w])=>`<path d="M${x} ${y}h${w}" stroke="#8a80a0" stroke-width="1" opacity=".6"/>`).join('');
  s+=`<path d="M-32 -34L0 -58L32 -34Z" fill="url(#vSlate)" ${OL}/>`+snowCap('M-35 -32L0 -60L35 -32L31 -29.6L0 -53L-31 -29.6Z',[[-24,-34,3.6],[22,-34,3]]);
  s+=`<path d="M-9 -58V-84H9V-58Z" fill="url(#vStone)" ${OL}/><path d="M-5 -66V-76Q0 -81 5 -76V-66Z" fill="#2a1a3a" ${OL}/><path d="M-2.6 -72Q0 -75 2.6 -72V-67H-2.6Z" fill="#ffd45a"/>`;
  s+=`<path d="M-12 -84L0 -106L12 -84Z" fill="url(#vSlate)" ${OL}/>`+snowCap('M-13.4 -83L0 -107L13.4 -83L10 -81L0 -100L-10 -81Z',[[-7,-87,3]]);
  s+=`<g transform="translate(0 -112)"><circle r="9" fill="url(#vGlow)"><animate attributeName="opacity" values=".6;1;.6" dur="2.2s" repeatCount="indefinite"/></circle><path d="M0 -6L1.6 -1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6 -1.6Z" fill="#fff4c0" stroke="${O}" stroke-width=".8"/></g>`;
  s+=`<circle cx="0" cy="-26" r="13" fill="url(#vGlow)" opacity=".7"/><circle cx="0" cy="-26" r="6.4" fill="#ffd87a" ${OL}/>`+[0,45,90,135].map(a=>`<path d="M0 -32.4V-19.6" transform="rotate(${a} 0 -26)" stroke="#c8901a" stroke-width=".9"/>`).join('')+`<circle cx="0" cy="-26" r="2" fill="#fff6d8"/>`;
  s+=`<path d="M-6 0V-8Q-6 -15 0 -16Q6 -15 6 -8V0Z" fill="#5a3418" ${OL}/><path d="M-4 -26L-40 40H-16Z M4 -26L40 40H16Z" fill="#fff0b0" opacity=".08"/>`;
  return s}
/* ---------- le kiosque à musique ---------- */
function kiosk(){let s=`<ellipse cx="0" cy="2" rx="30" ry="4" fill="#000" opacity=".2"/>`;
  s+=`<path d="M-26 0V-6H26V0Z" fill="#b8b0c8" ${OL}/><path d="M-28 -6V-9H28V-6Z" fill="#f4f8ff" ${OL}/>`;
  s+=[-20,-7,7,20].map(x=>`<rect x="${x-1.6}" y="-34" width="3.2" height="25" fill="#fff8ec" ${OL}/>`).join('');
  s+=`<path d="M-22 -16H22" stroke="#d8c08a" stroke-width="1.4"/><path d="M-22 -14H22" stroke="#d8c08a" stroke-width=".8" stroke-dasharray="1.6 1.6"/>`;
  for(let i=0;i<6;i++){const a=-26+i*52/6,b=a+52/6;s+=`<path d="M${f1(a)} -34Q${f1((a+b)/2)} -38 ${f1(b)} -34L${f1(b*.15)} -54L${f1(a*.15)} -54Z" fill="${i%2?'#ffffff':'#d8283c'}" stroke="${O}" stroke-width=".9"/>`}
  s+=`<path d="M-28 -34Q-24 -30 -20 -34Q-16 -30 -12 -34Q-8 -30 -4 -34Q0 -30 4 -34Q8 -30 12 -34Q16 -30 20 -34Q24 -30 28 -34" fill="none" stroke="${O}" stroke-width="1.2"/>`;
  s+=snowCap('M-12 -50Q0 -60 12 -50L8 -47Q0 -54 -8 -47Z')+`<path d="M0 -56V-62" stroke="${O}" stroke-width="1.2"/><circle cx="0" cy="-63.6" r="2.6" fill="#ffd84a" ${OL}/>`;
  s+=lights([[-28,-33],[0,-31],[28,-33]],1.4,6,2);
  s+=[0,1,2].map(i=>`<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3.4s" begin="${f1(i*1.1)}s" repeatCount="indefinite"/><animateMotion dur="3.4s" begin="${f1(i*1.1)}s" repeatCount="indefinite" path="M${-10+i*10} -40q${i%2?8:-8} -14 ${i%2?2:-2} -30"/><path d="M0 0V-6l4 -1.4V-1" fill="none" stroke="#ffe9a8" stroke-width="1.1"/><ellipse cx="-1" cy="0" rx="1.6" ry="1.2" fill="#ffe9a8"/></g>`).join('');
  return s}
/* ---------- la montagne et l'antre de Krampus ---------- */
function lair(dead){let s=`<path d="M268 176L290 120L306 130L340 50L362 92L376 80L400 116V176Z" fill="url(#vMtnK)" ${OL}/>`;
  s+=`<path d="M340 50L331 74L341 69L347 82L354 72L362 92L356 72L348 60Z" fill="#dfe8ff" opacity=".85"/><path d="M290 120L285 132L293 129L298 135L306 130Z" fill="#dfe8ff" opacity=".7"/><path d="M376 80L372 90L379 88L383 94L388 92Z" fill="#dfe8ff" opacity=".7"/>`;
  s+=`<path d="M324 154Q324 116 352 112Q380 116 380 154Z" fill="#05030c" ${OL}/>`;
  s+=[[331,128,7],[339,119,9],[348,114,8],[357,115,10],[366,120,8],[373,129,6]].map(([x,y,h])=>`<path d="M${x-3} ${y}L${x} ${y+h}L${x+3} ${y}Z" fill="#cfe8ff" stroke="${O}" stroke-width=".7"/>`).join('');
  if(!dead){s+=`<g><animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.45;.5;.55;1" dur="4.6s" repeatCount="indefinite"/><circle cx="344" cy="138" r="8" fill="#ff2a1a" opacity=".32"/><circle cx="360" cy="138" r="8" fill="#ff2a1a" opacity=".32"/><path d="M339 137.6L347.6 135L345.4 140.4Z" fill="#ffd84a"/><path d="M365 137.6L356.4 135L358.6 140.4Z" fill="#ffd84a"/></g>`;
    s+=`<path d="M312 140L318 126M316 143L323 129M386 128L392 141M390 126L397 139" stroke="#ff4a3a" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>`;
    const G=(x,y,w,h,c,r)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="1" fill="${c}" stroke="${O}" stroke-width=".8"/><rect x="${f1(-w*.1)}" y="${-h}" width="${f1(w*.2)}" height="${h}" fill="${r}"/></g>`;
    s+=G(332,156,9,7,'#d8283c','#ffd45a')+G(342,157,7,9,'#1f8a4c','#ff4a5a')+G(352,156,10,6,'#2a5ab8','#ffffff')+G(362,157,7,8,'#e8b83a','#d8283c')+G(371,156,8,6,'#8a2a9a','#ffd45a')+G(347,150,6,5,'#ff8ad8','#ffffff')+G(358,151,6,6,'#d8283c','#ffd45a')}
  else{s+=`<path d="M326 154Q326 118 352 114Q378 118 378 154Z" fill="#bfe6ff" opacity=".72" ${OL}/><path d="M332 150L344 122M362 148L372 128M340 132L350 140" stroke="#ffffff" stroke-width="1.6" opacity=".8"/>`;
    s+=`<path d="M326 120L378 152M378 120L326 152" stroke="#ffd45a" stroke-width="2.8" stroke-dasharray="3.4 1.6"/><circle cx="352" cy="136" r="5.4" fill="#ffd45a" ${OL}/><rect x="349.4" y="135" width="5.2" height="4.4" rx=".8" fill="#8a5a1a"/>`}
  return s}
const VDEFS=`<style>.vb{animation:vb 2.2s ease-in-out infinite}@keyframes vb{0%,100%{opacity:1}50%{opacity:.35}}</style><defs>
 <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a26"/><stop offset=".35" stop-color="#121c52"/><stop offset=".62" stop-color="#2c2c72"/><stop offset=".8" stop-color="#5a4a8e"/></linearGradient>
 <radialGradient id="vGlow"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd87a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd87a" stop-opacity="0"/></radialGradient>
 <linearGradient id="vAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6affc8" stop-opacity="0"/><stop offset=".55" stop-color="#6affc8" stop-opacity=".38"/><stop offset="1" stop-color="#58e4d3" stop-opacity="0"/></linearGradient>
 <linearGradient id="vAur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88aff" stop-opacity="0"/><stop offset=".6" stop-color="#c88aff" stop-opacity=".26"/><stop offset="1" stop-color="#ff8ad8" stop-opacity="0"/></linearGradient>
 <linearGradient id="vTree" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2aa060"/><stop offset=".55" stop-color="#1a7a48"/><stop offset="1" stop-color="#0c4a2c"/></linearGradient>
 <linearGradient id="vWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a48"/><stop offset="1" stop-color="#7a4a26"/></linearGradient>
 <linearGradient id="vWood2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8865a"/><stop offset="1" stop-color="#8a5230"/></linearGradient>
 <linearGradient id="vRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a83a3a"/><stop offset="1" stop-color="#6a1a24"/></linearGradient>
 <linearGradient id="vRoof2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7a5a"/><stop offset="1" stop-color="#14483a"/></linearGradient>
 <linearGradient id="vSlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6aa8"/><stop offset="1" stop-color="#2a3468"/></linearGradient>
 <linearGradient id="vStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4def0"/><stop offset="1" stop-color="#a49ac0"/></linearGradient>
 <linearGradient id="vWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#ffb84a" stop-opacity=".2"/></linearGradient>
 <linearGradient id="vSnS" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#9ab4dc" stop-opacity=".55"/></linearGradient>
 <linearGradient id="vMtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5a92"/><stop offset="1" stop-color="#2a3266"/></linearGradient>
 <linearGradient id="vMtnK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5a"/><stop offset="1" stop-color="#1a1230"/></linearGradient>
 <linearGradient id="vGnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8f6"/><stop offset=".5" stop-color="#cdd8ee"/><stop offset="1" stop-color="#9aa8cc"/></linearGradient>
 <linearGradient id="vHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4d0ea"/><stop offset="1" stop-color="#8e9cc4"/></linearGradient>
 <radialGradient id="vVig" cx=".5" cy=".42" r=".78"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030f" stop-opacity=".5"/></radialGradient></defs>`;
/* ---------- le village complet (400 × 300, comme les autres lieux) ---------- */
function village(dead){const R=rng(1225);let s=VDEFS+`<rect width="400" height="300" fill="url(#vSky)"/>`;
  for(let i=0;i<80;i++){const x=R()*400,y=R()*120,r=.4+R()*1.1;s+=i%9===0?`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+.3)}" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="${(2+R()*3).toFixed(1)}s" repeatCount="indefinite"/></circle>`:`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff" opacity="${(.35+R()*.6).toFixed(2)}"/>`}
  s+=`<circle cx="356" cy="34" r="30" fill="url(#vGlow)" opacity=".35"/><path d="M362 20A14 14 0 1 0 366 46A11 11 0 1 1 362 20Z" fill="#fff6d8"/>`;
  s+=`<g><animateTransform attributeName="transform" type="translate" values="0 0;-14 3;0 0" dur="14s" repeatCount="indefinite"/><path d="M-20 74Q40 30 110 58T240 46T420 40V96Q340 84 250 100T110 104T-20 112Z" fill="url(#vAur)"><animate attributeName="opacity" values=".7;1;.7" dur="6s" repeatCount="indefinite"/></path><path d="M-20 50Q60 20 140 44T300 30T420 22V60Q330 66 240 64T100 76T-20 80Z" fill="url(#vAur2)"><animate attributeName="opacity" values="1;.5;1" dur="8s" repeatCount="indefinite"/></path></g>`;
  s+=`<path d="M0 150L30 112L58 128L92 92L122 120L150 104L184 132L214 108L246 130L272 116L300 150Z" fill="url(#vMtn)" opacity=".85"/><path d="M92 92L84 104L92 101L97 110L103 102L112 110L122 120L110 106L100 100Z M30 112L24 122L32 119L38 124L44 118L58 128Z M214 108L206 118L214 116L220 122L230 118Z" fill="#e4ecff" opacity=".8"/>`;
  s+=lair(dead);
  s+=`<path d="M0 164Q50 146 110 156T230 152T400 162V200H0Z" fill="url(#vHill)"/>`;
  for(let i=0;i<34;i++){const x=R()*400,y=152+R()*14,h=10+R()*12;if(x>318&&x<386)continue;s+=`<path d="M${f1(x-h*.36)} ${f1(y)}L${f1(x)} ${f1(y-h)}L${f1(x+h*.36)} ${f1(y)}Z" fill="#244a56"/><path d="M${f1(x-h*.2)} ${f1(y-h*.45)}L${f1(x)} ${f1(y-h)}L${f1(x+h*.2)} ${f1(y-h*.45)}Q${f1(x)} ${f1(y-h*.55)} ${f1(x-h*.2)} ${f1(y-h*.45)}Z" fill="#eef4ff"/>`}
  s+=`<g transform="translate(72 170) scale(.86)">${chapel()}</g>`;
  s+=`<path d="M0 180Q100 168 200 176T400 174V300H0Z" fill="url(#vGnd)"/><path d="M168 300Q184 256 191 222L209 222Q216 256 238 300Z" fill="#b8c6e2" opacity=".7"/>`;
  for(let i=0;i<9;i++){const y=232+i*7.4,x=200+Math.sin(i*1.3)*3;s+=`<ellipse cx="${f1(x-2.6)}" cy="${f1(y)}" rx="1.3" ry="2" fill="#9aa8c8" opacity=".55"/><ellipse cx="${f1(x+2.6)}" cy="${f1(y+3.4)}" rx="1.3" ry="2" fill="#9aa8c8" opacity=".55"/>`}
  s+=`<g transform="translate(262 188) scale(.82)">${kiosk()}</g>`;
  const lamp=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-1.2 0V-30H1.2V0Z" fill="#2a2440"/><path d="M-4 -30H4L3 -38H-3Z" fill="#ffd87a" ${OL}/><circle cx="0" cy="-34" r="8" fill="url(#vGlow)"/><path d="M-5 -38H5L0 -42Z" fill="#2a2440"/></g>`;
  s+=lights([[144,190],[200,176],[234,188]],8,9,1)+lamp(144,220);
  s+=`<g transform="translate(200 216)">${bigTree()}</g>`;
  /* Grelot à côté du sapin */
  try{s+=`<g transform="translate(240 186) scale(.3)">${window.RDEPETART.PETART.renne(2)}</g>`}catch(e){}
  s+=`<g transform="translate(90 222)">${market()}</g>`;
  s+=`<g transform="translate(342 226)">${workshop()}</g>`;
  const sm=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="9" ry="2.4" fill="#000" opacity=".15"/><circle cx="0" cy="-6.5" r="7" fill="#ffffff" ${OL}/><circle cx="0" cy="-16.5" r="5" fill="#ffffff" ${OL}/><path d="M-5 -21.4h10M-3.4 -21.4v-5h6.8v5" fill="#2a2030" ${OL}/><path d="M0 -16.6l4.6 1.2l-4.6 1.2z" fill="#ff8a1a"/><circle cx="-1.8" cy="-18.4" r=".8" fill="${O}"/><circle cx="1.8" cy="-18.4" r=".8" fill="${O}"/><path d="M-5 -12.4q5 2.4 10 0" stroke="#d8283c" stroke-width="2.2" fill="none"/></g>`;
  s+=sm(22,240,1.1)+sm(380,246,1);
  for(let i=0;i<34;i++){const x=(i*37+11)%400,d=(6+(i%5)).toFixed(1),b=((i*0.7)%6).toFixed(1);s+=`<circle r="${(.8+(i%3)*.5).toFixed(1)}" fill="#fff" opacity=".85"><animateMotion dur="${d}s" begin="-${b}s" repeatCount="indefinite" path="M${x} -10q12 80 -6 160t6 160"/></circle>`}
  s+=`<rect width="400" height="300" fill="url(#vVig)"/>`;
  return`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`}

/* ---------- Krampus (portrait 100 × 100) ---------- */
function krBody(dead){const W=`stroke="${O}" stroke-width="1.5" stroke-linejoin="round"`;
  const fur=dead?'#5a6a8a':'url(#krF)',fur2=dead?'#7a8aa8':'#6a4430',skin=dead?'#8a98b8':'url(#krS)';
  let s=`<defs><linearGradient id="krF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c1c"/><stop offset=".6" stop-color="#2a1610"/><stop offset="1" stop-color="#140a08"/></linearGradient>
 <linearGradient id="krS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8423a"/><stop offset="1" stop-color="#5a1a1a"/></linearGradient>
 <linearGradient id="krH" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8a7456"/><stop offset=".55" stop-color="#d8c8a0"/><stop offset="1" stop-color="#fff4d8"/></linearGradient>
 <radialGradient id="krE"><stop offset="0" stop-color="#ffe14a"/><stop offset=".6" stop-color="#ff8a1a"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></radialGradient>
 <radialGradient id="krA"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".45"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient></defs>`;
  if(!dead)s+=`<circle cx="50" cy="44" r="46" fill="url(#krA)"/>`;
  /* la hotte d'osier pleine de cadeaux volés */
  s+=`<g transform="rotate(14 74 46)"><path d="M58 30H90L86 64H62Z" fill="#a8743a" ${W}/>${[36,43,50,57].map(y=>`<path d="M${f1(59+(y-30)*.12)} ${y}H${f1(89-(y-30)*.12)}" stroke="#6a4420" stroke-width="1.3"/>`).join('')}${[64,70,76,82].map(x=>`<path d="M${x} 31V63" stroke="#6a4420" stroke-width="1" opacity=".7"/>`).join('')}
  <rect x="60" y="18" width="12" height="13" rx="1" fill="#d8283c" ${W}/><rect x="64.8" y="18" width="2.4" height="13" fill="#ffd45a"/><path d="M66 18q-4 -5 -6 -1q2 2 6 1q4 -5 6 -1q-2 2 -6 1" fill="#ffd45a" stroke="${O}" stroke-width=".9"/>
  <rect x="73" y="14" width="10" height="17" rx="1" fill="#1f8a4c" ${W}/><rect x="73" y="20.5" width="10" height="2.2" fill="#ff4a5a"/><rect x="82" y="21" width="9" height="10" rx="1" fill="#2a5ab8" ${W}/><rect x="85.3" y="21" width="2.2" height="10" fill="#ffffff"/></g>`;
  /* les cornes */
  const horn=m=>`<g${m?' transform="translate(100 0) scale(-1 1)"':''}><path d="M41 27C31 22 21 15 16 3C24 9 33 13 39 16C43 18 46 20 48 23Z" fill="url(#krH)" ${W}/><path d="M24 9.5Q26 12 23.6 13.6M30 13.2Q31.6 16 29 17.4M35.6 16.4Q37 19 34.6 20.4" fill="none" stroke="#6a5438" stroke-width="1.2" stroke-linecap="round"/><path d="M19 6Q28 14 40 19" stroke="#fff8e8" stroke-width="1" fill="none" opacity=".7"/></g>`;
  s+=horn(0)+horn(1);
  /* le corps hirsute */
  s+=`<path d="M16 100L14 72Q14 58 26 54L36 50H64L74 54Q86 58 86 72L84 100Z" fill="${fur}" ${W}/>`;
  s+=`<path d="M14 74L10 70L15 68L11 62L17 62L15 56L22 57L22 52M86 74L90 70L85 68L89 62L83 62L85 56L78 57L78 52" fill="${fur}" ${W}/>`;
  s+=`<path d="M38 100Q36 80 50 74Q64 80 62 100Z" fill="${dead?'#8a9ab8':'#4a2e20'}" opacity=".8"/>`;
  s+=`<path d="M30 64q3 6 0 12M70 64q-3 6 0 12M42 82q2 6 -1 12M58 82q-2 6 1 12M50 84q2 5 0 10M24 82q2 5 0 10M76 82q-2 5 0 10" stroke="${fur2}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  /* la chaîne et les grelots */
  for(let i=0;i<9;i++){const t=i/8,x=24+t*52,y=58+t*22+Math.sin(t*Math.PI)*4;s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="3" ry="1.9" transform="rotate(${i%2?28:-30} ${f1(x)} ${f1(y)})" fill="none" stroke="${dead?'#c8d4e8':'#9a9ab0'}" stroke-width="1.6"/>`}
  s+=[[33,66],[50,74],[66,78]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="3.6" fill="${dead?'#dfe8f6':'#ffd45a'}" ${W}/><path d="M-3 .4H3" stroke="${O}" stroke-width="1"/><circle cy="1.6" r=".9" fill="${O}"/><circle cx="-1.2" cy="-1.4" r=".9" fill="#ffffff" opacity=".8"/></g>`).join('');
  /* le bras levé et les verges */
  s+=`<path d="M22 60Q12 54 12 42L20 40Q20 50 28 54Z" fill="${fur}" ${W}/>`;
  s+=`<g transform="rotate(-18 16 40)">${[-3,-1.5,0,1.5,3].map((d,i)=>`<path d="M${f1(16+d*.4)} 44L${f1(15+d*1.6)} ${14+i%2*3}" stroke="${dead?'#9aa8c4':'#7a5434'}" stroke-width="1.3" stroke-linecap="round"/>`).join('')}<path d="M12.6 36H19.6V40H12.6Z" fill="${dead?'#c8d4e8':'#d8283c'}" ${W}/></g>`;
  s+=`<path d="M12 44q-3 0 -2 -3l2 -3l5 -1l3 3q0 3 -3 4z" fill="${skin}" ${W}/><path d="M10.6 41.4l-2 -1M11.4 39l-1.6 -1.6" stroke="${O}" stroke-width="1" stroke-linecap="round"/>`;
  /* la tête */
  s+=`<path d="M31 34L28 46L33 44L32 52L38 48L40 54L44 50L50 56L56 50L60 54L62 48L68 52L67 44L72 46L69 34Z" fill="${fur}" ${W}/>`;
  s+=`<path d="M37 30L22 26L33 38Z" fill="${skin}" ${W}/><path d="M33 31L26 28.6L32 35Z" fill="#e07a7a" opacity=".7"/><path d="M63 30L78 26L67 38Z" fill="${skin}" ${W}/><path d="M67 31L74 28.6L68 35Z" fill="#e07a7a" opacity=".7"/>`;
  s+=`<path d="M38 26Q38 18 50 18Q62 18 62 26L62 38Q62 49 50 50Q38 49 38 38Z" fill="${skin}" ${W}/>`;
  s+=`<path d="M41 22Q50 18.6 59 22" stroke="#ffffff" stroke-width="1" fill="none" opacity=".25"/><path d="M40.4 38.6Q42 42 44 41M59.6 38.6Q58 42 56 41" stroke="${dead?'#6a7898':'#5a1414'}" stroke-width="1" fill="none"/>`;
  s+=dead?`<path d="M41.6 32.6Q44 34.6 47 32.8M58.4 32.6Q56 34.6 53 32.8" stroke="${O}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    :`<circle cx="44" cy="32.5" r="6.4" fill="url(#krE)" opacity=".8"/><circle cx="56" cy="32.5" r="6.4" fill="url(#krE)" opacity=".8"/><path d="M40 32Q44 29.6 47.6 33.2Q44 35.6 40 32Z" fill="#ffe14a" stroke="${O}" stroke-width="1"/><path d="M60 32Q56 29.6 52.4 33.2Q56 35.6 60 32Z" fill="#ffe14a" stroke="${O}" stroke-width="1"/><path d="M44.6 30.6V34.4M55.4 30.6V34.4" stroke="#c81a1a" stroke-width="1.5" stroke-linecap="round"/>`;
  s+=`<path d="M38.6 29L47.4 31.6M61.4 29L52.6 31.6" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/><path d="M47 37.6Q50 36.4 53 37.6L51.6 40H48.4Z" fill="#2a0a0a"/>`;
  s+=`<path d="M41 42Q50 47.6 59 42Q57 48.6 50 49Q43 48.6 41 42Z" fill="#2a0a0a" ${W}/><path d="M43 43.2L44.4 46.2L45.6 43.9ZM54.4 43.9L55.6 46.2L57 43.2Z" fill="#fff6e8"/><path d="M47 45.8L48 44.6L49 45.9M51 45.9L52 44.6L53 45.8" fill="#fff6e8"/>`;
  s+=`<path d="M44 49Q50 58 56 49Q53 53 50 53Q47 53 44 49Z" fill="${fur}" ${W}/>`;
  if(!dead)s+=`<path d="M48 47Q46 56 50 62Q54 66 52.6 71Q57 64 53.6 58Q52 53 52.4 47Z" fill="#e0405a" ${W}/><path d="M50.4 50Q50 56 52 61" stroke="#a01a3a" stroke-width=".9" fill="none"/>`;
  if(dead)s+=`<path d="M8 100L10 44Q14 22 30 16L70 16Q86 22 90 44L92 100Z" fill="#bfe6ff" opacity=".42" ${W}/><path d="M18 40L30 24M74 30L84 46M22 84L34 70" stroke="#ffffff" stroke-width="2" opacity=".8" stroke-linecap="round"/><path d="M8 50L92 86M92 50L8 86" stroke="#ffd45a" stroke-width="2.6" stroke-dasharray="3.4 1.6" opacity=".9"/>`;
  return s}
try{MONS['Krampus']=()=>krBody(false)}catch(e){}
/* l'antre, en grand, en haut de la page du boss : 400 × 210 au centre, la caverne continue sur les côtés (vue large sur ordinateur) */
function krLair(dead){const R=rng(77);let s=`<defs><linearGradient id="klA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dead?'#1a2a5a':'#0c0a22'}"/><stop offset="1" stop-color="${dead?'#3a5a9a':'#2a1438'}"/></linearGradient><radialGradient id="klG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${dead?'#fff2b0':'#ff3a2a'}" stop-opacity="${dead?.4:.38}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="klI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#7ab4e8"/></linearGradient></defs>`;
  s+=`<rect x="-160" width="720" height="210" fill="url(#klA)"/><ellipse cx="265" cy="110" rx="230" ry="150" fill="url(#klG)"/>`;
  /* parois de glace */
  s+=`<path d="M-160 0H40L28 44L44 96L18 152L30 210H-160Z" fill="#1a2a52" opacity=".92"/><path d="M-160 0H-60L-74 60L-50 120L-80 210H-160Z" fill="#141e40"/>`;
  s+=`<path d="M560 0H372L388 52L366 112L392 162L376 210H560Z" fill="#1a2a52" opacity=".92"/><path d="M560 0H470L486 70L462 130L490 210H560Z" fill="#141e40"/>`;
  s+=`<path d="M-160 0H560V18Q500 32 440 14Q380 34 320 16Q260 32 200 14Q140 34 80 16Q20 32 -40 14Q-100 30 -160 16Z" fill="#2a3a6a"/>`;
  for(let i=0;i<38;i++){const x=-154+i*18.8+R()*6,h=8+R()*20;s+=`<path d="M${f1(x-4)} 14L${f1(x)} ${f1(14+h)}L${f1(x+4)} 14Z" fill="url(#klI)" stroke="${O}" stroke-width=".8"/>`}
  for(const [x,y,c] of [[-110,70,'#58e4d3'],[-30,150,'#c88aff'],[430,60,'#58e4d3'],[510,140,'#c88aff']])s+=`<path d="M${x} ${y}l6 -16l6 16l-6 10z" fill="${c}" opacity=".85" stroke="${O}" stroke-width=".8"/><circle cx="${x+6}" cy="${y-2}" r="12" fill="${c}" opacity=".16"/>`;
  if(!dead){const C=[['#d8283c','#ffd45a'],['#1f8a4c','#ff4a5a'],['#2a5ab8','#ffffff'],['#e8b83a','#d8283c'],['#8a2a9a','#ffd45a'],['#ff8ad8','#ffffff']];
    for(let i=0;i<14;i++){const c=C[i%6];s+=GIFT(-130+i*12+R()*6,204-(i%3)*8,12+R()*6,9+R()*6,c[0],c[1])}
    for(let i=0;i<14;i++){const c=C[(i+2)%6];s+=GIFT(386+i*12+R()*6,204-(i%3)*8,12+R()*6,9+R()*6,c[0],c[1])}
    s+=`<path d="M60 40Q70 100 62 170M-40 30Q-30 90 -44 150M440 40Q428 100 436 160M520 30Q508 80 516 140" stroke="#9a9ab0" stroke-width="2.4" fill="none" stroke-dasharray="5 2.6"/>`}
  else s+=`<path d="M-160 210L-100 198L-40 204L40 196L90 204L150 192L220 202L290 194L350 204L420 196L480 204L560 198V210Z" fill="#eaf4ff"/>`+[[-90,110],[20,60],[80,150],[420,90],[500,150],[460,40]].map(([x,y])=>`<g transform="translate(${x} ${y})" opacity=".85"><circle r="10" fill="#fff2b0" opacity=".25"/><path d="M0 -6L1.6 -1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6 -1.6Z" fill="#fff6d8"/></g>`).join('');
  s+=`<g transform="translate(160 2) scale(2.06)">${krBody(dead)}</g>`;
  return`<svg viewBox="-160 0 720 210" preserveAspectRatio="xMidYMid slice" class="xksc" role="img" aria-label="Krampus">${s}</svg>`+FLK(14)}
/* v87 : la neige qui tombe par-dessus les grands dessins est faite de petites particules que la carte graphique déplace
   toute seule (avant, elle était dans le dessin, que le téléphone redessinait en entier à chaque image) */
function FLK(n){let h='';for(let i=0;i<n;i++)h+=`<i style="left:${(i*37+11)%100}%;width:${3+(i%3)}px;height:${3+(i%3)}px;animation-duration:${(5.4+(i%5)*.9).toFixed(1)}s;animation-delay:-${((i*.73)%5.4).toFixed(1)}s"></i>`;return`<div class="xflk" aria-hidden="true">${h}</div>`}
window.RDEflk=FLK;
/* le décor du combat contre Krampus (comme les autres décors : fixe, seules les particules bougent) */
function krBattle(){const R=rng(1712);let s=`<defs><linearGradient id="kbA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a20"/><stop offset=".6" stop-color="#1c1a46"/><stop offset="1" stop-color="#3a2450"/></linearGradient><radialGradient id="kbG" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".3"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient><linearGradient id="kbI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#6aa4e0"/></linearGradient></defs>`;
  s+=`<rect width="600" height="600" fill="url(#kbA)"/><rect width="600" height="600" fill="url(#kbG)"/>`;
  s+=`<path d="M0 0H130L104 120L128 260L90 420L112 600H0Z" fill="#141e40"/><path d="M600 0H470L496 140L468 300L506 460L484 600H600Z" fill="#141e40"/>`;
  s+=`<path d="M0 0H600V40Q520 70 450 34Q380 76 300 38Q220 74 150 34Q80 70 0 40Z" fill="#22305e"/>`;
  for(let i=0;i<26;i++){const x=10+i*23.4+R()*8,h=20+R()*60;s+=`<path d="M${f1(x-7)} 34L${f1(x)} ${f1(34+h)}L${f1(x+7)} 34Z" fill="url(#kbI)" opacity=".9"/>`}
  for(const [x,y] of [[70,130],[540,110],[60,330],[548,360]])s+=`<path d="M${x} ${y}q14 40 -2 90" stroke="#8a8aa8" stroke-width="5" fill="none" stroke-dasharray="10 5" opacity=".7"/>`;
  s+=`<path d="M0 470Q150 440 300 462T600 456V600H0Z" fill="#cfdcf2"/><path d="M0 520Q160 500 320 516T600 510V600H0Z" fill="#a8b8dc"/>`;
  const C=[['#d8283c','#ffd45a'],['#1f8a4c','#ff4a5a'],['#2a5ab8','#ffffff'],['#e8b83a','#d8283c'],['#8a2a9a','#ffd45a']];
  for(let i=0;i<14;i++){const c=C[i%5],x=i<7?20+i*22:420+(i-7)*24,y=478-(i%3)*12;s+=`<g transform="translate(${f1(x+R()*8)} ${y}) scale(1.6)">${GIFT(0,0,12+R()*4,9+R()*5,c[0],c[1])}</g>`}
  return`<svg class="scsvg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`}

/* ---------- Lutine Cannelle, la lutine de l'atelier (portrait 100 × 100) ---------- */
function lutine(m){const W=`stroke="${O}" stroke-width="1.6" stroke-linejoin="round"`;let s='';
  s+=`<defs><linearGradient id="luH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ab86a"/><stop offset="1" stop-color="#16683c"/></linearGradient><linearGradient id="luR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a4a"/><stop offset="1" stop-color="#c8441a"/></linearGradient></defs>`;
  /* tresses */
  s+=`<path d="M28 56Q22 70 26 84Q30 90 34 84Q30 72 36 60Z" fill="url(#luR)" ${W}/><path d="M72 56Q78 70 74 84Q70 90 66 84Q70 72 64 60Z" fill="url(#luR)" ${W}/>`;
  s+=`<path d="M25.6 70l7 -2M25 76l7 -1M70 68l7 2M69 74l7 1" stroke="#a8341a" stroke-width="1.2"/><circle cx="29" cy="86" r="3" fill="#d8283c" ${W}/><circle cx="71" cy="86" r="3" fill="#1f8a4c" ${W}/>`;
  /* col et épaules */
  s+=`<path d="M26 100Q28 80 50 78Q72 80 74 100Z" fill="#d8283c" ${W}/><path d="M34 82Q42 92 50 84Q58 92 66 82Q62 80 50 79Q38 80 34 82Z" fill="#1f8a4c" ${W}/>`;
  s+=[[38,86],[50,88],[62,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#ffd45a" stroke="${O}" stroke-width="1"/>`).join('');
  /* oreilles pointues */
  s+=`<path d="M30 50L12 40L28 60Z" fill="#ffd8bc" ${W}/><path d="M70 50L88 40L72 60Z" fill="#ffd8bc" ${W}/><path d="M27 52L17 44L27 57Z" fill="#ffb0a0"/><path d="M73 52L83 44L73 57Z" fill="#ffb0a0"/>`;
  /* visage */
  s+=`<path d="M30 50Q30 30 50 30Q70 30 70 50Q70 72 50 74Q30 72 30 50Z" fill="#ffe4cc" ${W}/>`;
  s+=`<circle cx="38.6" cy="58.6" r="4" fill="#ff8a9a" opacity=".55"/><circle cx="61.4" cy="58.6" r="4" fill="#ff8a9a" opacity=".55"/>`;
  s+=[[37,55],[40,56.6],[35.6,57.6],[63,55],[60,56.6],[64.4,57.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="#c8743a"/>`).join('');
  const eye=x=>m==='wink'&&x>50?`<path d="M${x-4} 50Q${x} 47 ${x+4} 50" stroke="${O}" stroke-width="2" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="50" rx="3.6" ry="4.4" fill="#2a1a3a"/><circle cx="${f1(x-1.2)}" cy="48.4" r="1.4" fill="#fff"/><circle cx="${f1(x+1.2)}" cy="51.6" r=".6" fill="#fff"/>`;
  s+=eye(41)+eye(59);
  s+=m==='worry'?`<path d="M45 64Q50 61 55 64" stroke="${O}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M36 43l7 1.6M64 43l-7 1.6" stroke="#a8441a" stroke-width="1.6" stroke-linecap="round"/>`
    :`<path d="M44 62Q50 68 56 62Q50 64 44 62Z" fill="#a8203a" stroke="${O}" stroke-width="1.4"/><path d="M37 43.6l7 -1M63 43.6l-7 -1" stroke="#a8441a" stroke-width="1.6" stroke-linecap="round"/>`;
  /* frange */
  s+=`<path d="M30 46Q32 30 50 30Q68 30 70 46Q64 38 58 42Q56 36 50 40Q44 36 42 42Q36 38 30 46Z" fill="url(#luR)" ${W}/>`;
  /* bonnet de lutin */
  s+=`<path d="M28 38Q30 18 52 12Q70 8 88 18Q78 20 72 26Q70 34 72 38Z" fill="url(#luH)" ${W}/><path d="M38 24Q52 14 70 16" stroke="#6ae89a" stroke-width="1.6" fill="none" opacity=".6" stroke-linecap="round"/>`;
  s+=`<path d="M26 40Q50 30 74 40L73 46Q50 37 27 46Z" fill="#d8283c" ${W}/><path d="M32 41.6l3 -2.4M40 38.6l3 -2.2M50 37.4l3 -2M60 38l3 -1.6M68 40l3 -1" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`;
  s+=`<path d="M88 18L94 24" stroke="${O}" stroke-width="1.2"/><circle cx="95" cy="26.6" r="4.2" fill="#ffd45a" ${W}/><path d="M92 27.4H98" stroke="${O}" stroke-width="1"/><circle cx="95" cy="28.6" r=".9" fill="${O}"/>`;
  return`<svg viewBox="0 0 100 100" class="xlut" aria-hidden="true">${s}</svg>`}
/* ---------- la boîte à musique ---------- */
function mbox(on){let s=`<defs><linearGradient id="mbW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8865a"/><stop offset="1" stop-color="#7a4424"/></linearGradient><radialGradient id="mbG"><stop offset="0" stop-color="#fff2b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient></defs>`;
  s+=`<ellipse cx="100" cy="122" rx="74" ry="8" fill="#000" opacity=".3"/>`;
  s+=`<path d="M36 70H164V118H36Z" fill="url(#mbW)" ${OL}/><path d="M36 82H164M36 106H164" stroke="#ffd45a" stroke-width="2"/><path d="M36 94H164" stroke="#5a2e14" stroke-width="1" opacity=".5"/>`;
  s+=`<path d="M40 70L56 26H144L160 70Z" fill="#5a2e14" ${OL}/><path d="M46 66L59 31H141L154 66Z" fill="#2a1430" ${OL}/>`;
  s+=`<circle cx="100" cy="48" r="26" fill="url(#mbG)"/>`;
  /* le petit sapin qui tourne */
  s+=`<g transform="translate(100 64)"><g>${on?'<animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="3s" repeatCount="indefinite"/>':''}<path d="M-12 0L0 -26L12 0Z" fill="#1f8a4c" ${OL}/><path d="M-8 -10L0 -30L8 -10Z" fill="#2aa060" ${OL}/><circle cx="-4" cy="-6" r="1.6" fill="#ff3a4a"/><circle cx="5" cy="-12" r="1.6" fill="#ffd84a"/><circle cx="-2" cy="-18" r="1.4" fill="#58e4d3"/></g><path d="M0 -36L1.4 -32.4L5 -32.4L2.2 -30.2L3.2 -26.6L0 -28.6L-3.2 -26.6L-2.2 -30.2L-5 -32.4L-1.4 -32.4Z" fill="#ffd84a" stroke="${O}" stroke-width=".8"/></g>`;
  s+=`<path d="M164 94H176" stroke="${O}" stroke-width="3"/><g transform="translate(178 94)"><g>${on?'<animateTransform attributeName="transform" type="rotate" values="0;360" dur="2.4s" repeatCount="indefinite"/>':''}<path d="M0 0V-12H8" stroke="#ffd45a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="8" cy="-12" r="3" fill="#d8283c" stroke="${O}" stroke-width="1"/></g></g>`;
  s+=[[60,96],[100,96],[140,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#ffd45a" stroke="${O}" stroke-width="1"/>`).join('');
  if(on)s+=[0,1,2,3].map(i=>`<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${f1(i*.75)}s" repeatCount="indefinite"/><animateMotion dur="3s" begin="${f1(i*.75)}s" repeatCount="indefinite" path="M${70+i*20} 40q${i%2?14:-14} -18 ${i%2?4:-4} -36"/><path d="M0 0V-9l6 -2V-2" fill="none" stroke="#ffe9a8" stroke-width="1.6"/><ellipse cx="-1.4" cy="0" rx="2.4" ry="1.8" fill="#ffe9a8"/><ellipse cx="4.6" cy="-2" rx="2.4" ry="1.8" fill="#ffe9a8"/></g>`).join('');
  return`<svg viewBox="0 0 200 130" class="xmbox" aria-hidden="true">${s}</svg>`}
/* ---------- l'entrée du village dans la Fête foraine ---------- */
function gate(){let s=VDEFS+`<ellipse cx="0" cy="2" rx="46" ry="5" fill="#000" opacity=".22"/>`;
  s+=`<g transform="translate(0 0) scale(.62)">${bigTree()}</g>`;
  s+=`<path d="M-40 0V-58H-32V0ZM32 0V-58H40V0Z" fill="url(#lzWood)" ${OL}/>`;
  s+=`<path d="M-46 -56Q0 -86 46 -56L46 -48Q0 -78 -46 -48Z" fill="#8a5a34" ${OL}/>`+snowCap('M-48 -55Q0 -88 48 -55L44 -52Q0 -80 -44 -52Z',[[-30,-62,3],[0,-72,3.4],[30,-62,3]]);
  s+=lights([[-44,-50],[0,-74],[44,-50]],3,7);
  s+=`<path d="M-36 -10Q-44 -14 -40 -22M36 -10Q44 -14 40 -22" stroke="#1f7a48" stroke-width="3" fill="none"/><circle cx="-40" cy="-30" r="5" fill="none" stroke="#1f7a48" stroke-width="3"/><circle cx="40" cy="-30" r="5" fill="none" stroke="#1f7a48" stroke-width="3"/><circle cx="-40" cy="-25" r="1.6" fill="#d8283c"/><circle cx="40" cy="-25" r="1.6" fill="#d8283c"/>`;
  return s}

/* =====================================================================================
   2. KRAMPUS, LE VOLEUR DE CADEAUX (boss commun à tout le royaume)
   Les PV sont communs à tout l'événement (fixés par la première attaque, partagés en ligne).
   Le royaume (les joueurs simulés) le frappe petit à petit jusqu'au réveillon ; les vrais joueurs vont plus vite.
   Les dégâts d'un seul joueur comptent au plus pour 40 % de la jauge.
   ===================================================================================== */
const KD='xm26',KAT=3,K1=new Date(Y,11,25).getTime(),KNAME='Krampus, le Voleur de Cadeaux';
const KS=()=>{const o=X();o.k=o.k||{};const k=o.k;k.ms=k.ms||{};k.tr=k.tr||{};k.dmg=k.dmg||0;k.n=k.n||0;if(k.ad!==dk()){k.ad=dk();k.at=KAT}if(k.at==null)k.at=KAT;return k};
const KN={docs:[],meta:0,t:0};
function kEst(){let m=0;try{m=teamPower()}catch(e){}const b=Math.max(S.wbBest||0,KS().best||0);return Math.max(3e8,Math.round(Math.max(m*45,b*12)*18/1e7)*1e7)}
function kHp(){const k=KS();return KN.meta||k.hp||kEst()}
function kBotsP(t){t=t==null?NOW():t;if(t>=K1)return 1;const p=Math.max(0,Math.min(1,(t-XS)/(K1-XS)));return .8*Math.pow(p,1.08)}
function kTot(){const hp=kHp(),k=KS(),cap=hp*.4;let real=0;for(const r of KN.docs)real+=Math.min(r.dmg,cap);const mine=Math.min(k.dmg,cap),bots=kBotsP()*hp,tot=bots+real+mine,p=Math.min(1,tot/hp);
  if(p>=1&&!k.deadAt){k.deadAt=Math.min(NOW(),K1)}return{hp,bots,real,mine,tot:Math.min(tot,hp),p,dead:p>=1}}
const kOpen=()=>on()&&NOW()<K1&&!kTot().dead;
const BOTN=['Kiwi','Malo_92','Sushi','Pandaroux','Titou','Krabbe','Valou','Nounours','Drogo92','Mina','Lilou','Zorg','Pipou','Nala','Brioche','Tonton_R','Flocon42','Gaufrette'];
function kBots(){const tot=kBotsP()*kHp();let names=[];try{names=(S.world&&S.world.players||[]).map(x=>x&&x.n).filter(Boolean)}catch(e){}
  const pool=[...new Set(names.concat(BOTN))],R=rng(2612);for(let i=pool.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const out=pool.slice(0,16).map(n=>({n,w:.35+R()*1.65})),sw=out.reduce((a,b)=>a+b.w,0);for(const o of out)o.dmg=Math.round(tot*o.w/sw);return out}
function kRows(){const k=KS(),rows=[...kBots().map(b=>({n:b.n,dmg:b.dmg,bot:1})),...KN.docs.map(r=>({n:r.n,dmg:r.dmg,real:1}))];if(k.dmg)rows.push({n:S.name||T('Toi','You'),dmg:k.dmg,me:1});
  const seen=new Map();for(const r of rows){const key=r.n+(r.me?'#me':'');if(!seen.has(key)||seen.get(key).dmg<r.dmg)seen.set(key,r)}return[...seen.values()].sort((a,b)=>b.dmg-a.dmg)}
/* ---------- en ligne : la même collection que le boss mondial (un document par joueur, « xm26_<id> ») ---------- */
async function kLoad(force){try{if(!NET.on||!NET.db||!on())return;if(!force&&Date.now()-KN.t<60000)return;KN.t=Date.now();
  const s=await NET.db.collection('wboss').where('d','==',KD).get();const docs=s.docs.map(x=>({id:x.id,...x.data()}));
  const meta=docs.find(x=>x.id==='meta_'+KD),k=KS();
  if(meta&&+meta.hp>0)KN.meta=+meta.hp;else if(k.hp&&NET.canWrite){try{await NET.db.doc('wboss/meta_'+KD).set({d:KD,hp:k.hp,meta:1,t:Date.now()});KN.meta=k.hp}catch(e){}}
  KN.docs=docs.filter(x=>x&&!x.meta&&x.pid&&x.pid!==NET.pid&&typeof x.dmg==='number'&&x.dmg>0).map(x=>({n:String(x.n||'Voyageur').slice(0,24),dmg:+x.dmg||0,best:+x.best||0}));
  if(TAB==='event'&&UI.lz&&UI.lz.event==='noel'&&!B&&!document.querySelector('#ovl .modal'))render()}catch(e){}}
async function kPush(){try{if(!NET.on||!NET.canWrite||!NET.pid)return;const k=KS();if(!k.dmg)return;await NET.db.doc('wboss/'+KD+'_'+NET.pid).set({d:KD,pid:NET.pid,n:S.name||'Voyageur',g:S.rgid||S.gid||null,dmg:k.dmg,best:k.best||0,t:Date.now()})}catch(e){}}
setTimeout(()=>kLoad(true),7000);setInterval(()=>{try{if(TAB==='event'&&UI.lz&&UI.lz.event==='noel')kLoad()}catch(e){}},60000);
/* ---------- le combat ---------- */
const KX={go:false,active:false};
{const eb=evBattle;evBattle=function(){if(!KX.go){KX.active=false;return eb.apply(this,arguments)}KX.go=false;const k=KS();
  if(!on()||NOW()>=K1){toast(T('Le combat contre Krampus est terminé.','The fight against Krampus is over.'));return null}
  if(kTot().dead){toast(T('Krampus est déjà vaincu !','Krampus is already defeated!'));return null}
  if(k.at<=0){toast(T("Plus d'attaque contre Krampus aujourd'hui (3 par jour, recharge à minuit).",'No more attacks against Krampus today (3 a day, refills at midnight).'));return null}
  k.at--;KX.active=true;const g=Math.pow(GROW,S.max);
  const f=[foeUnit(0,{name:'Krampus',boss:1,raid:1,max:1e13,atk:Math.round(70*g),def:46,spd:99,port:monArt('Krampus',350,true),sk:{n:'Verges de Krampus',tg:'all',fx:{dmg:110,stun:12}}})];
  return{foes:f,title:KNAME,sub:'Boss de saison · 12 tours',maxR:12,wc:350}}}
{const ef=evFinish;evFinish=function(dmg,rw){if(!KX.active||!B||B.title!==KNAME)return ef.apply(this,arguments);KX.active=false;const k=KS(),was=kTot().dead;
  /* la toute première attaque fixe les PV de Krampus pour tout l'événement (s'ils ne sont pas déjà partagés en ligne) */
  if(!k.hp&&!KN.meta)k.hp=Math.max(3e8,Math.round(Math.max(1,dmg)*216/1e7)*1e7);
  k.dmg+=dmg;k.n++;k.best=Math.max(k.best||0,dmg);try{q('boss')}catch(e){}
  const n=earn(Math.round(15+15*Math.min(1,dmg/Math.max(1,k.best))),false);rw.push(`❄️ +${n} ${FL()}`);
  const g=Math.round(Math.min(dmg/4,16000*(1+(S.max||1)/10))*goldMul());S.gold+=g;rw.push(GOLD+fmt(g)+' '+T('or','gold'));
  const K=kTot();rw.push(T(`👹 Krampus : ${pc(K.p)} vaincu par le royaume`,`👹 Krampus: ${pc(K.p)} defeated by the kingdom`));
  if(!was&&K.dead){k.final=1;rw.push(T('💥 Tu as porté le coup final ! Krampus est vaincu pour de bon.','💥 You struck the final blow! Krampus is defeated for good.'))}
  setTimeout(()=>{kPush();kLoad(true)},400);save();return!was&&K.dead?T('Krampus est vaincu !','Krampus is defeated!'):T('Attaque terminée','Attack over')}}
function kGo(){if(typeof B!=='undefined'&&B)return;KX.go=true;KX.active=false;try{closeModal();startBattle('event')}catch(e){console.warn(e)}finally{KX.go=false}
  if(!B||!KX.active)return;
  try{const sc=document.querySelector('#battle .bscene');if(sc){const t=document.createElement('div');t.innerHTML=`<div class="bscene sc-12 xkrb">${krBattle()}${sceneParts(5,40)}</div>`;sc.replaceWith(t.firstElementChild)}}catch(e){}}
/* ---------- paliers communs et personnels ---------- */
const TTK={k:'xm_krampus',n:'Tombeur de Krampus',nEn:'Krampus Slayer',c:'#ff6a6a',d:'Krampus vaincu par le royaume',dEn:'Krampus defeated by the kingdom'};
try{TITLES.push({k:TTK.k,n:TTK.n,c:TTK.c,d:TTK.d,ok:()=>!!(S.xm26&&S.xm26.k&&S.xm26.k.ms&&S.xm26.k.ms[3])})}catch(e){}
const titleK=()=>{S.titles=S.titles||[];if(!S.titles.includes(TTK.k))S.titles.push(TTK.k);return T(`🏷️ Titre « ${TTK.n} »`,`🏷️ “${TTK.nEn}” title`)};
const skinGive=()=>{try{if(skOwned(SKK))return fl(1000)+T(' (tu avais déjà la tenue)',' (you already had the skin)');skGive(SKK);return T('🪽 Séraphine, Ange de Noël (apparence légendaire)','🪽 Séraphine, Christmas Angel (legendary skin)')}catch(e){return''}};
const KMS=[{p:.25,ic:'💎',rw:()=>[gems(80),fl(50)],n:'80 gemmes et 50 Flocons',en:'80 gems and 50 Snowflakes'},
 {p:.5,ic:'🎟️',rw:()=>[tix(2),fl(80)],n:"2 tickets d'invocation et 80 Flocons",en:'2 summon tickets and 80 Snowflakes'},
 {p:.75,ic:'🥚',rw:()=>[egg(2),shard(1),fl(100)],n:'Un œuf épique, 1 éclat légendaire et 100 Flocons',en:'An epic egg, 1 legendary shard and 100 Snowflakes'},
 {p:1,ic:'👑',big:1,rw:()=>[gems(200),tix(3),shard(2),chest(4),titleK()],n:'200 gemmes, 3 tickets, 2 éclats, un coffre légendaire et le titre « Tombeur de Krampus »',en:'200 gems, 3 tickets, 2 shards, a legendary chest and the “Krampus Slayer” title'}];
const KTR=[{n:3,ic:'❄️',rw:()=>[fl(40)],d:'40 Flocons',en:'40 Snowflakes'},
 {n:8,ic:'🎟️',rw:()=>[tix(1),ber(30)],d:"1 ticket d'invocation et 30 baies",en:'1 summon ticket and 30 berries'},
 {n:14,ic:'💎',rw:()=>[gems(120)],d:'120 gemmes',en:'120 gems'},
 {n:20,ic:'🪽',big:1,rw:()=>[skinGive()],d:'Séraphine, Ange de Noël (apparence légendaire)',en:'Séraphine, Christmas Angel (legendary skin)'},
 {n:30,ic:'💠',rw:()=>[shard(2),gems(200)],d:'2 éclats légendaires et 200 gemmes',en:'2 legendary shards and 200 gems'}];
const msOk=i=>{const k=KS();return k.n>0&&!k.ms[i]&&kTot().p>=KMS[i].p};
const trOk=i=>{const k=KS();return!k.tr[i]&&k.n>=KTR[i].n};
const kBadge=()=>{if(!on())return 0;let b=0;const k=KS();if(kOpen())b+=k.at;KMS.forEach((m,i)=>{if(msOk(i))b++});KTR.forEach((t,i)=>{if(trOk(i))b++});return b};
function claimModal(ic,title,lines){snd('big');modal(`<button class="x" data-a="close" aria-label="${T('Fermer','Close')}">×</button><div class="xmrev"><div class="xmrv">${ic}</div><div class="h">${esc(title)}</div><p>${lines.filter(Boolean).join('<br>')}</p><button class="btn p" data-a="close" style="width:100%">${T('Super !','Great!')}</button></div>`)}

/* =====================================================================================
   3. L'ATELIER DES LUTINS : 3 quêtes de Noël par jour (+ un cadeau quand les trois sont faites)
   ===================================================================================== */
const QP={win:{ic:'⚔️',n:"Gagner 5 combats d'aventure",en:'Win 5 adventure battles',g:5,rw:30},
 pull:{ic:'✨',n:'Faire 3 invocations',en:'Do 3 summons',g:3,rw:25},
 ar:{ic:'🏟️',n:"Combattre 2 fois dans l'arène",en:'Fight 2 arena battles',g:2,rw:25},
 boss:{ic:'🐉',n:'Attaquer 2 boss (raid, guilde, mondial ou Krampus)',en:'Attack 2 bosses (raid, guild, world or Krampus)',g:2,rw:30},
 up:{ic:'🔨',n:"Améliorer 3 fois de l'équipement",en:'Upgrade equipment 3 times',g:3,rw:20},
 lvl:{ic:'⬆️',n:'Faire monter un héros de niveau',en:'Level up a hero',g:1,rw:20},
 dg:{ic:'🕯️',n:'Finir une expédition au Donjon des Échos',en:'Finish an Echo Dungeon run',g:1,rw:30},
 kr:{ic:'👹',n:'Attaquer Krampus',en:'Attack Krampus',g:1,rw:25},
 door:{ic:'📅',n:"Ouvrir la case du jour du calendrier",en:"Open today's calendar door",g:1,rw:15}};
const QS=()=>{const o=X();if(!o.q||o.q.d!==dk())o.q={d:dk(),p:{},c:{},b:0};return o.q};
function qToday(){const Q=QS();if(Q.l)return Q.l;const d=dk();let h=7;for(const c of d)h=(h*31+c.charCodeAt(0))%99991;
  const A=['win','up','lvl','pull','ar'],Bq=['boss','dg','ar','pull'];const a=A[h%A.length];let b=Bq[(h>>2)%Bq.length];if(b===a)b=Bq[((h>>2)+1)%Bq.length];
  const c=kOpen()?'kr':advDay()>=1&&advDay()<=24?'door':(a==='win'||b==='win'?'boss':'win');Q.l=[a,b,c===a||c===b?'lvl':c];return Q.l}
function qProg(k){const Q=QS();if(k==='kr')return kTot().dead?1:KAT-KS().at;if(k==='door')return X().d[advDay()]?1:0;return Q.p[k]|0}
const qDone=k=>qProg(k)>=QP[k].g;
const qBadge=()=>{if(!on())return 0;const Q=QS();let b=0;for(const k of qToday())if(qDone(k)&&!Q.c[k])b++;if(!Q.b&&qToday().every(k=>Q.c[k]))b++;return b};
{const q0=q;q=function(k,n=1){const r=q0.apply(this,arguments);try{if(on()&&QP[k]&&k!=='kr'&&k!=='door'){const Q=QS();Q.p[k]=(Q.p[k]||0)+(+n||1)}}catch(e){}return r}}
if(typeof dgEnd==='function'){const de=dgEnd;dgEnd=function(){let had=false;try{had=!!DG().run}catch(e){}const out=de.apply(this,arguments);try{if(on()&&had){const Q=QS();Q.p.dg=(Q.p.dg||0)+1}}catch(e){}return out}}
const LGIFT=[()=>tix(1),()=>gems(50),()=>ber(30),()=>fl(40),()=>goldG(1)];
/* ---------- ce que dit Lutine Cannelle ---------- */
function lutSay(){const o=X(),ad=advDay(),K=kTot(),k=KS(),Q=QS(),h=new Date(NOW()).getHours();
  const hi=h<6?T('Tu ne dors pas ? Moi non plus, il y a trop de jouets à finir !',"Can't sleep? Me neither, too many toys to finish!"):h<12?T('Bonjour ! Le chocolat chaud est prêt ☕','Good morning! The hot chocolate is ready ☕'):h<18?T("Bon après-midi ! L'atelier tourne à plein régime 🔨",'Good afternoon! The workshop is in full swing 🔨'):T('Bonsoir ! Regarde, les guirlandes sont allumées ✨','Good evening! Look, the lights are on ✨');
  if(!on())return[hi,'happy'];
  if(ad>=1&&ad<=24&&!o.d[ad])return[T("Tu n'as pas encore ouvert la case du jour ! Elle t'attend au pied du Grand Sapin 🎄","You haven't opened today's door yet! It's waiting at the foot of the Great Tree 🎄"),'happy','sapin'];
  if(ad>=25&&nOpen()>=24&&!o.gift)return[T("Joyeux Noël ! Grelot t'attend sous le Grand Sapin avec ton grand cadeau 🦌","Merry Christmas! Jingle is waiting under the Great Tree with your big gift 🦌"),'happy','sapin'];
  if(qBadge())return[T('Des quêtes sont terminées ! Viens chercher tes Flocons à l\'atelier ❄️','Some quests are done! Come get your Snowflakes at the workshop ❄️'),'wink','atelier'];
  if(!K.dead&&kOpen()&&k.at>0)return[T(`Krampus a volé la hotte du royaume ! Il reste ${k.at} attaque${k.at>1?'s':''} aujourd'hui, on compte sur toi 👹`,`Krampus stole the kingdom's sack! You have ${k.at} attack${k.at>1?'s':''} left today, we're counting on you 👹`),'worry','antre'];
  if(K.dead)return[T('Krampus est enchaîné dans la glace pour toujours. Tous les cadeaux sont rentrés à la maison. Merci, héros !','Krampus is chained in eternal ice. All the gifts are back home. Thank you, hero!'),'happy'];
  const L=[T("Tu savais que Grelot a le nez marron ? Il dit que ça porte bonheur 🦌","Did you know Jingle has a brown nose? He says it brings luck 🦌"),T("Séraphine passe à la chapelle chaque soir. Elle dit que la neige chante 🪽","Séraphine visits the chapel every evening. She says the snow sings 🪽"),
    T('Mets une pièce dans la boîte à musique du kiosque, elle connaît deux airs 🎶','Try the music box at the bandstand, it knows two tunes 🎶'),T("J'ai fabriqué 312 jouets aujourd'hui. Enfin, 311. Le 312e a explosé 😅",'I made 312 toys today. Well, 311. The 312th exploded 😅'),hi];
  return[L[Math.floor(NOW()/90000)%L.length],'happy']}

/* =====================================================================================
   4. LA MUSIQUE : grelots, « Vive le vent » et « Douce nuit » en boîte à musique, le thème de Krampus
   Mélodies traditionnelles du domaine public : Jingle Bells (James Lord Pierpont, 1857) et Stille Nacht (Franz Xaver Gruber, 1818).
   Le thème de Krampus est une composition originale.
   ===================================================================================== */
try{INS.sleigh=function(o,t,m,d,v){try{nT(o,{t,fl:'bandpass',f:8200,q:2.4,d:.11,v:v*.32,a:.002});fmT(o,{t,f:5400,r:1.41,i:.7,d:.14,v:v*.028});fmT(o,{t:t+.022,f:6300,r:1.37,i:.6,d:.12,v:v*.022})}catch(e){}};
  const N=null;
  SONGS.xmjingle={g:.92,bpm:116,spb:4,bar:16,bars:16,prog:'G G G G C G A7 D7 G G G G C G D7 G',parts:[
   {i:'pad',f:'chord',lo:55,v:.42},
   {i:'sbass',f:'bass',lo:38,v:.32,pat:[[0,4,0],[8,4,7]]},
   {i:'harp',f:'arp',lo:60,v:.3,pat:[0,N,1,N,2,N,1,N,0,N,1,N,2,N,3,N]},
   {i:'cel',f:'mel',v:.92,mel:'B5:4 B5:4 B5:8|B5:4 B5:4 B5:8|B5:4 D6:4 G5:6 A5:2|B5:16|C6:4 C6:4 C6:6 C6:2|C6:4 B5:4 B5:4 B5:2 B5:2|B5:4 A5:4 A5:4 B5:4|A5:8 D6:8|B5:4 B5:4 B5:8|B5:4 B5:4 B5:8|B5:4 D6:4 G5:6 A5:2|B5:16|C6:4 C6:4 C6:6 C6:2|C6:4 B5:4 B5:4 B5:2 B5:2|D6:4 D6:4 C6:4 A5:4|G5:16'},
   {i:'bell',f:'mel',v:.2,mel:'G6:16|r:16|r:16|r:16|E6:16|r:16|r:16|r:16|G6:16|r:16|r:16|r:16|E6:16|r:16|r:16|r:16'},
   {i:'sleigh',f:'drum',v:.85,pat:'x.x.x.x.x.x.x.x.'},
   {i:'kick',f:'drum',v:.18,pat:'x.......x.......'}]};
  SONGS.xmnuit={g:.9,bpm:150,spb:2,bar:6,bars:24,prog:'C C C C G G C C F F C C F F C C G G C C C G7 C C',parts:[
   {i:'pad',f:'chord',lo:52,v:.5},
   {i:'sbass',f:'bass',lo:36,v:.3,pat:[[0,6,0]]},
   {i:'harp',f:'arp',lo:55,v:.26,pat:[0,N,1,N,2,N]},
   {i:'cel',f:'mel',v:.95,mel:'G5:3 A5:1 G5:2|E5:6|G5:3 A5:1 G5:2|E5:6|D6:4 D6:2|B5:6|C6:4 C6:2|G5:6|A5:4 A5:2|C6:3 B5:1 A5:2|G5:3 A5:1 G5:2|E5:6|A5:4 A5:2|C6:3 B5:1 A5:2|G5:3 A5:1 G5:2|E5:6|D6:4 D6:2|F6:3 D6:1 B5:2|C6:6|E6:6|C6:3 G5:1 E5:2|G5:3 F5:1 D5:2|C5:6|r:6'},
   {i:'bell',f:'mel',v:.16,mel:'C6:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|r:6|C6:6|r:6'}]};
  SONGS.krampus={g:1.12,bpm:132,spb:4,bar:16,bars:8,prog:'Em C Am B Em C D B',parts:[
   {i:'abass',f:'bass',lo:40,v:.72,pat:[[0,2,0],[2,2,0],[4,2,12],[6,2,0],[8,2,7],[10,2,0],[12,2,12],[14,2,7]]},
   {i:'choir',f:'chord',lo:52,v:.5},
   {i:'brass',f:'mel',v:1,mel:'E5:4 G5:4 F#5:4 E5:4|C5:6 D5:2 E5:8|A4:4 C5:4 B4:4 A4:4|B4:12 r:4|E5:4 G5:4 B5:4 A5:4|G5:6 F#5:2 E5:8|F#5:4 E5:4 D#5:4 F#5:4|E5:12 r:4'},
   {i:'sleigh',f:'drum',v:.7,pat:'x.x.x.x.x.x.x.x.'},
   {i:'kick',f:'drum',v:.6,pat:'x.....x...x.....'},
   {i:'snare',f:'drum',v:.7,pat:'....x.......x...',alt:{4:'....x.......xxxx',8:'....x...x.x.xxxx'}},
   {i:'timp',f:'bass',lo:40,v:.42,pat:[[0,4,0],[8,4,7]]},
   {i:'bell',f:'mel',v:.28,mel:'E6:16|r:16|r:16|D#6:16|E6:16|r:16|r:16|B5:16'}]};
  for(const k of['xmjingle','xmnuit','krampus'])delete SONGC[k]}catch(e){console.warn('xm music',e)}
const MUSK={auto:{ic:'🔄',n:'Automatique',en:'Automatic',d:'« Vive le vent » le jour, « Douce nuit » le soir',dEn:'“Jingle Bells” by day, “Silent Night” in the evening'},
  jingle:{ic:'🔔',n:'Vive le vent',en:'Jingle Bells',d:'James Lord Pierpont, 1857 (traditionnel)',dEn:'James Lord Pierpont, 1857 (traditional)'},
  nuit:{ic:'🌙',n:'Douce nuit',en:'Silent Night',d:'Franz Xaver Gruber, 1818 (traditionnel)',dEn:'Franz Xaver Gruber, 1818 (traditional)'}};
const musK=()=>{const m=(S.xm26&&S.xm26.mus)||'auto';return MUSK[m]?m:'auto'};
const vSong=()=>{const m=musK();if(m==='jingle')return'xmjingle';if(m==='nuit')return'xmnuit';let ph='jour';try{ph=dayPhase()}catch(e){}return ph==='nuit'||ph==='crépuscule'?'xmnuit':'xmjingle'};
{const pt=pageTheme;pageTheme=function(){const t=pt.apply(this,arguments);try{if(typeof B!=='undefined'&&B)return t;if(BOOT.done&&TAB==='event'&&UI.lz&&UI.lz.event==='noel'&&on()){if(UI.lz.noel==='antre'&&!kTot().dead)return'krampus';return vSong()}}catch(e){}return t}}
{const bt=battleTheme;battleTheme=function(){try{if(B&&B.mode==='event'&&B.title===KNAME&&!B.done)return'krampus'}catch(e){}return bt.apply(this,arguments)}}

/* =====================================================================================
   5. SÉRAPHINE, ANGE DE NOËL : ses animations de combat (règle du jeu : chaque skin légendaire a les siennes)
   Ultime : la nuit tombe, il neige ; l'étoile de Noël descend du ciel au-dessus de l'équipe, un rayon d'or touche
   chaque allié et un cadeau s'ouvre au-dessus de lui. En ultra : les cloches sonnent et des étoiles filantes traversent le ciel.
   Attaque : un flocon-étoile qui éclate en neige et en paillettes d'or (un petit cadeau explose sur un coup critique).
   ===================================================================================== */
try{if(window.SKANIM&&typeof SHAPES!=='undefined'){
  SHAPES.gift=(c,s,f)=>{c.fillStyle=f;c.fillRect(-s,-s*.8,s*2,s*1.6);c.fillStyle='#ffe9a8';c.fillRect(-s*.22,-s*.8,s*.44,s*1.6);c.fillRect(-s,-s*.16,s*2,s*.32)};
  const ok=()=>typeof B!=='undefined'&&B&&!B.skip&&FXS.ctx;
  const later=(ms,fn)=>setTimeout(()=>{if(!ok())return;try{fn()}catch(e){}},ms/(S.speed||1));
  const sd=(n,k)=>{try{if(!AU||!AU.ctx||!cSnd.ok())return;SND[n](AU.F.v,AU.ctx.currentTime+.012,k||1)}catch(e){}};
  function layer(X,draw){const it={t0:performance.now(),dur:60000,draw:null};it.draw=c=>{const now=performance.now(),sp=S.speed||1;let al=Math.min(1,(now-it.t0)/(200/sp));if(it.e)al*=Math.max(0,1-(now-it.e)/(340/sp));if(al<=0)return;draw(c,al,(now-it.t0)/1000*sp)};FXS.items.push(it);fxRun();(X.L=X.L||[]).push(it);return it}
  function endL(X){const now=performance.now(),sp=S.speed||1;for(const it of X.L||[])if(!it.e){it.e=now;it.dur=now-it.t0+360/sp}for(const v of X.V||[])try{v.end()}catch(e){}X.V=[]}
  function veil(X,col,max){try{const v=window.RDEveil&&RDEveil(col,max);if(v){(X.V=X.V||[]).push(v);return}}catch(e){}layer(X,(c,al)=>{c.globalAlpha=al*max;c.fillStyle=col;c.fillRect(0,0,FXS.w,FXS.h)})}
  /* l'étoile de Noël : quatre longues branches (celle du bas plus longue), quatre petites, un cœur blanc */
  function starAt(c,x,y,R,rot,al){c.save();c.translate(x,y);c.rotate(rot);c.globalCompositeOperation='lighter';c.globalAlpha=al*.85;c.drawImage(spr('#ffd87a'),-R*2.6,-R*2.6,R*5.2,R*5.2);
    const ray=(dx,dy,L,w,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(-dy*w,dx*w);c.lineTo(dx*L,dy*L);c.lineTo(dy*w,-dx*w);c.closePath();c.fill()};
    c.globalAlpha=al;for(const [dx,dy,k] of [[0,-1,1.6],[1,0,1.6],[0,1,2.8],[-1,0,1.6]])ray(dx,dy,R*k,R*.2,'#fff4c8');
    for(const [dx,dy] of [[.7,.7],[.7,-.7],[-.7,.7],[-.7,-.7]])ray(dx,dy,R*.95,R*.13,'#ffd87a');
    c.fillStyle='#ffffff';c.beginPath();c.arc(0,0,R*.32,0,7);c.fill();c.restore()}
  function skyStar(X,cx,y0,y1,R,st){return layer(X,(c,al,t)=>{const p=Math.min(1,t/.85),y=lerp(y0,y1,ease(p)),pul=1+.08*Math.sin(t*7);
      if(p<1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=al*.5*(1-p);c.strokeStyle='#fff4c8';c.lineWidth=R*.3;c.beginPath();c.moveTo(cx,y-R*4);c.lineTo(cx,y);c.stroke();c.restore()}
      starAt(c,cx,y,R*pul*(st.big?1.25:1),Math.sin(t*1.3)*.08,al);
      if(st.ring!=null&&t>st.ring&&t<st.ring+.6){const f=(t-st.ring)/.6;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=al*(1-f);c.strokeStyle='#ffe9a8';c.lineWidth=3;c.beginPath();c.arc(cx,y,R*(1.4+f*4),0,7);c.stroke();c.restore()}})}
  /* le rayon d'or vers un allié */
  function beam(x0,y0,x1,y1,w,dur){fxItem(dur,(c,p)=>{const al=Math.sin(Math.min(1,p)*Math.PI);c.globalCompositeOperation='lighter';const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(255,244,200,.85)');g.addColorStop(1,'rgba(255,216,122,.12)');
    c.globalAlpha=al*.8;c.fillStyle=g;c.beginPath();c.moveTo(x0-w*.12,y0);c.lineTo(x1-w,y1);c.lineTo(x1+w,y1);c.lineTo(x0+w*.12,y0);c.closePath();c.fill()})}
  /* un cadeau qui apparaît au-dessus d'un allié et s'ouvre */
  const GC=[['#d8283c','#ffd45a'],['#1f8a4c','#ff4a5a'],['#2a5ab8','#ffffff'],['#e8b83a','#d8283c'],['#8a2a9a','#ffd45a']];
  function giftPop(b,i,dur){const C=GC[i%GC.length],s=b.s*.16;fxItem(dur,(c,p)=>{const up=ease(Math.min(1,p*2.4)),y=b.y-b.s*.55-up*b.s*.12,op=p<.55?0:ease(Math.min(1,(p-.55)/.3)),al=p>.85?(1-p)/.15:1;
      c.translate(b.x,y);c.globalAlpha=al;c.scale(.5+up*.5,.5+up*.5);c.fillStyle=C[0];c.fillRect(-s,-s,s*2,s*1.8);c.fillStyle=C[1];c.fillRect(-s*.2,-s,s*.4,s*1.8);
      c.save();c.translate(0,-s-op*s*1.4);c.rotate(-op*.6);c.fillStyle=C[0];c.fillRect(-s*1.15,-s*.42,s*2.3,s*.5);c.fillStyle=C[1];c.fillRect(-s*.2,-s*.42,s*.4,s*.5);c.beginPath();c.arc(-s*.3,-s*.6,s*.32,0,7);c.arc(s*.3,-s*.6,s*.32,0,7);c.fill();c.restore();
      if(op>0){c.globalCompositeOperation='lighter';c.globalAlpha=al*op;c.drawImage(spr('#ffe9a8'),-s*2.6,-s*3.4,s*5.2,s*5.2)}});
    later(dur*.6,()=>{shapes(b.x,b.y-b.s*.7,'star',['#ffe9a8','#ffffff','#ff8a9a'],7,2,3.6,46,.03,{add:1});sparks(b.x,b.y-b.s*.6,'#ffd87a',8,4)})}
  function snowfall(n,dur){for(let k=0;k<n;k++)later(k*dur/n,()=>emit(1,()=>({k:'shape',sh:'snow',x:rnd(0,FXS.w),y:-10,vx:rnd(-.6,.2),vy:rnd(1.3,2.4),life:120,max:120,s:rnd(2.5,5),c:'#ffffff',rot:rnd(0,6),vr:rnd(-.05,.05),wob:rnd(0,6),fade:1.3,add:1})))}
  function shooting(dur){const W=FXS.w,H=FXS.h,y=rnd(H*.05,H*.3),d=Math.random()<.5?1:-1;fxItem(dur,(c,p)=>{const x=d>0?lerp(-W*.1,W*1.1,p):lerp(W*1.1,-W*.1,p),yy=y+p*H*.12,L=W*.16;
    c.globalCompositeOperation='lighter';const g=c.createLinearGradient(x,yy,x-d*L,yy-L*.25);g.addColorStop(0,'rgba(255,244,200,.95)');g.addColorStop(1,'rgba(255,244,200,0)');c.strokeStyle=g;c.lineWidth=2.4;c.beginPath();c.moveTo(x,yy);c.lineTo(x-d*L,yy-L*.25);c.stroke();c.drawImage(spr('#fff4c8'),x-8,yy-8,16,16)})}
  function flakeShot(a,b,dur,k){return new Promise(res=>{fxItem(dur,(c,p)=>{const q=p*p*(3-2*p),x=lerp(a.x,b.x,q),y=lerp(a.y,b.y,q)-Math.sin(q*Math.PI)*a.s*.25;c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(p*9);c.drawImage(spr('#ffe9a8'),-14*k,-14*k,28*k,28*k);
      c.strokeStyle='#ffffff';c.lineWidth=1.6*k;c.lineCap='round';for(let i=0;i<3;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(-6*k,0);c.lineTo(6*k,0);c.stroke()}});setTimeout(res,dur/(S.speed||1))})}
  SKANIM.reg(SKK,{th:['#ffd87a','#ff4a5a'],el:'holy',cut:['#b8162e','#ffe9a8'],fin:'NUIT DE NOËL',
    aura(a){shapes(a.x,a.y,'star',['#ffe9a8','#ffffff'],7,2.2,3.8,50,-.02,{add:1});shapes(a.x,a.y,'snow',['#ffffff','#dff2ff'],6,2.4,4.4,50,-.02,{add:1,wob:1})},
    async ult(X){const {u,ux}=X,a=uc(u),W=FXS.w,H=FXS.h,m=rowMid(u.side),R=Math.min(W,H)*.06,cx=W/2,cy=Math.max(R*3,m.y-m.s*1.05),st={},ct=it=>(performance.now()-it.t0)/1000*(S.speed||1);
      const allies=B.units.filter(x=>x.side===u.side&&x.hp>0);
      veil(X,'#060e2c',.6);snowfall(24+ux*6,1900);glowPulse(a.x,a.y,'#ffe9a8',700,a.s*.5);try{FXD.sigil(a.x,a.y+a.s*.5,a.s*1.05,'#ffd87a',1500,.38,8)}catch(e){}
      const SKY=skyStar(X,cx,-R*4,cy,R,st);sd('chime');
      await fxWait(900);if(!ok())return;
      st.ring=ct(SKY);flash('#fff6dc',200,.32);ringFx(cx,cy,'#ffe9a8',R*3,650,4,.8);sd('chime',1.2);
      allies.forEach((t,i)=>later(i*120,()=>{const b=uc(t);beam(cx,cy,b.x,b.y-b.s*.1,b.s*.42,760);later(220,()=>{giftPop(b,i,900);glowPulse(b.x,b.y,'#ffe9a8',420,b.s*.4);shapes(b.x,b.y,'snow',['#ffffff','#dff2ff'],5,2,4,44,.02,{add:1})})}));
      await fxWait(380+allies.length*120+560);if(!ok())return;
      if(ux>0){st.big=1;for(let r=0;r<ux;r++){if(!ok())return;st.ring=ct(SKY);sd('chime',1.4+r*.2);ringFx(cx,cy,'#ffd87a',R*4,560,5,.9);shooting(700);later(220,()=>shooting(650));
          allies.forEach((t,i)=>later(i*70,()=>{const b=uc(t);ringFx(b.x,b.y+b.s*.35,'#ffd87a',b.s*.5,520,3,.5);sparks(b.x,b.y,'#fff4c8',8,5);cardFlash(t,r===ux-1)}));
          await fxWait(520);if(!ok())return}
        const t=String(X.A.fin);textPop(W/2,m.y-m.s*.95,t,'#ffe9a8',Math.max(16,Math.min(28,W*.9/(t.length*.68))),1100);await fxWait(480);if(!ok())return}
      flash('#fff4c8',220,.4);await fxWait(200);endL(X)},
    basic(s,t,crit,ux){const a=uc(s),b=uc(t),k=(crit?1.3:1)*(1+ux*.12);try{cardMove(s,(b.x-a.x)*.08,(b.y-a.y)*.08,200)}catch(e){}
      flakeShot({x:a.x,y:a.y-a.s*.15,s:a.s},b,260,k).then(()=>{if(!ok())return;shapes(b.x,b.y,'snow',['#ffffff','#dff2ff'],6+ux,2.4,4.4,46,.03,{add:1});sparks(b.x,b.y,'#ffd87a',9,5,1.6,18);ringFx(b.x,b.y+b.s*.3,'#ff4a5a',b.s*.34*k,300,3,.45);glowPulse(b.x,b.y,'#ffe9a8',260,b.s*.32);
        if(ux)shapes(b.x,b.y,'star',['#ffe9a8','#ff8a9a'],2+ux,2.5,3.5,44,.02,{add:1});
        if(crit){camPunch(b,1.04,220);shapes(b.x,b.y,'gift',['#d8283c','#1f8a4c','#2a5ab8'],4,3,4.4,48,.06,{});glowPulse(b.x,b.y,'#ffd87a',300,b.s*.42)}})}});
}}catch(e){console.warn('se_noel anim',e)}

/* =====================================================================================
   6. LES PAGES
   ===================================================================================== */
const SOCK=XM.SOCK||25;
/* ---------- l'antre de Krampus ---------- */
function kPage(){const k=KS(),K=kTot(),rows=kRows(),me=rows.findIndex(r=>r.me),open=kOpen(),hp=K.hp,dd=k.deadAt?fdate(k.deadAt):'';
  const head=`<div class="card xkhero">${krLair(K.dead)}<div class="xktt"><span class="xmtag" style="background:${K.dead?'#2a7ad8':'#b8162e'}">${K.dead?T('VAINCU POUR DE BON','DEFEATED FOR GOOD'):T('BOSS DE NOËL · TOUT LE ROYAUME','CHRISTMAS BOSS · WHOLE KINGDOM')}</span><div class="h">Krampus</div><p>${T('le Voleur de Cadeaux','the Gift Thief')}</p></div></div>`;
  const story=K.dead?T(`Le ${dd}, le royaume a vaincu Krampus. Enchaîné dans la glace éternelle au fond de sa caverne, il ne volera plus jamais un seul cadeau. La hotte a été rendue : tous les cadeaux ont retrouvé leur place sous les sapins.`,`On ${dd}, the kingdom defeated Krampus. Chained in eternal ice at the bottom of his cave, he will never steal a single gift again. The sack was returned: every gift is back under the trees.`)
    :T("Le soir du 1er décembre, Krampus est descendu de la montagne avec sa hotte d'osier et ses grelots. Il a volé les cadeaux de tout le royaume et s'est enfermé dans sa caverne de glace. Tout le royaume doit le vaincre avant le réveillon !","On the evening of December 1, Krampus came down the mountain with his wicker sack and his bells. He stole the gifts of the whole kingdom and locked himself in his ice cave. The whole kingdom must defeat him before Christmas Eve!");
  const gauge=`<div class="card"><p style="margin:0 0 10px;font-size:13px">${story}</p><div class="bar xkbar"><i style="width:${(100-K.p*100).toFixed(2)}%"></i>${[25,50,75].map(v=>`<em style="left:${100-v}%"></em>`).join('')}</div>
    <div class="row" style="justify-content:space-between;font-size:12px;margin-top:4px"><span class="muted">${K.dead?T('Plus aucun PV','No HP left'):`${fmt(Math.max(0,hp-K.tot))} ${T('PV restants','HP left')}`}</span><b>${pc(K.p)} ${T('vaincu','defeated')}</b></div>
    ${K.dead?'':`<div class="row" style="margin-top:10px;gap:8px;align-items:center;flex-wrap:wrap"><button class="btn p" data-a="xmk" ${open&&k.at>0?'':'disabled'}>⚔️ ${T('Attaquer','Attack')} (${k.at}/${KAT})</button><span class="muted" style="font-size:12px">${T('Tes dégâts','Your damage')} : <b>${fmt(k.dmg)}</b>${me>=0?` · ${me+1}${T('e','th')}`:''} · ${k.n} ${T(k.n>1?'attaques':'attaque',k.n>1?'attacks':'attack')}</span></div>
    <p class="muted" style="font-size:12px;margin:8px 0 0">${T("3 attaques par jour jusqu'au réveillon. Tout le royaume l'attaque avec toi : chaque coup compte !","3 attacks a day until Christmas Eve. The whole kingdom attacks him with you: every hit counts!")}</p>`}</div>`;
  const ms=KMS.map((m,i)=>{const got=!!k.ms[i],reach=K.p>=m.p,can=msOk(i);return`<div class="xkm ${got?'got':can?'ok':''}"><span class="xkmi">${m.ic}</span><div class="xkmt"><b>${Math.round(m.p*100)} %</b><small>${esc(T(m.n,m.en))}</small></div>${got?'<span class="xqd">✓</span>':can?`<button class="btn sm p" data-a="xmkm" data-v="${i}">🎁 ${T('Récupérer','Claim')}</button>`:`<span class="xkml">${reach?T('Attaque-le une fois','Attack him once'):'🔒'}</span>`}</div>`}).join('');
  const nx=KTR.find((t,i)=>!k.tr[i]&&k.n<t.n);
  const tr=KTR.map((t,i)=>{const got=!!k.tr[i],can=trOk(i);return`<div class="xkm ${got?'got':can?'ok':''}${t.big?' big':''}"><span class="xkmi">${t.ic}</span><div class="xkmt"><b>${t.n} ${T('attaques','attacks')}</b><small>${esc(T(t.d,t.en))}</small></div>${got?'<span class="xqd">✓</span>':can?`<button class="btn sm p" data-a="xmkt" data-v="${i}">🎁 ${T('Récupérer','Claim')}</button>`:`<span class="xkml">${k.n}/${t.n}</span>`}</div>`}).join('');
  const rk=rows.slice(0,10).map((r,i)=>`<div class="wbr ${r.me?'me':''}"><b class="num">${['🥇','🥈','🥉'][i]||i+1}</b><span>${esc(r.n)}${r.me?T(' (toi)',' (you)'):''}${r.real&&!r.me?` <i class="wbreal">${T('JOUEUR','PLAYER')}</i>`:''}</span><span class="num">${fmt(r.dmg)}</span></div>`).join('')
    +(me>=10?`<div class="wbr me"><b class="num">${me+1}</b><span>${esc(rows[me].n)}${T(' (toi)',' (you)')}</span><span class="num">${fmt(rows[me].dmg)}</span></div>`:'');
  return head+gauge+`<div class="card"><div class="h3" style="margin:0">🏰 ${T('Paliers du royaume','Kingdom milestones')}</div><p class="muted" style="font-size:12.5px;margin:4px 0 8px">${T("Quand la jauge atteint un palier, tous ceux qui ont attaqué Krampus au moins une fois reçoivent la récompense.",'When the gauge reaches a milestone, everyone who attacked Krampus at least once gets the reward.')}</p><div class="xkl">${ms}</div></div>
   <div class="card"><div class="h3" style="margin:0">⭐ ${T('Tes paliers','Your milestones')}</div><p class="muted" style="font-size:12.5px;margin:4px 0 8px">${nx?T(`Selon ton nombre d'attaques. Prochain palier : ${nx.n} attaques.`,`Based on your number of attacks. Next: ${nx.n} attacks.`):T("Selon ton nombre d'attaques.",'Based on your number of attacks.')}</p><div class="xkl">${tr}</div></div>
   <div class="card"><div class="h3" style="margin:0">🏆 ${T('Top 10 des dégâts','Top 10 damage')}</div><div class="wbrk" style="margin-top:8px">${rk||`<p class="muted">${T("Personne n'a encore attaqué.",'Nobody has attacked yet.')}</p>`}</div></div>`}
/* ---------- l'atelier des lutins ---------- */
function npcCard(withGo){const [line,mood,go]=lutSay();const GO={sapin:T('🎄 Au Grand Sapin','🎄 To the Great Tree'),antre:T('👹 Attaquer Krampus','👹 Attack Krampus'),atelier:T("🧝 À l'atelier",'🧝 To the workshop')};
  return`<div class="card xmnpc">${lutine(mood)}<div class="xmsay"><b>Lutine Cannelle</b><p>${line}</p>${withGo&&go?`<button class="btn sm p" data-a="lzg" data-t="noel" data-v="${go}">${GO[go]}</button>`:''}</div></div>`}
function atPage(){const Q=QS(),L=qToday(),allc=L.every(k=>Q.c[k]),o=X(),sockOk=o.sock!==dk()&&on();
  const ql=L.map(k=>{const D=QP[k],p=Math.min(qProg(k),D.g),done=p>=D.g,cl=!!Q.c[k];return`<div class="xqr ${cl?'cl':done?'ok':''}"><span class="xqi">${D.ic}</span><div class="xqt"><b>${esc(T(D.n,D.en))}</b><div class="bar"><i style="width:${Math.round(100*p/D.g)}%"></i></div><small>${p}/${D.g}</small></div>${cl?'<span class="xqd">✓</span>':`<button class="btn sm ${done?'p':''}" data-a="xmq" data-v="${k}" ${done?'':'disabled'}>❄️ ${D.rw}</button>`}</div>`}).join('');
  return npcCard(false)+`<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px"><div class="h3" style="margin:0">🧝 ${T('Quêtes de Noël du jour',"Today's Christmas quests")}</div><span class="muted" style="font-size:12px">${T('Nouvelles quêtes à minuit','New quests at midnight')}</span></div>
    <div class="xql">${ql}</div>
    <div class="xqb ${allc&&!Q.b?'ready':''}"><span class="xqbi">🎁</span><div class="xqt"><b>${T('Le cadeau des lutins',"The elves' gift")}</b><small>${T('Termine les 3 quêtes du jour pour ouvrir le cadeau.','Finish the 3 quests of the day to open the gift.')}</small></div><button class="btn sm ${allc&&!Q.b?'p':''}" data-a="xmqb" ${allc&&!Q.b?'':'disabled'}>${Q.b?'✓':T('Ouvrir','Open')}</button></div></div>
   <div class="card xqb xsock"><span class="xqbi">🧦</span><div class="xqt"><b>${T('La chaussette du jour',"Today's stocking")}</b><small>${T(`+${SOCK} Flocons, chaque jour`,`+${SOCK} Snowflakes, every day`)}</small></div><button class="btn sm ${sockOk?'p':''}" data-a="xmsock" ${sockOk?'':'disabled'}>${sockOk?T('Vider','Grab it'):'✓'}</button></div>`}
/* ---------- la chapelle de l'Ange ---------- */
function chPage(){const o=X();o.chv=1;const own=skOwned(SKK),have=!!(S.heroes&&S.heroes[64]),worn=skEq(64)===SKK,k=KS(),D=SKINS[SKK];if(!D)return'';
  let body='';try{body=heroBody(vHero(SKK),3)}catch(e){}
  const forms=[0,1,2,3].map(u=>{let p='';try{p=u?portraitU(vHero(SKK),u):P0(vHero(SKK))}catch(e){}return`<div class="xchf">${p}<small>${esc(T(D.forms[u],D.forms[u]))}</small></div>`}).join('');
  const t20=KTR.findIndex(t=>t.n===20);
  let act='';
  if(own)act=`<div class="xchown">✓ ${T('Dans ta collection','In your collection')}</div>`+(have?(worn?`<div class="muted" style="font-size:12.5px;margin-top:6px">${T('Séraphine la porte en ce moment ✨','Séraphine is wearing it right now ✨')}</div>`:`<button class="btn p" data-a="xmsw" style="margin-top:8px;width:100%">🪽 ${T('Faire porter la tenue à Séraphine','Have Séraphine wear it')}</button>`)
    :`<p class="muted" style="font-size:12.5px;margin:6px 0 0">${T("Recrute d'abord Séraphine aux Six Ailes : la tenue l'attendra au Dressing.",'Recruit Séraphine of the Six Wings first: the skin will wait for her in the Wardrobe.')}</p>`);
  else act=`<div class="xchway"><b>1. ${T('Attaquer Krampus 20 fois','Attack Krampus 20 times')}</b><div class="bar"><i style="width:${Math.min(100,Math.round(100*k.n/20))}%"></i></div><small>${Math.min(k.n,20)}/20 ${T('attaques','attacks')}</small>${trOk(t20)?`<button class="btn sm p" data-a="xmkt" data-v="${t20}">🎁 ${T('Récupérer','Claim')}</button>`:kOpen()?`<button class="btn sm" data-a="lzg" data-t="noel" data-v="antre">👹 ${T("À l'antre",'To the lair')}</button>`:''}</div>
    <div class="xchway"><b>2. ${T('Au Marché de Noël','At the Christmas Market')}</b><small>${T('Pour 1 500 Flocons','For 1,500 Snowflakes')} (❄️ ${fmt(o.c)})</small><button class="btn sm ${o.c>=1500?'p':''}" data-a="xmbuy" data-v="seno" ${o.c>=1500&&on()?'':'disabled'}>❄️ 1 500</button></div>`;
  return`<div class="card xchp"><div class="xchb">${body}</div><div class="xchi"><span class="xmtag" style="background:linear-gradient(90deg,#b8162e,#e0a83a)">★ ${T('LÉGENDAIRE · EXCLUSIVITÉ DE NOËL','LEGENDARY · CHRISTMAS EXCLUSIVE')}</span><div class="h" style="margin:6px 0 4px">${esc(T(D.n,'Séraphine, Christmas Angel'))}</div>
    <p style="font-size:13px;margin:0 0 8px">${esc(T(D.d,"Every Christmas night, Séraphine leaves the heavens with a star in her hands. She trades her white robe for red velvet trimmed with fur, puts on her Christmas hat, and wherever she goes, the windows light up one by one."))}</p>
    <div class="xchbon">⚡ ${T('+10 % PV, ATQ et DÉF · +3 VIT quand elle est portée','+10 % HP, ATK and DEF · +3 SPD when worn')}</div>
    <div class="skanote">${T("🎬 <b>Animations de combat exclusives</b> : l'étoile de Noël descend du ciel, un rayon d'or touche chaque allié et un cadeau s'ouvre au-dessus de lui. En ultra, les cloches sonnent et des étoiles filantes traversent le ciel.","🎬 <b>Exclusive battle animations</b>: the Christmas star comes down from the sky, a golden beam touches every ally and a gift opens above them. In ultra, the bells ring and shooting stars cross the sky.")}</div>
    <div style="margin-top:10px">${act}</div></div></div>
   <div class="card"><div class="h3" style="margin:0 0 8px">✨ ${T('Ses quatre formes','Her four forms')}</div><div class="xchfs">${forms}</div></div>`}
const chBadge=()=>{try{return skOwned(SKK)&&!X().chv?'!':0}catch(e){return 0}};
/* ---------- le kiosque ---------- */
function muPage(){const m=musK();let mute=false;try{mute=!!OPT().mute||OPT().mus<=0}catch(e){}
  return`<div class="card xmmus">${mbox(true)}<div class="h3" style="margin:6px 0 2px;text-align:center">🎶 ${T('La boîte à musique','The music box')}</div><p class="muted" style="text-align:center;margin:0 0 10px;font-size:12.5px">${T("Choisis l'air qui joue dans le village.",'Pick the tune that plays in the village.')}</p>
    <div class="xmusl">${Object.entries(MUSK).map(([k,v])=>`<button class="xmu ${m===k?'on':''}" data-a="xmmus" data-v="${k}"><span>${v.ic}</span><b>${esc(T(v.n,v.en))}</b><small>${esc(T(v.d,v.dEn))}</small></button>`).join('')}</div>
    ${mute?`<p class="muted" style="font-size:12px;margin:10px 0 0">🔇 ${T('La musique est coupée dans les réglages (⚙️).','Music is muted in the settings (⚙️).')}</p>`:''}
    <p class="muted" style="font-size:11.5px;margin:10px 0 0">${T('Deux mélodies traditionnelles du domaine public, jouées note à note par la boîte à musique. Krampus, lui, a son propre thème de combat.','Two traditional public-domain melodies, played note by note by the music box. Krampus has his own battle theme.')}</p></div>`}
/* ---------- le village ---------- */
const sapBadge=()=>{if(!on())return 0;const o=X(),ad=advDay();let b=0;if(ad>=1&&ad<=24&&!o.d[ad])b++;if(ad>=25&&nOpen()>=24&&!o.gift)b++;return b};
const atBadge=()=>{if(!on())return 0;const o=X();return qBadge()+(o.sock!==dk()?1:0)};
const PL=()=>{const o=X(),K=kTot(),Q=QS(),nq=qToday().filter(x=>Q.c[x]).length;return[
  {k:'sapin',ic:'🎄',n:T('Le Grand Sapin','The Great Tree'),sn:T('Sapin','Tree'),d:T(`Calendrier de l'Avent · ${nOpen()}/24`,`Advent calendar · ${nOpen()}/24`),b:()=>'',x:200,y:216,s:1,bw:84,bh:150,badge:sapBadge},
  {k:'antre',ic:'👹',n:T('Antre de Krampus',"Krampus's Lair"),sn:'Krampus',d:K.dead?T('Krampus est vaincu !','Krampus is defeated!'):T(`Boss commun · ${pc(K.p)} vaincu`,`Shared boss · ${pc(K.p)} defeated`),b:()=>'',x:352,y:150,s:1,bw:72,bh:52,badge:kBadge},
  {k:'atelier',ic:'🧝',n:T('Atelier des lutins',"Elves' Workshop"),sn:T('Atelier','Workshop'),d:T(`Quêtes du jour · ${nq}/3`,`Daily quests · ${nq}/3`),b:()=>'',x:342,y:226,s:1,bw:100,bh:40,badge:atBadge},
  {k:'marche',ic:'🛒',n:T('Marché de Noël','Christmas Market'),sn:T('Marché','Market'),d:T(`Boutique · ❄️ ${fmt(o.c)}`,`Shop · ❄️ ${fmt(o.c)}`),b:()=>'',x:90,y:222,s:1,bw:96,bh:46},
  {k:'chapelle',ic:'🪽',n:T("Chapelle de l'Ange","Angel's Chapel"),sn:T('Chapelle','Chapel'),d:T('Séraphine, Ange de Noël','Séraphine, Christmas Angel'),b:()=>'',x:72,y:140,s:.86,bw:60,bh:73,badge:chBadge},
  {k:'kiosque',ic:'🎶',n:T('Le Kiosque','The Bandstand'),sn:T('Musique','Music'),d:T('La boîte à musique','The music box'),b:()=>'',x:262,y:188,s:.82,bw:60,bh:66}]};
try{LOBS.noel={get n(){return T('Village de Noël','Christmas Village')},get short(){return T('Village','Village')},sky:'night',get d(){return T('Touche un chalet pour y entrer.','Tap a chalet to go in.')},deco:[],places:PL}}catch(e){}
{const l2=lbScene2;lbScene2=function(tab){if(tab==='noel'){try{return village(kTot().dead)}catch(e){console.warn('xm village',e)}}return l2.apply(this,arguments)}}
{const kt=kTot;let was=null;setInterval(()=>{try{if(!on())return;const d=kt().dead;if(was!==null&&d!==was){LSC2.clear()}was=d}catch(e){}},15000)}
try{LSC2.clear()}catch(e){}
function vPage(){const o=X(),K=kTot();
  const head=`<div><div class="evh"><div class="h">${T('Village de Noël','Christmas Village')}<button class="lphase xmback" data-a="lzb" data-v="event">← ${T('Fête foraine','Fair')}</button><span class="lphase">❄️ ${fmt(o.c)}</span><span class="lphase">${K.dead?'⛓️':'👹'} Krampus ${pc(K.p)}</span></div></div><p class="sub">${T("Touche un chalet pour y entrer. Ouvert jusqu'au 2 janvier.",'Tap a chalet to go in. Open until January 2.')}</p></div>`;
  return`<div class="stack xmv">${head}${lobbyBlock('noel')}${npcCard(true)}</div>`}
const SUB={sapin:()=>secHero()+secCal()+secGift(),marche:()=>secCur()+secShop(),atelier:atPage,antre:kPage,chapelle:chPage,kiosque:muPage};
{const pe=pEvents;pEvents=function(){try{if(on()&&UI.lz&&UI.lz.event==='noel'){const z=UI.lz.noel;if(z&&SUB[z])return`<div class="stack xmp xz-${z}">${zoneBar('noel',z)}${SUB[z]()}</div>`;return vPage()}}catch(er){console.warn('xm village',er)}return pe.apply(this,arguments)}}
/* ---------- l'entrée dans la Fête foraine ---------- */
try{evB.noel.b=()=>gate();evB.noel.bh=96}catch(e){}
{const et=evTabs;evTabs=function(){const a=et.apply(this,arguments);try{if(on()){const i=a.findIndex(x=>x[0]==='noel');evB.noel.n=T('Village de Noël','Christmas Village');evB.noel.d=T('Calendrier, Krampus, quêtes et boutique','Calendar, Krampus, quests and shop');
  if(i>=0)a[i]=['noel',a[i][1],(sapBadge()+atBadge()+kBadge())||0]}}catch(e){}return a}}
/* ---------- Séraphine au Marché de Noël ---------- */
MORE.push([()=>{const D=SKINS[SKK];if(!D)return null;const own=skOwned(SKK);return{k:'seno',ic:'🪽',img:()=>{try{return`<span class="xmsimg">${P0(vHero(SKK))}</span>`}catch(e){return'🪽'}},n:T('Séraphine, Ange de Noël','Séraphine, Christmas Angel'),
  d:own?T('Déjà dans ta collection ✓','Already in your collection ✓'):T("Apparence légendaire exclusive, avec ses propres animations de combat. Aussi offerte après 20 attaques contre Krampus.",'Exclusive legendary skin, with its own battle animations. Also given after 20 attacks against Krampus.'),c:1500,lim:1,big:1,cls:'xmsk',ok:()=>!skOwned(SKK),
  give:()=>{skGive(SKK);return T('🪽 Séraphine, Ange de Noël rejoint ton Dressing !','🪽 Séraphine, Christmas Angel joins your Wardrobe!')}}},1]);
WAYS.push(()=>T('👹 +15 à 30 par attaque contre Krampus','👹 +15 to 30 per attack on Krampus'),()=>T("🧝 Quêtes de l'atelier : jusqu'à 85 par jour, et le cadeau des lutins","🧝 Workshop quests: up to 85 a day, and the elves' gift"));

/* =====================================================================================
   7. LES BOUTONS
   ===================================================================================== */
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-a^="xm"]');if(!b)return;const a=b.dataset.a;
  if(!['xmk','xmkm','xmkt','xmq','xmqb','xmmus','xmsw'].includes(a))return;ev.preventDefault();ev.stopImmediatePropagation();
  if(a==='xmmus'){const o=X();o.mus=b.dataset.v;save();snd('tap');render();return}
  if(a==='xmsw'){try{skWear(64,SKK);snd('big');toast(T('🪽 Séraphine porte sa tenue de Noël !','🪽 Séraphine is wearing her Christmas outfit!'))}catch(e){}return}
  if(!on())return;
  if(a==='xmk'){kGo();return}
  if(a==='xmkm'){const i=+b.dataset.v;if(!msOk(i))return;const k=KS();k.ms[i]=1;const L=KMS[i].rw();save();try{ttCheck()}catch(e){}claimModal(KMS[i].ic,T(`Palier ${Math.round(KMS[i].p*100)} % du royaume`,`Kingdom milestone ${Math.round(KMS[i].p*100)} %`),L);render();return}
  if(a==='xmkt'){const i=+b.dataset.v;if(!trOk(i))return;const k=KS();k.tr[i]=1;const L=KTR[i].rw();save();try{ttCheck()}catch(e){}claimModal(KTR[i].ic,T(`Palier de ${KTR[i].n} attaques`,`${KTR[i].n} attacks milestone`),L);render();return}
  if(a==='xmq'){const k=b.dataset.v,Q=QS();if(!QP[k]||Q.c[k]||!qDone(k)||!qToday().includes(k))return;Q.c[k]=1;const n=earn(QP[k].rw,false);save();snd('coin');toast(`❄️ +${n} ${FL()}`);render();return}
  if(a==='xmqb'){const Q=QS();if(Q.b||!qToday().every(k=>Q.c[k]))return;Q.b=1;const L=[fl(40),LGIFT[Math.floor(Math.random()*LGIFT.length)]()];save();claimModal('🎁',T('Le cadeau des lutins',"The elves' gift"),L);render();return}},true);

/* =====================================================================================
   8. ANNONCE, TCHAT, NOTES DE VERSION
   ===================================================================================== */
try{const al=annList;annList=function(){const L=al.apply(this,arguments);try{if(on()&&!L.some(a=>a.k==='xmas26b'))L.splice(0,0,{k:'xmas26b',ac:'#ff5a5a',tag:T('NOËL · NOUVEAU','CHRISTMAS · NEW'),t:T('🏘️ Le Village de Noël est ouvert !','🏘️ The Christmas Village is open!'),
  x:T("Krampus a volé les cadeaux du royaume ! Affronte-le avec tout le royaume dans son antre de glace, fais les quêtes de Lutine Cannelle à l'atelier et gagne <b>Séraphine, Ange de Noël</b>, une apparence légendaire avec ses propres animations de combat. Le village est dans la <b>Fête foraine</b>.",
    "Krampus stole the kingdom's gifts! Fight him with the whole kingdom in his ice lair, do Lutine Cannelle's quests at the workshop and earn <b>Séraphine, Christmas Angel</b>, a legendary skin with its own battle animations. The village is in the <b>Fair</b>."),
  art:()=>`<div class="skann">${monArt('Krampus',350,true)}</div>`,go:T('🏘️ Aller au village','🏘️ Go to the village'),fn:()=>{TAB='event';try{UI.lz=UI.lz||{};UI.lz.event='noel';UI.lz.noel=null}catch(er){}UI.evt='noel'}})}catch(e){}return L}}catch(e){}
try{if(on()){const W=["Krampus est à combien chez vous ? 👹","J'ai porté 3 coups à Krampus ce matin, il a pas aimé 😤","Séraphine en Ange de Noël, c'est trop beau 🪽","Lutine Cannelle m'a donné une quête facile aujourd'hui 🧝","La boîte à musique du kiosque joue Douce nuit le soir 🎶","Encore 5 attaques et j'ai la tenue de Séraphine","Qui est dans le top 10 contre Krampus ?","Le village de Noël la nuit avec l'aurore, magnifique ✨"];
  if(typeof WORLD_TPL!=='undefined')WORLD_TPL.push(...W);if(typeof TPL!=='undefined')for(const k of Object.keys(TPL)){if(Array.isArray(TPL[k]))TPL[k].push(pick(W))}}}catch(e){}
try{const it=["🏘️ <b>Décors 2.0</b> : tous les lieux du royaume gagnent en profondeur (montagnes lointaines dans la brume, forêt sombre, lumière douce, vignettage) et les maisons passent en volume : on voit leur côté et le pan de leur toit.",
  "❄️ <b>Le royaume sous la neige</b> jusqu'au 2 janvier : neige sur les toits et les tours, rebords de fenêtres enneigés, couronnes sur les portes, guirlandes lumineuses, sapins décorés, bonshommes de neige, grand sapin sur les places, flocons qui tombent, une guirlande sous la barre du haut et un bonnet de Noël pour Plume.",
  "🎄 <b>Le Village de Noël</b> (Fête foraine → Noël) : un vrai village la nuit, sous l'aurore boréale, avec six lieux : le Grand Sapin (calendrier de l'Avent), le Marché de Noël, l'Atelier des lutins, l'Antre de Krampus, la Chapelle de l'Ange et le Kiosque.",
  "👹 <b>Krampus, le Voleur de Cadeaux</b> : un boss commun à tout le royaume jusqu'au réveillon. 3 attaques par jour, des paliers communs (25, 50, 75 et 100 %) pour tous ceux qui l'ont attaqué, des paliers personnels et un top 10. Quand il tombe, il est enchaîné dans la glace pour de bon, et le titre « Tombeur de Krampus » est à gagner.",
  "🪽 <b>Séraphine, Ange de Noël</b> : une apparence légendaire exclusive (+10 % PV, ATQ et DÉF, +3 VIT) avec ses propres animations de combat : l'étoile de Noël descend du ciel, un rayon d'or touche chaque allié et un cadeau s'ouvre au-dessus de lui. À gagner en attaquant Krampus 20 fois, ou au Marché de Noël.",
  "🧝 <b>L'Atelier des lutins</b> : Lutine Cannelle te donne 3 quêtes de Noël par jour, avec des Flocons et un cadeau quand les trois sont faites.",
  "🎶 <b>La boîte à musique</b> : le village a sa musique, « Vive le vent » le jour et « Douce nuit » le soir (mélodies traditionnelles), et Krampus a son thème de combat, avec des grelots."];
 const en=["🏘️ <b>Scenery 2.0</b>: every place in the kingdom gains depth (distant misty mountains, a dark forest, soft light, a vignette) and the houses become 3D: you can see their side and the slope of their roof.",
  "❄️ <b>The kingdom under the snow</b> until January 2: snow on the roofs and towers, snowy window sills, wreaths on the doors, string lights, decorated trees, snowmen, a big tree on the squares, falling snowflakes, a garland under the top bar and a Santa hat for Plume.",
  "🎄 <b>The Christmas Village</b> (Fair → Christmas): a real village at night, under the northern lights, with six places: the Great Tree (Advent calendar), the Christmas Market, the Elves' Workshop, Krampus's Lair, the Angel's Chapel and the Bandstand.",
  "👹 <b>Krampus, the Gift Thief</b>: a boss shared by the whole kingdom until Christmas Eve. 3 attacks a day, kingdom milestones (25, 50, 75 and 100 %) for everyone who attacked him, personal milestones and a top 10. When he falls, he is chained in the ice for good, and the “Krampus Slayer” title is up for grabs.",
  "🪽 <b>Séraphine, Christmas Angel</b>: an exclusive legendary skin (+10 % HP, ATK and DEF, +3 SPD) with its own battle animations: the Christmas star comes down from the sky, a golden beam touches every ally and a gift opens above them. Earn it by attacking Krampus 20 times, or at the Christmas Market.",
  "🧝 <b>The Elves' Workshop</b>: Lutine Cannelle gives you 3 Christmas quests a day, with Snowflakes and a gift when all three are done.",
  "🎶 <b>The music box</b>: the village has its own music, “Jingle Bells” by day and “Silent Night” in the evening (traditional melodies), and Krampus has his battle theme, with sleigh bells."];
 PATCH.unshift({v:86,d:'1er décembre 2026',t:'Noël 2.0 : le Village de Noël',items:it});it.forEach((x,i)=>{I18N_EN[x]=en[i];try{RDEput(x,en[i])}catch(e){}});
 Object.assign(I18N_EN,{'Noël 2.0 : le Village de Noël':'Christmas 2.0: the Christmas Village',[KNAME]:'Krampus, the Gift Thief','Verges de Krampus':"Krampus's Birch Rods",[TTK.n]:TTK.nEn,[TTK.d]:TTK.dEn,
   'Séraphine, Ange de Noël':'Séraphine, Christmas Angel','Ange de Noël':'Christmas Angel','Étoile des Neiges':'Snow Star','Lumière du Réveillon':'Christmas Eve Light','Gloire de Noël':'Christmas Glory','NUIT DE NOËL':'CHRISTMAS NIGHT',
   'Événement de Noël 2026 : Village de Noël':'Christmas event 2026: Christmas Village','Village de Noël':'Christmas Village','Village':'Village',
   '🎟️ Exclusivités du Pass et des événements':'🎟️ Pass and event exclusives','EXCLUSIVE · NOËL':'EXCLUSIVE · CHRISTMAS','🎄 Noël':'🎄 Christmas',
   "À gagner en attaquant Krampus 20 fois, ou au Marché de Noël (Fête foraine → Noël).":"Earn it by attacking Krampus 20 times, or at the Christmas Market (Fair → Christmas).",
   "Chaque nuit de Noël, Séraphine quitte les cieux avec une étoile entre les mains. Elle troque sa robe blanche contre le velours rouge bordé de fourrure, coiffe son bonnet de Noël, et partout où elle passe, les fenêtres s'allument une à une.":"Every Christmas night, Séraphine leaves the heavens with a star in her hands. She trades her white robe for red velvet trimmed with fur, puts on her Christmas hat, and wherever she goes, the windows light up one by one."})}catch(e){}

/* =====================================================================================
   9. LES STYLES
   ===================================================================================== */
try{const st=document.createElement('style');st.id='v467css';st.textContent=`
.xmback{cursor:pointer;font:inherit;border:0}
.xmnpc{display:flex;gap:12px;align-items:center;background:radial-gradient(120% 140% at 0% 0%,rgba(31,138,76,.32),transparent 60%),linear-gradient(180deg,rgba(54,40,112,.94),rgba(26,18,56,.96))!important;border-color:rgba(122,255,170,.35)!important}
.xmnpc .xlut{width:92px;height:92px;flex:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}
.xmsay{flex:1;min-width:0;position:relative;background:#fffaf0;color:#2a1a3a;border-radius:14px;padding:8px 12px 10px;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.xmsay::before{content:'';position:absolute;left:-8px;top:24px;border:8px solid transparent;border-left:0;border-right-color:#fffaf0}
.xmsay b{display:block;font-size:12px;color:#1f8a4c;letter-spacing:.02em}.xmsay p{margin:2px 0 0;font-size:13.5px;line-height:1.35}.xmsay .btn{margin-top:8px}
.xkhero{padding:0!important;overflow:hidden;position:relative;border-color:#ff5a5a!important}
.xksc{display:block;width:100%;height:auto;aspect-ratio:400/210}
.xflk{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}.xflk i{position:absolute;top:-8px;border-radius:50%;background:#fff;opacity:.85;animation:xflk linear infinite;will-change:transform}
@keyframes xflk{0%{transform:translate(0,0)}50%{transform:translate(8px,170px)}100%{transform:translate(-6px,340px)}}
html.scrl .xflk i,html.chatty .xflk i{animation-play-state:paused}
@media(min-width:900px){.xkhero .xksc{aspect-ratio:auto;height:330px}}
.xktt{position:absolute;left:12px;top:10px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.75)}
.xktt .h{margin:6px 0 0;font-size:26px;line-height:1}.xktt p{margin:2px 0 0;font-size:13px;font-weight:800;opacity:.9}
.xkbar{height:16px!important;position:relative;background:linear-gradient(90deg,#2a7ad8,#58e4d3)!important;overflow:visible!important}
.xkbar>i{background:linear-gradient(90deg,#ff3a4a,#b8162e)!important;margin-left:auto;float:right;height:100%;border-radius:inherit}
.xkbar>em{position:absolute;top:-3px;bottom:-3px;width:2px;background:#fff6c0;box-shadow:0 0 4px #fff6c0;border-radius:2px}
.xkl,.xql{display:flex;flex-direction:column;gap:7px}
.xkm,.xqr,.xqb{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
.xkm.ok,.xqr.ok,.xqb.ready{border-color:#ffd45a;box-shadow:0 0 14px rgba(255,212,90,.25);background:rgba(255,212,90,.08)}
.xkm.got,.xqr.cl{opacity:.62}.xkm.big:not(.got){border-color:rgba(255,138,154,.55)}
.xkmi,.xqi,.xqbi{font-size:24px;width:32px;text-align:center;flex:none}
.xkmt,.xqt{flex:1;min-width:0}.xkmt b,.xqt b{display:block;font-size:13px}.xkmt small,.xqt small{display:block;font-size:11.5px;opacity:.8;line-height:1.3}
.xqt .bar{height:6px;margin:4px 0 2px}
.xkml{font-size:12px;font-weight:800;opacity:.75;white-space:nowrap}
.xqd{font-size:18px;color:#7aff8a;font-weight:900;width:32px;text-align:center}
.xqb{margin-top:10px}.xsock{margin-top:0}
.xmmus{text-align:center}.xmbox{display:block;width:min(260px,80%);margin:0 auto}
.xmusl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
@media(max-width:520px){.xmusl{grid-template-columns:1fr}}
.xmu{font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 8px;border-radius:14px;border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05)}
.xmu span{font-size:22px}.xmu b{font-size:13.5px}.xmu small{font-size:11px;opacity:.75;line-height:1.25}
.xmu.on{border-color:#ffd45a;background:rgba(255,212,90,.12);box-shadow:0 0 14px rgba(255,212,90,.3)}
.xchp{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr);gap:14px;align-items:center;background:radial-gradient(90% 120% at 18% 40%,rgba(255,216,122,.22),transparent 60%),linear-gradient(180deg,#123a3a,#0a1a24)!important;border-color:#e0a83a!important}
@media(max-width:560px){.xchp{grid-template-columns:1fr}.xchb{max-width:220px;margin:0 auto}}
.xchb svg{display:block;width:100%;height:auto}
.xchbon{font-size:12.5px;font-weight:800;color:#ffe9a8}
.xchown{font-weight:900;color:#7aff8a}
.xchway{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06);margin-top:6px}
.xchway b{grid-column:1;font-size:13px}.xchway .bar,.xchway small{grid-column:1}.xchway .btn{grid-column:2;grid-row:1/span 3}.xchway .bar{height:6px}.xchway small{font-size:11.5px;opacity:.8}
.xchfs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
@media(min-width:900px){.xchfs{grid-template-columns:repeat(4,minmax(0,150px));justify-content:center}}
.xchf{text-align:center}.xchf svg{display:block;width:100%;height:auto;border-radius:12px}.xchf small{display:block;font-size:10.5px;font-weight:800;margin-top:3px;opacity:.85}
.xmsimg{display:block;width:46px;height:46px;border-radius:10px;overflow:hidden}.xmsimg svg{width:100%;height:100%;display:block}
.hevit.xmsk:not(.done){border-color:#e0a83a!important;background:linear-gradient(90deg,rgba(224,168,58,.16),rgba(184,22,46,.12))!important}
`;document.head.appendChild(st)}catch(e){}
}catch(e){console.warn('v467',e)}})();
