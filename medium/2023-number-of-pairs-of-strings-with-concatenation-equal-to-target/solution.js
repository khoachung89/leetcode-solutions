/**
 * @param {string[]} nums
 * @param {string} target
 * @return {number}
 */
var numOfPairs = function (nums, target) {
  const count = new Map();
  for (const s of nums) count.set(s, (count.get(s) || 0) + 1);
  let pairs = 0;
  for (const s of nums) {
    if (target.startsWith(s)) {
      const rest = target.slice(s.length);
      // partners are the other strings equal to the remaining suffix
      pairs += (count.get(rest) || 0) - (rest === s ? 1 : 0);
    }
  }
  return pairs;
};

module.exports = { numOfPairs };
