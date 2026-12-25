import {macroGroups,groupsById,pdfUrl} from './content.js';
import {icon} from './icons.js';
import {guide,notes,match,normalize,rows,moods,times,sequence} from './guide.js?v=2.2';

const $ = id => document.getElementById(id);
const dialog = $('detail');
const search = $('query');
let lang = 0;
try { lang = Number(localStorage.getItem('stm-lang') === 'es'); } catch {}
const tr = (en,es) => lang ? es : en;
let sheet = false;
let current = null;
let opener;
let presenting = false;
let reveal = 1;
let concealed = false;
const visible = () => macroGroups.flatMap(m=>m.groups).filter(id=>match(id,search.value));
const link = id => '#' + (sheet ? 'sheet/' : '') + id;
const macroFor = id => macroGroups.find(m=>m.groups.includes(id));
const pill = kind => `<span class="pill ${kind}">${moods[kind][lang]}</span>`;

function explanation(g) {
  const note = notes[g.id]?.[lang];
  const extra = note ? `<br><strong>${tr('Note','Nota')}.</strong> ${note}` : '';
  return guide[g.id].rule[lang] + extra;
}

function expressions(g) {
  return rows(g,lang).map(([title,items])=>`<div class="row"><b>${title}</b>
    <div lang="es">${items.map(t=>`<span>${t}</span>`).join('')}</div></div>`).join('');
}

function preview(g) {
  const q = normalize(search.value);
  if (!q) return g.id==='possibility' ? ['puede que','quizá','tal vez'] : g.preview;
  const phrases = [...g.preview,...rows(g,lang).flatMap(r=>r[1])];
  const exact = phrases.filter(t=>normalize(t)===q);
  if (exact.length) return [exact[0]];
  const matches = phrases.filter(t=>normalize(t).includes(q));
  return matches.length ? [...new Set(matches)].slice(0,3) : g.preview;
}

function previewKind(g, phrases) {
  if (g.id==='possibility' || g.id==='time' || g.id==='evaluations') {
    const labels = rows(g,lang).filter(([,items]) =>
      items.some(item => phrases.includes(item))).map(([label])=>label);
    if (labels.length===1) return '<span class="pill">'+labels[0]+'</span>';
    if (g.id==='possibility') return '<span class="pill">'+tr('Varies by expression','Según la expresión')+'</span>';
  }
  if (g.id==='condition' && phrases.includes('si')) return pill('context');
  return pill(guide[g.id].kind);
}

