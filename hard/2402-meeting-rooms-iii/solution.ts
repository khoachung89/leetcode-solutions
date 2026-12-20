// Binary min-heap ordered by `less(a, b)`.
class Heap<T> {
  private a: T[] = [];
  constructor(private less: (x: T, y: T) => boolean) {}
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
      if (!this.less(a[i], a[p])) break;
      [a[p], a[i]] = [a[i], a[p]];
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
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

export function mostBooked(n: number, meetings: number[][]): number {
  const sorted = meetings.slice().sort((x, y) => x[0] - y[0]);
  const free = new Heap<number>((x, y) => x < y);
  for (let i = 0; i < n; i++) free.push(i);
  // [end time, room]; end times can pass 2^31 but stay exact in a double.
  const busy = new Heap<[number, number]>((x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]));
  const count: number[] = new Array(n).fill(0);
  for (const [start, end] of sorted) {
    while (busy.size > 0 && busy.peek()[0] <= start) free.push(busy.pop()[1]);
    let room: number;
    if (free.size > 0) {
      room = free.pop();
      busy.push([end, room]);
    } else {
      const [finish, r] = busy.pop();
      room = r;
      busy.push([finish + end - start, room]);
    }
    count[room]++;
  }
  let best = 0;
  for (let room = 1; room < n; room++) if (count[room] > count[best]) best = room;
  return best;
}
