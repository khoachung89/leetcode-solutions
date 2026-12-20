/**
 * @param {number[][]} grid
 * @return {number}
 */
var minSwaps = function (grid) {
  const n = grid.length;
  // zeros[r] = number of trailing zeros of row r
  const zeros = grid.map((row) => {
    let z = 0;
    for (let c = n - 1; c >= 0 && row[c] === 0; c--) z++;
    return z;
  });
  let swaps = 0;
  for (let i = 0; i < n; i++) {
    const need = n - 1 - i;
    let j = i;
    while (j < n && zeros[j] < need) j++;
    if (j === n) return -1;
    // Bubble row j up to position i with adjacent swaps.
    for (; j > i; j--) {
      [zeros[j], zeros[j - 1]] = [zeros[j - 1], zeros[j]];
      swaps++;
    }
  }
  return swaps;
};

module.exports = { minSwaps };
