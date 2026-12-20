/**
 * @param {string[]} words
 * @return {number}
 */
var maximumNumberOfStringPairs = function (words) {
  const seen = new Set();
  let pairs = 0;
  for (const w of words) {
    if (seen.has(w.split("").reverse().join(""))) pairs++;
    seen.add(w);
  }
  return pairs;
};

module.exports = { maximumNumberOfStringPairs };
