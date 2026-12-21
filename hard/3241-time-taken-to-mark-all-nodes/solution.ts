export function timeTaken(edges: number[][]): number[] {
  const n = edges.length + 1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const cost = (v: number): number => (v % 2 === 1 ? 1 : 2); // time to spread into node v

  const parent: number[] = new Array(n).fill(-1);
  const seen: boolean[] = new Array(n).fill(false);
  const order: number[] = [];
  const stack: number[] = [0];
  seen[0] = true;
  while (stack.length) {
    const u = stack.pop()!;
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }

  const best1: number[] = new Array(n).fill(0);
  const best2: number[] = new Array(n).fill(0);
  const bestChild: number[] = new Array(n).fill(-1);
  for (let k = n - 1; k >= 0; k--) {
    const u = order[k], p = parent[u];
    if (p < 0) continue;
    const val = cost(u) + best1[u];
    if (val > best1[p]) {
      best2[p] = best1[p];
      best1[p] = val;
      bestChild[p] = u;
    } else if (val > best2[p]) {
      best2[p] = val;
    }
  }

  const up: number[] = new Array(n).fill(0);
  for (const u of order) {
    for (const v of adj[u]) {
      if (v === parent[u]) continue;
      const other = bestChild[u] === v ? best2[u] : best1[u];
      up[v] = cost(u) + Math.max(up[u], other);
    }
  }
  return best1.map((b, u) => Math.max(b, up[u]));
}
