/**
 * @param {string} s
 * @return {number}
 */
var numberOfWays = function (s) {
  let zeros = 0, ones = 0; // single buildings seen so far
  let zeroOne = 0, oneZero = 0; // pairs "01" and "10" seen so far
  let ways = 0; // at most C(1e5, 3) < 2^53, exact as a number
  for (const c of s) {
    if (c === "0") {
      ways += zeroOne; // "01" + this "0" -> "010"
      oneZero += ones;
      zeros++;
    } else {
      ways += oneZero; // "10" + this "1" -> "101"
      zeroOne += zeros;
      ones++;
    }
  }
  return ways;
};

module.exports = { numberOfWays };
