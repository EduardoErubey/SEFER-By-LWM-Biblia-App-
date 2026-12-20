/* SIFRIÁ module: recitacion.js — cola semanal de 3 versículos (hermanos) */
/* Orden de recitación: semana anterior → esta semana → próxima semana */

(function(){
  const KEY = 'bp_recitacion';

  function emptySlots(){
    return { anterior: null, esta: null, proxima: null };
  }

  function loadSlots(){
    try{
      const raw = (typeof store !== 'undefined' && store.get) ? store.get(KEY, null) : null;
      if(!raw || typeof raw !== 'object') return emptySlots();
      return {
        anterior: normalizeSlot(raw.anterior),
        esta: normalizeSlot(raw.esta),
        proxima: normalizeSlot(raw.proxima)
      };
    }catch(e){
      return emptySlots();
    }
  }

  function saveSlots(slots){
    try{
      if(typeof store !== 'undefined' && store.set) store.set(KEY, slots);
    }catch(e){}
  }

  function normalizeSlot(s){
    if(!s || !s.book) return null;
    const chap = String(s.chap || '1');
    let verses = s.verses;
    if(!verses || !verses.length) verses = ['1'];
    verses = verses.map(String);
    return { book: s.book, chap: chap, verses: verses, label: formatLabel(s.book, chap, verses) };
  }

  function formatLabel(book, chap, verses){
    const v = (verses || []).map(String);
    if(v.length <= 1) return book + ' ' + chap + ':' + (v[0] || '1');
    const a = +v[0], b = +v[v.length - 1];
    if(v.length > 1 && b - a + 1 === v.length) return book + ' ' + chap + ':' + v[0] + '-' + v[v.length - 1];
    return book + ' ' + chap + ':' + v.join(',');
  }

  function passageFromParsed(p){
    if(!p || !p.book) return null;
    const data = (typeof BIBLE !== 'undefined' && BIBLE) ? BIBLE : (window.BIBLE || window.BIBLE_DATA || {});
    if(!data[p.book]) return null;
    const chap = String(p.chap || '1');
    if(!data[p.book][chap]) return null;
    let verses = p.verses;
    if(!verses || !verses.length){
      const keys = Object.keys(data[p.book][chap] || {}).sort(function(x,y){ return +x - +y; });
      verses = keys.length ? [keys[0]] : ['1'];
    }
    verses = verses.map(String);
    return { book: p.book, chap: chap, verses: verses, label: formatLabel(p.book, chap, verses) };
  }

  /** Rota: nuevo → próxima; próxima → esta; esta → anterior; anterior se descarta */
  function addPassage(passage){
    if(!passage) return null;
    const cur = loadSlots();
    const next = {
      anterior: cur.esta || null,
      esta: cur.proxima || null,
      proxima: passage
    };
    saveSlots(next);
    return next;
  }

  function slotsToList(slots){
    const out = [];
    if(slots.anterior) out.push(slots.anterior);
    if(slots.esta) out.push(slots.esta);
    if(slots.proxima) out.push(slots.proxima);
    return out;
  }

  function projectSlots(slots){
    const list = slotsToList(slots || loadSlots());
    if(!list.length){
      alert('Recitación vacía.\nAgregá un versículo con //Juan 3:16// o //Juan 3:16 + Enter.');
      return false;
    }
    if(list.length === 1){
      if(typeof openStage === 'function'){
        openStage(list[0].book, list[0].chap, list[0].verses, 'single');
        return true;
      }
    }
    if(typeof openStageStack === 'function'){
      openStageStack.apply(null, list);
      return true;
    }
    return false;
  }

  /**
   * //Juan 3:16//  → solo agregar
   * //Juan 3:16    → agregar + proyectar recitación
   */
  function parseRecitacionInput(raw){
    const s = String(raw || '').trim();
    if(s.indexOf('//') !== 0) return null;
    /* cerrado: //ref// */
    const closed = s.match(/^\/\/\s*([\s\S]+?)\s*\/\/\s*$/);
    if(closed){
      return { mode: 'add', refText: closed[1].trim() };
    }
    /* abierto: //ref */
    const open = s.match(/^\/\/\s*([\s\S]+)$/);
    if(open){
      let inner = open[1].trim();
      /* por si quedó // al final con espacios raros */
      if(/\/\/\s*$/.test(inner)){
        inner = inner.replace(/\/\/\s*$/, '').trim();
        return { mode: 'add', refText: inner };
      }
      return { mode: 'add_project', refText: inner };
    }
    return null;
  }

  function handleRecitacionSearch(rawVal){
    const cmd = parseRecitacionInput(rawVal);
    if(!cmd) return false;
    if(typeof parseRefQuery !== 'function'){
      alert('No se pudo interpretar la referencia.');
      return true;
    }
    const parsed = parseRefQuery(cmd.refText);
    const passage = passageFromParsed(parsed);
    if(!passage){
      alert('No se reconoció el versículo.\nEjemplo: //Juan 3:16// o //Salmos 23:1');
      return true;
    }
    const slots = addPassage(passage);
    try{
      if(typeof showToast === 'function') showToast('Recitación · próxima: ' + passage.label);
      else {
        /* feedback discreto */
        const el = document.getElementById('estado-nube');
        if(el){
          el.style.display = '';
          el.textContent = '📢 Próxima: ' + passage.label;
          setTimeout(function(){ el.textContent = ''; el.style.display = 'none'; }, 2500);
        }
      }
    }catch(e){}
    renderRecitacionPanel();
    if(cmd.mode === 'add_project'){
      projectSlots(slots);
    }
    return true;
  }

  function renderRecitacionPanel(){
    const body = document.getElementById('recitacion-slots');
    if(!body) return;
    const s = loadSlots();
    const rows = [
      { key: 'anterior', title: '1. Semana anterior', slot: s.anterior },
      { key: 'esta', title: '2. Esta semana', slot: s.esta },
      { key: 'proxima', title: '3. Próxima semana', slot: s.proxima }
    ];
    body.innerHTML = rows.map(function(r){
      const lab = r.slot ? r.slot.label : '— vacío —';
      const cls = r.slot ? 'rec-slot filled' : 'rec-slot empty';
      return '<div class="'+cls+'" data-rec="'+r.key+'"><span class="rec-role">'+r.title+'</span><span class="rec-ref">'+lab+'</span></div>';
    }).join('');
  }

  function openRecitacionModal(){
    const m = document.getElementById('modal-recitacion');
    if(!m) return;
    renderRecitacionPanel();
    m.style.display = 'flex';
  }

  function closeRecitacionModal(){
    const m = document.getElementById('modal-recitacion');
    if(m) m.style.display = 'none';
  }

  window.seferRecitacion = {
    load: loadSlots,
    addPassage: addPassage,
    project: function(){ return projectSlots(loadSlots()); },
    handleSearch: handleRecitacionSearch,
    parseInput: parseRecitacionInput,
    open: openRecitacionModal,
    close: closeRecitacionModal,
    render: renderRecitacionPanel
  };

  function wireUi(){
    const btn = document.getElementById('recitacion-btn');
    if(btn){
      btn.addEventListener('click', function(){
        const m = document.getElementById('modal-recitacion');
        if(m && m.style.display === 'flex') closeRecitacionModal();
        else openRecitacionModal();
      });
    }
    document.getElementById('cerrar-recitacion')?.addEventListener('click', closeRecitacionModal);
    document.getElementById('recitacion-project')?.addEventListener('click', function(){
      projectSlots(loadSlots());
      closeRecitacionModal();
    });
    document.getElementById('recitacion-add-current')?.addEventListener('click', function(){
      try{
        if(typeof currentBook === 'undefined' || !currentBook){
          alert('Abrí un versículo primero.');
          return;
        }
        const chap = String(currentChap || '1');
        let v = null;
        if(typeof detailVerse !== 'undefined' && detailVerse) v = String(detailVerse);
        if(!v && typeof selectedVerses !== 'undefined' && selectedVerses && selectedVerses.length) v = String(selectedVerses[0]);
        if(!v){
          const data = seferBibleDataSafe();
          const keys = Object.keys((data[currentBook]||{})[chap]||{}).sort(function(a,b){ return +a-+b; });
          v = keys[0] || '1';
        }
        const passage = passageFromParsed({ book: currentBook, chap: chap, verses: [v] });
        if(!passage){ alert('No se pudo agregar.'); return; }
        addPassage(passage);
        renderRecitacionPanel();
        alert('Agregado como próxima: ' + passage.label);
      }catch(e){
        alert('No se pudo agregar el versículo actual.');
      }
    });
    document.getElementById('modal-recitacion')?.addEventListener('click', function(e){
      if(e.target.id === 'modal-recitacion') closeRecitacionModal();
    });
  }

  function seferBibleDataSafe(){
    try{
      if(typeof BIBLE !== 'undefined' && BIBLE && Object.keys(BIBLE).length) return BIBLE;
    }catch(e){}
    return window.BIBLE || window.BIBLE_DATA || {};
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', wireUi);
  } else {
    wireUi();
  }
})();
