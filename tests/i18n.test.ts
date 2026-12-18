import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries have identical key sets", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 25);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en) assert.ok((I18N[lang] as Record<string, string>)[k].length > 0);
});
test("page has selector, saved preference, English default", () => {
  const html = paginaHtml();
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1497-lang")||"en"'));
  assert.ok(html.includes('lang="en"'));
  assert.ok(html.includes("Explorador de Mundos"));
});
test("three READMEs exist and cross-link", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf8");
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(pt.includes("README.md") && es.includes("README.md"));
  for (const r of [en, pt, es]) assert.ok(r.includes("assets/demo.gif") && r.includes("assets/print.png"));
});
