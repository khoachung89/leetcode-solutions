/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var minMoves = function (nums, limit) {
  const n = nums.length;
  // diff over the target pair sum s in 2..2*limit.
  const diff = new Int32Array(2 * limit + 2);
  for (let i = 0; i < n / 2; i++) {
    const a = nums[i];
    const b = nums[n - 1 - i];
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    diff[2] += 2;
    diff[lo + 1] -= 1;
    diff[a + b] -= 1;
    diff[a + b + 1] += 1;
    diff[hi + limit + 1] += 1;
  }
  let best = n;
  let moves = 0;
  for (let s = 2; s <= 2 * limit; s++) {
    moves += diff[s];
    best = Math.min(best, moves);
  }
  return best;
};

module.exports = { minMoves };
