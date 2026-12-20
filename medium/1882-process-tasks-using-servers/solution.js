/**
 * @param {number[]} servers
 * @param {number[]} tasks
 * @return {number[]}
 */
var assignTasks = function (servers, tasks) {
  const free = new Heap(); // [weight, index]
  const busy = new Heap(); // [time it becomes free, weight, index]
  servers.forEach((w, i) => free.push([w, i]));
  const ans = [];
  let t = 0;
  for (let j = 0; j < tasks.length; j++) {
    t = Math.max(t, j); // task j arrives at second j
    if (free.size() === 0) t = Math.max(t, busy.peek()[0]); // jump to the first release
    while (busy.size() > 0 && busy.peek()[0] <= t) {
      const [, w, i] = busy.pop();
      free.push([w, i]);
    }
    const [w, i] = free.pop();
    ans.push(i);
    busy.push([t + tasks[j], w, i]);
  }
  return ans;
};

/** Binary min-heap of number tuples, compared lexicographically. */
class Heap {
  constructor() {
    this.a = [];
  }
  static less(x, y) {
    for (let k = 0; k < x.length; k++) if (x[k] !== y[k]) return x[k] < y[k];
    return false;
  }
  size() {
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
      if (!Heap.less(a[i], a[p])) break;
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
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && Heap.less(a[l], a[m])) m = l;
        if (r < a.length && Heap.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

module.exports = { assignTasks };
