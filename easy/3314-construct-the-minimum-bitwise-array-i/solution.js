/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minBitwiseArray = function (nums) {
  return nums.map((p) => {
    // x | (x + 1) is always odd, so an even target is impossible.
    if (p % 2 === 0) return -1;
    // Clear the highest bit of the run of trailing ones of p.
    let t = 0;
    while ((p >> t) & 1) t++;
    return p - (1 << (t - 1));
  });
};

module.exports = { minBitwiseArray };
