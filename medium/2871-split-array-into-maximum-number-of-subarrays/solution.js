/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarrays = function (nums) {
  let pieces = 0;
  let cur = -1; // all bits set: neutral for AND
  for (const x of nums) {
    cur &= x;
    if (cur === 0) {
      pieces++;
      cur = -1;
    }
  }
  return Math.max(pieces, 1);
};

module.exports = { maxSubarrays };