function renderMap() {
  document.documentElement.lang = tr('en','es');
  document.querySelector('.skip-link').textContent = tr('Skip to content','Saltar al contenido');
  $('en').setAttribute('aria-pressed',String(!lang));
  $('es').setAttribute('aria-pressed',String(!!lang));
  $('map-nav').textContent = tr('Map','Mapa');
  $('sheet-nav').textContent = tr('Cheat Sheet','Guía rápida');
  for(const view of ['map','sheet']) $(view+'-nav').setAttribute('aria-current',view===(sheet?'sheet':'map')?'page':'false');
  document.querySelector('h1').textContent = sheet ? $('sheet-nav').textContent : tr('Subjunctive Trigger Map','Mapa del subjuntivo');
  $('subtitle').textContent = sheet ? tr('Select a heading to see examples.','Selecciona un título para ver ejemplos.') :
    tr('Explore by meaning or search for an expression.','Explora por intención o busca una expresión.');
  search.placeholder = tr('Try “aunque”, “me pidió que”, “even if”…','Prueba “aunque”, “me pidió que”, “tal vez”…');
  search.setAttribute('aria-label',tr('Search expressions','Buscar expresiones'));
  $('clear').hidden = !search.value;
  $('clear').setAttribute('aria-label',tr('Clear search','Borrar búsqueda'));
  $('pdf').hidden = !sheet;
  $('pdf').href = pdfUrl;
  $('pdf').textContent = tr('Download PDF ↓','Descargar PDF ↓');
  const ids = visible();
  $('count').textContent = search.value ? (ids.length ?
    tr(`${ids.length} of 17 groups`,`${ids.length} de 17 grupos`) :
    tr('No matches. Try a shorter expression.','Sin resultados. Prueba una expresión más corta.')) : '';
  $('results').className = sheet ? 'sheet' : 'map';
  $('results').innerHTML = macroGroups.map((m,i)=>{
    const subset = m.groups.filter(id=>ids.includes(id));
    if(!subset.length) return '';
    return `<section class="${m.id}"><h2 lang="es"><span>0${i+1}</span> ${m.name}</h2><div class="grid" style="--n:${subset.length}">` +
      subset.map(id=>{
        const g = groupsById[id], a = guide[id];
        const title = `<span class="heading" lang="es">${icon(g.icon)}${g.name}</span>`;
        const attrs = `href="${link(id)}" data-topic="${id}" aria-haspopup="dialog"`;
        if(sheet) return `<article><a ${attrs}>${title}</a><div>${expressions(g)}<p>${explanation(g)}</p></div></article>`;
        const phrases = preview(g);
        return `<a class="card"  ${attrs}>${title}<span class="preview" lang="es">${phrases.map(p=>`<span>${p}</span>`).join(' · ')}</span>${previewKind(g,phrases)}</a>`;
      }).join('') + '</div></section>';
  }).join('');
}

// Only authored strings are rendered as markup. Search input and URL values
// select existing topics and are never inserted into HTML.
function example(e, index, extra=false) {
  const form = e.text.match(/\*([^*]+)\*/)[1];
  const description = [e.verb,moods[e.mood][lang],times[e.tense][lang],e.person].filter(Boolean).join(' · ');
  const hide = presenting && concealed;
  const text = e.text.replace(/\[(.*?)\]/,'<strong>$1</strong>').replace(/\*[^*]+\*/,
    `<button class="verb" aria-expanded="false" ${hide?'disabled':''}>${hide?'_____':form}</button>`);
  return `<div class="example ${e.mood}" ${presenting&&!extra&&index>=reveal?'hidden':''}>
    <div class="caption">${pill(e.mood)} ${extra ? times[e.tense][lang] : e.label[lang]}</div>
    <p lang="es">${text}</p><div class="analysis" hidden>${description}</div></div>`;
}

function renderDetail() {
  const g=groupsById[current], a=guide[current];
  dialog.className=macroFor(current).id+(presenting?' presenting':'');
  $('present').textContent=presenting?tr('Exit presentation','Salir de presentación'):tr('Present','Presentar');
  $('copy').textContent=tr('Copy link','Copiar enlace');
  $('language').textContent=tr('ES','EN');
  $('close').setAttribute('aria-label',tr('Close','Cerrar'));
  const shown = a.examples.map(e=>normalize(e.text));
  const more = g.examples.map(s=>s.replace(/ [(][a-z]+[)]$/,'')).filter(s=>!shown.includes(normalize(s)));
  const archive = !presenting && more.length ? `<details><summary>${tr('More examples','Más ejemplos')}</summary>
    <ul lang="es">${more.map(s=>`<li>${s}</li>`).join('')}</ul></details>` : '';
  const controls = presenting ? `<div class="controls">
    <button data-action="next" ${reveal>=a.examples.length?'disabled':''}>${tr('Next example','Otro ejemplo')}</button>
    <button data-action="all">${tr('Show all','Ver todos')}</button>
    <button data-action="hide">${concealed?tr('Reveal verbs','Mostrar verbos'):tr('Hide verbs','Ocultar verbos')}</button>
    <button data-action="restart">${tr('Restart','Reiniciar')}</button></div>` : '';
  const sequenceBlock = ['desires','influence','emotions','doubt','purpose','evaluations','time','possibility'].includes(current) ?
    `<details><summary>${tr('Tense sequence with esperar','Concordancia temporal con esperar')}</summary>
      ${sequence.map((e,i)=>example(e,i,true)).join('')}</details>` : '';
  $('content').innerHTML=`<h2 id="detail-title" lang="es">${icon(g.icon)}${g.name}</h2>
    <p class="rule">${explanation(g)}</p>${controls}
    <div class="pairs">${a.examples.map((e,i)=>example(e,i)).join('')}</div>
    <small>${tr('Select an underlined verb for its analysis.','Selecciona un verbo subrayado para ver su análisis.')}</small>
    <details ${presenting?'':'open'}><summary>${tr('Expressions & structures','Expresiones y estructuras')}</summary>${expressions(g)}</details>
    ${archive}${sequenceBlock}
    <h3>${tr('Related topics','Temas relacionados')}</h3>
    <div class="related" lang="es">${a.related.map(id=>`<a href="${link(id)}">${groupsById[id].name} →</a>`).join('')}</div>`;
}

