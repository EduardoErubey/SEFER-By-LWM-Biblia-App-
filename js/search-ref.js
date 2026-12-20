/* SEFER module: search-ref.js — script clásico (sin import/export) */

/* --- SEFER search-ref.js lines 1288-1732 --- */
/* =========================================================
   BÚSQUEDA POR REFERENCIA (nav) — Génesis 1:1 | 1:1-5 | 1:1,3,6
   ========================================================= */
/* dom ref hoisted */
const refSearch = document.getElementById('ref-search');
const refSearchWrap = document.getElementById('ref-search-wrap');

/** Mantiene visible el final del texto / el cursor en el buscador de versículos */
function seferScrollRefSearchCaret(){
  try{
    const el = document.getElementById('ref-search');
    if(!el) return;
    // Al final: scroll máximo a la derecha
    const atEnd = (typeof el.selectionStart === 'number')
      ? el.selectionStart >= (el.value||'').length
      : true;
    if(atEnd){
      el.scrollLeft = el.scrollWidth;
    } else if(typeof el.selectionStart === 'number'){
      // Aproximar posición del caret (ancho medio de carácter)
      const style = window.getComputedStyle(el);
      const cs = parseFloat(style.fontSize) || 12.5;
      // factor ~0.55 del font-size en UI mono/proporcional
      const approx = el.selectionStart * cs * 0.55;
      const pad = 24;
      const view = el.clientWidth;
      if(approx - pad < el.scrollLeft) el.scrollLeft = Math.max(0, approx - pad);
      else if(approx + pad > el.scrollLeft + view) el.scrollLeft = approx + pad - view;
    }
  }catch(e){}
}

const refPhAnim = document.getElementById('ref-ph-anim');

/* Placeholder animado del buscador */
const REF_PH_EXAMPLES = [
  'Buscador de versículos',
  'Génesis 1:1',
  'Juan 3:16',
  'Salmos 23:1',
  'Proverbios 3:5',
  'Romanos 8:28',
  'Filipenses 4:13',
  'Jeremías 29:11',
  'Mateo 6:33',
  'Isaías 41:10',
  '1 Corintios 13:4',
  'Josué 1:9'
];
let refPhIndex = 0;
let refPhTimer = null;
function updateRefPhVisibility(){
  if(!refSearchWrap || !refSearch) return;
  const has = !!(refSearch.value && refSearch.value.trim());
  refSearchWrap.classList.toggle('has-value', has);
}
function cycleRefPlaceholder(){
  if(!refPhAnim || !refSearch) return;
  if(document.activeElement === refSearch || (refSearch.value||'').trim()) return;
  refPhAnim.classList.add('fade');
  setTimeout(()=>{
    refPhIndex = (refPhIndex + 1) % REF_PH_EXAMPLES.length;
    refPhAnim.textContent = REF_PH_EXAMPLES[refPhIndex];
    refPhAnim.classList.remove('fade');
  }, 450);
}
function startRefPhCycle(){
  if(refPhTimer) clearInterval(refPhTimer);
  refPhTimer = setInterval(cycleRefPlaceholder, 2800);
}
if(refSearch){
  refSearch.addEventListener('focus', ()=>{
    refSearchWrap?.classList.add('focused');
  });
  refSearch.addEventListener('blur', ()=>{
    refSearchWrap?.classList.remove('focused');
    updateRefPhVisibility();
  });
  refSearch.addEventListener('input', function(){
    updateRefPhVisibility();
    seferScrollRefSearchCaret();
  });
  refSearch.addEventListener('keyup', seferScrollRefSearchCaret);
  refSearch.addEventListener('click', seferScrollRefSearchCaret);
  refSearch.addEventListener('select', seferScrollRefSearchCaret);
  updateRefPhVisibility();
  startRefPhCycle();
}

