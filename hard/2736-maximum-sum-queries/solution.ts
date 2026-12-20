export function maximumSumQueries(nums1: number[], nums2: number[], queries: number[][]): number[] {
  const pairs = nums1.map((a, i) => [a, nums2[i]]).sort((p, q) => q[0] - p[0]);
  const order = queries.map((_, i) => i).sort((p, q) => queries[q][0] - queries[p][0]);
  const ys: number[] = []; // increasing from bottom to top
  const sums: number[] = []; // decreasing from bottom to top
  const ans: number[] = new Array(queries.length).fill(-1);
  let j = 0;
  for (const qi of order) {
    const [x, y] = queries[qi];
    // Add every pair whose first value qualifies; keep only non-dominated ones.
    while (j < pairs.length && pairs[j][0] >= x) {
      const [a, b] = pairs[j++];
      while (sums.length && sums[sums.length - 1] <= a + b) {
        ys.pop();
        sums.pop();
      }
      if (!ys.length || ys[ys.length - 1] < b) {
        ys.push(b);
        sums.push(a + b);
      }
    }
    let lo = 0;
    let hi = ys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] < y) lo = mid + 1;
      else hi = mid;
    }
    if (lo < ys.length) ans[qi] = sums[lo];
  }
  return ans;
}
