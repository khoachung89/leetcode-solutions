/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} disappear
 * @return {number[]}
 */
var minimumTime = function (n, edges, disappear) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push(v, w);
    adj[v].push(u, w);
  }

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
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };

  const dist = new Array(n).fill(-1);
  const best = new Array(n).fill(Infinity);
  best[0] = 0;
  push([0, 0]);
  while (heap.length > 0) {
    const [d, u] = pop();
    if (dist[u] !== -1) continue;
    dist[u] = d;
    const list = adj[u];
    for (let i = 0; i < list.length; i += 2) {
      const v = list[i], nd = d + list[i + 1];
      if (nd < disappear[v] && nd < best[v]) {
        best[v] = nd;
        push([nd, v]);
      }
    }
  }
  return dist;
};

module.exports = { minimumTime };
