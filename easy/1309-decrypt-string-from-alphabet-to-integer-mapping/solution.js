/**
 * @param {string} s
 * @return {string}
 */
var freqAlphabets = function (s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    let code;
    // A '#' two places ahead means a two-digit code (10# .. 26#).
    if (i + 2 < s.length && s[i + 2] === "#") {
      code = Number(s.slice(i, i + 2));
      i += 3;
    } else {
      code = Number(s[i]);
      i += 1;
    }
    out.push(String.fromCharCode(96 + code));
  }
  return out.join("");
};

module.exports = { freqAlphabets };
