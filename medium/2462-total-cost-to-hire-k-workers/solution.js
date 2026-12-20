class MinHeap {
  constructor(less) {
    this.a = [];
    this.less = less;
  }
  get size() {
    return this.a.length;
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

/**
 * @param {number[]} costs
 * @param {number} k
 * @param {number} candidates
 * @return {number}
 */
var totalCost = function (costs, k, candidates) {
  const n = costs.length;
  // entries are indices; order by cost, ties go to the smaller index
  const heap = new MinHeap((x, y) => costs[x] < costs[y] || (costs[x] === costs[y] && x < y));
  let lo = 0, hi = n - 1; // next unseen index from the left / from the right
  for (let t = 0; t < candidates && lo <= hi; t++) heap.push(lo++);
  for (let t = 0; t < candidates && lo <= hi; t++) heap.push(hi--);
  let total = 0;
  for (let t = 0; t < k; t++) {
    const i = heap.pop();
    total += costs[i];
    if (lo <= hi) heap.push(i < lo ? lo++ : hi--); // refill from the side the hired worker came from
  }
  return total;
};

module.exports = { totalCost };
