/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumDivThree = function (nums) {
  // best[r] = largest sum seen so far whose remainder mod 3 is r (-1 if none; sums are never negative).
  let best = [0, -1, -1];
  for (const x of nums) {
    const next = best.slice();
    for (let r = 0; r < 3; r++) {
      if (best[r] < 0) continue;
      const cand = best[r] + x;
      const m = cand % 3;
      if (cand > next[m]) next[m] = cand;
    }
    best = next;
  }
  return best[0];
};

module.exports = { maxSumDivThree };
