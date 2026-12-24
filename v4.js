S.pro||={sex:'H',name:'',age:'',h:S.h,w:'',act:1.45};S.rec||=[];S.foods||={};S.plans||=[];S.read||='Bible';
let edit=false,draft=[],run=0,acc=0,goal=0;
const GI={bas:.4,moyen:.62,'élevé':.8};
// [protéines, glucides, lipides, fibres, sucres, ultra-transformé, index glycémique] pour 100 g
const BASE={'Poulet':[31,0,3.6,0,0,0,'bas'],'Bœuf haché 5 %':[21,0,5,0,0,0,'bas'],'Saumon':[20,0,13,0,0,0,'bas'],'Thon au naturel':[26,0,1,0,0,0,'bas'],'Œuf':[13,1,11,0,1,0,'bas'],'Riz blanc cru':[7,79,.6,1.3,.1,0,'élevé'],'Pâtes crues':[12,71,1.5,3,3,0,'bas'],'Gnocchi':[4,33,.6,2,.5,0,'élevé'],'Patate douce':[1.6,20,.1,3,4,0,'moyen'],'Pain complet':[9,43,3,7,4,0,'moyen'],'Flocons d’avoine':[13,60,7,10,1,0,'moyen'],'Lentilles crues':[25,50,1.5,16,2,0,'bas'],'Pois chiches cuits':[9,27,2.6,7.6,5,0,'bas'],'Carotte':[.9,7,.2,2.8,5,0,'bas'],'Épinards':[2.9,1.4,.4,2.2,.4,0,'bas'],'Concombre':[.7,3,.1,.5,2,0,'bas'],'Avocat':[2,2,15,7,.7,0,'bas'],'Huile d’olive':[0,0,100,0,0,0,'bas'],'Amandes':[21,9,50,12,4,0,'bas'],'Skyr':[11,4,.2,0,4,0,'bas'],'Whey':[78,7,6,0,5,1,'bas'],'Banane':[1.1,23,.3,2.6,12,0,'moyen'],'Pomme':[.3,12,.2,2.4,10,0,'bas'],'Myrtilles':[.7,12,.3,2.4,10,0,'bas']};
const foods=()=>({...BASE,...S.foods});
const ING=[[['Poulet',150],['Riz blanc cru',80],['Carotte',150],['Huile d’olive',5]],[['Bœuf haché 5 %',150],['Patate douce',250],['Huile d’olive',5]],[['Saumon',130],['Patate douce',200],['Épinards',150]],[['Thon au naturel',120],['Pois chiches cuits',120],['Concombre',150],['Huile d’olive',8]],[['Œuf',110],['Avocat',80],['Pain complet',60]],[['Lentilles crues',80],['Carotte',150],['Riz blanc cru',40]],[['Skyr',200],['Flocons d’avoine',50],['Myrtilles',100]],[['Banane',120],['Amandes',20]],[['Whey',30],['Pomme',150]]];
const item=(n,g)=>{const[p,c,f,fi,s,u,gi]=foods()[n];return{n,g,p,c,f,fi,s,u,gi,k:4*p+4*c+9*f}};
const sum=(L,m)=>L.reduce((t,x)=>t+(x[m]||0)*x.g/100,0);
function verdict(L){const k=sum(L,'k')||1,gl=L.reduce((t,x)=>t+(x.c||0)*x.g/100*(GI[x.gi]||.62),0),bad=[];
if(4*sum(L,'p')/k<.2)bad.push('peu de protéines');const fat=9*sum(L,'f')/k;if(fat>.4)bad.push('riche en lipides');if(sum(L,'fi')<6)bad.push('peu de fibres');if(sum(L,'s')>25)bad.push('beaucoup de sucres');if(L.some(x=>x.u))bad.push('aliment ultra-transformé');
return`<small>Hausse de glycémie estimée : <b>${gl>=20?'élevée':gl>10?'modérée':'faible'}</b><br>${bad.length?'À ajuster : '+bad.join(', '):'Repas sain et bien proportionné ✓'}</small>`}
const compo=L=>L.map(x=>`<small>${esc(x.n)} ${x.g} g, IG ${x.gi||'inconnu'}${x.u?', ⚠ ultra-transformé':''}</small>`).join('');
const card=(n,L,id,del)=>`<div class="hab"><b>${esc(n)}</b>${compo(L)}<small>${Math.round(sum(L,'k'))} kcal, P ${Math.round(sum(L,'p'))} g, G ${Math.round(sum(L,'c'))} g, L ${Math.round(sum(L,'f'))} g</small>${verdict(L)}<button data-w="use" data-i="${id}">Ajouter au repas</button>${del?` <button data-w="rdel" data-i="${del}">Supprimer</button>`:''}</div>`;
const sel2=(id,o)=>`<select id="${id}">${o.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`;
const recipes=()=>[...ING.map((l,i)=>({n:REC[i][0],d:REC[i][1],L:l.map(x=>item(...x))})),...S.rec];
views.meals=()=>{const L=S.meals[sel]||[];
return`<h1>Repas</h1>${nav2()}<div class="tiles">${Object.keys(MAC).map((m,i)=>{const v=Math.round(sum(L,m));return`<div>${MAC[m].split(' (')[0]}<br><b>${v}</b> / ${S.goals[m]}<div class="bar"><i style="width:${Math.min(100,100*v/(S.goals[m]||1))}%;background:${COL[i]}"></i></div></div>`}).join('')}</div>
${['Midi','Snack','Soir'].map(s=>{const M=L.filter(x=>(x.t||'Midi')===s);return`<div class="sheet"><h2>${s}</h2>${L.map((x,i)=>(x.t||'Midi')===s?`<div class="row hab"><span class="g">${esc(x.n)}<small>${x.g} g, ${Math.round(x.k*x.g/100)} kcal</small></span>${btn('mdel','Retirer',i)}</div>`:'').join('')}${M.length?verdict(M):'<small>Rien pour le moment</small>'}</div>`}).join('')}
<h2>Ajouter à</h2>${sel2('slot',['Midi','Snack','Soir'])}
<h2>Recettes</h2>${tabs('diet',['Tout','Végétarien','Sans lactose','Paléo','Mes recettes'],S.diet)}${recipes().map((r,i)=>S.diet==='Tout'||(S.diet==='Mes recettes'?!r.d&&r.d!=='':r.d?.includes(S.diet))?card(r.n,r.L,i,i>=ING.length&&String(i-ING.length+1)):'').join('')}
<h2>Créer une recette</h2>${inp('rn','Nom de la recette')}${sel2('ri',Object.keys(foods()))}${inp('rg','Quantité (g)','number')}<button data-w="ring">Ajouter l’ingrédient</button>${compo(draft)}${draft.length?verdict(draft)+'<button data-w="rsave">Enregistrer la recette</button>':''}
<h2>Chercher un aliment</h2>${inp('q','Nom ou code-barres')}${btn('search','Chercher')}<div id="res"></div>
<h2>Aliment (pour 100 g)</h2>${inp('fn','Nom')}${Object.entries(MAC).map(([m,l])=>`<label>${l}${inp('f_'+m,l,'number')}</label>`).join('')}<label>Index glycémique${sel2('fig',['bas','moyen','élevé'])}</label><label><input type="checkbox" id="fu" style="width:auto"> Ultra-transformé</label>${inp('fg','Quantité mangée (g)','number')}${btn('madd','Ajouter au jour')} <button data-w="fsave">Garder comme ingrédient</button>
<details><summary>Mes cibles journalières</summary>${Object.entries(MAC).map(([m,l])=>`<label>${l}<input type="number" data-m="goal" data-i="${m}" value="${S.goals[m]}"></label>`).join('')}</details>`};
const need=()=>{const P=S.pro,w=+S.body.filter(b=>b.w).at(-1)?.w||+P.w;if(!w||!P.age||!P.h)return null;const b=10*w+6.25*P.h-5*P.age+(P.sex==='H'?5:-161),m=Math.round(b*P.act);return{w,m,up:m+250,down:Math.round(Math.max(b,m-400))}};
const needs=()=>{const n=need();return n?`<div class="sheet"><h2>Mes calories</h2>${[['Maintien',n.m],['Prise de masse maigre',n.up],['Perte de poids',n.down]].map(([l,k])=>`<div class="row hab"><span class="g">${l} : ${k} kcal</span><button data-w="apply" data-i="${k}">Choisir</button></div>`).join('')}<small>Estimation (formule de Mifflin-St Jeor), à ajuster selon vos pesées.</small></div>`:'<p>Complétez votre profil dans Réglages et ajoutez un poids pour voir vos calories.</p>'};
const SPOT={neck:[137,163,62,1],chest:[112,188,108,1],arm:[72,114,132,0],waist:[123,177,166,1],hips:[113,187,198,1],thigh:[113,150,248,0],calf:[114,146,312,0]};
function advice(){const B=S.body,a=B[0],z=B.at(-1);if(!z)return'';const t=[];
if(B.length>1)for(const[k,l]of[['w','Poids'],['bf','Gras'],...POS])if(a[k]&&z[k]){const d=+(z[k]-a[k]).toFixed(1);if(d)t.push(`${l} ${d>0?'+':''}${d}`)}
const H=S.pro.sex==='H';let dir='Ajoutez un taux de gras pour obtenir une orientation.';
if(z.bf)dir=z.bf>(H?18:28)?'Priorité : perdre du gras avec un léger déficit, en gardant la musculation et les protéines.':z.bf<(H?12:20)?'Priorité : prendre de la masse maigre avec un léger surplus.':'Vous pouvez viser une prise de masse lente ou une recomposition.';
if(H&&z.chest&&z.waist)dir+=` Rapport poitrine / taille : ${(z.chest/z.waist).toFixed(2)} (repère esthétique courant : environ 1,4, via dos, épaules et pectoraux).`;
return`<div class="sheet"><h2>Bilan</h2><p>${t.length?'Depuis le '+a.d+' : '+t.join(', ')+'.':'Pas encore d’évolution à comparer.'}</p><p>${dir}</p></div>`}
const body3=views.body;
views.body=()=>{const f=`<svg viewBox="0 0 300 380" width="100%">${FIG}${POS.map(([k,l])=>{const[a,b,y,right]=SPOT[k];return`<path d="M${a} ${y}H${b}" stroke="var(--acc)" stroke-width="3" stroke-dasharray="5 4"/><text x="${right?222:58}" y="${y+4}" text-anchor="${right?'start':'end'}" font-size="12" fill="var(--ink)">${l}</text>`}).join('')}</svg>`;
return body3().replace(fig(),f).replace('<h2>Évolution',advice()+needs()+'<h2>Évolution')};
const GROUPS=['Pectoraux','Dos','Épaules','Biceps','Triceps','Quadriceps','Ischios','Fessiers','Mollets','Abdos'];
const muscles=n=>{n=n.toLowerCase();const R=[[/mollet/,'Mollets'],[/leg curl|jambe/,'Ischios','Fessiers'],[/extension leg/,'Quadriceps'],[/squat|presse à|fentes/,'Quadriceps','Fessiers'],[/triceps/,'Triceps'],[/curl/,'Biceps'],[/face pull|oiseaux|lat[ée]rale/,'Épaules','Dos'],[/militaire|[ée]paule/,'Épaules','Triceps'],[/fly|deck/,'Pectoraux','Épaules'],[/d[ée]velopp|pec|dips|pompe/,'Pectoraux','Triceps','Épaules'],[/tirage|rowing|traction/,'Dos','Biceps'],[/crunch|gainage/,'Abdos']];const m=R.find(r=>r[0].test(n));return m?m.slice(1):['Abdos']};
// [groupe, x, y, rx, ry] : face à gauche, dos à droite
const MAP=[['Épaules',42,58,10,9],['Épaules',98,58,10,9],['Pectoraux',57,66,13,9],['Pectoraux',83,66,13,9],['Biceps',34,84,7,15],['Biceps',106,84,7,15],['Abdos',70,100,13,22],['Quadriceps',56,160,11,30],['Quadriceps',84,160,11,30],['Dos',220,80,26,28],['Épaules',192,58,10,9],['Épaules',248,58,10,9],['Triceps',184,84,7,15],['Triceps',256,84,7,15],['Fessiers',208,126,12,11],['Fessiers',232,126,12,11],['Ischios',206,164,11,26],['Ischios',234,164,11,26],['Mollets',206,218,9,22],['Mollets',234,218,9,22],['Mollets',56,218,7,22],['Mollets',84,218,7,22]];
function mmap(names){const a=names.map(muscles),P=a.map(m=>m[0]),Q=a.flatMap(m=>m.slice(1));
return`<svg viewBox="0 0 280 250" width="100%">${[70,220].map(x=>`<circle cx="${x}" cy="28" r="14" fill="var(--card)" stroke="var(--ink)"/>`).join('')}${MAP.map(([g,x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="var(--ink)" fill="${P.includes(g)?'var(--acc)':Q.includes(g)?'#c99a2e':'var(--card)'}"/>`).join('')}</svg><small>Rouge ou accent : muscles principaux (${[...new Set(P)].join(', ')}). Ocre : secondaires.</small>`}
function score(){const t=iso(new Date()),done=S.ex.filter(e=>e.logs.some(l=>l.d===t));if(!done.length)return'';
const v=l=>l.sets.reduce((a,s)=>a+(s[0]||1)*s[1],0);let full=0,up=0;
done.forEach(e=>{const i=e.logs.map(l=>l.d).lastIndexOf(t),l=e.logs[i],p=e.logs[i-1];full+=Math.min(1,l.sets.length/e.sets);up+=!p?.5:v(l)>v(p)?1:v(l)===v(p)?.5:0});
const s=Math.round(40*full/done.length+35*up/done.length+25*Math.min(1,done.length/5));
return`<div class="sheet"><h2>Score du jour : ${s} / 100</h2><small>Séries terminées 40 pts, progression 35 pts, nombre d’exercices 25 pts (5 ou plus).</small>${mmap(done.map(e=>e.n))}</div>`}
const clock=()=>{const el=(acc+(run?Date.now()-run:0))/1000,s=Math.ceil(goal?Math.max(0,goal-el):Math.floor(el)),a=(goal?goal-s:el)*6;
return`<svg viewBox="0 0 100 100" width="130"><circle cx="50" cy="50" r="46" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/>${[...Array(12)].map((_,i)=>`<path d="M50 8v6" stroke="var(--ink)" transform="rotate(${i*30} 50 50)"/>`).join('')}<path d="M50 50V14" stroke="var(--acc)" stroke-width="2" transform="rotate(${a} 50 50)"/><text x="50" y="74" text-anchor="middle" font-size="16" fill="var(--ink)">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</text></svg>`};
function chrono(sec){goal=sec;acc=0;run=Date.now();paint()}
function paint(){const c=document.getElementById('clk');if(c)c.innerHTML=clock()}
setInterval(()=>{if(run){paint();if(goal&&acc+Date.now()-run>=goal*1000){run=0;acc=goal*1000;paint();navigator.vibrate?.(200)}}},250);
const sport3=views.sport;
views.sport=()=>{let h=sport3().replace('<p id="tm" aria-live="polite"></p>','');
const top=`<div style="text-align:center"><div id="clk">${clock()}</div><button data-w="go">Démarrer / pause</button> <button data-w="zero">Chrono à zéro</button></div>`;
if(kind!=='Mes exercices')return h.replace(/<p><button data-y="start" data-i="(\d+)"/g,(m,i)=>mmap(PROG[i].x.map(x=>x[0]))+m)+top;
return h.replace('<h2>Nouvel',score()+(seance?mmap(seance):'')+`<h2>Exercices par muscle</h2>${GROUPS.map(g=>`<details><summary>${g}</summary>${NAMES.map((n,i)=>muscles(n)[0]===g?`<div class="row hab"><span class="g">${esc(n)}</span><button data-w="exo" data-i="${i}">${S.ex.some(e=>e.n===n)?'✓':'Ajouter'}</button></div>`:'').join('')}</details>`).join('')}<h2>Nouvel`).replace('</h1>','</h1>'+top)};
const VERSES=[['Je puis tout par celui qui me fortifie.','Philippiens 4.13'],['L’Éternel est mon berger : je ne manquerai de rien.','Psaume 23.1'],['Recommande à l’Éternel tes œuvres, et tes projets réussiront.','Proverbes 16.3'],['Ne nous lassons pas de faire le bien ; car nous moissonnerons au temps convenable, si nous ne nous relâchons pas.','Galates 6.9'],['À chaque jour suffit sa peine.','Matthieu 6.34']];
const TIPS=['Un petit pas fait aujourd’hui vaut mieux qu’un grand plan remis à demain.','Commencez par la tâche que vous repoussez.','La régularité compte plus que l’intensité.','Préparez ce soir ce qui facilitera demain.','Un jour manqué n’efface pas vos progrès : reprenez.','Notez une chose réussie avant de dormir.'];
const PT={w:'Perte de poids',e:'Épargne'};
function plan(p){const n=p.m,start=at(p.d),months=Math.max(0,(Date.now()-start)/2629800000),last=S.body.filter(b=>b.w).at(-1);
const steps=[...Array(n)].map((_,i)=>{const d=new Date(start);d.setDate(1);d.setMonth(d.getMonth()+i);const v=p.t==='w'?(p.from-p.q*(i+1)/n).toFixed(1)+' kg':Math.round(p.q/n*(i+1))+' € cumulés';return`<small>${d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})} : ${v}</small>`}).join('');
let st;if(p.t==='w'){const now=last?.w||p.from,lost=p.from-now,exp=p.q*Math.min(1,months/n);
st=`${(p.q/n).toFixed(1)} kg par mois. Perdu : ${lost.toFixed(1)} sur ${p.q} kg. `+(p.q/(n*4.35)>p.from*.01?'Rythme très rapide : allongez la durée.':months<.25?'Trop tôt pour juger.':lost>=exp*.8?'Vous êtes sur la bonne voie ✓':`En retard. ${lost>0?'À ce rythme, il faudrait '+Math.ceil(p.q*months/lost)+' mois au total.':'Revoyez la cible ou la durée.'}`)}
else{const left=Math.max(0,p.q-p.saved),r=Math.max(1,Math.ceil(n-months));st=`Placé : ${p.saved} sur ${p.q} €. À mettre de côté : ${Math.ceil(left/r)} € par mois sur ${r} mois. `+(p.saved>=p.q*Math.floor(months)/n?'Sur la bonne voie ✓':'En retard sur le plan.')}
return`<div class="sheet"><h2>${esc(p.n)}</h2><p>${st}</p><details><summary>Découpage mensuel</summary>${steps}</details>${p.t==='e'?`${inp('s'+p.id,'Total déjà placé (€)','number')}<button data-w="saved" data-i="${p.id}">Mettre à jour</button> `:''}<button data-w="pdel" data-i="${p.id}">Supprimer</button></div>`}
const goals3=views.goals;
views.goals=()=>goals3()+`<h2>Objectifs chiffrés</h2>${S.plans.map(plan).join('')}${inp('pn','Nom, par exemple : perdre 5 kg')}<select id="pt"><option value="w">${PT.w}</option><option value="e">${PT.e}</option></select>${inp('pq','Quantité (kg ou €)','number')}${inp('pm','Durée en mois','number')}<button data-w="padd">Découper</button>`;
const r4=render;
render=()=>{r4();
if(view==='day'){const d=Math.floor(at(iso(day(off)))/864e5),t=S.read==='Bible'?VERSES[d%VERSES.length]:S.read==='Dev perso'?[TIPS[d%TIPS.length]]:null;
$.insertAdjacentHTML('afterbegin',(S.pro.name?`<p>Bonjour ${esc(S.pro.name)}</p>`:'')+(t?`<div class="sheet"><p><i>${t[0]}</i></p>${t[1]?`<small>${t[1]}, Louis Segond 1910</small>`:''}</div>`:''));
$.insertAdjacentHTML('beforeend',`<p><button data-w="edit">${edit?'Terminer':'Gérer mes objectifs'}</button></p>`);
if(edit)$.insertAdjacentHTML('beforeend',S.habits.map(h=>`<div class="row hab"><span class="g">${esc(h.name)}</span><button data-d="${h.id}">Supprimer</button></div>`).join(''))}
if(view==='set'){const h=[...$.querySelectorAll('h2')].find(e=>e.textContent==='Mes objectifs');if(h){while(h.nextElementSibling?.matches('.row.hab'))h.nextElementSibling.remove();h.remove()}
const P=S.pro,o=(k,l,v)=>`<label>${l}<input data-u="${k}" type="${k==='name'?'text':'number'}" value="${esc(v)}"></label>`,s=(k,l,opts)=>`<label>${l}<select data-u="${k}">${opts.map(([v,t])=>`<option value="${v}" ${String(k==='read'?S.read:P[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
$.querySelector('h1').insertAdjacentHTML('afterend',`<h2>Mon profil</h2>${o('name','Prénom',P.name)}${s('sex','Genre',[['H','Homme'],['F','Femme']])}${o('age','Âge',P.age)}${o('h','Taille (cm)',P.h)}${o('w','Poids (kg), si aucune pesée',P.w)}${s('act','Activité',[[1.2,'Sédentaire'],[1.45,'Modérée'],[1.65,'Élevée']])}${needs()}<h2>Lecture du jour</h2>${s('read','Contenu',[['Bible','Bible'],['Dev perso','Développement personnel'],['Aucune','Aucune']])}`)}
if(view==='agenda')$.querySelectorAll('[data-x="vdel"]').forEach(b=>{const e=S.events.find(v=>v.id===b.dataset.i),g=b.parentElement.querySelector('.g')||b.parentElement;g.prepend({'Séance de sport':'🏋️ ','Repas':'🍽️ ','Complément':'💊 '}[e.type]||'✅ ')});
if(view==='agenda')$.querySelectorAll('#ty option').forEach(o=>{if(o.textContent==='Autre')o.textContent='Tâche'})};
const scale=(id,k)=>{const el=x=>document.getElementById('f_'+x),v=x=>+el(x).value||0;if(k==='k'){const old=4*v('p')+4*v('c')+9*v('f');if(old)for(const x of'pcf')el(x).value=+(v(x)*v('k')/old).toFixed(1)}else el('k').value=Math.round(4*v('p')+4*v('c')+9*v('f'))};
document.addEventListener('change',e=>{const t=e.target,{u,m,i}=t.dataset;
if(t.id.startsWith('f_')&&'kpcf'.includes(t.id.slice(2)))scale(t.id,t.id.slice(2));
if(m==='goal'&&'kpcf'.includes(i)){const G=S.goals,k=4*G.p+4*G.c+9*G.f;if(i==='k'&&k)for(const x of'pcf')G[x]=Math.round(G[x]*G.k/k);else G.k=4*G.p+4*G.c+9*G.f;save();document.querySelectorAll('[data-m="goal"]').forEach(x=>x.value=G[x.dataset.i])}
if(u){if(u==='read')S.read=t.value;else S.pro[u]=u==='name'||u==='sex'?t.value:+t.value;S.h=S.pro.h;save();render()}});
document.addEventListener('click',e=>{const y=e.target.closest('[data-y="start"],[data-x]');
if(y?.dataset.x==='choose')document.getElementById('fu').checked=found[y.dataset.i].nova_group===4;
if(y?.dataset.x==='madd'){const a=S.meals[sel]?.at(-1);if(a){a.gi=V('fig');a.u=document.getElementById('fu').checked?1:0}}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const{w,i}=b.dataset;
if(w==='go'){if(run){acc+=Date.now()-run;run=0}else{if(goal&&acc>=goal*1000)acc=0;run=Date.now()}return paint()}
if(w==='zero'){goal=acc=run=0;return paint()}
if(w==='edit')edit=!edit;
else if(w==='use'){const t=V('slot');(S.meals[sel]||=[]).push(...recipes()[i].L.map(x=>({...x,t})))}
else if(w==='ring'){if(!N('rg'))return;const n=V('rn');draft.push(item(V('ri'),N('rg')));render();document.getElementById('rn').value=n;return}
else if(w==='rsave'){if(!V('rn'))return alert('Donnez un nom à la recette.');S.rec.push({n:V('rn'),L:draft});draft=[];S.diet='Mes recettes'}
else if(w==='rdel'){if(confirm('Supprimer cette recette ?'))S.rec.splice(i-1,1)}
else if(w==='fsave'){if(!V('fn'))return;S.foods[V('fn')]=[N('f_p'),N('f_c'),N('f_f'),N('f_fi'),N('f_s'),document.getElementById('fu').checked?1:0,V('fig')]}
else if(w==='apply'){const G=S.goals,k=+i,p=Math.round((need().w)*1.8),f=Math.round(k*.28/9);Object.assign(G,{k,p,f,c:Math.round((k-4*p-9*f)/4)})}
else if(w==='exo'){const n=NAMES[i];if(!S.ex.some(v=>v.n===n))S.ex.push({id:uid(),n,sets:3,rest:90,logs:[]})}
else if(w==='padd'){const t=V('pt'),q=N('pq'),m=Math.round(N('pm')),from=need()?.w||+S.body.filter(x=>x.w).at(-1)?.w;if(!V('pn')||q<=0||m<1||m>60)return alert('Indiquez un nom, une quantité et une durée de 1 à 60 mois.');if(t==='w'&&!from)return alert('Ajoutez d’abord une pesée.');S.plans.push({id:uid(),n:V('pn'),t,q,m,from,saved:0,d:iso(new Date())})}
else if(w==='saved'){S.plans.find(p=>p.id===i).saved=N('s'+i)}
else if(w==='pdel'){if(confirm('Supprimer cet objectif ?'))S.plans=S.plans.filter(p=>p.id!==i)}
save();render()});
render();
