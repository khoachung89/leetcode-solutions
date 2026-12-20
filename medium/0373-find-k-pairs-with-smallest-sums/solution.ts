type Entry = [number, number, number]; // [sum, i, j]

// Minimal binary min-heap of entries ordered by sum.
class MinHeap {
  private a: Entry[] = [];
  get size(): number {
    return this.a.length;
  }
  push(x: Entry): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): Entry {
    const a = this.a;
    const top = a[0];
    const last = a.pop() as Entry;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

export function kSmallestPairs(nums1: number[], nums2: number[], k: number): number[][] {
  // Row i is the sorted sequence nums1[i] + nums2[0], nums1[i] + nums2[1], ...
  // Merge the rows with a min-heap that holds each row's next candidate.
  const heap = new MinHeap();
  for (let i = 0; i < Math.min(k, nums1.length); i++) heap.push([nums1[i] + nums2[0], i, 0]);
  const result: number[][] = [];
  while (heap.size > 0 && result.length < k) {
    const [, i, j] = heap.pop();
    result.push([nums1[i], nums2[j]]);
    if (j + 1 < nums2.length) heap.push([nums1[i] + nums2[j + 1], i, j + 1]);
  }
  return result;
}
