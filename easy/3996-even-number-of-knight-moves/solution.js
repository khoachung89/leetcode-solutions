/**
 * @param {number[]} start
 * @param {number[]} target
 * @return {boolean}
 */
var canReach = function (start, target) {
  // Each knight move flips the parity of x + y, and every square is reachable,
  // so an even route exists exactly when both squares have the same colour.
  return (start[0] + start[1]) % 2 === (target[0] + target[1]) % 2;
};

module.exports = { canReach };
