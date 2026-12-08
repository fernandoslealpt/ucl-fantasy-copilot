import type { ReactNode } from 'react';
import { useI18n } from '../i18n';
import type { Dataset, FixtureXp, Player, Row, FixtureSignal, StatusKind } from '../types';
import { statusKind } from '../status';

/** Código oficial da equipa (ex.: BVB); se não existir, as 3 primeiras letras. */
export function teamCode(data: Dataset, id: string, name: string): string {
  return data.teamById.get(id)?.code || name.slice(0, 3).toUpperCase();
}

/** Ícone de estado (SVG próprio). A cor vem de `currentColor` (classe status-<kind>). */
export function StatusIcon({ kind }: { kind: StatusKind }) {
  const box = { className: 'status-icon', viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false } as const;
  switch (kind) {
    case 'injuredOut':
    case 'injuredDoubt':
      // kit de primeiros socorros
      return (
        <svg {...box}>
          <path d="M9 5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v1" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="2" y="5.5" width="20" height="15" rx="3" fill="currentColor" />
          <path d="M10.4 8.5h3.2v3h3v3.2h-3v3h-3.2v-3h-3v-3.2h3z" fill="#fff" />
        </svg>
      );
    case 'suspended':
      // cartão vermelho
      return (
        <svg {...box}>
          <rect x="6" y="2.5" width="12" height="17" rx="2" transform="rotate(12 12 11)" fill="currentColor" stroke="rgb(0 0 0 / 0.18)" />
        </svg>
      );
    case 'rotation':
      return (
        <svg {...box}>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path d="M7.5 10.5a5 5 0 0 1 8.6-2.2M16.5 13.5a5 5 0 0 1-8.6 2.2M16.8 5.6v3.2h-3.2M7.2 18.4v-3.2h3.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'notInSquad':
      return (
        <svg {...box}>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path d="M7 12h10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'unknown':
      return (
        <svg {...box}>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2.9-1.2 1.8v.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="17.6" r="1.3" fill="#fff" />
        </svg>
      );
    default:
      return (
        <svg {...box}>
          <circle cx="12" cy="12" r="6" fill="currentColor" />
        </svg>
      );
  }
}

/** Estado do jogador: cartão vermelho = castigo, kit vermelho = lesão (fora), kit amarelo = dúvida por lesão, setas = rotação. */
export function StatusMark({ p, label = false }: { p: Pick<Player, 'availability' | 'status'>; label?: boolean }) {
  const { d } = useI18n();
  const kind = statusKind(p);
  const text = d.statusKind[kind];
  return (
    <span className={`status status-${kind}`} title={text}>
      <StatusIcon kind={kind} />
      {label ? <span>{text}</span> : <span className="sr-only">{text}</span>}
    </span>
  );
}

export function Difficulty({ n, children }: { n: number; children: ReactNode }) {
  return <span className={`diff diff-${n}`}>{children}</span>;
}

export function Opponent({ f, code }: { f: FixtureXp | undefined; code?: string }) {
  const { t } = useI18n();
  if (!f) return <span className="muted">—</span>;
  const name = code ?? f.opponentName;
  return (
    <span>
      {name} <span className="muted">({f.home ? t('home') : t('away')})</span>
    </span>
  );
}

export function useAgo() {
  const { t } = useI18n();
  return (iso: string | null, now = Date.now()) => {
    if (!iso) return '—';
    const m = Math.max(0, Math.round((now - Date.parse(iso)) / 60_000));
    if (m < 60) return `${m} ${t('min')}`;
    const h = Math.floor(m / 60);
    if (h < 48) return `${h} ${t('h')}`;
    return `${Math.floor(h / 24)} ${t('d')}`;
  };
}

export function pct(x: number | undefined): string {
  return x == null ? '—' : `${Math.round(x * 100)}%`;
}

/** Notas de estado da UEFA (em inglês) traduzidas quando conhecidas. */
export function useNote() {
  const { d } = useI18n();
  return (note: string) => d.notes[note] ?? note;
}

/** Texto curto para os sinais da próxima jornada ("no onze provável", "lesionado", …); null se não há. */
export function useSignalText() {
  const { t } = useI18n();
  return (s: FixtureSignal | undefined): string | null => {
    if (!s) return null;
    const parts: string[] = [];
    if (s.lineup === 'start') parts.push(t(s.confirmed ? 'sigStartConf' : 'sigStart'));
    if (s.lineup === 'bench') parts.push(t(s.confirmed ? 'sigBenchConf' : 'sigBench'));
    if (s.tag === 'OUT') parts.push(t('sigOut'));
    if (s.tag === 'SUS') parts.push(t('sigSus'));
    if (s.tag === 'QUES') parts.push(t('sigQues'));
    if (!s.lineup && !s.tag && s.news === 'injury') parts.push(t('sigNewsInjury'));
    if (!s.lineup && !s.tag && s.news === 'doubt') parts.push(t('sigNewsDoubt'));
    return parts.length ? parts.join(', ') : null;
  };
}

export function surnameOf(r: Pick<Row, 'name'>): string {
  const parts = r.name.split(' ');
  return parts.length > 1 && parts[0]!.endsWith('.') ? parts.slice(1).join(' ') : r.name;
}
