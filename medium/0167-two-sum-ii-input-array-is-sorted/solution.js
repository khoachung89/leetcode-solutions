/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let lo = 0;
  let hi = numbers.length - 1;
  while (lo < hi) {
    const s = numbers[lo] + numbers[hi];
    if (s === target) return [lo + 1, hi + 1]; // 1-indexed
    if (s < target) lo++; // need a bigger sum
    else hi--; // need a smaller sum
  }
  return [];
};

module.exports = { twoSum };
