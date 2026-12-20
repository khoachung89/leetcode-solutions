export function countServers(n: number, logs: number[][], x: number, queries: number[]): number[] {
  const sorted = logs.slice().sort((a, b) => a[1] - b[1]);
  const order = queries.map((_, i) => i).sort((a, b) => queries[a] - queries[b]);
  const cnt: number[] = new Array(n + 1).fill(0); // requests per server inside the window
  let active = 0; // servers with at least one request in the window
  const ans: number[] = new Array(queries.length).fill(0);
  let lo = 0, hi = 0;
  for (const qi of order) {
    const q = queries[qi];
    while (hi < sorted.length && sorted[hi][1] <= q) {
      const s = sorted[hi][0];
      if (cnt[s] === 0) active++;
      cnt[s]++;
      hi++;
    }
    while (lo < hi && sorted[lo][1] < q - x) {
      const s = sorted[lo][0];
      cnt[s]--;
      if (cnt[s] === 0) active--;
      lo++;
    }
    ans[qi] = n - active;
  }
  return ans;
}
