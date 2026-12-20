/**
 * @param {string} s
 * @return {boolean}
 */
var isNumber = function (s) {
  let seenDigit = false;
  let seenDot = false;
  let seenExp = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c >= "0" && c <= "9") {
      seenDigit = true;
    } else if (c === "+" || c === "-") {
      // A sign may only open the number or follow the exponent marker.
      if (i > 0 && s[i - 1] !== "e" && s[i - 1] !== "E") return false;
    } else if (c === "e" || c === "E") {
      // One exponent, and it needs a mantissa with digits before it.
      if (seenExp || !seenDigit) return false;
      seenExp = true;
      seenDigit = false; // the exponent needs digits of its own
    } else if (c === ".") {
      // One dot, and never inside the exponent.
      if (seenDot || seenExp) return false;
      seenDot = true;
    } else {
      return false;
    }
  }
  return seenDigit;
};

module.exports = { isNumber };
