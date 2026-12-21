/**
 * @param {string} word
 * @param {string} chars
 * @param {number[]} limits
 * @return {number}
 */
var calculateScore = function (word, chars, limits) {
  const count = new Array(26).fill(0);
  for (const ch of word) count[ch.charCodeAt(0) - 97]++;
  let total = 0;
  // each listed letter scores its occurrences, capped at its limit
  for (let i = 0; i < chars.length; i++) total += Math.min(count[chars.charCodeAt(i) - 97], limits[i]);
  return total;
};

module.exports = { calculateScore };
