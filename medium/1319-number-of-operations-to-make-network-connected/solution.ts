export function makeConnected(n: number, connections: number[][]): number {
  // A connected network of n computers needs at least n - 1 cables.
  if (connections.length < n - 1) return -1;
  const parent: number[] = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  let components = n;
  for (const [u, v] of connections) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      components--;
    }
  }
  // Each move joins two components; spare cables are guaranteed by the check above.
  return components - 1;
}
