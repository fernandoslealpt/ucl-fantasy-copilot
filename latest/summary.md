# UCL Fantasy — atualização de dados

**Gerado:** domingo, 13/12, 06:28 (Lisboa) · **Jornada:** 7 (por jogar) · **Fecho da equipa:** terça, 19/01, 17:45

| Fonte | Estado | Pedidos | Registos | Último sucesso | Erro |
|---|---|---|---|---|---|
| uefaMatches | ✅ ok | 3 | 144 | domingo, 13/12, 06:28 |  |
| uefaFantasy | ✅ ok | 1 | 1177 | domingo, 13/12, 06:28 |  |
| uefaPlayerHistory | ✅ ok | 0 | 0 | domingo, 13/12, 06:28 |  |
| uefaPrevSeason | ✅ ok | 0 | 1177 | domingo, 13/12, 06:28 |  |
| uefaCoefficients | ✅ ok | 1 | 415 | domingo, 13/12, 06:28 |  |
| clubElo | ❌ falhou | 2 | — | — | fetch failed (Connect Timeout Error (attempted address: api.clubelo.com:443, timeout: 10000ms)) |
| googleNews | ✅ ok | 36 | 278 | domingo, 13/12, 06:28 |  |
| uefaReads | ✅ ok | 1 | 12 | domingo, 13/12, 06:28 |  |
| rotowire | ✅ ok | 1 | 0 | domingo, 13/12, 06:28 |  |

**Totais:** 1177 jogadores · 36 equipas (36 com coeficiente UEFA, 0 com Elo) · 144 jogos
**Verificações:** pontos por jornada vs. feed oficial: 2985/3525 iguais · jogos do feed fantasy na API UEFA: 18/18
**Histórico por jornada (oficial UEFA):** 1177/1177 jogadores · soma das jornadas = total em 1174/1177 · pedidos nesta execução: 0
**Plano B (sem histórico oficial):** snapshots J4, J5, J6 · feed —

## Avisos

- Pontos por jornada: 540/3525 diferem do valor oficial do feed
- Histórico oficial: 3 jogadores cuja soma por jornada ≠ total

## Modelo xP v1.4.0 — próximas jornadas J7, J8

**Teste nas jornadas jogadas** (previsão feita só com dados anteriores):

| Jornada | Erro médio modelo | Erro médio baseline | Pts reais top 20 modelo | Pts reais top 20 baseline |
|---|---|---|---|---|
| J1 | 1.93 | 1.98 | 6.65 | 5.05 |
| J2 | 2.02 | 2.23 | 4.25 | 2.55 |
| J3 | 1.95 | 2.1 | 6.7 | 4.4 |
| J4 | 2.04 | 2.19 | 6.15 | 4.45 |
| J5 | 1.93 | 2.04 | 4.65 | 3.55 |
| J6 | 2.01 | 2.13 | 4.55 | 3.95 |

**Top 20 xP — J7**

| # | Jogador | Equipa | Pos | €M | xP J | xP 3J | xP/€M | P(titular) | Adversário | Confiança |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | K. Mbappé | Real Madrid | FWD | 11.2 | 10.8 | 17.4 | 1.55 | 95% | vs LASK | alta |
| 2 | E. Haaland | Man City | FWD | 11.2 | 6.9 | 12.2 | 1.09 | 92% | @ Lens | alta |
| 3 | F. Valverde | Real Madrid | MID | 7.2 | 6.4 | 11.1 | 1.54 | 87% | vs LASK | alta |
| 4 | Y. Diomande | Real Madrid | MID | 7.5 | 6.4 | 10.8 | 1.44 | 75% | vs LASK | média |
| 5 | Arda Güler | Real Madrid | MID | 6.6 | 6.2 | 10.4 | 1.58 | 85% | vs LASK | alta |
| 6 | M. Greenwood | Fenerbahçe | MID | 7.5 | 5.9 | 10.1 | 1.34 | 94% | vs Villarreal | alta |
| 7 | S. McTominay | Napoli | MID | 7.5 | 5.7 | 11.8 | 1.57 | 97% | @ Sabah | alta |
| 8 | Vitinha | Paris | MID | 7.7 | 5.7 | 11.6 | 1.51 | 99% | @ Como | alta |
| 9 | A. Batrakov | Galatasaray | MID | 4.9 | 5.7 | 9.5 | 1.94 | 73% | vs Feyenoord | média |
| 10 | A. Grimaldo | Atleti | DEF | 5.6 | 5.5 | 11.6 | 2.07 | 94% | @ Bodø/Glimt | alta |
| 11 | Jude Bellingham | Real Madrid | MID | 8.6 | 5.5 | 9.3 | 1.08 | 73% | vs LASK | média |
| 12 | Alexsandro | Lille | DEF | 4.7 | 5.3 | 8.9 | 1.90 | 75% | vs S. Bratislava | média |
| 13 | M. Hermoso | Roma | DEF | 4.9 | 5.2 | 10.4 | 2.11 | 78% | @ AEK Athens | média |
| 14 | W. Pacho | Paris | DEF | 6.0 | 5.1 | 10.7 | 1.78 | 98% | @ Como | alta |
| 15 | N. Tresoldi | Club Brugge | FWD | 7.3 | 5.1 | 11.0 | 1.51 | 89% | @ Stuttgart | alta |
| 16 | A. Ueda | Lille | FWD | 6.9 | 5.1 | 8.4 | 1.22 | 68% | vs S. Bratislava | média |
| 17 | E. Fernández | Man City | MID | 7.5 | 5.1 | 9.4 | 1.25 | 89% | @ Lens | alta |
| 18 | Bruno Fernandes | Man Utd | MID | 9.1 | 5.1 | 10.3 | 1.14 | 87% | vs Bayern München | alta |
| 19 | D. Sánchez | Galatasaray | DEF | 4.8 | 5.0 | 8.1 | 1.68 | 97% | vs Feyenoord | alta |
| 20 | D. Malen | Roma | FWD | 6.9 | 4.9 | 9.7 | 1.40 | 63% | @ AEK Athens | média |

