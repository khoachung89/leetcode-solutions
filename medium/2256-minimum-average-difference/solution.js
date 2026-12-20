/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
  const n = nums.length;
  let total = 0;
  for (const x of nums) total += x;
  let prefix = 0;
  let best = -1;
  let bestI = 0;
  for (let i = 0; i < n; i++) {
    prefix += nums[i];
    const left = Math.floor(prefix / (i + 1));
    // The right part is empty for the last index; its average counts as 0.
    const right = i < n - 1 ? Math.floor((total - prefix) / (n - i - 1)) : 0;
    const diff = Math.abs(left - right);
    if (best < 0 || diff < best) {
      best = diff;
      bestI = i;
    }
  }
  return bestI;
};

module.exports = { minimumAverageDifference };
