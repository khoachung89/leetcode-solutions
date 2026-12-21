/**
 * @param {number[]} prices
 * @param {number} k
 * @return {number}
 */
var maximumProfit = function (prices, k) {
  const NEG = -Infinity;
  // free[j]: j transactions finished, holding nothing
  // long[j]: j finished, a normal transaction open (bought)
  // short[j]: j finished, a short transaction open (sold first)
  let free = new Array(k + 1).fill(NEG);
  free[0] = 0;
  const long = new Array(k + 1).fill(NEG);
  const short = new Array(k + 1).fill(NEG);
  for (const p of prices) {
    // every new value reads only yesterday's values, so a transaction
    // cannot end and another start on the same day
    const nfree = free.slice();
    for (let j = 1; j <= k; j++) {
      nfree[j] = Math.max(free[j], long[j - 1] + p, short[j - 1] - p);
    }
    for (let j = 0; j < k; j++) {
      long[j] = Math.max(long[j], free[j] - p);
      short[j] = Math.max(short[j], free[j] + p);
    }
    free = nfree;
  }
  return Math.max(...free);
};

module.exports = { maximumProfit };
