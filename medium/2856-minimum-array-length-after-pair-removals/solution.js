/**
 * @param {number[]} nums
 * @return {number}
 */
var minLengthAfterRemovals = function (nums) {
  const n = nums.length;
  const freq = new Map();
  let m = 0; // size of the most frequent value
  for (const x of nums) {
    const c = (freq.get(x) || 0) + 1;
    freq.set(x, c);
    if (c > m) m = c;
  }
  // Every other element pairs off with the majority value; the rest stays.
  if (2 * m > n) return 2 * m - n;
  return n % 2;
};

module.exports = { minLengthAfterRemovals };
