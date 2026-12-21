/**
 * @param {number[]} nums
 * @return {number}
 */
var firstUniqueFreq = function (nums) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const freqOfFreq = new Map();
  for (const f of freq.values()) freqOfFreq.set(f, (freqOfFreq.get(f) || 0) + 1);
  for (const x of nums) if (freqOfFreq.get(freq.get(x)) === 1) return x;
  return -1;
};

module.exports = { firstUniqueFreq };
