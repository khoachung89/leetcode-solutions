/**
 * @param {number} n
 * @return {number}
 */
var countDigitOne = function (n) {
  // Count, for each decimal position, how many numbers in 0..n have a 1 there.
  let total = 0;
  for (let m = 1; m <= n; m *= 10) {
    const high = Math.floor(n / (m * 10)); // digits to the left of the position
    const cur = Math.floor(n / m) % 10; // digit at the position
    const low = n % m; // digits to the right of the position
    total += high * m;
    if (cur > 1) total += m;
    else if (cur === 1) total += low + 1;
  }
  return total;
};

module.exports = { countDigitOne };
