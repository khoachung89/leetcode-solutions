/**
 * @param {string} directions
 * @return {number}
 */
var countCollisions = function (directions) {
  let lo = 0;
  let hi = directions.length - 1;
  while (lo <= hi && directions[lo] === "L") lo++; // cars escaping to the left never hit anything
  while (hi >= lo && directions[hi] === "R") hi--; // cars escaping to the right never hit anything
  // Every other moving car eventually stops, scoring 1 point each.
  let count = 0;
  for (let i = lo; i <= hi; i++) if (directions[i] !== "S") count++;
  return count;
};

module.exports = { countCollisions };
