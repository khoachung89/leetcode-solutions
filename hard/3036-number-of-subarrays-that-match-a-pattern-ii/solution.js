/**
 * @param {number[]} nums
 * @param {number[]} pattern
 * @return {number}
 */
var countMatchingSubarrays = function (nums, pattern) {
  const m = pattern.length;
  // KMP failure function of pattern
  const fail = new Int32Array(m);
  for (let i = 1, j = 0; i < m; i++) {
    while (j && pattern[i] !== pattern[j]) j = fail[j - 1];
    if (pattern[i] === pattern[j]) j++;
    fail[i] = j;
  }
  let count = 0;
  for (let i = 0, j = 0; i + 1 < nums.length; i++) {
    const c = Math.sign(nums[i + 1] - nums[i]); // sign of this step
    while (j && c !== pattern[j]) j = fail[j - 1];
    if (c === pattern[j]) j++;
    if (j === m) {
      count++;
      j = fail[j - 1];
    }
  }
  return count;
};

module.exports = { countMatchingSubarrays };
