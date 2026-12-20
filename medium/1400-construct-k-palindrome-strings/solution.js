/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var canConstruct = function (s, k) {
  if (k > s.length) return false; // every palindrome needs at least one letter
  const counts = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) counts[s.charCodeAt(i) - 97]++;
  let odd = 0;
  for (const c of counts) odd += c & 1;
  // Each palindrome can hold at most one letter with an odd count (its centre).
  return odd <= k;
};

module.exports = { canConstruct };
