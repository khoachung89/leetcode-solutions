/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestSumAfterKNegations = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  // Flip the most negative values first: each flip gains the most there.
  for (let i = 0; i < a.length && k > 0 && a[i] < 0; i++) {
    a[i] = -a[i];
    k--;
  }
  let total = 0, min = Infinity;
  for (const x of a) {
    total += x;
    min = Math.min(min, x);
  }
  // Leftover flips: an even number cancels out; an odd one costs the smallest value.
  if (k % 2 === 1) total -= 2 * min;
  return total;
};

module.exports = { largestSumAfterKNegations };
