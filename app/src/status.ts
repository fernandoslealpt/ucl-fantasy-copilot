import type { Player, StatusKind } from './types';

/**
 * Estado detalhado a partir dos campos da UEFA (código: S = castigo, I = lesão, D = dúvida, NIS = não convocado).
 * Uma lesão confirmada pelas notícias já chega aqui como `out` (ver data.ts) e conta como lesão.
 */
export function statusKind(p: Pick<Player, 'availability' | 'status'>): StatusKind {
  const code = p.status.code.toUpperCase();
  switch (p.availability) {
    case 'out':
      return code === 'S' ? 'suspended' : 'injuredOut';
    case 'doubtful':
      if (code === 'D' || code === 'I') return 'injuredDoubt';
      return /unlikely to start/i.test(p.status.note) ? 'rotation' : 'injuredDoubt';
    case 'inactive':
      return 'notInSquad';
    case 'unknown':
      return 'unknown';
    default:
      return 'available';
  }
}

/** "Só disponíveis": só quem está verde (sem dúvidas, lesões, castigos ou não convocados). */
export function isStrictlyAvailable(p: Pick<Player, 'availability'>): boolean {
  return p.availability === 'available';
}
