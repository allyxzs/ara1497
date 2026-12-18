// Local-only HTTP server (127.0.0.1), zero dependencies.
import { createServer, type Server } from "node:http";
import { demo, explore, type WorldInput } from "./ocean.ts";
import { paginaHtml } from "./pagina.ts";

export const PORT = 14970;

function json(res: import("node:http").ServerResponse, code: number, obj: unknown): void {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
  res.end(body);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1497", porta: PORT });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && url.pathname === "/api/explore") {
      let data = "";
      req.on("data", (c) => { data += c; if (data.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(data) as { worlds?: WorldInput[] };
          json(res, 200, explore(parsed.worlds ?? []));
        } catch (e) { json(res, 400, { error: String((e as Error).message ?? e) }); }
      });
    } else json(res, 404, { error: "not found" });
  });
}

export function serve(port = PORT): Server {
  const s = criarServidor();
  s.listen(port, "127.0.0.1", () => console.log(`ARA 1497 Ocean Worlds Explorer at http://127.0.0.1:${port}`));
  return s;
}
