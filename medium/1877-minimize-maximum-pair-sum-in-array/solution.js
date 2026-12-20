/**
 * @param {number[]} nums
 * @return {number}
 */
var minPairSum = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  let best = 0;
  // pair the smallest remaining with the largest remaining
  for (let i = 0, j = a.length - 1; i < j; i++, j--) {
    best = Math.max(best, a[i] + a[j]);
  }
  return best;
};

module.exports = { minPairSum };
