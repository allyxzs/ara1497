# ARA 1497 · Ocean Worlds Explorer

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1497 Ocean Worlds Explorer demonstração](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1497 logo" width="96" align="left">

**Um corte através do gelo: pontue Europa, Encélado e outros oceanos escondidos e planeje como uma sonda entraria.**

O ARA 1497 compara mundos oceânicos gelados a partir de estimativas que você fornece — espessura da crosta de gelo, profundidade do oceano, salinidade, calor de maré, plumas, distância e evidências de química — e devolve uma pontuação de planejamento transparente de 0 a 100 (água 30, energia 25, química 20, acesso 15, estabilidade 10), um ranking, o tempo de travessia de uma sonda de fusão e o atraso de sinal de ida. A página mostra um corte interativo da crosta: arraste a sonda pelo gelo, oceano e rocha enquanto temperatura e pressão estimadas atualizam. Tudo local, zero dependências (biblioteca padrão do Node 22+).

<br clear="left">

![Interface web](assets/print.png)

## O que faz

- **Pontuação transparente (0–100)** — cinco componentes nomeados, faixas excelente / promissor / intrigante / hostil; sem caixa-preta.
- **Planejamento de acesso** — dias de sonda de fusão a 10 m/dia, notas de amostragem de plumas e alerta de gelo espesso demais.
- **Geometria da missão** — atraso de sinal de ida em minutos a partir da distância em UA e profundidade do oceano relativa à da Terra.
- **UI de corte da crosta** — objeto-herói em camadas, pílulas de mundos, controle de profundidade da sonda, tabela de ranking e formulário para pontuar seu mundo.
- **Interface trilíngue** — página completa EN/PT/ES, inglês padrão, preferência salva; READMEs nos três idiomas.

## Exemplo (demo determinística)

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

![Gráfico gerado](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1497 demo
./bin/ara1497 explore exemplo/mundos.json
./bin/ara1497 grafico > assets/grafico.svg
./bin/ara1497 serve   # http://127.0.0.1:14970
```

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação, sem dependências.

## API JSON local

| Route | Descrição |
|---|---|
| `GET /` | Página trilíngue do corte |
| `GET /api/health` | Verificação de saúde |
| `GET /api/demo` | Ranking da demo em JSON |
| `POST /api/explore` | Pontuar mundos: {"worlds":[...]} |

## Testes

```sh
make check   # tests + deterministic chart diff + demo + example
```

Cobre pontuação, validação, demo/gráfico determinísticos, os três dicionários i18n (chaves idênticas), links entre READMEs e a API HTTP.

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em `127.0.0.1`, sem conta, sem telemetria, sem CDN e sem chamadas de rede externa. Seus dados nunca saem do computador.

## Limites honestos

As pontuações são uma heurística de planejamento transparente sobre estimativas arredondadas fornecidas pelo usuário — **não são medições, nem veredito de habitabilidade, nem projeto de missão**. Espessura real do gelo, química do oceano e fluxo de calor têm incertezas grandes; confirme com dados de orbitadores e pousadores das agências espaciais antes de concluir.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
