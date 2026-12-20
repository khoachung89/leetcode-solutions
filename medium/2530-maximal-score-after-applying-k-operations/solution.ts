class MaxHeap {
  private a: number[] = [];
  constructor(items: number[]) {
    for (const x of items) this.push(x);
  }
  push(x: number): void {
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
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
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

export function maxKelements(nums: number[], k: number): number {
  const heap = new MaxHeap(nums);
  let score = 0;
  for (let t = 0; t < k; t++) {
    const x = heap.pop();
    score += x;
    heap.push(Math.ceil(x / 3));
  }
  return score;
}
