/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var splitArray = function (nums, k) {
  const piecesNeeded = (limit) => {
    let count = 1;
    let current = 0;
    for (const x of nums) {
      if (current + x > limit) {
        count++;
        current = 0;
      }
      current += x;
    }
    return count;
  };
  let lo = Math.max(...nums);
  let hi = nums.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (piecesNeeded(mid) <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { splitArray };
