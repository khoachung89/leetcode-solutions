/**
 * @param {number[]} nums
 * @return {number}
 */
var countStableSubsequences = function (nums) {
  const MOD = 1000000007;
  // one[p]: ends in parity p with a run of 1; two[p]: the last two elements both have parity p
  const one = [0, 0];
  const two = [0, 0];
  for (const x of nums) {
    const p = x & 1;
    const q = 1 - p;
    const addOne = (one[q] + two[q] + 1) % MOD;
    const addTwo = one[p];
    one[p] = (one[p] + addOne) % MOD;
    two[p] = (two[p] + addTwo) % MOD;
  }
  return (one[0] + one[1] + two[0] + two[1]) % MOD;
};

module.exports = { countStableSubsequences };
