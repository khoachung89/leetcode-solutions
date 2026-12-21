/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maximumScore = function (nums, s) {
  // binary max-heap of values a '1' seen so far could move onto
  const heap = [];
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
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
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
  let score = 0;
  for (let i = 0; i < nums.length; i++) {
    push(nums[i]);
    if (s[i] === "1") score += pop();
  }
  return score;
};

module.exports = { maximumScore };
