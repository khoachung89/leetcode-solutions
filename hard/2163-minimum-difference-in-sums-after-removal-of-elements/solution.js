// Binary heap of numbers; `less(a, b)` says whether a should be nearer the top.
class Heap {
  constructor(less) {
    this.a = [];
    this.less = less;
  }
  get size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  // Replace the top with v and restore the heap; returns the old top.
  replaceTop(v) {
    const a = this.a;
    const top = a[0];
    a[0] = v;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < a.length && this.less(a[l], a[m])) m = l;
      if (r < a.length && this.less(a[r], a[m])) m = r;
      if (m === i) break;
      [a[i], a[m]] = [a[m], a[i]];
      i = m;
    }
    return top;
  }
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDifference = function (nums) {
  const n = nums.length / 3;
  // left[k]: smallest sum of n values chosen from nums[0..k).
  const left = new Array(2 * n + 1).fill(0);
  const maxHeap = new Heap((a, b) => a > b);
  let total = 0;
  for (let i = 0; i < n; i++) {
    maxHeap.push(nums[i]);
    total += nums[i];
  }
  left[n] = total;
  for (let k = n; k < 2 * n; k++) {
    const x = nums[k];
    if (x < maxHeap.peek()) total += x - maxHeap.replaceTop(x);
    left[k + 1] = total;
  }

  // right[k]: largest sum of n values chosen from nums[k..).
  const right = new Array(2 * n + 1).fill(0);
  const minHeap = new Heap((a, b) => a < b);
  total = 0;
  for (let i = 2 * n; i < 3 * n; i++) {
    minHeap.push(nums[i]);
    total += nums[i];
  }
  right[2 * n] = total;
  for (let k = 2 * n - 1; k >= n; k--) {
    const x = nums[k];
    if (x > minHeap.peek()) total += x - minHeap.replaceTop(x);
    right[k] = total;
  }

  let best = Infinity;
  for (let k = n; k <= 2 * n; k++) best = Math.min(best, left[k] - right[k]);
  return best;
};

module.exports = { minimumDifference };
