/**
 * @param {string} word
 * @return {boolean}
 */
var equalFrequency = function (word) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < word.length; i++) count[word.charCodeAt(i) - 97]++;
  // Try removing one copy of each letter that occurs, and test whether the rest is balanced.
  for (let c = 0; c < 26; c++) {
    if (count[c] === 0) continue;
    count[c]--;
    const left = new Set(count.filter((f) => f > 0));
    count[c]++;
    if (left.size <= 1) return true; // empty means the word was one letter long
  }
  return false;
};

module.exports = { equalFrequency };
