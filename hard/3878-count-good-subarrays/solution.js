/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodSubarrays = function (nums) {
  const BITS = 31;
  const n = nums.length;
  // Each good subarray is counted at its owner: the leftmost element that contains
  // every other element as a submask (the OR is then that element).
  const left = new Array(n);
  const lastBit = new Array(BITS).fill(-1);
  const lastSame = new Map();
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    // a value with a bit that v lacks, or another copy of v, must stay outside
    let b = lastSame.has(v) ? lastSame.get(v) : -1;
    for (let k = 0; k < BITS; k++) {
      if (((v >> k) & 1) === 0 && lastBit[k] > b) b = lastBit[k];
    }
    left[i] = b;
    lastSame.set(v, i);
    for (let k = 0; k < BITS; k++) if ((v >> k) & 1) lastBit[k] = i;
  }
  let total = 0;
  const nextBit = new Array(BITS).fill(n);
  for (let i = n - 1; i >= 0; i--) {
    const v = nums[i];
    // on the right only a value with a bit that v lacks stops the subarray
    let r = n;
    for (let k = 0; k < BITS; k++) {
      if (((v >> k) & 1) === 0 && nextBit[k] < r) r = nextBit[k];
    }
    total += (i - left[i]) * (r - i);
    for (let k = 0; k < BITS; k++) if ((v >> k) & 1) nextBit[k] = i;
  }
  return total;
};

module.exports = { countGoodSubarrays };
