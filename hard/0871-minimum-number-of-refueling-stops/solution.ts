// Binary max-heap of numbers.
class MaxHeap {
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
      if (a[p] >= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop() as number;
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

export function minRefuelStops(target: number, startFuel: number, stations: number[][]): number {
  // reach = farthest position we can get to; the heap holds fuel of passed, unused stations.
  const heap = new MaxHeap();
  let reach = startFuel;
  let stops = 0;
  let i = 0;
  while (reach < target) {
    while (i < stations.length && stations[i][0] <= reach) {
      heap.push(stations[i][1]);
      i++;
    }
    if (heap.size === 0) return -1;
    reach += heap.pop(); // take the biggest tank we passed
    stops++;
  }
  return stops;
}
