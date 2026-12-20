/**
 * @param {number[]} nums
 * @return {number}
 */
var xorBeauty = function (nums) {
  // Swapping i and j gives the same value, so all triples with i != j cancel in pairs.
  // Left: nums[i] & nums[k]; swapping i and k cancels i != k again. Left: nums[i].
  let result = 0;
  for (const x of nums) result ^= x;
  return result;
};

module.exports = { xorBeauty };
