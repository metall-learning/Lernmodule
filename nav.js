/* Gemeinsames Menü: ausklappbare Seitenleiste für alle Seiten */
(function(){
const S={"lf1": {"t": "Fertigung mit handgeführten Werkzeugen", "s": "LF 1", "e": "🔩", "top": [["einteilung", "Einteilung der Werkstoffe"], ["dichte", "Masse und Dichte"], ["eigenschaften", "Werkstoffeigenschaften"], ["kerbschlag", "Kerbschlagbiegeversuch"]]}, "lf2": {"t": "Fertigen mit Maschinen", "s": "LF 2", "e": "📏", "top": [["pruefen", "Prüfen: Messen und Lehren"], ["messfehler", "Messfehler und Messmittelfähigkeit"], ["toleranzen", "Toleranzen"], ["winkel", "Winkel"]]}, "lf3": {"t": "Bauelemente", "s": "LF 3", "e": "⚙️", "top": [["mathe1", "Mathe: Rechnen und Brüche"], ["mathe2", "Mathe: Einheiten, Potenzen und Formeln"], ["wirkprinzip", "Fertigungsverfahren und Wirkprinzipien"], ["loesbarkeit", "Lösbarkeit und Beweglichkeit"], ["scherfestigkeit", "Scherfestigkeit"]]}, "lf4": {"t": "Instandhaltung", "s": "LF 4", "e": "🛠️", "top": [["din31051", "Grundmaßnahmen der Instandhaltung"], ["schmierstoffe", "Schmierstoffe"], ["reibung", "Reibung"], ["verschleiss", "Verschleiß und Drehzahl"]]}, "fachpraxis": {"t": "Fachpraxis", "s": "Fachpraxis", "e": "🔧", "top": [["messschieber", "Der Messschieber"], ["zeichnung", "Technische Zeichnungen lesen"], ["lok", "Projekt Modell-Dampflok"]]}, "tz": {"t": "Technisches Zeichnen", "s": "Techn. Zeichnen", "e": "📐", "top": [["grundlagen", "Technische Kommunikation"], ["blatt", "Blatt, Schriftfeld und Maßstab"], ["linien", "Linienarten"], ["ansichten", "3-Tafel-Ansicht"], ["raeumlich", "Räumliche Darstellung"], ["bemassung", "Bemaßung"]]}, "deutsch": {"t": "Deutsch", "s": "Deutsch", "e": "📚", "top": [["warum", "Warum Deutsch an der Berufsschule?"], ["markieren", "Texte markieren"], ["operatoren", "Operatoren"], ["zusammenfassen", "Fachtexte zusammenfassen"]]}, "ethik": {"t": "Ethik", "s": "Ethik", "e": "🤝", "top": [["ethik", "Ethik und Moral"], ["rta", "Respekt, Toleranz und Akzeptanz"], ["feedback", "Kommunikations- und Feedbackregeln"], ["feste", "Feste und Traditionen"]]}, "pug": {"t": "Politik und Gesellschaft", "s": "PuG", "e": "🏛️", "top": [["dual", "Das duale Ausbildungssystem"], ["vertrag", "Der Ausbildungsvertrag"], ["bbig", "Rechte und Pflichten (BBiG)"], ["jarbschg", "Jugendarbeitsschutzgesetz"]]}},GR=[["Lernfelder", ["lf1", "lf2", "lf3", "lf4"]], ["Praxis und Zeichnen", ["fachpraxis", "tz"]], ["Allgemeinbildung", ["deutsch", "ethik", "pug"]]];
const X=[['lesen/','📖','Nur lesen'],['tabellenbuch/','📘','Tabellenbuch-Rallye'],['lernstand/','📊','Mein Lernstand'],['app/','📲','Als App installieren']];
const body=document.body,fach=body.dataset.fach||'',base=fach==='hub'?'':'../';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const here=f=>f===fach;
function fachBlock(f){const d=S[f],cur=here(f),h=cur?'':base+f+'/';
 return `<details class="mn-f"${cur?' open':''}><summary><span class="mn-e">${d.e}</span><span>${esc(d.t)}</span></summary><ul>
 <li><a href="${h}#start">Übersicht</a></li>${d.top.map(([id,t])=>`<li><a href="${h}#${id}">${esc(t)}</a></li>`).join('')}
 <li class="mn-sep"><a href="${h}#spiele">🎮 Spiele</a></li><li><a href="${h}#pruefung">📝 Prüfung</a></li><li><a href="${h}#abzeichen">🏅 Abzeichen</a></li></ul></details>`}
const drawer=document.createElement('div');drawer.className='mn';drawer.id='mn';drawer.setAttribute('aria-hidden','true');
drawer.innerHTML=`<div class="mn-bg" data-close></div><nav class="mn-p" aria-label="Hauptmenü"><div class="mn-h"><a class="mn-home" href="${base}">🏠 Startseite</a><button class="mn-x" type="button" data-close aria-label="Menü schließen">✕</button></div>
<ul class="mn-x2 mn-top"><li><a href="${base}info/"${fach==='info'?' aria-current="page"':''}><span class="mn-e">ℹ️</span>So funktioniert’s</a></li></ul>
${GR.map(([g,l])=>`<p class="mn-g">${g}</p>${l.map(fachBlock).join('')}`).join('')}
<p class="mn-g">Extras</p><ul class="mn-x2">${X.map(([u,e,t])=>`<li><a href="${base}${u}"${fach+'/'===u?' aria-current="page"':''}><span class="mn-e">${e}</span>${t}</a></li>`).join('')}</ul>
<p class="mn-foot"><a href="${base}impressum/">Impressum und Datenschutz</a></p></nav>`;
body.appendChild(drawer);
let hdr=document.querySelector('header.top .wrap');
if(!hdr){const h=document.createElement('header');h.className='top';h.innerHTML=`<div class="wrap"><a class="logo" href="${base}"><i></i>Lernmodule</a></div>`;body.insertBefore(h,body.firstChild);hdr=h.querySelector('.wrap')}
const cur=S[fach]?S[fach].s:({lesen:'Nur lesen',tabellenbuch:'Tabellenbuch-Rallye',lernstand:'Mein Lernstand',app:'App installieren',info:'So funktioniert’s',impressum:'Impressum'})[fach]||'';
if(cur){const t=document.createElement('span');t.className='mn-cur';t.textContent=cur;hdr.querySelector('.logo').after(t)}
const btn=document.createElement('button');btn.type='button';btn.className='mn-btn';btn.setAttribute('aria-controls','mn');btn.setAttribute('aria-expanded','false');btn.innerHTML='<span class="mn-ic" aria-hidden="true"><i></i><i></i><i></i></span>Menü';
hdr.appendChild(btn);
const open=o=>{drawer.classList.toggle('on',o);drawer.setAttribute('aria-hidden',!o);btn.setAttribute('aria-expanded',o);body.classList.toggle('mn-lock',o);if(o){mark();const a=drawer.querySelector('[aria-current="page"]')||drawer.querySelector('.mn-home');a&&a.focus()}else btn.focus()};
btn.onclick=()=>open(true);
drawer.addEventListener('click',e=>{if(e.target.closest('[data-close]'))open(false);else if(e.target.closest('a'))setTimeout(()=>open(false),0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('on'))open(false)});
function mark(){const h=location.hash||'#start';drawer.querySelectorAll('a').forEach(a=>a.removeAttribute('aria-current'));
 if(S[fach]){const a=[...drawer.querySelectorAll('details[open] a')].find(a=>a.getAttribute('href')===h);if(a)a.setAttribute('aria-current','page')}
 else{const a=[...drawer.querySelectorAll('.mn-x2 a')].find(a=>a.getAttribute('href')===base+fach+'/');if(a)a.setAttribute('aria-current','page')}}
window.addEventListener('hashchange',mark);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',()=>navigator.serviceWorker.register(base+'sw.js').catch(()=>{}))}
})();
