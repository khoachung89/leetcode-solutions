/**
 * @param {string} s
 * @return {number}
 */
var scoreOfParentheses = function (s) {
  let score = 0;
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      depth++;
    } else {
      depth--;
      if (s[i - 1] === "(") score += 2 ** depth; // a core "()" nested `depth` levels deep is worth 2^depth
    }
  }
  return score;
};

module.exports = { scoreOfParentheses };
