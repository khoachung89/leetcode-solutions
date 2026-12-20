/**
 * @param {string} s
 * @return {string}
 */
var greatestLetter = function (s) {
  const seen = new Set(s);
  for (let c = 90; c >= 65; c--) { // 'Z' down to 'A'
    const upper = String.fromCharCode(c), lower = String.fromCharCode(c + 32);
    if (seen.has(upper) && seen.has(lower)) return upper;
  }
  return "";
};

module.exports = { greatestLetter };
