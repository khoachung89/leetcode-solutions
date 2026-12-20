/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
  const value = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const v = value[s[i]];
    // A smaller symbol before a larger one is subtracted (IV, IX, XL, ...).
    if (i + 1 < s.length && v < value[s[i + 1]]) total -= v;
    else total += v;
  }
  return total;
};

module.exports = { romanToInt };
