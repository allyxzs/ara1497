import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import type { Server } from "node:http";

let server: Server; let base = "";
before(async () => { server = criarServidor(); await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const a = server.address() as { port: number }; base = `http://127.0.0.1:${a.port}`; });
after(() => server.close());

test("health endpoint", async () => {
  const r = await (await fetch(base + "/api/health")).json() as any;
  assert.deepEqual(r, { ok: true, agente: "ara1497", porta: 14970 });
});
test("demo + page + explore POST", async () => {
  const d = await (await fetch(base + "/api/demo")).json() as any;
  assert.equal(d.worlds.length, 6);
  const html = await (await fetch(base + "/")).text();
  assert.ok(html.includes("Ocean Worlds Explorer"));
  const r = await fetch(base + "/api/explore", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ worlds: [{ name: "Testia", iceKm: 8, oceanKm: 60, tidalHeatMwM2: 55, distanceAU: 6, plume: true }] }) });
  const j = await r.json() as any;
  assert.equal(j.worlds[0].name, "Testia");
  const bad = await fetch(base + "/api/explore", { method: "POST", body: "{}" });
  assert.equal(bad.status, 400);
});
