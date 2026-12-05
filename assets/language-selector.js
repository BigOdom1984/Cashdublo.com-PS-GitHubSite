/* CashDublo website — the LN language selector.
 *
 * Standalone plumbing for the home page header. It reads the language
 * list and chrome strings from assets/languages.js (window.CD_LANGUAGES
 * and window.CD_STRINGS), places an "LN" control in the top right of the
 * site header beside the Menu / Settings cluster, and applies the chosen
 * language to the home page chrome marked with data-cd-i18n (text) and
 * data-cd-i18n-ph (placeholder) attributes.
 *
 * The choice persists in localStorage under "cd-lang". Any string a
 * language does not carry falls back to the English string; if the data
 * file is missing or a language is unknown, the page simply stays in
 * English — the selector never breaks the page or renders anything blank.
 */
(function () {
  "use strict";
  var LANGS = window.CD_LANGUAGES;
  var STRINGS = window.CD_STRINGS;
  if (!LANGS || !LANGS.length || !STRINGS || !STRINGS.ENG) return;

  var STORE_KEY = "cd-lang";
  var DEFAULT_CODE = "ENG";

  function byCode(code) {
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i].code === code) return LANGS[i];
    }
    return null;
  }

  function savedCode() {
    try {
      var v = window.localStorage.getItem(STORE_KEY);
      return v && byCode(v) ? v : DEFAULT_CODE;
    } catch (e) {
      return DEFAULT_CODE;
    }
  }

  function saveCode(code) {
    try { window.localStorage.setItem(STORE_KEY, code); } catch (e) { /* private mode: choice lasts for this page view only */ }
  }

  function stringFor(code, key) {
    var table = STRINGS[code];
    if (table && typeof table[key] === "string" && table[key] !== "") return table[key];
    return STRINGS.ENG[key];
  }

  var current = savedCode();
  var applying = false;

  function applyStrings(code) {
    applying = true;
    var lang = byCode(code);
    if (lang) document.documentElement.setAttribute("lang", lang.lang);

    document.querySelectorAll("[data-cd-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-cd-i18n");
      var value = stringFor(code, key);
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-cd-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-cd-i18n-ph");
      var value = stringFor(code, key);
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    /* The header Menu label lives in a span beside the ☰ glyph. */
    var menuSpan = document.querySelector(".cd-header-hit span");
    if (menuSpan) {
      for (var i = 0; i < menuSpan.childNodes.length; i++) {
        var node = menuSpan.childNodes[i];
        if (node.nodeType === 3 && node.textContent.trim() !== "") {
          node.textContent = stringFor(code, "menu") + " ";
          break;
        }
      }
    }

    /* The Settings arrange-menu button is added by the shared navigation
       script; translate whichever of its two states it is showing. */
    var arrange = document.querySelector("[data-cd-arrange-toggle]");
    if (arrange) {
      var done = arrange.getAttribute("aria-pressed") === "true";
      arrange.textContent = stringFor(code, done ? "doneArranging" : "settingsArrange");
    }
    applying = false;
  }

  function build() {
    var header = document.querySelector("[data-cd-header]");
    if (!header || header.querySelector(".cd-ln")) return;

    var wrap = document.createElement("div");
    wrap.className = "cd-ln";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cd-ln-btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");

    var label = document.createElement("span");
    label.className = "cd-ln-label";
    label.textContent = "LN";
    btn.appendChild(label);

    var chip = document.createElement("span");
    chip.className = "cd-ln-code";
    btn.appendChild(chip);

    var panel = document.createElement("div");
    panel.className = "cd-ln-panel";
    panel.hidden = true;

    var heading = document.createElement("p");
    heading.className = "cd-ln-heading";
    panel.appendChild(heading);

    var list = document.createElement("div");
    list.setAttribute("role", "listbox");
    list.className = "cd-ln-list";

    LANGS.forEach(function (lang) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "cd-ln-item";
      item.setAttribute("role", "option");
      item.dataset.cdLangCode = lang.code;

      var code = document.createElement("span");
      code.className = "cd-ln-item-code";
      code.textContent = lang.code;
      item.appendChild(code);

      var names = document.createElement("span");
      names.className = "cd-ln-item-names";
      var native = document.createElement("span");
      native.className = "cd-ln-item-native";
      native.textContent = lang.nativeName;
      names.appendChild(native);
      if (lang.name !== lang.nativeName) {
        var eng = document.createElement("span");
        eng.className = "cd-ln-item-name";
        eng.textContent = lang.name;
        names.appendChild(eng);
      }
      item.appendChild(names);

      item.addEventListener("click", function () {
        select(lang.code);
        closePanel();
        btn.focus();
      });
      list.appendChild(item);
    });
    panel.appendChild(list);

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    header.appendChild(wrap);

    function reflect() {
      chip.textContent = current;
      heading.textContent = stringFor(current, "language");
      btn.setAttribute("aria-label", stringFor(current, "language") + ": " + (byCode(current) || {}).name);
      list.querySelectorAll(".cd-ln-item").forEach(function (item) {
        var on = item.dataset.cdLangCode === current;
        item.setAttribute("aria-selected", on ? "true" : "false");
        item.classList.toggle("cd-ln-item-on", on);
      });
    }

    function openPanel() {
      panel.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }
    function closePanel() {
      panel.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function () {
      if (panel.hidden) openPanel(); else closePanel();
    });
    document.addEventListener("pointerdown", function (e) {
      if (!panel.hidden && !wrap.contains(e.target)) closePanel();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { closePanel(); btn.focus(); }
    });

    function select(code) {
      if (!byCode(code)) code = DEFAULT_CODE;
      current = code;
      saveCode(code);
      applyStrings(code);
      reflect();
    }

    reflect();
    applyStrings(current);

    /* The shared navigation script adds its Settings button after this
       script runs; re-apply when it appears so it speaks the chosen
       language too. Guarded so our own text writes do not loop. */
    if (window.MutationObserver) {
      var pending = false;
      var observer = new MutationObserver(function () {
        if (applying || pending) return;
        if (document.querySelector("[data-cd-arrange-toggle]")) {
          pending = true;
          setTimeout(function () { pending = false; applyStrings(current); }, 0);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
