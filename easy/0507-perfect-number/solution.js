/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function (num) {
  if (num <= 1) return false;
  let total = 1; // 1 divides everything; num itself is excluded
  for (let d = 2; d * d <= num; d++) {
    if (num % d === 0) {
      total += d;
      if (d * d !== num) total += num / d; // the paired divisor above the square root
    }
  }
  return total === num;
};

module.exports = { checkPerfectNumber };
