// Binary max-heap of numbers.
class MaxHeap {
  constructor(items) {
    this.a = items.slice();
    for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.down(i);
  }
  down(i) {
    const a = this.a;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < a.length && a[l] > a[m]) m = l;
      if (r < a.length && a[r] > a[m]) m = r;
      if (m === i) return;
      [a[i], a[m]] = [a[m], a[i]];
      i = m;
    }
  }
  // Replace the maximum with x and restore the heap.
  replaceTop(x) {
    this.a[0] = x;
    this.down(0);
  }
  top() {
    return this.a[0];
  }
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var halveArray = function (nums) {
  const heap = new MaxHeap(nums);
  const target = nums.reduce((s, x) => s + x, 0) / 2;
  let removed = 0;
  let ops = 0;
  while (removed < target) {
    const half = heap.top() / 2; // always halve the largest number
    removed += half;
    heap.replaceTop(half);
    ops++;
  }
  return ops;
};

module.exports = { halveArray };
