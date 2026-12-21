/**
 * @param {number[]} maxHeights
 * @return {number}
 */
var maximumSumOfHeights = function (maxHeights) {
  const n = maxHeights.length;
  let best = 0;
  for (let peak = 0; peak < n; peak++) {
    // Walk away from the peak; each tower is capped by its neighbour closer to the peak.
    let total = maxHeights[peak];
    let cap = maxHeights[peak];
    for (let i = peak - 1; i >= 0; i--) {
      cap = Math.min(cap, maxHeights[i]);
      total += cap;
    }
    cap = maxHeights[peak];
    for (let i = peak + 1; i < n; i++) {
      cap = Math.min(cap, maxHeights[i]);
      total += cap;
    }
    best = Math.max(best, total);
  }
  return best;
};

module.exports = { maximumSumOfHeights };
