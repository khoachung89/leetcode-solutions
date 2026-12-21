/**
 * @param {number[]} nums
 * @return {number}
 */
var splitArray = function (nums) {
  const n = nums.length;
  // inc[i]: nums[0..i] strictly increasing; dec[i]: nums[i..n-1] strictly decreasing
  const inc = new Array(n).fill(true);
  for (let i = 1; i < n; i++) inc[i] = inc[i - 1] && nums[i - 1] < nums[i];
  const dec = new Array(n).fill(true);
  for (let i = n - 2; i >= 0; i--) dec[i] = dec[i + 1] && nums[i] > nums[i + 1];

  let total = 0;
  for (const x of nums) total += x;
  let best = -1;
  let prefix = 0;
  for (let i = 0; i < n - 1; i++) {
    prefix += nums[i];
    if (inc[i] && dec[i + 1]) {
      const diff = Math.abs(prefix - (total - prefix));
      if (best === -1 || diff < best) best = diff;
    }
  }
  return best;
};

module.exports = { splitArray };
