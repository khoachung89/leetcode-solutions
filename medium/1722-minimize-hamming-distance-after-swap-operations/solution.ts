export function minimumHammingDistance(source: number[], target: number[], allowedSwaps: number[][]): number {
  const n = source.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of allowedSwaps) parent[find(a)] = find(b);

  // Inside one component any permutation is reachable, so only the multiset of values matters.
  const pool = new Map<number, Map<number, number>>(); // root -> value -> count
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!pool.has(r)) pool.set(r, new Map<number, number>());
    const bag = pool.get(r)!;
    bag.set(source[i], (bag.get(source[i]) ?? 0) + 1);
  }

  let mismatches = 0;
  for (let i = 0; i < n; i++) {
    const bag = pool.get(find(i))!;
    const c = bag.get(target[i]) ?? 0;
    if (c > 0) bag.set(target[i], c - 1);
    else mismatches++;
  }
  return mismatches;
}
