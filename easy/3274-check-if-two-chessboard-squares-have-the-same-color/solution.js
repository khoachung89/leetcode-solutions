/**
 * @param {string} coordinate1
 * @param {string} coordinate2
 * @return {boolean}
 */
var checkTwoChessboards = function (coordinate1, coordinate2) {
  // a square's color is the parity of (column + row)
  const parity = (c) => (c.charCodeAt(0) - 97 + c.charCodeAt(1) - 49) % 2;
  return parity(coordinate1) === parity(coordinate2);
};

module.exports = { checkTwoChessboards };
