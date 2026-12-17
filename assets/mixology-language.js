/* Current Mixology listing text. Load after languages.js so other
 * language packs can fall back to these reviewed English strings. */
(function () {
  var packs = window.CD_STRING_PACKS || window.CD_STRINGS;
  if (!packs) return;
  packs.ENG = packs.ENG || {};
  Object.assign(packs.ENG, {
    "app.mixology.currentVersionCard": "0.4.1 · IN BUILD",
    "app.mixology.currentVersionDetail": "Version 0.4.1",
    "app.mixology.currentVersionLabel": "Version: 0.4.1 · IN BUILD",
    "app.mixology.currentDesc": "1,209 active drink cards: 1,165 World Drinks across 78 recorded origins plus 44 classics. Save your mixes, search ingredients, filter by era and base spirit, and build party shopping lists. The local catalog and core Finder work offline.",
    "app.mixology.currentLongDesc": "Explore 1,165 active World Drinks across 78 recorded origins plus 44 classic recipes. Save your own mixes, search by ingredient, filter by era and base spirit, and build party shopping lists. The local catalog and core Finder work offline. Of 865 active alcoholic World Drinks, 148 stored adaptations are withheld because they still contain known alcohol ingredients or instructions; 717 pass an automated screen but are not certified zero-proof. Bitters and falernum may contain alcohol, so check labels."
  });
})();
