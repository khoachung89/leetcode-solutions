/**
 * @param {number} n
 * @return {number}
 */
var fib = function (n) {
  let a = 0; // F(i)
  let b = 1; // F(i + 1)
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
};

module.exports = { fib };
