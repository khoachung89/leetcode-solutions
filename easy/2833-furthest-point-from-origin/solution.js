/**
 * @param {string} moves
 * @return {number}
 */
var furthestDistanceFromOrigin = function (moves) {
  let left = 0;
  let right = 0;
  for (const c of moves) {
    if (c === "L") left++;
    else if (c === "R") right++;
  }
  const free = moves.length - left - right;
  // Send every '_' in the direction that is already winning.
  return Math.abs(left - right) + free;
};

module.exports = { furthestDistanceFromOrigin };
