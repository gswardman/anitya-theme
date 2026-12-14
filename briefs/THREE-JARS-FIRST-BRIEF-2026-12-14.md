# Calm Stack v2: lead with 3 jars ($78), preview only

Read GIT-RULES.md and STATE.md first. Do not touch the open branch `ga4-source-carry`. Pull main, then branch `shop/three-jars-first` from main.

Approved mockup (phone and desktop, now vs proposed): https://claude.ai/artifact/XGWA4m6s7bANFfPjvL8z9i
Decision note: ~/Anitya/02-Research/2026-12-14-Market-Sweep-Result.md (update at the end).

## Files
- `sections/anitya-calm-stack-v2.liquid`
- `templates/product.calm-stack-v2.json`

## Changes (hero and buy column only; nothing else on the page moves)

1. **Tier order and default.** In the template, `block_order` becomes `tier_2`, `tier_1`, so the 3-jar tier (variant 68335831449991) is first and ticked by default, and the button reads "Add to cart · $78". The liquid takes `tiers[0]` as the default and `tiers[1]` as "tier2". Rewrite those assigns so the 3-jar and 1-jar variables are picked by variant ID, not by position. Otherwise `t1_cpm`, `saving_cents` and the phone price line break. Check the sticky add-to-cart bar on phones still shows the ticked tier.
2. **Tier text.** 3-jar tile title "3 jars · Buy 2, get 1 free", tag "ONE JAR FREE", detail "180 mornings, 43¢ a morning", and $117 struck through under the $78. 1-jar tile title "1 jar, to try it", detail "60 mornings, 65¢ a morning". Use the existing block settings where possible; the title comes from the variant title, so add a block setting for a display title rather than renaming the Shopify variant (ODF mapping uses it).
3. **Phone hero** (`.cs2-phone-hero`), top to bottom:
   - Kicker, headline, "88.5 mg ... Supports mood.*": unchanged.
   - Gallery: main image shows three of `calm-stack-saffron-1.png` side by side (centre one larger and in front, side ones about 140px tall, overlapping about 26px). Thumbs unchanged; the active thumb shows the jar. Keep the 60 MORNING GUARANTEE badge.
   - Replace the "$39 a jar" line and the buy-2-get-1 button with a price row: left "3 jars · 180 mornings" (16px, 600) and under it "Buy 2, get 1 free · 43¢ a morning" (13px); right "$78" (Fraunces 30px) and "$117" struck through (12px).
   - New box (#f6f1e8, radius 10px, 14px text): "Saffron is subtle and usually takes a few weeks to notice. Three jars give it time. Tap how each morning feels in the free Anitya app, and see your own pattern instead of guessing."
   - Amber CTA "Get 3 jars · $78": adds the 3-jar variant to cart and goes to checkout, the same way the main form does. Not an anchor.
   - Text link under it: "Or try one jar: $39 for 60 mornings". Ticks the 1-jar tile and scrolls to `#cs2-choose`.
   - Guarantee line and FDA line: unchanged.
4. **Desktop buy column.** Add the same "Saffron is subtle..." box between the subline and "Choose your saffron". Remove the old line under the button: "Saffron is subtle and usually takes a few weeks to notice. Three jars give you six months to know if it's for you."
5. **Unchanged:** the magnesium add-on, "You pay $X today, and that's the whole price" (must follow the ticked tier and add-on), the gift line, the vibe card, guarantee, free app, trust line, and everything below the hero.

## Copy rules
- Copy exactly as written above. No "most chosen", no "best value", no claims beyond "Supports mood.*".
- No new words that aren't in this brief. If something needs new copy, stop and ask Geordie.

## Preview, not live
- Push the branch, connect a new unpublished theme to `shop/three-jars-first` (Shopify GitHub integration), and send Geordie the preview link for the Calm Stack product page.
- Check it yourself first at 390px (phone) and 1280px (desktop). Send screenshots of both, the default state, and a test add to cart for each tier, with and without magnesium, confirming the cart total. Stop at checkout.
- Do NOT merge to main. Geordie says OK, then follow GIT-RULES rule 5.

## Close
STATE.md line with the branch and preview link; one line in ~/Anitya/08-Daily-Logs/DailyLog_YYYY-MM-DD.md.
