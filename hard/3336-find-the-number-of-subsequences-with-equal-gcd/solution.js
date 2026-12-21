function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencePairCount = function (nums) {
  const MOD = 1000000007;
  const m = Math.max(...nums);
  const w = m + 1;
  // dp[a * w + b]: ways so far with gcd(seq1) = a and gcd(seq2) = b (0 = still empty)
  let dp = new Array(w * w).fill(0);
  dp[0] = 1;
  for (const x of nums) {
    const g = new Array(w);
    for (let v = 0; v < w; v++) g[v] = gcd(v, x); // gcd(0, x) = x
    const nxt = dp.slice(); // x skipped
    for (let a = 0; a < w; a++) {
      const target = g[a] * w;
      for (let b = 0; b < w; b++) {
        const v = dp[a * w + b];
        if (v === 0) continue;
        nxt[target + b] = (nxt[target + b] + v) % MOD; // x joins seq1
        nxt[a * w + g[b]] = (nxt[a * w + g[b]] + v) % MOD; // x joins seq2
      }
    }
    dp = nxt;
  }
  let answer = 0;
  for (let v = 1; v < w; v++) answer = (answer + dp[v * w + v]) % MOD;
  return answer;
};

module.exports = { subsequencePairCount };
