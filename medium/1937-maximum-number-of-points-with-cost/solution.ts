export function maxPoints(points: number[][]): number {
  const n = points[0].length;
  let prev = points[0].slice(); // best total ending at each column of the current row
  const left: number[] = new Array(n);
  const right: number[] = new Array(n);
  for (let r = 1; r < points.length; r++) {
    // left[c] = max over k <= c of prev[k] - (c - k); right[c] the same for k >= c.
    left[0] = prev[0];
    for (let c = 1; c < n; c++) left[c] = Math.max(left[c - 1] - 1, prev[c]);
    right[n - 1] = prev[n - 1];
    for (let c = n - 2; c >= 0; c--) right[c] = Math.max(right[c + 1] - 1, prev[c]);
    const cur: number[] = new Array(n);
    for (let c = 0; c < n; c++) cur[c] = points[r][c] + Math.max(left[c], right[c]);
    prev = cur;
  }
  let best = -Infinity;
  for (const v of prev) best = Math.max(best, v);
  return best;
}
