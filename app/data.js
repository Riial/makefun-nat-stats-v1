// NusaStat — figures for Indonesia, 2024 snapshot.
// Every figure below comes from nat-stats-data.json (verified 26 Nov 2026).
// All figures are 2024 unless the period says otherwise. Never mix 2025 figures.
// Display strings use Indonesian number format (comma as decimal separator).
export const DATA = {
  meta: {
    country: "Indonesia",
    year: 2024,
    note: "Semua angka adalah snapshot 2024, kecuali yang periodenya disebut lain.",
  },
  sources: [
    "BPS, Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia 2024 (5 Feb 2025)",
    "BPS, Berita Resmi Statistik: Indeks Pembangunan Manusia (IPM) 2024 No. 85/11/Th.XXVII (15 Nov 2024)",
    "BPS, Berita Resmi Statistik: Profil Kemiskinan di Indonesia Maret 2024 (1 Jul 2024)",
    "BPS, Berita Resmi Statistik: Keadaan Ketenagakerjaan Indonesia Agustus 2024 (5 Nov 2024)",
    "BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun)",
    "BPS, siaran pers inflasi Desember 2022 (5,51%), Desember 2023 (2,61%), Desember 2024 (1,57%)",
    "Kemenkeu BKF / Kemendag PDSI (data BPS): perdagangan luar negeri 2024",
    "UN World Population Prospects 2024: umur median",
    "World Bank World Development Indicators: pangsa penduduk perkotaan 2024",
    "Kementerian Kesehatan, SSGI 2024: prevalensi stunting",
  ],
  kpis: {
    population: { display: "281,6 juta jiwa", period: "pertengahan 2024", source: "BPS Proyeksi Penduduk Interim" },
    populationGrowth: { display: "1,04%", period: "2024", source: "BPS" },
    female: { display: "142,18 juta", period: "2024", source: "BPS" },
    male: { display: "139,41 juta", period: "2024", source: "BPS" },
    medianAge: { display: "30,1 tahun", period: "2024", source: "UN World Population Prospects 2024" },
    urbanShare: { display: "58,8%", period: "2024", source: "World Bank WDI" },
    gdpNominal: { display: "Rp22.139 triliun", period: "2024", source: "BPS BRS 5 Feb 2025" },
    gdpReal: { display: "Rp12.920 triliun", sub: "harga konstan 2010", period: "2024", source: "BPS BRS 5 Feb 2025" },
    gdpGrowth: { display: "+5,03%", period: "2024", source: "BPS BRS 5 Feb 2025" },
    gdpPerCapita: { display: "Rp78,62 juta", period: "2024", source: "BPS BRS 5 Feb 2025" },
    gdpPerCapitaUsd: { display: "US$4.960,33", period: "2024", source: "BPS BRS 5 Feb 2025" },
    inflation: { display: "1,57%", sub: "Desember yoy", period: "Des 2024", source: "BPS siaran pers 2 Jan 2025" },
    poverty: { display: "9,03%", period: "Mar 2024", source: "BPS BRS 1 Jul 2024" },
    poorPeople: { display: "25,22 juta", period: "Mar 2024", source: "BPS BRS 1 Jul 2024" },
    povertyLine: { display: "Rp589.932", sub: "per kapita per bulan", period: "Mar 2024", source: "BPS BRS 1 Jul 2024" },
    gini: { display: "0,379", period: "Mar 2024", source: "BPS via Kemenkeu BKF" },
    unemployment: { display: "4,91%", period: "Agu 2024", source: "BPS BRS 5 Nov 2024" },
    employed: { display: "144,64 juta", period: "Agu 2024", source: "BPS BRS 5 Nov 2024" },
    unemployed: { display: "7,47 juta", period: "Agu 2024", source: "BPS BRS 5 Nov 2024" },
    labourForce: { display: "152,11 juta", period: "Agu 2024", source: "BPS BRS 5 Nov 2024" },
    hdi: { display: "75,02", period: "2024", source: "BPS BRS IPM 15 Nov 2024" },
    lifeExpectancy: { display: "74,15 tahun", period: "2024", source: "BPS BRS IPM 15 Nov 2024" },
    expectedSchooling: { display: "13,21 tahun", period: "2024", source: "BPS BRS IPM 15 Nov 2024" },
    meanSchooling: { display: "8,85 tahun", period: "2024", source: "BPS BRS IPM 15 Nov 2024" },
    realExpenditure: { display: "Rp12,34 juta/tahun", period: "2024", source: "BPS BRS IPM 15 Nov 2024" },
    stunting: { display: "19,8%", period: "2024", source: "Kemenkes SSGI 2024" },
    exports: { display: "US$264,70 miliar", period: "2024", source: "BPS via Kemenkeu BKF / Kemendag" },
    imports: { display: "US$233,66 miliar", period: "2024", source: "BPS via Kemenkeu BKF / Kemendag" },
    tradeSurplus: { display: "US$31,04 miliar", period: "2024", source: "BPS via Kemenkeu BKF" },
    javaShare: { display: "57,02%", period: "2024", source: "BPS" },
  },
  series: {
    gdpGrowth: [
      { year: 2020, value: -2.07 }, { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
    ],
    inflation: [
      { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
    ],
    poverty: [
      { year: 2019, value: 9.41, poor: 25.14 }, { year: 2020, value: 9.78, poor: 26.42 },
      { year: 2021, value: 10.14, poor: 27.54 }, { year: 2022, value: 9.54, poor: 26.16 },
      { year: 2023, value: 9.36, poor: 25.9 }, { year: 2024, value: 9.03, poor: 25.22 },
    ],
    unemployment: [
      { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
    ],
    lifeExpectancy: [
      { year: 2020, value: 73.37 }, { year: 2021, value: 73.46 }, { year: 2022, value: 73.7 },
      { year: 2023, value: 73.93 }, { year: 2024, value: 74.15 },
    ],
    meanSchooling: [
      { year: 2020, value: 8.48 }, { year: 2021, value: 8.54 }, { year: 2022, value: 8.69 },
      { year: 2023, value: 8.77 }, { year: 2024, value: 8.85 },
    ],
  },
  sectors: [
    { name: "Industri Pengolahan", share: 18.98, growth: 4.43 },
    { name: "Perdagangan Besar & Eceran, Reparasi Mobil & Sepeda Motor", share: 13.07, growth: 4.86 },
    { name: "Pertanian, Kehutanan & Perikanan", share: 12.61, growth: 0.67 },
    { name: "Konstruksi", share: 10.09, growth: null },
    { name: "Pertambangan & Penggalian", share: 9.15, growth: null },
  ],
  sectorsTop5Total: 63.9,
  provinces: [
    { name: "Jawa Barat", population: 50345200, popDisplay: "50,35 juta", share: 17.88, poverty: 7.46 },
    { name: "Jawa Timur", population: 41814500, popDisplay: "41,81 juta", share: 14.85, poverty: 9.79 },
    { name: "Jawa Tengah", population: 37892300, popDisplay: "37,89 juta", share: 13.46, poverty: 10.47 },
    { name: "Sumatera Utara", population: 15588500, popDisplay: "15,59 juta", share: 5.54, poverty: null },
    { name: "Banten", population: 12431400, popDisplay: "12,43 juta", share: 4.41, poverty: 5.84 },
    { name: "DKI Jakarta", population: 10684900, popDisplay: "10,68 juta", share: 3.79, poverty: 4.3 },
    { name: "Sulawesi Selatan", population: 9463400, popDisplay: "9,46 juta", share: 3.36, poverty: null },
    { name: "Lampung", population: 9419600, popDisplay: "9,42 juta", share: 3.34, poverty: null },
    { name: "Sumatera Selatan", population: 8837300, popDisplay: "8,84 juta", share: 3.14, poverty: null },
    { name: "Riau", population: 6728100, popDisplay: "6,73 juta", share: 2.39, poverty: null },
  ],
  provinceNote: "Penduduk: BPS Proyeksi Penduduk Interim (pertengahan 2024). Tingkat kemiskinan: BPS BRS 1 Jul 2024 — hanya terverifikasi untuk provinsi di Jawa; tanda — berarti belum terverifikasi.",
};

export function fmtNum(n) {
  return String(n).replace(".", ",");
}
