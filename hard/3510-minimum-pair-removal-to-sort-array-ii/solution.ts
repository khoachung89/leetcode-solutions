export function minimumPairRemoval(nums: number[]): number {
  const n = nums.length;
  const val = [...nums];
  const prv = new Int32Array(n), nxt = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    prv[i] = i - 1;
    nxt[i] = i + 1 < n ? i + 1 : -1;
  }
  const alive: boolean[] = new Array(n).fill(true);

  // binary min-heap of [sum, leftIndex]
  const heap: [number, number][] = [];
  const less = (a: [number, number], b: [number, number]): boolean =>
    a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  const push = (item: [number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!less(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const pop = (): [number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < heap.length && less(heap[l], heap[m])) m = l;
        if (r < heap.length && less(heap[r], heap[m])) m = r;
        if (m === i) break;
        [heap[i], heap[m]] = [heap[m], heap[i]];
        i = m;
      }
    }
    return top;
  };

  // number of adjacent pairs that are out of order
  let bad = 0;
  for (let i = 0; i + 1 < n; i++) {
    if (val[i] > val[i + 1]) bad++;
    push([val[i] + val[i + 1], i]);
  }

  let ops = 0;
  while (bad > 0) {
    const [s, i] = pop();
    const j = alive[i] ? nxt[i] : -1;
    if (j === -1 || val[i] + val[j] !== s) continue; // stale entry
    const p = prv[i], q = nxt[j];
    // remove the contributions of the three pairs that change
    if (p !== -1 && val[p] > val[i]) bad--;
    if (val[i] > val[j]) bad--;
    if (q !== -1 && val[j] > val[q]) bad--;
    // merge j into i
    val[i] = s;
    alive[j] = false;
    nxt[i] = q;
    if (q !== -1) prv[q] = i;
    // add the contributions of the two new pairs
    if (p !== -1) {
      if (val[p] > val[i]) bad++;
      push([val[p] + val[i], p]);
    }
    if (q !== -1) {
      if (val[i] > val[q]) bad++;
      push([val[i] + val[q], i]);
    }
    ops++;
  }
  return ops;
}
