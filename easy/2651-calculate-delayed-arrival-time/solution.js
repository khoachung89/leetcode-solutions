/**
 * @param {number} arrivalTime
 * @param {number} delayedTime
 * @return {number}
 */
var findDelayedArrivalTime = function (arrivalTime, delayedTime) {
  // Hours wrap around a 24-hour clock.
  return (arrivalTime + delayedTime) % 24;
};

module.exports = { findDelayedArrivalTime };
