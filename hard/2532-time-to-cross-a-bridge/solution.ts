// Minimal binary heap; `before(a, b)` is true when a must come out before b.
class Heap<T> {
  private a: T[] = [];
  constructor(private before: (x: T, y: T) => boolean) {}
  get size(): number {
    return this.a.length;
  }
  peek(): T {
    return this.a[0];
  }
  push(x: T): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): T {
    const a = this.a;
    const top = a[0];
    const last = a.pop() as T;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && this.before(a[l], a[m])) m = l;
        if (r < a.length && this.before(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

export function findCrossingTime(n: number, k: number, time: number[][]): number {
  // time[i] = [right, pick, left, put]; the least efficient waiter (larger right + left,
  // then larger index) crosses first.
  const eff = (i: number): number => time[i][0] + time[i][2];
  const lessEfficientFirst = (a: number, b: number): boolean =>
    eff(a) > eff(b) || (eff(a) === eff(b) && a > b);
  const earliestFirst = (a: [number, number], b: [number, number]): boolean => a[0] < b[0];
  const waitLeft = new Heap<number>(lessEfficientFirst);
  const waitRight = new Heap<number>(lessEfficientFirst);
  const busyLeft = new Heap<[number, number]>(earliestFirst); // [finish putting, i]
  const busyRight = new Heap<[number, number]>(earliestFirst); // [finish picking, i]
  for (let i = 0; i < k; i++) waitLeft.push(i);
  let now = 0;
  for (;;) {
    while (busyLeft.size > 0 && busyLeft.peek()[0] <= now) waitLeft.push(busyLeft.pop()[1]);
    while (busyRight.size > 0 && busyRight.peek()[0] <= now) waitRight.push(busyRight.pop()[1]);

    if (waitRight.size > 0) {
      const i = waitRight.pop();
      now += time[i][2];
      if (n === 0 && waitRight.size === 0 && busyRight.size === 0) return now;
      busyLeft.push([now + time[i][3], i]);
    } else if (n > 0 && waitLeft.size > 0) {
      const i = waitLeft.pop();
      now += time[i][0];
      n--;
      busyRight.push([now + time[i][1], i]);
    } else {
      let next = Infinity;
      if (busyLeft.size > 0) next = busyLeft.peek()[0];
      if (busyRight.size > 0) next = Math.min(next, busyRight.peek()[0]);
      now = next;
    }
  }
}
