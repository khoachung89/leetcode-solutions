export function specialNodes(n: number, edges: number[][], x: number, y: number, z: number): number {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const bfs = (src: number): number[] => {
    const dist: number[] = new Array(n).fill(-1);
    dist[src] = 0;
    const q: number[] = [src];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of adj[u]) {
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          q.push(v);
        }
      }
    }
    return dist;
  };
  const dx = bfs(x), dy = bfs(y), dz = bfs(z);
  let count = 0;
  for (let u = 0; u < n; u++) {
    const [a, b, c] = [dx[u], dy[u], dz[u]].sort((p, q) => p - q);
    if (a * a + b * b === c * c) count++;
  }
  return count;
}
