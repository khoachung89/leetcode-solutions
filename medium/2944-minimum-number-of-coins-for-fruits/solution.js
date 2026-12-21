/**
 * @param {number[]} prices
 * @return {number}
 */
var minimumCoins = function (prices) {
  const n = prices.length;
  // dp[i] (1-based): fewest coins to own fruits i..n when fruit i is bought.
  // Buying fruit i makes fruits i+1..2i free, so the next purchase j lies in
  // i+1..2i+1; j = n+1 means nothing is left to buy (dp[n+1] = 0).
  const dp = new Array(n + 2).fill(0);
  const window = new Array(n + 2).fill(0); // deque of indexes, dp increasing from head to tail
  let head = 0, tail = 0;
  for (let i = n; i >= 1; i--) {
    const j = i + 1;
    while (tail > head && dp[window[tail - 1]] >= dp[j]) tail--;
    window[tail++] = j;
    while (window[head] > 2 * i + 1) head++; // too far to the right to be the next purchase
    dp[i] = prices[i - 1] + dp[window[head]];
  }
  return dp[1];
};

module.exports = { minimumCoins };
