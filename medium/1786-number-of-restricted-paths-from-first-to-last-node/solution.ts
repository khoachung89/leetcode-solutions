/** Binary min-heap of [priority, value] pairs. */
class MinHeap {
  private a: [number, number][] = [];
  size(): number { return this.a.length; }
  push(x: [number, number]): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): [number, number] {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

export function countRestrictedPaths(n: number, edges: number[][]): number {
  const MOD = 1000000007;
  const graph: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  // Dijkstra from the last node: dist[x] = shortest distance from x to n.
  const dist: number[] = new Array(n + 1).fill(Infinity);
  dist[n] = 0;
  const heap = new MinHeap();
  heap.push([0, n]);
  while (heap.size() > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue; // stale entry
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }

  // ways[x] = restricted paths from x to n. A step must go to a strictly
  // smaller dist, so process nodes by increasing dist (a topological order).
  const order: number[] = [];
  for (let i = 1; i <= n; i++) order.push(i);
  order.sort((a, b) => dist[a] - dist[b]);
  const ways: number[] = new Array(n + 1).fill(0);
  ways[n] = 1;
  for (const u of order) {
    if (u === n) continue;
    let total = 0;
    for (const [v] of graph[u]) {
      if (dist[v] < dist[u]) total = (total + ways[v]) % MOD;
    }
    ways[u] = total;
    if (u === 1) break;
  }
  return ways[1];
}
