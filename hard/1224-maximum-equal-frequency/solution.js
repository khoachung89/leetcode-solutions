/**
 * @param {number[]} nums
 * @return {number}
 */
var maxEqualFreq = function (nums) {
  const count = new Map(); // value -> how often it appears in the prefix
  const freqCount = new Array(nums.length + 2).fill(0); // frequency -> how many values have it
  let maxFreq = 0;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const old = count.get(nums[i]) || 0;
    if (old > 0) freqCount[old]--;
    count.set(nums[i], old + 1);
    freqCount[old + 1]++;
    if (old + 1 > maxFreq) maxFreq = old + 1;

    const length = i + 1;
    if (
      maxFreq === 1 || // every value once: drop any one
      freqCount[maxFreq] * maxFreq + 1 === length || // one extra value seen once
      freqCount[maxFreq - 1] * (maxFreq - 1) + maxFreq === length // one value one too many
    ) {
      best = length;
    }
  }
  return best;
};

module.exports = { maxEqualFreq };
