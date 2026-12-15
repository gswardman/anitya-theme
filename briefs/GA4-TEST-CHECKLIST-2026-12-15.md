# GA4 Source Attribution: Test Checklist (15 Dec 2026)

All tests use the **theme preview** (not the live published theme) and
**GA4 DebugView** (`?ga_debug=1` on the first page load to enable debug mode
for the session). No test orders, no add-to-cart on the live store while ads
are running.

## Setup

1. Open GA4 > Admin > DebugView (property "Anitya Labs (www + app)").
2. Open the theme preview in an incognito window (no existing cookies).
3. Clear cookies between each test case (or use a fresh incognito window).

---

## Test 1: UTM landing (Meta ad simulation)

**URL:**
```
[preview-url]?utm_source=test&utm_medium=paid&utm_campaign=ga4-check-15dec&utm_content=B99-test&ga_debug=1
```

**Check:**
- [ ] DevTools > Application > Cookies > `.anityalabs.com`: `anitya_src` exists.
- [ ] Decode the cookie value (URL-decode, then JSON.parse). Confirm:
  - `source` = `test`
  - `medium` = `paid`
  - `campaign` = `ga4-check-15dec`
  - `content` = `B99-test`
  - `term` = `` (empty)
  - `ts` = recent timestamp
- [ ] Cookie size < 500 bytes.
- [ ] GA4 DebugView shows `page_view` event from this session.

---

## Test 2: Direct visit does not overwrite

**Steps (same incognito window, do NOT clear cookies):**
1. Navigate to the preview URL with no UTMs: `[preview-url]`

**Check:**
- [ ] `anitya_src` cookie is unchanged (same values as Test 1).
- [ ] `ts` has NOT updated (direct visit skips the write).

---

## Test 3: Journal / blog referral

**Steps (fresh incognito window):**
1. Open `app.anityalabs.com/journal` (or any app page).
2. Click a link to the store (e.g. a product link in a journal entry).
3. Add `?ga_debug=1` to the store URL if not already present.

**Check:**
- [ ] `anitya_src` cookie: `source` = `journal`, `medium` = `blog`.
- [ ] GA4 DebugView shows the page_view.

---

## Test 4: fbclid without UTMs

**URL (fresh incognito):**
```
[preview-url]?fbclid=test123abc&ga_debug=1
```

**Check:**
- [ ] `anitya_src` cookie: `source` = `facebook`, `medium` = `social`.
- [ ] No `utm_medium=paid` (this was the bug we fixed).

---

## Test 5: Checkout attribution (DebugView only)

This test requires either:
- Shopify's pixel test mode (Customer events > "GA4 checkout" > Test), OR
- A 100%-discount draft order (only with Geordie's OK).

**Steps:**
1. Land with Test 1 UTMs. Confirm cookie.
2. Proceed to checkout (via test mode or draft order).
3. Watch GA4 DebugView for `begin_checkout` and `purchase` events.

**Check (Version A — UTMs in page_location + campaign event params):**
The current pixel sends both UTMs appended to `page_location` AND
`campaign_source`, `campaign_medium`, `campaign_name`, `campaign_content`,
`campaign_term` as event parameters on checkout events.

- [ ] `begin_checkout` event shows in DebugView.
- [ ] Event parameters include `campaign_source` = `test`, `campaign_medium` = `paid`, `campaign_content` = `B99-test`.
- [ ] `page_location` on the event contains `utm_source=test&utm_medium=paid&utm_campaign=ga4-check-15dec&utm_content=B99-test`.
- [ ] `purchase` event (if completed) shows `transaction_id` matching the Shopify order name/ID.
- [ ] DebugView session source / medium = `test / paid`.
- [ ] "Session manual ad content" dimension in GA4 Explore (after 24-48h processing) = `B99-test`.

**Pass condition:** session source/medium and ad content are set correctly
in DebugView. Note which mechanism set them (UTMs in page_location, campaign
event params, or both).

**If UTMs in page_location alone do not set the session source:** The
campaign event params (`campaign_source`, etc.) are already included as a
fallback on all checkout events. If neither works in isolation, escalate —
the issue may require `gtag('set', 'campaign', {...})` before the config
call, which would need a pixel change.

Store-page events (`view_item`, `add_to_cart`, etc.) must NOT carry campaign
params or modified page_location — verify by clicking a product in
DebugView and confirming no `campaign_source` on the `view_item` event.

---

## Test 6: Consent denied (Swiss/EEA visitor)

**Steps (fresh incognito, with VPN set to Switzerland or manually trigger the banner):**
1. Navigate to `[preview-url]?utm_source=consent-test&ga_debug=1`.
2. When the privacy banner appears, **deny** analytics.

**Check:**
- [ ] `anitya_src` cookie does **NOT** exist.
- [ ] No GA4 events in DebugView for this session (analytics_storage denied).
- [ ] `_ga` cookie not written (consent mode denied).

---

## Test 7: Consent granted (EEA visitor who accepts)

**Steps (fresh incognito, same EEA setup):**
1. Navigate to `[preview-url]?utm_source=consent-accept-test&ga_debug=1`.
2. When the privacy banner appears, **accept** analytics.

**Check:**
- [ ] `anitya_src` cookie appears after accepting.
- [ ] `source` = `consent-accept-test`.
- [ ] GA4 DebugView shows events after consent grant.

---

## Post-test

- [ ] Confirm existing events still fire: `page_view`, `view_item`, `add_to_cart` from the theme (not broken by the cookie code).
- [ ] No JS errors in the console related to `anitya_src`, `customerPrivacy`, or `loadFeatures`.

## Notes

- GA4 DebugView shows events in near real-time but campaign dimensions only
  appear in Explore reports after 24-48h of processing.
- Time zone: GA4 reports in New York (ET), Shopify in Mountain. All test
  timestamps in this checklist are local device time.
- The pixel is NOT pasted into Shopify yet. Checkout attribution (Test 5) can
  only be fully verified after go-live.
