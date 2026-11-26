// NusaStat — hash router, boot, and working controls.
// Routes: #/ dashboard, #/ekonomi, #/penduduk, #/sosial, #/provinsi, #/tentang.
import { DATA } from "./data.js";
import { viewDashboard, viewEkonomi, viewPenduduk, viewSosial, viewProvinsi, viewTentang, provinceRows } from "./views.js";

const state = { growthRange: 5 };

const ROUTES = {
  "/": viewDashboard,
  "/ekonomi": viewEkonomi,
  "/penduduk": viewPenduduk,
  "/sosial": viewSosial,
  "/provinsi": viewProvinsi,
  "/tentang": viewTentang,
};

const TITLES = {
  "/": "Beranda",
  "/ekonomi": "Ekonomi",
  "/penduduk": "Penduduk",
  "/sosial": "Sosial",
  "/provinsi": "Provinsi",
  "/tentang": "Tentang",
};

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1).split("?")[0] || "/";
  return ROUTES[path] ? path : "/";
}

function sortRows(rows, key, dir) {
  const copy = rows.slice();
  copy.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (av === null && bv === null) return 0;
    if (av === null) return 1;
    if (bv === null) return -1;
    if (typeof av === "number" && typeof bv === "number") return dir * (av - bv);
    return dir * String(av).localeCompare(String(bv), "id");
  });
  return copy;
}

function attachControls() {
  // Year-range toggles on growth charts.
  document.querySelectorAll(".toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.growthRange = Number(btn.dataset.range);
      render();
    });
  });
  // Sortable tables: click a header to sort that column; click again to reverse.
  document.querySelectorAll("table.sortable").forEach((table) => {
    const tbody = table.querySelector("tbody");
    let sortKey = null;
    let sortDir = 1;
    table.querySelectorAll("th[data-key]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        if (sortKey === key) {
          sortDir = -sortDir;
        } else {
          sortKey = key;
          sortDir = 1;
        }
        table.querySelectorAll("th .sort-arrow").forEach((el) => { el.textContent = ""; });
        th.querySelector(".sort-arrow").textContent = sortDir === 1 ? " ▲" : " ▼";
        const query = (document.getElementById("prov-search") || {}).value || "";
        const filtered = DATA.provinces.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
        tbody.innerHTML = provinceRows(sortRows(filtered, sortKey, sortDir));
      });
    });
  });
  // Province search box: filters rows by name as you type.
  const search = document.getElementById("prov-search");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      const table = document.getElementById("provinsi-table");
      if (!table) return;
      const filtered = DATA.provinces.filter((p) => p.name.toLowerCase().includes(q));
      table.querySelector("tbody").innerHTML = provinceRows(filtered);
    });
  }
  // Mobile menu button.
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });
  }
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  const app = document.getElementById("app");
  app.innerHTML = view(state);
  document.querySelectorAll("#main-nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href === "#" + route);
  });
  document.title = "NusaStat — " + TITLES[route] + " | Statistik Indonesia 2024";
  attachControls();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
