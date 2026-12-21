/**
 * @param {number[]} batteryPercentages
 * @return {number}
 */
var countTestedDevices = function (batteryPercentages) {
  let tested = 0; // every tested device lowered all later ones by 1
  for (const p of batteryPercentages) {
    if (p - tested > 0) tested++;
  }
  return tested;
};

module.exports = { countTestedDevices };
