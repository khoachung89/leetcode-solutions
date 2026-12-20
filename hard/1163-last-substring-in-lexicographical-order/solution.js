/**
 * @param {string} s
 * @return {string}
 */
var lastSubstring = function (s) {
  const n = s.length;
  let i = 0, j = 1, k = 0; // i: best start so far, j: challenger, k: length of the common prefix
  while (j + k < n) {
    const a = s.charCodeAt(i + k), b = s.charCodeAt(j + k);
    if (a === b) {
      k++;
      continue;
    }
    if (a < b) {
      // Every start in i..i+k loses to the matching start in j..j+k.
      i = Math.max(i + k + 1, j);
      j = i + 1;
    } else {
      // Every start in j..j+k loses to the matching start in i..i+k.
      j = j + k + 1;
    }
    k = 0;
  }
  return s.substring(i);
};

module.exports = { lastSubstring };
