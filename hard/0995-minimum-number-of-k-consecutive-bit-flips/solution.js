/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minKBitFlips = function (nums, k) {
  const n = nums.length;
  const ends = new Array(n + 1).fill(0); // ends[i] = flips whose window stops just before i
  let active = 0; // flips that currently cover index i
  let flips = 0;
  for (let i = 0; i < n; i++) {
    active -= ends[i];
    // The bit's current value is nums[i] toggled once per active flip.
    if ((nums[i] + active) % 2 === 0) {
      // it reads 0: the leftmost 0 must be flipped here
      if (i + k > n) return -1;
      active++;
      ends[i + k]++;
      flips++;
    }
  }
  return flips;
};

module.exports = { minKBitFlips };
