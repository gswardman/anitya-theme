# STATE

Updated: 3 Dec 2026 (cart-step live, cleanup branch open)

## Session log

**Cleanup correction (3 Dec):** the 43 Dawn icon SVGs are kept. Dawn loads them by name through snippets/icon-accordion.liquid (icon- + block setting + .svg), so a filename search misses them. Branch now removes 12 files: 10 old images, snippets/anitya-signup.liquid, assets/component-progress-bar.css.

**3 Dec 2026 (go-live + cleanup)** — `shop/cart-step` merged to main (squash, `ef9a040`), tagged `live-2026-12-03`, branch deleted. Order summary sheet now live on the Morning Saffron page. Cleanup branch `shop/cleanup-unused` open with unused file deletions, waiting on Geordie to preview before merge. Shopify: rename rollback theme to `backup-live-2026-12-03`, delete old "PREVIEW cart-step" draft.

**3 Dec 2026** — Evening Magnesium standalone page built and deployed (hidden). Product created in Shopify admin, published to Online Store only, no collections, no menu, seo.hidden = 1. URL: anityalabs.com/products/evening-magnesium. Sister page to Morning Saffron, all copy editable in theme editor. Saffron page unchanged. ODF: new SKUs (57226-824, 57226-824-3) not yet mapped — send product ID and variant IDs to Michael before ads point here.

**27 Nov 2026** — Saffron-first offer live (1 jar $39, buy 2 get 1 free $78, magnesium add-on $25). Pre-order wording gone, "Add to cart" fixed, old v1/v3 sections deleted, old pre-order theme backup deleted.

## Current branch

`shop/cleanup-unused` (commit `40c81c0`). Removes 55 unreferenced files (43 Dawn icon SVGs, 10 old product images, 1 snippet, 1 CSS). Pre-cleanup state tagged `archive/pre-cleanup-2026-12-03`. Waiting on: Geordie to connect a preview theme and check the site, then OK to merge to main.

## What is live

Saffron-first offer on anityalabs.com/products/calm-stack (URL unchanged for Meta ads). Now includes order summary sheet between Add to cart and checkout.

Evening Magnesium on anityalabs.com/products/evening-magnesium (hidden, unlisted).

### Product rename

Shopify product title changed from "The Calm Stack" to **"Morning Saffron"** (27 Nov). Handle stays `calm-stack`, URL stays `/products/calm-stack`.

### Variant IDs (for ODF mapping)

| Variant | ID | Price | SKU |
|---|---|---|---|
| Morning Saffron 1 jar | 68335831417223 | $39 | 57227-127 |
| Buy 2 get 1 free | 68335831449991 | $78 | 57227-127-3 |
| Evening Magnesium add-on | 68335831482759 | $25 | 57226-824 |

Old variants (First Light $69, The Practice $118, The Season $159) still exist in Shopify but are not shown on the page.

### Evening Magnesium (standalone product, 3 Dec 2026)

Product ID: 16756765557127. Handle: `evening-magnesium`. URL: `/products/evening-magnesium`.
Template: `product.evening-magnesium.json`. Section: `anitya-evening-magnesium.liquid`.
Status: unlisted, Online Store only, hidden from search/sitemap (seo.hidden = 1), no collections, no menu.

| Variant | ID | Price | SKU |
|---|---|---|---|
| 1 jar | 68392220524935 | $35 | 57226-824 |
| Buy 2, get 1 free | 68392220557703 | $70 | 57226-824-3 |
| Add-on: Morning Saffron 1 jar | 68335831417223 | +$39 | 57227-127 |

Renders in theme assets: `evening-magnesium-1.png` (front), `evening-magnesium-2.png` (supplement facts), `evening-magnesium-3.png` (suggested use).

### Commits (recent)

- `ef9a040`: Morning Saffron order summary sheet (squash merge of shop/cart-step). Tagged `live-2026-12-03`.
- `315ec70`: Evening Magnesium section, template, and renders.
- `c9c121d`: Wire Evening Magnesium variant IDs.
- `66e0a46`: deleted dead v1/v3 sections and templates.

### Tags

- `live-2026-12-03`: cart-step go-live.
- `live-2026-11-19`, `live-2026-11-13`: earlier releases.
- `backup-pre-evening-magnesium-2026-12-03`: state before evening magnesium was added.
- `archive/pre-cleanup-2026-12-03`: state before unused file cleanup (pending).
- `archive/light-uniform`, `archive/home-page-2026-11-13`, `archive/diksha-fixes`, `archive/ga4-tracking`, `archive/dependabot-stale`, `archive/dependabot-checkout`: old branches preserved as tags.

## Still to do

1. **ODF SKU mapping (saffron)** — confirm saffron variant IDs and SKUs (57227-127, 57227-127-3, 57226-824) with Michael.
2. **ODF SKU mapping (magnesium)** — send Michael the new Evening Magnesium product ID (16756765557127), variant IDs (68392220524935, 68392220557703) and SKUs (57226-824, 57226-824-3) before any ads point to the page.
3. **Addon channel visibility** — hide the Evening Magnesium add-on variant from FB/IG and Shop before any of those channels go on.
4. **Uninstall PreProduct app** — Geordie, in Shopify admin. App embed is already disabled but the app is still installed.
5. **Shopify themes** — rename rollback to `backup-live-2026-12-03`, delete old "PREVIEW cart-step" draft.
6. **Cleanup merge** — preview `shop/cleanup-unused`, then merge to main.
