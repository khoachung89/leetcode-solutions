/**
 * @param {string} text
 * @return {number}
 */
var maxNumberOfBalloons = function (text) {
  const have = new Map();
  for (const ch of text) have.set(ch, (have.get(ch) || 0) + 1);
  const need = { b: 1, a: 1, l: 2, o: 2, n: 1 };
  let best = Infinity;
  for (const [ch, k] of Object.entries(need)) {
    best = Math.min(best, Math.floor((have.get(ch) || 0) / k));
  }
  return best;
};

module.exports = { maxNumberOfBalloons };
