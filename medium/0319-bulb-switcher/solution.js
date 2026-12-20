/**
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function (n) {
  // Bulb k is toggled once per divisor of k; only perfect squares have an odd count.
  let r = Math.floor(Math.sqrt(n));
  while (r * r > n) r--; // guard against floating-point rounding
  while ((r + 1) * (r + 1) <= n) r++;
  return r;
};

module.exports = { bulbSwitch };
