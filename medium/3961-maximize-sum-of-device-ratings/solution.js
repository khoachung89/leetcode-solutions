/**
 * @param {number[][]} units
 * @return {number}
 */
var maxRatings = function (units) {
  if (units[0].length === 1) {
    // Giving away the only unit drops a device to 0: never worth it.
    let s = 0;
    for (const row of units) s += row[0];
    return s;
  }
  let smallest = Infinity, sumSecond = 0, minSecond = Infinity;
  for (const row of units) {
    let a = Infinity, b = Infinity; // two smallest units of this device
    for (const x of row) {
      if (x < a) { b = a; a = x; } else if (x < b) b = x;
    }
    smallest = Math.min(smallest, a);
    sumSecond += b;
    minSecond = Math.min(minSecond, b);
  }
  // All devices but one sink give away their smallest unit; the sink collects
  // the overall smallest unit.
  return smallest + sumSecond - minSecond;
};

module.exports = { maxRatings };
