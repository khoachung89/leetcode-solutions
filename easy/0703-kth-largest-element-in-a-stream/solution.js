class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  replaceTop(x) {
    const a = this.a;
    a[0] = x;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < a.length && a[l] < a[m]) m = l;
      if (r < a.length && a[r] < a[m]) m = r;
      if (m === i) break;
      [a[m], a[i]] = [a[i], a[m]];
      i = m;
    }
  }
}

class KthLargest {
  /**
   * @param {number} k
   * @param {number[]} nums
   */
  constructor(k, nums) {
    this.k = k;
    this.heap = new MinHeap(); // holds the k largest values seen so far
    for (const x of nums) this.add(x);
  }

  /**
   * @param {number} val
   * @return {number}
   */
  add(val) {
    if (this.heap.size < this.k) this.heap.push(val);
    else if (val > this.heap.peek()) this.heap.replaceTop(val); // drop the smallest of the top k
    return this.heap.peek(); // the smallest of the top k is the k-th largest
  }
}

module.exports = { KthLargest };
