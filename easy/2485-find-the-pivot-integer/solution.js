/**
 * @param {number} n
 * @return {number}
 */
var pivotInteger = function (n) {
  // 1 + ... + x == x + ... + n  <=>  x * x == n * (n + 1) / 2
  const total = (n * (n + 1)) / 2;
  const x = Math.round(Math.sqrt(total));
  return x * x === total ? x : -1;
};

module.exports = { pivotInteger };
