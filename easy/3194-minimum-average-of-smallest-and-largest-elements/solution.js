/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverage = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  // the k-th removal pairs the k-th smallest with the k-th largest
  let best = Infinity;
  for (let i = 0; i < n / 2; i++) best = Math.min(best, a[i] + a[n - 1 - i]);
  return best / 2;
};

module.exports = { minimumAverage };
