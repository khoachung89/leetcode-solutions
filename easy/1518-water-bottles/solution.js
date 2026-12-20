/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var numWaterBottles = function (numBottles, numExchange) {
  let drunk = numBottles;
  let empty = numBottles;
  while (empty >= numExchange) {
    const fresh = Math.floor(empty / numExchange);
    drunk += fresh;
    empty = (empty % numExchange) + fresh;
  }
  return drunk;
};

module.exports = { numWaterBottles };
