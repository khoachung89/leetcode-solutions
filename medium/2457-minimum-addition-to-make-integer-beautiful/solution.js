/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
var makeIntegerBeautiful = function (n, target) {
  const digitSum = (x) => {
    let s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    return s;
  };
  // n <= 10^12, so every value here stays far below 2^53
  let x = n, p = 10;
  while (digitSum(x) > target) {
    x = (Math.floor(x / p) + 1) * p; // zero out the lowest digits and carry one up
    p *= 10;
  }
  return x - n;
};

module.exports = { makeIntegerBeautiful };
