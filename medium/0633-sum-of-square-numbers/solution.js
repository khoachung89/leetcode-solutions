/**
 * @param {number} c
 * @return {boolean}
 */
var judgeSquareSum = function (c) {
  let a = 0;
  let b = Math.floor(Math.sqrt(c)); // a^2 + b^2 must reach c with a <= b
  while (b * b > c) b--;
  while ((b + 1) * (b + 1) <= c) b++;
  while (a <= b) {
    const s = a * a + b * b;
    if (s === c) return true;
    if (s < c) a++; // sum too small: grow the smaller square
    else b--; // sum too large: shrink the larger square
  }
  return false;
};

module.exports = { judgeSquareSum };
