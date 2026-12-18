#!/usr/bin/env node
// CLI: demo | explore <file.json> | grafico | serve | --version
import { readFileSync } from "node:fs";
import { demo, explore, formatDemo, type WorldInput } from "./ocean.ts";
import { graficoSvg } from "./grafico.ts";
import { serve, PORT } from "./servidor.ts";

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1497 1.0.0");
  else if (cmd === "demo") process.stdout.write(formatDemo(demo()));
  else if (cmd === "explore") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1497 explore <worlds.json>"); process.exit(2); }
    const parsed = JSON.parse(readFileSync(file, "utf8")) as { worlds?: WorldInput[] } | WorldInput[];
    const worlds = Array.isArray(parsed) ? parsed : parsed.worlds ?? [];
    console.log(JSON.stringify(explore(worlds), null, 2));
  }
  else if (cmd === "grafico") process.stdout.write(graficoSvg());
  else if (cmd === "serve") serve(Number(process.env.PORT ?? PORT));
  else { console.error(`unknown command: ${cmd}`); process.exit(2); }
} catch (e) { console.error(String((e as Error).message ?? e)); process.exit(1); }
