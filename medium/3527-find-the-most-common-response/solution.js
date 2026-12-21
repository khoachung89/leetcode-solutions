/**
 * @param {string[][]} responses
 * @return {string}
 */
var findCommonResponse = function (responses) {
  const count = new Map();
  for (const day of responses) {
    for (const word of new Set(day)) count.set(word, (count.get(word) || 0) + 1); // once per day
  }
  let best = "";
  let bestCount = 0;
  for (const [word, c] of count) {
    if (c > bestCount || (c === bestCount && word < best)) {
      best = word;
      bestCount = c;
    }
  }
  return best;
};

module.exports = { findCommonResponse };
