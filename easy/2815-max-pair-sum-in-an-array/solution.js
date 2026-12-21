const maxDigit = (v) => {
  let d = 0;
  for (; v > 0; v = Math.floor(v / 10)) d = Math.max(d, v % 10);
  return d;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSum = function (nums) {
  // best[d] = largest number seen so far whose biggest digit is d.
  const best = new Array(10).fill(-1);
  let answer = -1;
  for (const v of nums) {
    const d = maxDigit(v);
    if (best[d] >= 0) answer = Math.max(answer, best[d] + v);
    best[d] = Math.max(best[d], v);
  }
  return answer;
};

module.exports = { maxSum };
