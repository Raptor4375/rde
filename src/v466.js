
/* ================= V466 : DÉCORS 2.0 — des fonds plus profonds, des bâtiments en volume, et Noël partout =================
   Demandé par Raptor : « améliorer l'interface de tous les fonds, les bâtiments et les fonds en général, et rajouter des décos de Noël ».
   1. Les maisons (boutique, taverne, caserne, armurerie, poste, maison des amis, dressing…) passent en volume :
      on voit leur côté et le pan de leur toit, avec une fenêtre éclairée sur le côté.
   2. Les fonds gagnent de la profondeur : deux chaînes de montagnes lointaines enneigées dans la brume,
      une forêt sombre derrière la colline, une lumière douce sur le sol et un léger vignettage.
   3. Pendant Noël (1er décembre → 2 janvier) : le royaume passe sous la neige. Neige sur tous les toits et les tours,
      rebords de fenêtres enneigés, couronnes sur les portes, guirlandes lumineuses sous les toits et entre les lampadaires,
      sapins décorés et cadeaux, grand sapin sur la place, bonshommes de neige, flocons qui tombent.
      Dans l'interface : une guirlande lumineuse sous la barre du haut et un bonnet de Noël pour Plume. */
(function(){try{
const XM=()=>{try{return typeof RDExmasOn==='function'&&RDExmasOn()}catch(e){return false}};
window.RDExmasDeco=XM;
const hx=h=>{try{return hex2rgb(h)}catch(e){return[128,128,128]}};
const mix=(a,b,t)=>{try{return rgbh(mixc(hx(a),hx(b),t))}catch(e){return a}};
const f1=v=>(+v).toFixed(1);

/* ---------- 1. les maisons en volume ---------- */
LB.house=(o={})=>{const w=o.w||64,h=o.h||40,W=o.wall||'#efdcb4',Rf=o.roof||'#c0503c',rh=w*.42,L=-w/2,R=w/2,ov=8;
  const dx=Math.round(w*.3),dy=-Math.round(w*.15),k=dy/dx,Ws=mix(W,'#3a2a4a',.32),Rs=mix(Rf,'#1a1030',.18);let s='';
  /* côté droit */
  s+=zF(`M${R} 0L${R+dx} ${dy}V${dy-h}L${R} ${-h}Z`,Ws);
  s+=zO(`M${R} 0L${R+dx} ${dy}V${f1(dy-6.5)}L${R} -6.5Z`,'#8a8090')+zO(`M${R} 0L${R+dx} ${dy}V${f1(dy-6.5)}L${R} -6.5Z`,'url(#lzBrick)');
  s+=`<path d="M${R+1.5} ${-h+2}L${R+dx-1.5} ${f1(dy-h+2+1.5*k)}M${R+1.5} ${f1(-h*.56)}L${R+dx-1.5} ${f1(dy-h*.56)}M${R+dx-2} ${f1(dy-h+2)}V${f1(dy-6)}" stroke="#4e3220" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  s+=`<g transform="matrix(1 ${f1(k)} 0 1 ${R} 0)">${zWin(dx/2-4,-h+8,8,11)}</g>`;
  /* pan du toit qui part vers l'arrière */
  const A=[0,-h-rh],E=[R+ov,-h+3];
  s+=zMat(`M${A[0]} ${f1(A[1])}L${A[0]+dx} ${f1(A[1]+dy)}L${E[0]+dx} ${E[1]+dy}L${E[0]} ${E[1]}Z`,Rs,'lzTile','lzSh');
  /* cheminée sur le pan du toit */
  if(!o.noChim){const cx=R*.42+dx*.55,cy=-h-rh*.42+dy*.55;s+=zMat(`M${f1(cx-5)} ${f1(cy+4)}V${f1(cy-14)}H${f1(cx+5)}V${f1(cy+2)}Z`,'#a89c9c','lzBrick','lzCyl')+`<rect x="${f1(cx-6.5)}" y="${f1(cy-17)}" width="13" height="4" rx="1.6" fill="#7a6e72" ${OL}/>`+zSmoke(cx,cy-21)}
  /* façade */
  s+=zF(`M${L} 0V${-h}H${R}V0Z`,W);
  s+=`<path d="M${L+2} ${-h+1}V-6M${R-2} ${-h+1}V-6M${L+2} ${f1(-h*.56)}H${R-2}M${L+2} ${-h+2}L${f1(L+w*.2)} ${f1(-h*.56)}M${R-2} ${-h+2}L${f1(R-w*.2)} ${f1(-h*.56)}" stroke="#6a4428" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
  s+=zMat(`M${L} 0V-6.5H${R}V0Z`,'#b4aab8','lzBrick',null)+zO(`M${L} 0V${-h}H${R}V0Z`,'url(#lzSh)');
  s+=zWin(L+6.5,-h+7,10,12)+zWin(R-16.5,-h+7,10,12)+zFlow(L+5.5,-h+19.6,12)+zFlow(R-17.5,-h+19.6,12)+zDoor(o.doorX||0,14,22);
  /* pignon et rives du toit */
  s+=zF(`M${L} ${-h}L0 ${f1(-h-rh+5)}L${R} ${-h}Z`,mix(W,'#ffffff',.08))+zO(`M${L} ${-h}L0 ${f1(-h-rh+5)}L${R} ${-h}Z`,'url(#lzShV)');
  s+=zRound(0,f1(-h-rh*.38),4);
  const tr=`M${L-ov} ${-h+4}L0 ${f1(-h-rh)}L${R+ov} ${-h+4}`;
  s+=`<path d="${tr}" fill="none" stroke="${LBO}" stroke-width="7.6" stroke-linejoin="round" stroke-linecap="round"/><path d="${tr}" fill="none" stroke="${Rf}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${L-ov+2} ${-h+2.6}L0 ${f1(-h-rh-1.2)}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.3" stroke-linecap="round"/>`;
  if(XM()){s+=`<path d="${tr}" transform="translate(0 -2)" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>`+lightsAlong([[L-ov+3,-h+7],[0,f1(-h-rh+4)],[R+ov-3,-h+7]],1.2,6)}
  s+=o.extra||'';
  return`<g transform="translate(${-dx/2} 0)">${s}</g>`};
/* les maisons « nommées » reprennent la nouvelle maison */
try{const ex=(f)=>{const t=f();return t};
  LB.tavern=()=>LB.house({w:72,wall:'#e8cfa0',roof:'#8a3a2a',extra:`<path d="M-44 -30H-30" stroke="#5a3a1a" stroke-width="2"/><path d="M-40 -30V-26M-34 -30V-26" stroke="${LBO}" stroke-width=".8"/><rect x="-45" y="-26" width="16" height="12" rx="2" fill="url(#lzWood)" ${OL}/><path d="M-41 -23h6v6h-6zM-35 -22q2.5 0 2.5 2.5t-2.5 2.5" fill="#ffd84a" stroke="${LBO}" stroke-width=".8"/><rect x="-41" y="-24" width="6" height="2" fill="#ffffff"/>${[[-27,-3]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-4 0Q-5 -5 -4 -10H4Q5 -5 4 0Z" fill="url(#lzWood)" ${OL}/><path d="M-4.6 -3H4.6M-4.6 -7H4.6" stroke="#4a4a5a" stroke-width="1.1"/></g>`).join('')}`});
}catch(e){}

/* ---------- 2. la profondeur des fonds ---------- */
const NS='<svg';
const XH=300;/* la scène est plus haute : le titre ne cache plus le bas du village */
window.RDElobH=XH;
function extension(T,E,xm){let o=`<rect y="236" width="400" height="${XH-236}" fill="${T.g2||'#7cc06a'}"/>`;const R=rng(9091);
  for(let k=0;k<30;k++){const x=R()*400,y=244+R()*50;o+=xm?`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(6+R()*10)}" ry="2.2" fill="#ffffff" opacity=".8"/>`:`<path d="M${f1(x)} ${f1(y)}l1.5 -4M${f1(x+3)} ${f1(y)}l-1 -3" stroke="${T.g3||'#4a8a44'}" stroke-width="1" opacity=".7"/>`}
  return o+`<defs><linearGradient id="xgx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000000" stop-opacity=".1"/><stop offset="1" stop-color="#05030f" stop-opacity=".5"/></linearGradient></defs><rect y="236" width="400" height="${XH-236}" fill="url(#xgx)"/>`}
function far(T,E){let s='';const bot=E.bot||'#c8d8ff',top=E.top||'#5ab0ff';
  const c1=mix(T.mtn||'#7a8ab8',bot,.62),c2=mix(T.mtn||'#7a8ab8',bot,.36),sn1=mix('#ffffff',bot,.35),sn2=mix('#ffffff',bot,.18);
  /* lueur de l'horizon */
  s+=`<defs><linearGradient id="xhz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bot}" stop-opacity="0"/><stop offset=".7" stop-color="${bot}" stop-opacity=".55"/><stop offset="1" stop-color="${bot}" stop-opacity=".2"/></linearGradient></defs><rect y="70" width="400" height="70" fill="url(#xhz)"/>`;
  /* chaîne lointaine */
  const pk1=[[0,98],[28,74],[52,88],[84,58],[118,82],[150,64],[186,86],[220,52],[256,80],[290,62],[326,84],[356,60],[384,78],[400,70]];
  s+=`<path d="M0 140L${pk1.map(p=>p.join(' ')).join('L')}L400 140Z" fill="${c1}"/>`;
  for(const [x,y] of pk1)if(y<70){const w=(80-y)*.9;s+=`<path d="M${x} ${y}L${f1(x+w*.55)} ${f1(y+w*.62)}L${f1(x+w*.2)} ${f1(y+w*.5)}L${x} ${f1(y+w*.68)}L${f1(x-w*.22)} ${f1(y+w*.5)}L${f1(x-w*.55)} ${f1(y+w*.62)}Z" fill="${sn1}" opacity=".9"/>`}
  /* chaîne intermédiaire */
  const pk2=[[0,112],[40,92],[70,104],[104,84],[140,100],[176,80],[212,98],[248,86],[280,102],[318,80],[352,96],[400,88]];
  s+=`<path d="M0 150L${pk2.map(p=>p.join(' ')).join('L')}L400 150Z" fill="${c2}"/>`;
  for(const [x,y] of pk2)if(y<92){const w=(100-y)*.8;s+=`<path d="M${x} ${y}L${f1(x+w*.6)} ${f1(y+w*.55)}L${f1(x+w*.2)} ${f1(y+w*.42)}L${x} ${f1(y+w*.6)}L${f1(x-w*.25)} ${f1(y+w*.42)}L${f1(x-w*.6)} ${f1(y+w*.55)}Z" fill="${sn2}" opacity=".92"/>`}
  /* brume */
  s+=`<rect y="118" width="400" height="24" fill="${bot}" opacity=".18"/>`;
  return s}
function forest(T,E){const c=mix(T.tree||'#3a7a44',E.bot||'#c8d8ff',.28),c2=mix(T.tree||'#3a7a44','#0a0c1a',.25);let s='',R=rng(4711);
  for(let i=0;i<46;i++){const x=i*9+R()*6-4,y=134+Math.sin(i*.7)*3+R()*3,h=14+R()*12,w=h*.42;s+=`<path d="M${f1(x)} ${f1(y-h)}L${f1(x+w)} ${f1(y)}L${f1(x-w)} ${f1(y)}Z" fill="${i%3?c:c2}"/>`}
  return s}
function groundLight(E){return`<defs><linearGradient id="xgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="${f1(.18*(1-(E.dark||0)))}"/><stop offset=".35" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".22"/></linearGradient></defs><rect y="150" width="400" height="90" fill="url(#xgl)"/>`}
const VIG=`<defs><radialGradient id="xvg" cx=".5" cy=".42" r=".78"><stop offset=".6" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#05030f" stop-opacity=".45"/></radialGradient></defs><rect width="400" height="${XH}" fill="url(#xvg)" pointer-events="none"/>`;
const MTN='<path d="M0 120L36 94L70 112L116 78';
const HILL='<path d="M0 142Q60 120 120 134';

/* ---------- 3. Noël : neige, lumières, sapins ---------- */
const BULB=['#ff3a4a','#ffd84a','#58e4d3','#ff8ad8','#7aff8a','#ffffff'];
try{for(const c of BULB)LIGHTC.add(c)}catch(e){}
function xmTree(x,y,s,lit){let o=`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="3" fill="#000000" opacity=".2"/><rect x="-2.6" y="-7" width="5.2" height="7" fill="#6a3e20" stroke="${LBO}" stroke-width=".9"/>`;
  for(const [w,y0,y1] of[[13,-6,-22],[10.5,-16,-31],[8,-25,-39]])o+=`<path d="M${-w} ${y0}Q0 ${y0+2} ${w} ${y0}L0 ${y1}Z" fill="#1f7a48" stroke="${LBO}" stroke-width="1.1" stroke-linejoin="round"/><path d="M${f1(-w*.7)} ${y0-1}Q0 ${y0-3} ${f1(w*.7)} ${y0-1}" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".85"/>`;
  let k=0;for(const [w,y0] of[[11,-9],[8.5,-19],[6,-28]])for(let i=-1;i<=1;i++){const c=BULB[(k++ +Math.round(x))%BULB.length];o+=`<circle cx="${f1(i*w*.55)}" cy="${f1(y0-Math.abs(i))}" r="1.5" fill="${c}"/>`;if(lit)o+=`<circle cx="${f1(i*w*.55)}" cy="${f1(y0-Math.abs(i))}" r="3.4" fill="${c}" opacity=".3"/>`}
  return o+`<path d="M0 -44L1.2 -40.6L4.8 -40.6L1.9 -38.4L3 -35L0 -37L-3 -35L-1.9 -38.4L-4.8 -40.6L-1.2 -40.6Z" fill="#ffd84a" stroke="${LBO}" stroke-width=".7"/></g>`}
function xmGift(x,y,s,c,r){return`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-5" y="-8" width="10" height="8" rx="1" fill="${c}" stroke="${LBO}" stroke-width=".9"/><rect x="-1.2" y="-8" width="2.4" height="8" fill="${r}"/><path d="M0 -8q-4 -4 -5 -1q1 2 5 1q4 -4 5 -1q-1 2 -5 1" fill="${r}" stroke="${LBO}" stroke-width=".6"/></g>`}
function xmSnowman(x,y,s){return`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="2.4" fill="#000000" opacity=".15"/><circle cx="0" cy="-6.5" r="7" fill="#ffffff" stroke="${LBO}" stroke-width="1"/><circle cx="0" cy="-16.5" r="5" fill="#ffffff" stroke="${LBO}" stroke-width="1"/><path d="M-5 -21.4h10M-3.4 -21.4v-5h6.8v5" fill="#2a2030" stroke="${LBO}" stroke-width="1"/><path d="M0 -16.6l4.6 1.2l-4.6 1.2z" fill="#ff8a1a"/><circle cx="-1.8" cy="-18.4" r=".8" fill="${LBO}"/><circle cx="1.8" cy="-18.4" r=".8" fill="${LBO}"/><path d="M-5 -12.4q5 2.4 10 0" stroke="#d8283c" stroke-width="2.2" fill="none"/><path d="M3 -12l1.4 5" stroke="#d8283c" stroke-width="2"/><circle cx="0" cy="-8" r=".8" fill="${LBO}"/><circle cx="0" cy="-5" r=".8" fill="${LBO}"/><path d="M-6 -9l-6 -4M6 -9l6 -4" stroke="#6a3e20" stroke-width="1.1"/></g>`}
function lightsAlong(pts,sag,n,id){/* guirlande lumineuse entre plusieurs points */let s='',k=0;
  for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],mx=(x1+x2)/2,my=Math.max(y1,y2)+sag;s+=`<path d="M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my+sag*.2)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="#1a2a1a" stroke-width=".9"/>`;
    for(let j=1;j<n;j++){const t=j/n,x=(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2,y=(1-t)*(1-t)*y1+2*(1-t)*t*(my+sag*.2)+t*t*y2,c=BULB[(k++)%BULB.length];
      s+=`<circle cx="${f1(x)}" cy="${f1(y+1.6)}" r="1.7" fill="${c}" class="xbl" style="animation-delay:${((k*.37)%2.2).toFixed(2)}s"/>`}}
  return s}
/* neige et lumières posées sur les bâtiments du kit (toits en tuiles, rebords, portes) */
const SNOWDEF=`<style>.xbl{animation:xbl 2.2s ease-in-out infinite}@keyframes xbl{0%,100%{opacity:1}50%{opacity:.3}}</style><defs><linearGradient id="xsn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f4f8ff"/><stop offset=".42" stop-color="#ffffff" stop-opacity="0"/></linearGradient><radialGradient id="xbg"><stop offset="0" stop-color="#fff6c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></radialGradient></defs>`;
function snowify(svg){let n=0;
  /* toits et tours en tuiles */
  svg=svg.replace(/<path d="([^"]+)" fill="url\(#lzTile\)"\/>/g,(m,d)=>{n++;return m+`<path d="${d}" fill="url(#xsn)"/>`});
  /* rebords de fenêtres */
  svg=svg.replace(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="2\.6" rx="1\.2" fill="#ece0c8"/g,(m,x,y,w)=>`<path d="M${x} ${y}q${f1(w/2)} -3.2 ${w} 0z" fill="#ffffff"/><rect x="${x}" y="${y}" width="${w}" height="2.6" rx="1.2" fill="#ffffff"`);
  /* couronnes sur les portes */
  svg=svg.replace(/<path d="M(-?[\d.]+) 0V(-?[\d.]+)A([\d.]+) [\d.]+ 0 0 1 (-?[\d.]+) -?[\d.]+V0Z" fill="url\(#lzPlank\)"\/>/g,(m,L,yy,r,R)=>{const cx=(+L+ +R)/2,cy=+yy+ +r*.35,rr=Math.max(2.6,+r*.48);
    return m+`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" fill="none" stroke="#1f7a48" stroke-width="${f1(rr*.62)}"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" fill="none" stroke="#2e9a5a" stroke-width="${f1(rr*.3)}" stroke-dasharray="1.2 1.6"/><circle cx="${f1(cx-rr*.6)}" cy="${f1(cy-rr*.5)}" r=".9" fill="#ff3a4a"/><circle cx="${f1(cx+rr*.7)}" cy="${f1(cy+rr*.2)}" r=".9" fill="#ff3a4a"/><path d="M${f1(cx)} ${f1(cy+rr)}l-2 3.4M${f1(cx)} ${f1(cy+rr)}l2 3.4" stroke="#d8283c" stroke-width="1.3"/><circle cx="${f1(cx)}" cy="${f1(cy+rr)}" r="1.2" fill="#d8283c"/>`});
  /* guirlande sous les toits arrondis (le bord bas du toit) */
  svg=svg.replace(/<path d="M(-?[\d.]+) (-?[\d.]+)Q-?[\d.]+ -?[\d.]+ -?[\d.]+ -?[\d.]+Q-?[\d.]+ -?[\d.]+ -?[\d.]+ -?[\d.]+Q-?[\d.]+ -?[\d.]+ (-?[\d.]+) (-?[\d.]+)Q(-?[\d.]+) (-?[\d.]+) -?[\d.]+ -?[\d.]+Z" fill="url\(#lzTile\)"\/>/g,(m,x1,y1,x2,y2,cx,cy)=>{const a=+x1,b=+y1,c=+x2,dd=+y2;let s='',k=Math.round(a*7);const N=Math.max(5,Math.round((c-a)/7));
    for(let j=1;j<N;j++){const t=j/N,x=a+(c-a)*t,y=b+(dd-b)*t-Math.sin(Math.PI*t)*Math.abs(+cy-b)*.5+2.2;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="1.5" fill="${BULB[(k++)%BULB.length&0x7fffffff]||'#ffd84a'}" class="xbl" style="animation-delay:${((j*.41)%2.2).toFixed(2)}s"/>`}
    return m+s});
  return svg}
/* décor de Noël de la scène (sapins, cadeaux, bonshommes, grand sapin de la place, guirlandes entre lampes) */
function xmScene(tab,places,E){const R=rng(tab.length*313+19);let o='';const lit=(E.dark||0)>.25;
  const free=(x,pad=8)=>places.every(p=>Math.abs(p.x-x)>(p.bw||70)*(p.s||1)/2+pad);
  /* sapins décorés devant la forêt */
  for(let i=0;i<9;i++){const x=R()*400,y=168+R()*10;if(!free(x,4))continue;o+=xmTree(x,y,.55+R()*.25,lit)}
  /* cadeaux et bonshommes de neige au premier plan */
  for(let i=0;i<10;i++){const x=R()*390+5,y=206+R()*30;if(!free(x,2))continue;const r=R();
    o+=r<.35?xmSnowman(x,y,.62+R()*.2):xmGift(x,y,.8+R()*.4,['#d8283c','#2a5ab8','#e8b83a','#1f8a4c'][i%4],['#ffd45a','#ffffff','#ff4a5a','#ffd45a'][i%4])}
  /* grand sapin de la place */
  if(tab!=='event'&&tab!=='noel'){const px=places.length?Math.round(places.reduce((a,p)=>a+p.x,0)/places.length):200;const cand=[px,px-40,px+40,200,120,280].find(x=>free(x,6));
    if(cand!=null)o+=`<circle cx="${cand}" cy="200" r="30" fill="url(#xbg)" opacity="${lit?.7:.25}"/>`+xmTree(cand,226,1.05,lit)+xmGift(cand-14,228,.9,'#d8283c','#ffd45a')+xmGift(cand+13,229,.8,'#2a5ab8','#ffffff')}
  /* guirlande au-dessus de la scène */
  const pts=[];for(let i=0;i<=8;i++)pts.push([i*50,8+Math.sin(i*1.7)*4]);o+=lightsAlong(pts,10,6);
  return`<g class="xmsc2">${o}</g>`}
/* palette d'hiver pendant Noël, même en automne */
const WIN={hill:'#dfe8f4',tree:'#3a6a5a',g1:'#eef4fb',g2:'#f8fbff',g3:'#c8d4e4',mtn:'#9aa8cc',snow:'#ffffff',path:'#c9d4e6',edge:'#9aa8c0'};

{const l2=lbScene2;lbScene2=function(tab,places,E){
  const xm=XM();let saved=null,st0;
  if(xm){saved={};for(const t of Object.keys(LTH)){saved[t]=Object.assign({},LTH[t]);Object.assign(LTH[t],WIN);if(t==='top')Object.assign(LTH[t],{g1:'#e4e8f0',g2:'#eef2f8',g3:'#b8c0d0',path:'#d8dce8'})}st0=window.SEASON_TEST;window.SEASON_TEST='hiver'}
  /* pendant Noël, la pluie tombe en neige dans les décors */
  let wk0=null;if(xm&&typeof wxK==='function'){wk0=wxK;wxK=function(){const k=wk0();return k==='rain'||k==='storm'?'snow':k}}
  let v;try{v=l2.apply(this,arguments)}finally{if(saved){for(const t of Object.keys(saved))LTH[t]=Object.assign(LTH[t],saved[t]);window.SEASON_TEST=st0}if(wk0)wxK=wk0}
  try{if(typeof v!=='string'||v.indexOf(NS)!==0)return v;const T=thOf(tab),E2=E||skyNow();const Tc=xm?Object.assign({},T,WIN):T;
    let rl=s=>{try{return relight(s,E2)}catch(e){return s}};
    const i=v.indexOf(MTN);if(i>0)v=v.slice(0,i)+rl(far(Tc,E2))+v.slice(i);
    const j=v.indexOf(HILL);if(j>0)v=v.slice(0,j)+rl(forest(Tc,E2))+v.slice(j);
    const g=v.indexOf('<path d="M0 194Q120 182 240 192T400 188L400 240L0 240Z"');if(g>0){const ge=v.indexOf('/>',g)+2;v=v.slice(0,ge)+groundLight(E2)+rl(extension(Tc,E2,xm))+v.slice(ge)}
    v=v.replace('viewBox="0 0 400 240"',`viewBox="0 0 400 ${XH}"`).replace(/<rect width="400" height="260" fill="#1a2a4a"/g,`<rect width="400" height="${XH}" fill="#1a2a4a"`);
    if(xm){v=v.replace(/(<svg[^>]*>)/,'$1'+SNOWDEF);v=snowify(v);v=v.replace(/<\/svg>\s*$/,rl(xmScene(tab,places.filter(p=>!p.sky),E2))+'</svg>')}
    v=v.replace(/<\/svg>\s*$/,VIG+'</svg>')}catch(e){console.warn('decor2',e)}
  return v}}
try{LSC2.clear()}catch(e){}

/* ---------- l'interface en fête ---------- */
try{const st=document.createElement('style');st.id='v466css';st.textContent=`
@keyframes xbl{0%,100%{opacity:1}50%{opacity:.35}}
.xbl{animation:xbl 2.2s ease-in-out infinite}

.xhat{position:absolute;pointer-events:none;z-index:4}
`;document.head.appendChild(st)}catch(e){}
const setX=()=>{try{document.documentElement.classList.toggle('xmas',XM())}catch(e){}};setX();setInterval(setX,60000);
/* zones cliquables à la nouvelle hauteur de la scène */
{const lb=lobbyBlock;lobbyBlock=function(tab){let h=lb.apply(this,arguments);try{const k=240/XH;
  h=h.replace(/class="lbh" style="left:([\d.]+)%;top:(-?[\d.]+)%;width:([\d.]+)%;height:([\d.]+)%"/g,(m,l,t,w,hh)=>`class="lbh" style="left:${l}%;top:${(+t*k).toFixed(1)}%;width:${w}%;height:${(+hh*k).toFixed(1)}%"`)}catch(e){}return h}}
/* l'image fixe du décor garde les bonnes proportions */
try{const IMG=window.RDEIMG;if(IMG&&typeof lbStatic==='function'&&typeof LBST!=='undefined'){const ric=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:4000}):f=>setTimeout(f,600);
  const calm=f=>{const go=()=>{try{if(typeof scrollBusy==='function'&&scrollBusy())return setTimeout(()=>ric(go),1500)}catch(e){}f()};ric(go)};
  const CW=900,CH=Math.round(900*XH/400);
  const apply=(u,p)=>{LBST.set(u,p);document.querySelectorAll('.lobby>img.lbanim').forEach(a=>{if(a.getAttribute('src')===u&&!(a.previousElementSibling&&a.previousElementSibling.classList.contains('lbst')))a.insertAdjacentHTML('beforebegin',`<img class="lbimg lbst" src="${p}" alt="" aria-hidden="true" draggable="false">`)})};
  lbStatic=function(u){LBST.set(u,null);
    fetch(u).then(r=>r.text()).then(txt=>{const k='m'+IMG.hash(txt),hit=IMG.get(k);if(hit){apply(u,hit);return}
      calm(()=>{const im=new Image();im.onload=()=>calm(()=>{try{const c=document.createElement('canvas');c.width=CW;c.height=CH;c.getContext('2d').drawImage(im,0,0,CW,CH);
        c.toBlob(b=>{if(b)apply(u,IMG.put(k,b))},'image/webp',.85)}catch(e){}});im.src=u})}).catch(()=>{})}}}catch(e){console.warn('v466 static',e)}
try{const st=document.createElement('style');st.textContent=`#main .lobby{aspect-ratio:400/${XH}!important;height:auto!important}
@media(min-width:900px){#main .stack.dkhub{grid-template-columns:minmax(0,calc((100vh - 200px) * ${(400/XH).toFixed(4)})) clamp(272px,27%,350px)!important}}`;document.head.appendChild(st)}catch(e){}
/* Plume porte un bonnet de Noël */
const HAT=`<g class="xhat2"><path d="M30 35Q34 18 52 14Q70 10 84 4Q80 16 72 22Q66 30 70 36Z" fill="#d8283c" stroke="#140c24" stroke-width="1.8" stroke-linejoin="round"/><path d="M40 26Q52 18 66 22" stroke="#ff6a7a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M26 36Q48 28 74 34Q75 40 72 42Q48 35 28 43Q24 40 26 36Z" fill="#ffffff" stroke="#140c24" stroke-width="1.6" stroke-linejoin="round"/><circle cx="85" cy="6" r="6.4" fill="#ffffff" stroke="#140c24" stroke-width="1.6"/></g>`;
{const lp=lobbyPage;lobbyPage=function(){let h=lp.apply(this,arguments);try{if(XM()){const i=h.indexOf('class="plume"');if(i>0){const j=h.indexOf('</svg>',i);if(j>0)h=h.slice(0,j)+HAT+h.slice(j)}}}catch(e){}return h}}
/* une guirlande lumineuse sous la barre du haut */
{let el=null;const pos=()=>{try{const on=XM();if(!on){if(el)el.style.display='none';return}if(!el){el=document.createElement('div');el.id='xgar';el.setAttribute('aria-hidden','true');document.body.appendChild(el)}
  const hd=document.querySelector('header.top');const r=hd?hd.getBoundingClientRect():null;const k=r&&r.height?[Math.round(r.bottom-6),Math.round(r.left),Math.round(r.width)].join(','):'';if(k===el.__k)return;el.__k=k;el.style.display=k?'block':'none';if(k){el.style.top=Math.round(r.bottom-6)+'px';el.style.left=Math.round(r.left)+'px';el.style.width=Math.round(r.width)+'px'}}catch(e){}};
  setInterval(pos,1500);addEventListener('resize',pos);setTimeout(pos,800)}
/* v87 : la guirlande ne fait plus travailler le téléphone à chaque image : les ampoules sont dessinées une fois,
   seule une couche de lueur (déjà dessinée) change d'opacité, ce que la carte graphique fait toute seule */
try{const st=document.createElement('style');st.textContent=`#xgar{position:fixed;height:14px;pointer-events:none;z-index:40;contain:strict;
 background:radial-gradient(circle at 6px 8px,#ff3a4a 2.8px,transparent 3.6px) 0 0/56px 14px,radial-gradient(circle at 20px 9px,#ffd84a 2.8px,transparent 3.6px) 0 0/56px 14px,radial-gradient(circle at 34px 8px,#58e4d3 2.8px,transparent 3.6px) 0 0/56px 14px,radial-gradient(circle at 48px 9px,#7aff8a 2.8px,transparent 3.6px) 0 0/56px 14px}
#xgar::before{content:'';position:absolute;left:0;right:0;top:4px;height:6px;border-top:1.2px solid rgba(30,50,30,.9);border-radius:50%}
#xgar::after{content:'';position:absolute;left:0;right:0;top:-3px;bottom:-3px;opacity:.3;will-change:opacity;animation:xgarg 2.6s ease-in-out infinite;
 background:radial-gradient(circle at 6px 11px,rgba(255,90,100,.75),transparent 7px) 0 0/56px 20px,radial-gradient(circle at 20px 12px,rgba(255,226,120,.75),transparent 7px) 0 0/56px 20px,radial-gradient(circle at 34px 11px,rgba(120,240,225,.75),transparent 7px) 0 0/56px 20px,radial-gradient(circle at 48px 12px,rgba(150,255,160,.75),transparent 7px) 0 0/56px 20px}
@keyframes xgarg{0%,100%{opacity:.18}50%{opacity:.9}}
html.scrl #xgar::after,html.chatty #xgar::after{animation-play-state:paused}`;document.head.appendChild(st)}catch(e){}
/* les feuilles mortes deviennent des flocons pendant Noël */
{const lb=lobbyBlock;lobbyBlock=function(tab){let h=lb.apply(this,arguments);try{if(XM())h=h.replace(/<i class="leaf"/g,'<i class="snow xsnw"')}catch(e){}return h}}
try{const st=document.createElement('style');st.textContent=`.lbfx i.xsnw{position:absolute;top:-8px;width:7px;height:7px;border-radius:50%;background:radial-gradient(circle,#fff 0 40%,rgba(255,255,255,.35) 60%,transparent 72%);animation:xsnw 7s linear infinite;opacity:.9}
@keyframes xsnw{0%{transform:translate(0,0)}50%{transform:translate(10px,120px)}100%{transform:translate(-6px,260px);opacity:.2}}`;document.head.appendChild(st)}catch(e){}
}catch(e){console.warn('v466',e)}})();
