type Loc = [number, string]; // [score, name]

class Heap<T> {
  private a: T[] = [];

  constructor(private less: (x: T, y: T) => boolean) {} // true when x should sit above y

  get size(): number {
    return this.a.length;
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
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

// x is better than y: higher score, or same score and smaller name
const better = (x: Loc, y: Loc): boolean => x[0] > y[0] || (x[0] === y[0] && x[1] < y[1]);

export class SORTracker {
  private shown = new Heap<Loc>((x, y) => better(y, x)); // best `gets` locations; top = worst of them
  private rest = new Heap<Loc>(better); // everything else; top = best of them

  add(name: string, score: number): void {
    // the new location competes with the shown ones; whoever loses moves to `rest`
    this.shown.push([score, name]);
    this.rest.push(this.shown.pop());
  }

  get(): string {
    // the i-th best is the best location not yet among the first i - 1
    const top = this.rest.pop();
    this.shown.push(top);
    return top[1];
  }
}