## Top 15 por pontos

| # | Jogador | Equipa | Pos | €M | Pts | Últ. J | Min | % sel. | Estado | Próximo jogo |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | K. Mbappé | Real Madrid | FWD | 11.2 | 61 | 13 (J6) | 537 | 62 | disponível | J7 vs LASK · terça, 19/01, 20:00 |
| 2 | N. Paz | Como | MID | 7.2 | 51 | 6 (J6) | 498 | 30 | disponível | J7 vs Paris · quarta, 20/01, 20:00 |
| 3 | M. Hermoso | Roma | DEF | 4.9 | 48 | 11 (J6) | 504 | 5 | disponível | J7 @ AEK Athens · terça, 19/01, 20:00 |
| 4 | N. Tresoldi | Club Brugge | FWD | 7.3 | 44 | 7 (J6) | 516 | 5 | disponível | J7 @ Stuttgart · terça, 19/01, 20:00 |
| 5 | F. Thauvin | Lens | MID | 6.7 | 44 | 22 (J6) | 461 | 1 | disponível | J7 vs Man City · quarta, 20/01, 20:00 |
| 6 | J. Ramón | Como | DEF | 4.4 | 44 | 8 (J6) | 540 | 6 | disponível | J7 vs Paris · quarta, 20/01, 20:00 |
| 7 | Bruno Fernandes | Man Utd | MID | 9.1 | 43 | 2 (J6) | 504 | 13 | disponível | J7 vs Bayern München · quarta, 20/01, 20:00 |
| 8 | A. Batrakov | Galatasaray | MID | 4.9 | 42 | 8 (J6) | 436 | 4 | disponível | J7 vs Feyenoord · terça, 19/01, 17:45 |
| 9 | Carlos Augusto | Inter | DEF | 4.5 | 42 | 8 (J5) | 353 | 7 | fora | J7 vs Liverpool · terça, 19/01, 20:00 |
| 10 | L. Yamal | Barcelona | MID | 10.2 | 41 | 8 (J4) | 360 | 29 | fora | J7 @ Sporting CP · quarta, 20/01, 20:00 |
| 11 | Raphinha | Barcelona | MID | 9.7 | 41 | 7 (J6) | 306 | 47 | disponível | J7 @ Sporting CP · quarta, 20/01, 20:00 |
| 12 | Vitinha | Paris | MID | 7.7 | 41 | 5 (J6) | 524 | 21 | disponível | J7 @ Como · quarta, 20/01, 20:00 |
| 13 | M. Greenwood | Fenerbahçe | MID | 7.5 | 40 | 11 (J6) | 495 | 4 | disponível | J7 vs Villarreal · quarta, 20/01, 17:45 |
| 14 | Fabián Ruiz | Paris | MID | 7.1 | 40 | 3 (J5) | 444 | 3 | fora | J7 @ Como · quarta, 20/01, 20:00 |
| 15 | T. Douvikas | Como | FWD | 6.9 | 40 | 1 (J6) | 366 | 9 | disponível | J7 vs Paris · quarta, 20/01, 20:00 |

## Equipas mais fortes (top 10)

| Equipa | Coef. UEFA (rank) | Elo | V-E-D | Golos | Próximo jogo |
|---|---|---|---|---|---|
| Bayern München | 133.5 (#1) | — | 2-2-2 | 16:12 | J7 @ Man Utd |
| Arsenal | 133 (#2) | — | 3-2-1 | 11:8 | J7 @ Real Betis |
| Real Madrid | 132.5 (#3) | — | 6-0-0 | 22:10 | J7 vs LASK |
| Paris | 129 (#4) | — | 4-2-0 | 23:8 | J7 @ Como |
| Inter | 121 (#5) | — | 3-0-3 | 11:8 | J7 vs Liverpool |
| Barcelona | 114.25 (#6) | — | 5-0-1 | 20:8 | J7 @ Sporting CP |
| Man City | 111.5 (#7) | — | 3-1-2 | 15:11 | J7 @ Lens |
| Liverpool | 111 (#8) | — | 4-0-2 | 18:12 | J7 @ Inter |
| B. Dortmund | 105.75 (#9) | — | 4-1-1 | 10:7 | J7 @ Aston Villa |
| Atleti | 97.75 (#11) | — | 2-2-2 | 7:6 | J7 @ Bodø/Glimt |

<details><summary>Valores de estado no feed</summary>

- 882 × pStatus=∅ · qStatus=∅ · trained=In contention to start next game
- 125 × pStatus=NIS · qStatus=∅ · trained=∅
- 95 × pStatus=I · qStatus=∅ · trained=Unlikely to start next game
- 52 × pStatus=∅ · qStatus=∅ · trained=∅
- 15 × pStatus=∅ · qStatus=∅ · trained=Unlikely to start next game
- 7 × pStatus=D · qStatus=∅ · trained=In contention to start next game
- 1 × pStatus=U · qStatus=∅ · trained=Unlikely to start next game

</details>
