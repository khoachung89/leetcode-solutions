/**
 * @param {number} hour
 * @param {number} minutes
 * @return {number}
 */
var angleClock = function (hour, minutes) {
  // Minute hand: 6 degrees per minute. Hour hand: 30 per hour plus 0.5 per minute.
  const minuteAngle = 6 * minutes;
  const hourAngle = 30 * (hour % 12) + 0.5 * minutes;
  const diff = Math.abs(hourAngle - minuteAngle);
  return Math.min(diff, 360 - diff); // the smaller of the two arcs
};

module.exports = { angleClock };
