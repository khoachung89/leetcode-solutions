/**
 * @param {number[][]} grid
 * @param {number[]} queries
 * @return {number[]}
 */
var maxPoints = function (grid, queries) {
  const m = grid.length, n = grid[0].length;
  // binary min-heap of [value, cellIndex]
  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return top;
  };

  const order = queries.map((_, i) => i).sort((a, b) => queries[a] - queries[b]);
  const answer = new Array(queries.length).fill(0);
  const seen = new Uint8Array(m * n);
  seen[0] = 1;
  push([grid[0][0], 0]);
  const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
  let count = 0;
  for (const qi of order) {
    const q = queries[qi];
    while (heap.length > 0 && heap[0][0] < q) {
      const [, cell] = pop();
      count++;
      const r = Math.floor(cell / n), c = cell % n;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        const id = nr * n + nc;
        if (seen[id]) continue;
        seen[id] = 1;
        push([grid[nr][nc], id]);
      }
    }
    answer[qi] = count;
  }
  return answer;
};

module.exports = { maxPoints };
