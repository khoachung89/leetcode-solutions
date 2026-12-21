export function maxTotalValue(nums: number[], k: number): number {
  const n = nums.length;
  const hi: number[][] = [nums.slice()];
  const lo: number[][] = [nums.slice()];
  for (let j = 1; 1 << j <= n; j++) {
    const ph = hi[j - 1], pl = lo[j - 1];
    const half = 1 << (j - 1);
    const size = n - (1 << j) + 1;
    const h = new Array<number>(size), l = new Array<number>(size);
    for (let i = 0; i < size; i++) {
      h[i] = Math.max(ph[i], ph[i + half]);
      l[i] = Math.min(pl[i], pl[i + half]);
    }
    hi.push(h);
    lo.push(l);
  }
  const value = (left: number, right: number): number => {
    const b = 31 - Math.clz32(right - left + 1);
    const r = right - (1 << b) + 1;
    return Math.max(hi[b][left], hi[b][r]) - Math.min(lo[b][left], lo[b][r]);
  };

  // Max-heap of [value, left, right].
  const heap: [number, number, number][] = [];
  const push = (item: [number, number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] >= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i;
        if (a < heap.length && heap[a][0] > heap[m][0]) m = a;
        if (b < heap.length && heap[b][0] > heap[m][0]) m = b;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };

  for (let left = 0; left < n; left++) push([value(left, n - 1), left, n - 1]);
  let total = 0;
  for (let t = 0; t < k; t++) {
    const [v, left, right] = pop();
    total += v;
    if (right > left) push([value(left, right - 1), left, right - 1]);
  }
  return total;
}
