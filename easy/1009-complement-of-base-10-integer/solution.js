/**
 * @param {number} n
 * @return {number}
 */
var bitwiseComplement = function (n) {
  // Build a mask of ones as wide as n's binary form (0 counts as one digit).
  let mask = 1;
  while (mask < n) mask = mask * 2 + 1; // arithmetic, not <<, so 2^31 - 1 stays positive
  return mask - n; // equals n XOR mask, since every bit of n lies inside mask
};

module.exports = { bitwiseComplement };
