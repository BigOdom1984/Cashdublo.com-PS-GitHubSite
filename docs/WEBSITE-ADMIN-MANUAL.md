# CashDublo website and catalog administration manual

**Repository:** `BigOdom1984/Cashdublo.com-PS-GitHubSite`  
**Status:** Maintainer reference based on the repository's catalog standards.  
**Last reviewed:** 2026-12-02

## 1. Purpose

This repository publishes the CashDublo public showcase and catalog. The repository's `apps.html` is documented as the canonical public app catalogue. Platform pages derive their listings from the platform tags in that catalogue; do not maintain duplicate platform lists by hand.

## 2. Catalog record rules

Each app card must have:
- one stable app ID;
- one current version and status label;
- one primary category (and a secondary descriptor only when useful);
- a platform field containing only verified platform tokens;
- a repository or project-page link;
- accurate pricing/trial information where published.

Allowed platform tokens documented by the catalog standard are `ANDROID`, `IOS`, `MAC`, `WIN`, `LIN`, and `WEB`. Add a platform only after its compatibility has been verified. Shared source code or framework support is not proof of a working target.

Use the separate game-card standard for games. Do not classify a normal graphical application as a command-line tool.

## 3. Publishing workflow

1. Confirm the canonical app identity and source repository.
2. Verify current version and development/release status from source evidence.
3. Confirm category and platform claims.
4. Verify the destination URL and pricing/trial source.
5. Update the canonical catalog record.
6. Review generated navigation/filter behavior and responsive presentation.
7. Check links and accessibility text.
8. Record the source commit and publication change.

Do not describe an app as live, production, buildable, or available for download unless the relevant release evidence exists.

## 4. Pricing and entitlements

Follow the commercial architecture document. Attach each charge to the product or entitlement the customer receives. A catalog listing is not proof of a successful purchase, and the storefront is not itself an entitlement authority. Do not invent prices or imply a compulsory membership where the source rules say otherwise.

## 5. Troubleshooting

- **App missing from a platform page:** check the canonical platform tags and whether the target is verified.
- **Duplicate card:** check stable IDs and duplicate catalog records.
- **Wrong category:** compare the record with the category standard; do not create ad hoc labels.
- **Broken link:** verify the destination in the source repository before publishing.
- **Stale version/status:** reconcile against the app's current README/release record; do not assume a version string proves a release exists.
- **Pricing mismatch:** stop publication of the incorrect price and reconcile against the authoritative pricing record.

## 6. Accessibility and quality

Use descriptive link text, meaningful image alternatives, readable contrast, keyboard-operable navigation, semantic headings, and responsive layouts. Keep labels consistent and avoid relying on color alone to communicate status.

## 7. Related standards

- [App catalog standard](APP-CATALOG-STANDARD.md)
- [Game card standard](GAME-CARD-STANDARD.md)
- [Commercial architecture](COMMERCIAL-ARCHITECTURE.md)
- [Platform matrix](PLATFORM-MATRIX.md)

## 8. Change control

Update the relevant standard and this manual in the same change when catalog rules or publishing behavior change.