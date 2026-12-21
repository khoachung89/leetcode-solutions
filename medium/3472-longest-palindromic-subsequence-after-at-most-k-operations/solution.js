/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestPalindromicSubsequence = function (s, k) {
  const n = s.length;
  const W = k + 1;
  const cost = (a, b) => {
    const d = Math.abs(a - b);
    return Math.min(d, 26 - d);
  };
  // prev[j * W + r]: best length inside s[i+1..j] with at most r operations
  let prev = new Int32Array(n * W);
  for (let i = n - 1; i >= 0; i--) {
    const cur = new Int32Array(n * W);
    for (let r = 0; r < W; r++) cur[i * W + r] = 1;
    for (let j = i + 1; j < n; j++) {
      const c = cost(s.charCodeAt(i), s.charCodeAt(j));
      for (let r = 0; r < W; r++) {
        let best = Math.max(cur[(j - 1) * W + r], prev[j * W + r]);
        if (c <= r) {
          const inner = j - 1 > i ? prev[(j - 1) * W + r - c] : 0;
          best = Math.max(best, 2 + inner);
        }
        cur[j * W + r] = best;
      }
    }
    prev = cur;
  }
  return prev[(n - 1) * W + k];
};

module.exports = { longestPalindromicSubsequence };
