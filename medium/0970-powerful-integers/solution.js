/**
 * @param {number} x
 * @param {number} y
 * @param {number} bound
 * @return {number[]}
 */
var powerfulIntegers = function (x, y, bound) {
  // Powers of a base >= 2 up to bound are only about log2(bound) many;
  // a base of 1 has the single power 1.
  const found = new Set();
  for (let a = 1; a <= bound; a *= x) {
    for (let b = 1; a + b <= bound; b *= y) {
      found.add(a + b);
      if (y === 1) break;
    }
    if (x === 1) break;
  }
  return [...found];
};

module.exports = { powerfulIntegers };
