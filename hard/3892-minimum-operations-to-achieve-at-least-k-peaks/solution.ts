export function minOperations(nums: number[], k: number): number {
  const n = nums.length;
  if (k === 0) return 0;
  if (k > Math.floor(n / 2)) return -1; // peaks cannot touch on the circle
  // cost of making i a peak by raising nums[i] alone
  const val: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    val[i] = Math.max(0, Math.max(nums[(i - 1 + n) % n], nums[(i + 1) % n]) + 1 - nums[i]);
  }
  const left = Array.from({ length: n }, (_, i) => (i - 1 + n) % n);
  const right = Array.from({ length: n }, (_, i) => (i + 1) % n);
  const alive: boolean[] = new Array(n).fill(true);

  // binary min-heap of [value, index]
  const heap: [number, number][] = [];
  const push = (item: [number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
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
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  for (let i = 0; i < n; i++) push([val[i], i]);

  let total = 0;
  for (let step = 0; step < k; step++) {
    let v = 0, x = 0;
    for (;;) {
      [v, x] = pop();
      if (alive[x] && v === val[x]) break;
    }
    total += v;
    if (step === k - 1) break;
    // regret: picking the merged node later means "take l and r instead of x"
    const l = left[x], r = right[x];
    val[x] = val[l] + val[r] - val[x];
    alive[l] = alive[r] = false;
    left[x] = left[l];
    right[left[x]] = x;
    right[x] = right[r];
    left[right[x]] = x;
    push([val[x], x]);
  }
  return total;
}
