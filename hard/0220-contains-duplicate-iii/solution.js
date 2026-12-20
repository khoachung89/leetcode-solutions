/**
 * @param {number[]} nums
 * @param {number} indexDiff
 * @param {number} valueDiff
 * @return {boolean}
 */
var containsNearbyAlmostDuplicate = function (nums, indexDiff, valueDiff) {
  const width = valueDiff + 1; // two values in the same bucket differ by at most valueDiff
  const buckets = new Map(); // bucket id -> the one value of the window that falls in it
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const b = Math.floor(x / width); // floor, also correct for negative x
    if (buckets.has(b)) return true;
    if (buckets.has(b - 1) && x - buckets.get(b - 1) <= valueDiff) return true;
    if (buckets.has(b + 1) && buckets.get(b + 1) - x <= valueDiff) return true;
    buckets.set(b, x);
    if (i >= indexDiff) buckets.delete(Math.floor(nums[i - indexDiff] / width)); // keep the last indexDiff values
  }
  return false;
};

module.exports = { containsNearbyAlmostDuplicate };
