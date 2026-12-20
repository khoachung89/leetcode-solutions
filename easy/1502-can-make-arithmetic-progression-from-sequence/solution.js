/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canMakeArithmeticProgression = function (arr) {
  const a = [...arr].sort((x, y) => x - y);
  const step = a[1] - a[0];
  for (let i = 2; i < a.length; i++) {
    if (a[i] - a[i - 1] !== step) return false;
  }
  return true;
};

module.exports = { canMakeArithmeticProgression };
