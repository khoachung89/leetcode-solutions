/**
 * @param {number[]} enemyEnergies
 * @param {number} currentEnergy
 * @return {number}
 */
var maximumPoints = function (enemyEnergies, currentEnergy) {
  let low = Infinity, total = 0;
  for (const e of enemyEnergies) {
    if (e < low) low = e;
    total += e; // at most 1e5 * 1e9, exact in a double
  }
  if (currentEnergy < low) return 0; // cannot win even one fight, so no points and no absorbing
  // Absorb every enemy except the weakest, then spend everything fighting the weakest.
  return Math.floor((currentEnergy + total - low) / low);
};

module.exports = { maximumPoints };
