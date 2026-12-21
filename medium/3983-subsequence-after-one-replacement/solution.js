/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  const m = s.length, n = t.length;
  if (m > n) return false;
  // pre[i]: first free index of t after greedily matching s[:i] from the left (n + 1 = impossible)
  const pre = new Int32Array(m + 1).fill(n + 1);
  pre[0] = 0;
  for (let i = 0, j = 0; i < m; i++) {
    while (j < n && t[j] !== s[i]) j++;
    if (j === n) break;
    pre[i + 1] = ++j;
  }
  if (pre[m] <= n) return true; // already a subsequence
  // suf[i]: latest start in t where s[i:] can still be matched from the right (-1 = impossible)
  const suf = new Int32Array(m + 1).fill(-1);
  suf[m] = n;
  for (let i = m - 1, j = n - 1; i >= 0; i--) {
    while (j >= 0 && t[j] !== s[i]) j--;
    if (j < 0) break;
    suf[i] = j--;
  }
  // replace s[i]: it may take any single free slot strictly between the two matched parts
  for (let i = 0; i < m; i++) {
    if (pre[i] < n && suf[i + 1] > pre[i]) return true;
  }
  return false;
};

module.exports = { canMakeSubsequence };
