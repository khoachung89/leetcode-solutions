/**
 * length[i] = longest strictly increasing subsequence of seq ending at i.
 * @param {number[]} seq
 * @return {number[]}
 */
function lisEndingAt(seq) {
  const tails = []; // tails[k] = smallest last value of an increasing run of length k + 1
  const length = new Array(seq.length);
  for (let i = 0; i < seq.length; i++) {
    const x = seq[i];
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
    length[i] = lo + 1;
  }
  return length;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumMountainRemovals = function (nums) {
  const n = nums.length;
  const up = lisEndingAt(nums);
  const down = lisEndingAt([...nums].reverse()).reverse(); // longest decreasing run starting at i
  let best = 0;
  for (let i = 1; i < n - 1; i++) {
    if (up[i] > 1 && down[i] > 1) best = Math.max(best, up[i] + down[i] - 1);
  }
  return n - best;
};

module.exports = { minimumMountainRemovals };
