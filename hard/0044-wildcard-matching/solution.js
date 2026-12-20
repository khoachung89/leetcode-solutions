/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function (s, p) {
  let i = 0;
  let j = 0;
  let star = -1; // index of the last '*' seen in p
  let mark = 0; // position in s where that '*' started matching
  while (i < s.length) {
    if (j < p.length && (p[j] === "?" || p[j] === s[i])) {
      i++;
      j++;
    } else if (j < p.length && p[j] === "*") {
      star = j; // let '*' match nothing for now
      mark = i;
      j++;
    } else if (star !== -1) {
      // Mismatch: let the last '*' swallow one more character and retry.
      mark++;
      i = mark;
      j = star + 1;
    } else {
      return false;
    }
  }
  // Only '*' may remain in the pattern.
  while (j < p.length && p[j] === "*") j++;
  return j === p.length;
};

module.exports = { isMatch };
