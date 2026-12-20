// Binary min-heap of [distance, node] pairs.
class MinHeap {
  private a: Array<[number, number]> = [];

  get size(): number {
    return this.a.length;
  }

  push(x: [number, number]): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[i], a[p]] = [a[p], a[i]];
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
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

function dijkstra(graph: Array<Array<[number, number]>>, start: number): number[] {
  const dist = new Array<number>(graph.length).fill(Infinity);
  dist[start] = 0;
  const heap = new MinHeap();
  heap.push([0, start]);
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        heap.push([nd, v]);
      }
    }
  }
  return dist;
}

export function minimumWeight(n: number, edges: number[][], src1: number, src2: number, dest: number): number {
  const fwd: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  const rev: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    fwd[u].push([v, w]);
    rev[v].push([u, w]);
  }
  const d1 = dijkstra(fwd, src1);
  const d2 = dijkstra(fwd, src2);
  const d3 = dijkstra(rev, dest); // distance from each node to dest
  let best = Infinity;
  for (let v = 0; v < n; v++) best = Math.min(best, d1[v] + d2[v] + d3[v]);
  return best === Infinity ? -1 : best;
}
