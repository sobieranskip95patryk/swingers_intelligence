const SECTIONS=[
 ["home","HOME"],["intelligence","INTELLIGENCE"],["news","NEWS"],["platforms","PLATFORMS"],["clubs","CLUBS"],
 ["events","EVENTS"],["creators","CREATORS"],["trends","TRENDS"],["knowledge","KNOWLEDGE"],["community","COMMUNITY"]];
const I18N={
 pl:{adults:"Tylko dla dorosłych 18+",about:"O marce",privacy:"Prywatność",terms:"Regulamin",policy18:"Polityka 18+",contact:"Kontakt",
 hero:"Niezależny portal informacyjny i analityczny rynku swingerskiego oraz branży dla dorosłych. Publiczne informacje, źródła i weryfikacja zamiast plotek.",
 search:"Szukaj w portalu…",all:"Wszystkie statusy",latest:"Najnowsze informacje",events:"Wydarzenia",trends:"Trendy rynku",
 source:"Źródło",emptyEvents:"Brak zweryfikowanych nadchodzących wydarzeń w rejestrze. Nie publikujemy fikcyjnych terminów. Organizatorzy mogą zgłosić wydarzenie przez stronę kontaktową.",
 emptyCreators:"Brak zweryfikowanych profili zawodowych twórców w rejestrze. Nie publikujemy prywatnych danych ani niezweryfikowanych profili.",
 knowledge:"Wiedza: zgoda, prywatność, bezpieczeństwo",community:"Społeczność — etap informacyjny",
 noResults:"Brak wyników dla tego wyszukiwania.",dashboard:"Global Intelligence Dashboard",popular:"Popularne platformy",marketTrends:"Global Market Trends",knowledgeCenter:"Knowledge Center",searchLabel:"Szukaj w portalu",statusLabel:"Filtr statusu dowodowego",menu:"Menu",navLabel:"Nawigacja główna",emptyGeneric:"Ten rejestr jest jeszcze pusty. Nie publikujemy fikcyjnych danych."},
 en:{adults:"Adults only 18+",about:"About",privacy:"Privacy",terms:"Terms",policy18:"18+ Policy",contact:"Contact",
 hero:"Independent information and analysis portal for the swingers market and the adult industry. Public information, sources and verification instead of gossip.",
 search:"Search the portal…",all:"All statuses",latest:"Latest information",events:"Events",trends:"Market trends",
 source:"Source",emptyEvents:"No verified upcoming events in the register. We do not publish fictional dates. Organizers can submit an event via the contact page.",
 emptyCreators:"No verified professional creator profiles in the register. We do not publish private data or unverified profiles.",
 knowledge:"Knowledge: consent, privacy, safety",community:"Community — information stage",
 noResults:"No results for this search.",dashboard:"Global Intelligence Dashboard",popular:"Popular platforms",marketTrends:"Global Market Trends",knowledgeCenter:"Knowledge Center",searchLabel:"Search the portal",statusLabel:"Evidence status filter",menu:"Menu",navLabel:"Main navigation",emptyGeneric:"This register is still empty. We do not publish fictional data."}};
