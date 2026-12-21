/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function (nums) {
  const n = nums.length;
  let best = 0;
  // Every complete set is {s * j^2} for one square-free s (indices are 1-based).
  for (let s = 1; s <= n; s++) {
    let total = 0; // at most 10^4 * 10^9, exact in a double
    for (let j = 1; s * j * j <= n; j++) total += nums[s * j * j - 1];
    if (total > best) best = total;
  }
  return best;
};

module.exports = { maximumSum };
