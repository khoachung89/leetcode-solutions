/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthRemainingInteger = function (nums, queries) {
  // Work with halves: the even value 2t becomes t, so the question is
  // "k-th positive integer missing from a sorted set of removed halves".
  const halves = []; // halves of the even values, in index order (sorted)
  const before = [0]; // before[i]: how many even values among nums[0..i-1]
  for (const v of nums) {
    if (v % 2 === 0) halves.push(v / 2);
    before.push(halves.length);
  }
  const answer = [];
  for (const [l, r, k] of queries) {
    const a = before[l];
    const b = before[r + 1];
    // Smallest j such that the j-th removed half leaves >= k gaps before it.
    let lo = 0;
    let hi = b - a;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (halves[a + mid] - (mid + 1) >= k) hi = mid;
      else lo = mid + 1;
    }
    answer.push(2 * (k + lo));
  }
  return answer;
};

module.exports = { kthRemainingInteger };
