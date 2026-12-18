// Deterministic SVG chart: score parts stacked per demo world.
import { demo } from "./ocean.ts";

const COLORS = { water: "#67e8f9", energy: "#facc15", chemistry: "#4ade80", access: "#f472b6", stability: "#a78bfa" };

export function graficoSvg(): string {
  const r = demo();
  const W = 880, rowH = 44, top = 64, left = 130, maxW = 640;
  const H = top + r.worlds.length * rowH + 56;
  let body = "";
  r.worlds.forEach((w, i) => {
    const y = top + i * rowH;
    let x = left;
    body += `<text x="${left - 12}" y="${y + 22}" text-anchor="end" fill="#e2e8f0" font-size="16" font-family="sans-serif">${w.name}</text>`;
    for (const k of ["water", "energy", "chemistry", "access", "stability"] as const) {
      const seg = (w.parts[k] / 100) * maxW;
      body += `<rect x="${x.toFixed(1)}" y="${y}" width="${seg.toFixed(1)}" height="28" rx="5" fill="${COLORS[k]}"/>`;
      x += seg;
    }
    body += `<text x="${(x + 10).toFixed(1)}" y="${y + 21}" fill="#f8fafc" font-size="16" font-weight="bold" font-family="sans-serif">${w.score}</text>`;
  });
  const legend = (Object.keys(COLORS) as (keyof typeof COLORS)[])
    .map((k, i) => `<rect x="${left + i * 128}" y="${H - 34}" width="14" height="14" rx="3" fill="${COLORS[k]}"/><text x="${left + i * 128 + 20}" y="${H - 22}" fill="#cbd5e1" font-size="14" font-family="sans-serif">${k}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ocean worlds score chart">` +
    `<rect width="${W}" height="${H}" fill="#04141c"/>` +
    `<text x="${left}" y="38" fill="#f0fdff" font-size="22" font-weight="bold" font-family="sans-serif">Ocean worlds - planning score by component</text>` +
    body + legend + `</svg>\n`;
}
