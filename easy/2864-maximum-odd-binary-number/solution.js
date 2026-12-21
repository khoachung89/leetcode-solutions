/**
 * @param {string} s
 * @return {string}
 */
var maximumOddBinaryNumber = function (s) {
  let ones = 0;
  for (const c of s) if (c === "1") ones++;
  // One '1' must stay in the last place (odd); the others go to the front.
  return "1".repeat(ones - 1) + "0".repeat(s.length - ones) + "1";
};

module.exports = { maximumOddBinaryNumber };
