/**
 * @param {string[]} nums
 * @param {number} k
 * @return {string}
 */
var kthLargestNumber = function (nums, k) {
  // No leading zeros: a longer string is a larger number; equal lengths compare as text.
  const sorted = [...nums].sort((a, b) => {
    if (a.length !== b.length) return b.length - a.length;
    return a < b ? 1 : a > b ? -1 : 0;
  });
  return sorted[k - 1];
};

module.exports = { kthLargestNumber };
