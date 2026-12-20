export function minInterval(intervals: number[][], queries: number[]): number[] {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]); // by left end
  const order = queries.map((_, i) => i).sort((a, b) => queries[a] - queries[b]);
  const ans: number[] = new Array(queries.length).fill(-1);
  const heap = new MinHeap(); // [size, right] of intervals that started at or before the query
  let i = 0;
  for (const q of order) {
    const x = queries[q];
    while (i < sorted.length && sorted[i][0] <= x) {
      heap.push([sorted[i][1] - sorted[i][0] + 1, sorted[i][1]]);
      i++;
    }
    while (heap.size() > 0 && heap.peek()[1] < x) heap.pop(); // ended before x: useless now and later
    if (heap.size() > 0) ans[q] = heap.peek()[0];
  }
  return ans;
}

/** Binary min-heap of [size, right] pairs ordered by size. */
class MinHeap {
  private a: [number, number][] = [];

  size(): number {
    return this.a.length;
  }

  peek(): [number, number] {
    return this.a[0];
  }

  push(item: [number, number]): void {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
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
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}
