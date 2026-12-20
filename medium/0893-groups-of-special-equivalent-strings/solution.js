/**
 * @param {string[]} words
 * @return {number}
 */
var numSpecialEquivGroups = function (words) {
  // Swaps only move letters among even positions or among odd positions,
  // so a group is identified by the sorted even letters and the sorted odd letters.
  const keys = new Set();
  for (const w of words) {
    const even = [], odd = [];
    for (let i = 0; i < w.length; i++) (i % 2 === 0 ? even : odd).push(w[i]);
    keys.add(even.sort().join("") + "|" + odd.sort().join(""));
  }
  return keys.size;
};

module.exports = { numSpecialEquivGroups };