function goToRandomVerse(){
  const books = (BOOK_ORDER||[]).map(e=>e.name).filter(n=>BIBLE[n] && Object.keys(BIBLE[n]).length);
  if(!books.length){ alert('No hay libros cargados todavía.'); return; }
  const book = books[Math.floor(Math.random()*books.length)];
  const chaps = Object.keys(BIBLE[book]).filter(c=>BIBLE[book][c] && Object.keys(BIBLE[book][c]).length);
  if(!chaps.length) return;
  const chap = chaps[Math.floor(Math.random()*chaps.length)];
  /* Solo claves de versículo numéricas (evita basura o rangos) */
  const verses = Object.keys(BIBLE[book][chap]).filter(function(k){
    return /^\d+$/.test(String(k)) && (BIBLE[book][chap][k] || BIBLE[book][chap][String(k)]);
  });
  if(!verses.length) return;
  const v = String(verses[Math.floor(Math.random()*verses.length)]);
  openTestaments.add(BOOK_ORDER.find(e=>e.name===book)?.testament || 'AT');
  try{ openBooks.clear(); openBooks.add(book); }catch(e){}
  saveNavState();
  try{
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }catch(e){}
  goTo(book, chap);
  detailVerse = v;
  selectionUIActive = false;
  selectedVerses = [v];
  lastCheckedVerse = v;
  updateSelectionUI();
  renderReader();
  renderBookList();
  /* Un solo versículo en proyección; limpiar modo stack/compare residual */
  stageFromDice = true;
  stageFromSearch = false;
  try{
    if(typeof stageStackSecond !== 'undefined') stageStackSecond = null;
    if(typeof stageStackThird !== 'undefined') stageStackThird = null;
    if(typeof stageCompareOn !== 'undefined') stageCompareOn = false;
    if(typeof stageCompareData !== 'undefined') stageCompareData = null;
    var st = document.getElementById('stage');
    if(st){ st.classList.remove('stage-stack','stage-stack-2','stage-stack-3','stage-compare'); }
    var paneB = document.getElementById('stage-pane-b');
    if(paneB){ paneB.style.display = 'none'; paneB.style.visibility = ''; }
    var paneC = document.getElementById('stage-pane-c');
    if(paneC){ paneC.style.display = 'none'; }
    var tb = document.getElementById('stage-text-b');
    if(tb) tb.innerHTML = '';
    var rb = document.getElementById('stage-ref-b');
    if(rb) rb.textContent = '';
  }catch(e){}
  if(typeof openStage === 'function'){
    openStage(book, chap, [v], 'single');
  }
  try{ updateStageExtraBtns(); }catch(e){}
  try{ updateStageCompareVisibility(); }catch(e){}
  try{ if(typeof bumpAchProgress==='function') bumpAchProgress('random_1',1); }catch(e){}
}
document.getElementById('random-verse-btn')?.addEventListener('click', goToRandomVerse);

function stripAccentsNav(s){
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
}

function findBookName(query){
  const q = stripAccentsNav(query.trim());
  if(!q) return null;
  // Coincidencia exacta o que empiece igual (sin acentos)
  let best = null;
  for(const entry of BOOK_ORDER){
    const name = entry.name;
    const n = stripAccentsNav(name);
    if(n === q) return name;
    if(n.startsWith(q) && (!best || n.length < stripAccentsNav(best).length)) best = name;
  }
  // Alias frecuentes sin número (1 Samuel, etc.)
  const aliases = {
    'genesis':'Génesis','exodo':'Éxodo','levitico':'Levítico','numeros':'Números',
    'deuteronomio':'Deuteronomio','josue':'Josué','jueces':'Jueces','rut':'Rut',
    '1samuel':'1 Samuel','2samuel':'2 Samuel','1reyes':'1 Reyes','2reyes':'2 Reyes',
    '1cronicas':'1 Crónicas','2cronicas':'2 Crónicas','esdras':'Esdras','nehemias':'Nehemías',
    'ester':'Ester','job':'Job','salmos':'Salmos','salmo':'Salmos','proverbios':'Proverbios',
    'eclesiastes':'Eclesiastés','cantares':'Cantares','isaias':'Isaías','jeremias':'Jeremías',
    'lamentaciones':'Lamentaciones','ezequiel':'Ezequiel','daniel':'Daniel','oseas':'Oseas',
    'joel':'Joel','amos':'Amós','abdias':'Abdías','jonas':'Jonás','miqueas':'Miqueas',
    'nahum':'Nahúm','habacuc':'Habacuc','sofonias':'Sofonías','hageo':'Hageo',
    'zacarias':'Zacarías','malaquias':'Malaquías','mateo':'Mateo','marcos':'Marcos',
    'lucas':'Lucas','juan':'Juan','hechos':'Hechos','romanos':'Romanos',
    '1corintios':'1 Corintios','2corintios':'2 Corintios','galatas':'Gálatas','efesios':'Efesios',
    'filipenses':'Filipenses','colosenses':'Colosenses','1tesalonicenses':'1 Tesalonicenses',
    '2tesalonicenses':'2 Tesalonicenses','1timoteo':'1 Timoteo','2timoteo':'2 Timoteo',
    'tito':'Tito','filemon':'Filemón','hebreos':'Hebreos','santiago':'Santiago',
    '1pedro':'1 Pedro','2pedro':'2 Pedro','1juan':'1 Juan','2juan':'2 Juan','3juan':'3 Juan',
    'judas':'Judas','apocalipsis':'Apocalipsis'
  };
  const compact = q.replace(/\s+/g,'');
  if(aliases[compact]) return aliases[compact];
  if(best) return best;
  return null;
}

