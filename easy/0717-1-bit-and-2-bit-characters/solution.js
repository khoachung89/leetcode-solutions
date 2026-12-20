/**
 * @param {number[]} bits
 * @return {boolean}
 */
var isOneBitCharacter = function (bits) {
  const last = bits.length - 1;
  let i = 0;
  while (i < last) i += bits[i] + 1; // a 1 starts a 2-bit character, a 0 is a whole 1-bit one
  return i === last; // we landed on the final 0 instead of jumping over it
};

module.exports = { isOneBitCharacter };
