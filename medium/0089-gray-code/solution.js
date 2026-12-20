/**
 * @param {number} n
 * @return {number[]}
 */
var grayCode = function (n) {
  const result = [];
  // The i-th reflected binary Gray code is i XOR (i >> 1).
  for (let i = 0; i < 1 << n; i++) result.push(i ^ (i >> 1));
  return result;
};

module.exports = { grayCode };
