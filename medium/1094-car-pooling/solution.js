/**
 * @param {number[][]} trips
 * @param {number} capacity
 * @return {boolean}
 */
var carPooling = function (trips, capacity) {
  const change = new Array(1002).fill(0); // change[x] = passengers boarding minus leaving at km x
  for (const [people, start, stop] of trips) {
    change[start] += people;
    change[stop] -= people; // they leave at stop, so the seat is free there
  }
  let load = 0;
  for (const delta of change) {
    load += delta;
    if (load > capacity) return false;
  }
  return true;
};

module.exports = { carPooling };
