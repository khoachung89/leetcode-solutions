// Binary max-heap of numbers.
class MaxHeap {
  private a: number[];

  constructor(items: number[]) {
    this.a = items.slice();
    for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.down(i);
  }

  private down(i: number): void {
    const a = this.a;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < a.length && a[l] > a[m]) m = l;
      if (r < a.length && a[r] > a[m]) m = r;
      if (m === i) return;
      [a[i], a[m]] = [a[m], a[i]];
      i = m;
    }
  }

  // Replace the maximum with x and restore the heap.
  replaceTop(x: number): void {
    this.a[0] = x;
    this.down(0);
  }

  top(): number {
    return this.a[0];
  }
}

export function halveArray(nums: number[]): number {
  const heap = new MaxHeap(nums);
  const target = nums.reduce((s, x) => s + x, 0) / 2;
  let removed = 0;
  let ops = 0;
  while (removed < target) {
    const half = heap.top() / 2; // always halve the largest number
    removed += half;
    heap.replaceTop(half);
    ops++;
  }
  return ops;
}
