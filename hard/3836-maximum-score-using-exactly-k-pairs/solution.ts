export function maxScore(nums1: number[], nums2: number[], k: number): number {
  const n = nums1.length, m = nums2.length;
  const NEG = -Infinity;
  // prev[i][j]: best score with t-1 pairs among nums1[:i] and nums2[:j]
  let prev: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let t = 0; t < k; t++) {
    const cur: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(NEG));
    for (let i = 1; i <= n; i++) {
      const a = nums1[i - 1];
      for (let j = 1; j <= m; j++) {
        let best = Math.max(cur[i - 1][j], cur[i][j - 1]);
        if (prev[i - 1][j - 1] !== NEG) best = Math.max(best, prev[i - 1][j - 1] + a * nums2[j - 1]);
        cur[i][j] = best;
      }
    }
    prev = cur;
  }
  return prev[n][m];
}
