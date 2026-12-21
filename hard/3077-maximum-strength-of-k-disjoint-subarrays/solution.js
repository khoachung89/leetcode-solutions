/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumStrength = function (nums, k) {
  // done[j]: best value with j subarrays chosen among the elements seen so far
  // open[j]: best value where subarray j ends exactly at the current element
  const done = new Array(k + 1).fill(-Infinity);
  const open = new Array(k + 1).fill(-Infinity);
  done[0] = 0;
  for (const x of nums) {
    for (let j = k; j >= 1; j--) { // downwards, so done[j - 1] is still the previous one
      const weight = (k - j + 1) * (j % 2 === 1 ? 1 : -1);
      // extend subarray j by x, or start subarray j at x
      open[j] = Math.max(open[j], done[j - 1]) + x * weight;
      done[j] = Math.max(done[j], open[j]);
    }
  }
  return done[k];
};

module.exports = { maximumStrength };
