/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countKDifference = function (nums, k) {
  const count = new Map(); // value -> occurrences seen so far
  let pairs = 0;
  for (const x of nums) {
    pairs += (count.get(x - k) || 0) + (count.get(x + k) || 0);
    count.set(x, (count.get(x) || 0) + 1);
  }
  return pairs;
};

module.exports = { countKDifference };
