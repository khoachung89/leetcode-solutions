/**
 * @param {number[]} nums
 * @return {number}
 */
var minImpossibleOR = function (nums) {
  const present = new Set(nums);
  let p = 1;
  while (present.has(p)) p *= 2;
  return p;
};

module.exports = { minImpossibleOR };
