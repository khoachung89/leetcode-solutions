/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function (s) {
  // [lo, hi] = range of possible counts of unmatched '(' after the prefix read so far.
  let lo = 0;
  let hi = 0;
  for (const ch of s) {
    if (ch === "(") {
      lo++;
      hi++;
    } else if (ch === ")") {
      lo--;
      hi--;
    } else {
      // '*' may be ')', empty or '('
      lo--;
      hi++;
    }
    if (hi < 0) return false; // even with every '*' as '(' there are too many ')'
    lo = Math.max(lo, 0); // a count below zero is never a valid choice
  }
  return lo === 0;
};

module.exports = { checkValidString };
