/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
var checkValid = function (matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    const rowSeen = new Uint8Array(n + 1);
    const colSeen = new Uint8Array(n + 1);
    for (let j = 0; j < n; j++) {
      const r = matrix[i][j];
      const c = matrix[j][i];
      if (rowSeen[r] || colSeen[c]) return false;
      rowSeen[r] = 1;
      colSeen[c] = 1;
    }
  }
  return true;
};

module.exports = { checkValid };
