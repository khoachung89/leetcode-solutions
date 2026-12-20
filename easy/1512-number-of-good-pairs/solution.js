/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
  const seen = new Map(); // value -> count so far
  let pairs = 0;
  for (const x of nums) {
    const c = seen.get(x) || 0;
    pairs += c; // x pairs with every earlier equal value
    seen.set(x, c + 1);
  }
  return pairs;
};

module.exports = { numIdenticalPairs };
