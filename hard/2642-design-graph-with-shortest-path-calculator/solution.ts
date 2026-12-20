// Binary min-heap of [dist, node] pairs.
class MinHeap {
  private a: [number, number][] = [];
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
        const l = 2 * i + 1;
        const r = l + 1;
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

export class Graph {
  private adj: [number, number][][]; // node -> list of [to, cost]

  constructor(n: number, edges: number[][]) {
    this.adj = Array.from({ length: n }, () => []);
    for (const edge of edges) this.addEdge(edge);
  }

  addEdge(edge: number[]): void {
    const [a, b, cost] = edge;
    this.adj[a].push([b, cost]);
  }

  shortestPath(node1: number, node2: number): number {
    const dist = new Array<number>(this.adj.length).fill(Infinity);
    dist[node1] = 0;
    const heap = new MinHeap();
    heap.push([0, node1]);
    while (heap.size > 0) {
      const [d, u] = heap.pop();
      if (u === node2) return d; // the first time node2 is popped its distance is final
      if (d > dist[u]) continue;
      for (const [v, cost] of this.adj[u]) {
        if (d + cost < dist[v]) {
          dist[v] = d + cost;
          heap.push([d + cost, v]);
        }
      }
    }
    return -1;
  }
}
