/**
 * @param {number[]} colors
 * @return {number}
 */
var maxDistance = function (colors) {
  const n = colors.length;
  let best = 0;
  // One end of an optimal pair is always house 0 or house n - 1.
  for (let i = 0; i < n; i++) {
    if (colors[i] !== colors[n - 1]) best = Math.max(best, n - 1 - i);
    if (colors[i] !== colors[0]) best = Math.max(best, i);
  }
  return best;
};

module.exports = { maxDistance };