function parseVersesPart(book, chap, versePart){
  versePart = (versePart || '').trim();
  if(!versePart) return {book, chap, verses:null};

  // Lista mixta: 1-3,5-6 · 1,3,4-6 · 1-3,5
  if(/[,-–—]/.test(versePart) && /^[\d\s,–—-]+$/.test(versePart)){
    const verses = [];
    const seen = Object.create(null);
    versePart.split(/\s*,\s*/).forEach(part=>{
      part = part.trim();
      if(!part) return;
      const range = part.match(/^(\d+)\s*[-–—]\s*(\d+)$/);
      if(range){
        const a = parseInt(range[1],10), b = parseInt(range[2],10);
        const lo = Math.min(a,b), hi = Math.max(a,b);
        for(let i=lo;i<=hi;i++){
          const s = String(i);
          if(!seen[s]){ seen[s]=1; verses.push(s); }
        }
        return;
      }
      const n = parseInt(part,10);
      if(!isNaN(n)){
        const s = String(n);
        if(!seen[s]){ seen[s]=1; verses.push(s); }
      }
    });
    if(verses.length) return {book, chap, verses};
  }

  // Rango simple: 1-5
  const range = versePart.match(/^(\d+)\s*[-–—]\s*(\d+)\s*$/);
  if(range){
    const a = parseInt(range[1],10), b = parseInt(range[2],10);
    const lo = Math.min(a,b), hi = Math.max(a,b);
    const verses = [];
    for(let i=lo;i<=hi;i++) verses.push(String(i));
    return {book, chap, verses};
  }
  // Lista simple: 1,3,6
  if(/^\d+(\s*,\s*\d+)+\s*$/.test(versePart)){
    const verses = versePart.split(/\s*,\s*/).map(x=>String(parseInt(x,10))).filter(v=>v && v!=='NaN');
    return {book, chap, verses};
  }
  // Único: 16
  const single = versePart.match(/^(\d+)\s*$/);
  if(single) return {book, chap, verses:[single[1]]};

  return {book, chap, verses:null};
}

function parseRefQuery(raw){
  // Formatos soportados:
  //   Libro capítulo:versículo          → Génesis 1:1
  //   Libro capítulo:inicio-fin         → Génesis 1:1-5
  //   Libro capítulo:a, b, c            → Génesis 1:1,3,6
  //   Libro capítulo:1-3,5-6           → Génesis 1:1-3,5-6
  //   Libro … | Libro …               → dual proyección
  //   Libro capítulo                    → Génesis 1
  //   capítulo:versículo (libro actual) → 1:1
  //   Solo libro                        → Génesis
  let s = (raw || '').trim().replace(/\s+/g, ' ');
  if(!s) return null;

  // Solo capítulo/versículo del libro actual
  if(/^\d+([:.,].*)?$/.test(s)){
    const cm = s.match(/^(\d+)(?:\s*[:.]\s*(.*))?$/);
    if(!cm) return null;
    return parseVersesPart(currentBook, cm[1], cm[2] || '');
  }

  // Libro + capítulo + versículos opcionales
  // El capítulo es el ÚLTIMO número "suelto" antes de :versos
  const m = s.match(/^(.*?)\s+(\d+)(?:\s*[:.]\s*(.*))?$/);
  if(!m){
    const bookOnly = findBookName(s);
    if(bookOnly) return {book: bookOnly, chap:'1', verses:null};
    return null;
  }
  const book = findBookName(m[1].trim());
  if(!book) return null;
  const chap = m[2];
  if(!BIBLE[book] || !BIBLE[book][chap]){
    // capítulo inválido: aún devolver para feedback
    return {book, chap, verses:null, invalidChap:true};
  }
  return parseVersesPart(book, chap, m[3] || '');
}

