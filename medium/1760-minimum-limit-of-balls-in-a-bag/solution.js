/**
 * @param {number[]} nums
 * @param {number} maxOperations
 * @return {number}
 */
var minimumSize = function (nums, maxOperations) {
  let lo = 1, hi = 0;
  for (const x of nums) hi = Math.max(hi, x);
  while (lo < hi) {
    const cap = Math.floor((lo + hi) / 2);
    // splits needed so that every bag holds at most cap balls
    let ops = 0;
    for (const x of nums) ops += Math.floor((x - 1) / cap);
    if (ops <= maxOperations) hi = cap;
    else lo = cap + 1;
  }
  return lo;
};

module.exports = { minimumSize };
