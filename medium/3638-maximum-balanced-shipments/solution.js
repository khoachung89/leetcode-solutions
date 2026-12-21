/**
 * @param {number[]} weight
 * @return {number}
 */
var maxBalancedShipments = function (weight) {
  let count = 0;
  let best = 0; // largest weight in the shipment being built
  for (const w of weight) {
    if (w < best) {
      // close the shipment here: it ends below its maximum
      count++;
      best = 0;
    } else {
      best = Math.max(best, w);
    }
  }
  return count;
};

module.exports = { maxBalancedShipments };
