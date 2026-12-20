/**
 * @param {number[]} arr
 * @return {number}
 */
var lenLongestFibSubseq = function (arr) {
  const n = arr.length;
  const index = new Map();
  arr.forEach((x, i) => index.set(x, i));
  // dp[j][k]: length of the longest Fibonacci-like run ending with arr[j], arr[k] (j < k).
  const dp = Array.from({ length: n }, () => new Array(n).fill(2));
  let best = 0;
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < k; j++) {
      const prev = arr[k] - arr[j];
      if (prev < arr[j] && index.has(prev)) {
        dp[j][k] = dp[index.get(prev)][j] + 1;
        if (dp[j][k] > best) best = dp[j][k];
      }
    }
  }
  return best; // stays 0 when no run of length >= 3 exists
};

module.exports = { lenLongestFibSubseq };
