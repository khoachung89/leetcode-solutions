/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var maxBottlesDrunk = function (numBottles, numExchange) {
  let drunk = numBottles, empty = numBottles; // drink every full bottle at once
  while (empty >= numExchange) {
    empty -= numExchange; // trade for one full bottle...
    numExchange++; // ...and the price goes up
    drunk++;
    empty++; // which we drink right away
  }
  return drunk;
};

module.exports = { maxBottlesDrunk };
