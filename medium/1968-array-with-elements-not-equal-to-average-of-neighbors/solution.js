/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  // swap the pairs (1, 2), (3, 4), ...: the result zigzags low, high, low, high, ...
  for (let i = 1; i + 1 < a.length; i += 2) {
    [a[i], a[i + 1]] = [a[i + 1], a[i]];
  }
  return a;
};

module.exports = { rearrangeArray };
