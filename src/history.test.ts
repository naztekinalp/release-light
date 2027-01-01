import { trend, HistoricalRelease } from './history';

const release = (version: string, score: number, decision = 'GO'): HistoricalRelease => ({
  version,
  score,
  decision,
  date: '2026-12-01',
});

describe('trend', () => {
  it('needs at least two releases to compare', () => {
    expect(trend([])).toBe('Not enough data');
    expect(trend([release('1.0.0', 88)])).toBe('Not enough data');
  });

  it('reports Improving when the latest score is higher', () => {
    expect(trend([release('1.0.0', 78, 'CONDITIONAL GO'), release('1.1.0', 91)])).toBe('Improving');
  });

  it('reports Declining when the latest score is lower', () => {
    expect(trend([release('1.0.0', 92), release('1.1.0', 70, 'NO-GO')])).toBe('Declining');
  });

  it('reports Stable when the score is unchanged', () => {
    expect(trend([release('1.0.0', 85), release('1.1.0', 85)])).toBe('Stable');
  });

  it('only compares the two most recent releases', () => {
    const history = [release('1.0.0', 95), release('1.1.0', 72, 'NO-GO'), release('1.2.0', 80, 'CONDITIONAL GO')];
    expect(trend(history)).toBe('Improving');
  });
});
