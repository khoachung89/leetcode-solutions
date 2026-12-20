/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumUniqueSubarray = function (nums) {
  const seen = new Set();
  let left = 0;
  let windowSum = 0;
  let best = 0;
  for (const x of nums) {
    // Shrink from the left until x is no longer inside the window.
    while (seen.has(x)) {
      seen.delete(nums[left]);
      windowSum -= nums[left];
      left++;
    }
    seen.add(x);
    windowSum += x;
    if (windowSum > best) best = windowSum;
  }
  return best;
};

module.exports = { maximumUniqueSubarray };
