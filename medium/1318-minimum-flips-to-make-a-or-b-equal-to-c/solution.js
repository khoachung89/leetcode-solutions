/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var minFlips = function (a, b, c) {
  let flips = 0;
  while (a || b || c) {
    const x = a & 1, y = b & 1, z = c & 1;
    if (z) flips += x === 0 && y === 0 ? 1 : 0; // need at least one 1
    else flips += x + y; // every 1 must become 0
    a >>>= 1; b >>>= 1; c >>>= 1;
  }
  return flips;
};

module.exports = { minFlips };
