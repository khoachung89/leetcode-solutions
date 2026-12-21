/**
 * @param {number} n
 * @return {number}
 */
var gcdOfOddEvenSums = function (n) {
  let a = n * n; // 1 + 3 + ... + (2n - 1)
  let b = n * (n + 1); // 2 + 4 + ... + 2n
  while (b !== 0) [a, b] = [b, a % b];
  return a; // always equals n
};

module.exports = { gcdOfOddEvenSums };
