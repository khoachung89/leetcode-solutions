/**
 * @param {number} n
 * @return {number}
 */
var smallestNumber = function (n) {
  let x = 1;
  while (x < n) x = x * 2 + 1; // 1, 3, 7, 15, ...
  return x;
};

module.exports = { smallestNumber };
