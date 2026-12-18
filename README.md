# ARA 1497 · Ocean Worlds Explorer

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1497 Ocean Worlds Explorer demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1497 logo" width="96" align="left">

**A cutaway through the ice: score Europa, Enceladus and other hidden oceans, and plan how a probe would get in.**

ARA 1497 compares icy ocean worlds from estimates you provide — ice-shell thickness, ocean depth, salinity, tidal heat, plumes, distance and chemistry evidence — and returns a transparent 0–100 planning score (water 30, energy 25, chemistry 20, access 15, stability 10), a ranking, melt-probe crossing time and one-way signal delay. The web page shows an interactive ice-shell cutaway: drag the probe through ice, ocean and rock while temperature and pressure estimates update. Everything runs locally, zero dependencies (Node 22+ standard library).

<br clear="left">

![Web interface](assets/print.png)

## What it does

- **Transparent score (0–100)** — five named components, banded prime / promising / intriguing / harsh; no black box.
- **Access planning** — melt-probe days at 10 m/day, plume sampling notes and ice-too-thick warnings.
- **Mission geometry** — one-way signal delay in minutes from distance in AU, ocean depth relative to Earth's.
- **Ice-shell cutaway UI** — layered hero object, world pills, probe-depth slider, ranking table and a score-your-own-world form.
- **Trilingual interface** — complete EN/PT/ES page, English by default, preference saved; READMEs in the three languages.

## Example (deterministic demo)

```text
ARA 1497 Ocean Worlds Explorer - demo (fixed estimates, 2026-12-18)
Europa      score  90.7  prime      ocean x27 Earth-depth  melt 2000d  signal 43.2 min
Enceladus   score  85.4  prime      ocean x10.8 Earth-depth  melt 500d  signal 79 min
Triton      score  73.8  promising  ocean x16.2 Earth-depth  melt 3000d  signal 250.3 min
Titan       score  68.6  promising  ocean x54.1 Earth-depth  melt 6000d  signal 79 min
Ganymede    score  62.1  promising  ocean x27 Earth-depth  melt 9000d  signal 43.2 min
Callisto    score  50.1  intriguing ocean x13.5 Earth-depth  melt 8000d  signal 43.2 min
best: Europa | easiest access: Enceladus | mean score: 71.8
recommendations: prioritise-top-world, plume-flythrough-before-landing, confirm-estimates-with-orbiter-data
```

## Chart

![Generated chart](assets/grafico.svg)

## How to run

```sh
./bin/ara1497 demo
./bin/ara1497 explore exemplo/mundos.json
./bin/ara1497 grafico > assets/grafico.svg
./bin/ara1497 serve   # http://127.0.0.1:14970
```

Requires Node 22+ (native TypeScript type stripping). No install step, no dependencies.

## Local JSON API

| Route | Description |
|---|---|
| `GET /` | Trilingual cutaway page |
| `GET /api/health` | Health check |
| `GET /api/demo` | Demo ranking as JSON |
| `POST /api/explore` | Score worlds: {"worlds":[...]} |

## Tests

```sh
make check   # tests + deterministic chart diff + demo + example
```

Covers scoring, validation, deterministic demo/chart, the three i18n dictionaries (identical keys), README cross-links and the HTTP API.

## Privacy

Everything runs on your machine. The server binds only to `127.0.0.1`, there is no account, no telemetry, no CDN and no external network call. Your inputs never leave the computer.

## Honest limits

Scores are a transparent planning heuristic over rounded, user-supplied estimates — they are **not measurements, not a habitability verdict and not a mission design**. Real ice thickness, ocean chemistry and heat flow carry large uncertainties; confirm with orbiter and lander data from space agencies before drawing conclusions.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
