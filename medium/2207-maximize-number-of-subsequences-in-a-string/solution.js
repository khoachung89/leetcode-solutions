/**
 * @param {string} text
 * @param {string} pattern
 * @return {number}
 */
var maximumSubsequenceCount = function (text, pattern) {
  const first = pattern[0];
  const second = pattern[1];
  let pairs = 0;
  let countFirst = 0;
  let countSecond = 0;
  for (const ch of text) {
    if (ch === second) {
      pairs += countFirst; // every earlier first-char pairs with this one
      countSecond++;
    }
    if (ch === first) countFirst++;
  }
  // Insert first at the very front or second at the very end.
  return pairs + Math.max(countFirst, countSecond);
};

module.exports = { maximumSubsequenceCount };
