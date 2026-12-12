import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("login.html", "utf8");
const providerSection = html.match(/<div class="providers">([\\s\\S]*?)<\\/div>/)?.[1] ?? "";
assert.ok(providerSection, "customer sign-in provider section must exist");
assert.equal((providerSection.match(/<button\\b/g) || []).length, 4, "all four advertised providers must remain present");
assert.equal((providerSection.match(/<button\\b[^>]*\\bdisabled(?:[\\s>])/g) || []).length, 4, "providers must remain disabled until public auth configuration is loaded");
assert.match(html, /https:\\/\\/cashdublo\\.vercel\\.app\\/api\\/auth-config/, "customer login must use the public auth configuration endpoint");
assert.match(html, /onAuthStateChange\\([\\s\\S]*?else showSignedOut\\(\\)/, "signed-out auth events must clear the customer session display");
assert.match(html, /function showSignedOut\\(\\)[\\s\\S]*?signed-in[\\s\\S]*?hidden=true/, "signed-out UI must hide the active-session panel");
assert.match(html, /signOut\\(\\)[\\s\\S]*?if\\(error\\)[\\s\\S]*?showSignedOut\\(\\)/, "failed sign-out must not falsely clear the session UI");
assert.match(html, /does not grant access to the private owner dashboard or administrator controls/i, "customer account must be explicitly separated from owner privileges");
for (const forbidden of ["OWNER_SESSION_SECRET", "LICENSE_OWNER_KEY", "checkSiteGate", "/api/dashboard"]) {
  assert.ok(!html.includes(forbidden), "customer login page must not contain owner-only credential or route material: " + forbidden);
}
const google = html.match(/class="brand brand-google"[\\s\\S]*?<svg[\\s\\S]*?<\\/svg>/)?.[0] ?? "";
const apple = html.match(/class="brand brand-apple"[\\s\\S]*?<svg[\\s\\S]*?<\\/svg>/)?.[0] ?? "";
assert.ok(google && apple, "Google and Apple provider logos must exist");
for (const [name, svg] of [["Google", google], ["Apple", apple]]) {
  assert.ok(!/<path\\b(?![^>]*\\/>)[^>]*>/.test(svg), name + " logo must not contain unclosed SVG path elements");
}
console.log("PASS: customer authentication boundary, signed-out UI state, owner-privilege separation, and provider SVG markup.");
