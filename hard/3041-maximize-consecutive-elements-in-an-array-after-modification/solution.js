/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSelectedElements = function (nums) {
  // dp[v] = longest run of consecutive values ending at v built so far
  const dp = new Map();
  const get = (v) => dp.get(v) || 0;
  let best = 0;
  for (const x of [...nums].sort((a, b) => a - b)) {
    // use x as x + 1 first, so it reads dp[x] from before x is counted
    dp.set(x + 1, Math.max(get(x + 1), get(x) + 1));
    dp.set(x, Math.max(get(x), get(x - 1) + 1));
    best = Math.max(best, get(x), get(x + 1));
  }
  return best;
};

module.exports = { maxSelectedElements };
