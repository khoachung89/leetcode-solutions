/**
 * @param {number[]} arr
 * @return {number}
 */
var findLucky = function (arr) {
  const freq = new Map();
  for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
  let best = -1;
  for (const [value, times] of freq) {
    if (value === times && value > best) best = value;
  }
  return best;
};

module.exports = { findLucky };
