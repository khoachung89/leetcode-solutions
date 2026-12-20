/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isGoodArray = function (nums) {
  const gcd = (a, b) => {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  };
  let g = 0;
  for (const x of nums) {
    g = gcd(g, x);
    if (g === 1) return true; // gcd can only shrink, so 1 is final
  }
  return g === 1;
};

module.exports = { isGoodArray };
