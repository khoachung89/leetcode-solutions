// Binary heap of [price, timestamp] pairs ordered by `less`.
class Heap {
  private a: Array<[number, number]> = [];
  constructor(private less: (x: [number, number], y: [number, number]) => boolean) {}

  top(): [number, number] {
    return this.a[0];
  }

  push(x: [number, number]): void {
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

  pop(): void {
    const a = this.a;
    const last = a.pop()!;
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

export class StockPrice {
  private prices = new Map<number, number>(); // timestamp -> latest price
  private latest = 0;
  private maxHeap = new Heap((x, y) => x[0] > y[0]); // may hold stale entries
  private minHeap = new Heap((x, y) => x[0] < y[0]);

  update(timestamp: number, price: number): void {
    this.prices.set(timestamp, price);
    this.latest = Math.max(this.latest, timestamp);
    this.maxHeap.push([price, timestamp]);
    this.minHeap.push([price, timestamp]);
  }

  current(): number {
    return this.prices.get(this.latest)!;
  }

  maximum(): number {
    return this.clean(this.maxHeap)[0];
  }

  minimum(): number {
    return this.clean(this.minHeap)[0];
  }

  // Drop entries whose price was later corrected (lazy deletion).
  private clean(heap: Heap): [number, number] {
    while (heap.top()[0] !== this.prices.get(heap.top()[1])) heap.pop();
    return heap.top();
  }
}
