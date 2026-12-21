export function minimumOperationsToMakeEqual(x: number, y: number): number {
  const memo = new Map<number, number>();
  const go = (v: number): number => {
    if (v <= y) return y - v; // dividing would only move further away
    const cached = memo.get(v);
    if (cached !== undefined) return cached;
    let best = v - y;
    for (const d of [5, 11]) {
      const r = v % d, q = Math.floor(v / d);
      // step down to a multiple of d, or up to the next one, then divide
      best = Math.min(best, r + 1 + go(q), d - r + 1 + go(q + 1));
    }
    memo.set(v, best);
    return best;
  };
  return go(x);
}
