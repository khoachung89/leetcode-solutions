/**
 * @param {number[]} energy
 * @param {number} k
 * @return {number}
 */
var maximumEnergy = function (energy, k) {
  const n = energy.length;
  const gain = energy.slice(); // gain[i]: total collected when starting at i
  for (let i = n - 1 - k; i >= 0; i--) gain[i] += gain[i + k];
  let best = -Infinity;
  for (const g of gain) if (g > best) best = g;
  return best;
};

module.exports = { maximumEnergy };
