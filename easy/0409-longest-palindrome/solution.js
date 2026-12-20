/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function (s) {
  const counts = new Map();
  for (const ch of s) counts.set(ch, (counts.get(ch) || 0) + 1);
  let length = 0;
  let hasOdd = false;
  for (const count of counts.values()) {
    length += count - (count % 2);
    if (count % 2) hasOdd = true;
  }
  return length + (hasOdd ? 1 : 0);
};

module.exports = { longestPalindrome };
