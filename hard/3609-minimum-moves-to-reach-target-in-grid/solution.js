/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} tx
 * @param {number} ty
 * @return {number}
 */
var minMoves = function (sx, sy, tx, ty) {
  // Walk backwards from the target: the last move is (almost always) forced.
  let moves = 0;
  for (;;) {
    if (tx === sx && ty === sy) return moves;
    if (tx < sx || ty < sy) return -1; // coordinates never shrink going forward
    if (tx === ty) {
      // (t, t) comes from (0, t) or (t, 0); only a start with a zero coordinate can use either
      if (tx === 0) return -1;
      if (sx === 0) tx = 0;
      else if (sy === 0) ty = 0;
      else return -1;
    } else if (tx > ty) {
      if (tx >= 2 * ty) {
        if (tx % 2 !== 0) return -1; // x was the larger coordinate, so it doubled
        tx /= 2;
      } else {
        tx -= ty; // y was the larger coordinate, so ty was added to x
      }
    } else {
      if (ty >= 2 * tx) {
        if (ty % 2 !== 0) return -1;
        ty /= 2;
      } else {
        ty -= tx;
      }
    }
    moves++;
  }
};

module.exports = { minMoves };
