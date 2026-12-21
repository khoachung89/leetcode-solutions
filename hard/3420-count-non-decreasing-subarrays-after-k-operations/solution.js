/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countNonDecreasingSubarrays = function (nums, k) {
  const n = nums.length;
  // Deque of blocks [value, length] covering nums[l..r] from left to right;
  // every position in a block has that block's value as its prefix maximum.
  const bval = new Array(2 * n + 1).fill(0);
  const blen = new Array(2 * n + 1).fill(0);
  let head = n, tail = n; // blocks live in [head, tail)
  let cost = 0; // increments needed to make nums[l..r] non-decreasing
  let r = n - 1;
  let total = 0;
  for (let l = n - 1; l >= 0; l--) {
    const x = nums[l];
    let size = 1;
    // nums[l] becomes the prefix maximum of every block it dominates.
    while (head < tail && bval[head] <= x) {
      cost += (x - bval[head]) * blen[head];
      size += blen[head];
      head++;
    }
    head--;
    bval[head] = x;
    blen[head] = size;
    // Shrink from the right while the window costs too much.
    while (cost > k) {
      cost -= bval[tail - 1] - nums[r];
      if (--blen[tail - 1] === 0) tail--;
      r--;
    }
    total += r - l + 1;
  }
  return total;
};

module.exports = { countNonDecreasingSubarrays };
