/**
 * @param {number[][]} heights
 * @return {number}
 */
var minimumEffortPath = function (heights) {
  const rows = heights.length, cols = heights[0].length;
  const best = new Array(rows * cols).fill(Infinity); // smallest max-step to reach each cell
  best[0] = 0;
  const heap = new MinHeap();
  heap.push([0, 0]); // [effort, cell index]
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (heap.size() > 0) {
    const [effort, id] = heap.pop();
    if (id === rows * cols - 1) return effort; // first pop of the target is final
    if (effort > best[id]) continue; // stale entry
    const r = Math.floor(id / cols), c = id % cols;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const cand = Math.max(effort, Math.abs(heights[nr][nc] - heights[r][c]));
      const nid = nr * cols + nc;
      if (cand < best[nid]) {
        best[nid] = cand;
        heap.push([cand, nid]);
      }
    }
  }
  return 0;
};

/** Binary min-heap of [priority, value] pairs. */
class MinHeap {
  constructor() { this.a = []; }
  size() { return this.a.length; }
  push(x) {
    const a = this.a;
    a.push(x);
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
        const l = 2 * i + 1, r = l + 1;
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

module.exports = { minimumEffortPath };
