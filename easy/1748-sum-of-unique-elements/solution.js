/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function (nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  let sum = 0;
  for (const [v, c] of count) if (c === 1) sum += v;
  return sum;
};

module.exports = { sumOfUnique };
