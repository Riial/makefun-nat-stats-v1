// NusaStat — hand-written SVG chart builders (no library, no network).
// Design: slim bars (40% of slot), Y gridlines with anchors, value labels in
// dark micro-text #4A5568, navy bars for past years, amber for the current year.
import { fmtNum } from "./data.js";

const NAVY = "#0f2a4a";
const AMBER = "#f5a623";
const MICRO = "#4A5568";
const GRID = "#d9dee6";
const AXIS = "#8a94a6";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Vertical bar chart. series: [{year, value}]. opts: {w, h, min, max, grid[], unit, decimals}
export function barChart(series, opts) {
  const w = opts.w || 640;
  const h = opts.h || 260;
  const padL = 46, padR = 12, padT = 26, padB = 30;
  const min = opts.min, max = opts.max;
  const grid = opts.grid || [];
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  const slot = innerW / series.length;
  const bw = Math.round(slot * 0.4);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang">`;
  for (const g of grid) {
    const gy = y(g);
    s += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="12" fill="${MICRO}">${esc(fmtNum(g))}${opts.unit || ""}</text>`;
  }
  // zero line, darker so the negative bar has an anchor
  if (min < 0 && max > 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${AXIS}" stroke-width="1.5"/>`;
  }
  series.forEach((d, i) => {
    const x = padL + i * slot + (slot - bw) / 2;
    const top = y(Math.max(d.value, 0));
    const bot = y(Math.min(d.value, 0));
    const fill = i === series.length - 1 ? AMBER : NAVY;
    s += `<rect x="${x}" y="${top}" width="${bw}" height="${Math.max(bot - top, 2)}" rx="3" fill="${fill}"/>`;
    const labelY = d.value >= 0 ? top - 7 : bot + 16;
    s += `<text x="${x + bw / 2}" y="${labelY}" text-anchor="middle" font-size="13" font-weight="600" fill="${MICRO}">${esc(fmtNum(d.value))}${opts.unit || ""}</text>`;
    s += `<text x="${x + bw / 2}" y="${h - 8}" text-anchor="middle" font-size="12" fill="${MICRO}">${d.year}</text>`;
  });
  s += "</svg>";
  return s;
}

// Line chart with dots and value labels. series: [{year, value}].
export function lineChart(series, opts) {
  const w = opts.w || 640;
  const h = opts.h || 260;
  const padL = 46, padR = 16, padT = 26, padB = 30;
  const min = opts.min, max = opts.max;
  const grid = opts.grid || [];
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const x = (i) => padL + (innerW * i) / (series.length - 1);
  const y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis">`;
  for (const g of grid) {
    const gy = y(g);
    s += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="12" fill="${MICRO}">${esc(fmtNum(g))}${opts.unit || ""}</text>`;
  }
  const pts = series.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${NAVY}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((d, i) => {
    const cx = x(i), cy = y(d.value);
    const fill = i === series.length - 1 ? AMBER : NAVY;
    s += `<circle cx="${cx}" cy="${cy}" r="5" fill="${fill}" stroke="#ffffff" stroke-width="2"/>`;
    s += `<text x="${cx}" y="${cy - 11}" text-anchor="middle" font-size="13" font-weight="600" fill="${MICRO}">${esc(fmtNum(d.value))}${opts.unit || ""}</text>`;
    s += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="12" fill="${MICRO}">${d.year}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal bar chart. items: [{label, value, display}]. opts: {w, rowH, max, unit}
export function hbarChart(items, opts) {
  const w = opts.w || 640;
  const rowH = opts.rowH || 44;
  const padL = 150, padR = 64, padT = 8;
  const h = padT + items.length * rowH + 8;
  const max = opts.max;
  const innerW = w - padL - padR;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang horizontal">`;
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const bw = Math.max((d.value / max) * innerW, 2);
    const fill = i === 0 ? AMBER : NAVY;
    s += `<text x="${padL - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="13" fill="${MICRO}">${esc(d.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 8}" width="${bw}" height="18" rx="3" fill="${fill}"/>`;
    s += `<text x="${padL + bw + 8}" y="${y + rowH / 2 + 4}" font-size="13" font-weight="600" fill="${MICRO}">${esc(d.display)}</text>`;
  });
  s += "</svg>";
  return s;
}
