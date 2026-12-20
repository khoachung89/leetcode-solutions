/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number[]}
 */
var numMovesStones = function (a, b, c) {
  const [x, y, z] = [a, b, c].sort((p, q) => p - q);
  // Most moves: each move can shrink the span by exactly one empty slot.
  const most = z - x - 2;
  let least;
  if (z - x === 2) least = 0; // already consecutive
  else if (y - x <= 2 || z - y <= 2) least = 1; // one gap is 0 or 1: one jump finishes it
  else least = 2; // move each outer stone next to the middle one
  return [least, most];
};

module.exports = { numMovesStones };
