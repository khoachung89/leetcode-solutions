export function maxValue(events: number[][], k: number): number {
  const ev = events.map((e) => e.slice()).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const n = ev.length;
  // nxt[i]: first event that starts strictly after event i ends
  const nxt: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    let lo = i + 1, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ev[mid][0] > ev[i][1]) hi = mid;
      else lo = mid + 1;
    }
    nxt[i] = lo;
  }
  let prev: number[] = new Array(n + 1).fill(0);
  for (let j = 0; j < k; j++) {
    const cur: number[] = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      cur[i] = Math.max(cur[i + 1], ev[i][2] + prev[nxt[i]]);
    }
    prev = cur;
  }
  return prev[0];
}
