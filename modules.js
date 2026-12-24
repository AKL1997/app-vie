S.meals||={};S.goals||={k:2200,p:150,c:230,f:70,fi:30,s:50};S.body||=[];S.ex||=[];S.events||=[];S.obj||=[];S.h||=180;
const MAC={k:'Calories (kcal)',p:'Protéines (g)',c:'Glucides (g)',f:'Lipides (g)',fi:'Fibres (g)',s:'Sucres (g)'};
const OFF={k:'energy-kcal_100g',p:'proteins_100g',c:'carbohydrates_100g',f:'fat_100g',fi:'fiber_100g',s:'sugars_100g'};
const CATS=['Sport & bien-être','Finance','Dév. perso','Apprentissage','Divers'];
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const at=s=>new Date(s+'T12:00');
const V=id=>document.getElementById(id).value.trim();
const N=id=>+V(id).replace(',','.')||0;
const uid=()=>habit('').id;
let sel=iso(new Date()),found=[],month0=0,mode='m',timer;
const monday=d=>{const x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const inp=(id,ph,type='text',v='')=>`<input id="${id}" type="${type}" ${type==='number'?'inputmode="decimal" step="any"':''} placeholder="${ph}" aria-label="${ph}" value="${v}">`;
const btn=(x,label,i='')=>`<button data-x="${x}" data-i="${i}">${label}</button>`;
const nav2=()=>`<div class="row">${btn('d-','‹')}<div class="g" style="text-align:center">${at(sel).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</div>${btn('d+','›')}</div>`;
function line(a,label){if(!a.length)return'';const mn=Math.min(...a),r=Math.max(...a)-mn||1;
return`<small>${label} : ${a[0]} → ${a.at(-1)}</small><svg viewBox="-4 -4 308 68" width="100%"><polyline fill="none" stroke="var(--acc)" stroke-width="2" points="${a.map((v,i)=>`${a.length>1?i*300/(a.length-1):150},${60-(v-mn)*60/r}`).join(' ')}"/></svg>`}
const POS=[['neck','Cou',62],['chest','Poitrine',100],['arm','Bras',122],['waist','Taille',160],['hips','Hanches',190],['thigh','Cuisse',236],['calf','Mollet',316]];
const avatar=()=>`<svg viewBox="0 0 300 380" width="100%" role="img" aria-label="Silhouette musclée et points de mesure" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round">
<circle cx="150" cy="30" r="21"/><path d="M139 49V64L106 76Q82 78 78 105L68 150 57 205 71 209 90 160 103 125 119 168 112 205 108 260 118 300 112 362H134L142 300 146 240 150 215 154 240 158 300 166 362H188L182 300 192 260 188 205 181 168 197 125 210 160 229 209 243 205 232 150 222 105Q218 78 194 76L161 64V49Z"/>
<path fill="none" d="M112 98Q130 118 148 102M188 98Q170 118 152 102M150 90V188M135 134H165M135 150H165M137 166H163"/>
${POS.map(([k,l,y],i)=>`<path stroke="var(--acc)" stroke-dasharray="4 3" d="M${i%2?212:88} ${y}H${i%2?150:150}"/><text x="${i%2?214:86}" y="${y+4}" text-anchor="${i%2?'start':'end'}" fill="var(--ink)" stroke="none" font-size="12">${l}</text>`).join('')}</svg>`;
const views={
meals(){const L=S.meals[sel]||[],sum=a=>Object.fromEntries(Object.keys(MAC).map(m=>[m,Math.round(a.reduce((t,x)=>t+x[m]*x.g/100,0))]));
const t=sum(L),w=[...Array(7)].map((_,i)=>S.meals[iso(add(monday(at(sel)),i))]||[]),n=w.filter(a=>a.length).length||1,wt=sum(w.flat());
return`<h1>Repas</h1>${nav2()}<div class="sheet">${Object.entries(MAC).map(([m,l])=>`<div class="hab">${l} : ${t[m]} / ${S.goals[m]}<small>Moyenne de la semaine : ${Math.round(wt[m]/n)}</small><progress max="${S.goals[m]||1}" value="${t[m]}" style="width:100%;accent-color:var(--acc)"></progress></div>`).join('')}</div>
${L.map((x,i)=>`<div class="row hab"><span class="g">${esc(x.n)}<small>${x.g} g</small></span>${btn('mdel','Retirer',i)}</div>`).join('')}
<h2>Chercher un aliment</h2>${inp('q','Nom ou code-barres')}${btn('search','Chercher')}<div id="res"></div>
<h2>Aliment (valeurs pour 100 g)</h2>${inp('fn','Nom')}${Object.entries(MAC).map(([m,l])=>inp('f_'+m,l,'number')).join('')}${inp('fg','Quantité mangée (g)','number')}${btn('madd','Ajouter au jour')}
<small>Source de la recherche : Open Food Facts. Vérifiez les valeurs, une donnée absente apparaît à 0.</small>
<details><summary>Mes cibles journalières</summary>${Object.entries(MAC).map(([m,l])=>`<label>${l}<input type="number" data-m="goal" data-i="${m}" value="${S.goals[m]}"></label>`).join('')}</details>`},
body(){const B=S.body,last=B.at(-1)||{};return`<h1>Corps</h1>${avatar()}${line(B.map(b=>b.w).filter(Boolean),'Poids (kg)')}${line(B.map(b=>b.bf).filter(Boolean),'Taux de gras (%)')}
<h2>Prise de la semaine</h2>${inp('bd','Date','date',sel)}${inp('w','Poids (kg)','number')}${inp('bf','Taux de gras (%), vide = estimation','number')}<label>Votre taille (cm)<input type="number" data-m="h" value="${S.h}"></label>
${POS.map(([k,l])=>inp(k,l+' (cm)'+(last[k]?', dernier : '+last[k]:''),'number')).join('')}${btn('badd','Enregistrer')}
${B.slice().reverse().map(b=>`<div class="row hab"><span class="g">${b.d}<small>${b.w||'?'} kg, ${b.bf||'?'} %<br>${POS.filter(p=>b[p[0]]).map(p=>p[1]+' '+b[p[0]]).join(', ')}</small></span>${btn('bdel','Retirer',b.d)}</div>`).join('')}`},
sport(){return`<h1>Sport</h1><p id="tm" aria-live="polite"></p>${S.ex.map(e=>{const vol=l=>l.sets.reduce((t,s)=>t+s[0]*s[1],0),a=e.logs.at(-1);
return`<div class="sheet"><h2>${esc(e.n)}</h2><small>${e.sets} séries, repos ${e.rest} s</small>${line(e.logs.map(vol),'Volume (kg × reps)')}${e.logs.slice(-3).reverse().map(l=>`<small>${l.d} : ${l.sets.map(s=>s.join(' kg × ')).join(', ')}</small>`).join('')}
${[...Array(e.sets)].map((_,i)=>`<div class="row">${inp(`k${e.id}_${i}`,'kg','number',a?.sets[i]?.[0]??'')}${inp(`r${e.id}_${i}`,'reps','number')}</div>`).join('')}
<p>${btn('slog','Enregistrer la séance',e.id)} ${btn('rest','Lancer le repos',e.rest)} ${btn('edel','Supprimer',e.id)}</p></div>`}).join('')}
<h2>Nouvel exercice</h2>${inp('en','Nom de l’exercice')}${inp('es','Nombre de séries','number')}${inp('er','Repos en secondes','number')}${btn('eadd','Créer')}`},
agenda(){const s=at(sel),first=new Date(s.getFullYear(),s.getMonth(),1,12),g=monday(first);
const on=d=>S.events.filter(e=>e.d===iso(d)||(e.rep&&e.d<=iso(d)&&(e.rep==='DAILY'||at(e.d).getDay()===d.getDay()))).sort((a,b)=>a.time.localeCompare(b.time));
return`<h1>${s.toLocaleDateString('fr-FR',{month:'long'})}</h1><div class="row">${btn('m-','Mois précédent')}${btn('m+','Mois suivant')}</div><div class="cal">${[...'LMMJVSD'].map(x=>`<span>${x}</span>`).join('')}${[...Array(42)].map((_,i)=>{const d=add(g,i);return`<button data-x="pick" data-i="${iso(d)}" style="opacity:${d.getMonth()===s.getMonth()?1:.35};${iso(d)===sel?'border-color:var(--acc)':''}">${d.getDate()}${on(d).length?'•':''}</button>`}).join('')}</div>
${nav2()}${on(s).map(e=>`<div class="row hab"><span class="g">${e.time} ${esc(e.title)}<small>${e.type}</small></span>${btn('ics','Calendrier',e.id)}${btn('vdel','Retirer',e.id)}</div>`).join('')}
<h2>Programmer</h2><select id="ty"><option>Séance de sport</option><option>Repas</option><option>Complément</option><option>Autre</option></select>${inp('ti','Titre')}${inp('th','Heure','time','12:00')}<select id="rp"><option value="">Une fois</option><option value="DAILY">Chaque jour</option><option value="WEEKLY">Chaque semaine</option></select>${btn('vadd','Ajouter')}`},
goals(){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+month0);const k=mode==='m'?iso(d).slice(0,7):iso(d).slice(0,4);
return`<h1>Objectifs</h1><div class="row">${btn('mode','Mensuel','m')}${btn('mode','Annuel','y')}</div><div class="row">${btn('o-','‹')}<div class="g" style="text-align:center">${mode==='m'?d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):k}</div>${btn('o+','›')}</div>
${CATS.map((c,ci)=>{const L=S.obj.filter(o=>o.k===k&&o.c===ci);return`<div class="sheet"><h2>${c}</h2><small>${L.filter(o=>o.ok).length} / ${L.length} atteints</small>${L.map(o=>`<div class="row hab"><button data-x="otog" data-i="${o.id}" aria-pressed="${o.ok}">${o.ok?'✓':'○'}</button><span class="g">${esc(o.t)}</span>${btn('odel','×',o.id)}</div>`).join('')}<div class="row">${inp('o'+ci,'Ajouter un objectif')}${btn('oadd','+',ci+'|'+k)}</div></div>`}).join('')}`}};
const base=render;
render=()=>{base();document.querySelectorAll('nav button,#gear').forEach(b=>b.toggleAttribute('aria-current',b.dataset.v===view));
if(views[view])$.innerHTML=views[view]();
else if(view==='day'){const m=monday(day(off)),now=at(iso(new Date()));
$.insertAdjacentHTML('afterbegin',`<div class="cal">${[...Array(7)].map((_,i)=>{const d=add(m,i),n=Math.round((at(iso(d))-now)/864e5);return`<button data-x="week" data-i="${n}" ${n>0?'disabled':''} style="${n===off?'border-color:var(--acc)':''}">${'LMMJVSD'[i]}<small>${n>0?'·':S.habits.filter(h=>ok(h,d)).length+'/'+S.habits.length}</small></button>`}).join('')}</div>`)}};
function ics(e){const t=e.d.replace(/-/g,'')+'T'+e.time.replace(':','')+'00';
const f=new File([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//App vie//FR','BEGIN:VEVENT','UID:'+e.id+'@appvie','DTSTAMP:'+t,'DTSTART:'+t,'DURATION:PT1H','SUMMARY:'+e.title.replace(/[\\;,]/g,'\\$&'),...(e.rep?['RRULE:FREQ='+e.rep]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Rappel','TRIGGER:-PT10M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')],'evenement.ics',{type:'text/calendar'});
const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}
async function search(){const q=V('q'),r=document.getElementById('res');if(!q)return;r.textContent='Recherche…';
try{const code=/^\d{8,14}$/.test(q),j=await(await fetch('https://world.openfoodfacts.org/'+(code?`api/v2/product/${q}.json`:`cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=8`))).json();
found=code?(j.product?[j.product]:[]):j.products;r.innerHTML=found.map((p,i)=>btn('choose',esc((p.product_name||'Sans nom')+' '+(p.brands||'')),i)).join('')||'Aucun résultat. Saisissez les valeurs ci-dessous.'}
catch(e){r.textContent='Recherche indisponible. Réessayez, ou saisissez les valeurs ci-dessous.'}}
const del=(a,f)=>{const i=a.findIndex(f);if(i>=0&&confirm('Supprimer ?'))a.splice(i,1)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const{x,i}=b.dataset;
if(x==='search')return search();
if(x==='choose'){const p=found[i];document.getElementById('fn').value=p.product_name||'';for(const m in OFF)document.getElementById('f_'+m).value=+p.nutriments?.[OFF[m]]||0;return document.getElementById('fg').focus()}
if(x==='rest'){clearInterval(timer);const end=Date.now()+i*1000;timer=setInterval(()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000)),t=document.getElementById('tm');if(t){t.textContent=s?'Repos : '+s+' s':'Repos terminé';t.scrollIntoView({block:'nearest'})}if(!s)clearInterval(timer)},250);return}
if(x==='ics')return ics(S.events.find(v=>v.id===i));
if(x==='week')off=+i;
else if(x==='d-'||x==='d+')sel=iso(add(at(sel),x==='d+'?1:-1));
else if(x==='m-'||x==='m+'){const d=at(sel);d.setDate(1);d.setMonth(d.getMonth()+(x==='m+'?1:-1));sel=iso(d)}
else if(x==='pick')sel=i;
else if(x==='madd'){if(!V('fn')||!N('fg'))return alert('Indiquez un nom et une quantité.');const o={n:V('fn'),g:N('fg'),t:V('slot')};for(const m in MAC)o[m]=N('f_'+m);(S.meals[sel]||=[]).push(o)}
else if(x==='mdel')S.meals[sel].splice(+i,1);
else if(x==='badd'){const o={d:V('bd')||sel,w:N('w'),bf:N('bf')};POS.forEach(([k])=>o[k]=N(k));
if(!o.bf&&o.waist>o.neck&&o.neck)o.bf=+(495/(1.0324-.19077*Math.log10(o.waist-o.neck)+.15456*Math.log10(S.h))-450).toFixed(1);
S.body=S.body.filter(v=>v.d!==o.d).concat(o).sort((a,b)=>a.d.localeCompare(b.d))}
else if(x==='bdel')del(S.body,v=>v.d===i);
else if(x==='eadd'){if(!V('en'))return;S.ex.push({id:uid(),n:V('en'),sets:Math.min(12,Math.max(1,Math.round(N('es'))||3)),rest:N('er')||90,logs:[]})}
else if(x==='edel')del(S.ex,v=>v.id===i);
else if(x==='slog'){const ex=S.ex.find(v=>v.id===i),sets=[...Array(ex.sets)].map((_,n)=>[N(`k${i}_${n}`),N(`r${i}_${n}`)]).filter(s=>s[1]);if(!sets.length)return alert('Saisissez au moins une série.');ex.logs.push({d:iso(new Date()),sets})}
else if(x==='vadd'){if(!V('ti'))return;S.events.push({id:uid(),d:sel,time:V('th')||'12:00',type:V('ty'),title:V('ti'),rep:V('rp')})}
else if(x==='vdel')del(S.events,v=>v.id===i);
else if(x==='mode'){mode=i;month0=0}
else if(x==='o-'||x==='o+')month0+=(x==='o+'?1:-1)*(mode==='m'?1:12);
else if(x==='oadd'){const[c,k]=i.split('|');if(!V('o'+c))return;S.obj.push({id:uid(),c:+c,k,t:V('o'+c),ok:false})}
else if(x==='otog'){const o=S.obj.find(v=>v.id===i);o.ok=!o.ok}
else if(x==='odel')del(S.obj,v=>v.id===i);
save();render()});
document.addEventListener('change',e=>{const{m,i}=e.target.dataset;if(!m)return;const v=+e.target.value||0;if(m==='goal')S.goals[i]=v;else S.h=v;save()});
save();render();
