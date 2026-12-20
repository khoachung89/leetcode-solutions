export function minimumTime(grid: number[][]): number {
  // Stuck at the start: no neighbour can be entered at time 1.
  if (grid[0][1] > 1 && grid[1][0] > 1) return -1;
  const rows = grid.length;
  const cols = grid[0].length;
  const dist: number[] = new Array(rows * cols).fill(Infinity);
  dist[0] = 0;
  // binary min-heap of [time, cellIndex]
  const heap: [number, number][] = [[0, 0]];
  const push = (item: [number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const dr = [1, -1, 0, 0];
  const dc = [0, 0, 1, -1];
  while (heap.length > 0) {
    const [t, idx] = pop();
    if (t > dist[idx]) continue;
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    if (r === rows - 1 && c === cols - 1) return t;
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      let nt = t + 1;
      const need = grid[nr][nc];
      // bounce back and forth; arrival keeps the parity of t + 1
      if (nt < need) nt = need + ((need - nt) & 1);
      const ni = nr * cols + nc;
      if (nt < dist[ni]) {
        dist[ni] = nt;
        push([nt, ni]);
      }
    }
  }
  return -1;
}
