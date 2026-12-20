/**
 * @param {string} s
 * @return {string}
 */
var removeOuterParentheses = function (s) {
  const out = [];
  let depth = 0;
  for (const ch of s) {
    if (ch === "(") {
      if (depth > 0) out.push(ch); // not the opening bracket of a primitive
      depth++;
    } else {
      depth--;
      if (depth > 0) out.push(ch); // not the closing bracket of a primitive
    }
  }
  return out.join("");
};

module.exports = { removeOuterParentheses };
