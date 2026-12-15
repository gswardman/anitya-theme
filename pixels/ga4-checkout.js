// Anitya Labs: GA4 checkout pixel (Shopify > Settings > Customer events > Custom pixel)
// Name in Shopify: "GA4 checkout"
// Permission: Analytics.  Data sale: Data collected does not qualify as data sale.
//
// Sends every store and checkout step to GA4 property G-0V3B5DP7PT, reusing the
// _ga cookie the theme (snippets/ga4.liquid) and app.anityalabs.com set on
// .anityalabs.com, so store visitor, buyer and app sign-up are one user.
// Page views on normal store pages come from the theme; this pixel only sends
// page views for checkout and thank-you pages, which the theme cannot reach.
//
// Source attribution: reads the anitya_src cookie (set by snippets/ga4.liquid on
// landing) and passes campaign fields to gtag config + appends UTMs to
// page_location so GA4 attributes the checkout to the original traffic source.

const GA_ID = "G-0V3B5DP7PT";
const GA_COOKIE = "_ga_" + GA_ID.slice(2);

const s = document.createElement("script");
s.async = true;
s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
document.head.appendChild(s);
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag("js", new Date());

// Read the anitya_src cookie (set by the theme on landing).
// Returns { source, medium, campaign, content, term } or null.
async function getSource() {
  try {
    const raw = await browser.cookie.get("anitya_src");
    if (!raw) return null;
    const src = JSON.parse(decodeURIComponent(raw));
    if (src && src.source) return src;
  } catch (_) {}
  return null;
}

// Append UTM params to a URL string (GA4 reads UTMs from page_location).
function appendUtms(url, src) {
  if (!src || !url) return url;
  try {
    const u = new URL(url);
    if (src.source)   u.searchParams.set("utm_source", src.source);
    if (src.medium)   u.searchParams.set("utm_medium", src.medium);
    if (src.campaign) u.searchParams.set("utm_campaign", src.campaign);
    if (src.content)  u.searchParams.set("utm_content", src.content);
    if (src.term)     u.searchParams.set("utm_term", src.term);
    return u.toString();
  } catch (_) {
    return url;
  }
}

let ready = null;
let sourceCached = null;

function setup(ctx) {
  if (ready) return ready;
  ready = (async () => {
    const cfg = { send_page_view: false, client_storage: "none" };
    try {
      const ga = await browser.cookie.get("_ga");
      if (ga) cfg.client_id = ga.split(".").slice(-2).join(".");
    } catch (e) {}

    // Read landing source for campaign attribution (awaited before gtag config)
    sourceCached = await getSource();
    if (sourceCached) {
      cfg.campaign_source  = sourceCached.source;
      cfg.campaign_medium  = sourceCached.medium;
      cfg.campaign_name    = sourceCached.campaign || undefined;
      cfg.campaign_content = sourceCached.content  || undefined;
      cfg.campaign_term    = sourceCached.term     || undefined;
    }

    if (ctx && ctx.document) {
      cfg.page_location = appendUtms(ctx.document.location.href, sourceCached);
      cfg.page_referrer = ctx.document.referrer;
      cfg.page_title = ctx.document.title;
    }
    gtag("config", GA_ID, cfg);
  })();
  return ready;
}

async function send(name, params, event) {
  await setup(event && event.context);
  const p = Object.assign({}, params || {});
  if (event && event.context && event.context.document) {
    p.page_location = appendUtms(event.context.document.location.href, sourceCached);
  }
  gtag("event", name, p);
}

const num = (m) => (m && m.amount != null ? Number(m.amount) : undefined);

function lineItem(li, index) {
  const v = li.merchandise || li.variant || {};
  const prod = v.product || {};
  return {
    item_id: (v.sku || prod.id || v.id || "").toString(),
    item_name: prod.title || li.title || "",
    item_variant: v.title || "",
    item_brand: prod.vendor || "Anitya Labs",
    item_category: prod.type || "",
    price: num(v.price) ?? num(li.cost && li.cost.totalAmount) ?? undefined,
    quantity: li.quantity || 1,
    index,
  };
}

function checkoutParams(c) {
  return {
    currency: (c.totalPrice && c.totalPrice.currencyCode) || c.currencyCode || "USD",
    value: num(c.subtotalPrice) ?? num(c.totalPrice),
    coupon: (c.discountApplications || []).map((d) => d.title).filter(Boolean).join(",") || undefined,
    items: (c.lineItems || []).map(lineItem),
  };
}

// ---- Store pages ----
analytics.subscribe("collection_viewed", (e) => {
  const col = e.data.collection || {};
  send("view_item_list", {
    item_list_id: col.id, item_list_name: col.title,
    items: (col.productVariants || []).slice(0, 20).map((v, i) => lineItem({ merchandise: v, quantity: 1 }, i)),
  }, e);
});

analytics.subscribe("product_viewed", (e) => {
  const v = e.data.productVariant;
  send("view_item", { currency: (v.price && v.price.currencyCode) || "USD", value: num(v.price), items: [lineItem({ merchandise: v, quantity: 1 }, 0)] }, e);
});

analytics.subscribe("search_submitted", (e) => {
  send("search", { search_term: (e.data.searchResult && e.data.searchResult.query) || "" }, e);
});

analytics.subscribe("product_added_to_cart", (e) => {
  const li = e.data.cartLine;
  send("add_to_cart", { currency: (li.cost.totalAmount.currencyCode) || "USD", value: num(li.cost.totalAmount), items: [lineItem(li, 0)] }, e);
});

analytics.subscribe("product_removed_from_cart", (e) => {
  const li = e.data.cartLine;
  send("remove_from_cart", { currency: (li.cost.totalAmount.currencyCode) || "USD", value: num(li.cost.totalAmount), items: [lineItem(li, 0)] }, e);
});

analytics.subscribe("cart_viewed", (e) => {
  const cart = e.data.cart || {};
  send("view_cart", { currency: (cart.cost && cart.cost.totalAmount.currencyCode) || "USD", value: num(cart.cost && cart.cost.totalAmount), items: (cart.lines || []).map(lineItem) }, e);
});

// ---- Checkout, every step ----
analytics.subscribe("page_viewed", (e) => {
  const path = e.context.document.location.pathname || "";
  if (path.includes("/checkouts/") || path.includes("/thank_you") || path.includes("/orders/")) {
    send("page_view", { page_title: e.context.document.title }, e);
  }
});

analytics.subscribe("checkout_started", (e) => send("begin_checkout", checkoutParams(e.data.checkout), e));
analytics.subscribe("checkout_contact_info_submitted", (e) => send("add_contact_info", checkoutParams(e.data.checkout), e));
analytics.subscribe("checkout_address_info_submitted", (e) => send("add_address_info", checkoutParams(e.data.checkout), e));
analytics.subscribe("checkout_shipping_info_submitted", (e) => {
  const c = e.data.checkout;
  send("add_shipping_info", Object.assign(checkoutParams(c), { shipping_tier: (c.delivery && c.delivery.selectedDeliveryOptions && c.delivery.selectedDeliveryOptions[0] && c.delivery.selectedDeliveryOptions[0].title) || undefined }), e);
});
analytics.subscribe("payment_info_submitted", (e) => send("add_payment_info", checkoutParams(e.data.checkout), e));

analytics.subscribe("checkout_completed", (e) => {
  const c = e.data.checkout;
  send("purchase", Object.assign(checkoutParams(c), {
    transaction_id: (c.order && c.order.id) || c.token,
    value: num(c.totalPrice),
    tax: num(c.totalTax),
    shipping: num(c.shippingLine && c.shippingLine.price),
  }), e);
});
