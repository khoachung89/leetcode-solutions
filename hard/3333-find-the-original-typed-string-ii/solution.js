const MOD = 1_000_000_007n;

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var possibleStringCount = function (word, k) {
  const M = 1_000_000_007;
  const runs = [];
  for (let i = 0; i < word.length; ) {
    let j = i;
    while (j < word.length && word[j] === word[i]) j++;
    runs.push(j - i);
    i = j;
  }
  let total = 1n;
  for (const r of runs) total = (total * BigInt(r)) % MOD;
  const m = runs.length;
  if (m >= k) return Number(total); // every choice already has length >= m >= k
  // Count choices whose length is below k. Each run keeps 1 letter plus 0..r-1 extras;
  // the extras must total at most k - 1 - m.
  const limit = k - 1 - m;
  let dp = new Array(limit + 1).fill(0);
  dp[0] = 1; // dp[e] = ways to use exactly e extras so far
  const pre = new Array(limit + 2).fill(0);
  for (const r of runs) {
    for (let e = 0; e <= limit; e++) pre[e + 1] = (pre[e] + dp[e]) % M;
    const next = new Array(limit + 1);
    // next[e] = dp[e] + dp[e-1] + ... + dp[e-(r-1)]
    for (let e = 0; e <= limit; e++) next[e] = (pre[e + 1] - pre[Math.max(0, e - r + 1)] + M) % M;
    dp = next;
  }
  let below = 0;
  for (const v of dp) below = (below + v) % M;
  return (Number(total) - below + M) % M;
};

module.exports = { possibleStringCount };
