// A binary max-heap of numbers.
class MaxHeap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] >= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l] > a[m]) m = l;
        if (r < a.length && a[r] > a[m]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
  peek() {
    return this.a[0];
  }
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeviation = function (nums) {
  const heap = new MaxHeap();
  let low = Infinity;
  for (let x of nums) {
    if (x % 2 === 1) x *= 2; // odd numbers can only grow once, so grow them now
    heap.push(x);
    low = Math.min(low, x);
  }
  let best = heap.peek() - low;
  // Only shrinking the current maximum can reduce the spread.
  while (heap.peek() % 2 === 0) {
    const top = heap.pop() / 2;
    low = Math.min(low, top);
    heap.push(top);
    best = Math.min(best, heap.peek() - low);
  }
  return best;
};

module.exports = { minimumDeviation };
