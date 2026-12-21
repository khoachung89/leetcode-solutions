/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumSubarrayLength = function (nums, k) {
  const BITS = 31;
  const cnt = new Array(BITS).fill(0); // how many window elements have each bit set
  let cur = 0; // OR of the window, kept in sync with cnt
  let best = nums.length + 1;
  let left = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    for (let b = 0; b < BITS; b++) if ((x >> b) & 1) cnt[b]++;
    cur |= x;
    // shrink while the window still reaches k
    while (left <= right && cur >= k) {
      best = Math.min(best, right - left + 1);
      const y = nums[left];
      for (let b = 0; b < BITS; b++) {
        if ((y >> b) & 1 && --cnt[b] === 0) cur &= ~(1 << b);
      }
      left++;
    }
  }
  return best <= nums.length ? best : -1;
};

module.exports = { minimumSubarrayLength };
