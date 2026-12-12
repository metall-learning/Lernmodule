/* Tabellenbuch-Aufgaben: gemeinsamer Baustein für die Rallye-Seite und die Fächer.
   Die Seite wird erst nach dem Lösen genannt. Vorher gibt es nur das Stichwort fürs Sachwortverzeichnis. */
(function(){
const TASKS=[
{id:'reib1',f:['lf4'],t:'Reibung',q:'Eine Stahlplatte liegt trocken auf einem Stahltisch. Wie groß ist die Haftreibungszahl µ₀?',s:['Reibungszahlen'],a:0.25,u:'',tol:0.001,hint:'Zeile Stahl auf Stahl, Spalte trocken, Haftreibung.',p:39,e:'µ₀ = 0,25 (Gleitreibung µ = 0,15).'},
{id:'reib2',f:['lf4'],t:'Reibung',q:'Ein Lager: Gusseisen auf Cu-Sn-Legierung, geschmiert. Wie groß ist die Gleitreibungszahl µ?',s:['Reibungszahlen'],a:0.10,u:'',tol:0.001,hint:'Gleitreibung, Spalte geschmiert.',p:39,e:'µ = 0,10 (Haftreibung µ₀ = 0,16).'},
{id:'reib3',f:['lf4'],t:'Reibung',q:'Ein Gummiriemen liegt auf einer Gusseisen-Scheibe. Wie groß ist die Haftreibungszahl µ₀?',s:['Reibungszahlen'],a:0.50,u:'',tol:0.001,hint:'Paarung Gummi auf Gusseisen.',p:39,e:'µ₀ = 0,50 (Gleitreibung µ = 0,45).'},
{id:'tol1',f:['lf2'],t:'Toleranzen',q:'Wie groß ist die Grundtoleranz IT7 für das Nennmaß 40 mm?',s:['Grundtoleranzen','ISO-Toleranzen'],a:25,u:'µm',tol:0,hint:'Nennmaßbereich über 30 bis 50 mm, Spalte IT7.',p:90,e:'IT7 = 25 µm für über 30 bis 50 mm.'},
{id:'tol2',f:['lf2'],t:'Toleranzen',q:'Wie groß ist die Grundtoleranz IT6 für eine Welle Ø 25 mm?',s:['Grundtoleranzen','ISO-Toleranzen'],a:13,u:'µm',tol:0,hint:'Nennmaßbereich über 18 bis 30 mm.',p:90,e:'IT6 = 13 µm für über 18 bis 30 mm.'},
{id:'tol3',f:['lf2'],t:'Toleranzen',q:'Welle Ø 25 g6: Wie groß ist das obere Abmaß es (Grundabmaß g)?',s:['Grundabmaße','Wellen, Grundabmaße'],a:-7,u:'µm',tol:0,hint:'Grundabmaße für Wellen, Buchstabe g, Bereich 18 bis 30 mm. Vorzeichen nicht vergessen.',p:91,e:'es = −7 µm. Mit IT6 = 13 µm wird ei = −20 µm.'},
{id:'tol4',f:['lf2','tz'],t:'Toleranzen',q:'Allgemeintoleranz ISO 2768-m: Welches Grenzabmaß (±) gilt für ein Längenmaß von 40 mm?',s:['Allgemeintoleranzen'],a:0.3,u:'mm',tol:0.001,hint:'Toleranzklasse m (mittel), Bereich über 30 bis 120 mm.',p:98,e:'± 0,3 mm.'},
{id:'tol5',f:['lf2','tz'],t:'Toleranzen',q:'Allgemeintoleranz ISO 2768-f: Welches Grenzabmaß (±) gilt für 20 mm?',s:['Allgemeintoleranzen'],a:0.1,u:'mm',tol:0.001,hint:'Toleranzklasse f (fein), Bereich über 6 bis 30 mm.',p:98,e:'± 0,1 mm.'},
{id:'wst1',f:['lf1'],t:'Werkstoffe',q:'Bis zu welcher Dichte zählt ein Metall als Leichtmetall?',s:['Leichtmetalle','Periodensystem'],a:5,u:'kg/dm³',tol:0,hint:'Die Grenze steht beim Periodensystem der Elemente.',p:134,e:'Leichtmetalle bis 5 kg/dm³, darüber Schwermetalle.'},
{id:'wst2',f:['lf1'],t:'Werkstoffe',q:'Wie groß ist die Dichte von Aluminium?',s:['Dichte','Stoffwerte'],a:2.7,u:'kg/dm³',tol:0.05,hint:'Tabelle mit den Stoffwerten fester Stoffe.',e:'Aluminium: 2,7 kg/dm³.'},
{id:'wst3',f:['lf1'],t:'Werkstoffe',q:'Wie groß ist die Dichte von Kupfer?',s:['Dichte','Stoffwerte'],a:8.96,u:'kg/dm³',tol:0.06,hint:'Tabelle mit den Stoffwerten fester Stoffe.',e:'Kupfer: 8,96 kg/dm³ (gerundet 8,9).'},
{id:'fest1',f:['lf3'],t:'Festigkeit',q:'Welche Streckgrenze Re hat C45+N bei einem Durchmesser bis 16 mm?',s:['Vergütungsstähle'],a:340,u:'N/mm²',tol:0,hint:'Zustand +N (normalgeglüht), Spalte d ≤ 16 mm.',p:150,e:'Re = 340 N/mm².'},
{id:'fest2',f:['lf3','lf1'],t:'Festigkeit',q:'Welche Mindest-Streckgrenze Re hat S235JR bei einer Dicke bis 16 mm?',s:['Baustähle','Unlegierte Baustähle'],a:235,u:'N/mm²',tol:0,hint:'Die Zahl im Kurznamen verrät es schon. Prüfe es trotzdem in der Tabelle.',e:'Re = 235 N/mm². Die Zahl im Namen ist die Mindest-Streckgrenze.'},
{id:'gew1',f:['lf3','fachpraxis'],t:'Gewinde',q:'Welche Steigung P hat ein Regelgewinde M10?',s:['Gewinde, metrisches ISO-','Metrisches ISO-Gewinde'],a:1.5,u:'mm',tol:0.001,hint:'Regelgewinde, Zeile M10.',e:'P = 1,5 mm.'},
{id:'gew2',f:['lf3','fachpraxis'],t:'Gewinde',q:'Mit welchem Bohrer bohrst du das Kernloch für ein Gewinde M10?',s:['Kernlochdurchmesser','Gewindekernloch'],a:8.5,u:'mm',tol:0.001,hint:'Faustregel zum Prüfen: Kernloch ≈ d − P.',e:'Ø 8,5 mm (10 − 1,5).'},
{id:'gew3',f:['lf3','fachpraxis'],t:'Gewinde',q:'Welche Steigung P hat ein Regelgewinde M8?',s:['Gewinde, metrisches ISO-','Metrisches ISO-Gewinde'],a:1.25,u:'mm',tol:0.001,hint:'Regelgewinde, Zeile M8.',e:'P = 1,25 mm, Kernloch Ø 6,8 mm.'},
{id:'bieg1',f:['fachpraxis','lf1'],t:'Biegen',q:'Ein Blech s = 1 mm wird mit r = 1 mm um 90° gebogen. Wie groß ist der Ausgleichswert v?',s:['Ausgleichswert','Zuschnittermittlung'],a:1.9,u:'mm',tol:0.001,hint:'Tabelle für den Biegewinkel 90°, Zeile r = 1, Spalte s = 1.',p:329,e:'v = 1,9 mm.'},
{id:'tz1',f:['tz'],t:'Zeichnen',q:'Wie lang ist die lange Seite eines Blatts DIN A3?',s:['Papierformate','Blattgrößen'],a:420,u:'mm',tol:0,hint:'Reihe A, beschnittenes Blatt.',p:67,e:'A3 = 297 × 420 mm.'},
{id:'tz2',f:['tz'],t:'Zeichnen',q:'Unter welchem Winkel zur Waagerechten werden bei der isometrischen Projektion Breite und Tiefe gezeichnet?',s:['Isometrische Projektion','Axonometrie'],a:30,u:'°',tol:0,hint:'Räumliche Darstellung, Isometrie.',e:'30° nach beiden Seiten, Seitenverhältnis 1 : 1 : 1.'}
];
const FN={lf1:'LF 1',lf2:'LF 2',lf3:'LF 3',lf4:'LF 4',fachpraxis:'Fachpraxis',tz:'TZ'};
const BAD=[['tb-finder','Tabellenbuch-Finder','10 Aufgaben richtig',10],['tb-profi','Tabellenbuch-Profi','alle Aufgaben richtig',TASKS.length]];
const ls={g(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const name=()=>{try{return localStorage.getItem('lf4-name')||''}catch(e){return ''}};
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const de=n=>n.toLocaleString('de-DE',{maximumFractionDigits:3});
const done=()=>ls.g('tb-done','{}');
function check(){const n=Object.keys(done()).length,b=ls.g('tb-badges','{}');let neu=null;
 BAD.forEach(([k,,,min])=>{if(n>=min&&!b[k]){b[k]=Object.assign({d:today()},name()?{n:name()}:{});neu=k}});ls.s('tb-badges',b);return neu}
function parse(v){v=String(v).trim().replace(/\s/g,'').replace('−','-').replace('±','').replace(',','.');if(v===''||isNaN(+v))return null;return +v}
function card(t){const ok=done()[t.id];
 return `<div class="card tbtask${ok?' tbok':''}" data-id="${t.id}">
 <div class="tbhead"><span class="tag">${esc(t.t)}</span>${t.f.map(f=>`<span class="tag">${FN[f]}</span>`).join('')}${ok?'<span class="tag got">gelöst</span>':''}</div>
 <h3>${esc(t.q)}</h3>
 <p class="tbkey">🔎 Suche im <b>Sachwortverzeichnis</b> nach: ${t.s.map(s=>`<b class="kw">${esc(s)}</b>`).join(' oder ')}</p>
 <div class="tbrow"><input inputmode="decimal" aria-label="Deine Antwort" placeholder="Antwort"><span class="tbu">${esc(t.u)}</span><button class="btn tbcheck" type="button">Prüfen</button></div>
 <div class="tbfb" aria-live="polite">${ok?sol(t):''}</div>
 <button class="tbhint" type="button">💡 Tipp anzeigen</button></div>`}
function sol(t){return `<div class="box"><b>✅ ${esc(t.e)}</b>${t.p?`<br><span class="note">Fundstelle: Tabellenbuch Metall, 50. Auflage, S. ${t.p}.</span>`:''}</div>`}
function bind(root,onChange){
 root.querySelectorAll('.tbtask').forEach(el=>{const t=TASKS.find(x=>x.id===el.dataset.id);let tries=0;const inp=el.querySelector('input'),fb=el.querySelector('.tbfb');
  const go=()=>{const v=parse(inp.value);if(v===null){fb.innerHTML='<p class="note">Gib eine Zahl ein, zum Beispiel 0,25.</p>';return}
   if(Math.abs(v-t.a)<=t.tol+1e-9){const d=done();d[t.id]=1;ls.s('tb-done',d);const nb=check();fb.innerHTML=sol(t)+(nb?`<div class="box p"><b>🏅 Neues Abzeichen: ${esc(BAD.find(b=>b[0]===nb)[1])}</b></div>`:'');el.classList.add('tbok');onChange&&onChange()}
   else{tries++;fb.innerHTML=`<p class="note">❌ Noch nicht. ${tries>=2?`<button class="tbshow" type="button">Lösung zeigen</button>`:'Schau noch einmal genau in die Zeile und die Spalte.'}</p>`;
    const sb=fb.querySelector('.tbshow');if(sb)sb.onclick=()=>{fb.innerHTML=sol(t).replace('✅','👀')+'<p class="note">Zählt nicht als gelöst. Versuch es später noch einmal ohne Hilfe.</p>'}}};
  el.querySelector('.tbcheck').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
  el.querySelector('.tbhint').onclick=e=>{e.target.outerHTML=`<p class="note tbhinttxt">💡 ${esc(t.hint)}</p>`}})}
const CSS=`.tbgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.tbtask{display:flex;flex-direction:column;gap:10px}.tbtask::before{content:"📘";display:block;font-size:36px;line-height:1}.tbtask.tbok::before{content:"✅"}
.tbtask h3{font-size:19px!important;line-height:1.35}.tbhead{display:flex;flex-wrap:wrap;gap:6px}.tbhead .tag::before{content:none!important}
.tbkey{margin:0}.kw{color:#38bdf8;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:1px 8px;white-space:nowrap}
.tbrow{display:flex;gap:8px;align-items:center}.tbrow input{flex:1;min-width:0;padding:11px 12px;font-size:17px}.tbu{color:#94a3b8;min-width:2ch}
.tbtask .btn.tbcheck{width:auto;margin:0}.tbtask .btn.tbcheck::after{content:none}
.tbhint,.tbshow{background:none;border:0;color:#94a3b8;text-decoration:underline;cursor:pointer;padding:4px 0;font:inherit;text-align:left}
.tbok .tbrow,.tbok .tbhint,.tbok .tbhinttxt{display:none}.tbfb .box{margin:0}.tbfb p{margin:0}`;
function style(){if(!document.getElementById('tbcss')){const s=document.createElement('style');s.id='tbcss';s.textContent=CSS;document.head.appendChild(s)}}
window.TB={TASKS,BAD,FN,card,bind,done,style,check,name,today,esc,ls};
/* In den Fächern: Abschnitt auf der Startseite einfügen */
const fach=document.body&&document.body.dataset.fach;
if(fach&&fach!=='hub'&&fach!=='tabellenbuch'){
 const mine=TASKS.filter(t=>t.f.includes(fach));if(!mine.length)return;style();
 const app=document.getElementById('app');if(!app)return;
 const add=()=>{if(!app.querySelector('.hero')||app.querySelector('#tbsec'))return;
  const sec=document.createElement('section');sec.className='sec';sec.id='tbsec';
  sec.innerHTML=`<div class="wrap"><h2>📘 Tabellenbuch-Aufgaben</h2><p class="lead">Such die Werte selbst im Tabellenbuch. Die Seite steht nicht dabei, nur das Stichwort fürs Sachwortverzeichnis. Alle Aufgaben aus allen Fächern findest du in der <a href="../tabellenbuch/">Tabellenbuch-Rallye</a>.</p><div class="tbgrid">${mine.map(card).join('')}</div></div>`;
  const abz=app.querySelector('#abz');abz?app.insertBefore(sec,abz):app.appendChild(sec);bind(sec)};
 new MutationObserver(add).observe(app,{childList:true});add();
}
})();
