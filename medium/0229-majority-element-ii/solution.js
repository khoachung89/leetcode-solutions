/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function (nums) {
  // Phase 1: Boyer-Moore voting with two candidates.
  let cand1 = 0, cand2 = 1, cnt1 = 0, cnt2 = 0;
  for (const x of nums) {
    if (x === cand1) cnt1++;
    else if (x === cand2) cnt2++;
    else if (cnt1 === 0) { cand1 = x; cnt1 = 1; }
    else if (cnt2 === 0) { cand2 = x; cnt2 = 1; }
    else { cnt1--; cnt2--; } // x cancels one vote of each candidate
  }
  // Phase 2: the candidates are only possibilities; count them for real.
  const limit = Math.floor(nums.length / 3);
  const result = [];
  for (const c of [cand1, cand2]) {
    let count = 0;
    for (const x of nums) if (x === c) count++;
    if (count > limit) result.push(c);
  }
  return result;
};

module.exports = { majorityElement };
