export function findCriticalAndPseudoCriticalEdges(n: number, edges: number[][]): number[][] {
  const order = edges.map((_, i) => i).sort((a, b) => edges[a][2] - edges[b][2]);

  const mstWeight = (skip: number, force: number): number => {
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (x: number): number => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };
    const union = (a: number, b: number): boolean => {
      const ra = find(a), rb = find(b);
      if (ra === rb) return false;
      parent[ra] = rb;
      return true;
    };
    let total = 0, used = 0;
    if (force !== -1) {
      const [u, v, w] = edges[force];
      union(u, v);
      total = w;
      used = 1;
    }
    for (const i of order) {
      if (i === skip || i === force) continue;
      const [u, v, w] = edges[i];
      if (union(u, v)) {
        total += w;
        used++;
      }
    }
    return used === n - 1 ? total : Infinity;
  };

  const best = mstWeight(-1, -1);
  const critical: number[] = [], pseudo: number[] = [];
  for (let i = 0; i < edges.length; i++) {
    if (mstWeight(i, -1) > best) critical.push(i);
    else if (mstWeight(-1, i) === best) pseudo.push(i);
  }
  return [critical, pseudo];
}
