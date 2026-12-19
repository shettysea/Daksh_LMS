/* Daksh Learning: classes, join codes and student profiles (Phase 1).
   Used by index.html, join.html and profile.html. Needs auth.js loaded first.
   If the database tables are not set up yet, everything here reports ready:false
   and the classroom behaves exactly as before (every program visible). */
(function () {
  'use strict';

  // Set to false to show every program to every student again, without touching the database.
  var ONLY_MY_CLASS_PROGRAMS = true;

  var COLS = 'id, full_name, email, college_id, college_other, course, year, roll_no, role';
  var cached = null;

  function client() { return window.DLAuth ? DLAuth.client() : null; }

  function session() {
    var c = client();
    if (!c) return Promise.resolve(null);
    return c.auth.getSession().then(function (r) { return (r.data && r.data.session) || null; }, function () { return null; });
  }

  // Safe "next" path: same site only.
  function safeNext(v) {
    if (typeof v !== 'string' || v.charAt(0) !== '/' || v.charAt(1) === '/' || v.charAt(1) === '\\') return '/';
    if (/^\/login(\.html)?(\?|$)/.test(v)) return '/';
    return v.slice(0, 300);
  }

  /* Everything the page needs about the signed-in person:
     { ready, user, profile, staff, classes: [{ id, code, title, program_id, batch, status, college }] }
     ready:false means the tables are missing or the database could not be reached. */
  function me(force) {
    if (cached && !force) return cached;
    cached = session().then(function (s) {
      var c = client();
      if (!s || !c) return { ready: false };
      var uid = s.user.id;
      return c.from('profiles').select(COLS).eq('id', uid).maybeSingle().then(function (p) {
        if (p.error) return { ready: false, error: p.error };
        var out = { ready: true, user: s.user, profile: p.data || null, staff: false, classes: [] };
        if (!p.data) return out;
        out.staff = p.data.role === 'trainer' || p.data.role === 'admin';
        return c.from('enrolments')
          .select('joined_at, class:classes(id, code, title, program_id, batch, status, college:colleges(name, short_code))')
          .eq('user_id', uid).order('joined_at', { ascending: true })
          .then(function (e) {
            if (e.error) return { ready: false, error: e.error };
            out.classes = (e.data || []).map(function (r) {
              var k = r['class']; if (!k) return null;
              return { id: k.id, code: k.code, title: k.title, program_id: k.program_id, batch: k.batch, status: k.status, college: k.college ? k.college.name : '' };
            }).filter(Boolean);
            return out;
          });
      });
    }).catch(function (err) { return { ready: false, error: err }; });
    return cached;
  }

  // Program ids this person may see on the home page, or null for "all".
  function allowedPrograms(m) {
    if (!ONLY_MY_CLASS_PROGRAMS || !m || !m.ready || !m.profile || m.staff) return null;
    var ids = [];
    m.classes.forEach(function (k) { if (ids.indexOf(k.program_id) < 0) ids.push(k.program_id); });
    return ids;
  }

  function colleges() {
    var c = client();
    if (!c) return Promise.resolve([]);
    return c.from('colleges').select('id, short_code, name').eq('active', true).order('name').then(function (r) {
      if (r.error) throw r.error;
      return r.data || [];
    });
  }

  // fields: full_name, college_id or college_other, course, year, roll_no
  function saveProfile(fields, exists) {
    var c = client();
    return session().then(function (s) {
      if (!s || !c) throw new Error('Please sign in again.');
      var row = {
        full_name: fields.full_name, college_id: fields.college_id || null, college_other: fields.college_other || null,
        course: fields.course, year: fields.year, roll_no: fields.roll_no
      };
      var q = exists ? c.from('profiles').update(row).eq('id', s.user.id) : c.from('profiles').insert(Object.assign({ id: s.user.id }, row));
      return q.then(function (r) { if (r.error) throw r.error; cached = null; return true; });
    });
  }

  var JOIN_ERRORS = {
    not_signed_in: 'Please sign in again, then open the join link.',
    no_profile: 'Fill in your profile first.',
    code_not_found: 'That code does not match any class. Check it with your trainer.',
    code_closed: 'This class is closed for new students. Ask your trainer for the current code.',
    too_many_tries: 'Too many wrong codes. Wait 15 minutes, then try again.'
  };

  // Resolves { ok, already, class } or { ok:false, error, message }.
  function join(code) {
    var c = client();
    if (!c) return Promise.resolve({ ok: false, error: 'not_signed_in', message: JOIN_ERRORS.not_signed_in });
    return c.rpc('join_class', { p_code: String(code || '') }).then(function (r) {
      if (r.error) return { ok: false, error: 'server', message: 'Could not join right now. Try again in a minute.' };
      var d = r.data || {};
      if (!d.ok) d.message = JOIN_ERRORS[d.error] || 'Could not join this class.';
      else cached = null;
      return d;
    });
  }

  function cleanCode(v) { return String(v || '').trim().toUpperCase().replace(/\s+/g, '-').replace(/[^A-Z0-9-]/g, ''); }

  window.DLClasses = { me: me, allowedPrograms: allowedPrograms, colleges: colleges, saveProfile: saveProfile, join: join, safeNext: safeNext, cleanCode: cleanCode };
})();
