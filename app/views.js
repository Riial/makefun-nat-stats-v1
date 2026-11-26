// NusaStat — page renderers. Each view returns an HTML string for #/ routes.
// Every figure carries its source + year next to it. All figures from data.js.
import { DATA, fmtNum } from "./data.js";
import { barChart, lineChart, hbarChart } from "./charts.js";

function src(text) {
  return `<p class="src">Sumber: ${text}</p>`;
}

function kpi(label, value, sub, source) {
  return `<article class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p>${sub ? `<p class="kpi-sub">${sub}</p>` : ""}<p class="src">${source}</p></article>`;
}

function section(title, intro, source) {
  return `<h2>${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ""}${source ? src(source) : ""}`;
}

function growthChart(range) {
  const series = range === 3 ? DATA.series.gdpGrowth.slice(2) : DATA.series.gdpGrowth;
  return barChart(series, { w: 640, h: 210, min: -3, max: 6, grid: [0, 2, 4, 6], unit: "%" });
}

function rangeToggle(current) {
  return `<div class="toggle" role="group" aria-label="Rentang tahun">
    <button type="button" data-range="5" class="${current === 5 ? "active" : ""}">5 tahun</button>
    <button type="button" data-range="3" class="${current === 3 ? "active" : ""}">3 tahun</button>
  </div>`;
}

export function provinceRows(rows) {
  return rows.map((p) => {
    const pov = p.poverty === null ? "—" : fmtNum(p.poverty) + "%";
    return `<tr><td>${p.name}</td><td class="num">${p.popDisplay}</td><td class="num">${fmtNum(p.share)}%</td><td class="num">${pov}</td></tr>`;
  }).join("");
}

function provinceTable(idPrefix) {
  return `<table class="sortable" id="${idPrefix}-table">
    <thead><tr>
      <th data-key="name" data-type="text">Provinsi <span class="sort-arrow"></span></th>
      <th data-key="population" data-type="num">Penduduk <span class="sort-arrow"></span></th>
      <th data-key="share" data-type="num">Pangsa <span class="sort-arrow"></span></th>
      <th data-key="poverty" data-type="num">Kemiskinan Mar 2024 <span class="sort-arrow"></span></th>
    </tr></thead>
    <tbody>${provinceRows(DATA.provinces)}</tbody>
  </table>
  <p class="src">${DATA.provinceNote}</p>`;
}

export function viewDashboard(state) {
  const k = DATA.kpis;
  const top5 = DATA.provinces.slice(0, 5);
  return `
  <h1>Indonesia dalam Angka 2024</h1>
  <p class="intro">Portal statistik nasional: penduduk, ekonomi, dan kesejahteraan Indonesia dalam satu tempat. Semua angka adalah snapshot 2024 dengan sumber yang tercantum.</p>
  <section class="kpi-grid" aria-label="Indikator utama">
    ${kpi("Penduduk", k.population.display, "pertengahan 2024", k.population.source)}
    ${kpi("PDB", k.gdpNominal.display, "tumbuh " + k.gdpGrowth.display, k.gdpNominal.source)}
    ${kpi("Inflasi", k.inflation.display, "Desember yoy", k.inflation.source)}
    ${kpi("Pengangguran", k.unemployment.display, "Agustus 2024", k.unemployment.source)}
  </section>
  <section class="card">
    ${section("Pertumbuhan ekonomi 2020–2024", "PDB tumbuh 5,03% pada 2024 setelah pulih dari kontraksi −2,07% pada 2020.", "BPS BRS 5 Feb 2025")}
    ${rangeToggle(state.growthRange)}
    <div class="chart">${growthChart(state.growthRange)}</div>
  </section>
  <section class="card">
    <h2>Sekilas 2024</h2>
    <ul class="facts">
      <li><strong>IPM ${k.hdi.display}</strong> — ${k.hdi.source}</li>
      <li><strong>Kemiskinan ${k.poverty.display}</strong> (Mar 2024) — ${k.poverty.source}</li>
      <li><strong>Rasio Gini ${k.gini.display}</strong> (Mar 2024) — ${k.gini.source}</li>
      <li><strong>Ekspor ${k.exports.display}</strong> — ${k.exports.source}</li>
      <li><strong>Surplus perdagangan ${k.tradeSurplus.display}</strong> — ${k.tradeSurplus.source}</li>
    </ul>
  </section>
  <section class="card">
    <h2>Provinsi terpadat</h2>
    <ol class="toplist">
      ${top5.map((p) => `<li><a href="#/provinsi">${p.name}</a> — ${p.popDisplay} jiwa (${fmtNum(p.share)}% penduduk Indonesia)</li>`).join("")}
    </ol>
    ${src("BPS Proyeksi Penduduk Interim (pertengahan 2024)")}
  </section>
  <section class="card">
    <h2>Jelajahi</h2>
    <nav class="explore">
      <a href="#/ekonomi">Ekonomi →</a>
      <a href="#/penduduk">Penduduk →</a>
      <a href="#/sosial">Sosial →</a>
      <a href="#/provinsi">Provinsi →</a>
      <a href="#/tentang">Tentang data →</a>
    </nav>
  </section>`;
}

