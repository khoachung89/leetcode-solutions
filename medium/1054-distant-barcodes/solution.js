/**
 * @param {number[]} barcodes
 * @return {number[]}
 */
var rearrangeBarcodes = function (barcodes) {
  const count = new Map();
  for (const b of barcodes) count.set(b, (count.get(b) || 0) + 1);
  const n = barcodes.length;
  const result = new Array(n).fill(0);
  let pos = 0; // fill indexes 0, 2, 4, ... then 1, 3, 5, ...
  // most frequent value first: it fits in the even slots without wrapping
  const values = [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || a - b);
  for (const value of values) {
    for (let k = count.get(value); k > 0; k--) {
      result[pos] = value;
      pos += 2;
      if (pos >= n) pos = 1;
    }
  }
  return result;
};

module.exports = { rearrangeBarcodes };
