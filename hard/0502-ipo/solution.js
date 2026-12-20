/**
 * @param {number} k
 * @param {number} w
 * @param {number[]} profits
 * @param {number[]} capital
 * @return {number}
 */
var findMaximizedCapital = function (k, w, profits, capital) {
  // Projects sorted by the capital they need; a max-heap holds the profits of
  // every project we can already afford.
  const order = profits.map((_, i) => i).sort((a, b) => capital[a] - capital[b]);
  const heap = new MaxHeap();
  let i = 0;
  for (let round = 0; round < k; round++) {
    while (i < order.length && capital[order[i]] <= w) heap.push(profits[order[i++]]);
    if (heap.size() === 0) break; // nothing affordable, capital can no longer grow
    w += heap.pop();
  }
  return w;
};

class MaxHeap {
  constructor() {
    this.a = [];
  }
  size() {
    return this.a.length;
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
}

module.exports = { findMaximizedCapital };
