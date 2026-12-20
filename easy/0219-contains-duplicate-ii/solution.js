/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function (nums, k) {
  const last = new Map(); // value -> latest index where it was seen
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (last.has(x) && i - last.get(x) <= k) return true;
    last.set(x, i); // the latest index is the closest one for every later position
  }
  return false;
};

module.exports = { containsNearbyDuplicate };
