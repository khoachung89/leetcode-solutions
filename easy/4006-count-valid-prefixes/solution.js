/**
 * @param {string} s
 * @return {number}
 */
var countValidPrefixes = function (s) {
  // A binary string can be rearranged to alternate exactly when its counts of
  // '0' and '1' differ by at most 1.
  let balance = 0; // zeros minus ones
  let count = 0;
  for (const ch of s) {
    balance += ch === "0" ? 1 : -1;
    if (Math.abs(balance) <= 1) count++;
  }
  return count;
};

module.exports = { countValidPrefixes };
