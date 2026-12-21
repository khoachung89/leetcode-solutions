class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  push(item) {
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
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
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

/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var minOperations = function (n, m) {
  const limit = 10 ** String(n).length;
  const isPrime = new Array(limit).fill(true);
  isPrime[0] = false;
  if (limit > 1) isPrime[1] = false;
  for (let i = 2; i * i < limit; i++) {
    if (isPrime[i]) for (let j = i * i; j < limit; j += i) isPrime[j] = false;
  }
  if (isPrime[n] || isPrime[m]) return -1;
  const dist = new Array(limit).fill(Infinity);
  dist[n] = n;
  const heap = new MinHeap();
  heap.push([n, n]);
  while (heap.size) {
    const [d, x] = heap.pop();
    if (d > dist[x]) continue;
    if (x === m) return d;
    for (let p = 1; p < limit; p *= 10) {
      const digit = Math.floor(x / p) % 10;
      const next = [];
      if (digit < 9) next.push(x + p);
      if (digit > 0) next.push(x - p);
      for (const y of next) {
        if (!isPrime[y] && d + y < dist[y]) {
          dist[y] = d + y;
          heap.push([d + y, y]);
        }
      }
    }
  }
  return -1;
};

module.exports = { minOperations };
