class Heap {
  constructor(less) {
    this.a = [];
    this.less = less; // less(x, y) is true when x should sit above y
  }
  get size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(x) {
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
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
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
const better = (x, y) => x[0] > y[0] || (x[0] === y[0] && x[1] < y[1]);

class SORTracker {
  constructor() {
    this.shown = new Heap((x, y) => better(y, x)); // best `gets` locations; top = worst of them
    this.rest = new Heap(better); // everything else; top = best of them
  }

  /**
   * @param {string} name
   * @param {number} score
   * @return {void}
   */
  add(name, score) {
    // the new location competes with the shown ones; whoever loses moves to `rest`
    this.shown.push([score, name]);
    this.rest.push(this.shown.pop());
  }

  /**
   * @return {string}
   */
  get() {
    // the i-th best is the best location not yet among the first i - 1
    const top = this.rest.pop();
    this.shown.push(top);
    return top[1];
  }
}

module.exports = { SORTracker };
