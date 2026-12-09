# UCL Fantasy — atualização de dados

**Gerado:** quarta, 09/12, 21:14 (Lisboa) · **Jornada:** 6 (a decorrer) · **Fecho da equipa:** terça, 08/12, 17:45

| Fonte | Estado | Pedidos | Registos | Último sucesso | Erro |
|---|---|---|---|---|---|
| uefaMatches | ✅ ok | 3 | 144 | quarta, 09/12, 21:14 |  |
| uefaFantasy | ✅ ok | 1 | 1177 | quarta, 09/12, 21:14 |  |
| uefaPlayerHistory | ✅ ok | 0 | 0 | quarta, 09/12, 21:14 |  |
| uefaPrevSeason | ✅ ok | 0 | 1177 | quarta, 09/12, 21:14 |  |
| uefaCoefficients | ✅ ok | 1 | 415 | quarta, 09/12, 21:14 |  |
| clubElo | ❌ falhou | 2 | — | — | fetch failed (Connect Timeout Error (attempted address: api.clubelo.com:443, timeout: 10000ms)) |
| googleNews | ✅ ok | 36 | 277 | quarta, 09/12, 21:14 |  |
| uefaReads | ✅ ok | 1 | 12 | quarta, 09/12, 21:14 |  |
| rotowire | ✅ ok | 1 | 0 | quarta, 09/12, 21:14 |  |

**Totais:** 1177 jogadores · 36 equipas (36 com coeficiente UEFA, 0 com Elo) · 144 jogos
**Verificações:** pontos por jornada vs. feed oficial: 3065/3525 iguais · jogos do feed fantasy na API UEFA: 18/18
**Histórico por jornada (oficial UEFA):** 1177/1177 jogadores · soma das jornadas = total em 1177/1177 · pedidos nesta execução: 0
**Plano B (sem histórico oficial):** snapshots J4, J5, J6 · feed —

## Avisos

- Pontos por jornada: 460/3525 diferem do valor oficial do feed

## Modelo xP v1.4.0 — próximas jornadas J6, J7, J8

**Teste nas jornadas jogadas** (previsão feita só com dados anteriores):

| Jornada | Erro médio modelo | Erro médio baseline | Pts reais top 20 modelo | Pts reais top 20 baseline |
|---|---|---|---|---|
| J1 | 1.92 | 1.98 | 6.65 | 5.05 |
| J2 | 2.02 | 2.23 | 4.25 | 2.6 |
| J3 | 1.95 | 2.1 | 6.1 | 4.4 |
| J4 | 2.05 | 2.19 | 6 | 4.35 |
| J5 | 1.94 | 2.04 | 4.65 | 3.25 |

**Top 20 xP — J6**

| # | Jogador | Equipa | Pos | €M | xP J | xP 3J | xP/€M | P(titular) | Adversário | Confiança |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | S. Mouriño | Villarreal | DEF | 4.3 | 6.0 | 14.1 | 3.29 | 93% | vs Sabah | alta |
| 2 | Bruno Fernandes | Man Utd | MID | 9.0 | 6.0 | 16.8 | 1.87 | 86% | vs Leipzig | alta |
| 3 | Isco | Real Betis | MID | 6.8 | 5.7 | 13.6 | 2.00 | 70% | vs Como | média |
| 4 | M. Greenwood | Fenerbahçe | MID | 7.5 | 5.4 | 14.6 | 1.95 | 94% | @ LASK | alta |
| 5 | K. Mbappé | Real Madrid | FWD | 11.1 | 5.3 | 22.3 | 2.01 | 95% | @ Arsenal | alta |
| 6 | S. McTominay | Napoli | MID | 7.5 | 5.2 | 18.4 | 2.45 | 97% | vs Club Brugge | alta |
| 7 | N. Tresoldi | Club Brugge | FWD | 7.3 | 5.1 | 15.9 | 2.18 | 89% | @ Napoli | alta |
| 8 | S. Brunstad Fet | Bodø/Glimt | MID | 5.3 | 5.1 | 13.0 | 2.45 | 92% | @ Lens | alta |
| 9 | A. Gordon | Barcelona | MID | 8.0 | 5.0 | 15.8 | 1.97 | 74% | vs Man City | média |
| 10 | Raphinha | Barcelona | MID | 9.6 | 5.0 | 15.7 | 1.64 | 67% | vs Man City | média |
| 11 | Fermín López | Barcelona | MID | 7.0 | 5.0 | 15.6 | 2.23 | 87% | vs Man City | alta |
| 12 | Vitinha | Paris | MID | 7.7 | 4.9 | 16.7 | 2.17 | 99% | @ Aston Villa | alta |
| 13 | A. Grimaldo | Atleti | DEF | 5.5 | 4.9 | 15.5 | 2.82 | 92% | @ PSV | alta |
| 14 | Z. Tripić | Viking | MID | 5.8 | 4.9 | 13.5 | 2.33 | 82% | vs Feyenoord | alta |
| 15 | L. Karl | Bayern München | MID | 5.9 | 4.9 | 12.9 | 2.19 | 66% | vs Slavia Praha | média |
| 16 | F. Sjøvold | Bodø/Glimt | DEF | 4.8 | 4.8 | 12.4 | 2.59 | 97% | @ Lens | alta |
| 17 | R. Ljubičić | LASK | MID | 5.7 | 4.8 | 13.3 | 2.34 | 74% | vs Fenerbahçe | média |
| 18 | Carlos Forbs | Club Brugge | MID | 6.4 | 4.8 | 14.9 | 2.33 | 93% | @ Napoli | alta |
| 19 | A. Brown | Fenerbahçe | DEF | 4.6 | 4.7 | 12.7 | 2.76 | 77% | @ LASK | média |
| 20 | Ayoze Pérez | Villarreal | FWD | 6.0 | 4.7 | 11.3 | 1.88 | 60% | vs Sabah | média |

