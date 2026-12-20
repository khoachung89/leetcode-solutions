/**
 * @param {string} s
 * @return {number}
 */
var partitionString = function (s) {
  let parts = 1;
  let seen = 0; // bitmask of letters in the current piece
  for (let i = 0; i < s.length; i++) {
    const bit = 1 << (s.charCodeAt(i) - 97);
    if (seen & bit) {
      parts++;
      seen = 0;
    }
    seen |= bit;
  }
  return parts;
};

module.exports = { partitionString };
