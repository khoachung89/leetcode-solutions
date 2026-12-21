/**
 * @param {number[]} nums
 * @return {number}
 */
var maxBalancedSubarray = function (nums) {
  // A subarray (i, j] is balanced when the prefix states at i and j are equal:
  // same prefix XOR and same (evens - odds) balance.
  const first = new Map([["0,0", 0]]);
  let xor = 0;
  let bal = 0;
  let best = 0;
  for (let j = 1; j <= nums.length; j++) {
    const x = nums[j - 1];
    xor ^= x;
    bal += x % 2 === 0 ? 1 : -1;
    const key = xor + "," + bal;
    if (first.has(key)) best = Math.max(best, j - first.get(key));
    else first.set(key, j);
  }
  return best;
};

module.exports = { maxBalancedSubarray };
