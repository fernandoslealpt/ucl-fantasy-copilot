// Formas dos ficheiros publicados pelo pipeline (branch data → latest/). Só o que a app usa.

export type Position = 'GK' | 'DEF' | 'MID' | 'FWD';
export type Availability = 'available' | 'doubtful' | 'out' | 'inactive' | 'unknown';
/** Estado detalhado para os ícones: separa castigo, lesão e rotação. */
export type StatusKind = 'available' | 'injuredDoubt' | 'rotation' | 'injuredOut' | 'suspended' | 'notInSquad' | 'unknown';
export type GamedayState = 'upcoming' | 'live' | 'finished';
export type Confidence = 'alta' | 'média' | 'baixa';

export interface SourceStatus {
  status: 'ok' | 'failed' | 'skipped';
  lastSuccess: string | null;
  error?: string;
}

export interface Meta {
  generatedAt: string;
  currentGameday: number | null;
  gamedayState: GamedayState | null;
  deadline: string | null;
  sources: Record<string, SourceStatus>;
  model?: {
    version: string;
    targets: number[];
    backtest: { gameday: number; modelMae: number; baselineMae: number; modelTop20: number; baselineTop20: number }[];
  } | null;
}

export interface GamedayStats {
  goals: number;
  assists: number;
  cleanSheets: number;
  goalsConceded: number;
  saves: number;
  recoveries: number;
  yellowCards: number;
  redCards: number;
  playerOfTheMatch: number;
}

export interface GamedayLine {
  gameday: number;
  points: number;
  minutes: number | null;
  source: 'uefa' | 'tracked' | 'feed';
  stats?: GamedayStats;
  breakdown?: Record<string, number>;
}

export interface Player {
  id: string;
  name: string;
  fullName: string;
  teamId: string;
  teamName: string;
  teamCode: string;
  position: Position;
  price: number;
  selectedPct: number;
  availability: Availability;
  status: { code: string; quality: string; note: string; active: boolean };
  stats: { minutes: number; points: number; goals: number; assists: number; cleanSheets: number; recoveries: number; saves: number };
  form: { lastGameday: number; avgPoints: number };
  history: GamedayLine[];
}

export interface XpComponents {
  appearance: number;
  goals: number;
  assists: number;
  cleanSheet: number;
  recoveries: number;
  saves: number;
  playerOfTheMatch: number;
  conceded: number;
  cards: number;
}

export interface FixtureXp {
  gameday: number;
  opponentId: string;
  opponentName: string;
  home: boolean;
  kickoff: string | null;
  xp: number;
  pPlay: number;
  pStart: number;
  expMinutes: number;
  goalsFor: number;
  goalsAgainst: number;
  pCleanSheet: number;
  components: XpComponents;
  /** sinais da próxima jornada: onze provável/confirmado e lesões (RotoWire), notícias recentes */
  signal?: FixtureSignal;
  /** ausência por lesão detetada nas notícias (modelo ≥ 1.4.0) */
  absence?: 'confirmed' | 'suspected';
}

export interface InjuryEvidence {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

/** Lesão detetada nas notícias com duração (ver pipeline/normalize/injuries.ts). */
export interface Injury {
  playerId: string;
  name: string;
  teamName: string;
  since: string;
  severity: 'long' | 'weeks' | 'days';
  status: 'confirmed' | 'suspected';
  expectedBack: string;
  /** a duração não vem escrita nas notícias: estimada pelo tipo de lesão */
  assumed: boolean;
  outUntilGameday: number | null;
  evidence: InjuryEvidence[];
  basis: string;
}

export interface FixtureSignal {
  lineup: 'start' | 'bench' | null;
  confirmed: boolean;
  tag: 'OUT' | 'QUES' | 'SUS' | null;
  news: 'injury' | 'doubt' | 'return' | null;
}

export interface XpPlayer {
  id: string;
  xp1: number;
  xp3: number;
  xp5: number;
  valuePerM: number;
  confidence: Confidence;
  fixtures: FixtureXp[];
  rates: { goals90: number; assists90: number; recoveries90: number; saves90: number; motmPerApp: number };
  /** amostra desta época (modelo ≥ 1.3.0) */
  sample?: SampleInfo;
}

export interface SampleInfo {
  apps: number;
  points: number;
  bestGameday: number | null;
  bestPoints: number;
  /** pontos do melhor jogo ÷ pontos totais */
  bestShare: number;
  /** só 1 jogo, ou ≥ 50% dos pontos num só jogo */
  spiky: boolean;
  /** fator já aplicado ao xP (ex.: 0,88 = −12%) */
  adjusted?: number;
}

export interface Team {
  id: string;
  name: string;
  code: string;
  logo: string | null;
  coefficient: number | null;
  coefficientRank: number | null;
  record: { played: number; won: number; drawn: number; lost: number; goalsFor: number; goalsAgainst: number; points: number };
  /** próximo jogo da equipa (a jornada diz se ainda falta jogar na jornada em curso) */
  nextMatch?: { gameday: number } | null;
}

export interface TeamFixtureRating {
  gameday: number;
  opponentId: string;
  opponentName: string;
  home: boolean;
  goalsFor: number;
  goalsAgainst: number;
  pCleanSheet: number;
  difficulty: number;
}

export interface TeamRating {
  id: string;
  name: string;
  attack: number;
  defense: number;
  fixtures: TeamFixtureRating[];
}

/** Artigo do site oficial da UEFA (dicas do Fantasy, team news, antevisões): só título, link e data. */
export interface UefaRead {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  kind: 'fantasy' | 'team-news' | 'preview';
}

export type NewsKind = 'injury' | 'doubt' | 'return' | 'other';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  teamId: string;
  teamName: string;
  kind: NewsKind;
  playerIds: string[];
}

/** Jogador com o xP juntado (o que os ecrãs usam). */
export interface Row extends Player {
  xp: XpPlayer | null;
  /** lesão detetada nas notícias (se houver) */
  injury?: Injury | null;
}

export interface Dataset {
  meta: Meta;
  rows: Row[];
  byId: Map<string, Row>;
  teams: Team[];
  teamById: Map<string, Team>;
  ratings: TeamRating[];
  ratingById: Map<string, TeamRating>;
  news: NewsItem[];
  targets: number[];
  injuries: Injury[];
  uefaReads: UefaRead[];
}
