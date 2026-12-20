/**
 * @param {number[]} distance
 * @param {number} start
 * @param {number} destination
 * @return {number}
 */
var distanceBetweenBusStops = function (distance, start, destination) {
  const lo = Math.min(start, destination);
  const hi = Math.max(start, destination);
  let total = 0;
  let clockwise = 0; // the stretch from lo forward to hi
  for (let i = 0; i < distance.length; i++) {
    total += distance[i];
    if (i >= lo && i < hi) clockwise += distance[i];
  }
  return Math.min(clockwise, total - clockwise); // or the rest of the loop
};

module.exports = { distanceBetweenBusStops };
