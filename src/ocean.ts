// ARA 1497 Ocean Worlds Explorer - testable core (no I/O).
// Scores icy ocean worlds from user-supplied estimates: liquid-water volume,
// tidal energy, chemistry, accessibility through the ice shell and thermal
// stability. All numbers are planning estimates, not measurements.

export interface WorldInput {
  name: string;
  host?: string;
  iceKm: number;          // ice-shell thickness estimate, km
  oceanKm: number;        // subsurface ocean depth estimate, km
  salinityGkg?: number;   // ocean salinity, g/kg (Earth seawater ~35)
  tidalHeatMwM2: number;  // tidal / internal heat flux, mW/m2
  plume?: boolean;        // active plumes sampling the ocean
  distanceAU: number;     // distance from Earth, astronomical units
  surfaceTempK?: number;  // mean surface temperature, K
  organics?: number;      // 0..1 evidence for organic chemistry
  redox?: number;         // 0..1 chemical energy gradients (redox couples)
}

export interface ScoredWorld {
  name: string;
  host: string;
  score: number;          // 0..100 habitability-planning score
  band: "prime" | "promising" | "intriguing" | "harsh";
  parts: { water: number; energy: number; chemistry: number; access: number; stability: number };
  oceanVolumeRel: number; // ocean depth relative to Earth's mean ocean (3.7 km)
  meltDaysAt10m: number;  // days for a 10 m/day melt probe to cross the ice
  signalDelayMin: number; // one-way light time from Earth, minutes
  notes: string[];        // stable recommendation codes
}

export interface ExploreResult {
  worlds: ScoredWorld[];
  summary: { count: number; prime: number; best: string | null; easiestAccess: string | null; meanScore: number };
  recommendations: string[];
}

const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
const round1 = (x: number): number => Math.round(x * 10) / 10;

export function validateWorld(w: WorldInput): void {
  if (!w || typeof w.name !== "string" || w.name.trim() === "") throw new Error("world.name is required");
  for (const k of ["iceKm", "oceanKm", "tidalHeatMwM2", "distanceAU"] as const) {
    if (typeof w[k] !== "number" || !Number.isFinite(w[k]) || w[k] < 0)
      throw new Error(`world.${k} must be a non-negative number (${w.name})`);
  }
  if (w.distanceAU === 0) throw new Error(`world.distanceAU must be > 0 (${w.name})`);
  for (const k of ["organics", "redox"] as const) {
    if (w[k] !== undefined && (w[k]! < 0 || w[k]! > 1))
      throw new Error(`world.${k} must be between 0 and 1 (${w.name})`);
  }
}

export function scoreWorld(w: WorldInput): ScoredWorld {
  validateWorld(w);
  const salinity = w.salinityGkg ?? 35;
  const organics = w.organics ?? 0.4;
  const redox = w.redox ?? 0.4;
  // Water (30): deep ocean scores most, saturating around 60 km.
  const water = 30 * clamp01(w.oceanKm / 60);
  // Energy (25): tidal heat keeps the ocean liquid and drives chemistry;
  // Earth-like geothermal ~65 mW/m2 is the sweet spot, excess is penalised.
  const energy = 25 * clamp01(1 - Math.abs(Math.log10(Math.max(w.tidalHeatMwM2, 0.1) / 65)) / 2);
  // Chemistry (20): organics + redox gradients, salinity near seawater.
  const saltFit = clamp01(1 - Math.abs(salinity - 35) / 120);
  const chemistry = 20 * (0.4 * organics + 0.4 * redox + 0.2 * saltFit);
  // Access (15): thin ice and plumes make sampling feasible.
  const access = 15 * clamp01(0.75 * clamp01(1 - w.iceKm / 60) + (w.plume ? 0.25 : 0));
  // Stability (10): an ocean that plausibly persists (depth + heat).
  const stability = 10 * clamp01(0.6 * clamp01(w.oceanKm / 40) + 0.4 * clamp01(w.tidalHeatMwM2 / 40));
  const score = round1(water + energy + chemistry + access + stability);
  const band = score >= 75 ? "prime" : score >= 55 ? "promising" : score >= 35 ? "intriguing" : "harsh";
  const notes: string[] = [];
  if (w.plume) notes.push("sample-plume-first");
  if (w.iceKm <= 10) notes.push("melt-probe-feasible");
  if (w.iceKm > 40) notes.push("ice-too-thick-for-probe");
  if (w.tidalHeatMwM2 < 5) notes.push("ocean-may-be-freezing");
  if (organics >= 0.7 && redox >= 0.7) notes.push("strong-chemistry-signals");
  if (w.distanceAU > 20) notes.push("long-signal-delay-autonomy");
  return {
    name: w.name, host: w.host ?? "", score, band,
    parts: { water: round1(water), energy: round1(energy), chemistry: round1(chemistry),
             access: round1(access), stability: round1(stability) },
    oceanVolumeRel: round1(w.oceanKm / 3.7),
    meltDaysAt10m: Math.ceil((w.iceKm * 1000) / 10),
    signalDelayMin: round1(w.distanceAU * 8.3167),
    notes,
  };
}

