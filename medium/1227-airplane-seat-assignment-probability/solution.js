/**
 * @param {number} n
 * @return {number}
 */
var nthPersonGetsNthSeat = function (n) {
  // Alone on the plane, the only passenger always gets their own seat.
  // Otherwise the last free seat is the first or the last one with equal chance.
  return n === 1 ? 1.0 : 0.5;
};

module.exports = { nthPersonGetsNthSeat };
