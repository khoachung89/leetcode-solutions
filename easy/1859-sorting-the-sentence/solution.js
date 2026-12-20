/**
 * @param {string} s
 * @return {string}
 */
var sortSentence = function (s) {
  const words = s.split(" ");
  const result = new Array(words.length);
  for (const w of words) {
    result[Number(w[w.length - 1]) - 1] = w.slice(0, -1); // last char is the 1-based position
  }
  return result.join(" ");
};

module.exports = { sortSentence };
