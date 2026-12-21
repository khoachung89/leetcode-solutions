export function minimumCost(n: number, edges: number[][], query: number[][]): number[] {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [u, v] of edges) parent[find(u)] = find(v);

  const compAnd: number[] = new Array(n).fill(-1); // -1 = all bits set
  for (const [u, , w] of edges) {
    const r = find(u);
    compAnd[r] &= w;
  }

  return query.map(([s, t]) => {
    if (s === t) return 0;
    const rs = find(s);
    return rs === find(t) ? compAnd[rs] : -1;
  });
}
