// Binary heap of [price, timestamp] pairs ordered by `less`.
class Heap {
  constructor(less) {
    this.a = [];
    this.less = less;
  }
  top() {
    return this.a[0];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const last = a.pop();
    if (a.length === 0) return;
    a[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let best = i;
      if (l < a.length && this.less(a[l], a[best])) best = l;
      if (r < a.length && this.less(a[r], a[best])) best = r;
      if (best === i) break;
      [a[i], a[best]] = [a[best], a[i]];
      i = best;
    }
  }
}

class StockPrice {
  constructor() {
    this.prices = new Map(); // timestamp -> latest price
    this.latest = 0;
    this.maxHeap = new Heap((x, y) => x[0] > y[0]); // may hold stale entries
    this.minHeap = new Heap((x, y) => x[0] < y[0]);
  }

  /**
   * @param {number} timestamp
   * @param {number} price
   * @return {void}
   */
  update(timestamp, price) {
    this.prices.set(timestamp, price);
    this.latest = Math.max(this.latest, timestamp);
    this.maxHeap.push([price, timestamp]);
    this.minHeap.push([price, timestamp]);
  }

  /** @return {number} */
  current() {
    return this.prices.get(this.latest);
  }

  /** @return {number} */
  maximum() {
    return this.clean(this.maxHeap)[0];
  }

  /** @return {number} */
  minimum() {
    return this.clean(this.minHeap)[0];
  }

  // Drop entries whose price was later corrected (lazy deletion).
  clean(heap) {
    while (heap.top()[0] !== this.prices.get(heap.top()[1])) heap.pop();
    return heap.top();
  }
}

module.exports = { StockPrice };
