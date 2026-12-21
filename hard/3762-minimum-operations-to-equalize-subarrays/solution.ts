export function minOperations(nums: number[], k: number, queries: number[][]): number[] {
  const n = nums.length;
  // brk[i]: how many neighbours (j-1, j) with j <= i have different remainders mod k.
  const brk: number[] = new Array(n).fill(0);
  for (let i = 1; i < n; i++) brk[i] = brk[i - 1] + (nums[i] % k !== nums[i - 1] % k ? 1 : 0);

  const vals = [...new Set(nums)].sort((a, b) => a - b);
  const m = vals.length;
  const rank = new Map<number, number>(vals.map((v, i) => [v, i]));

  // Persistent segment tree over value ranks; version i holds nums[0..i). Node 0 is empty.
  const left: number[] = [0], right: number[] = [0], cnt: number[] = [0], sm: number[] = [0];
  function insert(prev: number, lo: number, hi: number, pos: number, v: number): number {
    const node = cnt.length;
    left.push(left[prev]);
    right.push(right[prev]);
    cnt.push(cnt[prev] + 1);
    sm.push(sm[prev] + v);
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) left[node] = insert(left[prev], lo, mid, pos, v);
      else right[node] = insert(right[prev], mid + 1, hi, pos, v);
    }
    return node;
  }
  const roots: number[] = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) roots[i + 1] = insert(roots[i], 0, m - 1, rank.get(nums[i])!, nums[i]);

  return queries.map(([l, r]) => {
    if (brk[r] - brk[l] > 0) return -1;
    const size = r - l + 1;
    let a = roots[l], b = roots[r + 1];
    // Walk down to the median, collecting count and sum of everything to its left.
    let want = size >> 1;
    let lo = 0, hi = m - 1;
    let belowCnt = 0, belowSum = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const c = cnt[left[b]] - cnt[left[a]];
      if (want < c) {
        a = left[a];
        b = left[b];
        hi = mid;
      } else {
        want -= c;
        belowCnt += c;
        belowSum += sm[left[b]] - sm[left[a]];
        a = right[a];
        b = right[b];
        lo = mid + 1;
      }
    }
    const med = vals[lo];
    const total = sm[roots[r + 1]] - sm[roots[l]];
    const aboveCnt = size - belowCnt;
    const aboveSum = total - belowSum;
    const ops = med * belowCnt - belowSum + (aboveSum - med * aboveCnt);
    return ops / k;
  });
}
