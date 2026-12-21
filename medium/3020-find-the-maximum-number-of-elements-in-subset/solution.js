/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumLength = function (nums) {
  const count = new Map();
  for (const v of nums) count.set(v, (count.get(v) || 0) + 1);
  let best = 0;
  const ones = count.get(1) || 0;
  if (ones) best = ones % 2 ? ones : ones - 1; // 1, 1, ..., 1 needs an odd length
  for (const start of count.keys()) {
    if (start === 1) continue;
    let length = 0;
    let x = start;
    while ((count.get(x) || 0) >= 2) {
      // x can sit on both sides of the peak; squares past 1e9 are never in the map
      x = x * x;
      length += 2;
    }
    length += count.has(x) ? 1 : -1; // x is the peak, or step back one level
    best = Math.max(best, length);
  }
  return best;
};

module.exports = { maximumLength };
