/**
 * @param {string} binary
 * @return {number}
 */
var numberOfUniqueGoodSubsequences = function (binary) {
  const MOD = 1000000007;
  // end0 / end1: distinct subsequences that start with '1' and end with '0' / '1'
  let end0 = 0, end1 = 0, hasZero = 0;
  for (const c of binary) {
    if (c === "1") {
      end1 = (end0 + end1 + 1) % MOD; // append '1' to every one, plus "1" itself
    } else {
      end0 = (end0 + end1) % MOD;
      hasZero = 1;
    }
  }
  return (end0 + end1 + hasZero) % MOD;
};

module.exports = { numberOfUniqueGoodSubsequences };