let lang=localStorage.getItem("si-lang")||"pl";
let DATA={news:[],platforms:[],clubs:[],events:[],creators:[],trends:[],sources:[]};
const $=s=>document.querySelector(s);
function t(k){return I18N[lang][k]||k}
function esc(s){return String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function card(r){return `<div class="card"><span class="tag">${esc(r.category.toUpperCase())}</span>
 <h3>${esc(r["title_"+lang]||r.title_pl)}</h3><p>${esc(r["description_"+lang]||r.description_pl)}</p>
 <p class="meta">${esc(r.country)} · ${esc(r.date)} · <span class="status ${esc((r.evidence_status||r.status))}">${esc((r.evidence_status||r.status))}</span></p>
 <a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">${t("source")} ↗</a></div>`}
function grid(list){return list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="empty">${t("noResults")}</div>`}
function published(list){return (list||[]).filter(r=>r.publication_status==="PUBLISHED")}
function allRecords(){return published([...DATA.news,...DATA.platforms,...DATA.clubs,...DATA.events,...DATA.creators,...DATA.trends])}
function searchBox(){return `<div class="search"><label class="sr" for="q">${t("searchLabel")}</label><input id="q" type="search" aria-label="${t("searchLabel")}" placeholder="${t("search")}">
 <label class="sr" for="status">${t("statusLabel")}</label><select id="status" aria-label="${t("statusLabel")}"><option value="">${t("all")}</option><option>VERIFIED</option><option>UNVERIFIED</option><option>INFERENCE</option><option>PARTIAL</option><option>CONFLICTED</option></select></div>
 <div id="results"></div>`}
function bindSearch(scope){const q=$("#q"),st=$("#status"),box=$("#results");if(!q)return;
 const run=()=>{const needle=q.value.toLowerCase();const list=scope.filter(r=>
  (!st.value||(r.evidence_status||r.status)===st.value)&&
  JSON.stringify(r).toLowerCase().includes(needle));box.innerHTML=grid(list)};
 q.addEventListener("input",run);st.addEventListener("change",run);run()}
const PAGES={
 about:{pl:`<h1>O marce</h1><p>SWINGERS INTELLIGENCE™ to niezależna marka informacyjno-analityczna należąca do META-GENIUSZ™. Opisujemy publiczny rynek swingerski, platformy, wydarzenia, twórców 18+, trendy i wiedzę o bezpieczeństwie.</p><p>Zasady: tylko publiczne informacje, każde twierdzenie ze źródłem i statusem weryfikacji, bez prywatnych dossier i identyfikowania osób.</p>`,
 en:`<h1>About</h1><p>SWINGERS INTELLIGENCE™ is an independent information and analysis brand owned by META-GENIUSZ™. We cover the public swingers market, platforms, events, 18+ creators, trends and safety knowledge.</p><p>Rules: public information only, every claim with a source and verification status, no private dossiers and no identifying people.</p>`},
 privacy:{pl:`<h1>Prywatność</h1><p>Portal FOUNDATION 001 nie zakłada kont i nie zbiera danych osobowych. Język interfejsu zapisuje się lokalnie w przeglądarce. Linki zewnętrzne prowadzą do serwisów o własnych politykach prywatności.</p><p>Zgłoszenia usunięcia treści: przez stronę kontaktową. Dane przetwarzamy zgodnie z RODO.</p>`,
 en:`<h1>Privacy</h1><p>The FOUNDATION 001 portal has no accounts and collects no personal data. The interface language is stored locally in your browser. External links lead to services with their own privacy policies.</p><p>Content removal requests: via the contact page. We process data in line with GDPR.</p>`},
 terms:{pl:`<h1>Regulamin</h1><p>Portal ma charakter informacyjny i jest przeznaczony wyłącznie dla osób pełnoletnich. Treści pochodzą ze źródeł publicznych i mają status weryfikacji. Nie jesteśmy serwisem randkowym ani organizatorem wydarzeń.</p><p>Zabronione jest wykorzystywanie portalu do nękania, ujawniania prywatnych danych i działań niezgodnych z prawem.</p>`,
 en:`<h1>Terms</h1><p>The portal is informational and intended for adults only. Content comes from public sources and carries a verification status. We are not a dating service or an event organizer.</p><p>Using the portal for harassment, disclosing private data or unlawful activity is prohibited.</p>`},
 policy18:{pl:`<h1>Polityka 18+</h1><p>Portal jest przeznaczony wyłącznie dla osób, które ukończyły 18 lat. Nie publikujemy treści erotycznych ani materiałów wymagających weryfikacji wieku.</p><p>Sam przycisk „Mam 18 lat” nie jest weryfikacją wieku, dlatego przed uruchomieniem funkcji społecznościowych wdrożymy osobny projekt bezpieczeństwa i rzeczywistej weryfikacji.</p>`,
 en:`<h1>18+ Policy</h1><p>The portal is intended only for people aged 18 or over. We publish no erotic content and no material requiring age verification.</p><p>An “I am 18” button is not age verification, so before launching community features we will implement a separate safety and real verification project.</p>`},
 contact:{pl:`<h1>Kontakt</h1><p>Zgłoszenia wydarzeń, sprostowania i wnioski o usunięcie treści przyjmujemy przez repozytorium projektu:</p><p><a class="btn" href="https://github.com/sobieranskip95patryk/swingers_intelligence/issues" target="_blank" rel="noopener noreferrer">Zgłoś przez GitHub Issues</a></p>`,
 en:`<h1>Contact</h1><p>Event submissions, corrections and content removal requests are accepted via the project repository:</p><p><a class="btn" href="https://github.com/sobieranskip95patryk/swingers_intelligence/issues" target="_blank" rel="noopener noreferrer">Submit via GitHub Issues</a></p>`},
 knowledge:{pl:`<h1>Wiedza: zgoda, prywatność, bezpieczeństwo</h1><p><strong>Zgoda</strong> jest dobrowolna, świadoma i odwoływalna w każdej chwili. Brak sprzeciwu nie jest zgodą.</p><p><strong>Prywatność:</strong> nie publikuj zdjęć innych osób bez ich zgody, uważaj na metadane zdjęć i fałszywe profile.</p><p><strong>Bezpieczeństwo:</strong> pierwsze spotkanie w miejscu publicznym, poinformuj zaufaną osobę, nigdy nie wysyłaj pieniędzy osobom poznanym w sieci.</p>`,
 en:`<h1>Knowledge: consent, privacy, safety</h1><p><strong>Consent</strong> is voluntary, informed and revocable at any time. Silence is not consent.</p><p><strong>Privacy:</strong> never publish photos of others without their consent, watch photo metadata and fake profiles.</p><p><strong>Safety:</strong> meet first in a public place, tell a trusted person, never send money to people met online.</p>`},
 community:{pl:`<h1>Społeczność — etap informacyjny</h1><p>COMMUNITY w FOUNDATION 001 jest sekcją informacyjną, bez kont i wiadomości użytkowników.</p><p>Konta dorosłych użytkowników, profile i moderacja powstaną dopiero w etapie COMMUNITY 004, po osobnym projekcie bezpieczeństwa, ochrony danych i rzeczywistej weryfikacji wieku.</p>`,
 en:`<h1>Community — information stage</h1><p>COMMUNITY in FOUNDATION 001 is an information section, with no accounts or user messages.</p><p>Adult user accounts, profiles and moderation will come only in the COMMUNITY 004 stage, after a separate safety, data protection and real age verification project.</p>`}};
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 document.querySelectorAll(".lang button").forEach(b=>{b.classList.toggle("on",b.dataset.lang===lang);b.setAttribute("aria-pressed",b.dataset.lang===lang)});$("#menuBtn").setAttribute("aria-label",t("menu"));$("#nav").setAttribute("aria-label",t("navLabel"));
 const route=(location.hash.replace("#/","")||"home").split("?")[0];
 $("#nav").innerHTML=SECTIONS.map(([id,name])=>`<a href="#/${id}" class="${route===id?"active":""}">${name}</a>`).join("");
 const app=$("#app");
 if(PAGES[route]){app.innerHTML=`<article class="page">${PAGES[route][lang]}</article>`;return}
 if(route==="home"||route==="intelligence"){
  app.innerHTML=`<section class="hero"><img src="${window.SI_LOGO||'assets/images/logo/logo.png'}" alt="SWINGERS INTELLIGENCE™">
   <div><span class="badge">18+ · GLOBAL · INDEPENDENT</span></div>
   <h1>SWINGERS <em>INTELLIGENCE™</em></h1><p><strong>GLOBAL ADULT INTELLIGENCE NETWORK</strong></p><p>${t("hero")}</p></section>
   ${searchBox()}
   <h2 class="section">${t("dashboard")}</h2>
   <h2 class="section">${t("latest")}</h2>${grid(published(DATA.news))}
   <h2 class="section">${t("popular")}</h2>${grid(published(DATA.platforms))}
   <h2 class="section">${t("events")}</h2>${published(DATA.events).length?grid(published(DATA.events)):`<div class="empty">${t("emptyEvents")}</div>`}
   <h2 class="section">${t("marketTrends")}</h2>${grid(published(DATA.trends))}
   <h2 class="section">${t("knowledgeCenter")}</h2><div class="empty">${t("knowledge")} — <a href="#/knowledge">KNOWLEDGE</a></div>`;
  bindSearch(allRecords());return}
 const map={"news":published(DATA.news),"platforms":published(DATA.platforms),"clubs":published(DATA.clubs),"events":published(DATA.events),"creators":published(DATA.creators),"trends":published(DATA.trends)};
 const name=(SECTIONS.find(s=>s[0]===route)||[])[1]||route;
 let body="";
 if(route==="events"&&!published(DATA.events).length)body=`<div class="empty">${t("emptyEvents")}</div>`;
 else if(route==="creators"&&!published(DATA.creators).length)body=`<div class="empty">${t("emptyCreators")}</div>`;
 else body=searchBox()+(map[route]&&!map[route].length?`<div class="empty">${t("emptyGeneric")}</div>`:"");
 app.innerHTML=`<h2 class="section">${name}</h2>${body}`;
 if(map[route])bindSearch(map[route]);
}
async function load(){
 for(const name of ["news","platforms","clubs","events","creators","trends","sources"]){
  try{const r=await fetch("data/"+name+".json");DATA[name]=await r.json()}catch(e){DATA[name]=[]}}
 render()}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{
 lang=b.dataset.lang;localStorage.setItem("si-lang",lang);render()}));
$("#menuBtn").addEventListener("click",()=>{const open=$("#nav").classList.toggle("open");$("#menuBtn").setAttribute("aria-expanded",open)});
$("#nav").addEventListener("click",()=>{$("#nav").classList.remove("open");$("#menuBtn").setAttribute("aria-expanded","false")});
window.addEventListener("hashchange",render);
document.querySelector(".brand img").src=window.SI_LOGO||"assets/images/logo/logo.png";
load();
