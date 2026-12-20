/**
 * @param {number} n
 * @param {number} time
 * @return {number}
 */
var passThePillow = function (n, time) {
  // One sweep from one end to the other takes n - 1 seconds.
  const sweeps = Math.floor(time / (n - 1));
  const step = time % (n - 1);
  // An even number of finished sweeps leaves the pillow at person 1 moving right.
  return sweeps % 2 === 0 ? 1 + step : n - step;
};

module.exports = { passThePillow };
