/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minLength = function (nums, k) {
  const count = new Map(); // value -> occurrences inside the window
  let distinctSum = 0;
  let best = Infinity;
  let left = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    const c = (count.get(x) || 0) + 1;
    count.set(x, c);
    if (c === 1) distinctSum += x;
    // shrink while the window still reaches k
    while (distinctSum >= k) {
      best = Math.min(best, right - left + 1);
      const y = nums[left++];
      const cy = count.get(y) - 1;
      count.set(y, cy);
      if (cy === 0) distinctSum -= y;
    }
  }
  return best === Infinity ? -1 : best;
};

module.exports = { minLength };
