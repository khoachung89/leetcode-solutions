/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequences = function (s) {
  const MOD = 1000000007;
  const n = s.length;
  // nxt[i]: next index > i holding s[i]; prv[j]: previous index < j holding s[j]
  const nxt = new Array(n).fill(n);
  const prv = new Array(n).fill(-1);
  let last = new Map();
  for (let i = 0; i < n; i++) {
    prv[i] = last.has(s[i]) ? last.get(s[i]) : -1;
    last.set(s[i], i);
  }
  last = new Map();
  for (let i = n - 1; i >= 0; i--) {
    nxt[i] = last.has(s[i]) ? last.get(s[i]) : n;
    last.set(s[i], i);
  }

  // dp[i * n + j]: distinct non-empty palindromic subsequences of s[i..j]
  const dp = new Float64Array(n * n);
  const get = (i, j) => (i <= j ? dp[i * n + j] : 0);
  for (let i = n - 1; i >= 0; i--) {
    dp[i * n + i] = 1;
    for (let j = i + 1; j < n; j++) {
      let val;
      if (s[i] !== s[j]) {
        val = get(i + 1, j) + get(i, j - 1) - get(i + 1, j - 1);
      } else {
        const inner = get(i + 1, j - 1);
        const low = nxt[i];
        const high = prv[j];
        if (low > high) val = 2 * inner + 2; // no s[i] strictly inside
        else if (low === high) val = 2 * inner + 1; // exactly one inside
        else val = 2 * inner - get(low + 1, high - 1); // two or more: remove the double count
      }
      dp[i * n + j] = ((val % MOD) + MOD) % MOD;
    }
  }
  return dp[n - 1];
};

module.exports = { countPalindromicSubsequences };
