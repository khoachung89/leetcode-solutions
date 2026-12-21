/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numGoodSubarrays = function (nums, k) {
  // all good subarrays by position
  const freq = new Map([[0, 1]]);
  let pre = 0;
  let total = 0;
  for (const x of nums) {
    pre = (pre + x) % k;
    const f = freq.get(pre) || 0;
    total += f;
    freq.set(pre, f + 1);
  }
  // only runs of one equal value repeat: v repeated L times appears
  // c - L + 1 times inside a block of c copies, but counts once
  const n = nums.length;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && nums[j] === nums[i]) j++;
    const c = j - i, v = nums[i];
    for (let len = 1; len <= c; len++) {
      if ((v * len) % k === 0) total -= c - len;
    }
    i = j;
  }
  return total;
};

module.exports = { numGoodSubarrays };
