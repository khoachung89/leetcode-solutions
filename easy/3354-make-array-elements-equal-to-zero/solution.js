/**
 * @param {number[]} nums
 * @return {number}
 */
var countValidSelections = function (nums) {
  let total = 0;
  for (const x of nums) total += x;
  let left = 0, ans = 0;
  for (const x of nums) {
    if (x === 0) {
      const right = total - left;
      if (left === right) ans += 2; // either direction works
      else if (Math.abs(left - right) === 1) ans += 1; // only toward the larger side
    }
    left += x;
  }
  return ans;
};

module.exports = { countValidSelections };
