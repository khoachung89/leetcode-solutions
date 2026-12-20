// A small binary min-heap of integers.
class MinHeap {
  constructor() {
    this.a = [];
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
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

class DinnerPlates {
  /** @param {number} capacity */
  constructor(capacity) {
    this.cap = capacity;
    this.stacks = []; // the last stack is always non-empty
    // Indexes that may have room; stale entries are skipped lazily.
    this.free = new MinHeap();
  }

  /** @param {number} val */
  push(val) {
    const { free, stacks } = this;
    while (free.size && (free.peek() >= stacks.length || stacks[free.peek()].length === this.cap)) free.pop();
    if (free.size) {
      stacks[free.peek()].push(val);
    } else {
      stacks.push([val]);
      if (this.cap > 1) free.push(stacks.length - 1);
    }
  }

  /** @return {number} */
  pop() {
    if (!this.stacks.length) return -1;
    return this.popAtStack(this.stacks.length - 1);
  }

  /**
   * @param {number} index
   * @return {number}
   */
  popAtStack(index) {
    const stacks = this.stacks;
    if (index >= stacks.length || !stacks[index].length) return -1;
    if (stacks[index].length === this.cap) this.free.push(index); // it is about to get room
    const val = stacks[index].pop();
    while (stacks.length && !stacks[stacks.length - 1].length) stacks.pop();
    return val;
  }
}

module.exports = { DinnerPlates };
