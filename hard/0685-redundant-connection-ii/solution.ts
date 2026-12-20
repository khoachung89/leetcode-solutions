export function findRedundantDirectedConnection(edges: number[][]): number[] {
  const n = edges.length;
  const parentOf: number[] = new Array(n + 1).fill(0);
  let first: number[] | null = null; // the two edges into a node with two parents, if any
  let second: number[] | null = null;
  for (const [u, v] of edges) {
    if (parentOf[v]) {
      first = [parentOf[v], v];
      second = [u, v];
    } else {
      parentOf[v] = u;
    }
  }

  const root: number[] = Array.from({ length: n + 1 }, (_, i) => i); // union-find, skipping `second`
  const find = (x: number): number => {
    while (root[x] !== x) {
      root[x] = root[root[x]]; // path halving
      x = root[x];
    }
    return x;
  };

  for (const [u, v] of edges) {
    if (second && u === second[0] && v === second[1]) continue;
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) return first ? first : [u, v]; // this edge closes a cycle
    root[rv] = ru;
  }
  return second!; // no cycle without `second`, so `second` is the extra edge
}
