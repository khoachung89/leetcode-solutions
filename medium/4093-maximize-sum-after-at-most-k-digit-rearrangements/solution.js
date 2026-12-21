/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximizeSum = function (nums, k) {
  let total = 0;
  const gains = [];
  for (const x of nums) {
    total += x;
    // Gain of rearranging one number: digits sorted from largest to smallest, minus the original.
    const best = Number(String(x).split("").sort().reverse().join(""));
    gains.push(best - x);
  }
  gains.sort((p, q) => q - p);
  for (let i = 0; i < k; i++) total += gains[i];
  return total;
};

module.exports = { maximizeSum };
