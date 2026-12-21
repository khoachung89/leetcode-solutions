/**
 * @param {number[][]} values
 * @return {number}
 */
var maxSpending = function (values) {
  // Each shop sells from its cheapest end, and that order is already
  // cheapest first, so all items can be bought in globally ascending order.
  const items = values.flat().sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < items.length; i++) total += items[i] * (i + 1);
  return total;
};

module.exports = { maxSpending };
