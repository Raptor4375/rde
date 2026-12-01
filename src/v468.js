
/* ================= V468 : FLUIDITÉ DE NOËL =================
   Raptor : « Des laaags ». Mesuré sur un téléphone simulé (processeur ralenti 4 fois) :
   · la guirlande sous la barre du haut faisait recalculer une ombre lumineuse à chaque image → réglé dans v466
     (les ampoules sont dessinées une fois, seule une lueur déjà dessinée change d'opacité) ;
   · les décors des lieux sont des dessins animés de 700 à 900 éléments. Une fois leur « photo » prête, le jeu
     n'affiche plus que la photo, donc leurs animations ne se voient jamais… sauf au début, avant que la photo soit
     faite : là, le téléphone redessinait tout le décor à chaque image. Désormais, le décor est figé dès le départ :
     chaque flocon, oiseau ou colombe est posé à un endroit de son trajet, et plus rien ne tourne à l'intérieur.
     Le mouvement des lieux vient des petites particules par-dessus (flocons, lucioles, étoiles filantes),
     qui sont légères pour le téléphone. */
(function(){try{
if(typeof lbScene2!=='function')return;
const NS='http://www.w3.org/2000/svg';let host=null,probe=null;
function pt(d,f){try{if(!host){host=document.createElementNS(NS,'svg');host.setAttribute('width','0');host.setAttribute('height','0');host.style.cssText='position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';probe=document.createElementNS(NS,'path');host.appendChild(probe);(document.body||document.documentElement).appendChild(host)}
  probe.setAttribute('d',d);const L=probe.getTotalLength();const p=probe.getPointAtLength(L*f);return[p.x,p.y]}catch(e){return null}}
/* lit le dessin balise par balise : les animations disparaissent, et chaque élément animé est posé
   à un moment de son animation (un nuage quelque part dans le ciel, une roue un peu tournée, un flocon en route) */
const num=v=>String(v).trim().split(/[\s,]+/).map(Number);
function sample(A,f){const vals=A.values?A.values.split(';').map(num):[num(A.from||'0'),num(A.to||A.from||'0')];if(vals.length<2)return vals[0];
  const x=f*(vals.length-1),i=Math.min(vals.length-2,Math.floor(x)),t=x-i,a=vals[i],b=vals[i+1];return a.map((v,j)=>+(v+((b[j]!=null?b[j]:v)-v)*t).toFixed(2))}
const attrs=t=>{const o={};t.replace(/([\w:-]+)="([^"]*)"/g,(m,k,v)=>{o[k]=v;return m});return o};
function freeze(s){if(typeof s!=='string'||s.indexOf('<anim')<0)return s;
  const tok=/<[^>]+>|[^<]+/g,out=[],stack=[];let m,k=0;
  while((m=tok.exec(s))){const t=m[0];
    if(t[0]!=='<'||t[1]==='!'||t[1]==='?'){out.push(t);continue}
    if(t[1]==='/'){if(/^<\/(animate|animateTransform|animateMotion|set|mpath)\b/.test(t))continue;const p=stack.pop();out.push(t);if(p&&p.mv){out[p.i]=`<g transform="translate(${p.mv[0]} ${p.mv[1]})">`+out[p.i];out.push('</g>')}continue}
    const nm=(/^<([\w:-]+)/.exec(t)||[])[1]||'',self=/\/\s*>$/.test(t);
    if(nm==='animate'||nm==='set'||nm==='mpath')continue;
    if(nm==='animateTransform'){const P=stack[stack.length-1];if(P){const A=attrs(t),f=.12+((k++*0.618034)%1)*.76;try{const v=sample(A,f),tr=`${A.type||'translate'}(${v.join(' ')})`;let o=out[P.i];
        const has=/\stransform="([^"]*)"/.exec(o);if(A.additive==='sum'&&has)o=o.replace(has[0],` transform="${has[1]} ${tr}"`);else if(has)o=o.replace(has[0],` transform="${tr}"`);else o=o.replace(/^<([\w:-]+)/,`<$1 transform="${tr}"`);out[P.i]=o}catch(e){}}continue}
    if(nm==='animateMotion'){const P=stack[stack.length-1];if(P){const A=attrs(t),f=.12+((k++*0.618034)%1)*.76,q=A.path?pt(A.path,f):null;P.mv=q?[q[0].toFixed(1),q[1].toFixed(1)]:['-999','-999']}continue}
    out.push(t);if(!self)stack.push({i:out.length-1,nm})}
  s=out.join('');
  /* animations CSS à l'intérieur du dessin (ampoules qui clignotent…) : figées */
  const j=s.lastIndexOf('</svg>');if(j>0)s=s.slice(0,j)+'<style>*{animation:none!important}</style>'+s.slice(j);
  return s}
window.RDEfreeze=freeze;
{const l2=lbScene2;lbScene2=function(){const v=l2.apply(this,arguments);try{return freeze(v)}catch(e){return v}}}
try{LSC2.clear()}catch(e){}
try{PATCH.unshift({v:87,d:'1er décembre 2026',t:'Plus fluide, et Séraphine en vraie tenue de Noël',items:[
 "⚡ <b>Moins de lags</b> : la guirlande lumineuse sous la barre du haut ne fait plus travailler le téléphone à chaque image, et les décors des lieux sont figés dès le départ au lieu d'être redessinés en boucle avant que leur photo soit prête. Le mouvement vient des petits flocons et lucioles par-dessus, bien plus légers.",
 "🎅 <b>Séraphine, Ange de Noël</b> fait enfin vraiment Noël : robe de velours rouge bordée de fourrure blanche, bonnet de Noël avec son pompon et son brin de houx, col de fourrure, bâton en sucre d'orge avec un nœud rouge et des grelots, fond vert sapin avec des lumières et une guirlande. Ses animations de combat ne changent pas."]});
 const en=["⚡ <b>Less lag</b>: the string lights under the top bar no longer make the phone work on every frame, and the places' scenery is frozen from the start instead of being redrawn in a loop before its picture is ready. The movement comes from the small snowflakes and fireflies on top, which are much lighter.",
  "🎅 <b>Séraphine, Christmas Angel</b> finally looks like Christmas: red velvet dress trimmed with white fur, a Christmas hat with its pompom and holly sprig, a fur collar, a candy-cane staff with a red bow and bells, and a fir-green background with lights and a garland. Her battle animations stay the same."];
 PATCH[0].items.forEach((x,i)=>{I18N_EN[x]=en[i];try{RDEput(x,en[i])}catch(e){}});I18N_EN['Plus fluide, et Séraphine en vraie tenue de Noël']='Smoother, and Séraphine in a real Christmas outfit'}catch(e){}
}catch(e){console.warn('v468',e)}})();
