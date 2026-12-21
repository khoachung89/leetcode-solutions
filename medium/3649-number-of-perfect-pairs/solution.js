/**
 * @param {number[]} nums
 * @return {number}
 */
var perfectPairs = function (nums) {
  const a = nums.map(Math.abs).sort((x, y) => x - y);
  let count = 0;
  let left = 0;
  for (let right = 0; right < a.length; right++) {
    // the pair (small, big) works exactly when big <= 2 * small
    while (2 * a[left] < a[right]) left++;
    count += right - left;
  }
  return count;
};

module.exports = { perfectPairs };