## Top 15 por pontos

| # | Jogador | Equipa | Pos | €M | Pts | Últ. J | Min | % sel. | Estado | Próximo jogo |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | K. Mbappé | Real Madrid | FWD | 11.1 | 48 | 16 (J5) | 447 | 61 | disponível | J6 @ Arsenal · quarta, 09/12, 20:00 |
| 2 | M. Hermoso | Roma | DEF | 4.7 | 48 | 11 (J6) | 504 | 5 | disponível | J6 vs Sporting CP · terça, 08/12, 20:00 |
| 3 | N. Paz | Como | MID | 7.2 | 45 | 2 (J5) | 408 | 30 | disponível | J6 @ Real Betis · quarta, 09/12, 17:45 |
| 4 | N. Tresoldi | Club Brugge | FWD | 7.3 | 44 | 7 (J6) | 516 | 4 | disponível | J6 @ Napoli · terça, 08/12, 20:00 |
| 5 | Bruno Fernandes | Man Utd | MID | 9.0 | 43 | 2 (J6) | 504 | 14 | disponível | J6 vs Leipzig · terça, 08/12, 20:00 |
| 6 | A. Batrakov | Galatasaray | MID | 4.8 | 42 | 8 (J6) | 436 | 4 | disponível | J6 @ AEK Athens · terça, 08/12, 20:00 |
| 7 | Carlos Augusto | Inter | DEF | 4.4 | 42 | 8 (J5) | 353 | 7 | fora | J6 @ B. Dortmund · quarta, 09/12, 20:00 |
| 8 | L. Yamal | Barcelona | MID | 10.2 | 41 | 8 (J4) | 360 | 29 | fora | J6 vs Man City · terça, 08/12, 20:00 |
| 9 | Raphinha | Barcelona | MID | 9.6 | 41 | 7 (J6) | 306 | 47 | disponível | J6 vs Man City · terça, 08/12, 20:00 |
| 10 | Vitinha | Paris | MID | 7.7 | 41 | 5 (J6) | 524 | 21 | disponível | J6 @ Aston Villa · terça, 08/12, 20:00 |
| 11 | Fabián Ruiz | Paris | MID | 7.0 | 40 | 3 (J5) | 444 | 4 | fora | J6 @ Aston Villa · terça, 08/12, 20:00 |
| 12 | H. Kane | Bayern München | FWD | 11.2 | 39 | 5 (J4) | 360 | 28 | fora | J6 vs Slavia Praha · terça, 08/12, 20:00 |
| 13 | L. Suárez | Sporting CP | FWD | 7.4 | 39 | 2 (J6) | 510 | 12 | disponível | J6 @ Roma · terça, 08/12, 20:00 |
| 14 | T. Douvikas | Como | FWD | 6.8 | 39 | 2 (J5) | 336 | 9 | disponível | J6 @ Real Betis · quarta, 09/12, 17:45 |
| 15 | Carlos Forbs | Club Brugge | MID | 6.4 | 39 | 6 (J6) | 529 | 2 | disponível | J6 @ Napoli · terça, 08/12, 20:00 |

## Equipas mais fortes (top 10)

| Equipa | Coef. UEFA (rank) | Elo | V-E-D | Golos | Próximo jogo |
|---|---|---|---|---|---|
| Bayern München | 133.5 (#1) | — | 2-2-2 | 16:12 | J7 @ Man Utd |
| Arsenal | 133 (#2) | — | 3-2-0 | 9:4 | J6 vs Real Madrid |
| Real Madrid | 130.5 (#3) | — | 5-0-0 | 18:8 | J6 @ Arsenal |
| Paris | 129 (#4) | — | 4-2-0 | 23:8 | J7 @ Como |
| Inter | 121 (#5) | — | 3-0-2 | 10:6 | J6 @ B. Dortmund |
| Barcelona | 114.25 (#6) | — | 5-0-1 | 20:8 | J7 @ Sporting CP |
| Man City | 111.5 (#7) | — | 3-1-2 | 15:11 | J7 @ Lens |
| Liverpool | 111 (#8) | — | 4-0-1 | 17:10 | J6 vs Porto |
| B. Dortmund | 103.75 (#9) | — | 3-1-1 | 8:6 | J6 vs Inter |
| Atleti | 96.75 (#11) | — | 2-1-2 | 6:5 | J6 @ PSV |

<details><summary>Valores de estado no feed</summary>

- 859 × pStatus=∅ · qStatus=∅ · trained=In contention to start next game
- 125 × pStatus=NIS · qStatus=∅ · trained=∅
- 96 × pStatus=I · qStatus=∅ · trained=Unlikely to start next game
- 52 × pStatus=∅ · qStatus=∅ · trained=∅
- 28 × pStatus=D · qStatus=∅ · trained=In contention to start next game
- 16 × pStatus=∅ · qStatus=∅ · trained=Unlikely to start next game
- 1 × pStatus=U · qStatus=∅ · trained=Unlikely to start next game

</details>
