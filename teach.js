/* Daksh Learning trainer page (Phase 3): classes, join links, rosters, CSV, trainer accounts.
   Phase 4 adds live sessions through window.DLTeach.extend (see live.js).
   Every read and write goes through Supabase with the trainer's own sign-in; the database
   rules decide what is allowed, so this page holds no special keys. */
(function () {
  'use strict';
  var main = document.getElementById('main');
  var SITE = location.origin;
  var T = window.DLTeach = { routes: {}, me: null };
  var st = { classes: [], colleges: [], counts: {} };

  /* ---------- small helpers ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'value') el.value = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  T.h = h;
  function db() { return DLAuth.client(); }
  T.db = db;
  // replaceChildren turns null into the text "null", so drop empty slots first.
  function fill(el) { el.replaceChildren.apply(el, [].slice.call(arguments, 1).reduce(function (a, n) { return a.concat(n); }, []).filter(function (n) { return n != null && n !== false; })); }
  T.fill = fill;
  function show(nodes) { fill(main, nodes); }
  T.show = show;
  function msg(text, ok) { return h('p', { class: 'msg' + (ok ? ' ok' : ''), role: 'status' }, text); }
  T.msg = msg;
  function fail(box, r, what) {
    var e = r && r.error;
    var t = what + ' did not work.';
    if (e && (e.code === '42501' || /permission|row-level/i.test(e.message || ''))) t += ' The database refused it: the Phase 3 setup file may not have been run yet, or your account is not a trainer.';
    else if (e && e.code === '23505') t += ' That code or short name is already taken.';
    else if (e && e.code === '23514') t += ' Check the format: codes use capital letters, numbers and dashes only.';
    else if (e && e.message) t += ' (' + e.message + ')';
    box.replaceChildren(msg(t));
  }
  T.fail = fail;
  function progName(id) { var p = LMS.programs.filter(function (x) { return x.id === id; })[0]; return p ? p.title : id; }
  T.progName = progName;
  function fmtDate(s) { if (!s) return ''; var d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }
  T.fmtDate = fmtDate;
  function joinLink(code) { return SITE + '/join/' + code; }
  function copy(text, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { prompt('Copy this:', text); });
    else prompt('Copy this:', text);
  }
  T.copy = copy;

  /* CSV that opens cleanly in Excel and Google Sheets. Cells that start with = + - @ are
     prefixed with ' so a student's name can never run as a formula. */
  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  T.csv = function (rows, name) {
    var text = '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    var a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: name });
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  T.safeName = function (s) { return String(s).replace(/[^A-Za-z0-9-]+/g, '_'); };

  /* ---------- data ---------- */
  function loadAll() {
    var c = db();
    return Promise.all([
      c.from('classes').select('id, code, title, program_id, batch, status, leaderboard, starts_on, ends_on, created_at, college_id').order('created_at', { ascending: false }),
      c.from('colleges').select('id, short_code, name, active').order('name', { ascending: true }),
      c.from('enrolments').select('class_id')
    ]).then(function (r) {
      if (r[0].error && /leaderboard/.test(r[0].error.message || '')) {
        // Phase 2 file not run yet: read without the leaderboard column.
        return c.from('classes').select('id, code, title, program_id, batch, status, starts_on, ends_on, created_at, college_id').order('created_at', { ascending: false })
          .then(function (k) { r[0] = k; return r; });
      }
      return r;
    }).then(function (r) {
      st.classes = r[0].data || []; st.colleges = r[1].data || []; st.counts = {};
      (r[2].data || []).forEach(function (e) { st.counts[e.class_id] = (st.counts[e.class_id] || 0) + 1; });
      T.state = st;
      return st;
    });
  }
  T.reload = loadAll;
  function collegeOf(id) { return st.colleges.filter(function (c) { return c.id === id; })[0]; }
  T.collegeOf = collegeOf;
  function classById(id) { return st.classes.filter(function (k) { return k.id === id; })[0]; }
  T.classById = classById;

  /* ---------- Classes ---------- */
  T.routes.classes = function () {
    var open = st.classes.filter(function (k) { return k.status === 'open'; }).length;
    var body = st.classes.length ? h('div', { class: 'tblwrap' }, h('table', { class: 'tbl' },
      h('thead', null, h('tr', null, ['Code', 'Class', 'College and batch', 'Students', 'Status', ''].map(function (t) { return h('th', null, t); }))),
      h('tbody', null, st.classes.map(function (k) {
        var col = collegeOf(k.college_id);
        var status = h('td', null, h('span', { class: 'pill ' + k.status }, k.status === 'open' ? 'Open' : 'Closed'));
        var link = h('button', { class: 'btn sm ghost', type: 'button', onClick: function (e) { copy(joinLink(k.code), e.currentTarget); } }, 'Copy join link');
        return h('tr', null,
          h('td', null, h('span', { class: 'code' }, k.code)),
          h('td', null, h('b', null, k.title), h('div', { class: 'muted small' }, progName(k.program_id))),
          h('td', null, col ? col.name : 'Any college', k.batch ? h('div', { class: 'muted small' }, k.batch) : null),
          h('td', { class: 'num' }, String(st.counts[k.id] || 0)),
          status,
          h('td', null, h('div', { class: 'row' }, h('a', { class: 'btn sm', href: '#class/' + k.id }, 'Open'), link)));
      })))) : h('p', { class: 'muted' }, 'No classes yet. Create your first one under New class.');
    show([h('h1', null, 'Classes'), h('p', { class: 'muted' }, st.classes.length + ' classes, ' + open + ' open to new students.'),
      h('div', { class: 'row' }, h('a', { class: 'btn sm', href: '#new' }, 'New class'), T.extraClassButtons ? T.extraClassButtons() : null),
      h('div', { class: 'panel', style: 'margin-top:14px' }, body)]);
  };

  /* ---------- New class ---------- */
  function suggestCode(progId, colId) {
    var col = collegeOf(colId), yy = String(new Date().getFullYear()).slice(-2);
    return [col ? col.short_code : 'DL', String(progId || '').toUpperCase(), yy].join('-');
  }
  T.routes['new'] = function () {
    var live = LMS.programs.filter(function (p) { return !p.soon; }), soon = LMS.programs.filter(function (p) { return p.soon; });
    var prog = h('select', { name: 'program', required: true },
      h('optgroup', { label: 'Live programs' }, live.map(function (p) { return h('option', { value: p.id }, p.title); })),
      soon.length ? h('optgroup', { label: 'Coming soon' }, soon.map(function (p) { return h('option', { value: p.id }, p.title); })) : null);
    var col = h('select', { name: 'college' }, h('option', { value: '' }, 'Any college (mixed class)'),
      st.colleges.filter(function (c) { return c.active; }).map(function (c) { return h('option', { value: c.id }, c.name + ' (' + c.short_code + ')'); }));
    var batch = h('input', { name: 'batch', maxlength: '80', placeholder: 'e.g. MA PR Sem IV 2026-27' });
    var title = h('input', { name: 'title', maxlength: '160', required: true });
    var code = h('input', { name: 'code', class: 'codein', maxlength: '32', required: true, autocomplete: 'off', spellcheck: 'false' });
    var starts = h('input', { type: 'date', name: 'starts' }), ends = h('input', { type: 'date', name: 'ends' });
    var touched = { code: false, title: false };
    function auto() {
      if (!touched.code) code.value = suggestCode(prog.value, col.value);
      if (!touched.title) { var c = collegeOf(col.value); title.value = progName(prog.value) + (c ? ' (' + c.short_code + ')' : ''); }
    }
    prog.addEventListener('change', auto); col.addEventListener('change', auto);
    code.addEventListener('input', function () { touched.code = true; }); title.addEventListener('input', function () { touched.title = true; });
    auto();
    var out = h('div');
    var form = h('form', { class: 'panel', novalidate: true, onSubmit: function (e) {
      e.preventDefault();
      var k = DLClasses.cleanCode(code.value);
      if (!/^[A-Z0-9]+(-[A-Z0-9]+)*$/.test(k) || k.length < 4) { out.replaceChildren(msg('Codes need 4 to 32 capital letters, numbers and single dashes, like DGMC-FMA-26.')); code.focus(); return; }
      if (title.value.trim().length < 2) { out.replaceChildren(msg('Give the class a title.')); title.focus(); return; }
      var row = { code: k, program_id: prog.value, college_id: col.value || null, batch: batch.value.trim() || null, title: title.value.trim(), starts_on: starts.value || null, ends_on: ends.value || null };
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      db().from('classes').insert(row).select('id').then(function (r) {
        btn.disabled = false;
        if (r.error) { fail(out, r, 'Creating the class'); return; }
        loadAll().then(function () { location.hash = '#class/' + (r.data && r.data[0] ? r.data[0].id : ''); });
      }, function () { btn.disabled = false; out.replaceChildren(msg('Could not reach the database. Check your connection and try again.')); });
    } },
      h('div', { class: 'grid2' },
        h('label', null, 'Program', prog), h('label', null, 'College', col, h('small', null, 'Missing? Add it below.')),
        h('label', null, 'Batch (optional)', batch), h('label', null, 'Class title', title),
        h('label', null, 'Class code', code, h('small', null, 'Students type this or tap the join link. Capital letters, numbers, dashes.')),
        h('label', null, 'Starts (optional)', starts), h('label', null, 'Ends (optional)', ends)),
      h('button', { class: 'btn', type: 'submit', style: 'max-width:260px' }, 'Create class'), out);
    show([h('h1', null, 'New class'), form, collegeForm(function () { T.routes['new'](); })]);
  };

  function collegeForm(after) {
    var sc = h('input', { maxlength: '12', class: 'codein', placeholder: 'e.g. SJCEM', autocomplete: 'off' });
    var nm = h('input', { maxlength: '160', placeholder: 'e.g. St. John College of Engineering and Management' });
    var out = h('div');
    return h('form', { class: 'panel', novalidate: true, onSubmit: function (e) {
      e.preventDefault();
      var s = sc.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (s.length < 2) { out.replaceChildren(msg('Short name: 2 to 12 capital letters or numbers.')); sc.focus(); return; }
      if (nm.value.trim().length < 2) { out.replaceChildren(msg('Add the college name.')); nm.focus(); return; }
      db().from('colleges').insert({ short_code: s, name: nm.value.trim() }).then(function (r) {
        if (r.error) { fail(out, r, 'Adding the college'); return; }
        loadAll().then(after);
      });
    } }, h('h2', { style: 'margin-top:0' }, 'Add a college'), h('p', { class: 'note' }, 'Students pick their college from this list on their profile.'),
      h('div', { class: 'grid2' }, h('label', null, 'Short name', sc), h('label', null, 'Full name', nm)),
      h('button', { class: 'btn sm', type: 'submit' }, 'Add college'), out);
  }

  /* ---------- One class: settings and roster ---------- */
  function chunk(a, n) { var r = []; for (var i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; }
  T.chunk = chunk;
  // Students in a class with profile and progress. Progress is blank until Phase 2's file has run.
  T.roster = function (classId) {
    var c = db();
    return c.from('enrolments').select('user_id, joined_at').eq('class_id', classId).then(function (e) {
      if (e.error) throw e.error;
      var en = e.data || [], ids = en.map(function (x) { return x.user_id; });
      if (!ids.length) return [];
      var parts = chunk(ids, 80);
      return Promise.all([
        Promise.all(parts.map(function (p) { return c.from('profiles').select('id, full_name, email, college_id, college_other, course, year, roll_no, role').in('id', p); })),
        Promise.all(parts.map(function (p) { return c.from('progress').select('user_id, xp, lessons_done, streak, updated_at').in('user_id', p); }))
      ]).then(function (r) {
        var prof = {}, prog = {};
        r[0].forEach(function (x) { (x.data || []).forEach(function (p) { prof[p.id] = p; }); });
        r[1].forEach(function (x) { if (!x.error) (x.data || []).forEach(function (p) { prog[p.user_id] = p; }); });
        return en.map(function (x) {
          var p = prof[x.user_id] || {}, g = prog[x.user_id] || null, col = collegeOf(p.college_id);
          return { id: x.user_id, joined: x.joined_at, name: p.full_name || '(no profile)', email: p.email || '', roll: p.roll_no || '', college: col ? col.name : (p.college_other || ''), college_id: p.college_id || '', course: p.course || '', year: p.year || '', role: p.role || 'student', xp: g ? g.xp : null, lessons: g ? g.lessons_done : null, streak: g ? g.streak : null, active: g ? g.updated_at : null };
        }).sort(function (a, b) { return String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true }) || a.name.localeCompare(b.name); });
      });
    });
  };

  T.routes['class'] = function (id) {
    var k = classById(id);
    if (!k) { show([h('h1', null, 'Class not found'), h('p', null, h('a', { href: '#classes' }, 'Back to classes'))]); return; }
    var col = collegeOf(k.college_id), out = h('div'), link = joinLink(k.code);

    function patch(fields, what) {
      db().from('classes').update(fields).eq('id', k.id).select('id').then(function (r) {
        if (r.error || !r.data || !r.data.length) { fail(out, r.error ? r : { error: { code: '42501' } }, what); return; }
        loadAll().then(function () { T.routes['class'](id); });
      });
    }
    var newCode = h('input', { class: 'codein', maxlength: '32', value: k.code, 'aria-label': 'New class code', autocomplete: 'off', spellcheck: 'false' });
    var settings = h('div', { class: 'panel' },
      h('div', { class: 'row' }, h('span', { class: 'code', style: 'font-size:1.3rem' }, k.code), h('span', { class: 'pill ' + k.status }, k.status === 'open' ? 'Open' : 'Closed')),
      h('p', { class: 'note' }, 'Join link: ', h('span', { class: 'code' }, link)),
      h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn sm', type: 'button', onClick: function (e) { copy(link, e.currentTarget); } }, 'Copy join link'),
        h('button', { class: 'btn sm ghost', type: 'button', onClick: function (e) { copy('Join ' + k.title + ' on Daksh Learning: ' + link + '\nOr enter class code ' + k.code + ' at ' + SITE, e.currentTarget); } }, 'Copy WhatsApp message'),
        h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { patch({ status: k.status === 'open' ? 'closed' : 'open' }, k.status === 'open' ? 'Closing the code' : 'Reopening the code'); } }, k.status === 'open' ? 'Close code' : 'Reopen code'),
        'leaderboard' in k ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { patch({ leaderboard: !k.leaderboard }, 'Changing the leaderboard'); } }, k.leaderboard ? 'Turn leaderboard off' : 'Turn leaderboard on') : null),
      h('p', { class: 'note' }, k.status === 'open' ? 'Closing stops new students joining. Students already in the class keep their access.' : 'Closed: nobody new can join with this code.'),
      h('form', { class: 'row', style: 'margin-top:12px', novalidate: true, onSubmit: function (e) {
        e.preventDefault();
        var v = DLClasses.cleanCode(newCode.value);
        if (v === k.code) return;
        if (!/^[A-Z0-9]+(-[A-Z0-9]+)*$/.test(v) || v.length < 4) { out.replaceChildren(msg('Codes need 4 to 32 capital letters, numbers and single dashes.')); return; }
        if (!confirm('Change the code to ' + v + '? The old join link stops working. Students already in the class keep their access.')) return;
        patch({ code: v }, 'Changing the code');
      } }, h('label', { style: 'margin:0;flex:1 1 220px' }, 'New code (if the link leaked)', newCode), h('button', { class: 'btn sm', type: 'submit' }, 'Change code')),
      out);

    var rosterBox = h('div', { class: 'panel' }, h('p', { class: 'muted' }, 'Loading students…'));
    show([h('p', null, h('a', { href: '#classes', style: 'color:var(--gold)' }, '\u2190 All classes')),
      h('h1', null, k.title), h('p', { class: 'muted' }, [progName(k.program_id), col ? col.name : 'Any college', k.batch].filter(Boolean).join(' \u00b7 ')),
      settings, T.classExtras ? T.classExtras(k) : null, h('h2', null, 'Students'), rosterBox]);

    T.roster(k.id).then(function (rows) { paintRoster(rosterBox, k, rows); }, function (e) { fail(rosterBox, { error: e }, 'Loading students'); });
  };

  function paintRoster(box, k, rows) {
    if (!rows.length) { box.replaceChildren(h('p', { class: 'muted' }, 'Nobody has joined yet. Share the join link.')); return; }
    var hasProg = rows.some(function (r) { return r.xp !== null; });
    var cols = {}; rows.forEach(function (r) { var key = r.college || '(not given)'; cols[key] = (cols[key] || 0) + 1; });
    var filter = h('select', { 'aria-label': 'Filter by college', onChange: draw }, h('option', { value: '' }, 'All colleges (' + rows.length + ')'),
      Object.keys(cols).sort().map(function (c) { return h('option', { value: c }, c + ' (' + cols[c] + ')'); }));
    var tableBox = h('div', { class: 'tblwrap' }), out = h('div');
    function visible() { var f = filter.value; return rows.filter(function (r) { return !f || (r.college || '(not given)') === f; }); }
    function draw() {
      var list = visible();
      tableBox.replaceChildren(h('table', { class: 'tbl' },
        h('thead', null, h('tr', null, ['Roll no', 'Name', 'College', 'Course and year', 'Joined'].concat(hasProg ? ['XP', 'Lessons', 'Streak', 'Last active'] : []).concat(['']).map(function (t) { return h('th', null, t); }))),
        h('tbody', null, list.map(function (r) {
          return h('tr', null, h('td', { class: 'num' }, r.roll), h('td', null, r.name, r.role !== 'student' ? h('div', { class: 'muted small' }, r.role) : null), h('td', null, r.college), h('td', null, [r.course, r.year].filter(Boolean).join(', ')), h('td', { class: 'num' }, fmtDate(r.joined)),
            hasProg ? [h('td', { class: 'num' }, r.xp == null ? '' : String(r.xp)), h('td', { class: 'num' }, r.lessons == null ? '' : String(r.lessons)), h('td', { class: 'num' }, r.streak == null ? '' : String(r.streak)), h('td', { class: 'num' }, fmtDate(r.active))] : null,
            h('td', null, h('button', { class: 'btn sm ghost', type: 'button', onClick: function () {
              if (!confirm('Remove ' + r.name + ' from ' + k.code + '? Their progress stays on their account. They can rejoin with the code while it is open.')) return;
              db().from('enrolments').delete().eq('class_id', k.id).eq('user_id', r.id).select('user_id').then(function (x) {
                if (x.error || !x.data || !x.data.length) { fail(out, x.error ? x : { error: { code: '42501' } }, 'Removing the student'); return; }
                rows = rows.filter(function (y) { return y.id !== r.id; }); st.counts[k.id] = rows.length; paintRoster(box, k, rows);
              });
            } }, 'Remove')));
        }))));
    }
    function download() {
      var list = visible(), head = ['Roll no', 'Name', 'Email', 'College', 'Course', 'Year', 'Class code', 'Joined'].concat(hasProg ? ['XP', 'Lessons done', 'Streak days', 'Last active'] : []);
      T.csv([head].concat(list.map(function (r) {
        return [r.roll, r.name, r.email, r.college, r.course, r.year, k.code, fmtDate(r.joined)].concat(hasProg ? [r.xp, r.lessons, r.streak, fmtDate(r.active)] : []);
      })), T.safeName(k.code) + (filter.value ? '_' + T.safeName(filter.value) : '') + '_roster.csv');
    }
    fill(box, h('div', { class: 'row' }, filter, h('button', { class: 'btn sm', type: 'button', onClick: download }, 'Download CSV')),
      hasProg ? null : h('p', { class: 'note' }, 'Progress columns appear once the Phase 2 setup file has run.'), tableBox, out);
    draw();
  }

  /* ---------- Trainer access requests (Phase 5) ---------- */
  // Pending requests for the admin, with Approve and Decline. Hidden until the Phase 5 file has run.
  function requestsPanel() {
    var box = h('div', { class: 'panel', hidden: true });
    function load() {
      db().from('staff_requests').select('user_id, full_name, org, note, status, created_at').eq('status', 'pending').order('created_at').then(function (r) {
        if (r.error) { box.hidden = true; return; }
        var rows = r.data || [];
        T.setPending(rows.length);
        if (!rows.length) { box.replaceChildren(h('h2', { style: 'margin-top:0' }, 'Access requests'), h('p', { class: 'note' }, 'No requests waiting. New trainers sign in at classroom.dakshlearning.com/trainer and ask for access.')); box.hidden = false; return; }
        db().from('profiles').select('id, email').in('id', rows.map(function (x) { return x.user_id; })).then(function (pr) {
          var mail = {}; (pr.data || []).forEach(function (p) { mail[p.id] = p.email; });
          box.replaceChildren(h('h2', { style: 'margin-top:0' }, 'Access requests (' + rows.length + ')'),
            h('div', { class: 'tblwrap' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'Name'), h('th', null, 'Email'), h('th', null, 'College or company'), h('th', null, 'Note'), h('th', null, 'Asked'), h('th', null, ''))),
              h('tbody', null, rows.map(function (x) {
                return h('tr', null, h('td', null, x.full_name), h('td', null, mail[x.user_id] || ''), h('td', null, x.org || ''), h('td', null, x.note || ''), h('td', null, fmtDate(x.created_at)),
                  h('td', null, h('button', { class: 'btn sm', type: 'button', onClick: function () { decide(x.user_id, true); } }, 'Approve'), ' ',
                    h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { decide(x.user_id, false); } }, 'Decline')));
              })))));
          box.hidden = false;
        });
      });
    }
    function decide(uid, yes) {
      db().rpc('decide_staff_request', { p_user: uid, p_approve: yes }).then(function (r) {
        var d = r.data || {};
        if (r.error || !d.ok) { box.appendChild(msg(d.error === 'not_admin' ? 'Only an admin can approve requests.' : 'That did not work. Try again.')); return; }
        T.routes.trainers();
      });
    }
    load();
    return box;
  }

  // Shown to anyone who is not a trainer or admin yet: ask for trainer access, or see where the request stands.
  function requestView(me) {
    var nav = document.getElementById('nav'); if (nav) nav.style.display = 'none';
    var meta = (me.user && me.user.user_metadata) || {};
    var name = h('input', { maxlength: '120', autocomplete: 'name', value: (me.profile && me.profile.full_name) || meta.full_name || meta.name || '' });
    var org = h('input', { maxlength: '160', autocomplete: 'organization', placeholder: 'e.g. DGMC, Bhavans College' });
    var note = h('textarea', { maxlength: '300', rows: '3', placeholder: 'Which class or subject you teach' });
    var out = h('div'), back = h('p', null, h('a', { href: '/', style: 'color:var(--gold)' }, 'Go to the student classroom'));
    function send(e) {
      e.preventDefault();
      if (name.value.trim().length < 2) { out.replaceChildren(msg('Add your full name.')); name.focus(); return; }
      db().rpc('request_trainer_access', { p_name: name.value.trim(), p_org: org.value.trim(), p_note: note.value.trim() }).then(function (r) {
        var d = r.data || {};
        if (r.error) { out.replaceChildren(msg('Trainer requests are not switched on yet. Ask the admin to add you.')); return; }
        if (!d.ok) { out.replaceChildren(msg(d.error === 'name_needed' ? 'Add your full name.' : 'That did not work. Try again.')); return; }
        if (d.already) { location.reload(); return; }
        status('pending');
      });
    }
    var cameAs = ''; try { cameAs = sessionStorage.getItem('dl-as') || ''; } catch (e) { }
    function acct() { return DLAuth.accountLine(me.user, '/login.html?as=' + (cameAs === 'admin' ? 'admin' : 'trainer')); }
    function status(st) {
      if (st === 'pending') { show([h('h1', null, 'Request sent'), acct(), h('p', null, 'The admin will approve your trainer access. Open this page again once they do, and you will go straight in.'), back]); return; }
      var notAdmin = cameAs === 'admin' ? h('p', { class: 'msg' }, 'This Google account is not an admin. If you have an admin account, use it instead.') : null;
      show([h('h1', null, cameAs === 'admin' ? 'Admin login' : 'Trainer access'), acct(), notAdmin, st === 'declined' ? h('p', { class: 'msg' }, 'Your last request was not approved. Check with the admin, then send it again if needed.') : h('p', { class: 'muted' }, 'This page is for trainers. Ask for access and the admin will approve it.'),
        h('form', { class: 'panel', novalidate: true, onSubmit: send },
          h('label', null, 'Full name', name), h('label', null, 'College or company', org), h('label', null, 'Note for the admin (optional)', note),
          h('button', { class: 'btn sm', type: 'submit' }, 'Request trainer access'), out), back]);
    }
    db().from('staff_requests').select('status').eq('user_id', me.user.id).maybeSingle().then(function (r) {
      status(!r.error && r.data ? r.data.status : 'new');
    }, function () { status('new'); });
  }

  T.setPending = function (n) {
    var a = document.querySelector('#nav a[href="#trainers"]');
    if (a) a.textContent = n ? 'Trainers (' + n + ')' : 'Trainers';
  };

  /* ---------- Trainers ---------- */
  T.routes.trainers = function () {
    var out = h('div'), list = h('div', { class: 'tblwrap' }, h('p', { class: 'muted' }, 'Loading…'));
    var isAdmin = T.me.profile.role === 'admin';
    db().from('profiles').select('full_name, email, role').in('role', ['trainer', 'admin']).order('full_name').then(function (r) {
      var rows = r.data || [];
      list.replaceChildren(h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'Name'), h('th', null, 'Email'), h('th', null, 'Role'), h('th', null, ''))),
        h('tbody', null, rows.map(function (p) {
          return h('tr', null, h('td', null, p.full_name), h('td', null, p.email), h('td', null, p.role),
            h('td', null, isAdmin && p.role === 'trainer' ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { setRole(p.email, 'student'); } }, 'Make student') : null));
        }))));
    });
    function setRole(email, role) {
      db().rpc('set_staff_role', { p_email: email, p_role: role }).then(function (r) {
        var d = r.data || {};
        if (r.error) { fail(out, r, 'Changing the role'); return; }
        if (!d.ok) {
          var why = { no_profile: 'Nobody with that email has signed in and filled in a profile yet. Ask them to sign in once first.', last_admin: 'You are the only admin, so that account must stay admin.', not_admin: 'Only an admin can change roles.' }[d.error] || 'That did not work.';
          out.replaceChildren(msg(why)); return;
        }
        T.routes.trainers();
      });
    }
    var em = h('input', { type: 'email', placeholder: 'their Google sign-in email', autocomplete: 'off' });
    var role = h('select', null, h('option', { value: 'trainer' }, 'Trainer'), h('option', { value: 'admin' }, 'Admin'));
    show([h('h1', null, 'Trainers'), h('p', { class: 'muted' }, 'Trainers and admins open this page and see every class, roster and program. Only admins add or remove trainers.'),
      isAdmin ? requestsPanel() : null,
      h('div', { class: 'panel' }, list),
      isAdmin ? h('form', { class: 'panel', novalidate: true, onSubmit: function (e) { e.preventDefault(); if (!/.+@.+\..+/.test(em.value.trim())) { out.replaceChildren(msg('Enter their email.')); return; } setRole(em.value.trim(), role.value); } },
        h('h2', { style: 'margin-top:0' }, 'Add a trainer'), h('p', { class: 'note' }, 'They sign in to the classroom once and fill in their profile, then you add them here.'),
        h('div', { class: 'grid2' }, h('label', null, 'Email', em), h('label', null, 'Role', role)), h('button', { class: 'btn sm', type: 'submit' }, 'Give access'), out) : null]);
  };

  /* ---------- routing ---------- */
  function route() {
    var hash = (location.hash || '#classes').slice(1), parts = hash.split('/'), name = parts[0] || 'classes';
    var fn = T.routes[name] || T.routes.classes;
    [].forEach.call(document.querySelectorAll('#nav a'), function (a) { if (a.getAttribute('href') === '#' + name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    fn(parts.slice(1).join('/'));
    main.focus({ preventScroll: true });
  }
  T.route = route;
  T.extend = function (fn) { fn(T); };

  function start() {
    var c = db();
    if (!c) { location.replace('/login.html'); return; }
    c.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s) { location.replace('/login.html?next=' + encodeURIComponent('/teach' + location.hash)); return; }
      DLAuth.setCookie(s);
      DLClasses.me().then(function (me) {
        T.me = me;
        if (!me.ready) { show([h('h1', null, 'Trainer page'), h('p', null, 'The classroom database is not set up yet, or could not be reached. Run the Phase 1 setup file first (see CLASSES-SETUP.md).')]); return; }
        if (!me.profile || !me.staff) { requestView(me); return; }
        loadAll().then(function () {
          window.addEventListener('hashchange', route); route();
          if (me.profile.role === 'admin') db().from('staff_requests').select('user_id', { count: 'exact', head: true }).eq('status', 'pending').then(function (r) { if (!r.error) T.setPending(r.count || 0); });
        }, function () { show(msg('Could not load your classes. Reload the page to try again.')); });
      });
    });
  }
  // live.js (Phase 4) registers its routes before start runs.
  setTimeout(start, 0);
})();
