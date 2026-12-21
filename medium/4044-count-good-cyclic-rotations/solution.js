/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodRotations = function (nums) {
  const n = nums.length;
  const h = n / 2;
  let total = 0;
  for (const x of nums) total += x; // at most 1e14, exact in a double
  let window = 0; // first half of the rotation starting at r
  for (let i = 0; i < h; i++) window += nums[i];
  let good = 0;
  for (let r = 0; r < n; r++) {
    if (2 * window > total) good++;
    window += nums[(r + h) % n] - nums[r];
  }
  return good;
};

module.exports = { countGoodRotations };
