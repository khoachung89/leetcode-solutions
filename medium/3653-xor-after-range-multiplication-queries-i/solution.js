/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function (nums, queries) {
  const MOD = 1000000007;
  const a = nums.slice();
  for (const [l, r, k, v] of queries) {
    // a[idx] < 2^30 and v <= 10^5, so the product stays below 2^53
    for (let idx = l; idx <= r; idx += k) a[idx] = (a[idx] * v) % MOD;
  }
  let ans = 0;
  for (const x of a) ans ^= x;
  return ans;
};

module.exports = { xorAfterQueries };
