/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function (arr) {
  const freq = new Map(); // value -> occurrences
  for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
  return new Set(freq.values()).size === freq.size;
};

module.exports = { uniqueOccurrences };
