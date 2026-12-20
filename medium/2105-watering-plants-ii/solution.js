/**
 * @param {number[]} plants
 * @param {number} capacityA
 * @param {number} capacityB
 * @return {number}
 */
var minimumRefill = function (plants, capacityA, capacityB) {
  let i = 0;
  let j = plants.length - 1;
  let a = capacityA; // water left in each can
  let b = capacityB;
  let refills = 0;
  while (i < j) {
    if (a < plants[i]) {
      refills++;
      a = capacityA;
    }
    a -= plants[i];
    if (b < plants[j]) {
      refills++;
      b = capacityB;
    }
    b -= plants[j];
    i++;
    j--;
  }
  if (i === j && Math.max(a, b) < plants[i]) refills++; // the fuller can still falls short
  return refills;
};

module.exports = { minimumRefill };
