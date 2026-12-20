/**
 * @param {number[]} fronts
 * @param {number[]} backs
 * @return {number}
 */
var flipgame = function (fronts, backs) {
  // A number printed on both sides of one card is always face up: never good.
  const both = new Set();
  for (let i = 0; i < fronts.length; i++) if (fronts[i] === backs[i]) both.add(fronts[i]);
  let best = 0;
  for (const x of [...fronts, ...backs]) {
    if (!both.has(x) && (best === 0 || x < best)) best = x;
  }
  return best;
};

module.exports = { flipgame };
