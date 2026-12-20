/**
 * @param {string} s
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var maximumGain = function (s, x, y) {
  // Remove the more valuable pair first: first + second scores `big`.
  const [first, second, big, small] = x >= y ? ["a", "b", x, y] : ["b", "a", y, x];
  let total = 0;
  let cntFirst = 0;
  let cntSecond = 0; // unmatched letters in the current a/b segment
  for (let i = 0; i <= s.length; i++) {
    const c = i < s.length ? s[i] : "#";
    if (c === first) {
      cntFirst++;
    } else if (c === second) {
      if (cntFirst > 0) {
        cntFirst--;
        total += big;
      } else {
        cntSecond++;
      }
    } else {
      // What is left looks like second...second first...first: pair them the other way.
      total += Math.min(cntFirst, cntSecond) * small;
      cntFirst = 0;
      cntSecond = 0;
    }
  }
  return total;
};

module.exports = { maximumGain };
