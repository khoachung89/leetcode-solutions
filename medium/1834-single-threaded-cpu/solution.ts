// Min-heap of [processingTime, index] pairs.
class PairHeap {
  private a: [number, number][] = [];
  get size(): number {
    return this.a.length;
  }
  private less(x: [number, number], y: [number, number]): boolean {
    return x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1];
  }
  push(item: [number, number]): void {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): [number, number] {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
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
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

export function getOrder(tasks: number[][]): number[] {
  const n = tasks.length;
  const byArrival = [...tasks.keys()].sort((x, y) => tasks[x][0] - tasks[y][0]);
  const ready = new PairHeap();
  const result: number[] = [];
  let time = 0;
  let j = 0;
  while (result.length < n) {
    if (ready.size === 0 && time < tasks[byArrival[j]][0]) {
      time = tasks[byArrival[j]][0]; // CPU idles until the next arrival
    }
    while (j < n && tasks[byArrival[j]][0] <= time) {
      const i = byArrival[j++];
      ready.push([tasks[i][1], i]);
    }
    const [duration, i] = ready.pop();
    time += duration;
    result.push(i);
  }
  return result;
}
