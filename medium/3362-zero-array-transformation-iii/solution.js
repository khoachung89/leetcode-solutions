/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var maxRemoval = function (nums, queries) {
  const n = nums.length;
  const qs = queries.slice().sort((p, q) => p[0] - q[0]); // by left end
  const diff = new Array(n + 1).fill(0);
  // binary max-heap of right ends of queries that have started
  const heap = [];
  const push = (v) => {
    heap.push(v);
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
  let power = 0, kept = 0, q = 0;
  for (let i = 0; i < n; i++) {
    power += diff[i];
    while (q < qs.length && qs[q][0] <= i) push(qs[q++][1]);
    while (power < nums[i]) {
      if (heap.length === 0 || heap[0] < i) return -1; // nothing left that still covers i
      const r = pop(); // keep the one that reaches farthest
      power++;
      diff[r + 1]--;
      kept++;
    }
  }
  return qs.length - kept;
};

module.exports = { maxRemoval };
