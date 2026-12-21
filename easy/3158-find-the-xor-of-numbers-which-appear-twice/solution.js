/**
 * @param {number[]} nums
 * @return {number}
 */
var duplicateNumbersXOR = function (nums) {
  const seen = new Set();
  let result = 0;
  for (const x of nums) {
    if (seen.has(x)) result ^= x;
    else seen.add(x);
  }
  return result;
};

module.exports = { duplicateNumbersXOR };
