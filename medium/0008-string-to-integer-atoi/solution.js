/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function (s) {
  const INT_MAX = 2 ** 31 - 1;
  const INT_MIN = -(2 ** 31);
  const n = s.length;
  let i = 0;
  while (i < n && s[i] === " ") i++; // 1. skip leading spaces
  let sign = 1;
  if (i < n && (s[i] === "+" || s[i] === "-")) {
    // 2. optional sign
    if (s[i] === "-") sign = -1;
    i++;
  }
  let result = 0;
  while (i < n && s[i] >= "0" && s[i] <= "9") {
    // 3. read digits
    const digit = s.charCodeAt(i) - 48;
    // 4. clamp as soon as the next digit would overflow
    if (result > Math.floor((INT_MAX - digit) / 10)) return sign === 1 ? INT_MAX : INT_MIN;
    result = result * 10 + digit;
    i++;
  }
  return sign * result || 0; // avoid returning -0
};

module.exports = { myAtoi };
