// NusaStat — entry program for best-national-statistics-site-20261126-0539.
// Node 22, standard library only. It hands the static site in: copies app/ and
// screenshots/ from beside this file to /output and writes /output/dossier.json
// with the vendored make.fun library. Leave vendor/makefun-frontend.ts as it is:
// the scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
// Run it twice: both runs must write the same bytes.

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Refuse to build from an incomplete or oversized screenshot set. The scorer
// caps the entry at 4 screenshots of 256 KiB each, so a missing or too-large
// shot must fail loudly here, before anything is written to the output dir.
const requiredShots = [
  "1-dashboard.png",
  "2-ekonomi.png",
  "3-provinsi.png",
  "4-phone.png",
];
const shotCapBytes = 262144;
for (const shot of requiredShots) {
  const shotPath = join(here, "screenshots", shot);
  if (!existsSync(shotPath)) {
    console.error(`missing screenshot: screenshots/${shot}`);
    process.exit(1);
  }
  const shotBytes = statSync(shotPath).size;
  if (shotBytes > shotCapBytes) {
    console.error(
      `screenshot too large: screenshots/${shot} is ${shotBytes} bytes (cap ${shotCapBytes})`,
    );
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others refuse
// an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB;
// more than 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Read the dossier back and confirm it is usable JSON with the shape the
// scorer expects. This only reads; it never rewrites the file, so the bytes
// stay exactly what buildDossier wrote.
const dossierPath = join(out, "dossier.json");
const dossierText = readFileSync(dossierPath, "utf8");
let dossier: unknown;
try {
  dossier = JSON.parse(dossierText);
} catch {
  console.error(`dossier is not valid JSON: ${dossierPath}`);
  process.exit(1);
}
for (const key of ["cover", "images", "schema", "text"]) {
  if (typeof dossier !== "object" || dossier === null || !(key in dossier)) {
    console.error(`dossier is missing top-level key: ${key}`);
    process.exit(1);
  }
}
