class MinHeap {
  private a: number[] = [];
  constructor(items: number[]) {
    for (const x of items) this.push(x);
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
        let s = i;
        if (l < a.length && a[l] < a[s]) s = l;
        if (r < a.length && a[r] < a[s]) s = r;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
    return top;
  }
}

export function minOperations(nums: number[], k: number): number {
  const heap = new MinHeap(nums);
  let ops = 0;
  while (heap.peek() < k) {
    const x = heap.pop();
    const y = heap.pop();
    heap.push(x * 2 + y); // x <= y, so min*2 + max
    ops++;
  }
  return ops;
}
