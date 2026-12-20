/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function (nums) {
  const n = nums.length;
  if (n <= 4) return 0; // change up to three values to equal the remaining one
  const a = [...nums].sort((x, y) => x - y);
  let best = Infinity;
  // Remove i of the smallest and 3 - i of the largest values.
  for (let i = 0; i < 4; i++) best = Math.min(best, a[n - 4 + i] - a[i]);
  return best;
};

module.exports = { minDifference };
