/**
 * @param {string} s
 * @return {number}
 */
var countPalindromes = function (s) {
  // A length-5 palindrome is a b ? b a: pick a middle index, then a pair
  // (a, b) on its left and the mirrored pair (b, a) on its right.
  const MOD = 1_000_000_007;
  const n = s.length;
  const d = new Array(n);
  for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i) - 48;

  // Pair counts (index x * 10 + y) of the suffix: #(j < k) with s[j] = x, s[k] = y.
  const sufCnt = new Array(10).fill(0);
  const sufPair = new Array(100).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const c = d[i];
    for (let y = 0; y < 10; y++) sufPair[c * 10 + y] += sufCnt[y];
    sufCnt[c]++;
  }

  const preCnt = new Array(10).fill(0);
  const prePair = new Array(100).fill(0);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const c = d[i];
    // drop the middle from the suffix: first the single, then pairs starting at it
    sufCnt[c]--;
    for (let y = 0; y < 10; y++) sufPair[c * 10 + y] -= sufCnt[y];
    // left pair (a, b) must match right pair (b, a); each product < 2^53
    for (let a = 0; a < 10; a++) {
      for (let b = 0; b < 10; b++) {
        const left = prePair[a * 10 + b];
        if (left) total = (total + ((left * sufPair[b * 10 + a]) % MOD)) % MOD;
      }
    }
    // add the middle to the prefix: pairs ending at it, then the single
    for (let x = 0; x < 10; x++) prePair[x * 10 + c] += preCnt[x];
    preCnt[c]++;
  }
  return total;
};

module.exports = { countPalindromes };
