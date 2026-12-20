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
    return top;
  }
}

export function maxScore(nums1: number[], nums2: number[], k: number): number {
  // visit indices by nums2 descending: the current nums2 is the minimum so far
  const order = nums1.map((_, i) => i).sort((x, y) => nums2[y] - nums2[x]);
  const heap = new MinHeap(); // the k largest nums1 values chosen so far
  let total = 0;
  let best = 0;
  for (const i of order) {
    heap.push(nums1[i]);
    total += nums1[i];
    if (heap.size > k) total -= heap.pop();
    if (heap.size === k) best = Math.max(best, total * nums2[i]);
  }
  return best;
}
