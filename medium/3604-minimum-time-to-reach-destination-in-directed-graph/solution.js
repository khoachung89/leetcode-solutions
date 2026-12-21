/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var minTime = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, start, end] of edges) adj[u].push([v, start, end]);

  // binary min-heap of [time, node]
  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return top;
  };

  const dist = new Array(n).fill(Infinity); // earliest arrival time at each node
  dist[0] = 0;
  push([0, 0]);
  while (heap.length > 0) {
    const [t, u] = pop();
    if (t > dist[u]) continue;
    if (u === n - 1) return t;
    for (const [v, start, end] of adj[u]) {
      if (t > end) continue; // the edge has already closed
      const arrive = Math.max(t, start) + 1; // wait until it opens, then cross
      if (arrive < dist[v]) {
        dist[v] = arrive;
        push([arrive, v]);
      }
    }
  }
  return -1;
};

module.exports = { minTime };
