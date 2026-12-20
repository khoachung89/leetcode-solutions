/**
 * @param {number} target
 * @param {number} maxDoubles
 * @return {number}
 */
var minMoves = function (target, maxDoubles) {
  let moves = 0;
  while (target > 1 && maxDoubles > 0) {
    if (target % 2 === 1) {
      target -= 1;
    } else {
      target /= 2;
      maxDoubles--;
    }
    moves++;
  }
  return moves + (target - 1);
};

module.exports = { minMoves };
