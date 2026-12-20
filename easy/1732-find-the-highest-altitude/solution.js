/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function (gain) {
  let altitude = 0;
  let highest = 0; // the starting point at altitude 0 counts
  for (const g of gain) {
    altitude += g;
    highest = Math.max(highest, altitude);
  }
  return highest;
};

module.exports = { largestAltitude };
