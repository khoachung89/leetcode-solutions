/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
  // prev2 = ways to decode s[0..i-2], prev1 = ways to decode s[0..i-1]
  let prev2 = 1;
  let prev1 = s[0] !== "0" ? 1 : 0;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== "0") cur += prev1; // s[i] alone is a letter 1-9
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += prev2; // s[i-1..i] together is a letter 10-26
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
};

module.exports = { numDecodings };
