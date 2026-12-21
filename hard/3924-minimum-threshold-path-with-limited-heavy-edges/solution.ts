export function minimumThreshold(n: number, edges: number[][], source: number, target: number, k: number): number {
  if (source === target) return 0;
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  // 0-1 BFS: light edges cost 0, heavy edges cost 1; returns the fewest heavy edges
  const heavyNeeded = (threshold: number): number => {
    const dist: number[] = new Array(n).fill(Infinity);
    dist[source] = 0;
    const dq: number[] = new Array(2 * (edges.length * 2 + n) + 1);
    let head = edges.length * 2 + n, tail = head;
    dq[tail++] = source;
    while (head < tail) {
      const u = dq[head++];
      for (const [v, w] of adj[u]) {
        const heavy = w > threshold ? 1 : 0;
        const nd = dist[u] + heavy;
        if (nd < dist[v]) {
          dist[v] = nd;
          if (heavy) dq[tail++] = v;
          else dq[--head] = v;
        }
      }
    }
    return dist[target];
  };
  const cands = [...new Set<number>([0, ...edges.map((e) => e[2])])].sort((a, b) => a - b);
  if (heavyNeeded(cands[cands.length - 1]) > k) return -1;
  let lo = 0, hi = cands.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (heavyNeeded(cands[mid]) <= k) hi = mid;
    else lo = mid + 1;
  }
  return cands[lo];
}
