/**
 * @param {number[]} nums
 * @param {number} diff
 * @return {number}
 */
var arithmeticTriplets = function (nums, diff) {
  const seen = new Set();
  let count = 0;
  for (const x of nums) { // nums is strictly increasing
    if (seen.has(x - diff) && seen.has(x - 2 * diff)) count++;
    seen.add(x);
  }
  return count;
};

module.exports = { arithmeticTriplets };
