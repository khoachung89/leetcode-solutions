/**
 * @param {number[]} nums
 * @return {number}
 */
var countBadPairs = function (nums) {
  // j - i === nums[j] - nums[i]  <=>  nums[i] - i === nums[j] - j
  const seen = new Map();
  let bad = 0; // up to ~5e9, still exact in a double
  for (let j = 0; j < nums.length; j++) {
    const key = nums[j] - j;
    const good = seen.get(key) || 0; // earlier indices that pair well with j
    bad += j - good;
    seen.set(key, good + 1);
  }
  return bad;
};

module.exports = { countBadPairs };
