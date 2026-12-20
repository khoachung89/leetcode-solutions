/**
 * @param {number[]} buses
 * @param {number[]} passengers
 * @param {number} capacity
 * @return {number}
 */
var latestTimeCatchTheBus = function (buses, passengers, capacity) {
  buses.sort((a, b) => a - b);
  passengers.sort((a, b) => a - b);
  let j = 0; // next passenger in line
  let seats = 0;
  for (const bus of buses) {
    seats = capacity;
    while (seats > 0 && j < passengers.length && passengers[j] <= bus) {
      j++;
      seats--;
    }
  }
  // Last bus has a free seat: arriving at its departure works; else beat the last boarder.
  let ans = seats > 0 ? buses[buses.length - 1] : passengers[j - 1];
  // Step back past passengers who already hold that exact time.
  while (j > 0 && passengers[j - 1] === ans) {
    ans--;
    j--;
  }
  return ans;
};

module.exports = { latestTimeCatchTheBus };
