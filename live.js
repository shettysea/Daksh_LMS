/* Daksh Learning trainer page, Phase 4: live sessions, attendance and polls.
   Adds to teach.js through DLTeach.extend:
   - a "Live sessions" panel on each class (start a session, recent sessions, monthly attendance CSV)
   - #live: sessions running now across all classes
   - #live/<session id>: the projector screen with the rotating code, QR, head count, polls and the present list.
   The code itself comes from the database (session_code), so this page never holds the secret behind it. */
DLTeach.extend(function (T) {
  'use strict';
  var h = T.h, db = T.db, msg = T.msg, SITE = location.origin;
  var timers = [];
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function stopTimers() { timers.forEach(clearInterval); timers = []; document.body.classList.remove('projecting'); }
  window.addEventListener('hashchange', stopTimers);

  var SESS = 'id, class_id, title, rotate_secs, opens_at, expires_at, closed_at, created_at';
  function isLive(s) { var n = Date.now(); return !s.closed_at && new Date(s.opens_at) <= n && new Date(s.expires_at) > n; }
  function hhmm(s) { return new Date(s).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }); }
  function dayTime(s) { return T.fmtDate(s) + ', ' + hhmm(s); }
  function notReady(box, r) {
    var e = r && r.error;
    if (e && /sessions|attendance|polls|relation|schema cache|function/i.test(e.message || '')) {
      box.replaceChildren(msg('Live sessions are not switched on yet. Run the Phase 4 setup file first (see CLASSES-SETUP.md).'));
      return true;
    }
    return false;
  }

  function startForm(fixedClass, out) {
    var len = h('select', { 'aria-label': 'Session length' }, [['10', '10 minutes'], ['15', '15 minutes'], ['30', '30 minutes'], ['60', '1 hour'], ['180', '3 hours']].map(function (o) { return h('option', { value: o[0] }, o[1]); }));
    var rot = h('select', { 'aria-label': 'Code type' }, h('option', { value: '60' }, 'New code every minute'), h('option', { value: '0' }, 'One code for the whole session'));
    var title = h('input', { type: 'text', maxlength: '120', placeholder: 'e.g. Lecture 5: Pivot tables', 'aria-label': 'Session name (optional)' });
    var pick = fixedClass ? null : h('select', { 'aria-label': 'Class' }, T.state.classes.map(function (k) { return h('option', { value: k.id }, k.code + ' \u00b7 ' + k.title); }));
    var btn = h('button', { class: 'btn sm', type: 'submit' }, 'Start session');
    return h('form', { class: 'row', novalidate: true, onSubmit: function (e) {
      e.preventDefault();
      var cid = fixedClass ? fixedClass.id : pick.value;
      if (!cid) { out.replaceChildren(msg('Create a class first.')); return; }
      btn.disabled = true;
      db().rpc('start_session', { p_class: cid, p_title: title.value.trim() || null, p_minutes: +len.value, p_rotate: +rot.value }).then(function (r) {
        btn.disabled = false;
        if (notReady(out, r)) return;
        if (r.error || !r.data) { T.fail(out, r.error ? r : { error: { code: '42501' } }, 'Starting the session'); return; }
        location.hash = '#live/' + r.data;
      }, function () { btn.disabled = false; out.replaceChildren(msg('Could not reach the database. Try again.')); });
    } }, pick, h('label', { style: 'margin:0;flex:1 1 220px' }, 'Session name (optional)', title), h('label', { style: 'margin:0' }, 'Students can mark for', len), h('label', { style: 'margin:0' }, 'Code', rot), btn);
  }

  /* ---------- panel on each class page ---------- */
  T.classExtras = function (k) {
    var out = h('div'), list = h('div', { class: 'tblwrap' }, h('p', { class: 'muted' }, 'Loading sessions…'));
    var month = h('input', { type: 'month', value: new Date().toISOString().slice(0, 7), 'aria-label': 'Month' });
    var panel = h('div', { class: 'panel' },
      h('h2', { style: 'margin-top:0' }, 'Live sessions and attendance'),
      h('p', { class: 'note' }, 'Start a session at the beginning of the lecture and put it on the projector. Students type the code, or scan the QR, to mark themselves present.'),
      startForm(k, out), out, list,
      h('div', { class: 'row', style: 'margin-top:12px' }, h('label', { style: 'margin:0' }, 'Attendance sheet for', month),
        h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { attendanceCsv(k, month.value, out); } }, 'Download attendance CSV')));
    db().from('sessions').select(SESS).eq('class_id', k.id).order('opens_at', { ascending: false }).limit(10).then(function (r) {
      if (notReady(list, r)) return;
      var rows = r.data || [];
      if (!rows.length) { list.replaceChildren(h('p', { class: 'muted' }, 'No sessions yet.')); return; }
      db().from('attendance').select('session_id').in('session_id', rows.map(function (s) { return s.id; })).then(function (a) {
        var n = {}; (a.data || []).forEach(function (x) { n[x.session_id] = (n[x.session_id] || 0) + 1; });
        list.replaceChildren(h('table', { class: 'tbl' }, h('thead', null, h('tr', null, ['When', 'Session', 'Present', ''].map(function (t) { return h('th', null, t); }))),
          h('tbody', null, rows.map(function (s) {
            return h('tr', null, h('td', { class: 'num' }, dayTime(s.opens_at)), h('td', null, s.title || 'Session', isLive(s) ? [' ', h('span', { class: 'pill live' }, 'Live')] : null),
              h('td', { class: 'num' }, String(n[s.id] || 0) + ' of ' + (T.state.counts[k.id] || 0)), h('td', null, h('a', { class: 'btn sm ghost', href: '#live/' + s.id }, isLive(s) ? 'Open screen' : 'Open')));
          }))));
      });
    });
    return panel;
  };

  /* Monthly sheet in the shape colleges keep: one row per student, P or A per session, total and %. */
  function attendanceCsv(k, ym, out) {
    if (!/^\d{4}-\d{2}$/.test(ym)) { out.replaceChildren(msg('Pick a month.')); return; }
    var y = +ym.slice(0, 4), mo = +ym.slice(5, 7);
    var from = new Date(y, mo - 1, 1), to = new Date(y, mo, 1);
    db().from('sessions').select(SESS).eq('class_id', k.id).gte('opens_at', from.toISOString()).lt('opens_at', to.toISOString()).order('opens_at', { ascending: true }).then(function (r) {
      if (notReady(out, r)) return;
      var ss = r.data || [];
      if (!ss.length) { out.replaceChildren(msg('No sessions in that month.')); return; }
      Promise.all([
        Promise.all(T.chunk(ss.map(function (s) { return s.id; }), 100).map(function (p) { return db().from('attendance').select('session_id, user_id').in('session_id', p); })),
        T.roster(k.id)
      ]).then(function (res) {
        var mark = {}, extra = {};
        res[0].forEach(function (x) { (x.data || []).forEach(function (a) { mark[a.session_id + '|' + a.user_id] = 1; extra[a.user_id] = 1; }); });
        var rows = res[1];
        rows.forEach(function (s) { delete extra[s.id]; });
        var head = ['Roll no', 'Name', 'College', 'Course', 'Year'].concat(ss.map(function (s) { return dayTime(s.opens_at) + (s.title ? ' ' + s.title : ''); })).concat(['Present', 'Sessions', '%']);
        var body = rows.map(function (s) {
          var p = 0, cells = ss.map(function (x) { var ok = mark[x.id + '|' + s.id]; if (ok) p++; return ok ? 'P' : 'A'; });
          return [s.roll, s.name, s.college, s.course, s.year].concat(cells).concat([p, ss.length, Math.round(p * 100 / ss.length)]);
        });
        T.csv([head].concat(body), T.safeName(k.code) + '_attendance_' + ym + '.csv');
        var left = Object.keys(extra).length;
        out.replaceChildren(msg('Downloaded ' + rows.length + ' students across ' + ss.length + ' sessions.' + (left ? ' ' + left + ' student(s) marked present have since left the class and are not in the sheet.' : ''), true));
      }, function () { out.replaceChildren(msg('Could not build the sheet. Try again.')); });
    });
  }

  /* ---------- #live: what is running now ---------- */
  T.routes.live = function (id) {
    if (id) return projector(id);
    var out = h('div'), list = h('div', { class: 'tblwrap' }, h('p', { class: 'muted' }, 'Loading…'));
    T.show([h('h1', null, 'Live sessions'), h('p', { class: 'muted' }, 'Start one here or from a class page. Each class page also has its attendance sheet.'),
      h('div', { class: 'panel' }, T.state.classes.length ? startForm(null, out) : h('p', { class: 'muted' }, 'Create a class first.'), out),
      h('h2', null, 'Running now and today'), h('div', { class: 'panel' }, list)]);
    var since = new Date(); since.setHours(0, 0, 0, 0);
    db().from('sessions').select(SESS).gte('opens_at', since.toISOString()).order('opens_at', { ascending: false }).then(function (r) {
      if (notReady(list, r)) return;
      var rows = r.data || [];
      if (!rows.length) { list.replaceChildren(h('p', { class: 'muted' }, 'Nothing today yet.')); return; }
      list.replaceChildren(h('table', { class: 'tbl' }, h('thead', null, h('tr', null, ['Started', 'Class', 'Session', ''].map(function (t) { return h('th', null, t); }))),
        h('tbody', null, rows.map(function (s) {
          var k = T.classById(s.class_id) || {};
          return h('tr', null, h('td', { class: 'num' }, hhmm(s.opens_at)), h('td', null, h('span', { class: 'code' }, k.code || '')), h('td', null, s.title || 'Session', isLive(s) ? [' ', h('span', { class: 'pill live' }, 'Live')] : null),
            h('td', null, h('a', { class: 'btn sm ghost', href: '#live/' + s.id }, isLive(s) ? 'Open screen' : 'Open')));
        }))));
    });
  };

  /* ---------- #live/<id>: projector screen ---------- */
  function projector(id) {
    var s, k, roster = null, present = {}, codeNow = '', codeAt = 0, changesIn = null, out = h('div');
    var big = h('div', { class: 'big', 'aria-live': 'polite' }, '\u2014'), qr = h('div', { class: 'qr', hidden: true }), url = h('div', { class: 'url' });
    var nPresent = h('b', null, '0'), left = h('b', null, ''), changes = h('b', null, '');
    var stage = h('section', { class: 'proj', 'aria-label': 'Projector screen' }, h('div', null,
      h('p', { class: 'muted', style: 'margin:0' }, 'Mark your attendance'), big, url, qr,
      h('div', { class: 'meta' }, h('div', null, nPresent, 'present'), h('div', null, left, 'left to mark'), h('div', { hidden: true }, changes, 'new code in'))));
    var ctl = h('div', { class: 'row' });
    var presentBox = h('div', { class: 'tblwrap' }), pollsBox = h('div');
    T.show([h('p', null, h('a', { href: '#live', style: 'color:var(--gold)' }, '\u2190 Live sessions')), h('div', { id: 'stagewrap' }, stage), h('div', { class: 'panel' }, ctl, out),
      h('h2', null, 'Questions'), h('div', { class: 'panel' }, pollsBox), h('h2', null, 'Who is here'), h('div', { class: 'panel' }, presentBox)]);

    function load() {
      return db().from('sessions').select(SESS).eq('id', id).maybeSingle().then(function (r) {
        if (notReady(out, r)) return false;
        if (!r.data) { T.show([h('h1', null, 'Session not found'), h('p', null, h('a', { href: '#live' }, 'Back to live sessions'))]); return false; }
        s = r.data; k = T.classById(s.class_id) || { code: '', title: '' };
        return true;
      });
    }
    function paintControls() {
      var live = isLive(s);
      ctl.replaceChildren(
        h('span', null, h('b', null, k.code), ' \u00b7 ', s.title || 'Session', ' \u00b7 started ', hhmm(s.opens_at), ' ', live ? h('span', { class: 'pill live' }, 'Live') : h('span', { class: 'pill closed' }, 'Ended')),
        h('button', { class: 'btn sm', type: 'button', onClick: fullscreen }, 'Full screen'),
        live ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { timeChange(5, false, 'Adding time'); } }, '+5 minutes') : null,
        live ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { timeChange(15, false, 'Adding time'); } }, '+15 minutes') : null,
        live ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { if (confirm('Stop attendance for this session? Students can no longer mark themselves present. You can still mark them by hand below.')) timeChange(0, true, 'Ending the session'); } }, 'End attendance')
          : h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { timeChange(10, false, 'Reopening the session'); } }, 'Reopen for 10 minutes'));
    }
    // Times are set on the database clock (session_time), never from this laptop's clock.
    function timeChange(min, end, what) {
      db().rpc('session_time', { p_session: s.id, p_add_minutes: min, p_end: end }).then(function (r) {
        if (r.error) { T.fail(out, r, what); return; }
        load().then(function (ok) { if (ok) { out.replaceChildren(); paintControls(); fetchCode(); } });
      });
    }
    function fullscreen() {
      var w = document.getElementById('stagewrap');
      document.body.classList.add('projecting');
      if (w.requestFullscreen) w.requestFullscreen().catch(function () { });
    }
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) document.body.classList.remove('projecting'); });

    function fetchCode() {
      db().rpc('session_code', { p_session: id }).then(function (r) {
        var d = r.data || {};
        if (r.error || !d.ok) { big.textContent = '\u2014'; return; }
        codeAt = Date.now(); changesIn = d.changes_in;
        if (d.live) {
          if (d.code !== codeNow) { codeNow = d.code; big.textContent = d.code.slice(0, 3) + ' ' + d.code.slice(3); drawQr(SITE + '/here/' + d.code); }
          url.textContent = 'or open ' + location.host + '/here';
        } else {
          codeNow = ''; big.textContent = 'Closed'; qr.hidden = true; url.textContent = 'Attendance is closed for this session.';
        }
        if (s && (d.closed_at || null) === (s.closed_at || null)) { s.expires_at = d.expires_at; }
      });
    }
    function drawQr(link) {
      if (typeof qrcode !== 'function') { qr.hidden = true; return; }
      try {
        var q = qrcode(0, 'M'); q.addData(link); q.make();
        qr.replaceChildren(h('img', { src: q.createDataURL(8, 2), alt: 'QR code that opens the attendance page with this code' })); qr.hidden = false;
      } catch (e) { qr.hidden = true; }
    }
    function clock() {
      if (!s) return;
      var ms = new Date(s.expires_at).getTime() - Date.now();
      var live = isLive(s);
      left.textContent = live ? fmtLeft(ms) : '0:00';
      var rem = changesIn == null ? null : changesIn - Math.floor((Date.now() - codeAt) / 1000);
      changes.parentNode.hidden = !live || rem == null;
      if (rem != null) changes.textContent = Math.max(rem, 0) + 's';
      if (live && (rem != null && rem <= 0)) { changesIn = null; fetchCode(); }
      if (!live && codeNow) { fetchCode(); paintControls(); }
    }
    function fmtLeft(ms) { var t = Math.max(0, Math.floor(ms / 1000)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }

    function loadPresent() {
      return db().from('attendance').select('user_id, marked_at, method').eq('session_id', id).then(function (r) {
        if (r.error) return;
        present = {}; (r.data || []).forEach(function (a) { present[a.user_id] = a; });
        nPresent.textContent = String(Object.keys(present).length);
        paintPresent();
      });
    }
    function paintPresent() {
      if (!roster) { presentBox.replaceChildren(h('p', { class: 'muted' }, 'Loading students…')); return; }
      if (!roster.length) { presentBox.replaceChildren(h('p', { class: 'muted' }, 'Nobody has joined this class yet.')); return; }
      var rows = roster.slice().sort(function (a, b) { return (present[a.id] ? 0 : 1) - (present[b.id] ? 0 : 1) || String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true }); });
      presentBox.replaceChildren(h('p', { class: 'note' }, Object.keys(present).length + ' of ' + roster.length + ' present. Mark someone by hand if their phone is not working.'),
        h('table', { class: 'tbl' }, h('thead', null, h('tr', null, ['Roll no', 'Name', 'College', 'Status', ''].map(function (t) { return h('th', null, t); }))),
          h('tbody', null, rows.map(function (p) {
            var a = present[p.id];
            return h('tr', null, h('td', { class: 'num' }, p.roll), h('td', null, p.name), h('td', null, p.college),
              h('td', null, a ? h('span', { class: 'pill open' }, 'Present ' + hhmm(a.marked_at) + (a.method === 'trainer' ? ' (by trainer)' : '')) : h('span', { class: 'pill closed' }, 'Absent')),
              h('td', null, a ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { unmark(p); } }, 'Mark absent')
                : h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { mark(p); } }, 'Mark present')));
          }))));
    }
    function mark(p) {
      db().from('attendance').insert({ session_id: id, user_id: p.id, method: 'trainer' }).then(function (r) {
        if (r.error && r.error.code !== '23505') { T.fail(out, r, 'Marking ' + p.name + ' present'); return; }
        loadPresent();
      });
    }
    function unmark(p) {
      if (!confirm('Mark ' + p.name + ' absent for this session?')) return;
      db().from('attendance').delete().eq('session_id', id).eq('user_id', p.id).select('user_id').then(function (r) {
        if (r.error || !r.data || !r.data.length) { T.fail(out, r.error ? r : { error: { code: '42501' } }, 'Marking ' + p.name + ' absent'); return; }
        loadPresent();
      });
    }

    /* ---------- polls ---------- */
    var polls = [], counts = {};
    function loadPolls() {
      return db().from('polls').select('id, question, options, correct, status, opened_at, created_at').eq('session_id', id).order('created_at', { ascending: true }).then(function (r) {
        if (r.error) return;
        polls = r.data || [];
        var ids = polls.filter(function (p) { return p.status !== 'draft'; }).map(function (p) { return p.id; });
        if (!ids.length) { counts = {}; paintPolls(); return; }
        return db().from('poll_answers').select('poll_id, choice').in('poll_id', ids).then(function (a) {
          counts = {}; (a.data || []).forEach(function (x) { var c = counts[x.poll_id] = counts[x.poll_id] || {}; c[x.choice] = (c[x.choice] || 0) + 1; });
          paintPolls();
        });
      });
    }
    var pollOut = h('div'), q = h('input', { type: 'text', maxlength: '300', placeholder: 'e.g. Which chart shows a trend over time best?', 'aria-label': 'Question' });
    var opts = h('textarea', { rows: '4', placeholder: 'One answer per line, 2 to 6 answers', 'aria-label': 'Answers' });
    var right = h('input', { type: 'text', maxlength: '1', placeholder: 'A', 'aria-label': 'Correct answer letter (optional)', style: 'max-width:70px;text-transform:uppercase' });
    var pollForm = h('form', { novalidate: true, onSubmit: function (e) {
      e.preventDefault();
      var o = opts.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!q.value.trim()) { pollOut.replaceChildren(msg('Type the question.')); return; }
      if (o.length < 2 || o.length > 6) { pollOut.replaceChildren(msg('Give 2 to 6 answers, one per line.')); return; }
      var c = right.value.trim() ? right.value.trim().toUpperCase().charCodeAt(0) - 65 : null;
      if (c != null && (c < 0 || c >= o.length)) { pollOut.replaceChildren(msg('The correct answer should be a letter from A to ' + String.fromCharCode(64 + o.length) + ', or left empty.')); return; }
      db().from('polls').insert({ session_id: id, question: q.value.trim(), options: o.map(function (x) { return x.slice(0, 120); }), correct: c }).then(function (r) {
        if (r.error) { T.fail(pollOut, r, 'Adding the question'); return; }
        q.value = ''; opts.value = ''; right.value = ''; pollOut.replaceChildren(); loadPolls();
      });
    } }, h('label', null, 'Question', q), h('label', null, 'Answers', opts), h('div', { class: 'row' }, h('label', { style: 'margin:0' }, 'Correct answer (optional)', right), h('button', { class: 'btn sm', type: 'submit' }, 'Add question')), pollOut);
    var pollList = h('div');
    pollsBox.replaceChildren(h('p', { class: 'note' }, 'Students who are marked present see the open question on their phone. Only one question is open at a time. The right answer shows after you close it.'), pollList, h('details', null, h('summary', null, 'Add a question'), pollForm));

    function setPoll(p, status) {
      var go = function () {
        var f = { status: status }; if (status === 'open') f.opened_at = new Date().toISOString();
        return db().from('polls').update(f).eq('id', p.id).select('id').then(function (r) {
          if (r.error || !r.data || !r.data.length) { T.fail(pollOut, r.error ? r : { error: { code: '42501' } }, 'Changing the question'); }
        });
      };
      var others = status === 'open' ? polls.filter(function (x) { return x.status === 'open' && x.id !== p.id; }) : [];
      Promise.all(others.map(function (x) { return db().from('polls').update({ status: 'closed' }).eq('id', x.id); })).then(go).then(loadPolls);
    }
    function paintPolls() {
      if (!polls.length) { pollList.replaceChildren(h('p', { class: 'muted' }, 'No questions yet.')); return; }
      pollList.replaceChildren.apply(pollList, polls.map(function (p, n) {
        var c = counts[p.id] || {}, total = 0; Object.keys(c).forEach(function (x) { total += c[x]; });
        var showRight = p.status === 'closed';
        return h('div', { class: 'panel', style: 'background:#03032f' },
          h('div', { class: 'row' }, h('b', null, 'Q' + (n + 1) + '. ' + p.question), h('span', { class: 'pill ' + (p.status === 'open' ? 'live' : 'closed') }, p.status === 'open' ? 'Open' : p.status === 'closed' ? 'Closed' : 'Not asked yet')),
          p.status === 'draft' ? h('ol', { type: 'A' }, p.options.map(function (o, i) { return h('li', null, o + (p.correct === i ? ' (correct)' : '')); }))
            : h('div', { class: 'bars' }, p.options.map(function (o, i) {
              var pct = total ? Math.round((c[i] || 0) * 100 / total) : 0;
              return h('div', { class: 'bar' + (showRight && p.correct === i ? ' right' : '') }, h('div', { class: 'lab' }, h('span', null, String.fromCharCode(65 + i) + '. ' + o + (showRight && p.correct === i ? ' (correct)' : '')), h('span', null, (c[i] || 0) + ' \u00b7 ' + pct + '%')),
                h('div', { class: 'track' }, h('div', { class: 'fill', style: 'width:' + pct + '%' })));
            })),
          h('p', { class: 'note' }, total + ' answer' + (total === 1 ? '' : 's') + ' from ' + Object.keys(present).length + ' present'),
          h('div', { class: 'row' },
            p.status !== 'open' ? h('button', { class: 'btn sm', type: 'button', onClick: function () { setPoll(p, 'open'); } }, p.status === 'draft' ? 'Ask now' : 'Reopen') : null,
            p.status === 'open' ? h('button', { class: 'btn sm', type: 'button', onClick: function () { setPoll(p, 'closed'); } }, 'Close and show answer') : null,
            p.status === 'draft' ? h('button', { class: 'btn sm ghost', type: 'button', onClick: function () { if (confirm('Delete this question?')) db().from('polls').delete().eq('id', p.id).then(loadPolls); } }, 'Delete') : null));
      }));
    }

    load().then(function (ok) {
      if (!ok) return;
      paintControls(); fetchCode();
      T.roster(s.class_id).then(function (r) { roster = r; paintPresent(); });
      loadPresent(); loadPolls();
      every(clock, 1000);
      every(function () { if (!document.hidden) loadPresent(); }, 5000);
      every(function () { if (!document.hidden && polls.some(function (p) { return p.status === 'open'; })) loadPolls(); }, 3000);
      every(function () { if (!document.hidden) fetchCode(); }, 30000);
    });
  }
});
