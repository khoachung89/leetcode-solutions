/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumIndicesWithKSetBits = function (nums, k) {
  const popcount = (v) => {
    let c = 0;
    while (v) {
      v &= v - 1; // clear the lowest set bit
      c++;
    }
    return c;
  };
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    if (popcount(i) === k) total += nums[i]; // popcount of the index, not the value
  }
  return total;
};

module.exports = { sumIndicesWithKSetBits };
