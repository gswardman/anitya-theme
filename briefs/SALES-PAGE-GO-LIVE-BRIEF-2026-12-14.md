# Calm Stack sales page: copy changes, then go live (14 Dec 2026)

Read first: ../GIT-RULES.md, then SALES-PAGE-COPY-REVIEW-2026-12-14.md (this folder). That file is the approved copy, word for word. Do not reword anything in it.

Branch: shop/three-jars-first (already has the 3-jars-first hero and the sun icons).
Preview theme: 216201003399
Preview link: https://anityalabs.com/products/calm-stack?preview_theme_id=216201003399
Files: templates/product.calm-stack-v2.json, sections/anitya-calm-stack-v2.liquid

## 1. Back up the live page first
- Pull main. Tag the current main `backup-live-2026-12-14` and push the tag.
- In Shopify, duplicate the current live theme and name it `backup-live-2026-12-14` (shopify theme duplicate, or ask Geordie to click Duplicate if the CLI can't). Delete the previous backup-live theme only after this one exists.
- Rebase or merge main into shop/three-jars-first so nothing edited in the live theme editor is lost.

## 2. Copy changes, section by section (all in the copy file)
- 2 Who it's for: the eight new cards.
- 3 What each jar does: new saffron and magnesium lines.
- 3b NEW lab results panel, under section 3: kicker, headline, three cards (Identity, Heavy metals, Microbes), one footer line. No test codes, ppm figures, lot numbers or certificate links.
- 4 What people say: new headline, the dark Reddit band, the six quotes exactly as written with their sources, the bottom box. Remove the old six quotes.
- 5 App section: new first paragraph, "six suns", the two new bullets.
- 6 "Is it worth the money?": REMOVE the whole section.
- 7 Hi, I'm Geordie: no change.
- 8 Day 60: the two new lines.
- 9 Guarantee: no change.
- 10 Who it's not for: the new safety lines.
- 11 Questions: add the five new FAQs in the order given.
- 12 Closing: no change.
- Keep every existing image and render as it is. This is a copy change, plus the two layout fixes below.

## 3. Layout
- Desktop hero: under the gallery thumbnails in the left column, show the vibe card (sun icons), guarantee line, free-with-every-order line and trust line, as on the live page, so there is no blank space beside the buy column.
- Desktop app section: move the email sign-up under the phone mock-up in the right column; centre the two columns.
- Phone: one column in the order of the phone mockup. App section: phone mock-up between the two paragraphs and the bullets; full-width email button.

## 4. Check, then stop
- No Liquid comment tags inside `{% liquid %}` blocks (use `#`).
- Theme check passes. Push the branch. Confirm the preview syncs with 0 errors; if the template didn't re-sync, say so (Geordie resets the draft theme to the latest commit).
- Grep the page copy for: cortisol, anxiety, depression, sleep, energy, focus, "no heavy metals", "pure", "best value", "most chosen". None may appear outside the "Who it's not for" safety lines.
- Check on the preview, phone and desktop: prices $78 / $39 / magnesium add-on totals $103 and $64, "Get 3 jars · $78" opens the cart at $78.
- Report back with the commit hash and what you changed. STOP. Do not merge.

## 5. Go live (only after Geordie says OK in chat)
- Squash-merge shop/three-jars-first into main, one commit: "Calm Stack page: 3 jars first, new copy, lab panel".
- Tag `live-2026-12-14`. Delete the branch (tag `archive/three-jars-first` first) and delete preview theme 216201003399.
- Check the live page loads on phone and desktop, then update STATE.md and add one line to today's daily log.
- Rollback if needed: publish theme backup-live-2026-12-14, then git revert the merge on main.
