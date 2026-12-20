/**
 * @param {number} n
 * @param {number[]} speed
 * @param {number[]} efficiency
 * @param {number} k
 * @return {number}
 */
var maxPerformance = function (n, speed, efficiency, k) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => efficiency[b] - efficiency[a]);
  const heap = []; // min-heap of the chosen speeds
  const push = (x) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const popMin = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < heap.length && heap[l] < heap[m]) m = l;
        if (r < heap.length && heap[r] < heap[m]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  let total = 0; // at most 1e10, exact as a double
  let best = 0n; // the product can exceed 2^53, so compare as BigInt
  for (const i of order) {
    // efficiency[i] is the smallest efficiency among everyone considered so far.
    push(speed[i]);
    total += speed[i];
    if (heap.length > k) total -= popMin();
    const perf = BigInt(total) * BigInt(efficiency[i]);
    if (perf > best) best = perf;
  }
  return Number(best % 1000000007n);
};

module.exports = { maxPerformance };
