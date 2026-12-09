(function () {
  'use strict';

  // ---------- helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // mini-markup: **bold**, ==mark==, *french italic*
  const md = s => esc(s || '')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i class="fr">$1</i>').replace(/‿/g, '<span class="lz" title="liaison">‿</span>');
  const plain = s => String(s || '').replace(/==|\*\*|\*/g, '');
  const fold = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'");
  const t = (o) => (o && typeof o === 'object') ? (o[lang] ?? o.ua) : (o ?? '');

  const UI = {
    ua: { sub: 'A1–A2 · 45 тем', searchShort: 'Пошук правил…', searchPh: 'Тема, правило або слово…', lesson: 'Урок', lessonsWord: 'тем',
      home: 'Французька граматика A1–A2', lead: 'Короткі правила з прикладами. Знайдіть тему, яку підзабули, і швидко повторіть.',
      recent: 'Нещодавно відкриті', sections: 'Розділи', onPage: 'На сторінці', inBook: 'У книзі: с.', seeAlso: 'Див. також',
      prev: '← Попередня', next: 'Наступна →', all: 'Усе', topics: 'Теми', rules: 'Правила', examples: 'Приклади',
      hint: '↑↓ вибір · Enter — відкрити', nothing: 'Нічого не знайдено. Спробуйте інше слово — наприклад «passé composé», «en» або «множина».',
      tryThis: 'Спробуйте: ', forms: 'Форми', conj: 'Відмінювання', back: 'Назад', search: 'Пошук', langLabel: 'Мова пояснень' },
    fr: { sub: 'A1–A2 · 45 leçons', searchShort: 'Rechercher une règle…', searchPh: 'Thème, règle ou mot…', lesson: 'Leçon', lessonsWord: 'leçons',
      home: 'Grammaire du français A1–A2', lead: 'Les règles essentielles avec des exemples. Retrouvez un point oublié et révisez-le vite.',
      recent: 'Consultés récemment', sections: 'Chapitres', onPage: 'Sur cette page', inBook: 'Dans le livre : p.', seeAlso: 'Voir aussi',
      prev: '← Précédente', next: 'Suivante →', all: 'Tout', topics: 'Leçons', rules: 'Règles', examples: 'Exemples',
      hint: '↑↓ choisir · Entrée — ouvrir', nothing: 'Aucun résultat. Essayez un autre mot — par exemple « passé composé », « en » ou « pluriel ».',
      tryThis: 'Essayez : ', forms: 'Formes', conj: 'Conjugaison', back: 'Retour', search: 'Recherche', langLabel: 'Langue des explications' }
  };

  let lang = store.get('lang', 'ua');
  if (!UI[lang]) lang = 'ua';
  const u = k => UI[lang][k];

  const byN = new Map(L.map(l => [l.n, l]));
  const secOf = id => SECTIONS.find(s => s.id === id);
  const lessonsOf = id => L.filter(l => l.s === id);
  const rangeOf = id => { const ns = lessonsOf(id).map(l => l.n); return ns.length > 1 ? ns[0] + '–' + ns[ns.length - 1] : String(ns[0]); };

  const view = $('#view');
  let navOpen = new Set();

  // ---------- search index ----------
  const cellText = c => (c && typeof c === 'object') ? [c.ua, c.fr] : [c];
  const IDX = { topics: [], rules: [], ex: [] };
  L.forEach(l => {
    IDX.topics.push({ n: l.n, key: fold([l.title.ua, l.title.fr, l.forms, l.short.ua, l.short.fr, 'урок ' + l.n, 'leçon ' + l.n].join(' ')) });
    l.blocks.forEach((b, bi) => {
      if (b.t === 'rule' || b.t === 'note' || b.t === 'table' || b.t === 'conj') {
        const parts = [];
        if (b.h) parts.push(b.h.ua, b.h.fr);
        if (b.p) parts.push(b.p.ua, b.p.fr);
        if (b.t === 'table') b.rows.forEach(r => r.forEach(c => parts.push(...cellText(c))));
        if (b.t === 'conj') b.verbs.forEach(v => parts.push(v.inf, v.note || '', v.f.join(' ')));
        IDX.rules.push({ n: l.n, bi, key: fold(plain(parts.join(' '))) });
      }
      (b.ex || []).forEach(([fr, ua], ei) => IDX.ex.push({ n: l.n, bi, fr, ua, key: fold(plain(fr + ' ' + ua)) }));
    });
  });

  function highlight(text, tokens) {
    const s = plain(text);
    if (!tokens.length) return esc(s);
    const f = fold(s);
    const marks = new Array(s.length).fill(false);
    // fold() keeps length 1:1 for latin/cyrillic precomposed chars
    if (f.length === s.length) {
      const isW = c => /[a-z0-9а-яіїєґ]/.test(c || '');
      tokens.forEach(tk => { let i = f.indexOf(tk); while (tk && i !== -1) { if (!isW(f[i - 1])) for (let k = i; k < i + tk.length; k++) marks[k] = true; i = f.indexOf(tk, i + 1); } });
    }
    let out = '', open = false;
    for (let i = 0; i < s.length; i++) {
      if (marks[i] && !open) { out += '<mark>'; open = true; }
      if (!marks[i] && open) { out += '</mark>'; open = false; }
      out += esc(s[i]);
    }
    return open ? out + '</mark>' : out;
  }
  function snippet(text, tokens, max = 160) {
    const s = plain(text);
    if (s.length <= max) return s;
    const f = fold(s); let i = tokens.length ? f.indexOf(tokens[0]) : 0; if (i < 0) i = 0;
    const start = Math.max(0, i - 50);
    return (start ? '…' : '') + s.slice(start, start + max).trim() + '…';
  }

  function runSearch(q) {
    const tokens = fold(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return { tokens, topics: [], rules: [], ex: [] };
    const res = tokens.map(tk => new RegExp('(^|[^a-z0-9а-яіїєґ])' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const hit = key => res.every(r => r.test(key));
    const score = n => { const l = byN.get(n); const f = fold(l.forms + ' ' + l.title.ua + ' ' + l.title.fr); return tokens.reduce((a, tk) => a + (new RegExp('(^|[^a-z0-9а-яіїєґ])' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9а-яіїєґ])').test(f) ? 2 : 0), 0); };
    const topics = IDX.topics.filter(x => hit(x.key)).sort((a, b) => score(b.n) - score(a.n) || a.n - b.n);
    const tset = new Set(topics.map(x => x.n));
    const rules = IDX.rules.filter(x => hit(x.key)).sort((a, b) => (tset.has(b.n) - tset.has(a.n)) || a.n - b.n).slice(0, 30);
    const ex = IDX.ex.filter(x => hit(x.key)).slice(0, 30);
    return { tokens, topics, rules, ex };
  }

  // ---------- renderers ----------
  const icoInfo = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></svg>';
  const icoSearch = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const icoChev = '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  function renderNav(current) {
    const html = SECTIONS.map(s => {
      const open = navOpen.has(s.id);
      const items = open ? `<div class="nav-lessons">${lessonsOf(s.id).map(l =>
        `<a href="#/lesson/${l.n}"${l.n === current ? ' aria-current="page"' : ''}>${l.n} · ${esc(t(l.title))}</a>`).join('')}</div>` : '';
      return `<button class="nav-sec" type="button" data-sec="${s.id}" aria-expanded="${open}">${esc(t(s))}<span>${rangeOf(s.id)}</span></button>${items}`;
    }).join('');
    $('#nav').innerHTML = html;
  }

  function renderBlock(b, bi) {
    const id = `b${bi}`;
    if (b.t === 'note') return `<div class="note" id="${id}">${icoInfo}<span>${md(t(b.p))}</span></div>`;
    const h = b.h ? `<h2>${md(t(b.h))}</h2>` : '';
    if (b.t === 'rule') {
      const p = t(b.p) ? `<p>${md(t(b.p))}</p>` : '';
      const ex = (b.ex && b.ex.length) ? `<div class="examples">${b.ex.map(([fr, ua]) =>
        `<div class="ex"><span class="fr">${md(fr)}</span>${lang === 'ua' ? `<span class="tr">${md(ua)}</span>` : ''}</div>`).join('')}</div>` : '';
      return `<section class="card" id="${id}">${h}${p}${ex}</section>`;
    }
    if (b.t === 'table') {
      const head = t(b.head).map(x => `<th>${md(x)}</th>`).join('');
      const rows = b.rows.map(r => `<tr>${r.map(c => `<td>${md(t(c))}</td>`).join('')}</tr>`).join('');
      return `<section class="card" id="${id}">${h || `<h2>${u('forms')}</h2>`}<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
    }
    if (b.t === 'conj') {
      const verbs = b.verbs.map(v => `<div class="verb"><b>${esc(v.inf)}</b>${v.note ? `<small>${esc(v.note)}</small>` : ''}${v.f.map(f => `<span>${esc(f).replace(/‿/g, '<i class="lz" title="liaison">‿</i>')}</span>`).join('')}</div>`).join('');
      return `<section class="card" id="${id}">${h || `<h2>${u('conj')}</h2>`}<div class="conj">${verbs}</div></section>`;
    }
    return '';
  }

  function blockLabel(b) {
    if (b.h) return plain(t(b.h));
    if (b.t === 'table') return u('forms');
    if (b.t === 'conj') return u('conj');
    return '';
  }

  function renderLesson(n, focusBlock) {
    const l = byN.get(n);
    if (!l) return renderHome();
    navOpen.add(l.s);
    renderNav(n);
    document.body.className = 'in-lesson';
    $('#topbarTitle').textContent = `${l.n} · ${t(l.title)}`;
    const recent = store.get('recent', []).filter(x => x !== n); recent.unshift(n); store.set('recent', recent.slice(0, 6));

    const sec = secOf(l.s);
    const chips = l.forms.split(/,\s*/).map(f => `<span class="chip fr">${esc(f)}</span>`).join('');
    const toc = l.blocks.map((b, i) => blockLabel(b) ? `<a href="#/lesson/${n}?b=${i}" data-scroll="b${i}">${esc(blockLabel(b))}</a>` : '').join('');
    const see = l.see.map(s => byN.get(s)).filter(Boolean).map(s => `<a href="#/lesson/${s.n}">${s.n} · ${esc(t(s.title))}</a>`).join('');
    const prev = byN.get(n - 1), next = byN.get(n + 1);
    view.innerHTML = `
      <div class="lesson-grid">
        <article class="lesson">
          <header class="lesson-head">
            <span class="eyebrow">${u('lesson')} ${l.n} · ${esc(t(sec))}</span>
            <h1>${esc(t(l.title))}</h1>
            <p class="lesson-short">${md(t(l.short))}</p>
            <div class="chips">${chips}</div>
          </header>
          ${l.blocks.map(renderBlock).join('')}
          ${see ? `<section class="see" id="see"><h2>${u('seeAlso')}</h2><div class="see-list">${see}</div></section>` : ''}
          <nav class="pager" aria-label="${u('prev')} / ${u('next')}">
            ${prev ? `<a href="#/lesson/${prev.n}"><small>${u('prev')}</small>${prev.n} · ${esc(t(prev.title))}</a>` : ''}
            ${next ? `<a class="next" href="#/lesson/${next.n}"><small>${u('next')}</small>${next.n} · ${esc(t(next.title))}</a>` : ''}
          </nav>
        </article>
        <aside class="toc" aria-label="${u('onPage')}"><b>${u('onPage')}</b>${toc}<span class="page-ref">${u('inBook')} ${l.page}</span></aside>
      </div>`;
    document.title = `${l.n}. ${t(l.title)} — Grammaire A1–A2`;
    if (focusBlock != null) {
      const el = document.getElementById('b' + focusBlock);
      if (el) { requestAnimationFrame(() => { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); }); return; }
    }
    window.scrollTo(0, 0);
  }

  function renderHome() {
    renderNav(null);
    document.body.className = 'in-home';
    $('#topbarTitle').textContent = '';
    document.title = 'Grammaire A1–A2 — правила французької';
    const recent = store.get('recent', []).map(n => byN.get(n)).filter(Boolean);
    const secs = SECTIONS.map(s => `
      <details class="sec">
        <summary><span class="range">${rangeOf(s.id)}</span>${esc(t(s))}${icoChev}</summary>
        <ul>${lessonsOf(s.id).map(l => `<li><a href="#/lesson/${l.n}"><span class="num">${l.n}</span><span>${esc(t(l.title))}</span></a></li>`).join('')}</ul>
      </details>`).join('');
    view.innerHTML = `
      <div class="home">
        <div><h1>${u('home')}</h1><p class="lead">${u('lead')}</p></div>
        <button class="big-search" type="button" data-action="search">${icoSearch}<span>${u('searchPh')}</span></button>
        ${recent.length ? `<div><p class="label">${u('recent')}</p><div class="recent">${recent.map(l => `<a href="#/lesson/${l.n}">${l.n} · ${esc(t(l.title))}</a>`).join('')}</div></div>` : ''}
        <div><p class="label">${u('sections')}</p><div class="sections">${secs}</div></div>
      </div>`;
    window.scrollTo(0, 0);
  }

  let filter = 'all';
  function renderSearch(q, keepFocus) {
    renderNav(null);
    document.body.className = 'in-search';
    document.title = `${u('search')} — Grammaire A1–A2`;
    if (!keepFocus || !$('#q')) {
      view.innerHTML = `
        <div class="search">
          <label class="search-box">${icoSearch}<span class="visually-hidden" hidden>${u('search')}</span>
            <input id="q" type="search" autocomplete="off" spellcheck="false" placeholder="${u('searchPh')}" value="${esc(q)}" aria-label="${u('search')}">
          </label>
          <div class="filters" id="filters"></div>
          <div id="results"></div>
        </div>`;
      const inp = $('#q'); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
    }
    drawResults(q);
  }

  function drawResults(q) {
    const r = runSearch(q);
    const tk = r.tokens;
    const counts = { all: r.topics.length + r.rules.length + r.ex.length, topics: r.topics.length, rules: r.rules.length, examples: r.ex.length };
    $('#filters').innerHTML = tk.length ? ['all', 'topics', 'rules', 'examples'].map(k =>
      `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${u(k)} · ${counts[k]}</button>`).join('') + `<span class="hint">${u('hint')}</span>` : '';
    const out = [];
    if (!tk.length) {
      const sample = lang === 'ua' ? ['passé composé', 'en', 'множина', 'subjonctif', 'ce, cet', 'si'] : ['passé composé', 'en', 'pluriel', 'subjonctif', 'ce, cet', 'si'];
      out.push(`<p class="empty">${u('tryThis')}${sample.map(s => `<a href="#/search?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join(', ')}</p>`);
    } else if (!counts.all) {
      out.push(`<p class="empty">${u('nothing')}</p>`);
    } else {
      if ((filter === 'all' || filter === 'topics') && r.topics.length) {
        out.push(`<section class="res-group"><p class="label">${u('topics')}</p>${r.topics.map(x => {
          const l = byN.get(x.n);
          return `<a class="res-topic" href="#/lesson/${l.n}"><span class="res-num">${l.n}</span><span class="res-body"><b>${highlight(t(l.title), tk)}</b><span>${highlight(l.forms, tk)}</span></span><span class="res-sec">${esc(t(secOf(l.s)))}</span></a>`;
        }).join('')}</section>`);
      }
      if ((filter === 'all' || filter === 'rules') && r.rules.length) {
        out.push(`<section class="res-group"><p class="label">${u('rules')}</p><div class="res-list">${r.rules.map(x => {
          const l = byN.get(x.n), b = l.blocks[x.bi];
          let txt = t(b.p) || '';
          if (!txt && b.t === 'table') txt = b.rows.map(rw => rw.map(c => plain(t(c))).join(' — ')).join(' · ');
          if (!txt && b.t === 'conj') txt = b.verbs.map(v => v.inf + ': ' + v.f.join(', ')).join(' · ');
          if (!fold(txt).includes(tk[0])) {
            if (b.t === 'table') { const row = b.rows.find(rw => fold(rw.map(c => plain(t(c))).join(' ')).includes(tk[0])); if (row) txt = row.map(c => plain(t(c))).join(' — '); }
            if (b.t === 'conj') { const v = b.verbs.find(v => fold(v.inf + ' ' + v.f.join(' ')).includes(tk[0])); if (v) txt = v.inf + ': ' + v.f.join(', '); }
          }
          const label = blockLabel(b) || u('rules');
          return `<a class="res-rule" href="#/lesson/${l.n}?b=${x.bi}"><small>${u('lesson')} ${l.n} › ${esc(label)}</small><span>${highlight(snippet(txt, tk), tk)}</span></a>`;
        }).join('')}</div></section>`);
      }
      if ((filter === 'all' || filter === 'examples') && r.ex.length) {
        out.push(`<section class="res-group"><p class="label">${u('examples')}</p><div class="res-ex">${r.ex.map(x =>
          `<a href="#/lesson/${x.n}?b=${x.bi}"><span class="fr">${highlight(x.fr, tk)}</span><small>${lang === 'ua' ? highlight(x.ua, tk) + ' · ' : ''}${u('lesson')} ${x.n}</small></a>`).join('')}</div></section>`);
      }
    }
    $('#results').innerHTML = out.join('');
    active = -1;
  }

  // keyboard navigation in results
  let active = -1;
  function moveActive(d) {
    const items = [...document.querySelectorAll('#results a.res-topic, #results a.res-rule, #results .res-ex a')];
    if (!items.length) return;
    items.forEach(i => i.classList.remove('active'));
    active = (active + d + items.length) % items.length;
    items[active].classList.add('active');
    items[active].scrollIntoView({ block: 'nearest' });
  }

  // ---------- router ----------
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const params = new URLSearchParams(qs || '');
    return { path, params };
  }
  function route() {
    const { path, params } = parse();
    let m;
    if ((m = path.match(/^\/lesson\/(\d+)/))) renderLesson(+m[1], params.has('b') ? +params.get('b') : null);
    else if (path === '/search') renderSearch(params.get('q') || '');
    else renderHome();
  }

  function applyLang() {
    document.documentElement.lang = lang === 'ua' ? 'uk' : 'fr';
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = u(el.dataset.i18n); });
    $('.lang').setAttribute('aria-label', u('langLabel'));
    $('.back').setAttribute('aria-label', u('back'));
  }

  function openSearch() {
    if (parse().path === '/search') { const q = $('#q'); if (q) { q.focus(); q.select(); } return; }
    location.hash = '#/search';
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const lb = e.target.closest('[data-lang]');
    if (lb) { lang = lb.dataset.lang; store.set('lang', lang); applyLang(); const q = $('#q'); if (parse().path === '/search') renderSearch(q ? q.value : '', false); else route(); return; }
    if (e.target.closest('[data-action="search"]')) { e.preventDefault(); openSearch(); return; }
    const sb = e.target.closest('[data-sec]');
    if (sb) { const id = sb.dataset.sec; navOpen.has(id) ? navOpen.delete(id) : navOpen.add(id); const m = parse().path.match(/^\/lesson\/(\d+)/); renderNav(m ? +m[1] : null); return; }
    const fb = e.target.closest('[data-filter]');
    if (fb) { filter = fb.dataset.filter; drawResults($('#q').value); return; }
    const sc = e.target.closest('[data-scroll]');
    if (sc) { e.preventDefault(); const el = document.getElementById(sc.dataset.scroll); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } }
  });

  document.addEventListener('input', e => {
    if (e.target.id !== 'q') return;
    const q = e.target.value;
    history.replaceState(null, '', '#/search' + (q ? '?q=' + encodeURIComponent(q) : ''));
    drawResults(q);
  });

  document.addEventListener('keydown', e => {
    const inField = /^(INPUT|TEXTAREA)$/.test(document.activeElement && document.activeElement.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    if (e.key === '/' && !inField) { e.preventDefault(); openSearch(); return; }
    if (parse().path !== '/search') return;
    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    else if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'q') {
      const a = document.querySelector('#results a.active') || document.querySelector('#results a.res-topic, #results a.res-rule, #results .res-ex a');
      if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); }
    } else if (e.key === 'Escape') { history.length > 1 ? history.back() : (location.hash = '#/'); }
  });

  $('.back').addEventListener('click', e => { if (history.length > 1) { e.preventDefault(); history.back(); } });

  window.addEventListener('hashchange', () => {
    const p = parse(); const q = $('#q');
    if (p.path === '/search' && q) { const v = p.params.get('q') || ''; if (q.value !== v) q.value = v; drawResults(v); return; }
    route();
  });

  applyLang();
  route();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
