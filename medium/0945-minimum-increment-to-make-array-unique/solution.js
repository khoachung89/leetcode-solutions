/**
 * @param {number[]} nums
 * @return {number}
 */
var minIncrementForUnique = function (nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  let moves = 0;
  let need = 0; // smallest value still free for the next number
  for (const x of sorted) {
    if (need < x) need = x;
    moves += need - x; // raise x up to the first free value
    need++;
  }
  return moves;
};

module.exports = { minIncrementForUnique };
