/**
 * @param {string} word
 * @return {number}
 */
var maxSubstrings = function (word) {
  let first = new Map(); // letter -> first index since the last chosen substring
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (!first.has(ch)) first.set(ch, i);
    else if (i - first.get(ch) + 1 >= 4) {
      // Earliest possible end of a valid piece: take it and start afresh.
      count++;
      first = new Map();
    }
  }
  return count;
};

module.exports = { maxSubstrings };
