export function minimumDiameterAfterMerge(edges1: number[][], edges2: number[][]): number {
  const d1 = diameter(edges1);
  const d2 = diameter(edges2);
  // Join the two centres: each side contributes its radius ceil(d / 2), plus the new edge.
  return Math.max(d1, d2, ((d1 + 1) >> 1) + ((d2 + 1) >> 1) + 1);
}

function diameter(edges: number[][]): number {
  const n = edges.length + 1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const bfs = (start: number): [number, number] => {
    const dist = new Int32Array(n).fill(-1);
    const q = new Int32Array(n);
    let head = 0, tail = 0, far = start;
    dist[start] = 0;
    q[tail++] = start;
    while (head < tail) {
      const u = q[head++];
      if (dist[u] > dist[far]) far = u;
      for (const v of adj[u]) {
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          q[tail++] = v;
        }
      }
    }
    return [far, dist[far]];
  };
  const [a] = bfs(0); // the farthest node from any node is one end of a diameter
  return bfs(a)[1];
}
