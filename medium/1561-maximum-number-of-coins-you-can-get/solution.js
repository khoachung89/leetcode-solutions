/**
 * @param {number[]} piles
 * @return {number}
 */
var maxCoins = function (piles) {
  const sorted = [...piles].sort((a, b) => a - b);
  const rounds = sorted.length / 3;
  // The smallest third go to Bob. From the rest (ascending), every
  // second pile starting at index `rounds` is ours.
  let total = 0;
  for (let i = rounds; i < sorted.length; i += 2) total += sorted[i];
  return total;
};

module.exports = { maxCoins };
