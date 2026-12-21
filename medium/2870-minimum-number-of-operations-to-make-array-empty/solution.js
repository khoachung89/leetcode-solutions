/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  let ops = 0;
  for (const c of count.values()) {
    if (c === 1) return -1;
    ops += Math.floor((c + 2) / 3); // ceil(c / 3)
  }
  return ops;
};

module.exports = { minOperations };
