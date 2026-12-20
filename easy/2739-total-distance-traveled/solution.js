/**
 * @param {number} mainTank
 * @param {number} additionalTank
 * @return {number}
 */
var distanceTraveled = function (mainTank, additionalTank) {
  let distance = 0;
  while (mainTank >= 5) {
    mainTank -= 5;
    distance += 50;
    if (additionalTank > 0) {
      additionalTank--;
      mainTank++;
    }
  }
  return distance + mainTank * 10;
};

module.exports = { distanceTraveled };
