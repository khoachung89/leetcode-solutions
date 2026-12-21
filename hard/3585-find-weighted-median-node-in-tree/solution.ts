export function findMedian(n: number, edges: number[][], queries: number[][]): number[] {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  // root the tree at 0: parent, node depth and weighted depth (distance from the root)
  const parent = new Array<number>(n).fill(0);
  const depth = new Array<number>(n).fill(0);
  const dist = new Array<number>(n).fill(0);
  const seen = new Array<boolean>(n).fill(false);
  seen[0] = true;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop()!;
    for (const [v, w] of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        depth[v] = depth[u] + 1;
        dist[v] = dist[u] + w;
        stack.push(v);
      }
    }
  }
  // up[j][v] is the 2^j-th ancestor of v (the root points to itself)
  const LOG = Math.max(1, 32 - Math.clz32(n));
  const up: number[][] = [parent];
  for (let j = 1; j < LOG; j++) {
    const prev = up[j - 1];
    const row = new Array<number>(n);
    for (let v = 0; v < n; v++) row[v] = prev[prev[v]];
    up.push(row);
  }
  const lca = (a: number, b: number): number => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    let diff = depth[a] - depth[b];
    for (let j = 0; diff > 0; j++, diff >>= 1) if (diff & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = LOG - 1; j >= 0; j--) {
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    }
    return parent[a];
  };
  const ans: number[] = [];
  for (const [u, v] of queries) {
    if (u === v) {
      ans.push(u);
      continue;
    }
    const c = lca(u, v);
    const total = dist[u] + dist[v] - 2 * dist[c];
    if (2 * (dist[u] - dist[c]) >= total) {
      // the median lies on the way up from u to c: climb while still below half
      let cur = u;
      for (let j = LOG - 1; j >= 0; j--) {
        const nxt = up[j][cur];
        if (depth[nxt] >= depth[c] && 2 * (dist[u] - dist[nxt]) < total) cur = nxt;
      }
      ans.push(parent[cur]);
    } else {
      // the median lies on the way down from c to v: climb from v while still at or above half
      const du = dist[u] - dist[c];
      let cur = v;
      for (let j = LOG - 1; j >= 0; j--) {
        const nxt = up[j][cur];
        if (depth[nxt] > depth[c] && 2 * (du + dist[nxt] - dist[c]) >= total) cur = nxt;
      }
      ans.push(cur);
    }
  }
  return ans;
}
