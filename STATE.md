# STATE

Updated: 14 Dec 2026

## Session log

**14 Dec 2026 (3 jars first, new copy, lab panel)** — `shop/three-jars-first` squash-merged to main (`4323169`), tagged `live-2026-12-14`. Full Calm Stack page rewrite: 3-jar tier ($78) first and ticked by default, 1-jar ($39) second as "1 jar, to try it". Phone hero: three-jar image display, price row, subtle box, amber "Get 3 jars" CTA, "Or try one jar" link. Desktop: subtle box above "Choose your saffron". New lab results panel (identity, heavy metals, microbes, Ethos Analytics). "What people say" rewritten with Reddit dark band, 6 new Amazon/Reddit quotes. App section: new P1, "six suns", 2 new bullets, email form under phone mockup. "Is it worth the money?" removed. Updated: Who it's for cards, jar lines, Day 60 copy, Who it's not for (bipolar, named meds), 5 new FAQs + updated existing. Sun icons replace old weather outlines. Backup: `backup-live-2026-12-14` tag and Shopify theme. Rollback: publish backup theme, revert merge on main.

**9 Dec 2026 (home page: "You're part of an experiment")** — `shop/home-experiment` merged to main (`a168c4a`), tagged `live-2026-12-09`. Full home page rewrite around the experiment concept per HOME-HERO-EXPERIMENT-BRIEF-2026-12-09. New sections: top label, Fraunces italic amber headline, subline, six colour Sun icon vibe row (PNGs from app.anityalabs.com, tap changes description line), CTA to app signup, handwritten experiment card (Caveat font, four numbered steps, dashed signature), week-one tiles (seven days with sample levels), dark-band Calm Shelf (Usha/Sandhya tiles with sunrise/moon icons). Removed: old hero (set switcher, outline icons, chart card), #app, #free, old #shelf. Kept: BF bar, fund, about, closing (button updated), footer. Mobile first single column, centred ~600px on desktop with ~1/3 larger type/icons. All copy editable in theme settings. Rollback: reset main to `archive/pre-home-experiment` and push.

**5–8 Dec 2026 (phone hero live)** — `phone-hero-saffron` merged to main (`86ab60b`), tagged `live-2026-12-05`. Phone-only hero redesign on `/products/calm-stack`: headline moved above gallery, smaller gallery with side thumbnails (Supplement Facts first, "Read the label" caption), guarantee badge is now a link, dynamic price lines from Liquid variants, "Choose your saffron" scroll-to button, guarantee + FDA on first screen. Desktop unchanged. Follow-up commits (`fb776b7`–`b8f0020`) tightened the phone layout: offer box became a tappable button that selects buy-2-get-1 and scrolls to buy box, compact header/shipping bar at phone widths, desktop layout also compacted (smaller hero stage, tighter form spacing). Desktop thumbnail tap-to-swap added. Shopify sync commit `4b2a300`. Tagged `live-2026-12-07`, `live-2026-12-07b`.

**3 Dec 2026 (cleanup merged)** — `shop/cleanup-unused` merged to main (squash, `9778cdf`), branch deleted. Removed 12 unused files: 10 old product images, `snippets/anitya-signup.liquid`, `assets/component-progress-bar.css`. Dawn icon SVGs kept (loaded dynamically by `snippets/icon-accordion.liquid`). Pre-cleanup state: `archive/pre-cleanup-2026-12-03`.

**3 Dec 2026 (cart-step live)** — `shop/cart-step` merged to main (squash, `ef9a040`), tagged `live-2026-12-03`, branch deleted. Order summary sheet now live on the Morning Saffron page.

**3 Dec 2026** — Evening Magnesium standalone page built and deployed (hidden). Product created in Shopify admin, published to Online Store only, no collections, no menu, seo.hidden = 1. URL: anityalabs.com/products/evening-magnesium. Sister page to Morning Saffron, all copy editable in theme editor. Saffron page unchanged. ODF: new SKUs (57226-824, 57226-824-3) not yet mapped — send product ID and variant IDs to Michael before ads point here.

**27 Nov 2026** — Saffron-first offer live (1 jar $39, buy 2 get 1 free $78, magnesium add-on $25). Pre-order wording gone, "Add to cart" fixed, old v1/v3 sections deleted, old pre-order theme backup deleted.

## Current branch

`main` only. `shop/three-jars-first` squash-merged. Working tree clean.

## What is live

Home page: "You're part of an experiment" — six colour Sun vibe icons, experiment card, week tiles, Calm Shelf dark band, app signup CTA. Live since 9 Dec (`a168c4a`).

Calm Stack page on anityalabs.com/products/calm-stack (URL unchanged for Meta ads). 3-jar tier ($78) first and ticked by default, 1-jar ($39) as "1 jar, to try it". Phone hero: three-jar image, price row, subtle box, amber "Get 3 jars" CTA. Lab results panel (Ethos Analytics). New quotes section with Reddit dark band. "Is it worth the money?" removed. Order summary sheet between Add to cart and checkout. Live since 14 Dec (`4323169`).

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

