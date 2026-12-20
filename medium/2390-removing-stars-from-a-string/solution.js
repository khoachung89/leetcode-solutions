/**
 * @param {string} s
 * @return {string}
 */
var removeStars = function (s) {
  const stack = [];
  for (const ch of s) {
    if (ch === "*") stack.pop(); // the star removes the closest kept character on its left
    else stack.push(ch);
  }
  return stack.join("");
};

module.exports = { removeStars };
