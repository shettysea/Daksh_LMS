/* Daksh Learning: progress saved to the student's account (Phase 2).
   The browser copy (localStorage 'dac.progress.v1') stays the working copy, so the site still
   works offline and before the database is set up. This file merges it with the account copy
   on sign-in and saves changes back a few seconds after they happen.
   Personal lesson notes are never uploaded: they stay on the device.
   Needs app.js, gamify.js, auth.js and classes.js loaded first. */
(function () {
  'use strict';
  var LMS = window.LMS;
  var OWNER_KEY = 'dac.progress.owner';
  var S = LMS.sync = { state: 'local' }; // local | loading | synced | error
  var uid = null, timer = null, busy = false, again = false, started = false;

  function client() { return window.DLAuth ? DLAuth.client() : null; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }

  // Combine two progress objects without losing anything either side has.
  function merge(a, b) {
    a = obj(a); b = obj(b);
    var out = { lessons: {}, quiz: {}, checks: {}, notes: obj(a.notes), games: {}, days: [], seen: [] };
    [a, b].forEach(function (p) {
      var L = obj(p.lessons); Object.keys(L).forEach(function (k) { if (L[k]) out.lessons[k] = true; });
      var Q = obj(p.quiz); Object.keys(Q).forEach(function (k) {
        var q = obj(Q[k]), cur = out.quiz[k];
        if (!cur) out.quiz[k] = { best: num(q.best), total: num(q.total) };
        else { cur.best = Math.max(cur.best, num(q.best)); cur.total = Math.max(cur.total, num(q.total)); }
      });
      var C = obj(p.checks); Object.keys(C).forEach(function (k) {
        var v = C[k], cur = out.checks[k];
        if (Array.isArray(v) || Array.isArray(cur)) {
          var x = arr(cur), y = arr(v), n = Math.max(x.length, y.length), r = [];
          for (var i = 0; i < n; i++) r[i] = !!(x[i] || y[i]);
          if (!Array.isArray(cur) && cur) r = true; if (!Array.isArray(v) && v) r = true;
          out.checks[k] = r;
        } else out.checks[k] = !!(cur || v);
      });
      var G = obj(p.games); Object.keys(G).forEach(function (k) {
        var g = obj(G[k]), cur = out.games[k] || { best: 0, xp: 0, plays: 0 };
        out.games[k] = { best: Math.max(cur.best, num(g.best)), xp: Math.max(cur.xp, num(g.xp)), plays: Math.max(cur.plays, num(g.plays)) };
      });
      arr(p.days).forEach(function (d) { if (typeof d === 'string' && out.days.indexOf(d) < 0) out.days.push(d); });
      arr(p.seen).forEach(function (d) { if (typeof d === 'string' && out.seen.indexOf(d) < 0) out.seen.push(d); });
    });
    out.days.sort(); if (out.days.length > 400) out.days = out.days.slice(-400);
    return out;
  }
  S.merge = merge;

  function forUpload(p) {
    var d = merge(p, {}); delete d.notes;
    return {
      user_id: uid, data: d,
      xp: Math.min(10000000, LMS.gam ? LMS.gam.xp(p) : 0),
      lessons_done: Object.keys(d.lessons).length,
      streak: LMS.gam ? LMS.gam.streak(p) : 0
    };
  }

  function setState(s) {
    S.state = s;
    var el = document.getElementById('syncnote');
    if (el) el.textContent = S.note();
  }
  S.note = function () {
    if (S.state === 'synced') return 'Your progress is saved to your account, so it follows you to any phone or laptop where you sign in.';
    if (S.state === 'error') return 'Your progress is saved in this browser. We could not reach your account just now and will try again.';
    return 'Your progress is saved in this browser on this device. Use the same browser to pick up where you stopped.';
  };

  function push() {
    var c = client(); if (!c || !uid) return;
    if (busy) { again = true; return; }
    busy = true;
    c.from('progress').upsert(forUpload(LMS.store.get()), { onConflict: 'user_id' }).then(function (r) {
      busy = false;
      if (r && r.error) { setState('error'); return; }
      setState('synced');
      if (again) { again = false; push(); }
    }, function () { busy = false; setState('error'); });
  }
  function later() { if (!uid) return; clearTimeout(timer); timer = setTimeout(push, 2500); }

  /* Called once the classes check knows who is signed in. me comes from DLClasses.me(). */
  S.start = function (me) {
    if (started || !me || !me.ready || !me.profile || !me.user) return;
    var c = client(); if (!c) return;
    started = true;
    var id = me.user.id;
    setState('loading');
    c.from('progress').select('data').eq('user_id', id).maybeSingle().then(function (r) {
      if (r.error) { started = false; setState('local'); return; } // table not there yet: browser only
      var owner = null; try { owner = localStorage.getItem(OWNER_KEY); } catch (e) { }
      var local = LMS.store.get(), remote = r.data ? r.data.data : null, merged;
      if (owner && owner !== id) {
        // This browser holds someone else's progress (shared lab computer). Start from this account's copy.
        merged = merge(remote || {}, {});
      } else {
        // Same person, or progress from before accounts existed: keep both.
        merged = merge(local, remote || {});
      }
      if (owner && owner !== id) merged.notes = {};
      try { localStorage.setItem(OWNER_KEY, id); } catch (e) { }
      uid = id;
      LMS.store.set(merged);
      push();
    }, function () { started = false; setState('error'); });
  };

  window.addEventListener('lms-progress', later);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; push(); } });

  /* ---------- class leaderboard ---------- */
  // Fills el with the top students of a class. Hides itself when the board is off or unavailable.
  S.leaderboard = function (el, classId) {
    var c = client(); if (!c || !el) return;
    c.rpc('class_leaderboard', { p_class: classId, p_limit: 10 }).then(function (r) {
      var rows = r && !r.error && Array.isArray(r.data) ? r.data : [];
      if (!rows.length) { el.replaceChildren(); el.hidden = true; return; }
      var h = LMS.h;
      el.hidden = false;
      el.replaceChildren(h('ol', { class: 'lb' }, rows.map(function (x) {
        return h('li', { class: x.me ? 'me' : '' }, h('span', { class: 'lbr' }, '#' + x.rank), h('span', { class: 'lbn' }, x.me ? x.name + ' (you)' : x.name), h('span', { class: 'lbx' }, x.xp + ' XP'));
      })), h('p', { class: 'muted small' }, 'Top 10 in this class by XP. Updates as classmates learn.'));
    }, function () { el.hidden = true; });
  };
})();
