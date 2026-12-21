/**
 * @param {number} x
 * @param {number} y
 * @return {string}
 */
var losingPlayer = function (x, y) {
  // every move uses one 75 coin and four 10 coins
  const turns = Math.min(x, Math.floor(y / 4));
  return turns % 2 === 1 ? "Alice" : "Bob";
};

module.exports = { losingPlayer };
