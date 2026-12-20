export function minScore(n: number, roads: number[][]): number {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of roads) parent[find(a)] = find(b);
  const root = find(1);
  let best = Infinity;
  for (const [a, , d] of roads) {
    if (find(a) === root && d < best) best = d;
  }
  return best;
}
