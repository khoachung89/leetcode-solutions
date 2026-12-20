/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var minimizeXor = function (num1, num2) {
  let need = 0;
  for (let v = num2; v > 0; v >>>= 1) need += v & 1;
  let x = 0;
  // Copy num1's highest set bits first: each one cancels a 1 in the XOR.
  for (let bit = 30; bit >= 0 && need > 0; bit--) {
    if ((num1 >> bit) & 1) {
      x |= 1 << bit;
      need--;
    }
  }
  // Any bits still needed go to the lowest positions that are 0 in x.
  for (let bit = 0; need > 0; bit++) {
    if (!((x >> bit) & 1)) {
      x |= 1 << bit;
      need--;
    }
  }
  return x;
};

module.exports = { minimizeXor };
