/**
 * @param {number[]} nums
 * @return {number}
 */
var maxStrength = function (nums) {
  if (nums.length === 1) return nums[0];
  const negatives = nums.filter((x) => x < 0).sort((a, b) => a - b);
  const chosen = nums.filter((x) => x > 0);
  if (negatives.length % 2 === 1) negatives.pop(); // drop the negative closest to zero
  chosen.push(...negatives);
  if (chosen.length === 0) return 0; // only zeros (and maybe one negative) are left
  let product = 1; // at most 9^13, safe as a double
  for (const x of chosen) product *= x;
  return product;
};

module.exports = { maxStrength };
