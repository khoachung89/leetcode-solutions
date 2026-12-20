export function networkDelayTime(times: number[][], n: number, k: number): number {
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);
  const dist: number[] = new Array(n + 1).fill(Infinity);
  const done: boolean[] = new Array(n + 1).fill(false);
  dist[k] = 0;
  // Dense Dijkstra: n is small, so picking the closest node by scanning is enough.
  for (let round = 0; round < n; round++) {
    let u = -1, best = Infinity;
    for (let v = 1; v <= n; v++) {
      if (!done[v] && dist[v] < best) {
        u = v;
        best = dist[v];
      }
    }
    if (u === -1) break;
    done[u] = true;
    for (const [v, w] of adj[u]) {
      if (best + w < dist[v]) dist[v] = best + w;
    }
  }
  let ans = 0;
  for (let v = 1; v <= n; v++) ans = Math.max(ans, dist[v]);
  return ans === Infinity ? -1 : ans;
}