export function explore(worlds: WorldInput[]): ExploreResult {
  if (!Array.isArray(worlds) || worlds.length === 0) throw new Error("worlds must be a non-empty array");
  const scored = worlds.map(scoreWorld).sort((a, b) => b.score - a.score);
  const easiest = [...scored].sort((a, b) => b.parts.access - a.parts.access)[0];
  const recommendations: string[] = [];
  if (scored[0].band === "prime") recommendations.push("prioritise-top-world");
  if (scored.some((s) => s.notes.includes("sample-plume-first"))) recommendations.push("plume-flythrough-before-landing");
  if (scored.every((s) => s.parts.access < 5)) recommendations.push("invest-in-ice-penetration-tech");
  recommendations.push("confirm-estimates-with-orbiter-data");
  return {
    worlds: scored,
    summary: {
      count: scored.length,
      prime: scored.filter((s) => s.band === "prime").length,
      best: scored[0].name,
      easiestAccess: easiest.name,
      meanScore: round1(scored.reduce((a, s) => a + s.score, 0) / scored.length),
    },
    recommendations,
  };
}

// Fixed fictional-but-plausible demo estimates (reference date 2026-12-18).
// Values are rounded planning estimates inspired by published ranges.
export const DEMO_WORLDS: WorldInput[] = [
  { name: "Europa", host: "Jupiter", iceKm: 20, oceanKm: 100, salinityGkg: 30, tidalHeatMwM2: 50, plume: true, distanceAU: 5.2, surfaceTempK: 102, organics: 0.7, redox: 0.8 },
  { name: "Enceladus", host: "Saturn", iceKm: 5, oceanKm: 40, salinityGkg: 20, tidalHeatMwM2: 80, plume: true, distanceAU: 9.5, surfaceTempK: 75, organics: 0.85, redox: 0.9 },
  { name: "Titan", host: "Saturn", iceKm: 60, oceanKm: 200, salinityGkg: 80, tidalHeatMwM2: 15, plume: false, distanceAU: 9.5, surfaceTempK: 94, organics: 0.95, redox: 0.5 },
  { name: "Ganymede", host: "Jupiter", iceKm: 90, oceanKm: 100, salinityGkg: 40, tidalHeatMwM2: 10, plume: false, distanceAU: 5.2, surfaceTempK: 110, organics: 0.4, redox: 0.4 },
  { name: "Callisto", host: "Jupiter", iceKm: 80, oceanKm: 50, salinityGkg: 25, tidalHeatMwM2: 4, plume: false, distanceAU: 5.2, surfaceTempK: 134, organics: 0.35, redox: 0.3 },
  { name: "Triton", host: "Neptune", iceKm: 30, oceanKm: 60, salinityGkg: 30, tidalHeatMwM2: 12, plume: true, distanceAU: 30.1, surfaceTempK: 38, organics: 0.5, redox: 0.45 },
];

export function demo(): ExploreResult { return explore(DEMO_WORLDS); }

export function formatDemo(r: ExploreResult): string {
  const lines = ["ARA 1497 Ocean Worlds Explorer - demo (fixed estimates, 2026-12-18)"];
  for (const w of r.worlds)
    lines.push(`${w.name.padEnd(11)} score ${String(w.score).padStart(5)}  ${w.band.padEnd(10)} ocean x${w.oceanVolumeRel} Earth-depth  melt ${w.meltDaysAt10m}d  signal ${w.signalDelayMin} min`);
  lines.push(`best: ${r.summary.best} | easiest access: ${r.summary.easiestAccess} | mean score: ${r.summary.meanScore}`);
  lines.push(`recommendations: ${r.recommendations.join(", ")}`);
  return lines.join("\n") + "\n";
}
