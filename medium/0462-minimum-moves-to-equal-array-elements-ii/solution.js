/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves2 = function (nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const median = sorted[sorted.length >> 1];
  let moves = 0;
  for (const x of sorted) moves += Math.abs(x - median);
  return moves;
};

module.exports = { minMoves2 };
