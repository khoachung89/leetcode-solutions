/**
 * @param {number[]} nums
 * @return {number}
 */
var maxXorSubsequences = function (nums) {
  // X ^ Y over two subsequences ranges over the XOR of every subset: build a linear basis
  const basis = new Array(31).fill(0); // basis[b] has highest bit b, or is 0
  for (let x of nums) {
    for (let b = 30; b >= 0; b--) {
      if (((x >> b) & 1) === 0) continue;
      if (basis[b] === 0) {
        basis[b] = x;
        break;
      }
      x ^= basis[b];
    }
  }
  let best = 0;
  for (let b = 30; b >= 0; b--) if ((best ^ basis[b]) > best) best ^= basis[b];
  return best;
};

module.exports = { maxXorSubsequences };
