/**
 * @param {string} s
 * @return {number}
 */
var minimumMoves = function (s) {
  let moves = 0;
  let i = 0;
  while (i < s.length) {
    if (s[i] === "X") {
      moves++; // one move starting here clears s[i..i+2]
      i += 3;
    } else {
      i++;
    }
  }
  return moves;
};

module.exports = { minimumMoves };
