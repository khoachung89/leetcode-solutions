/**
 * @param {number} n
 * @return {number[]}
 */
var findGoodIntegers = function (n) {
  const count = new Map();
  for (let a = 1; 2 * a * a * a <= n; a++) { // a <= b, so a^3 + b^3 >= 2a^3
    for (let b = a; a * a * a + b * b * b <= n; b++) {
      const x = a * a * a + b * b * b;
      count.set(x, (count.get(x) || 0) + 1);
    }
  }
  const res = [];
  for (const [x, c] of count) if (c >= 2) res.push(x);
  return res.sort((p, q) => p - q);
};

module.exports = { findGoodIntegers };
