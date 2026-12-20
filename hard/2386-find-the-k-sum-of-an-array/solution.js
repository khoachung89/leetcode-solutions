/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var kSum = function (nums, k) {
  // The largest subsequence sum takes every positive number.
  let maxSum = 0;
  for (const x of nums) if (x > 0) maxSum += x;
  // Any other subsequence = maxSum minus a "loss" built from the |x| values.
  const costs = nums.map(Math.abs).sort((a, b) => a - b);
  // Binary min-heap of [loss, index of the last cost used].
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
    if (heap.length) {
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
  let loss = 0; // the 1st smallest loss is 0
  push([costs[0], 0]);
  for (let t = 0; t < k - 1; t++) {
    const [s, i] = pop();
    loss = s;
    if (i + 1 < costs.length) {
      push([s + costs[i + 1], i + 1]); // also use i + 1
      push([s - costs[i] + costs[i + 1], i + 1]); // swap i for i + 1
    }
  }
  return maxSum - loss;
};

module.exports = { kSum };
