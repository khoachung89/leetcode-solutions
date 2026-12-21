/**
 * @param {number[]} energyDrinkA
 * @param {number[]} energyDrinkB
 * @return {number}
 */
var maxEnergyBoost = function (energyDrinkA, energyDrinkB) {
  // a, b = best total up to hour i when hour i drinks A / B
  // a2, b2 = the same values one hour earlier (0 before the start)
  let a2 = 0, b2 = 0, a = 0, b = 0;
  for (let i = 0; i < energyDrinkA.length; i++) {
    // stay on the same drink, or switch: the previous hour is lost (cleansing)
    const na = Math.max(a, b2) + energyDrinkA[i];
    const nb = Math.max(b, a2) + energyDrinkB[i];
    a2 = a; b2 = b;
    a = na; b = nb;
  }
  return Math.max(a, b);
};

module.exports = { maxEnergyBoost };
