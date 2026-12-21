/**
 * @param {number[]} complexity
 * @return {number}
 */
var countPermutations = function (complexity) {
  const MOD = 1000000007n;
  let ans = 1n;
  for (let i = 1; i < complexity.length; i++) {
    if (complexity[i] <= complexity[0]) return 0; // nothing can ever unlock computer i
    ans = (ans * BigInt(i)) % MOD;
  }
  return Number(ans);
};

module.exports = { countPermutations };
