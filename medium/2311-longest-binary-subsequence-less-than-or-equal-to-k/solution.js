/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubsequence = function (s, k) {
  let length = 0, value = 0; // length doubles as the bit position of the next kept character
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === "0") length++; // a zero never raises the value
    else if (length < 30 && value + (1 << length) <= k) { // k < 2^30
      value += 1 << length;
      length++;
    }
  }
  return length;
};

module.exports = { longestSubsequence };
