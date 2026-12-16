import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("login.html", "utf8");
const providersStart = html.indexOf('<div class="providers">');
const providersEnd = html.indexOf("</div>", providersStart);
assert.ok(providersStart >= 0 && providersEnd > providersStart, "customer sign-in provider section must exist");
const providers = html.slice(providersStart, providersEnd);
const buttons = providers.match(/<button\b/g) || [];
const disabledButtons = providers.match(/<button\b[^>]*\bdisabled/g) || [];
assert.equal(buttons.length, 4, "all four advertised providers must remain present");
assert.equal(disabledButtons.length, 4, "providers must remain disabled until public auth configuration is loaded");

assert.ok(html.includes("https://cashdublo.vercel.app/api/auth-config"), "customer login must use the public auth configuration endpoint");
const authListenerStart = html.indexOf("client.auth.onAuthStateChange");
assert.ok(authListenerStart >= 0, "the customer page must subscribe to auth-state changes");
const authListenerEnd = html.indexOf("});", authListenerStart);
const authListener = html.slice(authListenerStart, authListenerEnd >= 0 ? authListenerEnd : undefined);
assert.ok(authListener.includes("else showSignedOut()"), "signed-out auth events must clear the customer session display");
const signedOutStart = html.indexOf("function showSignedOut");
const signedOutEnd = html.indexOf("providerButtons.forEach", signedOutStart);
const signedOut = html.slice(signedOutStart, signedOutEnd >= 0 ? signedOutEnd : undefined);
assert.ok(signedOut.includes('getElementById("signed-in").hidden=true'), "signed-out UI must hide the active-session panel");
const signOut = html.slice(html.indexOf('getElementById("sign-out")'));
assert.ok(signOut.includes("if(error)") && signOut.includes("showSignedOut()"), "failed sign-out must not falsely clear the session UI");

assert.ok(html.includes("does not grant access to the private owner dashboard or administrator controls"), "customer account must be explicitly separated from owner privileges");
for (const forbidden of ["OWNER_SESSION_SECRET", "LICENSE_OWNER_KEY", "checkSiteGate", "/api/dashboard"]) {
  assert.ok(!html.includes(forbidden), "customer login page must not contain owner-only credential or route material: " + forbidden);
}

function svgFor(className) {
  const start = html.indexOf('class="' + className + '"');
  const svgStart = html.indexOf("<svg", start);
  const svgEnd = html.indexOf("</svg>", svgStart);
  assert.ok(start >= 0 && svgStart > start && svgEnd > svgStart, className + " logo must exist");
  return html.slice(svgStart, svgEnd);
}
for (const [name, svg] of [["Google", svgFor("brand brand-google")], ["Apple", svgFor("brand brand-apple")]]) {
  const paths = svg.match(/<path\b[^>]*>/g) || [];
  assert.ok(paths.length > 0, name + " logo must contain a path");
  assert.ok(paths.every(path => path.endsWith("/>")), name + " logo must use closed SVG path elements");
}

console.log("PASS: customer authentication boundary, signed-out UI state, owner-privilege separation, and provider SVG markup.");
