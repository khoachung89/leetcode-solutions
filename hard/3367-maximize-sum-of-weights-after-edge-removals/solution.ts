export function maximizeSumOfWeights(edges: number[][], k: number): number {
  const n = edges.length + 1;
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const parent = new Array<number>(n).fill(-1);
  const seen = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const stack = [0];
  seen[0] = true;
  while (stack.length) {
    const u = stack.pop()!;
    order.push(u);
    for (const [v] of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  // keep0[u]: up to k child edges at u; keep1[u]: up to k - 1 (parent edge kept)
  const keep0 = new Array<number>(n).fill(0);
  const keep1 = new Array<number>(n).fill(0);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let base = 0;
    const gains: number[] = [];
    for (const [v, w] of adj[u]) {
      if (v === parent[u]) continue;
      base += keep0[v];
      const g = w + keep1[v] - keep0[v];
      if (g > 0) gains.push(g);
    }
    gains.sort((a, b) => b - a);
    let s0 = base;
    let s1 = base;
    for (let i = 0; i < gains.length && i < k; i++) {
      s0 += gains[i];
      if (i < k - 1) s1 += gains[i];
    }
    keep0[u] = s0;
    keep1[u] = s1;
  }
  return keep0[0];
}
