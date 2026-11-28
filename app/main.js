// Deal Beacon — the page itself.
//
// Wires the controls (search, category, store, discount, signal, sort) to
// the deal list, renders the grid, and routes #/deal/<id> to a detail view.
// No network: everything on the page comes from deals.js.

import { DEALS, CATEGORIES, STORES, CHECKED_ON, CHECKED_NOTE } from "./deals.js";
import { applyControls, defaultControls, summaryStats, SIGNAL_LABEL } from "./filters.js";
import { dealGrid, dealDetail } from "./render.js";

const controls = defaultControls();

function el(id) {
  return document.getElementById(id);
}

function fillSelect(id, options) {
  const s = el(id);
  options.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent = o;
    s.appendChild(opt);
  });
}

function renderStats() {
  const st = summaryStats(DEALS);
  el("stat-deals").textContent = st.count + " deals";
  el("stat-stores").textContent = STORES.length + " stores";
  el("stat-avg").textContent = st.avgDiscount + "% average cut";
  el("stat-lows").textContent = st.newLows + " new lows";
}

function renderCategoryChips() {
  const box = el("category-chips");
  ["All", ...CATEGORIES].forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (controls.category === c ? " active" : "");
    b.textContent = c;
    b.setAttribute("aria-pressed", controls.category === c ? "true" : "false");
    b.addEventListener("click", () => {
      controls.category = c;
      renderCategoryChips();
      renderList();
    });
    box.appendChild(b);
  });
}

function renderList() {
  const shown = applyControls(DEALS, controls);
  el("results").innerHTML = dealGrid(shown);
  el("count").textContent =
    shown.length + " of " + DEALS.length + " deals";
}

function renderRoute() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  const listView = el("list-view");
  const detailView = el("detail-view");
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) {
      listView.hidden = true;
      detailView.hidden = false;
      detailView.innerHTML = dealDetail(deal);
      document.title = deal.name + " — Deal Beacon";
      window.scrollTo(0, 0);
      return;
    }
  }
  detailView.hidden = true;
  listView.hidden = false;
  document.title = "Deal Beacon — Black Friday 2026, checked deals";
  renderList();
}

function init() {
  fillSelect("store", ["All", ...STORES]);
  const signalSelect = el("signal");
  [["All", "All"], ...Object.entries(SIGNAL_LABEL)].forEach(([value, label]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    signalSelect.appendChild(opt);
  });
  renderStats();
  renderCategoryChips();
  el("checked-note").textContent = CHECKED_NOTE;

  el("search").addEventListener("input", (e) => {
    controls.query = e.target.value;
    renderList();
  });
  el("store").addEventListener("change", (e) => {
    controls.store = e.target.value;
    renderList();
  });
  el("min-discount").addEventListener("change", (e) => {
    controls.minDiscount = Number(e.target.value);
    renderList();
  });
  el("signal").addEventListener("change", (e) => {
    controls.signal = e.target.value;
    renderList();
  });
  el("sort").addEventListener("change", (e) => {
    controls.sort = e.target.value;
    renderList();
  });
  el("clear").addEventListener("click", () => {
    Object.assign(controls, defaultControls());
    el("search").value = "";
    el("store").value = "All";
    el("min-discount").value = "0";
    el("signal").value = "All";
    el("sort").value = "discount";
    renderCategoryChips();
    renderList();
  });

  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}

document.addEventListener("DOMContentLoaded", init);
