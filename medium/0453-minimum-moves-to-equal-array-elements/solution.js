/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function (nums) {
  // Raising n - 1 elements by 1 changes the differences exactly like lowering one element by 1,
  // so the answer is how far every element is above the minimum.
  let low = Infinity;
  for (const x of nums) low = Math.min(low, x);
  let moves = 0;
  for (const x of nums) moves += x - low;
  return moves;
};

module.exports = { minMoves };
