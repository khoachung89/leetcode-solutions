/**
 * @param {number} period
 * @param {number[]} lights
 * @param {number[]} arrivalTime
 * @return {number}
 */
var minPenalty = function (period, lights, arrivalTime) {
  // A longer green phase is never worse for any car, so every car takes the longest one.
  let green = 0;
  for (const g of lights) green = Math.max(green, g);
  let worst = 0;
  for (const t of arrivalTime) {
    const r = t % period;
    if (r >= green) worst = Math.max(worst, period - r);
  }
  return worst;
};

module.exports = { minPenalty };
