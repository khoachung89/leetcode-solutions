/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} requiredSignals
 * @return {number[]}
 */
var earliestActivationTimes = function (n, edges, requiredSignals) {
  const out = Array.from({ length: n }, () => []);
  for (const [u, v, d] of edges) out[u].push([v, d]);
  const ans = new Array(n).fill(-1);
  const received = new Array(n).fill(0);
  ans[0] = 0;
  // Binary min-heap of [arrival time, node].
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
  for (const [v, d] of out[0]) push([d, v]);
  while (heap.length > 0) {
    const [t, v] = pop();
    if (ans[v] !== -1) continue;
    received[v]++;
    // Arrivals pop in time order, so the required-th arrival is the activation time.
    if (received[v] === requiredSignals[v]) {
      ans[v] = t;
      for (const [w, d] of out[v]) if (ans[w] === -1) push([t + d, w]);
    }
  }
  return ans;
};

module.exports = { earliestActivationTimes };