export function viewEkonomi(state) {
  const k = DATA.kpis;
  const infl = barChart(DATA.series.inflation, { w: 640, h: 210, min: 0, max: 6, grid: [0, 2, 4, 6], unit: "%" });
  const sectorBars = hbarChart(
    DATA.sectors.map((s) => ({ label: s.name.length > 26 ? s.name.slice(0, 26) + "…" : s.name, value: s.share, display: fmtNum(s.share) + "%" })),
    { w: 640, max: 20 }
  );
  return `
  <h1>Ekonomi</h1>
  <p class="intro">Produk Domestik Bruto, inflasi, struktur lapangan usaha, dan perdagangan luar negeri Indonesia 2024.</p>
  <section class="kpi-grid" aria-label="Indikator ekonomi">
    ${kpi("PDB nominal", k.gdpNominal.display, "2024", k.gdpNominal.source)}
    ${kpi("PDB riil", k.gdpReal.display, k.gdpReal.sub, k.gdpReal.source)}
    ${kpi("PDB per kapita", k.gdpPerCapita.display, k.gdpPerCapitaUsd.display, k.gdpPerCapita.source)}
    ${kpi("Pertumbuhan PDB", k.gdpGrowth.display, "2024", k.gdpGrowth.source)}
  </section>
  <section class="card">
    ${section("Pertumbuhan ekonomi 2020–2024", "Kontraksi −2,07% pada 2020, lalu tumbuh di atas 5% selama tiga tahun berturut-turut.", "BPS BRS 5 Feb 2025")}
    ${rangeToggle(state.growthRange)}
    <div class="chart">${growthChart(state.growthRange)}</div>
  </section>
  <section class="card">
    ${section("Inflasi Desember (yoy) 2020–2024", "Inflasi Desember 2024 sebesar 1,57%, terendah dalam lima tahun terakhir.", "BPS siaran pers 2 Jan 2025")}
    <div class="chart">${infl}</div>
  </section>
  <section class="card">
    ${section("Lima lapangan usaha terbesar, 2024", "Lima sektor ini menyumbang 63,90% PDB. Pertumbuhan 2024: industri 4,43%, perdagangan 4,86%, pertanian 0,67%.", "BPS BRS 5 Feb 2025")}
    <div class="chart">${sectorBars}</div>
    <table>
      <thead><tr><th>Lapangan usaha</th><th class="num">Pangsa PDB</th><th class="num">Tumbuh 2024</th></tr></thead>
      <tbody>
        ${DATA.sectors.map((s) => `<tr><td>${s.name}</td><td class="num">${fmtNum(s.share)}%</td><td class="num">${s.growth === null ? "—" : fmtNum(s.growth) + "%"}</td></tr>`).join("")}
      </tbody>
    </table>
    ${src("BPS BRS 5 Feb 2025")}
  </section>
  <section class="card">
    <h2>Perdagangan luar negeri 2024</h2>
    <ul class="facts">
      <li><strong>Ekspor ${k.exports.display}</strong> — ${k.exports.source}</li>
      <li><strong>Impor ${k.imports.display}</strong> — ${k.imports.source}</li>
      <li><strong>Surplus ${k.tradeSurplus.display}</strong> — ${k.tradeSurplus.source}</li>
      <li><strong>Pulau Jawa menyumbang ${k.javaShare.display} PDB</strong> — ${k.javaShare.source}</li>
    </ul>
  </section>`;
}

