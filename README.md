# NusaStat — Statistik Indonesia 2024

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Riial/makefun-nat-stats-v1/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Riial/makefun-nat-stats-v1/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Portal statistik nasional Indonesia — snapshot 2024. Penduduk 281,6 juta jiwa, PDB Rp22.139 triliun (+5,03%), inflasi 1,57%, pengangguran 4,91%, kemiskinan 9,03%, IPM 75,02. Semua angka tercantum beserta sumber dan tahunnya.

## Halaman

- `#/` Beranda — 4 KPI utama, grafik pertumbuhan ekonomi, provinsi terpadat, jelajahi
- `#/ekonomi` — PDB, inflasi, lima lapangan usaha terbesar, perdagangan luar negeri
- `#/penduduk` — komposisi penduduk, umur median, provinsi terpadat (tabel bisa diurutkan)
- `#/sosial` — kemiskinan, pengangguran, pembangunan manusia
- `#/provinsi` — tabel 10 provinsi terpadat dengan pencarian dan pengurutan
- `#/tentang` — metodologi dan daftar sumber lengkap

## Cara menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Cara menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib saja) menyalin `app/` dan `screenshots/` ke `/output` lalu menulis `/output/dossier.json` dengan `vendor/makefun-frontend.ts` (salinan kit, tidak diubah).

## Sumber data

BPS (Berita Resmi Statistik 2024–2025), UN World Population Prospects 2024, World Bank WDI, Kemenkes SSGI 2024. Daftar lengkap ada di halaman Tentang. NusaStat bukan situs BPS dan tidak berafiliasi dengan BPS.

## Lisensi

MIT — lihat `LICENSE`.
