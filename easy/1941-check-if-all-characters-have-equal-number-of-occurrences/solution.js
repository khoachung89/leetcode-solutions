/**
 * @param {string} s
 * @return {boolean}
 */
var areOccurrencesEqual = function (s) {
  const counts = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) counts[s.charCodeAt(i) - 97]++;
  return new Set(counts.filter((c) => c > 0)).size === 1;
};

module.exports = { areOccurrencesEqual };