export function viewPenduduk(state) {
  const k = DATA.kpis;
  const bars = hbarChart(
    DATA.provinces.slice(0, 5).map((p) => ({ label: p.name, value: p.population, display: p.popDisplay })),
    { w: 640, max: 50345200 }
  );
  return `
  <h1>Penduduk</h1>
  <p class="intro">Jumlah, komposisi, dan sebaran penduduk Indonesia pertengahan 2024.</p>
  <section class="kpi-grid" aria-label="Indikator penduduk">
    ${kpi("Penduduk", k.population.display, "pertengahan 2024", k.population.source)}
    ${kpi("Laju tumbuh", k.populationGrowth.display, "2024", k.populationGrowth.source)}
    ${kpi("Umur median", k.medianAge.display, "2024 — angka UN, bukan BPS", k.medianAge.source)}
    ${kpi("Perkotaan", k.urbanShare.display, "2024", k.urbanShare.source)}
  </section>
  <section class="card">
    <h2>Komposisi jenis kelamin 2024</h2>
    <ul class="facts">
      <li><strong>Perempuan ${k.female.display}</strong> — ${k.female.source}</li>
      <li><strong>Laki-laki ${k.male.display}</strong> — ${k.male.source}</li>
    </ul>
  </section>
  <section class="card">
    <h2>Lima provinsi terpadat</h2>
    <div class="chart">${bars}</div>
    ${src("BPS Proyeksi Penduduk Interim (pertengahan 2024)")}
  </section>
  <section class="card">
    <h2>Sepuluh provinsi terpadat</h2>
    <p class="intro">Klik judul kolom untuk mengurutkan. Tanda — pada kolom kemiskinan berarti angka belum terverifikasi.</p>
    ${provinceTable("penduduk")}
  </section>`;
}

export function viewSosial(state) {
  const k = DATA.kpis;
  const pov = lineChart(DATA.series.poverty, { w: 640, h: 220, min: 8, max: 11, grid: [8, 9, 10, 11], unit: "%" });
  const tpt = barChart(DATA.series.unemployment, { w: 640, h: 210, min: 0, max: 8, grid: [0, 2, 4, 6, 8], unit: "%" });
  const ahh = lineChart(DATA.series.lifeExpectancy, { w: 640, h: 200, min: 73, max: 74.5, grid: [73, 73.5, 74, 74.5], unit: "" });
  return `
  <h1>Sosial</h1>
  <p class="intro">Kemiskinan, ketenagakerjaan, dan pembangunan manusia Indonesia 2024.</p>
  <section class="kpi-grid" aria-label="Indikator sosial">
    ${kpi("Kemiskinan", k.poverty.display, k.poorPeople.display + " orang miskin", k.poverty.source)}
    ${kpi("Garis kemiskinan", k.povertyLine.display, k.povertyLine.sub, k.povertyLine.source)}
    ${kpi("Pengangguran", k.unemployment.display, "Agustus 2024", k.unemployment.source)}
    ${kpi("IPM", k.hdi.display, "2024", k.hdi.source)}
  </section>
  <section class="card">
    ${section("Tingkat kemiskinan 2019–2024", "Turun ke 9,03% pada Maret 2024 — 25,22 juta penduduk miskin. Puncaknya 10,14% pada 2021.", "BPS BRS 1 Jul 2024")}
    <div class="chart">${pov}</div>
  </section>
  <section class="card">
    ${section("Tingkat pengangguran terbuka 2020–2024", "Turun lima tahun berturut-turut: dari 7,07% (2020) ke 4,91% (2024).", "BPS BRS 5 Nov 2024")}
    <div class="chart">${tpt}</div>
    <ul class="facts">
      <li><strong>Bekerja ${k.employed.display}</strong> — ${k.employed.source}</li>
      <li><strong>Menganggur ${k.unemployed.display}</strong> — ${k.unemployed.source}</li>
      <li><strong>Angkatan kerja ${k.labourForce.display}</strong> — ${k.labourForce.source}</li>
    </ul>
  </section>
  <section class="card">
    <h2>Pembangunan manusia 2024</h2>
    <ul class="facts">
      <li><strong>Umur harapan hidup ${k.lifeExpectancy.display}</strong> — ${k.lifeExpectancy.source}</li>
      <li><strong>Harapan lama sekolah ${k.expectedSchooling.display}</strong> — ${k.expectedSchooling.source}</li>
      <li><strong>Rata-rata lama sekolah ${k.meanSchooling.display}</strong> — ${k.meanSchooling.source}</li>
      <li><strong>Pengeluaran riil per kapita ${k.realExpenditure.display}</strong> — ${k.realExpenditure.source}</li>
      <li><strong>Rasio Gini ${k.gini.display}</strong> (Mar 2024) — ${k.gini.source}</li>
      <li><strong>Stunting ${k.stunting.display}</strong> — ${k.stunting.source}</li>
    </ul>
  </section>
  <section class="card">
    ${section("Umur harapan hidup 2020–2024", "Naik dari 73,37 tahun (2020) menjadi 74,15 tahun (2024).", "BPS BRS IPM 15 Nov 2024")}
    <div class="chart">${ahh}</div>
  </section>`;
}

