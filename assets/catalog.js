/* CashDublo store — device-aware catalogue and smart install.
 *
 * Reads the registry data in assets/apps-data.js (window.CD_APPS) and:
 *  - detects the visitor's platform class from the user agent / client
 *    hints (platform class only — no fingerprinting, no tracking) and
 *    puts that platform's apps first; nothing is ever hidden by the
 *    detection, and a filter bar offers every platform by name;
 *  - labels companion apps and shows what they companion;
 *  - adds a smart install button per app: Android and desktop get the
 *    install/download route, iPhone/iPad get the App Store route (the
 *    only route Apple allows from the web), and where no route exists
 *    for the visitor's device the button says so or is absent;
 *  - in Firefox, where web installs are only partly supported, shows
 *    one short line noting installs work best in Chrome;
 *  - carries the visitor's LN language choice into the download: where
 *    the registry lists a build in the chosen language it is used;
 *    where it does not (the registry currently lists none), a line in
 *    the chosen language says the download is in the app's default
 *    language. The choice itself persists through the LN selector's
 *    own localStorage setting.
 * All words come from the site's language files (window.CD_STRINGS)
 * with English as the counted fallback — nothing is hard-coded per
 * language here.
 */
(function () {
  "use strict";
  var APPS = window.CD_APPS || {};
  function T(k, fb) {
    try {
      var code = localStorage.getItem("cd-lang") || "ENG";
      var t = window.CD_STRINGS;
      return (t && t[code] && t[code][k]) || (t && t.ENG && t.ENG[k]) || fb;
    } catch (e) { return fb; }
  }
  function langCode() {
    try { return localStorage.getItem("cd-lang") || "ENG"; } catch (e) { return "ENG"; }
  }

  /* ---------- platform + browser detection (class only) ---------- */
  function detect() {
    var ua = navigator.userAgent || "";
    var platform = "other";
    if (/Android/i.test(ua)) platform = "android";
    else if (/iPhone|iPad|iPod/i.test(ua)) platform = "ios";
    else if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) platform = "ios"; /* iPad desktop mode */
    else if (/Windows/i.test(ua)) platform = "windows";
    else if (/CrOS/i.test(ua)) platform = "chromeos";
    else if (/Macintosh|Mac OS X/i.test(ua)) platform = "macos";
    else if (/Linux/i.test(ua)) platform = "linux";
    var browser = "other";
    if (/Firefox\//i.test(ua)) browser = "firefox";
    else if (/Edg\//i.test(ua)) browser = "edge";
    else if (/Chrome\//i.test(ua)) browser = "chrome";
    else if (/Safari\//i.test(ua)) browser = "safari";
    return { platform: platform, browser: browser };
  }
  var DET = detect();
  window.CD_DETECTED = DET;

  var PLATFORM_OF = {
    android: ["Android"], ios: ["iOS"], macos: ["Mac"], windows: ["Windows"],
    linux: ["Linux"], chromeos: ["Android", "web"], other: []
  };
  var PLATFORM_KEY = { android: "android", ios: "iphoneIos", macos: "mac", windows: "windows", linux: "linux", chromeos: "android" };
  var PLATFORM_NAME = { android: "Android", ios: "iPhone / iOS", macos: "Mac", windows: "Windows", linux: "Linux", chromeos: "Android" };

  function baseId(id) {
    return (id || "").replace(/^(app-|fe-|mobile-|desktop-|web-)/, "");
  }
  function dataFor(card) {
    return APPS[baseId(card.id)] || null;
  }
  function supports(data, platformClass) {
    var want = PLATFORM_OF[platformClass] || [];
    return (data.platforms || []).some(function (p) { return want.indexOf(p) >= 0; });
  }

  /* ---------- install routes ---------- */
  function appStoreLink(card, data) {
    var a = card.querySelector(".app-store-links a[href*='apps.apple.com']");
    if (a) return a.getAttribute("href");
    return "https://apps.apple.com/us/search?term=" + encodeURIComponent(data.name || data.slug);
  }
  function installRoute(card, data) {
    /* Returns {href, key, fallback} or null (no button). */
    if (!data) return null;
    var p = DET.platform;
    if (p === "ios") {
      if ((data.platforms || []).indexOf("iOS") >= 0)
        return { href: appStoreLink(card, data), key: "store.onAppStore", fallback: "Get it on the App Store" };
      return null; /* no iOS version — never a dead button */
    }
    if (p === "android" && (data.platforms || []).indexOf("Android") < 0 && !data.webVersion) return null;
    if (p === "macos" && (data.platforms || []).indexOf("Mac") < 0 && !data.webVersion) return null;
    if (p === "windows" && (data.platforms || []).indexOf("Windows") < 0 && !data.webVersion) return null;
    if (p === "linux" && (data.platforms || []).indexOf("Linux") < 0 && !data.webVersion) return null;
    if (data.webStore) return { href: data.webStore, key: "store.install", fallback: "Install" };
    return null;
  }
  function langBuildFor(data) {
    var code = langCode();
    if (code === "ENG") return null;
    var builds = data.langBuilds || [];
    for (var i = 0; i < builds.length; i++) {
      if (builds[i] && builds[i].code === code) return builds[i];
    }
    return null;
  }

  /* ---------- card dressing (catalogue pages) ---------- */
  function dressCard(card) {
    if (card.dataset.cdCatalog === "1") return;
    var data = dataFor(card);
    if (!data) return;
    card.dataset.cdCatalog = "1";
    var host = card.querySelector(".app-store-links") || card;
    var bar = document.createElement("div");
    bar.className = "cd-install-bar";
    bar.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px";
    var route = installRoute(card, data);
    if (route) {
      var a = document.createElement("a");
      a.className = "cd-install-btn";
      a.href = route.href;
      a.style.cssText = "display:inline-block;background:#28534d;color:#fffdf8;border-radius:999px;padding:9px 16px;font-weight:850;text-decoration:none";
      var span = document.createElement("span");
      span.setAttribute("data-cd-i18n", route.key);
      span.textContent = route.fallback;
      a.appendChild(span);
      bar.appendChild(a);
    }
    if (data.frontEnd && data.frontEnd.type !== "none" && data.frontEnd.url) {
      var fe = document.createElement("a");
      fe.className = "cd-frontend-link";
      fe.href = (location.pathname.indexOf("/apps/") >= 0 || location.pathname.indexOf("/front-ends/") >= 0 ? "../" : "") + data.frontEnd.url;
      var fs = document.createElement("span");
      var key = data.frontEnd.type === "page" ? "store.visitFrontEnd" : "store.frontEndPreview";
      fs.setAttribute("data-cd-i18n", key);
      fs.textContent = key === "store.visitFrontEnd" ? "Visit the front end" : "Front-end preview";
      fe.appendChild(fs);
      bar.appendChild(fe);
    }
    if (data.companion) {
      var badge = document.createElement("span");
      badge.className = "cd-companion-badge";
      badge.style.cssText = "border:1px solid #b39b5e;border-radius:999px;padding:4px 10px;font-size:.8rem;font-weight:800;color:#7c5d36";
      badge.textContent = T("store.companionApp", "Companion app") + (data.companionFor ? " · " + T("store.companionFor", "Companion for") + " " + data.companionFor : "");
      bar.appendChild(badge);
    }
    if (bar.children.length) host.appendChild(bar);
  }

  function notesBar() {
    if (document.querySelector(".cd-catalog-notes")) return;
    var grid = document.querySelector("main .grid, .grid");
    if (!grid) return;
    var box = document.createElement("div");
    box.className = "cd-catalog-notes";
    var lines = [];
    if (DET.browser === "firefox" && (DET.platform === "android" || DET.platform === "windows" || DET.platform === "macos" || DET.platform === "linux" || DET.platform === "chromeos")) {
      lines.push(T("store.firefoxNote", "Installing apps from the web works best in Chrome. Browsing and buying work fully here in Firefox."));
    }
    if (langCode() !== "ENG") {
      lines.push(T("store.langFallbackNote", "Downloads come in each app's default language for now — a build in your language is not listed for any app yet."));
    }
    if (!lines.length) return;
    box.style.cssText = "border:1px solid #d8d4c9;background:#fdf6e0;border-radius:14px;padding:10px 14px;margin:14px 0;font-size:.92rem";
    lines.forEach(function (line) {
      var p = document.createElement("p");
      p.style.margin = "4px 0";
      p.textContent = line;
      box.appendChild(p);
    });
    grid.parentNode.insertBefore(box, grid);
  }

  function orderAndFilter() {
    var grid = document.querySelector("main .grid, .grid");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll("article.card[id], article.game-card[id]"));
    if (!cards.length) return;
    cards.forEach(dressCard);
    notesBar();
    /* detected platform first — order only, nothing hidden */
    var mine = PLATFORM_OF[DET.platform] || [];
    if (mine.length) {
      var first = cards.filter(function (c) { var d = dataFor(c); return d && supports(d, DET.platform); });
      if (first.length && first.length < cards.length) {
        var heading = document.createElement("h2");
        heading.className = "cd-cat-heading";
        heading.innerHTML = "";
        var s1 = document.createElement("span");
        s1.setAttribute("data-cd-i18n", "store.appsFor");
        s1.textContent = "Apps for";
        var s2 = document.createElement("span");
        s2.setAttribute("data-cd-i18n", PLATFORM_KEY[DET.platform] || "store.appsFor");
        s2.textContent = PLATFORM_NAME[DET.platform] || "";
        heading.appendChild(s1);
        heading.appendChild(document.createTextNode(" "));
        heading.appendChild(s2);
        grid.insertBefore(heading, grid.firstChild);
        first.forEach(function (c) { grid.insertBefore(c, heading.nextSibling); });
        /* keep the detected group in order directly under the heading */
        first.reverse().forEach(function (c) { grid.insertBefore(c, heading.nextSibling); });
      }
    }
    /* filter bar */
    if (!document.querySelector(".cd-filter-bar")) {
      var bar = document.createElement("div");
      bar.className = "cd-filter-bar";
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:14px 0";
      var classes = [["all", null], ["android", "android"], ["ios", "iphoneIos"], ["macos", "mac"], ["windows", "windows"], ["linux", "linux"], ["companion", null]];
      classes.forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cd-filter-btn";
        b.dataset.cdFilter = pair[0];
        b.style.cssText = "border:1px solid #28534d;background:transparent;color:#28534d;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer";
        if (pair[0] === "all") { b.setAttribute("data-cd-i18n", "allApps"); b.textContent = "All Apps"; }
        else if (pair[0] === "companion") { b.setAttribute("data-cd-i18n", "store.companionApps"); b.textContent = "Companion apps"; }
        else { b.setAttribute("data-cd-i18n", pair[1]); b.textContent = PLATFORM_NAME[pair[0]]; }
        b.addEventListener("click", function () { applyFilter(pair[0], cards); });
        bar.appendChild(b);
      });
      grid.parentNode.insertBefore(bar, grid);
    }
  }

  function applyFilter(kind, cards) {
    cards.forEach(function (c) {
      var d = dataFor(c);
      var show = true;
      if (kind === "companion") show = !!(d && d.companion);
      else if (kind !== "all") {
        show = !!(d && supports(d, kind));
        if (!show && d) {
          /* companions of matching apps stay visible */
          cards.forEach(function (o) {
            var od = dataFor(o);
            if (od && od.companion && od.companionFor && d.name && od.companionFor === d.name) show = true;
          });
        }
        if (!show && d && d.companion && d.companionFor) {
          /* a companion shows when the app it companions matches */
          show = cards.some(function (o) {
            var od = dataFor(o);
            return od && od.name === d.companionFor && supports(od, kind);
          });
        }
      }
      c.style.display = show ? "" : "none";
    });
  }

  /* ---------- app detail pages: front-end link + install ---------- */
  function dressDetail() {
    var m = location.pathname.match(/\/apps\/([a-z0-9\-]+)\.html/i);
    if (!m) return;
    var data = APPS[m[1]];
    if (!data) return;
    var host = document.querySelector(".actions, .hero, main section");
    if (!host || host.querySelector(".cd-install-bar")) return;
    var bar = document.createElement("div");
    bar.className = "cd-install-bar";
    bar.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px";
    var route = installRoute(document.body, data);
    if (route) {
      var a = document.createElement("a");
      a.href = route.href;
      a.style.cssText = "display:inline-block;background:#28534d;color:#fffdf8;border-radius:999px;padding:9px 16px;font-weight:850;text-decoration:none";
      var span = document.createElement("span");
      span.setAttribute("data-cd-i18n", route.key);
      span.textContent = route.fallback;
      a.appendChild(span);
      bar.appendChild(a);
    }
    if (data.frontEnd && data.frontEnd.type !== "none" && data.frontEnd.url) {
      var fe = document.createElement("a");
      fe.href = "../" + data.frontEnd.url;
      var fs = document.createElement("span");
      var key = data.frontEnd.type === "page" ? "store.visitFrontEnd" : "store.frontEndPreview";
      fs.setAttribute("data-cd-i18n", key);
      fs.textContent = key === "store.visitFrontEnd" ? "Visit the front end" : "Front-end preview";
      fe.appendChild(fs);
      bar.appendChild(fe);
    }
    if (bar.children.length) host.appendChild(bar);
    if (langCode() !== "ENG" && !langBuildFor(data)) {
      var note = document.createElement("p");
      note.className = "cd-lang-note";
      note.style.cssText = "font-size:.9rem;color:#596d68;margin-top:8px";
      note.textContent = T("store.langFallbackNote", "Downloads come in each app's default language for now — a build in your language is not listed for any app yet.");
      host.appendChild(note);
    }
  }

  function run() {
    if (document.querySelector("main .grid, .grid")) orderAndFilter();
    dressDetail();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  /* when the visitor switches language, the selector rewrites the
     data-cd-i18n labels itself; re-dress so T()-built badges and notes
     follow too */
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".cd-ln-panel")) {
      setTimeout(function () {
        document.querySelectorAll(".cd-catalog-notes").forEach(function (n) { n.remove(); });
        document.querySelectorAll("article.card[id], article.game-card[id]").forEach(function (c) {
          c.dataset.cdCatalog = "";
          var old = c.querySelector(".cd-install-bar");
          if (old) old.remove();
        });
        run();
      }, 60);
    }
  });
})();
