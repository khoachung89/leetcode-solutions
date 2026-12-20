/**
 * @param {number} n
 * @return {number}
 */
var tribonacci = function (n) {
  if (n === 0) return 0;
  let a = 0, b = 1, c = 1;
  for (let k = 0; k < n - 2; k++) {
    [a, b, c] = [b, c, a + b + c];
  }
  return c;
};

module.exports = { tribonacci };
