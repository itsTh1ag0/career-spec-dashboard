/* Career Spec Dashboard: renders everything from data/*.json. No figures live in this file. */
(function () {
  "use strict";
  var ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.42z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M1.5 12H4M20 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function $(id) { return document.getElementById(id); }
  function get(url) { return fetch(url, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); }); }

  // "~40% MTTR reduction (N8N + LLM log-triage copilot)" -> {value, label, detail}
  function parseImpact(s) {
    var m = /^(\S+)\s+(.*?)(?:\s*\(([^)]*)\))?$/.exec(String(s).trim());
    return m ? { value: m[1], label: m[2], detail: m[3] || "" } : { value: "", label: s, detail: "" };
  }

  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 1800); }

  function share() {
    var url = location.href.split("#")[0];
    if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(function () { toast("Link copied"); }, function () { prompt("Copy this link:", url); }); }
    else { prompt("Copy this link:", url); }
  }

  function setThemeIcon() { var dark = document.documentElement.dataset.theme !== "light"; $("theme-toggle").innerHTML = dark ? ICONS.sun : ICONS.moon; }
  $("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next; try { localStorage.setItem("cs-theme", next); } catch (e) {}
    setThemeIcon();
  });
  setThemeIcon();

  Promise.all([get("data/metrics.json"), get("data/layout.json"), get("data/companies.json"), get("data/site.json")]).then(function (d) {
    render(d[0], d[1], d[2].companies, d[3]);
  }).catch(function (e) {
    console.error(e);
    $("split").innerHTML = '<p style="color:var(--muted)">Could not load data (' + esc(e.message) + ').</p>';
  });

  function render(M, L, C, S) {
    var P = L.profile || {};
    var name = M.name || P.name;
    $("brand-name").textContent = name;
    $("name").textContent = name;
    $("eyebrow").textContent = S.eyebrow;
    $("tagline").innerHTML = esc(M.title) + ' <span class="loc">· ' + esc(M.location) + "</span>";

    // Pills
    $("pills").innerHTML = S.links.map(function (l) {
      var inner = (ICONS[l.icon] || "") + "<span>" + esc(l.label) + "</span>";
      if (l.action === "share") return '<button type="button" class="pill primary" data-share>' + inner + "</button>";
      return '<a class="pill" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>";
    }).join("");
    $("pills").querySelector("[data-share]").addEventListener("click", share);

    // Tech lookup across both columns
    var cols = L.layout.columns, tech = {};
    cols.forEach(function (c) { c.tech.forEach(function (t) { if (!tech[t.id]) tech[t.id] = t; }); });
    var inv = {}; (S.invert_on_dark || []).forEach(function (i) { inv[i] = 1; });

    // Spec strip
    var langs = Object.keys(M.languages || {}).map(function (k) { return (S.language_codes || {})[k] || k; });
    var mk = (P.markets || []).map(function (m) { return m.replace(/\s*\(.*\)$/, ""); });
    var mkNote = (P.markets || []).filter(function (m) { return /\(/.test(m); }).map(function (m) { return m.replace(/^(\S+)\s*\((.*)\)$/, "$1 $2"); });
    var specs = [
      { l: "Experience", v: esc(M.experience_years) + "<small>years</small>", s: P.experience_years_display || "" },
      { l: "Employers", v: esc(M.employers_count), s: (M.employer_hq_countries || []).length + " HQ countries" },
      { l: "Markets", v: mk.map(esc).join(" · "), s: mkNote.join(", ") },
      { l: "Languages", v: langs.map(esc).join(" · "), s: Object.keys(M.languages || {}).map(function (k) { return (S.language_codes[k] || k) + " " + M.languages[k]; }).join(" · ") },
      { l: "Largest team led", v: esc(M.largest_team_led) + "<small>people</small>", s: "Support Tech Lead" }
    ];
    $("specs").innerHTML = specs.map(function (x) {
      return '<div class="spec"><div class="label">' + esc(x.l) + '</div><div class="val">' + x.v + '</div><div class="sub">' + esc(x.s) + "</div></div>";
    }).join("");

    function company(role) { return role.company_ref ? C[role.company_ref] : null; }
    function shortName(role) { return (S.company_short || {})[role.company_ref || "_independent"] || role.company; }

    function resolve(ref, col) {
      var p = ref.split(":");
      if (p[0] === "impact") { var im = parseImpact(M.key_impacts[+p[1]]); return im; }
      if (p[0] === "role") {
        var r = col.roles[+p[1]];
        if (p.length === 2) return { value: shortName(r) };
        if (p[2] === "regions") return { value: "", label: (r.regions || []).join(" · ") };
        var mt = r.metrics[+p[2]];
        return { value: mt.value, label: String(mt.label).replace(/\s*\([^)]*\)/g, ""), detail: shortName(r) + " · " + r.title, source: mt.source };
      }
      return { value: "", label: ref };
    }

    function column(c, el) {
      var cfg = S.columns[c.id] || {};
      el.classList.add(c.id);
      var h = '<div class="col-head"><p class="eyebrow">' + esc(c.label) + '</p><h2>' + esc(cfg.heading || c.label) + '</h2><span class="period">' + esc(c.period) + "</span></div>";
      h += '<p class="col-sum" title="' + esc(c.summary) + '">' + esc(c.summary) + "</p>";

      h += '<div class="highlights">' + (cfg.highlights || []).map(function (hl) {
        var m = resolve(hl.metric, c), f = hl.foot ? resolve(hl.foot, c) : null;
        return '<article class="card hl"' + (m.source ? ' title="Source: ' + esc(m.source) + '"' : "") + '>' +
          '<div class="strip" style="background-image:url(\'' + esc(hl.image) + '\')" role="img" aria-label="' + esc(hl.image_alt || '') + '"></div>' +
          '<div class="body"><div class="big">' + esc(m.value) + '</div><div class="what">' + esc(m.label) + "</div>" +
          (m.detail ? '<div class="detail">' + esc(m.detail) + "</div>" : "") +
          (f ? '<div class="ft">' + (f.value ? "<b>" + esc(f.value) + "</b>" : "") + "<span>" + esc(f.label) + "</span></div>" : "") +
          "</div></article>";
      }).join("") + "</div>";

      h += '<div class="roles">' + c.roles.map(function (r) {
        var co = company(r);
        var sc = co ? "<b>" + esc(co.employees_display) + "</b><span>employees</span><span>HQ " + esc(co.hq_display) + "</span>"
                    : "<b>" + esc(((r.regions || [])[0] || "").replace(/\s*\(.*$/, "")) + "</b><span>" + esc((((r.regions || [])[0] || "").match(/\((.*)\)/) || ["", ""])[1]) + "</span>";
        var tip = co ? "HQ: " + co.hq + " | " + co.employees + " | " + (co.employees_display_note || "") : (r.display_note || "");
        return '<article class="card role" title="' + esc(tip) + '"><div class="co">' + esc(shortName(r)) + '</div><div class="ti">' + esc(r.title) +
          '</div><div class="dt">' + esc(r.dates_display) + '</div><div class="sc">' + sc + "</div></article>";
      }).join("") + "</div>";

      h += '<div class="card tech"><div class="label">' + esc(cfg.tech_label || "Stack") + '</div><div class="row">' + (cfg.tech || []).map(function (id) {
        var t = tech[id]; if (!t) { console.warn("missing tech", id); return ""; }
        var lbl = t.label.replace(/\s*\(.*\)$/, "").replace(/ \/ .*$/, "").replace(/^Google /, "").replace(/ Cloud API$/, "").replace(/ Server$/, "").replace(/^AI agents$/, "Agents").replace(/ APIs$/, " API");
        return '<div class="tile ' + esc(cfg.tech_shape || "circle") + '" title="' + esc(t.label) + '"><div class="ic"><img src="' + esc(t.icon) + '" alt="' + esc(t.label) + '"' + (inv[id] ? ' class="inv"' : "") + ' width="24" height="24" loading="eager"></div><span>' + esc(lbl) + "</span></div>";
      }).join("") + "</div></div>";
      el.innerHTML = h;
    }
    column(cols[0], $("col-left"));
    column(cols[1], $("col-right"));

    $("foot").innerHTML = '<span>Rendered from <a href="data/metrics.json">metrics.json</a>, <a href="data/layout.json">layout.json</a> and <a href="data/companies.json">companies.json</a>. Headcounts are approximate public figures.</span>' +
      '<span>' + esc(name) + " · " + esc(P.location || M.location) + "</span>";
  }
})();
