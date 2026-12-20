/**
 * @param {string} n
 * @return {number}
 */
var minPartitions = function (n) {
  let best = 0;
  for (const ch of n) {
    const d = ch.charCodeAt(0) - 48;
    if (d > best) best = d;
    if (best === 9) break;
  }
  return best;
};

module.exports = { minPartitions };