- `4323169`: Calm Stack page: 3 jars first, new copy, lab panel (squash merge of shop/three-jars-first). Tagged `live-2026-12-14`.
- `a168c4a`: Merge shop/home-experiment ("You're part of an experiment" home page). Tagged `live-2026-12-09`.
- `4b2a300`: Shopify sync after phone hero go-live.
- `b8f0020`: Merge shop/offer-box-fix (offer box button, script guard, tighter phone hero).
- `86ab60b`: Merge phone-hero-saffron (headline, gallery, price, CTA on first phone screen). Tagged `live-2026-12-05`.
- `ef9a040`: Morning Saffron order summary sheet (squash merge of shop/cart-step). Tagged `live-2026-12-03`.
- `315ec70`: Evening Magnesium section, template, and renders.

### Tags

- `live-2026-12-14`: 3 jars first, new copy, lab panel go-live.
- `backup-live-2026-12-14`: main before the 14 Dec merge (rollback target).
- `archive/three-jars-first`: branch preserved before deletion.
- `live-2026-12-09`: home page experiment go-live.
- `archive/pre-home-experiment`: main before the home page merge (rollback target).
- `live-2026-12-07b`, `live-2026-12-07`: phone hero follow-up tightening.
- `live-2026-12-05`: phone hero go-live.
- `live-2026-12-03`: cart-step go-live.
- `live-2026-11-19`, `live-2026-11-13`: earlier releases.
- `backup-pre-evening-magnesium-2026-12-03`: state before evening magnesium was added.
- `archive/pre-cleanup-2026-12-03`: state before unused file cleanup (pending).
- `archive/light-uniform`, `archive/home-page-2026-11-13`, `archive/diksha-fixes`, `archive/ga4-tracking`, `archive/dependabot-stale`, `archive/dependabot-checkout`: old branches preserved as tags.

## How to deploy home page changes (from iPad or any browser)

The live theme is connected to `gswardman/anitya-theme` branch `main` via the Shopify GitHub integration.

1. **Make the code change** locally (or via Claude Code), commit to `main`, push to origin.
2. **Open Shopify admin** → Online Store → Themes.
3. On the live theme card, tap the **GitHub dropdown** (`anitya-theme/main ▾`).
4. Tap **"Reset to latest commit"**. This forces Shopify to pull the latest `main`.
5. Wait ~60s, then tap **"View logs"** to confirm **0 failed**.
6. If the log shows errors (like "Liquid syntax error"), fix the code, push again, and repeat from step 4.
7. Hard-refresh the storefront to see the change.

**Key gotcha (9 Dec 2026):** Shopify Liquid does not allow filters inside bracket notation (`section.settings['key_' | append: i]`). Use `assign` first: `{%- assign k = 'key_' | append: i -%}` then `section.settings[k]`.

**Key gotcha:** `templates/index.json` must match the section's schema. If you remove blocks from the section, remove them from `index.json` too, or Shopify silently keeps the old version.

**Key gotcha (10 Dec 2026):** Shopify `richtext` settings only accept `<p>`, `<br>`, `<strong>`, `<em>`, `<a>`, and list tags. No `<h2>`, no `target` attribute on links. Use `html` type instead if you need headings. Additionally, if a preview theme is first imported with an invalid schema (e.g. `<h2>` inside a `richtext` default), the theme can stay permanently 404 even after pushing a fix. The workaround is to delete the broken preview theme and reconnect under a new branch name.

## Still to do

1. **Shopify backup** — duplicate the current live theme as `backup-live-2026-12-05` in Shopify admin (Themes → ⋯ → Duplicate → rename). Geordie, manual step — Shopify CLI auth not working from CLI.
2. **Shopify theme cleanup** — delete any stray unpublished preview themes from 5–8 Dec (keep all backups).
3. **ODF SKU mapping (saffron)** — confirm saffron variant IDs and SKUs (57227-127, 57227-127-3, 57226-824) with Michael.
4. **ODF SKU mapping (magnesium)** — send Michael the new Evening Magnesium product ID (16756765557127), variant IDs (68392220524935, 68392220557703) and SKUs (57226-824, 57226-824-3) before any ads point to the page.
5. **Addon channel visibility** — hide the Evening Magnesium add-on variant from FB/IG and Shop before any of those channels go on.
6. **Uninstall PreProduct app** — Geordie, in Shopify admin. App embed is already disabled but the app is still installed.
7. **Clarity baseline** — after 3–4 days, check: share reaching headline (was ~75%), share reaching buy box (was ~50%), label thumbnail taps, badge taps, $78 option share. Log go-live time in Ad Log.
