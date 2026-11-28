// Deal Beacon — rendering.
//
// Turns deals into HTML: the deal cards on the front page and the full
// detail view for one deal. Nothing here fetches anything — the deals come
// from deals.js, and every link out is an <a href> to the store.

import { CHECKED_ON, CHECKED_NOTE } from "./deals.js";
import { discountPct, dollarsSaved, money, SIGNAL_LABEL } from "./filters.js";

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// One deal card: product, store, prices, discount, verdict signal and why.
export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  return (
    '<article class="card" data-id="' +
    esc(deal.id) +
    '">' +
    '<div class="card-top"><span class="store">' +
    esc(deal.store) +
    '</span><span class="cat">' +
    esc(deal.category) +
    "</span></div>" +
    '<h3 class="card-name"><a href="#/deal/' +
    esc(deal.id) +
    '">' +
    esc(deal.name) +
    "</a></h3>" +
    '<div class="prices"><span class="sale">' +
    money(deal.sale) +
    '</span><span class="usual">' +
    money(deal.usual) +
    '</span><span class="pct">-' +
    pct +
    "%</span></div>" +
    '<p class="saved">You save ' +
    money(saved) +
    "</p>" +
    '<p class="signal signal-' +
    esc(deal.signal) +
    '">' +
    esc(SIGNAL_LABEL[deal.signal]) +
    "</p>" +
    '<p class="why">' +
    esc(deal.why) +
    "</p>" +
    '<div class="card-foot"><a class="store-link" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    " &rsaquo;</a>" +
    '<a class="details-link" href="#/deal/' +
    esc(deal.id) +
    '">Details</a></div>' +
    '<p class="checked">Checked ' +
    esc(CHECKED_ON) +
    " · " +
    esc(deal.source) +
    "</p>" +
    "</article>"
  );
}

export function dealGrid(deals) {
  if (!deals.length) {
    return (
      '<div class="empty"><h2>No deals match</h2>' +
      "<p>Try clearing the search or loosening a filter — every deal on this page is a real one we checked.</p></div>"
    );
  }
  return '<div class="grid">' + deals.map(dealCard).join("") + "</div>";
}

// The detail view for one deal: the same facts, plus the cross-store price
// comparison where we have one, and the full verdict.
export function dealDetail(deal) {
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  let compare = "";
  if (deal.compare && deal.compare.length) {
    const rows = deal.compare
      .map(
        (c) =>
          "<tr><td>" +
          esc(c.store) +
          "</td><td>" +
          money(c.price) +
          "</td><td>" +
          (c.price > deal.sale
            ? money(c.price - deal.sale) + " more"
            : c.price < deal.sale
              ? money(deal.sale - c.price) + " less"
              : "same price") +
          "</td></tr>",
      )
      .join("");
    compare =
      "<h2>Same product, other stores</h2>" +
      '<table class="compare"><thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead>' +
      "<tbody><tr><td><strong>" +
      esc(deal.store) +
      "</strong></td><td><strong>" +
      money(deal.sale) +
      "</strong></td><td>this deal</td></tr>" +
      rows +
      "</tbody></table>";
  }
  return (
    '<div class="detail">' +
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<div class="card-top"><span class="store">' +
    esc(deal.store) +
    '</span><span class="cat">' +
    esc(deal.category) +
    "</span></div>" +
    "<h2>" +
    esc(deal.name) +
    "</h2>" +
    '<div class="prices big"><span class="sale">' +
    money(deal.sale) +
    '</span><span class="usual">' +
    money(deal.usual) +
    '</span><span class="pct">-' +
    pct +
    "%</span></div>" +
    "<p>You save <strong>" +
    money(saved) +
    "</strong> off the usual price of " +
    money(deal.usual) +
    ".</p>" +
    '<p class="signal signal-' +
    esc(deal.signal) +
    '">' +
    esc(SIGNAL_LABEL[deal.signal]) +
    "</p>" +
    "<h2>Is it really a deal?</h2><p>" +
    esc(deal.why) +
    "</p>" +
    compare +
    "<h2>Where this was checked</h2><p>Price read " +
    esc(CHECKED_ON) +
    " at " +
    esc(deal.store) +
    " / " +
    esc(deal.source) +
    ". " +
    esc(CHECKED_NOTE) +
    "</p>" +
    '<p><a class="store-link big-link" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    " &rsaquo;</a></p>" +
    "</div>"
  );
}
