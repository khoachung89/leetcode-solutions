/**
 * @param {number[]} spells
 * @param {number[]} potions
 * @param {number} success
 * @return {number[]}
 */
var successfulPairs = function (spells, potions, success) {
  const p = potions.slice().sort((a, b) => a - b);
  const m = p.length;
  return spells.map((s) => {
    const need = Math.floor((success + s - 1) / s); // smallest potion with s * potion >= success
    let lo = 0;
    let hi = m; // first index with p[index] >= need
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (p[mid] < need) lo = mid + 1;
      else hi = mid;
    }
    return m - lo;
  });
};

module.exports = { successfulPairs };
