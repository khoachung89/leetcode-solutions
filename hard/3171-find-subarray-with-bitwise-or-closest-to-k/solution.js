/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumDifference = function (nums, k) {
  let best = Infinity;
  let ors = []; // distinct ORs of subarrays ending at the current index, increasing
  for (const x of nums) {
    const nxt = [x];
    for (const v of ors) {
      const w = v | x;
      if (w !== nxt[nxt.length - 1]) nxt.push(w);
    }
    ors = nxt;
    for (const v of ors) best = Math.min(best, Math.abs(k - v));
  }
  return best;
};

module.exports = { minimumDifference };
