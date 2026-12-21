/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestInteger = function (nums, k) {
  const n = nums.length;
  if (k === n) return nums.reduce((a, b) => Math.max(a, b)); // the only window holds every value
  const cnt = new Map();
  for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
  let best = -1;
  if (k === 1) {
    // each element is its own window: values seen exactly once
    for (const [x, c] of cnt) if (c === 1 && x > best) best = x;
    return best;
  }
  // 1 < k < n: only the two end elements can lie in a single window
  for (const x of [nums[0], nums[n - 1]]) if (cnt.get(x) === 1 && x > best) best = x;
  return best;
};

module.exports = { largestInteger };
