// Minimal binary heap; `before(a, b)` is true when a must come out before b.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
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
      if (!this.before(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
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

/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} time
 * @return {number}
 */
function findCrossingTime(n, k, time) {
  // time[i] = [right, pick, left, put]; the least efficient waiter (larger right + left,
  // then larger index) crosses first.
  const eff = (i) => time[i][0] + time[i][2];
  const lessEfficientFirst = (a, b) => eff(a) > eff(b) || (eff(a) === eff(b) && a > b);
  const earliestFirst = (a, b) => a[0] < b[0];
  const waitLeft = new Heap(lessEfficientFirst);
  const waitRight = new Heap(lessEfficientFirst);
  const busyLeft = new Heap(earliestFirst); // [finish putting, i]
  const busyRight = new Heap(earliestFirst); // [finish picking, i]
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

module.exports = { findCrossingTime };
