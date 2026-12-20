/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} succProb
 * @param {number} start_node
 * @param {number} end_node
 * @return {number}
 */
var maxProbability = function (n, edges, succProb, start_node, end_node) {
  const graph = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [a, b] = edges[i];
    graph[a].push([b, succProb[i]]);
    graph[b].push([a, succProb[i]]);
  }

  const best = new Array(n).fill(0);
  best[start_node] = 1;
  const heap = new MaxHeap();
  heap.push([1, start_node]);
  while (heap.size() > 0) {
    const [prob, u] = heap.pop();
    if (u === end_node) return prob; // first pop of the target is final
    if (prob < best[u]) continue; // stale entry
    for (const [v, p] of graph[u]) {
      const cand = prob * p;
      if (cand > best[v]) {
        best[v] = cand;
        heap.push([cand, v]);
      }
    }
  }
  return 0;
};

/** Binary max-heap of [priority, value] pairs. */
class MaxHeap {
  constructor() { this.a = []; }
  size() { return this.a.length; }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] >= a[i][0]) break;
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
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] > a[m][0]) m = l;
        if (r < a.length && a[r][0] > a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

module.exports = { maxProbability };
