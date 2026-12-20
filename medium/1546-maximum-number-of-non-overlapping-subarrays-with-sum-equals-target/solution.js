/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var maxNonOverlapping = function (nums, target) {
  let seen = new Set([0]); // prefix sums since the last chosen subarray ended
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix += x;
    if (seen.has(prefix - target)) {
      // greedily close a subarray here and start fresh
      count++;
      seen = new Set([prefix]);
    } else {
      seen.add(prefix);
    }
  }
  return count;
};

module.exports = { maxNonOverlapping };
