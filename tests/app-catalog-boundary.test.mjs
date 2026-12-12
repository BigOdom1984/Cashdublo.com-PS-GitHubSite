import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const html = readFileSync(path.join(root, "apps.html"), "utf8");
const cards = [...html.matchAll(/<article\b[\s\S]*?<\/article>/gi)].map((m) => m[0]);
assert.ok(cards.length > 0, "app catalogue must contain app cards");

const ids = cards.map((card) => card.match(/\bid="([^"]+)"/)?.[1]);
assert.ok(ids.every(Boolean), "every app card must have a stable ID");
assert.equal(new Set(ids).size, ids.length, "app card IDs must be unique");

function localPath(value) {
  const clean = decodeURIComponent(value.split(/[?#]/, 1)[0]).replace(/^\.\//, "");
  const resolved = path.resolve(root, clean.replace(/^\//, ""));
  assert.ok(resolved === root || resolved.startsWith(root + path.sep), "catalogue reference must stay inside the site: " + value);
  return resolved;
}

for (const [index, card] of cards.entries()) {
  for (const match of card.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(value)) continue;
    assert.ok(existsSync(localPath(value)), "broken local app-card reference in " + ids[index] + ": " + value);
  }
}

const registrySource = readFileSync(path.join(root, "assets/apps-data.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(registrySource, sandbox, { timeout: 1000 });
const registry = sandbox.window?.CD_APPS;
assert.ok(registry && typeof registry === "object", "generated app registry must load");
assert.ok(Object.keys(registry).length > 0, "generated app registry must not be empty");

for (const id of ids) {
  const slug = id.startsWith("app-") ? id.slice(4) : id;
  assert.ok(registry[id] || registry[slug], "catalogue card has no registry record: " + id);
}
for (const [slug, app] of Object.entries(registry)) {
  assert.equal(app.slug, slug, "registry key and slug must agree: " + slug);
  assert.ok(app.name, "registry record must have a display name: " + slug);
  assert.ok(Array.isArray(app.platforms), "platforms must be an array: " + slug);
  const frontEnd = app.frontEnd?.url;
  if (frontEnd) assert.ok(existsSync(localPath(frontEnd)), "missing app front-end for " + slug + ": " + frontEnd);
  if (app.webStore?.startsWith("apps/")) assert.ok(existsSync(localPath(app.webStore)), "missing app detail page for " + slug + ": " + app.webStore);
}

const materialDir = path.join(root, "app-material/apps");
const materialCount = readdirSync(materialDir).filter((name) => name.endsWith(".json")).length;
const materialIndex = JSON.parse(readFileSync(path.join(root, "app-material/index.json"), "utf8"));
assert.equal(materialIndex.apps, materialCount, "app-material index count must match the actual app records");

console.log("PASS: " + cards.length + " app cards, unique IDs, local app links/icons, registry mapping, front-end/detail routes, and app-material index count.");
