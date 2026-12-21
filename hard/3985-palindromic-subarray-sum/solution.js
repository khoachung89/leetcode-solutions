/**
 * @param {number[]} nums
 * @return {number}
 */
var getSum = function (nums) {
  // Values are positive, so around each center the longest palindrome has the largest sum.
  // Manacher on the array with a separator (-1, never a value) between elements.
  const t = [-1];
  for (const v of nums) t.push(v, -1);
  const m = t.length;
  const radius = new Array(m).fill(0);
  let center = 0;
  let right = 0;
  for (let i = 0; i < m; i++) {
    if (i < right) radius[i] = Math.min(right - i, radius[2 * center - i]);
    while (i - radius[i] - 1 >= 0 && i + radius[i] + 1 < m && t[i - radius[i] - 1] === t[i + radius[i] + 1]) {
      radius[i]++;
    }
    if (i + radius[i] > right) {
      center = i;
      right = i + radius[i];
    }
  }
  const prefix = [0];
  for (const v of nums) prefix.push(prefix[prefix.length - 1] + v); // at most 1e14, exact
  let best = 0;
  for (let i = 0; i < m; i++) {
    // t[i - r .. i + r] covers original elements (i - r) / 2 .. (i + r) / 2 - 1.
    const lo = (i - radius[i]) >> 1;
    const hi = (i + radius[i]) >> 1;
    best = Math.max(best, prefix[hi] - prefix[lo]);
  }
  return best;
};

module.exports = { getSum };
