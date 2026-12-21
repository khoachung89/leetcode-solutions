/**
 * @param {number[]} hours
 * @return {number}
 */
var countCompleteDayPairs = function (hours) {
  const seen = new Array(24).fill(0); // seen[r] = earlier hours with remainder r
  let pairs = 0;
  for (const h of hours) {
    const r = h % 24;
    pairs += seen[(24 - r) % 24];
    seen[r]++;
  }
  return pairs;
};

module.exports = { countCompleteDayPairs };
