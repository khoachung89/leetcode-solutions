/**
 * @param {number[]} nums
 * @return {number[]}
 */
var decompressRLElist = function (nums) {
  // Pairs (freq, val): write val freq times.
  const out = [];
  for (let k = 0; k < nums.length; k += 2) {
    for (let t = 0; t < nums[k]; t++) out.push(nums[k + 1]);
  }
  return out;
};

module.exports = { decompressRLElist };
