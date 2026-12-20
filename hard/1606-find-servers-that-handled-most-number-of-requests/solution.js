/** Binary min-heap ordered by a comparator. */
class MinHeap {
  constructor(less) {
    this.a = [];
    this.less = less;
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

/**
 * @param {number} k
 * @param {number[]} arrival
 * @param {number[]} load
 * @return {number[]}
 */
var busiestServers = function (k, arrival, load) {
  // Free servers are stored as "virtual" ids v >= i with v % k == server id, so the smallest
  // virtual id is the first free server at or after i % k, going round the circle.
  const free = new MinHeap((x, y) => x < y);
  for (let s = 0; s < k; s++) free.push(s);
  const busy = new MinHeap((x, y) => x[0] < y[0]); // [time it becomes free, server id]
  const handled = new Array(k).fill(0);
  for (let i = 0; i < arrival.length; i++) {
    const start = arrival[i];
    while (busy.size > 0 && busy.peek()[0] <= start) {
      const server = busy.pop()[1];
      free.push(i + ((((server - i) % k) + k) % k));
    }
    if (free.size === 0) continue; // every server is busy: the request is dropped
    const server = free.pop() % k;
    handled[server]++;
    busy.push([start + load[i], server]);
  }
  const most = Math.max(...handled);
  const result = [];
  for (let s = 0; s < k; s++) if (handled[s] === most) result.push(s);
  return result;
};

module.exports = { busiestServers };
