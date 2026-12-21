/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function (s) {
  // 'a' is worth 26, 'b' 25, ..., 'z' 1; multiply by the 1-based position
  let total = 0;
  for (let i = 0; i < s.length; i++) total += (26 - (s.charCodeAt(i) - 97)) * (i + 1);
  return total;
};

module.exports = { reverseDegree };
