/**
 * @param {number[]} aliceValues
 * @param {number[]} bobValues
 * @return {number}
 */
var stoneGameVI = function (aliceValues, bobValues) {
  // Taking a stone gains its own value and denies the opponent theirs,
  // so both players grab stones in order of a + b, largest first.
  const order = aliceValues.map((_, i) => i);
  order.sort((i, j) => aliceValues[j] + bobValues[j] - (aliceValues[i] + bobValues[i]));
  let diff = 0; // Alice's score minus Bob's
  for (let t = 0; t < order.length; t++) {
    const i = order[t];
    if (t % 2 === 0) diff += aliceValues[i];
    else diff -= bobValues[i];
  }
  return Math.sign(diff);
};

module.exports = { stoneGameVI };
