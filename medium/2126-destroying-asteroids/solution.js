/**
 * @param {number} mass
 * @param {number[]} asteroids
 * @return {boolean}
 */
var asteroidsDestroyed = function (mass, asteroids) {
  // Always take the smallest remaining asteroid: it is the easiest to beat,
  // and beating it only makes the planet heavier.
  const sorted = [...asteroids].sort((a, b) => a - b);
  for (const a of sorted) {
    if (mass < a) return false;
    mass += a; // at most about 1e10, exact in a double
  }
  return true;
};

module.exports = { asteroidsDestroyed };
