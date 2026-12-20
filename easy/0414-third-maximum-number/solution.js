/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function (nums) {
  let first = null;
  let second = null;
  let third = null; // three largest distinct values
  for (const x of nums) {
    if (x === first || x === second || x === third) continue;
    if (first === null || x > first) {
      [first, second, third] = [x, first, second];
    } else if (second === null || x > second) {
      [second, third] = [x, second];
    } else if (third === null || x > third) {
      third = x;
    }
  }
  return third === null ? first : third;
};

module.exports = { thirdMax };
