/**
 * @param {number[][]} matrix
 * @return {number}
 */
var maxMatrixSum = function (matrix) {
  // signs can be moved anywhere in pairs, so only the parity of negatives matters
  let total = 0;
  let negatives = 0;
  let smallest = Infinity;
  for (const row of matrix) {
    for (const x of row) {
      if (x < 0) negatives++;
      const a = Math.abs(x);
      total += a;
      smallest = Math.min(smallest, a);
    }
  }
  if (negatives % 2 === 1) total -= 2 * smallest; // one value must stay negative
  return total;
};

module.exports = { maxMatrixSum };
