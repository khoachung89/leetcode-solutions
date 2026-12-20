/**
 * @param {number} n
 * @return {number}
 */
var getMaximumGenerated = function (n) {
  if (n === 0) return 0;
  const nums = new Array(n + 1).fill(0);
  nums[1] = 1;
  let best = 1;
  for (let i = 2; i <= n; i++) {
    const half = i >> 1;
    nums[i] = i % 2 === 0 ? nums[half] : nums[half] + nums[half + 1];
    best = Math.max(best, nums[i]);
  }
  return best;
};

module.exports = { getMaximumGenerated };
