// Binary min-heap of [dist, node] pairs.
class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  push(x) {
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
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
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

class Graph {
  /**
   * @param {number} n
   * @param {number[][]} edges
   */
  constructor(n, edges) {
    this.adj = Array.from({ length: n }, () => []); // node -> list of [to, cost]
    for (const edge of edges) this.addEdge(edge);
  }

  /** @param {number[]} edge */
  addEdge(edge) {
    const [a, b, cost] = edge;
    this.adj[a].push([b, cost]);
  }

  /**
   * @param {number} node1
   * @param {number} node2
   * @return {number}
   */
  shortestPath(node1, node2) {
    const dist = new Array(this.adj.length).fill(Infinity);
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

module.exports = { Graph };
