/**
 * @param {number} n
 * @return {boolean}
 */
var checkGoodInteger = function (n) {
  let digitSum = 0, squareSum = 0;
  while (n > 0) {
    const d = n % 10;
    digitSum += d;
    squareSum += d * d;
    n = Math.floor(n / 10);
  }
  return squareSum - digitSum >= 50;
};

module.exports = { checkGoodInteger };
