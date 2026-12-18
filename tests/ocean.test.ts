import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, explore, scoreWorld, DEMO_WORLDS } from "../src/ocean.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo ranks six worlds, Enceladus or Europa on top", () => {
  const r = demo();
  assert.equal(r.worlds.length, 6);
  assert.ok(["Enceladus", "Europa"].includes(r.summary.best!));
  assert.equal(r.summary.easiestAccess, "Enceladus");
  for (let i = 1; i < r.worlds.length; i++) assert.ok(r.worlds[i - 1].score >= r.worlds[i].score);
});
test("thin ice + plume beats thick ice on access", () => {
  const thin = scoreWorld({ name: "A", iceKm: 3, oceanKm: 50, tidalHeatMwM2: 60, plume: true, distanceAU: 5 });
  const thick = scoreWorld({ name: "B", iceKm: 90, oceanKm: 50, tidalHeatMwM2: 60, plume: false, distanceAU: 5 });
  assert.ok(thin.parts.access > thick.parts.access);
  assert.ok(thin.notes.includes("sample-plume-first"));
  assert.ok(thick.notes.includes("ice-too-thick-for-probe"));
});
test("melt days and signal delay are computed", () => {
  const w = scoreWorld({ name: "X", iceKm: 20, oceanKm: 10, tidalHeatMwM2: 10, distanceAU: 5.2 });
  assert.equal(w.meltDaysAt10m, 2000);
  assert.ok(Math.abs(w.signalDelayMin - 43.2) < 0.2);
});
test("validation rejects bad input", () => {
  assert.throws(() => scoreWorld({ name: "", iceKm: 1, oceanKm: 1, tidalHeatMwM2: 1, distanceAU: 1 }));
  assert.throws(() => scoreWorld({ name: "X", iceKm: -1, oceanKm: 1, tidalHeatMwM2: 1, distanceAU: 1 }));
  assert.throws(() => explore([]));
  assert.throws(() => scoreWorld({ name: "X", iceKm: 1, oceanKm: 1, tidalHeatMwM2: 1, distanceAU: 1, organics: 2 }));
});
test("scores stay within 0..100 and demo data is fixed", () => {
  for (const w of DEMO_WORLDS) { const s = scoreWorld(w); assert.ok(s.score >= 0 && s.score <= 100); }
  assert.equal(JSON.stringify(demo()), JSON.stringify(demo()));
});
test("grafico is deterministic SVG with all worlds", () => {
  const a = graficoSvg();
  assert.equal(a, graficoSvg());
  assert.ok(a.startsWith("<svg"));
  for (const w of DEMO_WORLDS) assert.ok(a.includes(w.name));
});
