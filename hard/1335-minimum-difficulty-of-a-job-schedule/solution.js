/**
 * @param {number[]} jobDifficulty
 * @param {number} d
 * @return {number}
 */
var minDifficulty = function (jobDifficulty, d) {
  const n = jobDifficulty.length;
  if (n < d) return -1;
  let prev = new Array(n + 1).fill(Infinity);
  prev[0] = 0;
  for (let day = 1; day <= d; day++) {
    const cur = new Array(n + 1).fill(Infinity);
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
};

module.exports = { minDifficulty };
