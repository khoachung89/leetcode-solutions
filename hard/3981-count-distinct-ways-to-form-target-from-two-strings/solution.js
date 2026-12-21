/**
 * @param {string} word1
 * @param {string} word2
 * @param {string} target
 * @return {number}
 */
var interleaveCharacters = function (word1, word2, target) {
  const MOD = 1000000007;
  const n1 = word1.length, n2 = word2.length, L = target.length;
  const W = n2 + 1;
  // F[p * W + q] = ways to finish target[i:] using word1 indices >= p and word2 indices >= q
  let F = new Array((n1 + 1) * W).fill(1);
  for (let i = L - 1; i >= 0; i--) {
    const ch = target[i];
    // A[p * W + q] = ways when target[i] comes from word1 at some index >= p
    const A = new Array((n1 + 2) * W).fill(0);
    for (let p = n1 - 1; p >= 0; p--) {
      const match = word1[p] === ch;
      for (let q = 0; q <= n2; q++) {
        A[p * W + q] = match ? (A[(p + 1) * W + q] + F[(p + 1) * W + q]) % MOD : A[(p + 1) * W + q];
      }
    }
    const G = new Array((n1 + 1) * W).fill(0);
    for (let p = 0; p <= n1; p++) {
      let b = 0; // ways when target[i] comes from word2 at some index >= q
      G[p * W + n2] = A[p * W + n2];
      for (let q = n2 - 1; q >= 0; q--) {
        if (word2[q] === ch) b = (b + F[p * W + q + 1]) % MOD;
        G[p * W + q] = (A[p * W + q] + b) % MOD;
      }
    }
    F = G;
  }
  // ways to pick target as a subsequence of one word alone
  const single = (word) => {
    const dp = new Array(L + 1).fill(0);
    dp[0] = 1;
    for (const c of word) {
      for (let j = L; j >= 1; j--) if (target[j - 1] === c) dp[j] = (dp[j] + dp[j - 1]) % MOD;
    }
    return dp[L];
  };
  return (((F[0] - single(word1) - single(word2)) % MOD) + 2 * MOD) % MOD;
};

module.exports = { interleaveCharacters };
