/**
 * @param {number[]} tokens
 * @param {number} power
 * @return {number}
 */
var bagOfTokensScore = function (tokens, power) {
  const t = [...tokens].sort((a, b) => a - b);
  let lo = 0;
  let hi = t.length - 1;
  let score = 0;
  let best = 0;
  while (lo <= hi) {
    if (power >= t[lo]) {
      // Buy a point with the cheapest token.
      power -= t[lo++];
      score++;
      best = Math.max(best, score);
    } else if (score > 0 && lo < hi) {
      // Sell a point for the most expensive token to afford more cheap ones.
      power += t[hi--];
      score--;
    } else {
      break;
    }
  }
  return best;
};

module.exports = { bagOfTokensScore };
