/* Lumen Academy demo: constellation canvas, catalogue with filters, course sheet, quiz,
   XP / levels / badges, certificate, EN/TR and light/dark. No dependencies.
   All user-visible text from data goes through textContent; only static i18n strings use innerHTML. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { CATEGORIES, COURSES, BADGES } = window.ACADEMY;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'lumen-academy-v1';
  const LEVEL_XP = 250;

  /* ---------- state ---------- */
  const fresh = () => ({ name: '', lang: 'en', theme: 'dark', done: [], quiz: {}, xp: 0, themes: ['dark'], days: [] });
  function load() {
    try { return { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch { return fresh(); }
  }
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked */ } };
  const set = (patch) => { state = { ...state, ...patch }; save(); render(); };
  const today = new Date().toISOString().slice(0, 10);
  if (!state.days.includes(today)) state = { ...state, days: [...state.days, today].slice(-30) };
  if (!['en', 'tr'].includes(state.lang)) state = { ...state, lang: (navigator.language || '').startsWith('tr') ? 'tr' : 'en' };

  const T = () => window.I18N[state.lang];
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ''));
  const text = (c) => c[state.lang];
  const catColor = (cat) => (state.theme === 'light' ? CATEGORIES[cat].light : CATEGORIES[cat].color);

  /* ---------- icons (48px line art) ---------- */
  const ICONS = {
    spark: '<path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6"/><circle cx="24" cy="24" r="5"/>',
    layers: '<path d="M24 8 42 17 24 26 6 17z"/><path d="m6 24 18 9 18-9M6 31l18 9 18-9"/>',
    pen: '<path d="M10 38l4-12L32 8l8 8-18 18z"/><path d="M28 12l8 8M10 38l12-4"/>',
    loop: '<path d="M36 18a13 13 0 1 0 2 10"/><path d="M38 9v9h-9"/>',
    check: '<circle cx="24" cy="24" r="16"/><path d="m16 24 6 6 11-12"/>',
    eye: '<path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/><path d="M24 24h.01"/>',
    lock: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6M24 29v5"/>',
    people: '<circle cx="17" cy="17" r="6"/><circle cx="33" cy="19" r="5"/><path d="M6 38c1-7 6-10 11-10s10 3 11 10M28 30c5-1 13 1 14 8"/>',
    agent: '<rect x="11" y="14" width="26" height="22" rx="6"/><path d="M24 8v6M18 24h.01M30 24h.01M19 31h10M6 22v6M42 22v6"/>',
    flow: '<rect x="6" y="8" width="12" height="10" rx="2"/><rect x="30" y="19" width="12" height="10" rx="2"/><rect x="6" y="30" width="12" height="10" rx="2"/><path d="M18 13h6v24h-6M24 24h6"/>'
  };
  const BADGE_ICONS = {
    first: '<path d="M12 3l8 14H4z"/>', quiz: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3 2.5V14M12 17h.01"/>',
    perfect: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', three: '<path d="M4 18l8-13 8 13zM8 18l4-6 4 6"/>',
    half: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16a8 8 0 0 0 0-16z" fill="currentColor"/>', all: '<path d="M5 12l4 4L19 6"/><path d="M5 19h14"/>',
    theme: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>', streak: '<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-7 1 2 2 3 3 3 0-2 0-4 0-6z"/>'
  };
  const svg = (paths, vb = 48, sw = 1.6) =>
    `<svg viewBox="0 0 ${vb} ${vb}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  /* ---------- derived numbers ---------- */
  const totalMin = COURSES.reduce((s, c) => s + c.min, 0);
  const levelOf = (xp) => Math.floor(xp / LEVEL_XP) + 1;
  const quizCount = () => Object.keys(state.quiz).length;
  const perfectAll = () => COURSES.every((c) => state.quiz[c.id] === 1);
  const earnedBadges = () => {
    const d = state.done.length;
    const tests = {
      first: d >= 1, quiz: quizCount() >= 1, perfect: Object.values(state.quiz).some((v) => v === 1), three: d >= 3,
      half: d >= COURSES.length / 2, all: d === COURSES.length, theme: state.themes.length >= 2, streak: state.days.length >= 2
    };
    return BADGES.filter((b) => tests[b]);
  };

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    $('#toast-text').textContent = msg;
    $('#toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2600);
  }
  function awardBadges(before) {
    const now = earnedBadges();
    now.filter((b) => !before.includes(b)).forEach((b, i) => setTimeout(() => toast(fmt(T().toastBadge, { b: T().badgeNames[b] })), 900 + i * 2800));
  }

  /* ---------- static text ---------- */
  function applyText() {
    const d = T();
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => { if (d[el.dataset.i18n] !== undefined) el.innerHTML = d[el.dataset.i18n]; });
    $$('[data-i18n-ph]').forEach((el) => { el.placeholder = d[el.dataset.i18nPh]; });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', d[el.dataset.i18nAria]));
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
  }

  /* ---------- player ---------- */
  function renderPlayer() {
    const d = T();
    const name = state.name || d.guest;
    const lvl = levelOf(state.xp);
    const rank = d.ranks[Math.min(lvl - 1, d.ranks.length - 1)];
    const inLevel = state.xp % LEVEL_XP;
    ['#avatar', '#hero-avatar'].forEach((s) => { $(s).textContent = name.trim().charAt(0) || 'G'; });
    $('#profile-name').textContent = name; $('#hero-name').textContent = name;
    $('#profile-level').textContent = `${d.level} ${lvl}`;
    $('#hero-level').textContent = `${d.level} ${lvl} · ${rank}`;
    $('#xp-current').textContent = `${state.xp} XP`;
    $('#xp-next').textContent = `/ ${(lvl) * LEVEL_XP} XP`;
    $('#xp-bar').style.width = `${(inLevel / LEVEL_XP) * 100}%`;
    $('#xp-track').setAttribute('aria-valuenow', String(Math.round((inLevel / LEVEL_XP) * 100)));
    $('#pc-done').textContent = state.done.length; $('#pc-quiz').textContent = quizCount();
    $('#streak-count').textContent = state.days.length;
    $('#stat-count').textContent = COURSES.length;
    $('#stat-time').textContent = `${Math.floor(totalMin / 60)}h ${totalMin % 60}m`;
    $('#stat-done').textContent = state.done.length;
    const earned = earnedBadges();
    $('#pc-badges').textContent = earned.length;
    $('#badges-count').textContent = `${earned.length} / ${BADGES.length}`;
    const strip = $('#badge-strip');
    strip.textContent = '';
    BADGES.forEach((b) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = `badge${earned.includes(b) ? ' earned' : ''}`;
      el.innerHTML = svg(BADGE_ICONS[b], 24, 1.7);
      const tip = document.createElement('span'); tip.className = 'tip';
      tip.textContent = `${d.badgeNames[b]} — ${d.badgeHints[b]}`;
      el.setAttribute('aria-label', tip.textContent); el.appendChild(tip);
      strip.appendChild(el);
    });
    const ready = state.done.length === COURSES.length && perfectAll();
    $('#cert-btn').disabled = !ready;
    $('#cert-status').textContent = ready ? d.certReady : fmt(d.certLocked, { n: COURSES.length });
  }

  /* ---------- particles for covers ---------- */
  function drawTriangle(ctx, x, y, s, rot, color, filled) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
    ctx.moveTo(0, -s); ctx.lineTo(s * 0.87, s * 0.5); ctx.lineTo(-s * 0.87, s * 0.5); ctx.closePath();
    if (filled) { ctx.fillStyle = color; ctx.fill(); } else { ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.restore();
  }
  function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function paintCover(canvas, course) {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rnd = seeded([...course.id].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7));
    const cols = palette();
    for (let i = 0; i < 16; i++) {
      ctx.globalAlpha = .35 + rnd() * .55;
      drawTriangle(ctx, rnd() * r.width, rnd() * r.height, 1.6 + rnd() * 2.4, rnd() * 6, i % 3 ? catColor(course.cat) : cols[i % cols.length], rnd() > .5);
    }
    ctx.globalAlpha = 1;
  }
  function cover(el, course) {
    el.style.setProperty('--c', catColor(course.cat));
    el.textContent = '';
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    const art = document.createElement('div'); art.className = 'thumb-art'; art.innerHTML = svg(ICONS[course.icon]);
    const xp = document.createElement('span'); xp.className = 'thumb-xp'; xp.textContent = `+${course.xp} XP`;
    el.append(cv, art, xp);
    if (state.done.includes(course.id)) { const d = document.createElement('span'); d.className = 'thumb-done'; d.textContent = '✓'; el.appendChild(d); }
    requestAnimationFrame(() => paintCover(cv, course));
  }

  /* ---------- catalogue ---------- */
  const filters = { q: '', cat: 'all', level: 'all', dur: 'all', sort: 'rec' };
  function matches(c) {
    const t = text(c);
    const hay = `${t.title} ${t.summary} ${t.chapters.map((x) => x.join(' ')).join(' ')} ${CATEGORIES[c.cat][state.lang]}`.toLowerCase();
    return (!filters.q || hay.includes(filters.q.toLowerCase()))
      && (filters.cat === 'all' || c.cat === filters.cat)
      && (filters.level === 'all' || c.level === filters.level)
      && (filters.dur === 'all' || (filters.dur === 'short' ? c.min <= 12 : c.min > 12));
  }
  function chip(label, count, pressed, onClick, dot) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.setAttribute('aria-pressed', String(pressed));
    if (dot) { const i = document.createElement('i'); i.style.background = dot; b.appendChild(i); }
    b.append(document.createTextNode(label));
    const n = document.createElement('span'); n.className = 'n'; n.textContent = count; b.appendChild(n);
    b.addEventListener('click', onClick);
    return b;
  }
  const LEVEL_DOTS = { beginner: 'var(--success)', intermediate: 'var(--label)', advanced: 'var(--danger)' };
  function renderChips() {
    const d = T();
    const cc = $('#category-chips'); cc.textContent = '';
    cc.appendChild(chip(d.all, COURSES.length, filters.cat === 'all', () => { filters.cat = 'all'; renderCatalog(); }));
    Object.keys(CATEGORIES).forEach((k) => cc.appendChild(chip(CATEGORIES[k][state.lang], COURSES.filter((c) => c.cat === k).length,
      filters.cat === k, () => { filters.cat = k; renderCatalog(); }, catColor(k))));
    const lc = $('#level-chips'); lc.textContent = '';
    lc.appendChild(chip(d.allLevels, COURSES.length, filters.level === 'all', () => { filters.level = 'all'; renderCatalog(); }));
    ['beginner', 'intermediate', 'advanced'].forEach((l) => lc.appendChild(chip(d[l], COURSES.filter((c) => c.level === l).length,
      filters.level === l, () => { filters.level = l; renderCatalog(); }, LEVEL_DOTS[l])));
  }
  function card(c) {
    const d = T(), t = text(c), done = state.done.includes(c.id);
    const a = document.createElement('article'); a.className = `card${done ? ' is-done' : ''}`;
    const th = document.createElement('div'); th.className = 'thumb'; cover(th, c);
    const body = document.createElement('div'); body.className = 'card-body';
    const top = document.createElement('div'); top.className = 'card-top';
    const cat = document.createElement('span'); cat.className = 'cat';
    const dot = document.createElement('i'); dot.style.background = catColor(c.cat);
    cat.append(dot, document.createTextNode(CATEGORIES[c.cat][state.lang]));
    const lvl = document.createElement('span'); lvl.className = `lvl lvl-${c.level}`; lvl.textContent = d[c.level];
    top.append(cat, lvl);
    const h = document.createElement('h3'); const open = document.createElement('button');
    open.type = 'button'; open.className = 'card-open'; open.textContent = t.title; open.addEventListener('click', () => openDetail(c));
    h.appendChild(open);
    const p = document.createElement('p'); p.className = 'summary'; p.textContent = t.summary;
    const foot = document.createElement('div'); foot.className = 'card-foot';
    const meta = document.createElement('span'); meta.className = 'meta'; meta.innerHTML = svg('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', 24, 1.8);
    meta.querySelector('svg').setAttribute('width', '13'); meta.append(document.createTextNode(`${c.min} min`));
    const tg = document.createElement('button'); tg.type = 'button'; tg.className = 'done-toggle';
    tg.innerHTML = svg('<path d="M5 12l5 5L20 7"/>', 24, 2); tg.append(document.createTextNode(done ? d.completed : d.complete));
    tg.setAttribute('aria-label', `${done ? d.markUndo : d.markDone}: ${t.title}`);
    tg.addEventListener('click', () => toggleDone(c));
    foot.append(meta, tg);
    body.append(top, h, p, foot);
    a.append(th, body);
    return a;
  }
  function renderCatalog() {
    const d = T();
    renderChips();
    let list = COURSES.filter(matches);
    if (filters.sort === 'short') list = [...list].sort((a, b) => a.min - b.min);
    if (filters.sort === 'xp') list = [...list].sort((a, b) => b.xp - a.xp);
    const grid = $('#grid'); grid.textContent = '';
    if (!list.length) {
      const e = document.createElement('div'); e.className = 'empty';
      const h = document.createElement('h3'); h.textContent = d.emptyT;
      const p = document.createElement('p'); p.textContent = d.emptyP;
      const b = document.createElement('button'); b.className = 'btn btn-primary'; b.type = 'button'; b.textContent = d.clear; b.addEventListener('click', clearFilters);
      e.append(h, p, b); grid.appendChild(e);
    } else list.forEach((c) => grid.appendChild(card(c)));
    $('#results').innerHTML = list.length === COURSES.length ? fmt(d.results, { n: COURSES.length }) : fmt(d.resultsSome, { n: list.length, t: COURSES.length });
    $('#clear-filters').hidden = !(filters.q || filters.cat !== 'all' || filters.level !== 'all' || filters.dur !== 'all');
  }
  function clearFilters() {
    Object.assign(filters, { q: '', cat: 'all', level: 'all', dur: 'all' });
    $('#search').value = ''; $('#duration').value = 'all';
    renderCatalog();
  }
  $('#search').addEventListener('input', (e) => { filters.q = e.target.value.slice(0, 60); renderCatalog(); });
  $('#duration').addEventListener('change', (e) => { filters.dur = e.target.value; renderCatalog(); });
  $('#sort').addEventListener('change', (e) => { filters.sort = e.target.value; renderCatalog(); });
  $('#clear-filters').addEventListener('click', clearFilters);
  addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); $('#search').focus(); }
  });

  /* ---------- completion ---------- */
  function toggleDone(c) {
    const before = earnedBadges();
    if (state.done.includes(c.id)) {
      set({ done: state.done.filter((x) => x !== c.id), xp: Math.max(0, state.xp - c.xp) });
    } else {
      set({ done: [...state.done, c.id], xp: state.xp + c.xp });
      toast(fmt(T().toastDone, { xp: c.xp }));
      awardBadges(before);
    }
    if ($('#detail').open) openDetail(c);
  }

  /* ---------- detail sheet ---------- */
  let current = null;
  function openDetail(c) {
    current = c;
    const d = T(), t = text(c), done = state.done.includes(c.id);
    cover($('#detail-cover'), c);
    const bd = $('#detail-badges'); bd.textContent = '';
    const cat = document.createElement('span'); cat.className = 'cat';
    const dot = document.createElement('i'); dot.style.background = catColor(c.cat);
    cat.append(dot, document.createTextNode(CATEGORIES[c.cat][state.lang]));
    const lvl = document.createElement('span'); lvl.className = `lvl lvl-${c.level}`; lvl.textContent = d[c.level];
    bd.append(cat, lvl);
    $('#detail-title').textContent = t.title;
    $('#detail-summary').textContent = t.summary;
    const ch = $('#detail-chapters'); ch.textContent = '';
    t.chapters.forEach(([h, p]) => {
      const s = document.createElement('div'); s.className = 'chapter';
      const hh = document.createElement('h4'); hh.textContent = h;
      const pp = document.createElement('p'); pp.textContent = p;
      s.append(hh, pp); ch.appendChild(s);
    });
    $('#detail-case').textContent = t.case;
    $('#detail-meta').textContent = `${c.min} min · +${c.xp} XP${state.quiz[c.id] !== undefined ? ` · quiz ${Math.round(state.quiz[c.id] * 100)}%` : ''}`;
    $('#detail-toggle').textContent = done ? d.markUndo : d.markDone;
    if (!$('#detail').open) $('#detail').showModal();
  }
  $('#detail-toggle').addEventListener('click', () => current && toggleDone(current));
  $('#detail-quiz').addEventListener('click', () => { if (current) { $('#detail').close(); startQuiz(current); } });

  /* ---------- quiz ---------- */
  let quiz = null;
  function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function startQuiz(c) {
    const items = text(c).quiz.map((q) => {
      const opts = shuffle(q.a.map((label, i) => ({ label, ok: i === q.c })));
      return { ...q, opts };
    });
    quiz = { c, items, i: 0, score: 0 };
    $('#quiz-title').textContent = text(c).title;
    renderQuestion();
    if (!$('#quiz').open) $('#quiz').showModal();
  }
  function renderQuestion() {
    const d = T(), { items, i } = quiz, q = items[i];
    $('#quiz-step').textContent = fmt(d.question, { i: i + 1, n: items.length });
    $('#quiz-bar').style.width = `${(i / items.length) * 100}%`;
    const body = $('#quiz-body'); body.textContent = '';
    const p = document.createElement('p'); p.className = 'quiz-q'; p.textContent = q.q;
    const box = document.createElement('div'); box.className = 'options';
    const fb = document.createElement('p'); fb.className = 'feedback'; fb.setAttribute('aria-live', 'polite');
    const foot = $('#quiz-foot'); foot.textContent = '';
    const meta = document.createElement('span'); meta.className = 'meta'; meta.textContent = `+${quiz.c.xp} XP`;
    const next = document.createElement('button'); next.type = 'button'; next.className = 'btn btn-primary'; next.disabled = true;
    next.textContent = i + 1 < items.length ? d.next : d.finish;
    next.addEventListener('click', () => { quiz.i += 1; if (quiz.i < items.length) renderQuestion(); else renderResult(); });
    q.opts.forEach((o, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'option';
      const key = document.createElement('span'); key.className = 'key'; key.textContent = 'ABC'[k];
      b.append(key, document.createTextNode(o.label));
      b.addEventListener('click', () => {
        $$('.option', box).forEach((x, n) => { x.disabled = true; if (q.opts[n].ok) x.classList.add('correct'); });
        if (!o.ok) b.classList.add('wrong'); else quiz.score += 1;
        fb.textContent = '';
        const strong = document.createElement('b'); strong.textContent = `${o.ok ? d.correct : d.wrong} `;
        fb.append(strong, document.createTextNode(q.why));
        next.disabled = false; next.focus();
      });
      box.appendChild(b);
    });
    body.append(p, box, fb);
    foot.append(meta, next);
  }
  function renderResult() {
    const d = T(), { c, items, score } = quiz;
    const before = earnedBadges();
    const ratio = score / items.length;
    const prev = state.quiz[c.id];
    const bonus = prev === undefined ? Math.round(c.xp * 0.4 * ratio) : 0;
    set({ quiz: { ...state.quiz, [c.id]: Math.max(prev ?? 0, ratio) }, xp: state.xp + bonus });
    awardBadges(before);
    $('#quiz-bar').style.width = '100%';
    $('#quiz-step').textContent = d.done;
    const body = $('#quiz-body'); body.textContent = '';
    const r = document.createElement('div'); r.className = 'result';
    const b = document.createElement('b'); b.textContent = `${Math.round(ratio * 100)}%`;
    const s = document.createElement('span'); s.textContent = `${fmt(d.score, { s: score, n: items.length })}${bonus ? ` · ${fmt(d.earned, { xp: bonus })}` : ''}`;
    r.append(b, s); body.appendChild(r);
    const foot = $('#quiz-foot'); foot.textContent = '';
    const again = document.createElement('button'); again.type = 'button'; again.className = 'btn btn-ghost'; again.textContent = d.retry;
    again.addEventListener('click', () => startQuiz(c));
    const close = document.createElement('button'); close.type = 'button'; close.className = 'btn btn-primary'; close.textContent = d.close;
    close.addEventListener('click', () => $('#quiz').close());
    foot.append(again, close);
  }
  $('#hero-quiz').addEventListener('click', () => startQuiz(COURSES[Math.floor(Math.random() * COURSES.length)]));

  /* ---------- dialogs ---------- */
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
  $$('dialog').forEach((dl) => dl.addEventListener('click', (e) => { if (e.target === dl) dl.close(); }));
  $('#profile-btn').addEventListener('click', () => { $('#profile-input').value = state.name; $('#profile-dialog').showModal(); });
  $('#profile-form').addEventListener('submit', () => {
    const v = $('#profile-input').value.replace(/[\u0000-\u001f]/g, '').trim().slice(0, 24);
    if (v) { set({ name: v }); toast(T().toastSaved); }
  });
  $('#cert-btn').addEventListener('click', () => {
    $('#cert-name').textContent = state.name || T().guest;
    $('#certificate').showModal();
    requestAnimationFrame(() => constellation($('#cert-constellation'), 220));
  });

  /* ---------- theme + language ---------- */
  $('#theme-toggle').addEventListener('click', () => {
    const before = earnedBadges();
    const theme = state.theme === 'dark' ? 'light' : 'dark';
    set({ theme, themes: [...new Set([...state.themes, theme])] });
    awardBadges(before);
  });
  $$('.lang button').forEach((b) => b.addEventListener('click', () => set({ lang: b.dataset.lang })));

  /* ---------- constellation ---------- */
  function palette() {
    return state.theme === 'light'
      ? ['#6d3bf5', '#b8790a', '#0f7a52', '#9333ea', '#2563eb', '#db2777']
      : ['#8052ff', '#ffb829', '#3dbd9c', '#c084fc', '#7da2ff', '#f472b6'];
  }
  let mouse = { x: -1e5, y: -1e5 };
  addEventListener('pointermove', (e) => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
  function constellation(canvas, density = 520) {
    if (!canvas) return;
    if (canvas.__raf) cancelAnimationFrame(canvas.__raf);
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = r.width, h = r.height, R = Math.min(w, h) * 0.42, cols = palette();
    const N = w < 600 ? Math.round(density * 0.7) : density;
    /* points on a sphere (Fibonacci lattice) with a little jitter, rotated around Y */
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.39996 + Math.random() * .3;
      const k = 0.82 + Math.random() * 0.22;
      return { x: Math.cos(th) * rad * k, y: y * k, z: Math.sin(th) * rad * k, c: cols[i % cols.length], f: Math.random() > .55, rot: Math.random() * 6, ox: 0, oy: 0 };
    });
    const amb = Array.from({ length: 36 }, () => ({ x: Math.random() * w, y: Math.random() * h, s: 0.8 + Math.random() * 1.4, c: cols[Math.floor(Math.random() * cols.length)], o: .1 + Math.random() * .25, p: Math.random() * 6 }));
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    const start = performance.now();
    function frame(now) {
      const t = (now - start) / 1000;
      if (visible || reduce) {
        ctx.clearRect(0, 0, w, h);
        amb.forEach((a) => { ctx.globalAlpha = a.o * (reduce ? 1 : .65 + .35 * Math.sin(t + a.p)); drawTriangle(ctx, a.x, a.y, a.s, 0, a.c, false); });
        const ang = reduce ? .6 : t * 0.12, ca = Math.cos(ang), sa = Math.sin(ang), tilt = -0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
        const rect = canvas.getBoundingClientRect(), mx = mouse.x - rect.left, my = mouse.y - rect.top;
        for (const p of pts) {
          const x1 = p.x * ca + p.z * sa, z1 = -p.x * sa + p.z * ca;
          const y2 = p.y * ct - z1 * st, z2 = p.y * st + z1 * ct;
          const persp = 1 / (1.9 - z2 * .6);
          let sx = w / 2 + x1 * R * persp * 1.5, sy = h / 2 + y2 * R * persp * 1.5;
          /* pointer pushes nearby triangles away; they ease back */
          const dx = sx + p.ox - mx, dy = sy + p.oy - my, dist = Math.hypot(dx, dy);
          if (!reduce && dist < 90) { const f = (90 - dist) / 90 * 6; p.ox += dx / (dist || 1) * f; p.oy += dy / (dist || 1) * f; }
          p.ox *= .92; p.oy *= .92;
          sx += p.ox; sy += p.oy;
          ctx.globalAlpha = Math.max(.12, Math.min(1, .25 + (z2 + 1) * .4));
          drawTriangle(ctx, sx, sy, (1 + (z2 + 1) * 1.3), p.rot + t * .3 * (reduce ? 0 : 1), p.c, p.f);
        }
        ctx.globalAlpha = 1;
      }
      if (!reduce) canvas.__raf = requestAnimationFrame(frame);
    }
    canvas.__raf = requestAnimationFrame(frame);
  }

  /* ---------- render ---------- */
  function render() {
    document.documentElement.dataset.theme = state.theme;
    document.querySelector('meta[name="theme-color"]').content = state.theme === 'dark' ? '#000000' : '#ffffff';
    applyText();
    renderPlayer();
    renderCatalog();
  }
  /* the constellation is rebuilt only when its palette (theme) or size changes */
  let lastTheme = null;
  function refreshConstellation(force = false) {
    if (force || lastTheme !== state.theme) { lastTheme = state.theme; constellation($('#constellation')); }
  }
  $('#theme-toggle').addEventListener('click', () => refreshConstellation());
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { refreshConstellation(true); renderCatalog(); }, 200);
  });
  save();
  render();
  refreshConstellation();
})();
