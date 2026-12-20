/**
 * @param {number[]} forts
 * @return {number}
 */
var captureForts = function (forts) {
  let best = 0;
  let last = -1; // index of the previous non-zero cell
  for (let i = 0; i < forts.length; i++) {
    if (forts[i] !== 0) {
      if (last >= 0 && forts[last] === -forts[i]) best = Math.max(best, i - last - 1);
      last = i;
    }
  }
  return best;
};

module.exports = { captureForts };
