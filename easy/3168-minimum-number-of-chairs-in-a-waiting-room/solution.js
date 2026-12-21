/**
 * @param {string} s
 * @return {number}
 */
var minimumChairs = function (s) {
  let inside = 0;
  let best = 0;
  for (const ch of s) {
    inside += ch === "E" ? 1 : -1;
    best = Math.max(best, inside);
  }
  return best;
};

module.exports = { minimumChairs };
