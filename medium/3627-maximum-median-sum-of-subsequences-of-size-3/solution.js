/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumMedianSum = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  let sum = 0;
  // each triple: one of the smallest leftovers + the two largest; keep the second largest
  for (let i = n - 2; i >= n / 3; i -= 2) sum += a[i];
  return sum;
};

module.exports = { maximumMedianSum };
