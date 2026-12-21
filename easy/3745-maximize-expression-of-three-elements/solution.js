/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeExpressionOfThree = function (nums) {
  // a + b - c is largest with a, b the two largest values and c the smallest
  const s = [...nums].sort((x, y) => x - y);
  const n = s.length;
  return s[n - 1] + s[n - 2] - s[0];
};

module.exports = { maximizeExpressionOfThree };
