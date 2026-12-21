/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var partitionArray = function (nums, k) {
  const n = nums.length;
  if (n % k !== 0) return false;
  const groups = n / k;
  const cnt = new Map();
  for (const x of nums) {
    const c = (cnt.get(x) || 0) + 1;
    if (c > groups) return false; // a value may appear at most once per group
    cnt.set(x, c);
  }
  return true;
};

module.exports = { partitionArray };
