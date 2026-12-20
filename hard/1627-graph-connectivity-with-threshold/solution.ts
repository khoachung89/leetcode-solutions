export function areConnected(n: number, threshold: number, queries: number[][]): boolean[] {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  // every pair sharing a divisor z > threshold is linked through z itself,
  // so it is enough to join each such z with all of its multiples
  for (let z = threshold + 1; z <= n; z++) {
    const rz = find(z);
    for (let m = 2 * z; m <= n; m += z) {
      const rm = find(m);
      if (rm !== rz) parent[rm] = rz;
    }
  }
  return queries.map(([a, b]) => find(a) === find(b));
}
