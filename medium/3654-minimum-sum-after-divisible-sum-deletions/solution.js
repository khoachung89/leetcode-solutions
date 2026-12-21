/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minArraySum = function (nums, k) {
  // best.get(r): smallest dp value seen at a prefix whose sum is r modulo k
  const best = new Map([[0, 0]]);
  let dp = 0; // smallest sum that can remain of the current prefix
  let pre = 0;
  for (const x of nums) {
    pre = (pre + x) % k;
    dp += x; // keep x
    const b = best.get(pre);
    if (b !== undefined && b < dp) dp = b; // delete the block since that prefix
    if (b === undefined || dp < b) best.set(pre, dp);
  }
  return dp;
};

module.exports = { minArraySum };
