/**
 * @param {number[]} capacity
 * @param {number[]} rocks
 * @param {number} additionalRocks
 * @return {number}
 */
var maximumBags = function (capacity, rocks, additionalRocks) {
  const need = capacity.map((c, i) => c - rocks[i]).sort((a, b) => a - b);
  let full = 0;
  for (const x of need) { // cheapest bags first
    if (x > additionalRocks) break;
    additionalRocks -= x;
    full++;
  }
  return full;
};

module.exports = { maximumBags };
