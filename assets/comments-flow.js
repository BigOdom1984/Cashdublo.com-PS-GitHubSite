/* CashDublo comment flow — the Founder's two paths (2026-12-07).
 *
 * The comment popup keeps its existing presentation. The flow:
 *  - signed-in (registered on this device): the comment goes straight
 *    to the Founder — no name or email fields are asked for.
 *  - guest: name + email address + comment — the email exists so the
 *    Founder can reply to the actual concern.
 *
 * Honesty: comments travel through the CashDublo server, and the
 * server is not built yet. Submitting therefore sends NOTHING today:
 * the form says so plainly, in the visitor's language, and never fakes
 * a sent comment. (This replaces the old mailto behaviour and its
 * wording, per the Founder's design.)
 */
(function () {
  "use strict";
  function langCode() { try { return localStorage.getItem("cd-lang") || "ENG"; } catch (e) { return "ENG"; } }
  function T(k, fb) {
    var t = window.CD_STRINGS, code = langCode();
    return (t && t[code] && t[code][k]) || (t && t.ENG && t.ENG[k]) || fb;
  }
  function player() {
    try { var v = localStorage.getItem("cd-hunt-player"); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function init() {
    var form = document.getElementById("cd-form");
    if (!form || form.dataset.cdFlow === "1") return;
    /* replace the form node to drop the old mailto submit handler */
    var clone = form.cloneNode(true);
    form.parentNode.replaceChild(clone, form);
    form = clone;
    form.dataset.cdFlow = "1";
    var nameInput = form.querySelector("#cd-name");
    var commentInput = form.querySelector("#cd-comment");
    var nameRow = nameInput ? nameInput.closest("label") : null;
    /* guest email field — inserted by the build where missing */
    var emailRow = form.querySelector("[data-cd-email-row]");
    if (!emailRow && nameRow) {
      emailRow = document.createElement("label");
      emailRow.setAttribute("data-cd-email-row", "");
      emailRow.innerHTML = "<span></span><input type=\"email\" id=\"cd-email\" autocomplete=\"email\">";
      nameRow.insertAdjacentElement("afterend", emailRow);
    }
    var emailInput = form.querySelector("#cd-email");
    if (emailRow) {
      var lbl = emailRow.querySelector("span");
      if (lbl) { lbl.setAttribute("data-cd-i18n", "cmt.emailLabel"); lbl.textContent = T("cmt.emailLabel", "Your email address"); }
      if (emailInput) { emailInput.setAttribute("data-cd-i18n-ph", "cmt.emailLabel"); emailInput.placeholder = T("cmt.emailLabel", "Your email address"); }
    }
    var note = document.createElement("p");
    note.className = "cd-note";
    note.setAttribute("data-cd-member-note", "");
    note.hidden = true;
    form.insertBefore(note, form.firstChild);
    function adapt() {
      var pl = player();
      if (pl) {
        if (nameRow) nameRow.hidden = true;
        if (emailRow) emailRow.hidden = true;
        note.hidden = false;
        note.textContent = T("cmt.memberNote", "You are signed in on this device, so your comment goes straight to the Founder — no name or email needed.");
      } else {
        if (nameRow) nameRow.hidden = false;
        if (emailRow) emailRow.hidden = false;
        note.hidden = true;
      }
    }
    adapt();
    /* follow sign-in changes while the popup is open */
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-cd-open]")) setTimeout(adapt, 30);
    });
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var pl = player();
      var comment = commentInput ? commentInput.value.trim() : "";
      if (!comment) { if (commentInput) commentInput.focus(); return; }
      if (!pl) {
        var name = nameInput ? nameInput.value.trim() : "";
        var email = emailInput ? emailInput.value.trim() : "";
        if (!name) { if (nameInput) nameInput.focus(); return; }
        if (!email || email.indexOf("@") < 0) { if (emailInput) emailInput.focus(); return; }
      }
      var sent = document.getElementById("cd-sent");
      if (sent) {
        sent.textContent = T("cmt.heldNote", "The CashDublo server is not live yet, so this comment cannot be sent today. When the server opens, comments go straight to the Founder. Nothing has been sent.");
        sent.hidden = false;
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
