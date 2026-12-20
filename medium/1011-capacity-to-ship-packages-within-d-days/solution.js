/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
var shipWithinDays = function (weights, days) {
  const daysNeeded = (cap) => {
    let used = 1, load = 0;
    for (const w of weights) {
      if (load + w > cap) { // start a new day
        used++;
        load = 0;
      }
      load += w;
    }
    return used;
  };

  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (daysNeeded(mid) <= days) hi = mid; // mid works; try smaller
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { shipWithinDays };
