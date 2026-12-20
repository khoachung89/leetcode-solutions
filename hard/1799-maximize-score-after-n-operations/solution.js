/**
 * @param {number[]} nums
 * @return {number}
 */
var maxScore = function (nums) {
  const m = nums.length;
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const g = nums.map((a) => nums.map((b) => gcd(a, b)));
  // dp[mask]: best score once exactly the elements in `mask` have been used.
  const dp = new Array(1 << m).fill(-1);
  dp[0] = 0;
  for (let mask = 0; mask < 1 << m; mask++) {
    if (dp[mask] < 0) continue;
    let bits = 0;
    for (let x = mask; x; x &= x - 1) bits++;
    const op = (bits >> 1) + 1; // number of the next operation
    const free = [];
    for (let i = 0; i < m; i++) if (!((mask >> i) & 1)) free.push(i);
    // Any pair of unused elements may be the next operation.
    for (let a = 0; a < free.length; a++) {
      for (let b = a + 1; b < free.length; b++) {
        const i = free[a];
        const j = free[b];
        const next = mask | (1 << i) | (1 << j);
        const cand = dp[mask] + op * g[i][j];
        if (cand > dp[next]) dp[next] = cand;
      }
    }
  }
  return dp[(1 << m) - 1];
};

module.exports = { maxScore };
