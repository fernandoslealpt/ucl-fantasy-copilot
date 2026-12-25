# UCL Fantasy — atualização de dados

**Gerado:** sexta, 25/12, 06:18 (Lisboa) · **Jornada:** 7 (por jogar) · **Fecho da equipa:** terça, 19/01, 17:45

| Fonte | Estado | Pedidos | Registos | Último sucesso | Erro |
|---|---|---|---|---|---|
| uefaMatches | ✅ ok | 3 | 144 | sexta, 25/12, 06:18 |  |
| uefaFantasy | ❌ falhou | 1 | — | quinta, 24/12, 23:01 | HTTP 403 em https://gaming.uefa.com/en/uclfantasy/services/api/Feed/players?gamedayId=7&language=en |
| uefaCoefficients | ✅ ok | 1 | 415 | sexta, 25/12, 06:18 |  |
| clubElo | ❌ falhou | 2 | — | — | fetch failed (Connect Timeout Error (attempted address: api.clubelo.com:443, timeout: 10000ms)) |

**Totais:** 1177 jogadores · 36 equipas (36 com coeficiente UEFA, 0 com Elo) · 144 jogos
**Verificações:** pontos por jornada vs. feed oficial: 2985/3525 iguais
**Histórico por jornada (oficial UEFA):** 0/1177 jogadores · soma das jornadas = total em 0/0 · pedidos nesta execução: 0
**Plano B (sem histórico oficial):** snapshots J4, J5, J6 · feed —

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
