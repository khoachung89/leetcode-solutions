/**
 * @param {string} moves
 * @return {number}
 */
var maxDistance = function (moves) {
  let u = 0, d = 0, l = 0, r = 0, free = 0;
  for (const c of moves) {
    if (c === "U") u++;
    else if (c === "D") d++;
    else if (c === "L") l++;
    else if (c === "R") r++;
    else free++;
  }
  // Fixed moves give a net vector; every '_' can always push one unit further away.
  return Math.abs(u - d) + Math.abs(l - r) + free;
};

module.exports = { maxDistance };
