/**
 * @param {number[]} nums
 * @return {number}
 */
var sumFourDivisors = function (nums) {
  let total = 0;
  for (const n of nums) {
    let count = 0;
    let s = 0;
    for (let d = 1; d * d <= n; d++) {
      if (n % d !== 0) continue;
      const other = n / d;
      if (other === d) {
        count += 1;
        s += d;
      } else {
        count += 2;
        s += d + other;
      }
      if (count > 4) break; // too many divisors already
    }
    if (count === 4) total += s;
  }
  return total;
};

module.exports = { sumFourDivisors };