function goToRef(parsed){
  if(!parsed) return false;
  const {book, chap, verses} = parsed;
  if(!BIBLE[book]) return false;
  // Si el capítulo no existe, ir al 1
  const useChap = (BIBLE[book][chap] ? chap : Object.keys(BIBLE[book]).sort((a,b)=>+a-+b)[0]);
  if(!useChap) return false;
  openTestaments.add(BOOK_ORDER.find(e=>e.name===book)?.testament || 'AT');
  try{ openBooks.clear(); openBooks.add(book); }catch(e){}
  saveNavState();
  goTo(book, useChap);
  if(verses && verses.length && BIBLE[book][useChap]){
    const existing = verses.map(String).filter(v => BIBLE[book][useChap][v]);
    if(existing.length){
      selectedVerses = existing;
      // SEFER FIX 2.5.17: sin esto, lastCheckedVerse se queda en su valor
      // anterior (o null) y el botón 📋 Copiar —que solo aparece en la
      // ÚLTIMA casilla marcada— nunca se mostraba en resultados de búsqueda
      // de referencias, aunque las casillas sí quedaran marcadas.
      lastCheckedVerse = existing[existing.length - 1];
      detailVerse = existing.length === 1 ? existing[0] : null;
      updateSelectionUI();
      renderReader();
      scrollVerseIntoView(existing[0]);
    }
  }
  renderBookList();
  return true;
}

const refSuggest = document.getElementById('ref-suggest');
let refSugItems = [];
let refSugIndex = -1;

function getBookSuggestions(prefix){
  const q = stripAccentsNav(prefix.trim());
  if(!q) return [];
  const out = [];
  for(const entry of BOOK_ORDER){
    const name = entry.name;
    const n = stripAccentsNav(name);
    if(n.startsWith(q) || n.includes(q)) out.push(name);
  }
  // Prefer startsWith
  out.sort((a,b)=>{
    const as = stripAccentsNav(a).startsWith(q) ? 0 : 1;
    const bs = stripAccentsNav(b).startsWith(q) ? 0 : 1;
    if(as !== bs) return as - bs;
    return a.localeCompare(b,'es');
  });
  return out.slice(0, 8);
}

function renderRefSuggest(items, typedBook){
  refSugItems = items;
  refSugIndex = items.length ? 0 : -1;
  if(!items.length){
    refSuggest.classList.remove('open');
    refSuggest.innerHTML = '';
    return;
  }
  refSuggest.innerHTML = items.map((name,i)=>
    `<div class="sug-item${i===0?' active':''}" data-i="${i}">${name}</div>`
  ).join('') + `<div class="sug-hint">Tab o clic para completar · Enter para ir</div>`;
  refSuggest.classList.add('open');
  refSuggest.querySelectorAll('.sug-item').forEach(el=>{
    el.onmousedown = (e)=>{
      e.preventDefault();
      applyRefSuggestion(parseInt(el.dataset.i,10));
    };
  });
}

function seferSplitRefSegments(val){
  const seps = [];
  const parts = [];
  let last = 0;
  const s = String(val || '');
  for(let i = 0; i < s.length; i++){
    if(s[i] === '|' || s[i] === '/'){
      parts.push(s.slice(last, i));
      seps.push(s[i]);
      last = i + 1;
    }
  }
  parts.push(s.slice(last));
  return { parts: parts, seps: seps };
}

