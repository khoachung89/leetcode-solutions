/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function (nums, changeIndices) {
  const n = nums.length, m = changeIndices.length;
  const can = (t) => {
    // mark each index at its last appearance within the first t seconds
    const last = new Array(n).fill(-1);
    for (let s = 0; s < t; s++) last[changeIndices[s] - 1] = s;
    if (last.some((v) => v < 0)) return false;
    let free = 0; // seconds so far not used for marking, available for decrements
    for (let s = 0; s < t; s++) {
      const i = changeIndices[s] - 1;
      if (last[i] === s) {
        if (free < nums[i]) return false;
        free -= nums[i];
      } else {
        free++;
      }
    }
    return true;
  };
  let lo = n, hi = m + 1; // answer in [n, m], m + 1 means impossible
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (can(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo <= m ? lo : -1;
};

module.exports = { earliestSecondToMarkIndices };
