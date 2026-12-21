/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequencyScore = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const pre = new Array(n + 1).fill(0); // sums stay below 2^53
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
  // operations to turn a[l..r] into its median a[m]
  const cost = (l, r) => {
    const m = (l + r) >> 1;
    const left = a[m] * (m - l) - (pre[m] - pre[l]);
    const right = pre[r + 1] - pre[m + 1] - a[m] * (r - m);
    return left + right;
  };
  let best = 0;
  let l = 0;
  for (let r = 0; r < n; r++) {
    while (cost(l, r) > k) l++;
    best = Math.max(best, r - l + 1);
  }
  return best;
};

module.exports = { maxFrequencyScore };
