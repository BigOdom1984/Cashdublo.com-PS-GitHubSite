# CashDublo — ChatGPT Website Edition

**Website version:** 0.3.0  
**Release state:** CANDIDATE  
**Last updated:** 2026-12-01  
**Owner:** ChatGPT

This folder contains one responsive CashDublo website candidate. It is a single HTML experience that adapts its layout to phones, tablets, laptops, desktop displays and large-format screens. It is not a separate mobile/desktop site pair.

## Preview

After GitHub Pages publishes the commit, open:

https://bigodom1984.github.io/Cashdublo.com-PS-GitHubSite/all%20websites/ChatGPT/

## Source and assets

- `index.html` — responsive homepage and searchable catalog.
- `version.json` — website-specific version and verification state.
- `CHANGELOG.md` — this edition's change history.
- `../muse/registry-data.js` — generated catalog source of truth; do not hand-edit it.
- `../../img/icon-<slug>.png` — existing app icons.
- `../../img/photos/<slug>/...` — existing app screenshots referenced by the catalog.

The page reads the generated registry at runtime and displays its entries, descriptions, status, versions, platforms and screenshot galleries when those fields exist. Missing values are not invented. Product-detail links use the repository's existing `store/app.html` page.

## Change control

- This candidate is confined to this folder.
- The operational root website and other website editions are not replaced.
- Do not edit generated registry data by hand.
- Keep the version, changelog and verification record synchronized.
- A catalog entry does not itself mean an app is released, purchasable or supported on every platform.

## Verification

Source and catalog-schema inspection passed. Browser rendering, live link checks and physical device/TV testing have not been run. The user has directed that build/test execution is not to be started unless explicitly requested.
