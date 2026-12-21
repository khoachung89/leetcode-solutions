/**
 * @param {number[]} happiness
 * @param {number} k
 * @return {number}
 */
var maximumHappinessSum = function (happiness, k) {
  const h = [...happiness].sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < k; i++) {
    // the i-th pick has waited i turns, so it lost i points (never below 0)
    const gain = h[i] - i;
    if (gain <= 0) break;
    total += gain;
  }
  return total;
};

module.exports = { maximumHappinessSum };
