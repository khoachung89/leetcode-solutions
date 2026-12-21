/**
 * @param {number[]} nums
 * @return {number[]}
 */
var transformArray = function (nums) {
  const evens = nums.filter((x) => x % 2 === 0).length;
  return nums.map((_, i) => (i < evens ? 0 : 1));
};

module.exports = { transformArray };
