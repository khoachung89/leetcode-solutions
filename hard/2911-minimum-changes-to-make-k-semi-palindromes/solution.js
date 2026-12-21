/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minimumChanges = function (s, k) {
  const n = s.length;
  // proper divisors of every length: d < L with L % d == 0
  const divs = Array.from({ length: n + 1 }, () => []);
  for (let d = 1; d <= n; d++) for (let L = 2 * d; L <= n; L += d) divs[L].push(d);
  const INF = Infinity;
  // cost[i][j] = fewest changes to make s[i..j] a semi-palindrome
  const cost = Array.from({ length: n }, () => new Array(n).fill(INF));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const L = j - i + 1;
      let best = INF;
      for (const d of divs[L]) {
        const m = L / d; // length of each residue class
        let c = 0;
        for (let r = 0; r < d; r++) {
          for (let t = 0; t < (m >> 1); t++) {
            if (s[i + r + t * d] !== s[i + r + (m - 1 - t) * d]) c++;
          }
        }
        if (c < best) best = c;
      }
      cost[i][j] = best;
    }
  }
  // dp[p][j] = fewest changes to cut s[0..j) into p semi-palindromes
  const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(INF));
  dp[0][0] = 0;
  for (let p = 1; p <= k; p++) {
    for (let j = 2 * p; j <= n; j++) {
      let best = INF;
      for (let i = 2 * (p - 1); i < j - 1; i++) {
        const v = dp[p - 1][i] + cost[i][j - 1];
        if (v < best) best = v;
      }
      dp[p][j] = best;
    }
  }
  return dp[k][n];
};

module.exports = { minimumChanges };
