export function minCost(n: number, edges: number[][], k: number): number {
  const parent: number[] = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  // Kruskal: add the cheapest useful edges until at most k components remain.
  let comps = n;
  if (comps <= k) return 0;
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  for (const [u, v, w] of sorted) {
    const ru = find(u),
      rv = find(v);
    if (ru === rv) continue;
    parent[ru] = rv;
    comps--;
    if (comps <= k) return w;
  }
  return 0;
}
