class MinHeap<T> {
  private a: T[] = [];
  constructor(private less: (x: T, y: T) => boolean) {}
  get size(): number { return this.a.length; }
  peek(): T { return this.a[0]; }
  push(x: T): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): T {
    const a = this.a, top = a[0], last = a.pop()!;
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

export function smallestChair(times: number[][], targetFriend: number): number {
  const order = times.map((_, i) => i).sort((x, y) => times[x][0] - times[y][0]);
  const free = new MinHeap<number>((x, y) => x < y);
  const busy = new MinHeap<[number, number]>((x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]));
  let nextNew = 0;
  for (const i of order) {
    const [arrive, leave] = times[i];
    while (busy.size && busy.peek()[0] <= arrive) free.push(busy.pop()[1]);
    const chair = free.size ? free.pop() : nextNew++;
    if (i === targetFriend) return chair;
    busy.push([leave, chair]);
  }
  return -1;
}
