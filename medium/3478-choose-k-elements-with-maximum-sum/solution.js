/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
var findMaxSum = function (nums1, nums2, k) {
  const n = nums1.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums1[a] - nums1[b]);
  const ans = new Array(n).fill(0);
  // min-heap of the k largest nums2 values seen so far
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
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
        if (l < heap.length && heap[l] < heap[s]) s = l;
        if (r < heap.length && heap[r] < heap[s]) s = r;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return top;
  };
  let total = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    // group equal nums1 values: they share the same answer
    while (j < n && nums1[order[j]] === nums1[order[i]]) ans[order[j++]] = total;
    for (let t = i; t < j; t++) {
      const v = nums2[order[t]];
      push(v);
      total += v;
      if (heap.length > k) total -= pop();
    }
    i = j;
  }
  return ans;
};

module.exports = { findMaxSum };
