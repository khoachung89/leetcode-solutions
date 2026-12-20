// Binary min-heap of [dist, node] pairs ordered by dist.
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

/**
 * @param {number[][]} edges
 * @param {number} maxMoves
 * @param {number} n
 * @return {number}
 */
var reachableNodes = function (edges, maxMoves, n) {
  // An edge split into cnt new nodes is a path of length cnt + 1 between its ends.
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, cnt] of edges) {
    adj[u].push([v, cnt + 1]);
    adj[v].push([u, cnt + 1]);
  }
  // Dijkstra over the original nodes only.
  const dist = new Array(n).fill(Infinity);
  dist[0] = 0;
  const heap = new MinHeap();
  heap.push([0, 0]);
  while (heap.size) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        heap.push([nd, v]);
      }
    }
  }
  let result = 0;
  for (const d of dist) if (d <= maxMoves) result++;
  // Each edge: walk in from both ends with the moves left over; the two walks may overlap.
  for (const [u, v, cnt] of edges) {
    const fromU = Math.max(0, maxMoves - dist[u]); // Infinity distance gives 0
    const fromV = Math.max(0, maxMoves - dist[v]);
    result += Math.min(cnt, fromU + fromV);
  }
  return result;
};

module.exports = { reachableNodes };
