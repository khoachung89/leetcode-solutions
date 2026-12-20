/**
 * @param {number[][]} ghosts
 * @param {number[]} target
 * @return {boolean}
 */
var escapeGhosts = function (ghosts, target) {
  const mine = Math.abs(target[0]) + Math.abs(target[1]);
  // A ghost that reaches the target no later than us can simply wait there.
  return ghosts.every(([gx, gy]) => Math.abs(gx - target[0]) + Math.abs(gy - target[1]) > mine);
};

module.exports = { escapeGhosts };
