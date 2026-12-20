/**
 * @param {number[]} quality
 * @param {number[]} wage
 * @param {number} k
 * @return {number}
 */
var mincostToHireWorkers = function (quality, wage, k) {
  // Process workers by increasing wage/quality ratio: the current worker sets the pay rate.
  const order = quality.map((_, i) => i).sort((a, b) => wage[a] / quality[a] - wage[b] / quality[b]);
  const heap = []; // max-heap of the qualities in the current group
  const push = (x) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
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
        if (l < heap.length && heap[l] > heap[m]) m = l;
        if (r < heap.length && heap[r] > heap[m]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  let total = 0;
  let best = Infinity;
  for (const i of order) {
    push(quality[i]);
    total += quality[i];
    if (heap.length > k) total -= pop(); // drop the largest quality
    if (heap.length === k) best = Math.min(best, (total * wage[i]) / quality[i]);
  }
  return best;
};

module.exports = { mincostToHireWorkers };