export function viewProvinsi(state) {
  return `
  <h1>Provinsi</h1>
  <p class="intro">Sepuluh provinsi terpadat di Indonesia, pertengahan 2024. Ketik untuk mencari, klik judul kolom untuk mengurutkan.</p>
  <section class="card">
    <label class="search-label" for="prov-search">Cari provinsi</label>
    <input id="prov-search" type="search" placeholder="Ketik nama provinsi, mis. Jawa…" autocomplete="off">
    ${provinceTable("provinsi")}
  </section>`;
}

export function viewTentang(state) {
  return `
  <h1>Tentang NusaStat</h1>
  <p class="intro">NusaStat adalah portal statistik nasional Indonesia — situs asli yang menyajikan angka-angka resmi dalam format yang mudah dibaca. Situs ini bukan situs BPS dan tidak berafiliasi dengan BPS.</p>
  <section class="card">
    <h2>Metodologi</h2>
    <ul class="facts">
      <li>Semua angka adalah snapshot 2024, kecuali yang periodenya disebut lain. Angka 2025 tidak dicampur ke dalam dataset ini.</li>
      <li>Inflasi adalah inflasi Desember year-on-year (BPS headline), bukan rata-rata tahunan.</li>
      <li>Jumlah penduduk adalah angka BPS pertengahan 2024 (281,6 juta). Estimasi UN WPP 2024 (283,5 juta) tidak dipakai.</li>
      <li>Umur median tidak punya angka headline BPS; dipakai nilai UN WPP 2024 dan selalu dilabeli sebagai angka UN.</li>
      <li>Tingkat kemiskinan provinsi hanya terverifikasi untuk provinsi di Jawa; provinsi lain ditandai — (belum terverifikasi).</li>
      <li>Angka ditampilkan dalam format Indonesia (koma sebagai pemisah desimal).</li>
    </ul>
  </section>
  <section class="card">
    <h2>Daftar sumber</h2>
    <ol class="sources">
      ${DATA.sources.map((s) => `<li>${s}</li>`).join("")}
    </ol>
  </section>
  <section class="card">
    <h2>Catatan</h2>
    <p class="intro">NusaStat dibuat untuk kompetisi make.fun "best-national-statistics-site-20261126-0539". Seluruh angka berasal dari sumber yang tercantum di atas; tidak ada angka yang dibuat-buat.</p>
  </section>`;
}
