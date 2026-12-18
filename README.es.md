# ARA 1497 · Ocean Worlds Explorer

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1497 Ocean Worlds Explorer demostración](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1497 logo" width="96" align="left">

**Un corte a través del hielo: puntúa Europa, Encélado y otros océanos ocultos y planifica cómo entraría una sonda.**

ARA 1497 compara mundos oceánicos helados a partir de estimaciones que tú aportas — grosor de la corteza de hielo, profundidad del océano, salinidad, calor de marea, penachos, distancia y evidencias de química — y devuelve una puntuación de planificación transparente de 0 a 100 (agua 30, energía 25, química 20, acceso 15, estabilidad 10), una clasificación, el tiempo de travesía de una sonda de fusión y el retardo de señal de ida. La página muestra un corte interactivo de la corteza: arrastra la sonda por hielo, océano y roca mientras se actualizan temperatura y presión estimadas. Todo local, cero dependencias (biblioteca estándar de Node 22+).

<br clear="left">

![Interfaz web](assets/print.png)

## Qué hace

- **Puntuación transparente (0–100)** — cinco componentes con nombre, niveles excelente / prometedor / intrigante / hostil; sin caja negra.
- **Planificación de acceso** — días de sonda de fusión a 10 m/día, notas de muestreo de penachos y aviso de hielo demasiado grueso.
- **Geometría de la misión** — retardo de señal de ida en minutos desde la distancia en UA y profundidad oceánica relativa a la de la Tierra.
- **UI de corte de la corteza** — objeto héroe en capas, píldoras de mundos, control de profundidad de la sonda, tabla de clasificación y formulario para puntuar tu mundo.
- **Interfaz trilingüe** — página completa EN/PT/ES, inglés por defecto, preferencia guardada; README en los tres idiomas.

## Ejemplo (demo determinista)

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

## Gráfico

![Gráfico generado](assets/grafico.svg)

## Cómo ejecutar

```sh
./bin/ara1497 demo
./bin/ara1497 explore exemplo/mundos.json
./bin/ara1497 grafico > assets/grafico.svg
./bin/ara1497 serve   # http://127.0.0.1:14970
```

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación ni dependencias.

## API JSON local

| Route | Descripción |
|---|---|
| `GET /` | Página trilingüe del corte |
| `GET /api/health` | Comprobación de salud |
| `GET /api/demo` | Clasificación demo en JSON |
| `POST /api/explore` | Puntuar mundos: {"worlds":[...]} |

## Pruebas

```sh
make check   # tests + deterministic chart diff + demo + example
```

Cubre puntuación, validación, demo/gráfico deterministas, los tres diccionarios i18n (claves idénticas), enlaces entre README y la API HTTP.

## Privacidad

Todo se ejecuta en tu máquina. El servidor escucha solo en `127.0.0.1`, sin cuenta, sin telemetría, sin CDN y sin llamadas de red externa. Tus datos nunca salen del ordenador.

## Límites honestos

Las puntuaciones son una heurística de planificación transparente sobre estimaciones redondeadas del usuario: **no son mediciones, ni un veredicto de habitabilidad, ni un diseño de misión**. El grosor real del hielo, la química oceánica y el flujo de calor tienen grandes incertidumbres; confirma con datos de orbitadores y módulos de aterrizaje de las agencias espaciales.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
