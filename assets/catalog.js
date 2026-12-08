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
    /* The registry's webStore route points at another version of this
       store; those outbound links are purged on the Founder's order
       (2026-12-07). Installs route inside this version: the app's own
       detail page, or the store page. */
    var here = location.pathname;
    var inSub = here.indexOf("/apps/") >= 0 || here.indexOf("/front-ends/") >= 0;
    if (!inSub && (window.CD_DETAIL_PAGES || []).indexOf(data.slug) >= 0)
      return { href: "apps/" + data.slug + ".html", key: "store.install", fallback: "Install" };
    return { href: (inSub ? "../" : "") + "cashdublo-app-store.html", key: "store.install", fallback: "Install" };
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
  var COURSES = {
    "kali-linux": { icons: ["android", "ios"], label: "kalilinux.com", url: "front-ends/preview-kali-linux.html" },
    "android-apple-os": { icons: ["android", "ios"], label: "androidappleos.com", url: "front-ends/preview-android-apple-os.html" },
    "godmode-hacking-modding": { icons: [], label: "godmodehackingmodding.com", url: "front-ends/preview-godmode-hacking-modding.html" },
    "cashdublo-app-course": { icons: ["web"], label: "cashdubloappcourse.com", url: "front-ends/preview-cashdublo-app-course.html" }
  };
  var PLAT_SVG = {
    android: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.2 5.1l1-1.5a.55.55 0 0 1 .9.6L9.4 5.6a5.6 5.6 0 0 1 5.2 0l-.7-1.4a.55.55 0 0 1 .9-.6l1 1.5A6.4 6.4 0 0 1 18 9.5V18a1.4 1.4 0 0 1-1.4 1.4h-.6V22a1.6 1.6 0 0 1-3.2 0v-2.6h-1.6V22a1.6 1.6 0 0 1-3.2 0v-2.6h-.6A1.4 1.4 0 0 1 6 18V9.5c0-1.8.9-3.4 2.2-4.4zM9.6 8.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4.8 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM4.6 10.6A1.6 1.6 0 0 1 6 12.2v4.6a1.6 1.6 0 0 1-3.2 0v-4.6c0-.9.8-1.6 1.8-1.6zm14.8 0a1.6 1.6 0 0 1 1.4 1.6v4.6a1.6 1.6 0 0 1-3.2 0v-4.6c0-.9.8-1.6 1.8-1.6z"/></svg>',
    ios: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.7 5.4c.7-1 1.2-2.3 1.1-3.6-1.1.1-2.4.8-3.2 1.7-.7.8-1.3 2.2-1.2 3.5 1.2.1 2.5-.6 3.3-1.6zm3.4 1.7c-1.4-.2-2.6.8-3.4.8-.8 0-1.9-.8-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.1 1.2 9.5.8 1.1 1.7 2.4 2.9 2.3 1.1-.1 1.6-.7 2.9-.7s1.8.7 3 .7c1.2 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6-.1-.1-2.5-1-2.6-3.7 0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.9z"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.6"/><ellipse cx="12" cy="12" rx="3.8" ry="8.6"/><path d="M3.4 12h17.2M4.6 7.4h14.8M4.6 16.6h14.8"/></g></svg>'
  };
  function relPrefix() {
    var p = location.pathname;
    return (p.indexOf("/apps/") >= 0 || p.indexOf("/front-ends/") >= 0) ? "../" : "";
  }
  function feAddrLink(url, label, isPreview) {
    var a = document.createElement("a");
    a.className = "cd-fe-addr";
    a.href = relPrefix() + url;
    a.style.cssText = "display:inline-flex;gap:7px;align-items:center;font-weight:800;color:#28534d;text-decoration:underline;text-underline-offset:3px;margin:2px 0 4px";
    var s = document.createElement("span");
    s.textContent = label;
    a.appendChild(s);
    return a;
  }
  function dressCard(card) {
    if (card.dataset.cdCatalog === "1") return;
    var data = dataFor(card);
    var course = COURSES[baseId(card.id)] || null;
    if (!data && !course) return;
    card.dataset.cdCatalog = "1";
    var title = card.querySelector("h2, h3");
    /* artwork: the app's own icon, from the site's artwork record */
    var icon = (window.CD_ICONS || {})[data ? data.slug : baseId(card.id)];
    if (icon && !card.querySelector(".cd-card-art")) {
      var wrapA = document.createElement("div");
      wrapA.className = "cd-card-art";
      var ownImg = null;
      Array.prototype.forEach.call(card.querySelectorAll("img"), function (im) {
        if (!ownImg && (im.getAttribute("src") || "").replace(/^\.\//, "") === icon) ownImg = im;
      });
      if (ownImg) {
        ownImg.parentNode.insertBefore(wrapA, ownImg);
        wrapA.appendChild(ownImg);
      } else {
        var img = document.createElement("img");
        img.src = relPrefix() + icon;
        img.alt = T("art.alt", "Artwork for {name}").replace("{name}", data ? data.name : (title ? title.textContent.trim() : ""));
        img.loading = "lazy";
        img.style.cssText = "width:64px;height:64px;border-radius:16px;object-fit:cover;display:block;margin-bottom:8px";
        wrapA.appendChild(img);
        card.insertBefore(wrapA, card.firstChild);
      }
    }
    /* course head: platform icons at the left, name shifted right,
       icon and name both clickable to the course front end */
    if (course && title && !card.querySelector(".cd-course-head")) {
      var head = document.createElement("div");
      head.className = "cd-course-head";
      head.style.cssText = "display:flex;gap:10px;align-items:center";
      var rail = document.createElement("span");
      rail.style.cssText = "display:inline-flex;gap:5px;color:#28534d;flex:0 0 auto";
      course.icons.forEach(function (k) {
        var ia = document.createElement("a");
        ia.href = relPrefix() + course.url;
        ia.setAttribute("aria-label", course.label);
        ia.style.cssText = "display:inline-grid;place-items:center;width:30px;height:30px";
        ia.innerHTML = PLAT_SVG[k] || "";
        ia.querySelector("svg").style.cssText = "width:26px;height:26px";
        rail.appendChild(ia);
      });
      var nameLink = document.createElement("a");
      nameLink.href = relPrefix() + course.url;
      nameLink.className = "cd-course-name";
      nameLink.style.cssText = "color:inherit;text-decoration:none";
      /* The name text moves into the link; the title's i18n key moves
         with it, so the language applier (which sets textContent on
         [data-cd-i18n] elements) writes into the link instead of
         wiping it out of the title. */
      if (title.hasAttribute("data-cd-i18n")) {
        nameLink.setAttribute("data-cd-i18n", title.getAttribute("data-cd-i18n"));
        title.removeAttribute("data-cd-i18n");
      }
      title.parentNode.insertBefore(head, title);
      head.appendChild(rail);
      head.appendChild(title);
      nameLink.textContent = title.textContent;
      title.textContent = "";
      title.appendChild(nameLink);
    }
    /* front-end address link, inside the card under the name */
    var feUrl = null, feLabel = null, fePreview = false;
    if (course) { feUrl = course.url; feLabel = course.label; fePreview = true; }
    else if (data.frontEnd && data.frontEnd.type !== "none" && data.frontEnd.url) {
      feUrl = data.frontEnd.url;
      feLabel = "cashdublo.com/" + feUrl.replace(/\.html$/, "");
      fePreview = data.frontEnd.type === "preview";
    }
    if (feUrl && title && !card.querySelector(".cd-fe-addr")) {
      var addrEl = feAddrLink(feUrl, feLabel, fePreview);
      title.insertAdjacentElement("afterend", addrEl);
      if (fePreview) {
        var pchip = document.createElement("span");
        pchip.className = "cd-fe-preview-chip";
        pchip.style.cssText = "display:inline-block;border:1px solid #b39b5e;border-radius:999px;padding:1px 8px;font-size:.72rem;font-weight:850;color:#7c5d36;margin-left:8px;vertical-align:middle";
        pchip.setAttribute("data-cd-i18n", "store.frontEndPreview");
        pchip.textContent = "Front-end preview";
        addrEl.insertAdjacentElement("afterend", pchip);
      }
    }
    /* registry labels: category · status · platforms, as recorded */
    if (data && !card.querySelector(".cd-reg-chips")) {
      var chips = document.createElement("div");
      chips.className = "cd-reg-chips";
      chips.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px";
      var vals = [];
      if (data.category) vals.push(data.category);
      if (data.status) vals.push(data.status);
      (data.platforms || []).forEach(function (p) { vals.push(p); });
      vals.forEach(function (v) {
        var c = document.createElement("span");
        c.style.cssText = "border:1px solid #d8d4c9;background:#f5f0e6;border-radius:999px;padding:2px 9px;font-size:.76rem;font-weight:750;color:#40534d";
        c.textContent = v;
        chips.appendChild(c);
      });
      if (vals.length) {
        var anchor = card.querySelector(".cd-fe-addr") || title;
        if (anchor) anchor.insertAdjacentElement("afterend", chips);
      }
    }
    var host = card.querySelector(".app-store-links") || card;
    var bar = document.createElement("div");
    bar.className = "cd-install-bar";
    bar.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px";
    var route = data ? installRoute(card, data) : null;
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
    if (data && data.companion) {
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
    if (/\/apps\.html$/.test(location.pathname)) {
      /* All Apps carries more than one grid ("For your computer" is the
       * second): dress and filter across every grid on the page. */
      var seenIds = {};
      cards.forEach(function (c) { seenIds[c.id] = 1; });
      document.querySelectorAll("article.card[id], article.game-card[id]").forEach(function (c) {
        if (!seenIds[c.id]) { seenIds[c.id] = 1; cards.push(c); }
      });
    }
    cards.forEach(dressCard);
    notesBar();
    /* detected platform first — order only, nothing hidden */
    var mine = PLATFORM_OF[DET.platform] || [];
    if (mine.length) {
      var first = cards.filter(function (c) { return grid.contains(c); }).filter(function (c) { var d = dataFor(c); return d && supports(d, DET.platform); });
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
    /* filter bar: platform buttons + registry category/status selects.
     * On All Apps the platforms stand as their own row under the
     * sub-menu bar: Android · iPhone/iOS · Mac · Windows · Linux on one
     * line — no All Apps button, no Companion Apps button (tapping the
     * active platform again shows everything). */
    var onAppsPage = /\/apps\.html$/.test(location.pathname);
    var platformRow = null;
    if (onAppsPage && !document.querySelector(".cd-platform-row")) {
      platformRow = document.createElement("div");
      platformRow.className = "cd-platform-row";
      platformRow.style.cssText = "display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;margin:10px 0 2px;align-items:center";
      var rowLabels = [["android", "Android"], ["ios", "iPhone/iOS"], ["macos", "Mac"], ["windows", "Windows"], ["linux", "Linux"]];
      var markRow = function () {
        Array.prototype.forEach.call(platformRow.querySelectorAll(".cd-platform-btn"), function (btn) {
          var on = FILTER_STATE.platform === btn.dataset.cdFilter;
          btn.style.background = on ? "#28534d" : "transparent";
          btn.style.color = on ? "#eaf3e4" : "#28534d";
        });
      };
      rowLabels.forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cd-platform-btn";
        b.dataset.cdFilter = pair[0];
        b.style.cssText = "border:1px solid #28534d;background:transparent;color:#28534d;border-radius:999px;padding:7px 13px;font-weight:800;cursor:pointer;white-space:nowrap;flex:0 0 auto";
        b.textContent = pair[1];
        b.addEventListener("click", function () {
          FILTER_STATE.platform = FILTER_STATE.platform === pair[0] ? "all" : pair[0];
          markRow();
          applyAllFilters(cards);
        });
        platformRow.appendChild(b);
      });
      markRow();
      var collHead = null;
      Array.prototype.forEach.call(document.querySelectorAll("main h2, main h1"), function (h) {
        if (!collHead && /collection/i.test(h.textContent)) collHead = h;
      });
      if (collHead && collHead.parentNode) collHead.parentNode.insertBefore(platformRow, collHead);
      else grid.parentNode.insertBefore(platformRow, grid);
      [300, 900].forEach(function (ms) {
        setTimeout(function () {
          var nav = document.querySelector("nav.cd-primary-nav");
          if (nav && nav.parentNode && platformRow) nav.parentNode.insertBefore(platformRow, nav.nextSibling);
        }, ms);
      });
    }
    if (!document.querySelector(".cd-filter-bar")) {
      var bar = document.createElement("div");
      bar.className = "cd-filter-bar";
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:14px 0;align-items:center";
      var classes = onAppsPage ? [] : [["all", null], ["android", "android"], ["ios", "iphoneIos"], ["macos", "mac"], ["windows", "windows"], ["linux", "linux"], ["companion", null]];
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
      function regSelect(kind, labelKey, allKey, field) {
        var wrap = document.createElement("label");
        wrap.style.cssText = "display:inline-flex;gap:6px;align-items:center;font-weight:800;color:#28534d;font-size:.9rem";
        var lab = document.createElement("span");
        lab.setAttribute("data-cd-i18n", labelKey);
        lab.textContent = labelKey === "reg.category" ? "Category" : "Status";
        var sel = document.createElement("select");
        sel.className = "cd-reg-select";
        sel.dataset.cdReg = kind;
        sel.style.cssText = "border:1px solid #28534d;border-radius:999px;padding:7px 10px;font:inherit;font-weight:700;background:#fffdf8;color:#20302a;max-width:200px";
        var o0 = document.createElement("option");
        o0.value = "all";
        o0.setAttribute("data-cd-i18n", allKey);
        o0.textContent = allKey === "reg.allCategories" ? "All categories" : "All statuses";
        sel.appendChild(o0);
        var seen = {};
        cards.forEach(function (c) { var d = dataFor(c); if (d && d[field]) seen[d[field]] = 1; });
        Object.keys(seen).sort().forEach(function (v) {
          var o = document.createElement("option");
          o.value = v; o.textContent = v;
          sel.appendChild(o);
        });
        sel.addEventListener("change", function () {
          FILTER_STATE[kind] = sel.value;
          applyAllFilters(cards);
        });
        wrap.appendChild(lab);
        wrap.appendChild(sel);
        return wrap;
      }
      bar.appendChild(regSelect("cat", "reg.category", "reg.allCategories", "category"));
      bar.appendChild(regSelect("status", "reg.status", "reg.allStatuses", "status"));
      grid.parentNode.insertBefore(bar, grid);
    }
  }


  var FILTER_STATE = { platform: "all", cat: "all", status: "all" };
  function platformShow(kind, c, d, cards) {
    var show = true;
    if (kind === "companion") show = !!(d && d.companion);
    else if (kind !== "all") {
      show = !!(d && supports(d, kind));
      if (!show && d) {
        cards.forEach(function (o) {
          var od = dataFor(o);
          if (od && od.companion && od.companionFor && d.name && od.companionFor === d.name) show = true;
        });
      }
      if (!show && d && d.companion && d.companionFor) {
        show = cards.some(function (o) {
          var od = dataFor(o);
          return od && od.name === d.companionFor && supports(od, kind);
        });
      }
    }
    return show;
  }
  function applyAllFilters(cards) {
    cards.forEach(function (c) {
      var d = dataFor(c);
      var show = platformShow(FILTER_STATE.platform, c, d, cards);
      if (show && FILTER_STATE.cat !== "all") show = !!(d && (d.category || "") === FILTER_STATE.cat);
      if (show && FILTER_STATE.status !== "all") show = !!(d && (d.status || "") === FILTER_STATE.status);
      c.style.display = show ? "" : "none";
    });
  }
  function applyFilter(kind, cards) {
    FILTER_STATE.platform = kind;
    applyAllFilters(cards);
  }


  /* ---------- app detail pages: front-end link + install ---------- */
  function dressDetail() {
    var m = location.pathname.match(/\/apps\/([a-z0-9\-]+)\.html/i);
    if (!m) return;
    var data = APPS[m[1]];
    if (!data) return;
    /* front-end address link under the app's name */
    var h1 = document.querySelector("main h1, .hero h1, h1");
    if (h1 && data.frontEnd && data.frontEnd.type !== "none" && data.frontEnd.url && !document.querySelector(".cd-fe-addr")) {
      var label = "cashdublo.com/" + data.frontEnd.url.replace(/\.html$/, "");
      h1.insertAdjacentElement("afterend", feAddrLink(data.frontEnd.url, label, data.frontEnd.type === "preview"));
    }
    /* artwork under the description: the app's own icon + section art */
    var icon = (window.CD_ICONS || {})[data.slug];
    var shots = (window.CD_SHOTS || {})[data.slug] || [];
    if ((icon || shots.length) && !document.querySelector(".cd-detail-art")) {
      var desc = document.querySelector("main section p, .hero p, main p");
      if (desc) {
        var fig = document.createElement("figure");
        fig.className = "cd-detail-art";
        fig.style.cssText = "margin:14px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start";
        if (icon) {
          var im = document.createElement("img");
          im.src = "../" + icon;
          im.alt = T("art.alt", "Artwork for {name}").replace("{name}", data.name);
          im.loading = "lazy";
          im.style.cssText = "width:96px;height:96px;border-radius:22px;object-fit:cover";
          fig.appendChild(im);
        }
        shots.slice(0, 4).forEach(function (s) {
          var sm = document.createElement("img");
          sm.src = "../" + s;
          sm.alt = T("art.alt", "Artwork for {name}").replace("{name}", data.name);
          sm.loading = "lazy";
          sm.style.cssText = "height:96px;width:auto;max-width:46%;border-radius:14px;object-fit:cover";
          fig.appendChild(sm);
        });
        desc.insertAdjacentElement("afterend", fig);
      }
    }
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
    if (bar.children.length) host.appendChild(bar);
    if (langCode() !== "ENG" && !langBuildFor(data)) {
      var note = document.createElement("p");
      note.className = "cd-lang-note";
      note.style.cssText = "font-size:.9rem;color:#596d68;margin-top:8px";
      note.textContent = T("store.langFallbackNote", "Downloads come in each app's default language for now — a build in your language is not listed for any app yet.");
      host.appendChild(note);
    }
  }



  /* ---------- course.html: the courses get the same dressing ----------
   * The four named courses ride the COURSES map through dressCard; the
   * module-course units get the course's own address under their names.
   * Filters here are Kind + Status, over every card on the page. */
  function courseChips(card, vals) {
    if (card.querySelector(".cd-reg-chips")) return;
    var chips = document.createElement("div");
    chips.className = "cd-reg-chips";
    chips.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px";
    vals.forEach(function (v) {
      if (!v) return;
      var c = document.createElement("span");
      c.style.cssText = "border:1px solid #d8d4c9;background:#f5f0e6;border-radius:999px;padding:2px 9px;font-size:.76rem;font-weight:750;color:#40534d";
      c.textContent = v;
      chips.appendChild(c);
    });
    if (!chips.children.length) return;
    var anchor = card.querySelector(".cd-fe-addr") || card.querySelector("h2, h3");
    if (anchor) anchor.insertAdjacentElement("afterend", chips);
  }
  function dressCourses() {
    var cards = Array.prototype.slice.call(document.querySelectorAll("article.card")).filter(function (c) { return c.querySelector("h2, h3"); });
    if (!cards.length) return;
    cards.forEach(function (card) {
      var course = COURSES[baseId(card.id)] || null;
      var statusEl = card.querySelector(".status");
      var status = statusEl ? statusEl.textContent.trim() : "";
      if (course) {
        dressCard(card);
        card.dataset.cdKind = "course";
        card.dataset.cdStatus = status || "Course";
        var plats = course.icons.map(function (k) { return k === "ios" ? "iOS" : k === "android" ? "Android" : "Web"; });
        courseChips(card, ["Course", status].concat(plats));
      } else {
        card.dataset.cdKind = "unit";
        card.dataset.cdStatus = "Module unit";
        var title = card.querySelector("h2, h3");
        if (title && !card.querySelector(".cd-fe-addr")) {
          title.insertAdjacentElement("afterend", feAddrLink("course.html", "modulecourse.com", false));
        }
        courseChips(card, ["Course", "Module unit"]);
      }
    });
    if (!document.querySelector(".cd-course-filters")) {
      var bar = document.createElement("div");
      bar.className = "cd-course-filters";
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:14px 0;align-items:center";
      function mkSelect(kind, label, options) {
        var wrap = document.createElement("label");
        wrap.style.cssText = "display:inline-flex;gap:6px;align-items:center;font-weight:800;color:#28534d;font-size:.9rem";
        var lab = document.createElement("span");
        lab.textContent = label;
        wrap.appendChild(lab);
        var sel = document.createElement("select");
        sel.className = "cd-reg-select";
        sel.dataset.cdReg = kind;
        sel.style.cssText = "border:1px solid #28534d;border-radius:999px;padding:7px 10px;font:inherit;font-weight:700;background:#fffdf8;color:#20302a;max-width:200px";
        options.forEach(function (o) {
          var op = document.createElement("option");
          op.value = o[0]; op.textContent = o[1];
          sel.appendChild(op);
        });
        sel.addEventListener("change", applyCourseFilters);
        wrap.appendChild(sel);
        return wrap;
      }
      var statuses = [];
      cards.forEach(function (c) { if (statuses.indexOf(c.dataset.cdStatus) < 0) statuses.push(c.dataset.cdStatus); });
      var kindWrap = mkSelect("kind", "Kind", [["all", "All kinds"], ["course", "Courses"], ["unit", "Module units"]]);
      var statusWrap = mkSelect("status", "Status", [["all", "All statuses"]].concat(statuses.map(function (x) { return [x, x]; })));
      bar.appendChild(kindWrap);
      bar.appendChild(statusWrap);
      var kindSel = kindWrap.querySelector("select");
      var statusSel = statusWrap.querySelector("select");
      function applyCourseFilters() {
        var k = kindSel.value, st = statusSel.value;
        cards.forEach(function (c) {
          var show = (k === "all" || c.dataset.cdKind === k) && (st === "all" || c.dataset.cdStatus === st);
          c.style.display = show ? "" : "none";
        });
      }
      var grid = document.querySelector("main .grid, .grid");
      if (grid) grid.parentNode.insertBefore(bar, grid);
      else if (cards[0]) cards[0].parentNode.insertBefore(bar, cards[0]);
    }
  }

  function run() {
    if (/\/course\.html$/.test(location.pathname)) dressCourses();
    else if (document.querySelector("main .grid, .grid")) orderAndFilter();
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
