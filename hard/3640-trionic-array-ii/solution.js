/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumTrionic = function (nums) {
  const NEG = -Infinity;
  // inc1: best sum of a subarray ending here that is a rising run of >= 2 elements
  // dec: ... rising run then a falling run (each >= 1 step)
  // inc2: ... rising, falling, rising again: a full trionic subarray
  let inc1 = NEG, dec = NEG, inc2 = NEG;
  let best = NEG;
  for (let i = 1; i < nums.length; i++) {
    const prev = nums[i - 1], x = nums[i];
    if (prev < x) {
      inc2 = Math.max(inc2, dec) + x;
      inc1 = Math.max(inc1, prev) + x;
      dec = NEG;
    } else if (prev > x) {
      dec = Math.max(dec, inc1) + x;
      inc1 = NEG;
      inc2 = NEG;
    } else {
      inc1 = dec = inc2 = NEG;
    }
    best = Math.max(best, inc2);
  }
  return best;
};

module.exports = { maxSumTrionic };
