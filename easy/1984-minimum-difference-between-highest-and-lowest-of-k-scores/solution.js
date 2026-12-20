/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumDifference = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  let best = Infinity;
  for (let i = 0; i + k - 1 < a.length; i++) best = Math.min(best, a[i + k - 1] - a[i]);
  return best;
};

module.exports = { minimumDifference };
