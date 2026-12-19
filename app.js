/* Core of the Daksh Learning classroom: registry, storage, router, shell.
   Content lives in modules/*.js and registers itself with LMS.module / LMS.lesson.
   Widgets live in widgets.js and sheet.js and register with LMS.widget. */
(function () {
  'use strict';
  var LMS = window.LMS = { programs: [], modules: [], widgets: {}, _uid: 0 };

  /* ---------- registry ---------- */
  LMS.program = function (p) { LMS.programs.push(p); };
  LMS.module = function (m) { m.lessons = []; LMS.modules.push(m); };
  LMS.lesson = function (mid, l) {
    var m = LMS.modules.filter(function (x) { return x.id === mid; })[0];
    if (!m) { console.error('Unknown module ' + mid); return; }
    l.key = mid + '-' + l.id; l.mod = m; m.lessons.push(l);
  };
  LMS.widget = function (name, fn) { LMS.widgets[name] = fn; };

  /* ---------- small helpers ---------- */
  LMS.uid = function () { return 'u' + (++LMS._uid); };
  var h = LMS.h = function (tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  };
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  LMS.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  LMS.fmt = function (n, kind) {
    if (typeof n !== 'number' || !isFinite(n)) return '–';
    var r = Number(n.toFixed(2));
    if (kind === 'pct') return Number((n * 100).toFixed(2)) + '%';
    if (kind === 'inr') return '₹' + r.toLocaleString('en-IN');
    return r.toLocaleString('en-IN');
  };
  LMS.copy = function (text, btn) {
    var old = btn ? btn.textContent : '';
    function done(ok) {
      if (!btn) return;
      btn.textContent = ok ? 'Copied' : 'Copy blocked: select the text and copy by hand';
      setTimeout(function () { btn.textContent = old; }, 2000);
    }
    try { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); }
    catch (e) { done(false); }
  };
  /* html helpers for authoring content */
  LMS.tbl = function (heads, rows) {
    return '<table><thead><tr>' + heads.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  };
  LMS.ul = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  LMS.ol = function (a) { return '<ol>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; };

  /* ---------- progress storage (this browser only) ---------- */
  var mem = null;
  function blank() { return { lessons: {}, quiz: {}, checks: {}, notes: {}, games: {}, days: [], seen: [] }; }
  LMS.store = {
    get: function () {
      var p = null;
      try { var s = localStorage.getItem('dac.progress.v1'); if (s) p = JSON.parse(s); } catch (e) { }
      if (!p) p = mem || blank();
      ['lessons', 'quiz', 'checks', 'notes'].forEach(function (k) { if (!p[k]) p[k] = {}; });
      ['days', 'seen'].forEach(function (k) { if (!Array.isArray(p[k])) p[k] = []; });
      if (!p.games) p.games = {};
      return p;
    },
    set: function (p) {
      mem = p;
      try { localStorage.setItem('dac.progress.v1', JSON.stringify(p)); } catch (e) { }
      window.dispatchEvent(new Event('lms-progress'));
    },
    update: function (fn) { var p = LMS.store.get(); fn(p); LMS.store.set(p); }
  };

  /* ---------- progress maths ---------- */
  function realModules(pid) { return LMS.modules.filter(function (m) { return !m.soon && (!pid || m.program === pid); }); }
  function progOf(m) { return LMS.programs.filter(function (p) { return p.id === m.program; })[0]; }
  function progDone(pr) { var d = 0, t = 0; realModules(pr.id).forEach(function (m) { t += m.lessons.length; d += modDone(m); }); return { done: d, total: t }; }
  function modDone(m) { var p = LMS.store.get(); return m.lessons.filter(function (l) { return p.lessons[l.key]; }).length; }
  function overall(pid) {
    var tot = 0, done = 0;
    realModules(pid).forEach(function (m) { tot += m.lessons.length; done += modDone(m); });
    return tot ? Math.round(done / tot * 100) : 0;
  }

  /* ---------- rendering ---------- */
  var app, side;
  function renderBlock(b) {
    if (b.t === 'html') return h('div', { class: 'prose', html: b.html });
    if (b.t === 'callout') return h('aside', { class: 'callout ' + (b.kind || '') }, h('strong', null, b.title || ''), h('div', { html: b.html }));
    var f = LMS.widgets[b.t];
    return f ? f(b) : h('p', null, 'Missing widget: ' + b.t);
  }
  function wrapTables(root) {
    Array.prototype.slice.call(root.querySelectorAll('table:not(.sheet)')).forEach(function (t) {
      if (t.parentNode.classList && t.parentNode.classList.contains('tablewrap')) return;
      var w = h('div', { class: 'tablewrap' });
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
  }

  function renderSide(cur) {
    var p = LMS.store.get();
    side.replaceChildren();
    var pr = cur.prog;
    if (!pr) return;
    side.append(h('a', { class: 'backlink', href: '#home' }, '← All programs'), h('a', { class: 'modlink', href: '#' + pr.id, style: 'font-size:1.15rem' }, pr.title));
    LMS.modules.filter(function (m) { return m.program === pr.id; }).forEach(function (m) {
      if (m.soon) {
        side.append(h('h6', null, 'Module ' + m.num), h('div', { class: 'soon' }, m.title + ' (coming soon)'));
        return;
      }
      var open = cur.mod && cur.mod.id === m.id || (!cur.mod && m.id === realModules(pr.id)[0].id);
      side.append(h('h6', null, 'Module ' + m.num + ' · ' + modDone(m) + ' of ' + m.lessons.length + ' done'));
      side.append(h('a', { class: 'modlink', href: '#' + m.id, 'aria-current': cur.mod === m && !cur.lesson ? 'page' : null }, m.title));
      if (open) {
        side.append(h('ol', null, m.lessons.map(function (l, i) {
          var done = !!p.lessons[l.key];
          return h('li', { class: done ? 'done' : '' }, h('a', { href: '#' + l.key, 'aria-current': cur.lesson === l ? 'page' : null },
            h('span', { class: 'tick', 'aria-hidden': 'true' }, done ? '✓' : String(i + 1)), h('span', null, l.title, done ? h('span', { class: 'sr', style: 'position:absolute;left:-9999px' }, ' (completed)') : null)));
        })));
      }
    });
    var pct = overall(pr.id);
    var bar = document.getElementById('overallBar'), txt = document.getElementById('overallTxt');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = pct + '% done';
  }

  function band(fxLabel, title, lede, extra) {
    return h('section', { class: 'band' }, h('div', { class: 'wrap' + (fxLabel === 'Welcome' ? ' wide' : '') },
      fxLabel === 'Welcome' ? h('img', { class: 'home-logo', src: BRAND.logo, alt: 'Daksh Learning logo' }) : null,
      fxLabel === 'Welcome' ? h('div', { class: 'stickers', 'aria-hidden': 'true' }, h('span', { class: 's1' }, '\uD83D\uDD25'), h('span', { class: 's2' }, '\uD83D\uDCCA'), h('span', { class: 's3' }, '\uD83C\uDFAE'), h('span', { class: 's4' }, '\u2728'), h('span', { class: 's5' }, '\uD83E\uDDE0')) : null,
      h('div', { class: 'fx' }, h('b', null, 'fx'), fxLabel),
      h('h1', null, title), lede ? h('p', { class: 'lede' }, lede) : null, extra));
  }

  function groups(progs, cards) {
    var order = [], out = [];
    progs.forEach(function (pr) {
      var g = pr.group || 'Programs';
      if (order.indexOf(g) < 0) order.push(g);
    });
    order.forEach(function (g) {
      var items = cards.filter(function (c, i) { return (progs[i].group || 'Programs') === g; });
      out.push(h('h2', null, g), h('div', { class: 'progs' }, items));
    });
    return out;
  }

  /* ---------- classes (Phase 1): who sees which program ----------
     LMS.me is undefined while loading, then the object from DLClasses.me().
     LMS.allowed is null (show everything) or a list of program ids. */
  LMS.me = undefined; LMS.allowed = null;
  LMS.setMe = function (me) {
    LMS.me = me || { ready: false };
    LMS.allowed = window.DLClasses ? DLClasses.allowedPrograms(LMS.me) : null;
    var tl = document.getElementById('teachLink');
    if (tl) tl.hidden = !(LMS.me && LMS.me.staff);
    route();
  };
  function allowed(pid) { return !LMS.allowed || LMS.allowed.indexOf(pid) >= 0; }
  function visiblePrograms() { return LMS.programs.filter(function (pr) { return allowed(pr.id); }); }

  function joinBox() {
    var inp = h('input', { type: 'text', class: 'codein', placeholder: 'e.g. DGMC-AIBA-26', 'aria-label': 'Class code', maxlength: '32', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false' });
    function go(e) {
      if (e) e.preventDefault();
      var code = window.DLClasses ? DLClasses.cleanCode(inp.value) : inp.value.trim();
      if (code) location.href = '/join/' + encodeURIComponent(code);
      else inp.focus();
    }
    return h('form', { class: 'joinbox', onSubmit: go }, inp, h('button', { class: 'btn', type: 'submit' }, 'Join class'));
  }

  // Phase 4: the 6-character code shown on the projector during a lecture.
  function hereBox() {
    var inp = h('input', { type: 'text', class: 'codein', placeholder: 'code on the screen', 'aria-label': 'Attendance code', maxlength: '8', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', inputmode: 'text' });
    function go(e) {
      if (e) e.preventDefault();
      var code = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code) location.href = '/here/' + encodeURIComponent(code);
      else inp.focus();
    }
    return h('form', { class: 'joinbox', onSubmit: go }, inp, h('button', { class: 'btn', type: 'submit' }, 'Mark attendance'));
  }

  function classesSection() {
    var me = LMS.me;
    if (me === undefined) return h('p', { class: 'muted' }, 'Loading your classes\u2026');
    if (!me || !me.ready || !me.profile) return null;
    var list = me.classes.map(function (k) {
      var pr = LMS.programs.filter(function (x) { return x.id === k.program_id; })[0];
      return h('a', { class: 'card', href: '#' + k.program_id }, h('span', { class: 'tag' }, k.code),
        h('h3', null, k.title), h('p', null, pr ? pr.title : ''),
        h('p', { class: 'muted' }, [k.college, k.batch].filter(Boolean).join(' \u00b7 ')));
    });
    return h('div', { id: 'myclasses' },
      h('h2', null, 'My classes'),
      list.length ? h('div', { class: 'progs' }, list) : h('p', { class: 'muted' }, me.staff ? 'You have not joined any class. As a trainer you can see every program.' : 'You have not joined a class yet. Ask your trainer for the class code or join link.'),
      leaderboardBox(me.classes),
      me.classes.length ? h('div', { class: 'joinrow' }, h('span', { class: 'muted' }, 'In a lecture now?'), hereBox()) : null,
      h('div', { class: 'joinrow' }, h('span', { class: 'muted' }, 'Got a class code?'), joinBox()),
      h('p', { class: 'muted small' }, h('a', { href: '/profile.html?next=%2F' }, 'Edit my profile'), me.staff ? [' \u00b7 ', h('a', { href: '/teach' }, 'Trainer page')] : null));
  }

  // Phase 2: top students by XP in one of my classes. Hidden until the database has the leaderboard.
  function leaderboardBox(classes) {
    if (!LMS.sync || !LMS.sync.leaderboard || !classes || !classes.length) return null;
    var board = h('div', { class: 'lbbox', hidden: true });
    var pick = classes.length > 1 ? h('select', { class: 'lbpick', 'aria-label': 'Class for the leaderboard', onChange: function () { LMS.sync.leaderboard(board, pick.value); } },
      classes.map(function (k) { return h('option', { value: k.id }, k.code); })) : null;
    var wrap = h('section', { class: 'lbwrap', 'aria-label': 'Class leaderboard', hidden: true },
      h('div', { class: 'lbhead' }, h('h3', null, '\uD83C\uDFC6 Class leaderboard'), pick), board);
    new MutationObserver(function () { wrap.hidden = board.hidden; }).observe(board, { attributes: true, attributeFilter: ['hidden'] });
    LMS.sync.leaderboard(board, classes[0].id);
    return wrap;
  }

  LMS.band = band;

  function viewHome() {
    var progs = LMS.me === undefined ? [] : visiblePrograms();
    var cards = progs.map(function (pr) {
      if (pr.soon) return h('div', { class: 'card soon' }, h('span', { class: 'tag' }, 'Coming soon'), h('h3', null, pr.title), h('p', null, pr.blurb));
      var d = progDone(pr), mods = realModules(pr.id).length;
      return h('a', { class: 'card', href: '#' + pr.id }, h('span', { class: 'tag' }, d.done + ' of ' + d.total + ' lessons done'),
        h('h3', null, pr.title), h('p', null, pr.blurb), h('p', { class: 'muted' }, mods + ' of ' + LMS.modules.filter(function (m) { return m.program === pr.id; }).length + ' modules live' + (pr.level ? ' \u00b7 ' + pr.level : '')));
    });
    return [
      band('Welcome', 'Level up your skills. No cap.', 'Bite-sized lessons, games, streaks and badges. Learn real skills and actually enjoy it.',
        h('div', { class: 'cta' }, h('button', { class: 'btn', onClick: function () { var e = document.getElementById('programs'); if (e) e.scrollIntoView({ behavior: 'smooth' }); } }, 'Pick a program'), h('a', { class: 'btn ghost', href: '#arcade' }, '\uD83C\uDFAE Play the arcade'))),
      h('div', { class: 'wrap wide section' }, h('div', { class: 'pq' }, LMS.gam.playerCard(), LMS.gam.quoteCard()), classesSection(), h('div', { id: 'programs' }, groups(progs, cards)),
        h('p', { class: 'muted', id: 'syncnote' }, LMS.sync ? LMS.sync.note() : 'Your progress is saved in this browser on this device. Use the same browser to pick up where you stopped.'))
    ];
  }

  function viewProgram(pr) {
    var cards = LMS.modules.filter(function (m) { return m.program === pr.id; }).map(function (m) {
      if (m.soon) return h('div', { class: 'card soon' }, h('span', { class: 'tag' }, 'Coming soon'), h('h3', null, 'Module ' + m.num), h('p', null, m.title));
      return h('a', { class: 'card', href: '#' + m.id }, h('span', { class: 'tag' }, modDone(m) + ' of ' + m.lessons.length + ' lessons done'),
        h('h3', null, 'Module ' + m.num + ': ' + m.title), h('p', null, m.blurb), h('p', { class: 'muted' }, m.hours + ' hours \u00b7 ' + m.lessons.length + ' lessons'));
    });
    var first = realModules(pr.id)[0];
    return [
      band('Program', pr.title, pr.blurb, h('div', { class: 'cta' }, first ? h('a', { class: 'btn', href: '#' + first.id }, 'Start Module ' + first.num) : null, h('a', { class: 'btn ghost', href: '#home' }, '\u2190 All programs'))),
      h('div', { class: 'wrap section' },
        h('h2', null, 'Modules'), h('div', { class: 'cards' }, cards),
        h('h2', null, 'How every lesson works'),
        h('ol', { class: 'how' },
          h('li', null, h('b', null, 'Learn'), 'The idea explained from zero, in plain words.'),
          h('li', null, h('b', null, 'See'), 'Worked examples from media and from other industries you may work in.'),
          h('li', null, h('b', null, 'Try it'), 'Calculators, drills and a real spreadsheet you can type into.'),
          h('li', null, h('b', null, 'Check'), 'Cue questions and quizzes with instant feedback.')))
    ];
  }

  function viewModule(m) {
    var p = LMS.store.get();
    var items = m.lessons.map(function (l, i) {
      var done = !!p.lessons[l.key];
      return h('li', { class: done ? 'done' : '' }, h('a', { href: '#' + l.key },
        h('span', { class: 'num' }, String(i + 1)), h('span', { class: 't' }, l.title), h('span', { class: 'm' }, l.minutes + ' min'), h('span', { class: 'st' }, done ? 'DONE' : 'TODO')));
    });
    var next = m.lessons.filter(function (l) { return !p.lessons[l.key]; })[0] || m.lessons[0];
    return [
      band('Module ' + m.num, m.title, m.blurb, h('div', { class: 'cta' }, h('a', { class: 'btn', href: '#' + next.key }, modDone(m) ? 'Continue: ' + next.title : 'Start lesson 1'), h('a', { class: 'btn ghost', href: '#' + m.program }, '\u2190 Modules'))),
      h('div', { class: 'wrap section' },
        h('h2', null, 'What you will be able to do'), h('div', { class: 'prose', html: LMS.ol(m.outcomes || []) }),
        h('h2', null, 'Lessons (' + m.hours + ' hours in total)'), h('ul', { class: 'lessonlist' }, items))
    ];
  }

  function viewLesson(l) {
    var m = l.mod, idx = m.lessons.indexOf(l), p = LMS.store.get();
    var prev = m.lessons[idx - 1], next = m.lessons[idx + 1];
    var secs = l.sections.map(function (s, i) {
      return h('section', { class: 'section' }, h('h2', null, s.title), s.blocks.map(renderBlock));
    });
    var doneBtn = h('button', { class: 'btn' + (p.lessons[l.key] ? ' ghost' : ''), onClick: function () {
      var was = !!LMS.store.get().lessons[l.key];
      LMS.store.update(function (q) { if (was) delete q.lessons[l.key]; else q.lessons[l.key] = true; });
      doneBtn.textContent = !was ? 'Done \u2705 Tap to undo' : 'Mark lesson complete';
      if (!was) LMS.gam.lessonDone();
      doneBtn.classList.toggle('ghost', !was);
    } }, p.lessons[l.key] ? 'Done \u2705 Tap to undo' : 'Mark lesson complete');
    return [
      band('Lesson ' + (idx + 1) + ' of ' + m.lessons.length + ' · ' + l.minutes + ' min', l.title, l.intro),
      h('div', { class: 'wrap' }, secs, LMS.gam.quoteCard({ seed: idx + m.num * 7, label: 'Brain break', shuffle: false }),
        h('div', { class: 'lessonnav' },
          prev ? h('a', { class: 'btn ghost', href: '#' + prev.key }, '← ' + prev.title) : h('a', { class: 'btn ghost', href: '#' + m.id }, '← Module overview'),
          doneBtn,
          next ? h('a', { class: 'btn', href: '#' + next.key }, next.title + ' →') : h('a', { class: 'btn', href: '#' + m.program }, 'Back to all modules')))
    ];
  }

  function parse() {
    var hash = location.hash.replace(/^#/, '');
    var cur = { view: 'home' };
    if (!hash || hash === 'home') return cur;
    if (hash === 'arcade' || hash.indexOf('arcade-') === 0) { cur.view = 'arcade'; cur.game = hash.slice(7) || null; return cur; }
    var pr = LMS.programs.filter(function (x) { return x.id === hash && !x.soon && allowed(x.id); })[0];
    if (pr) { cur.view = 'program'; cur.prog = pr; return cur; }
    var mod = LMS.modules.filter(function (x) { return hash === x.id || hash.indexOf(x.id + '-') === 0; })[0];
    if (!mod || mod.soon || !allowed(mod.program)) return cur;
    cur.mod = mod; cur.prog = progOf(mod); cur.view = 'module';
    if (hash !== mod.id) {
      var l = mod.lessons.filter(function (x) { return x.key === hash; })[0];
      if (l) { cur.lesson = l; cur.view = 'lesson'; }
    }
    return cur;
  }

  var lastKey = null;
  function route() {
    var cur = parse();
    var nodes = cur.view === 'lesson' ? viewLesson(cur.lesson) : cur.view === 'module' ? viewModule(cur.mod) : cur.view === 'program' ? viewProgram(cur.prog) : cur.view === 'arcade' ? LMS.viewArcade(cur.game) : viewHome();
    nodes.push(h('footer', { class: 'brandfoot' }, h('img', { src: BRAND.logo, alt: '' }), 'Daksh Learning'));
    app.replaceChildren.apply(app, nodes);
    wrapTables(app);
    var hasSide = cur.view === 'module' || cur.view === 'lesson';
    document.body.classList.toggle('no-side', !hasSide);
    var ov = document.querySelector('.overall'); if (ov) ov.classList.toggle('hidden', !cur.prog);
    renderSide(hasSide ? cur : {});
    document.body.classList.remove('nav-open');
    var mb = document.getElementById('menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false');
    var key = cur.view + (cur.game || '') + (cur.lesson ? cur.lesson.key : cur.mod ? cur.mod.id : cur.prog ? cur.prog.id : '');
    if (key !== lastKey) { window.scrollTo(0, 0); lastKey = key; }
    document.title = (cur.view === 'arcade' ? 'Arcade | ' : '') + (cur.lesson ? cur.lesson.title + ' | ' : cur.mod ? 'Module ' + cur.mod.num + ' | ' : cur.prog ? cur.prog.title + ' | ' : '') + 'Daksh Learning';
  }

  LMS.start = function () {
    app = document.getElementById('app'); side = document.getElementById('side');
    var mb = document.getElementById('menuBtn'), sc = document.getElementById('scrim');
    mb.addEventListener('click', function () {
      var o = document.body.classList.toggle('nav-open'); mb.setAttribute('aria-expanded', String(o));
    });
    sc.addEventListener('click', function () { document.body.classList.remove('nav-open'); mb.setAttribute('aria-expanded', 'false'); });
    window.addEventListener('hashchange', route);
    if (LMS.gam) LMS.gam.init();
    window.addEventListener('lms-progress', function () { var c = parse(); renderSide(c.view === 'module' || c.view === 'lesson' ? c : {}); });
    route();
  };
})();
