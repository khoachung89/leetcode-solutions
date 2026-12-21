export function minPartitionScore(nums: number[], k: number): number {
  const n = nums.length;
  const pre: number[] = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  // value of the piece nums[p..i-1]; at most about 5e13, exact in a double
  const cost = (p: number, i: number): number => {
    const s = pre[i] - pre[p];
    return (s * (s + 1)) / 2;
  };

  let prev: number[] = new Array(n + 1).fill(Infinity); // best score of nums[0..i-1] in j - 1 pieces
  for (let i = 1; i <= n; i++) prev[i] = cost(0, i);

  for (let j = 2; j <= k; j++) {
    const cur: number[] = new Array(n + 1).fill(Infinity);
    // Divide and conquer: the best split point never moves left as i grows.
    const solve = (lo: number, hi: number, optlo: number, opthi: number): void => {
      if (lo > hi) return;
      const mid = (lo + hi) >> 1;
      let best = Infinity, arg = optlo;
      const top = Math.min(mid - 1, opthi);
      for (let p = optlo; p <= top; p++) {
        const v = prev[p] + cost(p, mid);
        if (v < best) {
          best = v;
          arg = p;
        }
      }
      cur[mid] = best;
      solve(lo, mid - 1, optlo, arg);
      solve(mid + 1, hi, arg, opthi);
    };
    solve(j, n, j - 1, n - 1);
    prev = cur;
  }
  return prev[n];
}
