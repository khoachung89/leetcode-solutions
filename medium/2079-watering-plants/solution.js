/**
 * @param {number[]} plants
 * @param {number} capacity
 * @return {number}
 */
var wateringPlants = function (plants, capacity) {
  let steps = 0;
  let water = capacity;
  for (let i = 0; i < plants.length; i++) {
    if (water < plants[i]) {
      // Walk back from i - 1 to the river (i steps) and back to i - 1 (i steps).
      steps += 2 * i;
      water = capacity;
    }
    steps += 1; // the step from i - 1 to i
    water -= plants[i];
  }
  return steps;
};

module.exports = { wateringPlants };
