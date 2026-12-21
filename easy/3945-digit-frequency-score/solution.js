/**
 * @param {number} n
 * @return {number}
 */
var digitFrequencyScore = function (n) {
  // summing d * freq(d) over distinct digits is just the sum of all digits
  let score = 0;
  while (n > 0) {
    score += n % 10;
    n = Math.floor(n / 10);
  }
  return score;
};

module.exports = { digitFrequencyScore };