function applyRefSuggestion(i){
  if(i < 0 || i >= refSugItems.length) return;
  const name = refSugItems[i];
  const val = refSearch.value;
  const split = seferSplitRefSegments(val);
  const parts = split.parts.slice();
  const seps = split.seps;
  let lastSeg = parts[parts.length - 1] || '';
  const m = lastSeg.match(/^(\s*)([^\d:]*?)(\s*)(\d[\s\S]*)?$/);
  let newLast;
  if(m && m[4]){
    newLast = (m[1] || '') + name + ' ' + m[4].trim();
  } else {
    const restMatch = lastSeg.match(/(\d[\s\S]*)$/);
    newLast = restMatch ? (name + ' ' + restMatch[1]) : (name + ' ');
  }
  parts[parts.length - 1] = newLast;
  let out = parts[0] || '';
  for(let k = 0; k < seps.length; k++){
    out += seps[k] + (parts[k + 1] != null ? parts[k + 1] : '');
  }
  refSearch.value = out;
  refSuggest.classList.remove('open');
  refSugItems = [];
  refSugIndex = -1;
  refSearch.focus();
  const len = refSearch.value.length;
  refSearch.setSelectionRange(len, len);
  seferScrollRefSearchCaret();
  try{ updateRefAutocomplete(); }catch(e){}
}

function updateRefAutocomplete(){
  const val = refSearch.value;
  const split = seferSplitRefSegments(val);
  const parts = split.parts;
  const seps = split.seps;
  if(parts.length > 3){
    refSuggest.classList.remove('open');
    return;
  }
  let prefix = '';
  if(seps.length){
    prefix = parts[0] || '';
    for(let k = 0; k < seps.length - 1; k++){
      prefix += seps[k] + (parts[k + 1] != null ? parts[k + 1] : '');
    }
    prefix += seps[seps.length - 1];
  }
  const lastSeg = parts[parts.length - 1] || '';
  const lead = (lastSeg.match(/^(\s*)/) || ['',''])[1];
  const work = lastSeg.replace(/^\s*/, '');
  refSearch._dualPrefix = prefix + lead;

  if(/\d/.test(work) && /:/.test(work)){
    refSuggest.classList.remove('open');
    return;
  }
  const bm = work.match(/^([^\d]*)/);
  const bookPart = (bm ? bm[1] : work).trim();
  if(bookPart.length < 1){
    refSuggest.classList.remove('open');
    return;
  }
  const exact = BOOK_ORDER.find(e => stripAccentsNav(e.name) === stripAccentsNav(bookPart));
  if(exact && /\s$/.test(work)){
    refSuggest.classList.remove('open');
    return;
  }
  const items = getBookSuggestions(bookPart);
  if(!items.length){
    refSuggest.classList.remove('open');
    return;
  }
  if(items.length === 1 && stripAccentsNav(items[0]) === stripAccentsNav(bookPart)){
    refSuggest.classList.remove('open');
    return;
  }
  renderRefSuggest(items, bookPart);
}

