class MinHeap {
  private a: number[] = [];
  get size(): number { return this.a.length; }
  peek(): number { return this.a[0]; }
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
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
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

export function maxEvents(events: number[][]): number {
  // Sweep the days; on each day attend the open event that ends soonest.
  events.sort((x, y) => x[0] - y[0]);
  const heap = new MinHeap(); // end days of started, unattended events
  const n = events.length;
  let i = 0, day = 0, attended = 0;
  while (i < n || heap.size) {
    if (!heap.size) day = Math.max(day, events[i][0]); // jump over empty days
    while (i < n && events[i][0] <= day) heap.push(events[i++][1]);
    while (heap.size && heap.peek() < day) heap.pop(); // already over
    if (heap.size) {
      heap.pop();
      attended++;
      day++;
    }
  }
  return attended;
}
