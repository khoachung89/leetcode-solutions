class MaxHeap {
  private a: number[];
  constructor(items: number[]) {
    this.a = items.slice();
    for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.down(i);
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
    if (a.length) {
      a[0] = last;
      this.down(0);
    }
    return top;
  }
  private down(i: number): void {
    const a = this.a;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < a.length && a[l] > a[m]) m = l;
      if (r < a.length && a[r] > a[m]) m = r;
      if (m === i) return;
      [a[m], a[i]] = [a[i], a[m]];
      i = m;
    }
  }
}

export function isPossible(target: number[]): boolean {
  // Work backwards: the largest value was the last one written.
  if (target.length === 1) return target[0] === 1;
  let total = target.reduce((s, x) => s + x, 0); // at most 5e13, exact in a double
  const heap = new MaxHeap(target);
  for (;;) {
    const x = heap.pop();
    const rest = total - x; // sum of all the other values
    if (x === 1 || rest === 1) return true;
    if (x <= rest) return false;
    const prev = x % rest; // undo many steps at once
    if (prev === 0) return false;
    heap.push(prev);
    total = rest + prev;
  }
}
