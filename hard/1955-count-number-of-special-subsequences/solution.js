/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialSubsequences = function (nums) {
  const MOD = 1000000007;
  // end0 / end01 / end012: subsequences of the form 0+, 0+1+, 0+1+2+
  let end0 = 0;
  let end01 = 0;
  let end012 = 0;
  for (const x of nums) {
    if (x === 0) end0 = (2 * end0 + 1) % MOD;
    else if (x === 1) end01 = (2 * end01 + end0) % MOD;
    else end012 = (2 * end012 + end01) % MOD;
  }
  return end012;
};

module.exports = { countSpecialSubsequences };
