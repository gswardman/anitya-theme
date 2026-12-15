# Brief: finish GA4 so it can become the master source of truth (15 Dec 2026)

For the site agent (Claude Code in the terminal, repo `~/Anitya/anitya-theme`). Read the whole brief before changing anything. Nothing goes live without Geordie's "ready for production". Tracking only: no change to prices, page copy, Meta pixel or Conversions API, Klaviyo or Clarity.

## Goal
GA4 (property "Anitya Labs (www + app)", 562148692, stream G-0V3B5DP7PT) agrees with Shopify on orders and revenue, and shows the **source of every order** (Meta ad by name, journal, Google, AI assistants, email, direct). Then GA4 can be the one place we read sales by source, as traffic from outside Meta grows.

## Where things stand (checked 15 Dec, read only)

| | Mon 14 Dec | 8 to 14 Dec |
|---|---|---|
| Shopify orders | 5, $273 | 11, $585 |
| Meta purchases | 5, $273 | 11 |
| GA4 purchases | 4, $234 | 10, $546 |

1. **GA4 is one order short.** One $39 order on 14 Dec has no GA4 purchase. Cause unknown. Hypothesis: the buyer did not grant analytics consent, which the custom pixel "GA4 checkout" requires (Shopify > Settings > Customer events, ID 392626567, permission "Analytics required").
2. **GA4 loses the source at checkout.** 7 of 10 purchases in the week are "Unassigned". On 14 Dec: 2 Unassigned, 1 Paid Social, 1 Direct. Store pages are tagged right; the checkout session starts without a source.
3. **The fix is half built.** Branch `ga4-source-carry` (also on origin), one commit `e1eaf4d` "WIP: carry landing source to checkout in anitya_src cookie", changes only `snippets/ga4.liquid` (+66 lines). It writes the `anitya_src` cookie on landing (UTMs or click IDs first, then a mapped external referrer; app.anityalabs.com = journal / blog; last non-direct touch wins; 30 days; `.anityalabs.com`). **Nothing reads the cookie yet**: the pixel side was never done. The branch sits 4 commits behind main (main is at `8dd1640`, the 14 Dec page). Not live.
4. **The pixel is not in git.** It lives in Shopify admin (Customer events > "GA4 checkout"). What it does today, from the 11 Dec brief: reads `_ga` and `_ga_0V3B5DP7PT` with `browser.cookie.get`, sets `client_id`, `session_id`, `session_number` in `gtag("config")` with `send_page_view: false, client_storage: "none"`, and sends checkout events with the checkout URL as `page_location`.
5. **Internal traffic is not filtered.** 24 Swiss users in the week (Geordie and tests) sit in the GA4 numbers.
6. **Store and app share one property.** /journal, /publish/home and the app pages are in the same reports as the store.
7. **Time zones differ.** GA4 reports in New York time, Meta in Eastern (same), Shopify in Mountain. Leave all three as they are; note it in every comparison.
8. **What GA4 shows already (keep working):** 8 to 14 Dec, paid visitors viewed 1.2 pages each, 96% of paid views were the product page, average engagement 6 s. Do not break page_view, view_item or add_to_cart from the theme.

## The work

### Step 0: save the pixel first
Copy the current "GA4 checkout" custom pixel code from Shopify admin into the repo as `pixels/ga4-checkout.js` (new file, commit on the branch) so it is versioned and the change can be rolled back. From now on, every pixel change is committed there first, then pasted into Shopify.

### Step 1: bring the branch up to date
Rebase `ga4-source-carry` on main (`8dd1640`). Resolve nothing by hand in the 14 Dec page files; the branch only touches `snippets/ga4.liquid`. Review the cookie code:
- Facebook and Instagram in-app visits arrive with `utm_*` from the ads (`utm_content` = ad name). Confirm they win over the referrer.
- `fbclid` without UTMs: medium "paid" is a guess; use "social" unless UTMs say paid.
- Keep the cookie small (it is sent with every request). Truncate each field to 100 characters.
- Do not write the cookie when consent is denied, if Shopify's consent API says so; check `window.Shopify.customerPrivacy` before writing.

