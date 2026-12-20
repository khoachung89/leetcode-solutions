/**
 * @param {number[]} nums
 * @return {boolean[]}
 */
var prefixesDivBy5 = function (nums) {
  const result = [];
  let remainder = 0; // value of the prefix mod 5; the full value would overflow
  for (const bit of nums) {
    remainder = (remainder * 2 + bit) % 5;
    result.push(remainder === 0);
  }
  return result;
};

module.exports = { prefixesDivBy5 };
