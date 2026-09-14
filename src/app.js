import { macroGroups, groupsById, pdfUrl } from './content.js';
import { icon } from './icons.js';
const $ = selector => document.querySelector(selector);
const escape = text => text.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const map = $('#map');
const detail = $('#detail');
const mobile = matchMedia('(max-width: 760px)');
let selected = null;
let opener = null;
let closeTimer;
map.innerHTML = macroGroups.map((macro, index) => `<section class="macro macro-${macro.id}" aria-labelledby="macro-${macro.id}"><h2 id="macro-${macro.id}" lang="es"><span class="macro-number" aria-hidden="true">0${index + 1}</span>${macro.name}</h2><div class="modules">${macro.groups.map(id => {
  const g = groupsById[id];
  return `<button class="module ${g.color}" data-group="${id}" aria-expanded="false" aria-controls="detail"><span class="module-icon">${icon(g.icon)}</span><span class="module-text"><span class="module-title" lang="es">${g.name}</span><span class="preview" lang="es">${g.preview.map(escape).join('<br>')}</span></span></button>`;
}).join('')}</div></section>`).join('');
$('#cheat-sheet').innerHTML = macroGroups.map(macro => `<section class="sheet-group"><h2 lang="es">${macro.name}</h2><dl>${macro.groups.map(id => {
 const g = groupsById[id];
 return `<div class="sheet-row"><dt lang="es">${g.name}</dt><dd><span class="sheet-triggers" lang="es">${g.triggers.map(escape).join(' · ')}</span>${g.essential ? `<span class="sheet-note">${escape(g.essential)}</span>` : ''}</dd></div>`;
}).join('')}</dl></section>`).join('');
function syncModal() {
 const isModal = mobile.matches && selected !== null;
 detail.setAttribute('aria-modal', String(isModal));
 $('#backdrop').hidden = !isModal;
 $('main').inert = isModal;
 $('.site-header').inert = isModal;
 document.body.classList.toggle('modal-open', isModal);
}
function openDetail(id, button) {
 clearTimeout(closeTimer);
 selected = id;
 opener = button;
 const g = groupsById[id];
 document.querySelectorAll('[data-group]').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.group === id)));
 $('#detail-content').innerHTML = `<div class="detail-heading"><span class="detail-icon ${g.color}">${icon(g.icon)}</span><h2 id="detail-title" lang="es">${g.name}</h2></div><section class="detail-section triggers"><h3>Common triggers / structures</h3><ul lang="es">${g.triggers.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></section>${g.pattern ? `<section class="detail-section pattern"><h3>Pattern</h3><p>${escape(g.pattern)}</p></section>` : ''}<section class="detail-section examples"><h3>Examples</h3><ul lang="es">${g.examples.map(e=>`<li>${escape(e)}</li>`).join('')}</ul></section>${g.note ? `<section class="detail-section note"><h3><span aria-hidden="true">ⓘ</span> Note</h3><p>${escape(g.note)}</p></section>` : ''}`;
 detail.hidden = false;
 detail.classList.remove('closing');
 document.body.classList.add('detail-open');
 syncModal();
 detail.scrollTop = 0;
 $('#close-detail').focus({preventScroll: true});
}
function closeDetail(restore = true) {
 if (!selected) return;
 selected = null;
 detail.classList.add('closing');
 document.body.classList.remove('detail-open');
 document.querySelectorAll('[data-group]').forEach(b => b.setAttribute('aria-expanded', 'false'));
 syncModal();
 if (restore && opener) opener.focus({preventScroll: true});
 closeTimer = setTimeout(() => {detail.hidden = true; detail.classList.remove('closing');}, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
}
map.addEventListener('click', event => {const button = event.target.closest('[data-group]'); if(button) openDetail(button.dataset.group, button);});
$('#close-detail').addEventListener('click', () => closeDetail());
$('#backdrop').addEventListener('click', () => closeDetail());
document.addEventListener('keydown', event => {
 if (!selected) return;
 if (event.key === 'Escape') {event.preventDefault(); closeDetail();}
 if (event.key === 'Tab' && mobile.matches) { event.preventDefault(); $('#close-detail').focus(); }
});
mobile.addEventListener('change', syncModal);
function showView(view) {
 closeDetail(false);
 const isMap = view === 'map';
 $('#map-view').hidden = !isMap;
 $('#sheet-view').hidden = isMap;
 for (const name of ['map','sheet']) {
  const b = $(`#${name}-nav`);
  b.classList.toggle('active', view === name);
  if(view === name) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
 }
 window.scrollTo({top:0, behavior:'instant'});
}
$('#map-nav').addEventListener('click', () => showView('map'));
$('#sheet-nav').addEventListener('click', () => showView('sheet'));
if (pdfUrl) {
 $('#download-pdf').removeAttribute('aria-disabled');
 $('#pdf-status').textContent = 'Compact reference · PDF';
 $('#download-pdf').addEventListener('click', () => {window.location.href = pdfUrl;});
}
