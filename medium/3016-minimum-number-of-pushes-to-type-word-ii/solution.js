/**
 * @param {string} word
 * @return {number}
 */
var minimumPushes = function (word) {
  const counts = new Array(26).fill(0);
  for (let i = 0; i < word.length; i++) counts[word.charCodeAt(i) - 97]++;
  counts.sort((a, b) => b - a);
  let total = 0;
  // The i-th most frequent letter (0-based) lands at position i / 8 on some key.
  for (let i = 0; i < 26; i++) total += counts[i] * (Math.floor(i / 8) + 1);
  return total;
};

module.exports = { minimumPushes };
