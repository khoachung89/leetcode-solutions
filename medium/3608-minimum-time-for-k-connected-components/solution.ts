export function minTime(n: number, edges: number[][], k: number): number {
  const parent: number[] = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  // Add edges back from the latest removal time down. The first edge whose
  // merge would leave fewer than k components must be removed, so the answer
  // is its time.
  const sorted = edges.slice().sort((a, b) => b[2] - a[2]);
  let comps = n;
  for (const [u, v, t] of sorted) {
    const ru = find(u),
      rv = find(v);
    if (ru === rv) continue;
    if (comps - 1 < k) return t;
    parent[ru] = rv;
    comps--;
  }
  return 0;
}
