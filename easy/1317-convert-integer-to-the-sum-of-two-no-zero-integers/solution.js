/**
 * @param {number} n
 * @return {number[]}
 */
var getNoZeroIntegers = function (n) {
  const noZero = (x) => {
    for (; x > 0; x = Math.floor(x / 10)) {
      if (x % 10 === 0) return false;
    }
    return true;
  };
  // Try a = 1, 2, ...; a valid split always shows up quickly.
  for (let a = 1; a < n; a++) {
    if (noZero(a) && noZero(n - a)) return [a, n - a];
  }
  return [];
};

module.exports = { getNoZeroIntegers };