refSearch.addEventListener('keydown', (e)=>{
  if(e.key === 'Tab'){
    e.preventDefault();
    const split = seferSplitRefSegments(refSearch.value);
    const filled = split.parts.filter(function(p){ return (p||'').trim().length > 0; });
    if(filled.length > 3){
      refSuggest.classList.remove('open');
      return;
    }
    try{ updateRefAutocomplete(); }catch(err){}
    if(refSugItems && refSugItems.length){
      applyRefSuggestion(refSugIndex >= 0 ? refSugIndex : 0);
      return;
    }
    const last = (split.parts[split.parts.length - 1] || '').trim();
    const bookPart = last.replace(/\s+\d[\s\S]*$/, '').trim();
    if(bookPart && !/^\d/.test(bookPart)){
      const items = getBookSuggestions(bookPart);
      if(items.length){
        // no 4th book: if already 3 complete segments, stop
        if(filled.length >= 3 && /\d/.test(last) && /:/.test(last)){
          return;
        }
        refSugItems = items;
        applyRefSuggestion(0);
      }
    }
    return;
  }
  if(e.key === 'ArrowDown' && refSuggest.classList.contains('open')){
    e.preventDefault();
    refSugIndex = Math.min(refSugIndex + 1, refSugItems.length - 1);
    refSuggest.querySelectorAll('.sug-item').forEach((el,i)=> el.classList.toggle('active', i===refSugIndex));
    return;
  }
  if(e.key === 'ArrowUp' && refSuggest.classList.contains('open')){
    e.preventDefault();
    refSugIndex = Math.max(refSugIndex - 1, 0);
    refSuggest.querySelectorAll('.sug-item').forEach((el,i)=> el.classList.toggle('active', i===refSugIndex));
    return;
  }
  if(e.key === 'Escape'){
    refSuggest.classList.remove('open');
    return;
  }
  if(e.key === 'Enter'){
    e.preventDefault();
    // Si hay sugerencia abierta y aún no hay número de capítulo, completar libro
    if(refSuggest.classList.contains('open') && refSugItems.length){
      const val = refSearch.value.trim();
      if(!/\d/.test(val)){
        applyRefSuggestion(refSugIndex >= 0 ? refSugIndex : 0);
        return;
      }
      // Hay capítulo: aplicar libro de la sugerencia y luego ir
      applyRefSuggestion(refSugIndex >= 0 ? refSugIndex : 0);
    }
    refSuggest.classList.remove('open');
    const rawVal = refSearch.value.trim();
    // Recitación: //ref// agrega · //ref + Enter agrega y proyecta
    if(rawVal.indexOf('//') === 0){
      if(window.seferRecitacion && typeof window.seferRecitacion.handleSearch === 'function'){
        if(window.seferRecitacion.handleSearch(rawVal)){
          refSearch.value = '';
          try{ refSearch.dispatchEvent(new Event('input', {bubbles:true})); }catch(err){}
          refSearch.blur();
          return;
        }
      }
    }
    // 2–3 pasajes con | o / → proyección apilada (mismo libro permitido)
    if(/[|\/]/.test(rawVal)){
      const multi = parseMultiBookQuery(rawVal);
      if(multi && multi.length >= 2){
        if(typeof openStageStack === 'function') openStageStack.apply(null, multi);
        refSearch.blur();
        return;
      }
      alert('Hasta 3 pasajes (pueden ser del mismo libro).\nUsa solo | o solo / (no los combines).\nEjemplos:\nJuan 3:16 | Romanos 8:28\nJeremías 29:12-13 | Jeremías 33:3 | Mateo 26:41');
      return;
    }
    const parsed = parseRefQuery(rawVal);
    if(parsed && goToRef(parsed)){
      refSearch.blur();
    } else if(parsed && parsed.book){
      goToRef({book: parsed.book, chap: parsed.chap || '1', verses: parsed.verses});
      refSearch.blur();
    }
  }
});

/** Parsea hasta 3 pasajes separados por | o /. Mismo libro permitido en distintos segmentos. */
function parseMultiBookQuery(raw){
  const rawS = String(raw||'');
  const hasPipe = rawS.indexOf('|') >= 0;
  const hasSlash = rawS.indexOf('/') >= 0;
  /* No combinar | y / en la misma búsqueda */
  if(hasPipe && hasSlash) return null;
  const parts = rawS.split(hasPipe ? '|' : '/').map(function(s){ return s.trim(); }).filter(Boolean);
  if(parts.length < 2 || parts.length > 3) return null;
  const out = [];
  for(let i = 0; i < parts.length; i++){
    const p = parseRefQuery(parts[i]);
    if(!p || !p.book || !BIBLE[p.book]) return null;
    const chap = String(p.chap || '1');
    if(!BIBLE[p.book][chap]) return null;
    let verses = p.verses;
    if(!verses || !verses.length){
      const keys = Object.keys(BIBLE[p.book][chap]||{}).sort((x,y)=>+x-+y);
      verses = keys.length ? [keys[0]] : ['1'];
    }
    out.push({book:p.book, chap:chap, verses: verses.map(String)});
  }
  return out;
}
function parseDualBookQuery(raw){
  const m = parseMultiBookQuery(raw);
  if(!m || m.length < 2) return null;
  return { a: m[0], b: m[1], c: m[2] || null };
}
refSearch.addEventListener('blur', ()=>{
  // Retraso para permitir clic en sugerencia
  setTimeout(()=> refSuggest.classList.remove('open'), 150);
});



/* Borrado instantáneo buscador de referencias */
(function wireSearchClear(){
  function wire(inputId, btnId){
    const input = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if(!input || !btn) return;
    const sync = ()=>{ btn.hidden = !(input.value||'').trim(); };
    input.addEventListener('input', sync);
    input.addEventListener('change', sync);
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      input.value = '';
      input.dispatchEvent(new Event('input', {bubbles:true}));
      sync();
      input.focus();
      const sug = document.getElementById('ref-suggest');
      if(sug) sug.innerHTML = '';
    });
    sync();
  }
  wire('ref-search', 'ref-search-clear');
  wire('mobile-word-search-input', 'mobile-word-search-clear');
  wire('word-search', 'word-search-clear');
})();
