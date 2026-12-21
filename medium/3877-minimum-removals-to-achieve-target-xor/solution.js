/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minRemovals = function (nums, target) {
  const SIZE = 1 << 14; // values and target are below 2^14, so every XOR is too
  // keep[x]: the most elements we can keep with XOR x; -1 if unreachable
  let keep = new Int32Array(SIZE).fill(-1);
  keep[0] = 0;
  for (const v of nums) {
    const next = Int32Array.from(keep); // remove v
    for (let x = 0; x < SIZE; x++) {
      if (keep[x] >= 0 && keep[x] + 1 > next[x ^ v]) next[x ^ v] = keep[x] + 1; // keep v
    }
    keep = next;
  }
  return keep[target] < 0 ? -1 : nums.length - keep[target];
};

module.exports = { minRemovals };
