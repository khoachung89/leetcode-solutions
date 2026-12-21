/**
 * @param {number[]} nums
 * @return {number}
 */
var firstUniqueEven = function (nums) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  for (const x of nums) if (x % 2 === 0 && freq.get(x) === 1) return x;
  return -1;
};

module.exports = { firstUniqueEven };
