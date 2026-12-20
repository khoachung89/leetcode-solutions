// A small binary heap; `before(a, b)` is true when a must come out before b.
class Heap {
  private a: number[] = [];
  constructor(private before: (x: number, y: number) => boolean) {}
  get size(): number {
    return this.a.length;
  }
  peek(): number {
    return this.a[0];
  }
  push(x: number): void {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && this.before(a[l], a[m])) m = l;
        if (r < a.length && this.before(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

export function medianSlidingWindow(nums: number[], k: number): number[] {
  // low: max-heap with the smaller half, high: min-heap with the larger half.
  // Removed values stay in the heaps until they reach a top (lazy deletion);
  // lowSize / highSize count only the live values.
  const low = new Heap((x, y) => x > y);
  const high = new Heap((x, y) => x < y);
  const delayed = new Map<number, number>();
  let lowSize = 0;
  let highSize = 0;

  const prune = (heap: Heap): void => {
    while (heap.size) {
      const top = heap.peek();
      const d = delayed.get(top) ?? 0;
      if (!d) break;
      delayed.set(top, d - 1);
      heap.pop();
    }
  };

  const rebalance = (): void => {
    // Keep live sizes equal, or low one larger.
    if (lowSize > highSize + 1) {
      high.push(low.pop());
      lowSize--;
      highSize++;
      prune(low);
    } else if (lowSize < highSize) {
      low.push(high.pop());
      lowSize++;
      highSize--;
      prune(high);
    }
  };

  const add = (x: number): void => {
    if (!low.size || x <= low.peek()) {
      low.push(x);
      lowSize++;
    } else {
      high.push(x);
      highSize++;
    }
    rebalance();
  };

  const remove = (x: number): void => {
    delayed.set(x, (delayed.get(x) ?? 0) + 1);
    if (x <= low.peek()) {
      lowSize--;
      if (x === low.peek()) prune(low);
    } else {
      highSize--;
      if (high.size && x === high.peek()) prune(high);
    }
    rebalance();
  };

  const median = (): number => (k % 2 ? low.peek() : (low.peek() + high.peek()) / 2);

  const result: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    add(nums[i]);
    if (i >= k) remove(nums[i - k]);
    if (i >= k - 1) result.push(median());
  }
  return result;
}
