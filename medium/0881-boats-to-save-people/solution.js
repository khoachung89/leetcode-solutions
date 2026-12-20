/**
 * @param {number[]} people
 * @param {number} limit
 * @return {number}
 */
var numRescueBoats = function (people, limit) {
  const p = people.slice().sort((x, y) => x - y);
  let i = 0;
  let j = p.length - 1;
  let boats = 0;
  while (i <= j) {
    // The heaviest person always leaves now; the lightest joins if they fit.
    if (p[i] + p[j] <= limit) i++;
    j--;
    boats++;
  }
  return boats;
};

module.exports = { numRescueBoats };
