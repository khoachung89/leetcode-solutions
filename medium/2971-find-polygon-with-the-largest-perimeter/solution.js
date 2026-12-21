/**
 * @param {number[]} nums
 * @return {number}
 */
var largestPerimeter = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  let best = -1;
  let prefix = 0; // sum of all values before index i
  for (let i = 0; i < a.length; i++) {
    // a[i] is the longest side; all smaller sides together must beat it
    if (i >= 2 && prefix > a[i]) best = prefix + a[i];
    prefix += a[i];
  }
  return best;
};

module.exports = { largestPerimeter };
