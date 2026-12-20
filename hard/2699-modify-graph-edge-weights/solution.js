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

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @param {number} target
 * @return {number[][]}
 */
var modifiedGraphEdges = function (n, edges, source, destination, target) {
  const adj = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], e) => {
    adj[a].push([b, e]);
    adj[b].push([a, e]);
  });

  // first === null: every -1 edge counts as weight 1. Otherwise a -1 edge u - v is raised,
  // when first used from u, so that dist[u] + w reaches first[v] + diff.
  const dijkstra = (first, diff) => {
    const dist = new Array(n).fill(Infinity);
    dist[source] = 0;
    const heap = new MinHeap();
    heap.push([0, source]);
    while (heap.size > 0) {
      const [d, u] = heap.pop();
      if (d > dist[u]) continue;
      for (const [v, e] of adj[u]) {
        let w = edges[e][2];
        if (w === -1) {
          w = 1;
          if (first !== null) {
            const need = first[v] + diff - d;
            if (need > 1) edges[e][2] = w = need;
          }
        }
        if (d + w < dist[v]) {
          dist[v] = d + w;
          heap.push([d + w, v]);
        }
      }
    }
    return dist;
  };

  const first = dijkstra(null, 0);
  const diff = target - first[destination];
  if (diff < 0) return []; // even all-ones is too long
  const second = dijkstra(first, diff);
  if (second[destination] !== target) return []; // fixed edges already give a shorter path
  for (const e of edges) if (e[2] === -1) e[2] = 1;
  return edges;
};

module.exports = { modifiedGraphEdges };
