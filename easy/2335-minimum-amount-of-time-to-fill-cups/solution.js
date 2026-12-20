/**
 * @param {number[]} amount
 * @return {number}
 */
var fillCups = function (amount) {
  // Each second fills at most 2 cups, and never 2 of the same type.
  const total = amount[0] + amount[1] + amount[2];
  return Math.max(Math.max(...amount), Math.ceil(total / 2));
};

module.exports = { fillCups };