function route() {
  const hash=location.hash.slice(1);
  const nextSheet = hash==='sheet'||hash.startsWith('sheet/');
  const id = nextSheet ? hash.slice(6) : hash;
  if(sheet!==nextSheet) {
    sheet=nextSheet;
    renderMap();
    window.scrollTo(0,0);
  }
  if(!Object.hasOwn(guide,id)) {
    current=null;
    presenting=false;
    if(dialog.open) dialog.close();
    if(opener && hash!=='main') opener.focus({preventScroll:true});
    opener=null;
    return;
  }
  if(!match(id,search.value)) { search.value=''; renderMap(); }
  if(!dialog.open) opener=document.querySelector(`[data-topic="${id}"]`);
  current=id;
  reveal=1;
  concealed=false;
  renderDetail();
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('close').focus({preventScroll:true});
}
function closeDetail() {
  history.replaceState(null,'',sheet?'#sheet':location.pathname+location.search);
  route();
}
function language(value) {
  lang=value;
  try {localStorage.setItem('stm-lang',tr('en','es'));} catch {}
  renderMap();
  if(current) {
    opener=document.querySelector(`[data-topic="${current}"]`);
    renderDetail();
  }
}
$('map-nav').onclick=()=>location.hash='map';
$('sheet-nav').onclick=()=>location.hash='sheet';
$('en').onclick=()=>language(0);
$('es').onclick=()=>language(1);
$('language').onclick=()=>language(1-lang);
search.oninput=renderMap;
$('clear').onclick=()=>{search.value='';renderMap();search.focus();};
$('close').onclick=closeDetail;
dialog.oncancel=e=>{e.preventDefault();closeDetail();};
dialog.onclick=e=>{
  if(e.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) closeDetail();
};
$('present').onclick=()=>{
  presenting=!presenting;
  reveal=1;
  concealed=false;
  renderDetail();
  dialog.scrollTop=0;
};
$('copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText(location.href);
    $('copy').textContent=tr('Copied!','¡Copiado!');
  } catch { window.prompt(tr('Copy this link','Copia el enlace'),location.href); }
};
$('content').onclick=e=>{
  const b=e.target.closest('button');
  if(!b) return;
  if(b.classList.contains('verb')) {
    const note=b.closest('.example').querySelector('.analysis');
    note.hidden=!note.hidden;
    b.setAttribute('aria-expanded',String(!note.hidden));
    return;
  }
  const action=b.dataset.action;
  if(action==='next') reveal++;
  if(action==='all') reveal=guide[current].examples.length;
  if(action==='hide') concealed=!concealed;
  if(action==='restart') reveal=1;
  renderDetail();
  const replacement=document.querySelector(`[data-action="${action}"]`);
  (replacement.disabled?$('present'):replacement).focus({preventScroll:true});
};
window.addEventListener('hashchange',route);
renderMap();
route();
