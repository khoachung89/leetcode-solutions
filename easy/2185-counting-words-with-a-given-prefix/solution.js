/**
 * @param {string[]} words
 * @param {string} pref
 * @return {number}
 */
var prefixCount = function (words, pref) {
  let count = 0;
  for (const w of words) if (w.startsWith(pref)) count++;
  return count;
};

module.exports = { prefixCount };
