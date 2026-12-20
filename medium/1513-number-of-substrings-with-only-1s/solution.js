/**
 * @param {string} s
 * @return {number}
 */
var numSub = function (s) {
  const MOD = 1000000007;
  let total = 0, run = 0;
  for (const ch of s) {
    run = ch === "1" ? run + 1 : 0;
    total = (total + run) % MOD; // substrings of ones that end here
  }
  return total;
};

module.exports = { numSub };
