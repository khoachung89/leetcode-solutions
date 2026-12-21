/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function (nums, target) {
  // +1 for target, -1 otherwise; subarray (i, j] is good iff P[j] > P[i].
  // P moves by exactly 1 per step, so the number of earlier prefixes
  // strictly below the current one can be updated in O(1).
  const n = nums.length;
  const off = n;
  const cnt = new Int32Array(2 * n + 2);
  cnt[off] = 1; // empty prefix
  let bal = 0;
  let below = 0;
  let ans = 0;
  for (const x of nums) {
    if (x === target) {
      below += cnt[bal + off];
      bal++;
    } else {
      bal--;
      below -= cnt[bal + off];
    }
    ans += below;
    cnt[bal + off]++;
  }
  return ans;
};

module.exports = { countMajoritySubarrays };
