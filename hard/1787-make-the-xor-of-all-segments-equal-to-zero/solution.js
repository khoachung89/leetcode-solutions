/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minChanges = function (nums, k) {
  const LIMIT = 1 << 10; // every value is below 2^10, so every XOR is too
  let dp = new Array(LIMIT).fill(Infinity);
  dp[0] = 0; // dp[x]: fewest changes so far with XOR x
  for (let g = 0; g < k; g++) {
    const cnt = new Map();
    let size = 0;
    for (let i = g; i < nums.length; i += k) {
      cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
      size++;
    }
    let bestPrev = Infinity;
    for (const v of dp) if (v < bestPrev) bestPrev = v;
    // Option 1: change the whole group to a value that reaches any x.
    const next = new Array(LIMIT).fill(bestPrev + size);
    // Option 2: set the group to a value v that already appears in it.
    for (let x = 0; x < LIMIT; x++) {
      for (const [v, c] of cnt) {
        const cand = dp[x ^ v] + size - c;
        if (cand < next[x]) next[x] = cand;
      }
    }
    dp = next;
  }
  return dp[0];
};

module.exports = { minChanges };
