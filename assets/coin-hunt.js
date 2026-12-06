/* CashDublo Coin Hunt — the Founder's promotion game (2026-12-07).
 *
 * 100 coins are hidden across the site. Placement is GENERATED per
 * player: a seeded shuffle over the site's coin slots, seeded from the
 * player's own registration on this device, so every registered player
 * hunts a different map. Guests see exactly ONE free coin; collecting it
 * opens the invitation to register and keep hunting.
 *
 * Honesty: this site is static and the CashDublo server is not built
 * yet. Registration and collection live on this device only
 * (localStorage, the site's existing pattern). True per-account maps,
 * balances that follow the player, and reward redemption arrive with
 * the server — the game says so wherever it matters, and never pretends
 * a live account system exists.
 *
 * All words come from the site's language files (window.CD_STRINGS)
 * with English as the counted fallback.
 */
(function () {
  "use strict";
  var TOTAL = 100;
  /* page -> ordered slot ids, injected at build time from the anchors
     stamped into each page (data-cd-anchor). */
  var PAGE_SLOTS = {"about.html": ["s0", "s1"], "android.html": ["s0", "s1", "s2"], "apps.html": ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "s14", "s15", "s16", "s17", "s18", "s19"], "apps/ai-cash-portfolio.html": ["s0", "s1"], "apps/ai-teacher.html": ["s0", "s1"], "apps/ai2aisync.html": ["s0", "s1"], "apps/app-translator.html": ["s0", "s1"], "apps/apple-dextop.html": ["s0", "s1"], "apps/apple2player.html": ["s0", "s1"], "apps/best-mac-file-manager.html": ["s0", "s1"], "apps/build-manager.html": ["s0", "s1"], "apps/build-scripts-enhanced.html": ["s0", "s1"], "apps/cash-grants.html": ["s0", "s1"], "apps/cash-portfolio.html": ["s0", "s1"], "apps/cashdublo-coder.html": ["s0", "s1"], "apps/change-app-icons.html": ["s0", "s1"], "apps/contracts.html": ["s0", "s1"], "apps/crash-catcher.html": ["s0", "s1"], "apps/data-rebellion.html": ["s0", "s1"], "apps/dear-idea-desktop.html": ["s0", "s1"], "apps/dear-idea.html": ["s0", "s1"], "apps/galaxy-repeat.html": ["s0", "s1"], "apps/github-hq.html": ["s0", "s1"], "apps/go.html": ["s0", "s1"], "apps/hair-studio-3d.html": ["s0", "s1"], "apps/hit-record.html": ["s0", "s1"], "apps/marvin.html": ["s0", "s1"], "apps/mixology.html": ["s0", "s1"], "apps/patent-it.html": ["s0", "s1"], "apps/pictureglobe.html": ["s0", "s1"], "apps/player.html": ["s0", "s1"], "apps/podedpro.html": ["s0", "s1"], "apps/rebuild-all.html": ["s0", "s1"], "apps/say.html": ["s0", "s1"], "apps/script-installer.html": ["s0", "s1"], "apps/secure-terminal.html": ["s0", "s1"], "apps/split-screen.html": ["s0", "s1"], "apps/testra-accuracy.html": ["s0", "s1"], "apps/travel-journal.html": ["s0", "s1"], "apps/tts-widget.html": ["s0", "s1"], "apps/voice-model.html": ["s0", "s1"], "apps/wifi-tether.html": ["s0", "s1"], "back-ends.html": ["s0", "s1", "s2"], "cashdublo-app-store.html": ["s0", "s1", "s2", "s3"], "code.html": ["s0"], "course.html": ["s0", "s1", "s2"], "front-ends.html": ["s0", "s1", "s2"], "front-ends/marvin-web.html": ["s0"], "front-ends/online-course.html": ["s0"], "front-ends/preview-ai-cash-portfolio.html": ["s0", "s1"], "front-ends/preview-ai-teacher.html": ["s0", "s1"], "front-ends/preview-ai2aisync.html": ["s0", "s1"], "front-ends/preview-android-apple-os.html": ["s0", "s1"], "front-ends/preview-app-translator.html": ["s0", "s1"], "front-ends/preview-apple-dextop.html": ["s0", "s1"], "front-ends/preview-apple2player.html": ["s0", "s1"], "front-ends/preview-best-mac-file-manager.html": ["s0", "s1"], "front-ends/preview-build-manager.html": ["s0", "s1"], "front-ends/preview-cash-portfolio.html": ["s0", "s1"], "front-ends/preview-cashdublo-app-course.html": ["s0", "s1"], "front-ends/preview-cashdublo-coder.html": ["s0", "s1"], "front-ends/preview-change-app-icons.html": ["s0", "s1"], "front-ends/preview-contracts.html": ["s0", "s1"], "front-ends/preview-crash-catcher.html": ["s0", "s1"], "front-ends/preview-dear-idea-desktop.html": ["s0", "s1"], "front-ends/preview-dear-idea.html": ["s0", "s1"], "front-ends/preview-galaxy-repeat.html": ["s0", "s1"], "front-ends/preview-github-hq.html": ["s0", "s1"], "front-ends/preview-go.html": ["s0", "s1"], "front-ends/preview-godmode-hacking-modding.html": ["s0", "s1"], "front-ends/preview-hit-record.html": ["s0", "s1"], "front-ends/preview-kali-linux.html": ["s0", "s1"], "front-ends/preview-mixology.html": ["s0", "s1"], "front-ends/preview-patent-it.html": ["s0", "s1"], "front-ends/preview-pictureglobe.html": ["s0", "s1"], "front-ends/preview-player.html": ["s0", "s1"], "front-ends/preview-podedpro.html": ["s0", "s1"], "front-ends/preview-rebuild-all.html": ["s0", "s1"], "front-ends/preview-say.html": ["s0", "s1"], "front-ends/preview-script-installer.html": ["s0", "s1"], "front-ends/preview-secure-terminal.html": ["s0", "s1"], "front-ends/preview-testra-accuracy.html": ["s0", "s1"], "front-ends/preview-tts-widget.html": ["s0", "s1"], "front-ends/preview-voice-model.html": ["s0", "s1"], "front-ends/preview-wifi-tether.html": ["s0", "s1"], "front-ends/server.html": ["s0"], "front-ends/showcase.html": ["s0"], "front-ends/travel-journal-web.html": ["s0"], "games.html": ["s0", "s1", "s2"], "index.html": ["s0", "s1", "s2"], "iphone.html": ["s0", "s1", "s2"], "linux.html": ["s0", "s1", "s2"], "mac.html": ["s0", "s1", "s2"], "memberships.html": ["s0", "s1", "s2"], "news.html": ["s0", "s1", "s2"], "privacy.html": ["s0", "s1", "s2"], "products.html": ["s0", "s1"], "repositories.html": ["s0", "s1", "s2"], "rss.html": ["s0", "s1", "s2"], "terminal.html": ["s0"], "website-design.html": ["s0", "s1", "s2"], "windows.html": ["s0", "s1", "s2"]};
  var LS_PLAYER = "cd-hunt-player";
  var LS_COLLECTED = "cd-hunt-collected";
  var LS_GUEST = "cd-hunt-guest";
  var COIN_SVG = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="17" fill="#e9c766" stroke="#b39b5e" stroke-width="2.5"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#b39b5e" stroke-width="1.6"/><text x="20" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#7c5d36" font-family="inherit">C</text></svg>';

  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function langCode() { try { return localStorage.getItem("cd-lang") || "ENG"; } catch (e) { return "ENG"; } }
  function T(k, fb) {
    var t = window.CD_STRINGS, code = langCode();
    return (t && t[code] && t[code][k]) || (t && t.ENG && t.ENG[k]) || fb;
  }
  function fmt(k, fb, subs) {
    var s = T(k, fb);
    Object.keys(subs || {}).forEach(function (p) { s = s.split("{" + p + "}").join(String(subs[p])); });
    return s;
  }
  function pageKey() {
    var p = location.pathname.replace(/^\/+/, "");
    if (!p || p === "/") p = "index.html";
    return p;
  }
  function prefix() {
    var p = location.pathname;
    if (p.indexOf("/apps/") >= 0 || p.indexOf("/front-ends/") >= 0) return "../";
    return "";
  }

  /* ---------- seeded per-player placement ---------- */
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var ALL_SLOTS = [];
  Object.keys(PAGE_SLOTS).forEach(function (pg) {
    PAGE_SLOTS[pg].forEach(function (id) { ALL_SLOTS.push(pg + "#" + id); });
  });
  function allocation(seedStr) {
    var rnd = mulberry32(hashSeed(seedStr));
    var pool = ALL_SLOTS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, TOTAL);
  }

  /* ---------- state ---------- */
  function player() { return lsGet(LS_PLAYER); }
  function collected() { return lsGet(LS_COLLECTED) || []; }
  function saveCollected(list) { lsSet(LS_COLLECTED, list); }
  function myAllocation() {
    var pl = player();
    if (!pl || !pl.email) return [];
    return allocation("cd-hunt:" + pl.email.toLowerCase());
  }
  function foundCount() {
    var c = collected(), n = c.length;
    return n;
  }

  /* ---------- header chip (the counter, inside the green bar) ---------- */
  var chip = null, chipCount = null;
  function buildChip() {
    var header = document.querySelector("[data-cd-header]");
    if (!header) return;
    var existing = header.querySelector(".cd-hunt-chip");
    if (existing) {
      chip = existing;
      chipCount = chip.querySelector(".cd-hunt-chip-n");
      if (chipCount) { chip.addEventListener("click", openPanel); refreshChip(); }
      return;
    }
    chip = document.createElement("button");
    chip.type = "button";
    chip.className = "cd-hunt-chip";
    chip.innerHTML = COIN_SVG + '<span class="cd-hunt-chip-n"></span>';
    chip.addEventListener("click", openPanel);
    header.appendChild(chip);
    chipCount = chip.querySelector(".cd-hunt-chip-n");
    refreshChip();
  }
  function refreshChip() {
    if (!chip) return;
    var n = foundCount();
    chipCount.textContent = n + "/100";
    chip.setAttribute("aria-label", fmt("hunt.pillLabel", "Coin Hunt — {n} of 100 coins", { n: n }));
    chip.title = fmt("hunt.progress", "{n} of 100 coins found", { n: n });
  }

  /* ---------- coins on this page ---------- */
  function slotEl(id) { return document.querySelector('[data-cd-anchor="' + id + '"]'); }
  function makeCoin(slotId, coinKey) {
    var host = slotEl(slotId);
    if (!host) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cd-coin";
    b.dataset.cdCoin = coinKey;
    b.setAttribute("aria-label", T("hunt.coinLabel", "Hidden coin — tap to collect"));
    b.innerHTML = COIN_SVG;
    b.addEventListener("click", function () { collect(coinKey, b); });
    if (host.dataset.cdAnchorMode === "append") host.appendChild(b);
    else {
      var ref = host;
      while (ref.nextElementSibling && (ref.nextElementSibling.classList.contains("cd-fe-addr") || ref.nextElementSibling.classList.contains("cd-reg-chips"))) ref = ref.nextElementSibling;
      ref.insertAdjacentElement("afterend", b);
    }
  }
  function renderCoins() {
    document.querySelectorAll(".cd-coin").forEach(function (c) { c.remove(); });
    var done = collected();
    var key = pageKey();
    var slots = PAGE_SLOTS[key] || [];
    if (player()) {
      var mine = myAllocation();
      slots.forEach(function (id) {
        var ck = key + "#" + id;
        if (mine.indexOf(ck) >= 0 && done.indexOf(ck) < 0) makeCoin(id, ck);
      });
    } else {
      /* the guest's one free coin: the first slot of the home page and
         of the store listing only, until it is collected */
      var guestDone = !!lsGet(LS_GUEST);
      if (!guestDone && (key === "index.html" || key === "apps.html") && slots.length) {
        makeCoin(slots[0], "guest");
      }
    }
  }
  function collect(coinKey, el) {
    if (coinKey === "guest") {
      lsSet(LS_GUEST, { at: Date.now() });
      var c = collected();
      if (c.indexOf("guest") < 0) { c.push("guest"); saveCollected(c); }
      if (el) el.remove();
      refreshChip();
      openPanel("guest");
      return;
    }
    var c2 = collected();
    if (c2.indexOf(coinKey) < 0) { c2.push(coinKey); saveCollected(c2); }
    if (el) el.remove();
    refreshChip();
  }

  /* ---------- panel: ladder, invitation, register ---------- */
  var overlay = null;
  function buildPanel() {
    overlay = document.createElement("div");
    overlay.className = "cd-hunt-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="cd-hunt-card" role="dialog" aria-modal="true">' +
      '<button type="button" class="cd-hunt-x" aria-label="×">×</button>' +
      '<h2 class="cd-hunt-h"></h2>' +
      '<p class="cd-hunt-progress"></p>' +
      '<div class="cd-hunt-guest" hidden>' +
      '<h3 class="cd-hunt-guest-t"></h3><p class="cd-hunt-guest-b"></p>' +
      '<h3 class="cd-hunt-chain-t"></h3><p class="cd-hunt-chain-b"></p>' +
      "</div>" +
      '<h3 class="cd-hunt-ladder-t"></h3>' +
      '<ul class="cd-hunt-ladder"></ul>' +
      '<p class="cd-hunt-redeem"></p>' +
      '<div class="cd-hunt-member" hidden><p class="cd-hunt-welcome"></p>' +
      '<p class="cd-hunt-saved"></p>' +
      '<button type="button" class="cd-hunt-logout"></button></div>' +
      '<form class="cd-hunt-form" hidden>' +
      '<h3 class="cd-hunt-reg-t"></h3><p class="cd-hunt-reg-note"></p>' +
      '<label><span class="cd-hunt-name-l"></span><input type="text" class="cd-hunt-name" autocomplete="name"></label>' +
      '<label><span class="cd-hunt-email-l"></span><input type="email" class="cd-hunt-email" autocomplete="email"></label>' +
      '<button type="submit" class="cd-hunt-start"></button>' +
      "</form>" +
      "</div>";
    document.body.appendChild(overlay);
    overlay.querySelector(".cd-hunt-x").addEventListener("click", closePanel);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closePanel(); });
    overlay.querySelector(".cd-hunt-form").addEventListener("submit", onRegister);
    overlay.querySelector(".cd-hunt-logout").addEventListener("click", function () {
      try { localStorage.removeItem(LS_PLAYER); } catch (e) {}
      closePanel(); renderCoins(); refreshChip();
    });
  }
  function fillPanel(mode) {
    if (!overlay) buildPanel();
    var n = foundCount(), pl = player();
    overlay.querySelector(".cd-hunt-h").textContent = T("hunt.title", "Coin Hunt");
    overlay.querySelector(".cd-hunt-progress").textContent = fmt("hunt.progress", "{n} of 100 coins found", { n: n });
    var guestBox = overlay.querySelector(".cd-hunt-guest");
    var showGuest = mode === "guest" || !pl;
    guestBox.hidden = !showGuest;
    if (showGuest) {
      overlay.querySelector(".cd-hunt-guest-t").textContent = T("hunt.guestTitle", "Your first coin is on us");
      overlay.querySelector(".cd-hunt-guest-b").textContent = T("hunt.guestBody", "This coin can get you access to free software. Log in and start collecting coins, and you can earn your free software soon.");
      overlay.querySelector(".cd-hunt-chain-t").textContent = T("hunt.chainTitle", "Three free softwares");
      overlay.querySelector(".cd-hunt-chain-b").textContent = T("hunt.chainBody", "The store offers three free softwares, chosen by the Founder. The first is free. Write a solid review of it and the second is yours free too. Review that one well and the third follows. After the third, the free softwares stop — and members can keep earning coins through comments, if they choose. Reviews open when the CashDublo server launches.");
    }
    overlay.querySelector(".cd-hunt-ladder-t").textContent = T("hunt.ladderTitle", "Coin rewards");
    var rungs = [[10, "hunt.rung10", "10 coins · 10% off selected apps"], [50, "hunt.rung50", "50 coins · 50% off a featured app"], [100, "hunt.rung100", "100 coins · a free piece of software"]];
    var ul = overlay.querySelector(".cd-hunt-ladder");
    ul.innerHTML = "";
    rungs.forEach(function (r) {
      var li = document.createElement("li");
      var reached = n >= r[0];
      li.className = reached ? "cd-hunt-on" : "";
      li.innerHTML = "<span></span><em></em>";
      li.querySelector("span").textContent = T(r[1], r[2]);
      li.querySelector("em").textContent = reached ? T("hunt.reached", "Reached") : T("hunt.notYet", "Not yet");
      ul.appendChild(li);
    });
    overlay.querySelector(".cd-hunt-redeem").textContent = T("hunt.redeemNote", "Your coins are saved on this device. When the CashDublo server launches, your balance ties to your account and discounts can be redeemed at checkout.");
    var member = overlay.querySelector(".cd-hunt-member");
    var form = overlay.querySelector(".cd-hunt-form");
    if (pl) {
      member.hidden = false; form.hidden = true;
      overlay.querySelector(".cd-hunt-welcome").textContent = fmt("hunt.welcome", "Welcome, {name}", { name: pl.name || "" });
      overlay.querySelector(".cd-hunt-saved").textContent = T("hunt.savedNote", "Your coin map was generated for you when you registered — your coins hide in different places from everyone else's. Your collection is saved on this device and ties to your account when the CashDublo server launches.");
      overlay.querySelector(".cd-hunt-logout").textContent = T("hunt.logout", "Log out");
    } else {
      member.hidden = true; form.hidden = false;
      overlay.querySelector(".cd-hunt-reg-t").textContent = T("hunt.registerTitle", "Register free to play");
      overlay.querySelector(".cd-hunt-reg-note").textContent = T("hunt.registerNote", "Registration is free. On this device today; your account goes live when the CashDublo server launches.");
      overlay.querySelector(".cd-hunt-name-l").textContent = T("hunt.nameLabel", "Your name");
      overlay.querySelector(".cd-hunt-email-l").textContent = T("hunt.emailLabel", "Your email address");
      overlay.querySelector(".cd-hunt-start").textContent = T("hunt.startBtn", "Start hunting");
    }
    overlay.querySelector(".cd-hunt-x").setAttribute("aria-label", T("hunt.close", "Close"));
  }
  function openPanel(mode) { fillPanel(mode || ""); overlay.hidden = false; }
  function closePanel() { if (overlay) overlay.hidden = true; }
  function onRegister(ev) {
    ev.preventDefault();
    var name = overlay.querySelector(".cd-hunt-name").value.trim();
    var email = overlay.querySelector(".cd-hunt-email").value.trim();
    if (!name || !email || email.indexOf("@") < 0) return;
    var hadGuest = !!lsGet(LS_GUEST);
    lsSet(LS_PLAYER, { name: name, email: email, at: Date.now() });
    if (hadGuest) {
      /* the guest coin joins the player's map as its first coin */
      var alloc = myAllocation();
      var c = collected().filter(function (x) { return x !== "guest"; });
      if (alloc.length && c.indexOf(alloc[0]) < 0) c.push(alloc[0]);
      saveCollected(c);
    }
    fillPanel("");
    renderCoins();
    refreshChip();
  }

  /* ---------- intro section button (apps.html) ---------- */
  function wireIntro() {
    document.querySelectorAll("[data-cd-hunt-open]").forEach(function (b) {
      b.addEventListener("click", function () { openPanel(""); });
    });
  }

  function init() {
    buildChip();
    renderCoins();
    wireIntro();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  /* language switch: the selector rewrites data-cd-i18n strings itself;
     the hunt re-renders its own on the next open — and the chip label
     follows immediately */
  var lastLang = langCode();
  setInterval(function () {
    var now = langCode();
    if (now !== lastLang) { lastLang = now; refreshChip(); if (overlay && !overlay.hidden) fillPanel(""); }
  }, 800);
  window.CD_HUNT = { allocation: allocation, slots: PAGE_SLOTS, open: openPanel };
})();
