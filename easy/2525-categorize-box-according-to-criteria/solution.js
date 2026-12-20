/**
 * @param {number} length
 * @param {number} width
 * @param {number} height
 * @param {number} mass
 * @return {string}
 */
var categorizeBox = function (length, width, height, mass) {
  // The volume is at most 10^15, which a double still holds exactly.
  const bulky =
    Math.max(length, width, height) >= 1e4 || length * width * height >= 1e9;
  const heavy = mass >= 100;
  if (bulky && heavy) return "Both";
  if (bulky) return "Bulky";
  if (heavy) return "Heavy";
  return "Neither";
};

module.exports = { categorizeBox };
