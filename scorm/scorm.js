/* SCORM 1.2 wrapper for the Presentation Capsule player.
   Implements window.ScormWrapper: initialize(), setScore(raw, max, min),
   setSessionTime(seconds), setStatus(status), logInteraction(details). */
(function () {
  "use strict";
  var api = null;
  var initialized = false;
  var interactionCount = 0;

  function findAPI(win) {
    var tries = 0;
    while (win && tries < 10) {
      if (win.API) { return win.API; }
      if (win.parent && win.parent !== win) { win = win.parent; tries++; continue; }
      break;
    }
    if (window.opener && window.opener.API) { return window.opener.API; }
    return null;
  }

  function call(fn) {
    if (!api || !initialized) { return; }
    try { fn(); } catch (e) { /* never let LMS faults break the player */ }
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  window.ScormWrapper = {
    initialize: function () {
      try { api = findAPI(window); } catch (e) { api = null; }
      if (!api) { return false; }
      try {
        api.LMSInitialize("");
        initialized = true;
        if (api.LMSGetValue("cmi.core.lesson_status") === "not attempted") {
          api.LMSSetValue("cmi.core.lesson_status", "incomplete");
        }
        api.LMSCommit("");
      } catch (e) { initialized = false; }
      return initialized;
    },
    setScore: function (raw, max, min) {
      call(function () {
        var pct = max > 0 ? Math.round((raw / max) * 100) : 0;
        api.LMSSetValue("cmi.core.score.raw", String(pct));
        api.LMSSetValue("cmi.core.score.min", "0");
        api.LMSSetValue("cmi.core.score.max", "100");
        api.LMSCommit("");
      });
    },
    setSessionTime: function (seconds) {
      call(function () {
        var s = Math.max(0, Math.round(seconds));
        var hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
        api.LMSSetValue("cmi.core.session_time", pad(hh) + ":" + pad(mm) + ":" + pad(ss));
        api.LMSCommit("");
      });
    },
    setStatus: function (status) {
      call(function () {
        api.LMSSetValue("cmi.core.lesson_status", status);
        api.LMSCommit("");
      });
    },
    logInteraction: function (d) {
      call(function () {
        if (!d || d.result === undefined) { return; }
        var i = interactionCount++;
        var p = "cmi.interactions." + i + ".";
        api.LMSSetValue(p + "id", String(d.id !== undefined ? "cp-" + d.id : "cp-" + i));
        api.LMSSetValue(p + "type", "choice");
        api.LMSSetValue(p + "result", d.result ? "correct" : "wrong");
      });
    },
    finish: function () {
      if (!api || !initialized) { return; }
      try { api.LMSCommit(""); api.LMSFinish(""); } catch (e) {}
      initialized = false;
    }
  };

  window.addEventListener("pagehide", function () { window.ScormWrapper.finish(); });
  window.addEventListener("beforeunload", function () { window.ScormWrapper.finish(); });
})();
