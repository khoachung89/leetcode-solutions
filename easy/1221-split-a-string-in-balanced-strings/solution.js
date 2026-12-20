/**
 * @param {string} s
 * @return {number}
 */
var balancedStringSplit = function (s) {
  let balance = 0; // count of 'R' minus count of 'L' in the current piece
  let pieces = 0;
  for (const ch of s) {
    balance += ch === "R" ? 1 : -1;
    if (balance === 0) pieces++;
  }
  return pieces;
};

module.exports = { balancedStringSplit };
