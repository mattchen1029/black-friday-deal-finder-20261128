// Deal Beacon — searching, filtering and sorting.
//
// Pure functions only: given the deal list and a set of controls, they return
// the deals a shopper should see, in the order they should see them. The
// page code in main.js owns the controls; this file owns the decisions.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export const SIGNAL_ORDER = { "new-low": 0, strong: 1, routine: 2 };

// The default state of every control on the page.
export function defaultControls() {
  return {
    query: "",
    category: "All",
    store: "All",
    minDiscount: 0,
    signal: "All",
    sort: "discount",
  };
}

// Apply every active control to the deal list. The query matches the product
// name, the store and the category, so "sony tv" finds Sony televisions.
export function applyControls(deals, c) {
  const q = c.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (c.category !== "All" && d.category !== c.category) return false;
    if (c.store !== "All" && d.store !== c.store) return false;
    if (c.signal !== "All" && d.signal !== c.signal) return false;
    if (discountPct(d) < c.minDiscount) return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.category).toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  return sortDeals(out, c.sort);
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || dollarsSaved(b) - dollarsSaved(a));
  } else if (sort === "saved") {
    list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a) || discountPct(b) - discountPct(a));
  } else if (sort === "price") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === "signal") {
    list.sort(
      (a, b) => SIGNAL_ORDER[a.signal] - SIGNAL_ORDER[b.signal] || discountPct(b) - discountPct(a),
    );
  } else if (sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
}

// Summary numbers for the header strip: how many deals, the average cut,
// the biggest single saving, and how many are new lows.
export function summaryStats(deals) {
  if (!deals.length) {
    return { count: 0, avgDiscount: 0, biggestSaving: 0, newLows: 0 };
  }
  const total = deals.reduce((s, d) => s + discountPct(d), 0);
  return {
    count: deals.length,
    avgDiscount: Math.round(total / deals.length),
    biggestSaving: Math.max(...deals.map(dollarsSaved)),
    newLows: deals.filter((d) => d.signal === "new-low").length,
  };
}
