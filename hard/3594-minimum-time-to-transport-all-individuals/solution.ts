export function minTime(n: number, k: number, m: number, time: number[], mul: number[]): number {
  const full = (1 << n) - 1;
  // slowest person and size of every group
  const slowest = new Array<number>(full + 1).fill(0);
  const pop = new Array<number>(full + 1).fill(0);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    slowest[mask] = Math.max(slowest[mask & (mask - 1)], time[low]);
    pop[mask] = pop[mask & (mask - 1)] + 1;
  }
  // state id: (mask * m + stage) * 2 + side, side 0 = boat at the camp, 1 = far side
  const id = (mask: number, stage: number, side: number): number => (mask * m + stage) * 2 + side;
  const dist = new Array<number>((full + 1) * m * 2).fill(Infinity);

  // binary min-heap of [time, mask, stage, side]
  type Item = [number, number, number, number];
  const heap: Item[] = [];
  const push = (item: Item): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop1 = (): Item => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return top;
  };
  const relax = (d: number, mask: number, stage: number, side: number): void => {
    const key = id(mask, stage, side);
    if (d < dist[key]) {
      dist[key] = d;
      push([d, mask, stage, side]);
    }
  };

  relax(0, full, 0, 0);
  while (heap.length) {
    const [d, mask, stage, side] = pop1();
    if (d > dist[id(mask, stage, side)]) continue;
    if (mask === 0) return d;
    if (side === 0) {
      // send any group of at most k people across
      for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
        if (pop[sub] > k) continue;
        const t = slowest[sub] * mul[stage];
        relax(d + t, mask ^ sub, (stage + Math.floor(t)) % m, 1);
      }
    } else {
      // one person on the far side brings the boat back
      const there = full ^ mask;
      for (let r = 0; r < n; r++) {
        if (((there >> r) & 1) === 0) continue;
        const t = time[r] * mul[stage];
        relax(d + t, mask | (1 << r), (stage + Math.floor(t)) % m, 0);
      }
    }
  }
  return -1;
}
