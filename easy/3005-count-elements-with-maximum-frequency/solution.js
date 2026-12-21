/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function (nums) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  let top = 0;
  for (const f of freq.values()) top = Math.max(top, f);
  let total = 0;
  for (const f of freq.values()) if (f === top) total += f;
  return total;
};

module.exports = { maxFrequencyElements };
