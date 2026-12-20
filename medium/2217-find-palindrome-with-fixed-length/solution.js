/**
 * @param {number[]} queries
 * @param {number} intLength
 * @return {number[]}
 */
var kthPalindrome = function (queries, intLength) {
  const half = Math.floor((intLength + 1) / 2); // digits that determine the palindrome
  const start = 10 ** (half - 1); // smallest half without a leading zero
  const count = 9 * start; // how many halves exist
  // At most 15 digits (< 2^53), so plain numbers are exact.
  return queries.map((q) => {
    if (q > count) return -1;
    const left = start + q - 1;
    let value = left;
    let mirror = intLength % 2 === 1 ? Math.floor(left / 10) : left; // skip the middle digit when odd
    while (mirror > 0) {
      value = value * 10 + (mirror % 10);
      mirror = Math.floor(mirror / 10);
    }
    return value;
  });
};

module.exports = { kthPalindrome };
