/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
var numOfUnplacedFruits = function (fruits, baskets) {
  const used = new Array(baskets.length).fill(false);
  let unplaced = 0;
  for (const f of fruits) {
    let placed = false;
    for (let j = 0; j < baskets.length; j++) {
      if (!used[j] && baskets[j] >= f) {
        used[j] = true;
        placed = true;
        break;
      }
    }
    if (!placed) unplaced++;
  }
  return unplaced;
};

module.exports = { numOfUnplacedFruits };
