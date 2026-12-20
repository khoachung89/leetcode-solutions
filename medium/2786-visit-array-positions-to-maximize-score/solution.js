/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var maxScore = function (nums, x) {
  // best[p] = best score of a path that currently ends on a value of parity p
  const best = [-Infinity, -Infinity];
  best[nums[0] & 1] = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const v = nums[i];
    const p = v & 1;
    const cand = Math.max(best[p], best[p ^ 1] - x) + v;
    if (cand > best[p]) best[p] = cand;
  }
  return Math.max(best[0], best[1]);
};

module.exports = { maxScore };
