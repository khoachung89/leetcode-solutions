export function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };

  for (const [u, v] of pairs) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) parent[ru] = rv;
  }

  const groups = new Map<number, number[]>(); // root -> indices in increasing order
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r)!.push(i);
  }

  const res = s.split("");
  for (const idx of groups.values()) {
    const letters = idx.map((i) => s[i]).sort();
    idx.forEach((i, k) => (res[i] = letters[k]));
  }
  return res.join("");
}
