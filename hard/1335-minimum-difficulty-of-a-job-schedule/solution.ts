export function minDifficulty(jobDifficulty: number[], d: number): number {
  const n = jobDifficulty.length;
  if (n < d) return -1;
  let prev: number[] = new Array(n + 1).fill(Infinity);
  prev[0] = 0;
  for (let day = 1; day <= d; day++) {
    const cur: number[] = new Array(n + 1).fill(Infinity);
    for (let i = day; i <= n - (d - day); i++) {
      let hardest = 0;
      for (let p = i - 1; p >= day - 1; p--) {
        hardest = Math.max(hardest, jobDifficulty[p]);
        if (prev[p] + hardest < cur[i]) cur[i] = prev[p] + hardest;
      }
    }
    prev = cur;
  }
  return prev[n];
}
