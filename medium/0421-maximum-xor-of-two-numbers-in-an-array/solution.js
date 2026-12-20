/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumXOR = function (nums) {
  let best = 0;
  let mask = 0;
  for (let bit = 30; bit >= 0; bit--) {
    mask |= 1 << bit;
    const prefixes = new Set();
    for (const x of nums) prefixes.add(x & mask);
    const candidate = best | (1 << bit); // try to also set this bit
    for (const p of prefixes) {
      // a ^ b == candidate  <=>  b == a ^ candidate
      if (prefixes.has(p ^ candidate)) {
        best = candidate;
        break;
      }
    }
  }
  return best;
};

module.exports = { findMaximumXOR };
