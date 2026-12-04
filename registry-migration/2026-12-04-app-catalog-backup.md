# Central app-catalog backup

- Migration ID: CD-APP-CATALOG-2026-12-04-cashdublo-com-ps-githubsite
- Source repository: BigOdom1984/ai2ai_sync
- Source file: `catalog/apps.sql`
- Source commit: 39754156d2a2803fca93c01ed28c27ac99a70f0c
- Source blob SHA: 58456701002efe09878c83084c7b5640b6a4efc0
- Source table: `apps`
- Destination repository: BigOdom1984/Cashdublo.com-PS-GitHubSite
- Copy status: VERIFIED — all 26 catalog fields independently read back and matched on 2026-12-04

This file preserves the exact structured app-catalog values formerly held centrally. It is a migration backup, not a claim that the repository's complete requirements, feature history, manuals, or changelog have been migrated. The central SQL record must remain until the destination copy is read back and reconciled.

```json
{
  "source": {
    "repository": "BigOdom1984/ai2ai_sync",
    "file": "catalog/apps.sql",
    "commit": "39754156d2a2803fca93c01ed28c27ac99a70f0c",
    "blob_sha": "58456701002efe09878c83084c7b5640b6a4efc0",
    "table": "apps"
  },
  "records": [
    {
      "slug": "cashdublo-com-ps-githubsite",
      "display_name": "CashDublo app showcase",
      "repo": "Cashdublo.com-PS-GitHubSite",
      "version": "0.0.0",
      "build_number": null,
      "status": "Live",
      "description": "Every CashDublo app in one place — that is the whole idea. The showcase site presents each app with its icon and a short line about what it does, and its buttons find published demo releases on their own, so a new demo appears without anyone editing the page. The page uses no trackers and no outside fonts or code, keeping the visit clean and fast.",
      "platforms": "web",
      "category": "website",
      "price_model": null,
      "price": null,
      "trial_length": null,
      "updates_feed_slug": null,
      "notes": null,
      "modules": null,
      "creation_date": "2026-11-08",
      "first_code_at": "2026-11-08T14:12:12Z",
      "last_code_at": "2026-11-29T22:33:02Z",
      "icon": null,
      "tagline": "every CashDublo app in one place.",
      "get_links": "{\"web_store\": \"https://bigodom1984-github-io.pages.dev/store/app.html?app=cashdublo-com-ps-githubsite\"}",
      "whats_new": "The app detail screen, everything at once",
      "form_factors": null,
      "subcategories": null,
      "families": null,
      "input_methods": null
    }
  ]
}
```
