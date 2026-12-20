/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var isPossibleDivide = function (nums, k) {
  if (nums.length % k !== 0) return false;
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  const keys = [...count.keys()].sort((a, b) => a - b);
  for (const start of keys) {
    const c = count.get(start);
    if (c === 0) continue;
    // The smallest value left must begin c groups: start, start+1, ..., start+k-1.
    for (let v = start; v < start + k; v++) {
      const have = count.get(v) || 0;
      if (have < c) return false;
      count.set(v, have - c);
    }
  }
  return true;
};

module.exports = { isPossibleDivide };
