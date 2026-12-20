/**
 * @param {number[]} nums
 * @return {number[]}
 */
var frequencySort = function (nums) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  // Rarer values first; among equally frequent values, the larger value first.
  return [...nums].sort((a, b) => freq.get(a) - freq.get(b) || b - a);
};

module.exports = { frequencySort };
