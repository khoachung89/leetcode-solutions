/**
 * @param {number} k
 * @param {number[]} operations
 * @return {character}
 */
var kthCharacter = function (k, operations) {
  // Bit i of k - 1 says the character sits in the second half created by operation i.
  // k can reach 1e14, beyond 32-bit bitwise operators, so use arithmetic.
  let x = k - 1, i = 0, shifts = 0;
  while (x > 0) {
    if (x % 2 === 1 && operations[i] === 1) shifts++;
    x = Math.floor(x / 2);
    i++;
  }
  return String.fromCharCode(97 + (shifts % 26));
};

module.exports = { kthCharacter };
