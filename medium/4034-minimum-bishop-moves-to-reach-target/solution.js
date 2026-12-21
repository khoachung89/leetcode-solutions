/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
var minBishopMoves = function (source, target) {
  const [sr, sc] = source;
  const [tr, tc] = target;
  if ((sr + sc) % 2 !== (tr + tc) % 2) return -1; // a bishop never changes square colour
  if (sr - sc === tr - tc || sr + sc === tr + tc) return 1; // already on a common diagonal
  return 2;
};

module.exports = { minBishopMoves };
