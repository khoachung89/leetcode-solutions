/**
 * @param {number[]} hours
 * @return {number}
 */
var longestWPI = function (hours) {
  // Score +1 for a tiring day (> 8 hours), -1 otherwise; longest interval with a positive sum.
  const first = new Map(); // prefix score -> first index where it appeared
  let score = 0;
  let best = 0;
  for (let i = 0; i < hours.length; i++) {
    score += hours[i] > 8 ? 1 : -1;
    if (score > 0) {
      best = i + 1; // the whole prefix works
    } else if (first.has(score - 1)) {
      // Prefix sums move by 1 per step, so score - 1 is the earliest smaller prefix.
      best = Math.max(best, i - first.get(score - 1));
    }
    if (!first.has(score)) first.set(score, i);
  }
  return best;
};

module.exports = { longestWPI };
