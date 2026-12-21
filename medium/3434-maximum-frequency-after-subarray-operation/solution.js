/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function (nums, k) {
  let base = 0;
  for (const x of nums) if (x === k) base++;
  let bestGain = 0;
  for (const v of new Set(nums)) {
    if (v === k) continue;
    // Kadane: turning v into k inside a subarray gains +1 per v and loses -1 per k.
    let cur = 0;
    for (const x of nums) {
      if (x === v) cur++;
      else if (x === k) cur--;
      if (cur < 0) cur = 0;
      if (cur > bestGain) bestGain = cur;
    }
  }
  return base + bestGain;
};

module.exports = { maxFrequency };
