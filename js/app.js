// =============================================================
// Shared helpers used by all three pages.
// =============================================================

window.App = (function () {

  // Send the user to the login page if there is no saved session.
  function requireLogin() {
    if (!Api.getToken()) {
      window.location.replace("index.html");
      return false;
    }
    return true;
  }

  // Browsers keep recent pages in a back/forward cache, so pressing Back
  // after logging out could show an old page without loading it again.
  // When a page is shown from that cache, check the session again.
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    var onLoginPage = /index\.html$|\/$/.test(window.location.pathname);
    if (!Api.getToken() && !onLoginPage) {
      window.location.replace("index.html");
    } else {
      window.location.reload();
    }
  });

  // Read a ?key=value from the page URL.
  function param(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Load content/modules.json. "no-cache" makes the browser check for a newer copy.
  async function loadManifest() {
    var res = await fetch("content/modules.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Could not load the module list.");
    return res.json();
  }

  // Treat TRUE, "TRUE" and true the same (Google Sheets can return either).
  function isTrue(v) { return v === true || String(v).toUpperCase() === "TRUE"; }

  // Work out the dashboard status of every module from the progress rows.
  // Returns: "completed" | "testReady" | "open" | "locked" | "comingSoon"
  function moduleStatuses(modules, progressRows) {
    var byId = {};
    (progressRows || []).forEach(function (p) { byId[Number(p.moduleId)] = p; });

    return modules.map(function (mod) {
      var p = byId[mod.id] || {};
      var before = requiredBefore(modules, mod);
      var prev = before ? byId[before.id] || {} : null;
      var status;
      if (!mod.published) status = "comingSoon";
      else if (isTrue(p.passed)) status = "completed";
      else if (prev && !isTrue(prev.passed)) status = "locked";
      else if (isTrue(p.readComplete)) status = "testReady";
      else status = "open";
      return { module: mod, progress: p, status: status };
    });
  }

  // ----- Tracks -----
  // Each module belongs to a track (modules.json "track", default "nabh").
  // Modules unlock one after another within their own track only.
  function trackOf(mod) { return (mod && mod.track) || "nabh"; }

  function trackModules(modules, mod) {
    return modules.filter(function (m) { return trackOf(m) === trackOf(mod); });
  }

  function previousInTrack(modules, mod) {
    var list = trackModules(modules, mod);
    var i = list.findIndex(function (m) { return m.id === mod.id; });
    return i > 0 ? list[i - 1] : null;
  }

  // The module that must be passed before this one opens: the one named in
  // "requires" in modules.json, otherwise the one before it in its track.
  function requiredBefore(modules, mod) {
    if (mod.requires) return modules.find(function (m) { return m.id === Number(mod.requires); }) || null;
    return previousInTrack(modules, mod);
  }

  // Number of a module within its track, from 1.
  function numberInTrack(modules, mod) {
    return trackModules(modules, mod).findIndex(function (m) { return m.id === mod.id; }) + 1;
  }

  // Display label such as "Module 03" or "TPA 02".
  function modLabel(manifest, mod) {
    var t = (manifest.tracks || {})[trackOf(mod)] || {};
    var n = numberInTrack(manifest.modules, mod);
    return (t.short || "Module") + " " + (n < 10 ? "0" : "") + n;
  }

  // ----- Reading position, kept in localStorage per user and module -----
  function readKey(moduleId) { return "nabh.read." + (Api.getName() || "") + "." + moduleId; }

  // { current: index of the section on screen, maxSeen: furthest section already timed }
  function getReadState(moduleId) {
    return JSON.parse(localStorage.getItem(readKey(moduleId)) || '{"current":0,"maxSeen":-1}');
  }
  function setReadState(moduleId, state) {
    localStorage.setItem(readKey(moduleId), JSON.stringify(state));
  }
  // Called after a failed test, so reading starts again at section 1 with timers.
  function resetReadState(moduleId) {
    localStorage.removeItem(readKey(moduleId));
  }

  // ----- Markdown splitting -----
  // Splits a module file into screens:
  //   screen 1 = text before the first "### " heading (the introduction)
  //   then one screen per "### " section, except "Check yourself".
  function splitSections(markdown) {
    var lines = markdown.replace(/\r\n/g, "\n").split("\n");
    var title = "";
    var sections = [];
    var current = { heading: "Introduction", lines: [] };

    lines.forEach(function (line) {
      if (/^# /.test(line) && !title) {
        title = line.replace(/^# /, "").trim();
      } else if (/^### /.test(line)) {
        sections.push(current);
        current = { heading: line.replace(/^### /, "").trim(), lines: [] };
      } else {
        current.lines.push(line);
      }
    });
    sections.push(current);

    return {
      title: title,
      sections: sections
        .map(function (s) { return { heading: s.heading, body: s.lines.join("\n").trim() }; })
        // Drop an empty introduction, and the "Check yourself" section (the test replaces it).
        .filter(function (s, i) {
          if (i === 0 && !s.body) return false;
          return s.heading.toLowerCase() !== "check yourself";
        })
    };
  }

  // Show a message in an element with id="message".
  function showMessage(text, isError) {
    var el = document.getElementById("message");
    if (!el) return;
    el.textContent = text || "";
    el.className = "message" + (isError ? " error" : "") + (text ? "" : " hidden");
  }

  return {
    requireLogin: requireLogin,
    param: param,
    escapeHtml: escapeHtml,
    loadManifest: loadManifest,
    isTrue: isTrue,
    moduleStatuses: moduleStatuses,
    trackOf: trackOf,
    previousInTrack: previousInTrack,
    requiredBefore: requiredBefore,
    numberInTrack: numberInTrack,
    modLabel: modLabel,
    getReadState: getReadState,
    setReadState: setReadState,
    resetReadState: resetReadState,
    splitSections: splitSections,
    showMessage: showMessage
  };
})();
