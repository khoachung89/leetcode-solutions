/**
 * @param {string} num
 * @return {number}
 */
var numberOfCombinations = function (num) {
  const MOD = 1000000007;
  const n = num.length;
  // g[i][l]: ways to split num[i:] when its first number has length >= l
  // (l in 1..n-i; index n-i+1 is a 0 sentinel).
  const g = new Array(n);
  // lcp[j]: longest common prefix of num[i:] and num[j:] for the current i
  const lcp = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const ci = num.charCodeAt(i);
    for (let j = i + 1; j < n; j++) {
      lcp[j] = num.charCodeAt(j) === ci ? lcp[j + 1] + 1 : 0; // lcp[j + 1] still holds row i + 1
    }
    const row = new Int32Array(n - i + 2);
    g[i] = row;
    if (ci === 48) continue; // no number may start with 0
    for (let l = n - i; l >= 1; l--) {
      const j = i + l;
      let cnt;
      if (j === n) {
        cnt = 1;
      } else if (l <= n - j) {
        const c = lcp[j];
        if (c >= l || num.charCodeAt(i + c) < num.charCodeAt(j + c)) cnt = g[j][l];
        else cnt = g[j][l + 1];
      } else {
        cnt = 0;
      }
      row[l] = (cnt + row[l + 1]) % MOD;
    }
  }
  return n > 0 ? g[0][1] : 0;
};

module.exports = { numberOfCombinations };
