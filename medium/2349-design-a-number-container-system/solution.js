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
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

class NumberContainers {
  constructor() {
    this.at = new Map(); // index -> number currently stored there
    this.heaps = new Map(); // number -> min-heap of indexes (may hold stale ones)
  }

  change(index, number) {
    this.at.set(index, number);
    let heap = this.heaps.get(number);
    if (!heap) {
      heap = new MinHeap();
      this.heaps.set(number, heap);
    }
    heap.push(index); // the old entry goes stale, removed lazily
  }

  find(number) {
    const heap = this.heaps.get(number);
    if (!heap) return -1;
    while (heap.size > 0 && this.at.get(heap.peek()) !== number) heap.pop(); // index now holds another number
    return heap.size > 0 ? heap.peek() : -1;
  }
}

module.exports = { NumberContainers };
