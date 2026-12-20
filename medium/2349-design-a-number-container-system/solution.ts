class MinHeap {
  private a: number[] = [];
  get size(): number {
    return this.a.length;
  }
  peek(): number {
    return this.a[0];
  }
  push(x: number): void {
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
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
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

export class NumberContainers {
  private at = new Map<number, number>(); // index -> number currently stored there
  private heaps = new Map<number, MinHeap>(); // number -> min-heap of indexes (may hold stale ones)

  change(index: number, number: number): void {
    this.at.set(index, number);
    let heap = this.heaps.get(number);
    if (!heap) {
      heap = new MinHeap();
      this.heaps.set(number, heap);
    }
    heap.push(index); // the old entry goes stale, removed lazily
  }

  find(number: number): number {
    const heap = this.heaps.get(number);
    if (!heap) return -1;
    while (heap.size > 0 && this.at.get(heap.peek()) !== number) heap.pop(); // index now holds another number
    return heap.size > 0 ? heap.peek() : -1;
  }
}
