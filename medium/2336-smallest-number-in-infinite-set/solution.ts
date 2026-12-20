class MinHeap {
  private a: number[] = [];
  get size(): number {
    return this.a.length;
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

export class SmallestInfiniteSet {
  private next = 1; // every number >= next is still in the set
  private heap = new MinHeap(); // numbers < next that were added back
  private inHeap = new Set<number>();

  popSmallest(): number {
    if (this.heap.size > 0) {
      const x = this.heap.pop();
      this.inHeap.delete(x);
      return x;
    }
    return this.next++;
  }

  addBack(num: number): void {
    // numbers >= next are already present; so are those already in the heap
    if (num < this.next && !this.inHeap.has(num)) {
      this.heap.push(num);
      this.inHeap.add(num);
    }
  }
}
