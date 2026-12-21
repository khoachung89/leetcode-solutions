/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumTotalCost = function (nums) {
  // plus  = best total when the current element is taken with sign +
  // minus = best total when it is taken with sign - (it continues a subarray)
  let plus = nums[0], minus = -Infinity;
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const p = Math.max(plus, minus) + x;
    minus = plus - x;
    plus = p;
  }
  return Math.max(plus, minus);
};

module.exports = { maximumTotalCost };
