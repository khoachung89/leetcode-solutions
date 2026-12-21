/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function (nums) {
  const top = Math.max(...nums);
  let moves = 0;
  for (const x of nums) moves += top - x;
  return moves;
};

module.exports = { minMoves };
