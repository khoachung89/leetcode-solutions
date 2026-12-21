/**
 * @param {number} k
 * @return {character}
 */
var kthCharacter = function (k) {
  // Each set bit of k - 1 means the character came from a shifted copy once.
  let x = k - 1, shifts = 0;
  while (x > 0) { shifts += x & 1; x >>= 1; }
  return String.fromCharCode(97 + (shifts % 26));
};

module.exports = { kthCharacter };
