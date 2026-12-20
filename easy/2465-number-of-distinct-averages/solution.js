/**
 * @param {number[]} nums
 * @return {number}
 */
var distinctAverages = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  const sums = new Set();
  // Each round removes the current smallest and largest; the average is
  // sum / 2, so distinct sums give distinct averages (no floats needed).
  for (let i = 0, j = a.length - 1; i < j; i++, j--) sums.add(a[i] + a[j]);
  return sums.size;
};

module.exports = { distinctAverages };
