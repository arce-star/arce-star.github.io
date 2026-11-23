/* 山河有诗 — static reader. No backend, no credentials, no third-party scripts. */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const state = { poems: [], filtered: [], active: null, collection: 'all', genre: 'all', query: '', saved: new Set(), size: 21, vertical: false, ready: false };
  const KEY_SAVED = 'shijing-saved-v1';
  const KEY_FONT = 'shijing-font-size-v1';
  let toastTimeout;

  const safeGet = (key) => { try { return window.localStorage.getItem(key); } catch (_) { return null; } };
  const safeSet = (key, value) => { try { window.localStorage.setItem(key, value); } catch (_) { /* private browsing */ } };
  const pad = number => String(number).padStart(3, '0');
  const groupName = p => p.chapter === '国风' ? `国风 · ${p.section}` : p.chapter;
  const stanzaLines = stanza => String(stanza).split(/(?<=[。！？])\s*/u).filter(Boolean);
  const firstLine = p => (p.content && p.content[0] ? stanzaLines(p.content[0])[0] : '') || '';

  function showToast(message) {
    const target = $('toast'); target.textContent = message; target.classList.add('show');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => target.classList.remove('show'), 2500);
  }
  function buildList() {
    const search = state.query.trim().toLocaleLowerCase();
    state.filtered = state.poems.filter(p => {
      if (state.collection === 'selected' && !p.featured) return false;
      if (state.collection === 'saved' && !state.saved.has(p.id)) return false;
      if (state.genre !== 'all' && (state.genre === '颂' ? !p.chapter.endsWith('颂') : p.chapter !== state.genre)) return false;
      return !search || [p.title,p.chapter,p.section,p.content.join(' '),p.analysis].join(' ').toLocaleLowerCase().includes(search);
    });
    const box = $('poem-list');box.replaceChildren();
    $('results-label').textContent = `找到 ${state.filtered.length} 篇 · 点击篇名阅读`;
    if (!state.filtered.length) {
      const empty = document.createElement('p');empty.className='empty-list';empty.textContent='此处暂未找到诗篇。\n换一个关键词，或查看全集。';box.append(empty);
      return;
    }
    // 305 items is small enough to retain full keyboard-searchable DOM.
    const fragment = document.createDocumentFragment();
    state.filtered.forEach(p => {
      const item = document.createElement('button');item.type='button';item.className='poem-item';
      item.dataset.id=p.id;item.setAttribute('aria-label',`阅读第${p.order}篇《${p.title}》`);
      const num=document.createElement('span');num.className='item-num';num.textContent=pad(p.order);
      const info=document.createElement('span');info.className='item-info';
      const title=document.createElement('strong');title.textContent=p.title;
      const minor=document.createElement('small');minor.textContent=groupName(p);
      info.append(title,minor);item.append(num,info);
      if(p.featured){const mark=document.createElement('span');mark.className='item-mark';mark.textContent='选';mark.title='流沙河讲诗经选讲篇目，赏析为本站原创';item.append(mark)}
      item.addEventListener('click',()=>selectPoem(p.id,true));fragment.append(item);
    });
    box.append(fragment);
    highlightSelected();
  }
  function highlightSelected() {
    $('poem-list').querySelectorAll('.poem-item').forEach(el => {
      const active=el.dataset.id===state.active;el.classList.toggle('selected',active);
      if(active)el.setAttribute('aria-current','true'); else el.removeAttribute('aria-current');
    });
  }
  function updateControls() {
    document.querySelectorAll('[data-collection]').forEach(button => {
      const active=button.dataset.collection===state.collection;
      button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));
    });
    document.querySelectorAll('[data-genre]').forEach(button => {
      const active=button.dataset.genre===state.genre;
      button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));
    });
  }
  function poemSequence() {return state.filtered.length?state.filtered:state.poems;}
  function selectPoem(id,scroll=false,fromHash=false) {
    const poem=state.poems.find(p=>p.id===id);if(!poem)return;
    state.active=poem.id;
    const list=poemSequence(),index=list.findIndex(p=>p.id===id),siblings=index>=0?list:state.poems,idx=index>=0?index:state.poems.findIndex(p=>p.id===id);
    const prev=idx>0?siblings[idx-1]:null,next=idx<siblings.length-1?siblings[idx+1]:null;
    $('poem-collection').textContent=groupName(poem);$('reader-trail').textContent=`${groupName(poem)} / ${pad(poem.order)}`;
    $('poem-title').textContent=poem.title;
    $('poem-short').textContent=firstLine(poem);
    const body=$('verse-content');body.replaceChildren();
    poem.content.forEach(stanza=>{const p=document.createElement('p');const lines=stanzaLines(stanza);lines.forEach((line,i)=>{if(i)p.append(document.createElement('br'));p.append(document.createTextNode(line))});body.append(p)});
    const analysis=$('analysis-body');analysis.replaceChildren();
    String(poem.analysis||'').split(/\n+/).filter(Boolean).forEach(part=>{const p=document.createElement('p');p.textContent=part;analysis.append(p)});
    $('analysis-badge').textContent=poem.featured?'选讲篇 · 原创精读':'全集篇 · 读诗札记';
    $('bookmark').setAttribute('aria-pressed',String(state.saved.has(poem.id)));
    $('bookmark').title=state.saved.has(poem.id)?'取消收藏':'收藏这首';
    $('prev-poem').disabled=!prev;$('next-poem').disabled=!next;
    $('prev-title').textContent=prev?prev.title:'卷首';$('next-title').textContent=next?next.title:'卷末';
    $('prev-poem').dataset.id=prev?prev.id:'';$('next-poem').dataset.id=next?next.id:'';
    $('current-count').textContent=`${pad(poem.order)} / 305`;
    document.title=`${poem.title} · ${groupName(poem)} | 山河有诗`;
    highlightSelected();closeDirectory();
    if(!fromHash&&location.hash!==`#p=${pad(poem.order)}`)history.replaceState(null,'',`#p=${pad(poem.order)}`);
    if(scroll){$('reading').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
  }
  function chooseRandom(){if(!state.ready){showToast('正在加载诗卷，请稍后');return}const list=poemSequence();const choices=list.filter(p=>p.id!==state.active);const pick=(choices.length?choices:list)[Math.floor(Math.random()*(choices.length||list.length))];if(pick)selectPoem(pick.id,true)}
  function changeCollection(name){state.collection=name;updateControls();buildList();if(!state.filtered.find(p=>p.id===state.active)&&state.filtered.length)selectPoem(state.filtered[0].id)}
  function changeGenre(name){state.genre=name;updateControls();buildList();if(!state.filtered.find(p=>p.id===state.active)&&state.filtered.length)selectPoem(state.filtered[0].id)}
  function toggleSaved(){if(!state.active)return;const has=state.saved.has(state.active);if(has)state.saved.delete(state.active);else state.saved.add(state.active);safeSet(KEY_SAVED,JSON.stringify([...state.saved]));$('bookmark').setAttribute('aria-pressed',String(!has));$('bookmark').title=!has?'取消收藏':'收藏这首';if(state.collection==='saved')buildList();showToast(has?'已从收藏中移除':'已把这首诗收入书签')}
  function adjustFont(delta){state.size=Math.max(17,Math.min(29,state.size+delta));document.documentElement.style.setProperty('--verse-size',state.size+'px');safeSet(KEY_FONT,String(state.size));showToast(`正文字号 ${state.size}px`)}
  function toggleMode(){state.vertical=!state.vertical;$('verse-content').classList.toggle('vertical',state.vertical);$('mode-toggle').setAttribute('aria-pressed',String(state.vertical));showToast(state.vertical?'已切换为古籍竖排':'已切换为横排')}
  function openDirectory(){const panel=$('directory');panel.classList.add('open');$('directory-shade').hidden=false;document.body.classList.add('modal-open');window.setTimeout(()=>$('poem-search').focus(),140)}
  function closeDirectory(){const panel=$('directory');panel.classList.remove('open');$('directory-shade').hidden=true;document.body.classList.remove('modal-open')}
  async function copyPoem(){const poem=state.poems.find(p=>p.id===state.active);if(!poem)return;const text=`《${poem.title}》 · ${groupName(poem)}\n\n${poem.content.join('\n\n')}\n\n——《诗经》`;try{await navigator.clipboard.writeText(text);showToast('原文已复制')}catch(e){showToast('浏览器未允许复制，可以长按诗句选择复制')}}
  function applyHash(){const m=location.hash.match(/^#p=(\d{1,3})$/);if(!m||!state.ready)return;const p=state.poems.find(p=>p.order===Number(m[1]));if(p)selectPoem(p.id)}
  function attach() {
    $('poem-search').addEventListener('input',e=>{state.query=e.target.value;buildList()});
    document.querySelectorAll('[data-collection]').forEach(btn=>btn.addEventListener('click',()=>changeCollection(btn.dataset.collection)));
    document.querySelectorAll('[data-genre]').forEach(btn=>btn.addEventListener('click',()=>changeGenre(btn.dataset.genre)));
    $('bookmark').addEventListener('click',toggleSaved);
    $('font-minus').addEventListener('click',()=>adjustFont(-1));$('font-plus').addEventListener('click',()=>adjustFont(1));$('mode-toggle').addEventListener('click',toggleMode);
    $('prev-poem').addEventListener('click',()=>selectPoem($('prev-poem').dataset.id,true));$('next-poem').addEventListener('click',()=>selectPoem($('next-poem').dataset.id,true));
    $('random-hero').addEventListener('click',chooseRandom);$('random-poem').addEventListener('click',chooseRandom);$('copy-poem').addEventListener('click',copyPoem);
    $('open-directory').addEventListener('click',openDirectory);$('close-directory').addEventListener('click',closeDirectory);$('directory-shade').addEventListener('click',closeDirectory);
    window.addEventListener('hashchange',applyHash);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDirectory();if(e.key==='/'&&document.activeElement?.tagName!=='INPUT'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(matchMedia('(max-width:780px)').matches)openDirectory();else $('poem-search').focus()}});
  }
  async function initialize() {
    attach();
    const saved=safeGet(KEY_SAVED);if(saved){try{const xs=JSON.parse(saved);if(Array.isArray(xs))state.saved=new Set(xs.filter(x=>typeof x==='string'))}catch(_){}}
    const f=Number(safeGet(KEY_FONT));if(Number.isFinite(f)&&f>=17&&f<=29){state.size=f;document.documentElement.style.setProperty('--verse-size',f+'px')}
    try {
      const response=await fetch('data/poems.json',{cache:'no-store'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const poems=await response.json();
      if(!Array.isArray(poems)||poems.length!==305)throw new Error('数据量不是 305 篇');
      const expected={国风:160,小雅:74,大雅:31,周颂:31,鲁颂:4,商颂:5};
      for(const [group,n] of Object.entries(expected))if(poems.filter(p=>p.chapter===group).length!==n)throw new Error(`卷目数量不符：${group}`);
      if(poems.some((p,i)=>p.order!==i+1||p.id!==`sj-${pad(i+1)}`||!Array.isArray(p.content)||!p.content.length||!p.analysis))throw new Error('诗文或赏析不完整');
      if(poems.filter(p=>p.featured).length!==81)throw new Error('选讲篇数不是81');
      state.poems=poems;state.ready=true;buildList();updateControls();
      const id=Number(location.hash.match(/^#p=(\d{1,3})$/)?.[1]);
      selectPoem(poems[id>0&&id<=305?id-1:0].id,false,true);
    }catch(error){
      console.error('Shijing load failed',error);
      $('results-label').textContent='诗卷加载失败';
      const el=$('poem-list');el.replaceChildren();const msg=document.createElement('p');msg.className='empty-list';msg.textContent='诗卷暂时没能打开。请刷新页面再试。\n错误：'+error.message;el.append(msg);
      $('analysis-body').textContent='原文与赏析尚未读取成功。请检查 data/poems.json 是否完整。';showToast('诗卷加载失败');
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});else initialize();
  window.ShijingReader={getStatus:()=>({ready:state.ready,total:state.poems.length,selected:state.poems.filter(p=>p.featured).length,active:state.active})};
})();
