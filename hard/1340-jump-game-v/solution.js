/**
 * @param {number[]} arr
 * @param {number} d
 * @return {number}
 */
var maxJumps = function (arr, d) {
  const n = arr.length;
  const dp = new Array(n).fill(1); // dp[i]: most indices visited starting from i
  const idx = [...Array(n).keys()].sort((a, b) => arr[a] - arr[b]);
  // Jumps only go to strictly lower bars, so lower bars are settled first.
  for (const i of idx) {
    for (const step of [-1, 1]) {
      for (let j = i + step; j >= 0 && j < n && Math.abs(j - i) <= d && arr[j] < arr[i]; j += step) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }
  return Math.max(...dp);
};

module.exports = { maxJumps };
