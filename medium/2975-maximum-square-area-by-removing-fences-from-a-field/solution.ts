export function maximizeSquareArea(m: number, n: number, hFences: number[], vFences: number[]): number {
  const MOD = 1000000007n;
  const gaps = (fences: number[], last: number): Set<number> => {
    const pos = [...fences, 1, last].sort((a, b) => a - b);
    const set = new Set<number>();
    for (let i = 0; i < pos.length; i++)
      for (let j = i + 1; j < pos.length; j++) set.add(pos[j] - pos[i]);
    return set;
  };
  const horizontal = gaps(hFences, m);
  let best = 0;
  for (const g of gaps(vFences, n)) if (g > best && horizontal.has(g)) best = g;
  if (best === 0) return -1;
  const b = BigInt(best);
  return Number((b * b) % MOD);
}
