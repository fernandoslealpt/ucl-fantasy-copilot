import { describe, expect, it } from 'vitest';
import { isStrictlyAvailable, statusKind } from './status';
import type { Availability } from './types';

const P = (availability: Availability, code = '', note = '') => ({ availability, status: { code, quality: '', note, active: true } });

describe('statusKind', () => {
  it('separa castigo de lesão nos que estão fora', () => {
    expect(statusKind(P('out', 'S'))).toBe('suspended');
    expect(statusKind(P('out', 'I', 'Unlikely to start next game'))).toBe('injuredOut');
    expect(statusKind(P('out', ''))).toBe('injuredOut');
  });
  it('separa dúvida por lesão de dúvida por rotação', () => {
    expect(statusKind(P('doubtful', 'D', 'In contention to start next game'))).toBe('injuredDoubt');
    expect(statusKind(P('doubtful', '', 'Unlikely to start next game'))).toBe('rotation');
    expect(statusKind(P('doubtful', '', ''))).toBe('injuredDoubt');
  });
  it('restantes estados', () => {
    expect(statusKind(P('inactive', 'NIS'))).toBe('notInSquad');
    expect(statusKind(P('unknown'))).toBe('unknown');
    expect(statusKind(P('available'))).toBe('available');
  });
});

describe('isStrictlyAvailable', () => {
  it('só os disponíveis passam; dúvidas ficam de fora', () => {
    expect(isStrictlyAvailable(P('available'))).toBe(true);
    for (const a of ['doubtful', 'out', 'inactive', 'unknown'] as const) expect(isStrictlyAvailable(P(a))).toBe(false);
  });
});
