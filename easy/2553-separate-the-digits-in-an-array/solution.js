/**
 * @param {number[]} nums
 * @return {number[]}
 */
var separateDigits = function (nums) {
  const result = [];
  for (const x of nums) {
    for (const ch of String(x)) result.push(ch.charCodeAt(0) - 48);
  }
  return result;
};

module.exports = { separateDigits };
