/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthGrammar = function (n, k) {
  // Going down a row, a left child keeps its parent's symbol and a right child
  // flips it. The path from the root to position k (0-based k-1) is the binary
  // form of k-1, where a 1 bit means "right child". So the symbol is the parity
  // of the number of 1 bits in k-1. (n only bounds k.)
  let x = k - 1;
  let parity = 0;
  while (x > 0) {
    parity ^= x & 1;
    x >>>= 1;
  }
  return parity;
};

module.exports = { kthGrammar };
