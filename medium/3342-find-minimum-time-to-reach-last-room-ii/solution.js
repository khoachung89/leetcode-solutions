// Minimal binary min-heap of [time, cell] pairs.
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

/**
 * @param {number[][]} moveTime
 * @return {number}
 */
var minTimeToReach = function (moveTime) {
  const n = moveTime.length;
  const m = moveTime[0].length;
  const dist = new Array(n * m).fill(Infinity);
  dist[0] = 0;
  const heap = new MinHeap();
  heap.push([0, 0]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (heap.size > 0) {
    const [d, cell] = heap.pop();
    if (d > dist[cell]) continue;
    const i = Math.floor(cell / m);
    const j = cell % m;
    if (i === n - 1 && j === m - 1) return d;
    const cost = ((i + j) % 2) + 1; // moves alternate 1, 2, 1, ... and so does the parity of i + j
    for (const [di, dj] of dirs) {
      const ni = i + di;
      const nj = j + dj;
      if (ni < 0 || ni >= n || nj < 0 || nj >= m) continue;
      const nd = Math.max(d, moveTime[ni][nj]) + cost;
      if (nd < dist[ni * m + nj]) {
        dist[ni * m + nj] = nd;
        heap.push([nd, ni * m + nj]);
      }
    }
  }
  return -1;
};

module.exports = { minTimeToReach };