### Step 2: the pixel reads the cookie
In `pixels/ga4-checkout.js`:
- Read `anitya_src` with `browser.cookie.get("anitya_src")`, parse the JSON safely.
- When present, pass `campaign_source`, `campaign_medium`, `campaign_name`, `campaign_content`, `campaign_term` in the `gtag("config")` call, **and** append the same values as `utm_*` to the `page_location` the pixel sends (GA4 reads UTMs from page_location even if the config fields are ignored).
- Keep `client_id`. Test whether `session_id` / `session_number` in config do anything; if not, remove them (they are not documented gtag fields).
- Keep `transaction_id` on purchase. It must be the Shopify order name or ID, the same value every time, so GA4 de-duplicates.
- Do not add or remove events.

### Step 3: find the missing order
- In GA4 Explore (free form, dimension Transaction ID, metrics Purchases and Purchase revenue, 14 Dec), list the 4 transaction IDs and match them to Shopify orders #1018 to #1022. Name the one that is missing.
- Check Shopify > Settings > Customer privacy: for US visitors, is the banner on, and is consent granted by default? If US visitors default to granted and the order is still missing, the cause is something else (page closed before the thank-you page loaded, ad blocker, the Shop app checkout). Write down what you find; do not change the consent setting without Geordie.
- Shop Pay and the Shop app: check whether purchases through shop.app fire the pixel's checkout_completed.

### Step 4: GA4 admin (Geordie's Google login, gswardman@gmail.com; Chrome uses authuser=1)
- Internal traffic: Admin > Data streams > the web stream > Configure tag settings > Define internal traffic (Geordie's Verbier IPs; ask him for them). Then Admin > Data filters > "Internal traffic" in **Testing** for 3 days, then **Active**.
- Unwanted referrals: add `checkout.shopify.com`, `shop.app`, `pay.shopify.com`, `paypal.com` so payment pages do not start new sessions.
- Key events: `purchase` is a key event (it is). Add `begin_checkout` as a key event so GA4 shows the checkout step by source.
- Custom dimension (event scope) for `campaign_content` is not needed: use the built-in "Session manual ad content". Check it fills on purchases after the fix.
- Hostname: create a saved comparison "Store only" (Hostname exactly matches anityalabs.com) so store reports exclude the app.

### Step 5: test, with no purchase on the live store
Rule: no test orders and no add-to-cart tests on the live store while ads are running (test carts teach Meta the wrong buyer). Use the theme preview and GA4 DebugView (`?ga_debug=1`).
1. Preview theme, land with `?utm_source=test&utm_medium=paid&utm_campaign=ga4-check-15dec&utm_content=B99-test`. In DevTools, confirm the `anitya_src` cookie.
2. Land again with no UTMs: the cookie must not change (direct does not overwrite).
3. Land from `app.anityalabs.com/journal` (click a store link): cookie becomes journal / blog.
4. Checkout step: use Shopify's pixel test mode (Customer events > the pixel > Test) if available, or a 100% discount draft order only with Geordie's OK. In DebugView, `begin_checkout` must show source test / paid and ad content B99-test.
5. Consent denied (Swiss visitor without consent): nothing is written and nothing is sent.

### Step 6: go live (after Geordie says "ready for production")
- Merge the branch to main (theme deploys from main), paste the pixel into Shopify, tag `live-ga4-source-YYYY-MM-DD`, keep a backup tag before.
- Rollback: revert the merge, paste the previous pixel from git history.
- Log it in `~/Anitya/08-Daily-Logs/` and in the project Ad Log.

## How to judge it (first 7 days of real orders after go-live)
- GA4 purchases and revenue match Shopify within 1 order per week. Every missing order has a written reason.
- At least 80% of GA4 purchases have a source; "Unassigned" under 20% (was 70%).
- For orders from ads, GA4 "Session manual ad content" matches Shopify's `utm_content` order by order.
- Meta purchases still match Shopify (5 = 5 on 14 Dec). Nothing on the Meta side changes.
- Only then does GA4 become the master for sales by source. Until then Shopify stays the source of truth for orders by ad.

## Files and links
- Repo: `~/Anitya/anitya-theme`, branch `ga4-source-carry`, file `snippets/ga4.liquid`; new `pixels/ga4-checkout.js`.
- Earlier brief (background, test of 11 Dec): project doc "GA4 Checkout Attribution Fix Brief, 11 Dec".
- Today's comparison: project doc "GA4 vs Shopify vs Meta, 15 Dec".
- Shopify saved report "Real traffic by ad (no Verbier)" (Analytics > Reports) for the Shopify side.
